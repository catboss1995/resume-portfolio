import { useEffect, type RefObject } from 'react'
import { prefersCalm } from './motion'

/** 捲到時播放一次：先加 is-waiting，看見後拿掉。JS 沒跑到時內容照常顯示 */
export function useReveal(ref: RefObject<HTMLElement | null>, selector: string) {
  useEffect(() => {
    if (!ref.current || prefersCalm()) return
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.remove('is-waiting'); watch.unobserve(e.target) }
    }, { threshold: 0.25 })
    for (const el of ref.current.querySelectorAll(selector)) { el.classList.add('is-waiting'); watch.observe(el) }
    return () => watch.disconnect()
  }, [ref, selector])
}
