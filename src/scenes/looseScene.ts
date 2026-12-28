import { clamp } from '../lib/math'
import { onFrame } from '../lib/motion'

/** 頁尾的紙：看到時落下，可以拖開或拋出去 */
export function createLooseScene(root: HTMLElement, calm: boolean) {
  const abort = new AbortController(), { signal } = abort
  let started = calm ? 0 : -1, top = 1
  const items = [...root.querySelectorAll<HTMLElement>('.paper')].map((el, i) => ({ el, i, x: 0, y: calm ? 0 : -900, vx: 0, vy: 0, turn: Number(el.dataset.turn ?? 0), grab: null as null | [number, number], landed: calm }))
  const put = (o: (typeof items)[number]) => { o.el.style.transform = `translate(${o.x}px,${o.y}px) rotate(${o.turn + clamp(o.vx, -20, 20) * 0.5}deg)` }
  for (const o of items) {
    put(o)
    o.el.addEventListener('pointerdown', (e) => { o.grab = [e.clientX - o.x, e.clientY - o.y]; o.landed = true; o.el.setPointerCapture(e.pointerId); o.el.style.zIndex = String(++top) }, { signal })
    o.el.addEventListener('pointermove', (e) => {
      if (!o.grab) return
      const x = e.clientX - o.grab[0], y = e.clientY - o.grab[1]
      o.vx = x - o.x; o.vy = y - o.y; o.x = x; o.y = y
      put(o)
    }, { signal })
    const release = () => { o.grab = null; if (calm) o.vx = o.vy = 0 }
    o.el.addEventListener('pointerup', release, { signal })
    o.el.addEventListener('pointercancel', release, { signal })
  }
  if (calm) return () => abort.abort()

  const watch = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) { started = performance.now(); watch.disconnect() } }, { threshold: 0.25 })
  watch.observe(root)
  const stop = onFrame((time) => {
    if (started < 0) return
    for (const o of items) {
      if (o.grab) continue
      if (!o.landed) {
        const k = clamp((time - started - o.i * 90) / 620)
        o.y = -900 * (1 - k * k)
        o.landed = k === 1
      } else if (Math.abs(o.vx) + Math.abs(o.vy) > 0.05) {
        o.x += o.vx; o.y += o.vy; o.vx *= 0.93; o.vy *= 0.93
      } else continue
      put(o)
    }
  })
  return () => { stop(); abort.abort(); watch.disconnect() }
}
