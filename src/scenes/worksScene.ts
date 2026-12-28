import { clamp, ease } from '../lib/math'
import { onFrame } from '../lib/motion'

/** 作品區：一張疊一張，靈光閣從桌面立起、ELOA 像光圈打開 */
export function createWorksScene(root: HTMLElement, calm: boolean) {
  const works = [...root.querySelectorAll<HTMLElement>('.work')]
  const abort = new AbortController(), { signal } = abort
  // 比畫面高的區塊先捲完，再釘住
  const fit = () => works.forEach((w) => { w.style.top = `${Math.min(0, innerHeight - w.offsetHeight)}px` })
  const sizes = new ResizeObserver(fit)
  works.forEach((w) => sizes.observe(w))
  addEventListener('resize', fit, { signal })
  fit()
  if (calm) return () => { abort.abort(); sizes.disconnect() }

  const [first, , third] = works
  const lumina = first?.querySelector<HTMLElement>('.window'), eloa = third?.querySelector<HTMLElement>('.window')
  const aim = { x: 0, y: 0 }, tilt = { x: 0, y: 0 }
  first?.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') { aim.x = e.clientX / innerWidth - 0.5; aim.y = e.clientY / innerHeight - 0.5 }
  }, { signal })
  const arrive = (w: HTMLElement) => clamp(1 - (w.getBoundingClientRect().top - Math.min(0, innerHeight - w.offsetHeight)) / innerHeight)

  const stop = onFrame(() => {
    const box = root.getBoundingClientRect()
    if (box.top > innerHeight || box.bottom < 0) return
    works.forEach((w, i) => {
      const next = works[i + 1], inner = w.querySelector<HTMLElement>('.work__inner')
      if (!next || !inner) return
      const under = clamp(1 - next.getBoundingClientRect().top / innerHeight)
      inner.style.transform = under ? `scale(${1 - under * 0.14}) translateY(${-under * 40}px)` : ''
    })
    tilt.x += (aim.x - tilt.x) * 0.08
    tilt.y += (aim.y - tilt.y) * 0.08
    if (first && lumina) {
      const down = 1 - ease(clamp((arrive(first) - 0.15) / 0.85))
      lumina.style.transform = `perspective(1400px) translateY(${down * 26}%) rotateX(${down * 68 - tilt.y * 7}deg) rotateY(${tilt.x * 9}deg) rotate(${-4 - down * 10}deg)`
    }
    if (third && eloa) {
      const open = ease(clamp((arrive(third) - 0.3) / 0.7))
      eloa.style.clipPath = open < 1 ? `circle(${6 + open * 70}% at 58% 58%)` : 'none'
      eloa.style.transform = `rotate(${3 + (1 - open) * 14}deg) scale(${1 + (1 - open) * 0.35})`
    }
  })
  return () => { stop(); abort.abort(); sizes.disconnect() }
}
