export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export const ease = (t: number) => t * t * (3 - 2 * t)
/** 進度 p 在 a→b 之間走了多少（0→1，頭尾放慢） */
export const segment = (p: number, a: number, b: number) => ease(clamp((p - a) / (b - a)))
