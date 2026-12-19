import { describe, expect, it } from 'vitest'
import { stripScrollDelta } from './strip.ts'

describe('stripScrollDelta', () => {
  it('turns a vertical wheel turn in pixels into the same sideways distance', () => {
    expect(stripScrollDelta({ deltaX: 0, deltaY: 100, deltaMode: 0 }, 600)).toBe(100)
    expect(stripScrollDelta({ deltaX: 0, deltaY: -100, deltaMode: 0 }, 600)).toBe(-100)
  })

  it('counts a line as 16 px and a page as the strip width', () => {
    expect(stripScrollDelta({ deltaX: 0, deltaY: 3, deltaMode: 1 }, 600)).toBe(48)
    expect(stripScrollDelta({ deltaX: 0, deltaY: 1, deltaMode: 2 }, 600)).toBe(600)
  })

  it('leaves a sideways turn to the browser', () => {
    expect(stripScrollDelta({ deltaX: 40, deltaY: 10, deltaMode: 0 }, 600)).toBe(0)
    expect(stripScrollDelta({ deltaX: -40, deltaY: 40, deltaMode: 0 }, 600)).toBe(0)
  })

  it('does nothing for no turn', () => {
    expect(stripScrollDelta({ deltaX: 0, deltaY: 0, deltaMode: 0 }, 600)).toBe(0)
  })
})
