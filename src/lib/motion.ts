export const prefersCalm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** 每格呼叫一次，回傳停止函式 */
export function onFrame(run: (time: number) => void) {
  let id = requestAnimationFrame(function tick(time) {
    run(time)
    id = requestAnimationFrame(tick)
  })
  return () => cancelAnimationFrame(id)
}
