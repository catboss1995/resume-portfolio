import { describe, expect, it } from 'vitest'
import { dropIn, narrowStarts, paperPose, wideStarts, type PoseInput } from './paperPose'

const view = { width: 1440, height: 860, narrow: false }
const item = (index: number, stays: boolean): PoseInput => ({ index, stays, pile: index % 3, depth: 1, slot: [900, 400], start: wideStarts[index] ?? [0, 0, 0, 1] })

describe('paperPose', () => {
  it('結尾時每張卡片都準確對齊，不歪也不縮放', () => {
    for (let i = 0; i < 9; i++) {
      const end = paperPose(item(i, true), 1, view, 12.3)
      expect(end.x).toBeCloseTo(900)
      expect(end.y).toBeCloseTo(400)
      expect(end.turn).toBeCloseTo(0)
      expect(end.scale).toBeCloseTo(1)
      expect(end.tiltX).toBeCloseTo(0)
      expect(end.settled).toBe(true)
    }
  })
  it('多餘的紙最後會消失', () => {
    for (let i = 9; i < wideStarts.length; i++) expect(paperPose(item(i, false), 1, view).opacity).toBeCloseTo(0)
  })
  it('開場時停在指定位置', () => {
    const begin = paperPose(item(0, true), 0, view)
    expect(begin.x).toBeCloseTo(0.8 * 1440)
    expect(begin.scale).toBeCloseTo(1.5)
  })
  it('桌機和手機的起始位置數量一致', () => expect(narrowStarts).toHaveLength(wideStarts.length))
})
describe('dropIn', () => {
  it('從畫面外開始，最後落定', () => {
    expect(dropIn(0, 0)).toBeCloseTo(0)
    expect(dropIn(5, 20)).toBe(1)
  })
})
