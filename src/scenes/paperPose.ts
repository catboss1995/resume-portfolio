import { clamp, mix, segment } from '../lib/math'

/** 開場位置：[x, y, 角度, 比例]，x/y 是畫面寬高的比例，前 9 張是最後留在平台上的卡片 */
export type Start = [number, number, number, number]
export const wideStarts: Start[] = [
  [0.8, 0.17, -14, 1.5], [0.62, 0.93, 11, 1.35], [0.95, 0.5, 22, 1.4], [0.71, 0.4, 8, 1.6], [0.88, 0.8, -9, 1.6], [0.47, 0.1, -7, 1.25], [0.93, 0.3, -19, 1.3], [0.3, 0.94, -12, 1.35], [0.76, 0.64, 16, 1.5],
  [0.86, 0.52, -8, 1.25], [0.73, 0.22, 13, 1.1], [0.96, 0.7, 9, 1.2], [0.66, 0.6, -13, 1.15], [0.9, 0.1, 10, 1.2], [0.78, 0.86, -17, 1.2], [0.98, 0.92, 14, 1.1], [0.6, 0.13, -10, 1], [0.7, 0.76, 7, 1.15], [0.12, 0.06, 9, 0.95], [0.46, 0.96, 5, 1.05], [0.05, 0.9, -15, 1.1],
  [0.725, 0.5, 5, 1.5],
]
export const narrowStarts: Start[] = [
  [0.74, 0.62, -12, 1.2], [0.25, 0.7, 9, 1.15], [0.93, 0.79, 16, 1.1], [0.5, 0.8, -7, 1.3], [0.2, 0.9, 13, 1.2], [0.1, 0.1, -14, 0.9], [0.78, 0.93, -10, 1.2], [0.55, 0.68, 18, 1.1], [0.42, 0.95, 6, 1.15],
  [0.84, 0.72, 9, 0.8], [0.3, 0.8, -11, 0.8], [0.62, 0.9, 7, 0.8], [0.95, 0.13, -13, 0.75], [0.08, 0.77, 12, 0.8], [0.66, 0.77, -15, 0.75], [0.18, 0.97, 8, 0.7], [0.52, 0.08, 6, 0.6], [0.92, 0.95, -7, 0.75], [0.36, 0.015, 14, 0.6], [0.7, 0.99, -4, 0.7], [0.02, 0.92, -18, 0.7],
  [0.73, 0.71, 6, 0.74],
]

export interface PoseInput {
  index: number
  start: Start
  pile: number
  /** 在自己那疊裡的第幾張 */
  depth: number
  /** 最後在平台上的中心點 */
  slot: [number, number]
  /** 平台上的卡片會留下，其餘的紙會收進卡片底下 */
  stays: boolean
}
export interface View { width: number; height: number; narrow: boolean }

/** 進度 p：散落 → 推開 → 分成三疊 → 對齊進平台。只算位置，不碰畫面，方便測試 */
export function paperPose(item: PoseInput, p: number, view: View, seconds = 0) {
  const { index: i, pile, depth, stays } = item
  const [sx, sy, startTurn, startScale] = item.start
  const { width: W, height: H, narrow } = view
  const lag = (i % 7) * 0.008
  const spread = segment(p, 0.12 + lag, 0.27 + lag)
  const sort = segment(p, 0.35 + lag, 0.47 + lag)
  const settle = segment(p, 0.6 + lag * 1.6, 0.78 + lag * 1.6)

  const x1 = sx * W
  const y1 = sy * H
  const angle = Math.atan2(y1 - H / 2, x1 - W / 2) + 0.55 + i * 0.31
  const x2 = W / 2 + Math.cos(angle) * (narrow ? 0.46 : 0.42) * W
  const y2 = H / 2 + Math.sin(angle) * 0.42 * H
  const pileScale = narrow ? 0.62 : 1.35
  const x3 = W * (0.2 + pile * 0.3) + ((depth % 3) - 1) * 4
  const y3 = H * (narrow ? 0.55 : 0.62) - depth * (narrow ? 5 : 7)
  const path = (a: number, b: number, c: number, d: number) => mix(mix(mix(a, b, spread), c, sort), d, settle)

  const loose = 1 - sort
  const lift = Math.sin(settle * Math.PI)
  return {
    x: path(x1, x2, x3, item.slot[0]) + Math.sin(seconds * 0.6 + i * 1.7) * 7 * loose,
    y: path(y1, y2, y3, item.slot[1]) + Math.cos(seconds * 0.5 + i * 2.3) * 9 * loose - lift * H * 0.1,
    turn: path(startTurn, -startTurn * 1.7, ((i % 5) - 2) * 1.3, 0) + Math.sin(seconds * 0.45 + i) * 1.6 * loose,
    scale: path(startScale, startScale * (narrow ? 1 : 1.12), stays ? pileScale * (narrow ? 1.15 : 1) : pileScale * 0.72, stays ? 1 : 0.25),
    tiltX: loose * Math.sin(seconds * 0.5 + i * 2.1) * 9 + lift * 34,
    tiltY: loose * Math.cos(seconds * 0.42 + i * 1.3) * 11,
    opacity: stays ? 1 : 1 - segment(settle, 0.6, 0.95),
    loose,
    settled: settle > 0.99,
  }
}

/** 落桌：0 在畫面外，1 落定，中間會稍微超過再回來 */
export function dropIn(seconds: number, index: number) {
  const q = clamp((seconds - index * 0.05) / 0.75) - 1
  return 1 + 2.2 * q ** 3 + 1.2 * q ** 2
}
