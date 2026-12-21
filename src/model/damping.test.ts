import { describe, expect, it } from 'vitest'
import { DAMPING_AT_60, LONGEST_FRAME_MS, dampingFactor } from './damping.ts'

describe('dampingFactor', () => {
  it('is the 60-frames-a-second share for a 60th of a second', () => {
    expect(dampingFactor(1000 / 60)).toBeCloseTo(DAMPING_AT_60, 10)
  })

  it('leaves as much after one long frame as after several short ones', () => {
    const left = (ms: number, frames: number) => (1 - dampingFactor(ms)) ** frames
    expect(left(50, 1)).toBeCloseTo(left(1000 / 60, 3), 10)
    expect(left(100, 1)).toBeCloseTo(left(25, 4), 10)
  })

  it('counts a longer frame as the longest one, and moves nothing for no time', () => {
    expect(dampingFactor(5000)).toBe(dampingFactor(LONGEST_FRAME_MS))
    expect(dampingFactor(0)).toBe(0)
    expect(dampingFactor(-10)).toBe(0)
  })
})
