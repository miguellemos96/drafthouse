// Repeated pieces counted from a run's length, and the wardrobe doors that use them (#247).
import { describe, expect, it } from 'vitest'
import { templates } from './templates.ts'
import { modules } from './toolkit.ts'

describe('modules', () => {
  const lengths = (...args: Parameters<typeof modules>) => modules(...args).map((piece) => piece.length)

  it('splits a run into equal pieces that fill it, with the gap between them', () => {
    for (const length of [30, 74, 76, 100, 163, 250, 300, 500]) {
      for (const gap of [0, 0.5, 3]) {
        const pieces = modules(length, 50, 1, 6, gap)
        for (const piece of pieces) expect(piece.length).toBeCloseTo(pieces[0].length)
        const sum = pieces.reduce((total, piece) => total + piece.length, 0)
        expect(sum + gap * (pieces.length - 1)).toBeCloseTo(length)
        // Centred on the middle of the run, from one end to the other.
        expect(pieces[0].center - pieces[0].length / 2).toBeCloseTo(-length / 2)
        expect(pieces.at(-1)!.center + pieces.at(-1)!.length / 2).toBeCloseTo(length / 2)
        for (let i = 1; i < pieces.length; i++) {
          const between = pieces[i].center - pieces[i].length / 2 - (pieces[i - 1].center + pieces[i - 1].length / 2)
          expect(between).toBeCloseTo(gap)
        }
      }
    }
  })

  it('adds a piece halfway to the next count', () => {
    expect(lengths(74, 50, 1, 6, 0)).toEqual([74])
    expect(lengths(76, 50, 1, 6, 0)).toEqual([38, 38])
    expect(lengths(124, 50, 1, 6, 0)).toHaveLength(2)
    expect(lengths(126, 50, 1, 6, 0)).toHaveLength(3)
  })

  it('never gives fewer than min or more than max', () => {
    expect(lengths(10, 50, 1, 6, 0)).toEqual([10])
    expect(lengths(60, 50, 2, 6, 0)).toEqual([30, 30])
    expect(lengths(300, 65, 1, 4, 0)).toEqual([75, 75, 75, 75])
    expect(lengths(1e9, 50, 1, 6, 0.5)).toHaveLength(6)
  })

  it('gives nothing when the gaps leave no room for the pieces', () => {
    expect(modules(0, 50, 1, 6, 0.5)).toEqual([])
    expect(modules(2, 50, 3, 6, 1)).toEqual([])
  })
})

describe('wardrobe doors', () => {
  const size = (width: number) => ({ width, depth: 60, height: 200 })
  const doorsAt = (width: number) => templates.wardrobe.parts(size(width)).slice(1)

  it.each([
    [50, 1, 50],
    [74, 1, 74],
    [76, 2, 37.75],
    [100, 2, 49.75],
    [150, 3, 149 / 3],
    [250, 5, 49.6],
    [300, 6, 297.5 / 6],
  ])('a %i cm wardrobe has %i doors, each %f cm wide', (width, count, doorWidth) => {
    const doors = doorsAt(width)
    expect(doors).toHaveLength(count)
    for (const door of doors) expect(door.size.width).toBeCloseTo(doorWidth)
  })

  it.each([50, 100, 150, 250])('the doors of a %i cm wardrobe cover its front, 0.5 cm apart', (width) => {
    const [body] = templates.wardrobe.parts(size(width))
    const doors = doorsAt(width)
    let edge = -width / 2
    for (const door of doors) {
      expect(door.center.x - door.size.width / 2).toBeCloseTo(edge)
      edge = door.center.x + door.size.width / 2 + 0.5
      expect(door.center.z + door.size.depth / 2).toBeCloseTo(30)
      expect(door.size.height).toBe(200)
    }
    expect(edge - 0.5).toBeCloseTo(width / 2)
    // The body fills the rest of the footprint, behind the doors.
    expect(body.size.width).toBe(width)
    expect(body.center.z - body.size.depth / 2).toBeCloseTo(-30)
    expect(body.center.z + body.size.depth / 2).toBeCloseTo(30 - doors[0].size.depth)
  })
})
