import { papers } from '../data/content'
import { clamp, mix, segment } from '../lib/math'
import { onFrame } from '../lib/motion'
import { dropIn, narrowStarts, paperPose, wideStarts, type PoseInput } from './paperPose'

interface Item extends PoseInput { el: HTMLElement; pivot: [number, number] }
/** [選擇器, 進場起, 進場迄, 退場起, 退場迄, 垂直置中] */
const beats = [
  ['.beat--open', -2, -1, 0.1, 0.15, true],
  ['.beat--mess', 0.19, 0.24, 0.33, 0.37, true],
  ['.beat--sort', 0.43, 0.47, 0.55, 0.59, false],
  ['.beat--done', 0.8, 0.87, 2, 3, true],
] as const

/** 首頁場景：一桌的紙，隨捲動收成平台。回傳清除函式 */
export function createDeskScene(root: HTMLElement) {
  const one = (s: string) => {
    const el = root.querySelector<HTMLElement>(s)
    if (!el) throw new Error(`首頁場景缺少 ${s}`)
    return el
  }
  const all = (s: string) => [...root.querySelectorAll<HTMLElement>(s)]
  const stage = one('.desk__stage'), panel = one('.platform'), sheet = one('.platform__sheet'), field = one('.desk__field'), light = one('.desk__light'), skip = one('.desk__skip')
  const chrome = all('.platform__bar, .platform__col h3, .platform__note')
  const texts = beats.map(([s, ...rest]) => [one(s), ...rest] as const)
  const cards = all('.card'), sheets = all('.desk__stage > .paper')

  let W = 0, H = 0, narrow = false, items: Item[] = []
  let p = 0, drawn = -1, born = -1, visible = true
  const aim = { x: 0, y: 0 }, look = { x: 0, y: 0 }

  // offset 系列不受 transform 影響，量到的是最後的版面位置
  const centre = (el: HTMLElement): [number, number] => {
    let x = el.offsetWidth / 2, y = el.offsetHeight / 2
    for (let n: HTMLElement | null = el; n && n !== stage; n = n.offsetParent as HTMLElement | null) { x += n.offsetLeft; y += n.offsetTop }
    return [x, narrow ? y : y - panel.offsetHeight / 2]
  }
  const measure = () => {
    W = stage.clientWidth
    H = stage.clientHeight
    narrow = W <= 820
    const starts = narrow ? narrowStarts : wideStarts
    const slots = cards.map(centre), depth = [0, 0, 0]
    const build = (el: HTMLElement, index: number, pile: number, slot: [number, number], stays: boolean): Item => {
      const d = depth[pile] ?? 0
      depth[pile] = d + 1
      return { el, index, pile, slot, stays, depth: d, start: starts[index] ?? [0.5, 0.5, 0, 1], pivot: stays ? slot : [el.offsetWidth / 2, el.offsetHeight / 2] }
    }
    items = [
      ...cards.map((el, i) => build(el, i, Math.floor(i / 3), slots[i] ?? [0, 0], true)),
      ...sheets.map((el, i) => { const pile = papers[i]?.pile ?? 0; return build(el, i + cards.length, pile, slots[pile * 3 + (i % 3)] ?? [0, 0], false) }),
    ]
    drawn = -1
  }

  const draw = (time: number) => {
    const seconds = time / 1000
    for (const item of items) {
      const pose = paperPose(item, p, { width: W, height: H, narrow }, seconds)
      const near = (8 + (item.index % 5) * 7) * pose.loose
      const fall = born < 0 ? 0 : 1 - dropIn(seconds - born, item.index)
      const x = pose.x - look.x * near - item.pivot[0], y = pose.y - look.y * near - fall * H * 1.25 - item.pivot[1]
      item.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) perspective(900px) rotateX(${pose.tiltX.toFixed(2)}deg) rotateY(${pose.tiltY.toFixed(2)}deg) rotate(${(pose.turn + fall * 70).toFixed(2)}deg) scale(${pose.scale.toFixed(3)})`
      if (item.stays) item.el.classList.toggle('is-settled', pose.settled)
      else item.el.style.opacity = String(pose.opacity)
    }
    const flood = segment(p, 0.6, 0.76)
    field.style.clipPath = `circle(${flood * 125}% at ${narrow ? 50 : 66}% 60%)`
    light.style.opacity = String(1 - flood * 0.82)
    const board = segment(p, 0.68, 0.8)
    sheet.style.opacity = String(board)
    sheet.style.transform = `scale(${mix(0.86, 1, board)})`
    const ui = segment(p, 0.79, 0.86)
    for (const el of chrome) el.style.opacity = String(ui)
    panel.classList.toggle('is-ready', ui > 0.9)
    for (const [el, a, b, c, d, middle] of texts) {
      const enter = segment(p, a, b), leave = segment(p, c, d), show = enter * (1 - leave)
      el.style.opacity = String(show)
      el.style.visibility = show > 0.02 ? 'visible' : 'hidden'
      el.style.transform = `translateY(calc(${middle ? -50 : 0}% + ${((1 - enter) * 60 - leave * 90).toFixed(1)}px))`
    }
    skip.style.visibility = p > 0.8 ? 'hidden' : 'visible'
  }

  const goal = () => clamp(-root.getBoundingClientRect().top / (root.offsetHeight - H))
  const refresh = () => { measure(); draw(performance.now()) }
  const abort = new AbortController(), { signal } = abort
  addEventListener('resize', refresh, { signal })
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') { aim.x = e.clientX / W - 0.5; aim.y = e.clientY / H - 0.5 }
  }, { signal })
  skip.addEventListener('click', () => scrollTo({ top: root.offsetTop + root.offsetHeight - H, behavior: 'smooth' }), { signal })
  const watch = new IntersectionObserver((entries) => { visible = entries.at(-1)?.isIntersecting ?? true })
  watch.observe(root)

  measure()
  p = goal()
  if (p < 0.1) born = performance.now() / 1000
  draw(performance.now())
  void document.fonts.ready.then(() => { if (!signal.aborted) refresh() })

  const stop = onFrame((time) => {
    if (!visible) return
    const target = goal()
    p += (target - p) * 0.14
    if (Math.abs(target - p) < 0.0004) p = target
    look.x += (aim.x - look.x) * 0.06
    look.y += (aim.y - look.y) * 0.06
    // 收好之後就不必每格重畫
    if (p < 0.5 || p !== drawn) { draw(time); drawn = p }
  })
  return () => { stop(); abort.abort(); watch.disconnect() }
}
