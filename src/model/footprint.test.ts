import { describe, expect, it } from 'vitest'
import { footprintOutline, footprints, localFootprint, type FloorSegment } from './footprint.ts'
import { footprint, type Item } from './item.ts'

const item = (changes: Partial<Item> = {}): Item => ({
  id: 'item',
  name: 'Item',
  templateId: 'box',
  size: { width: 100, depth: 50, height: 40 },
  colour: '#888888',
  position: { x: 0, z: 0 },
  elevation: 0,
  rotation: 0,
  mount: 'floor',
  ...changes,
})

// The IKEA KIVIK 3-seat sofa with a chaise longue, 280 × 163 × 83.
const kivik = (changes: Partial<Item> = {}): Item =>
  item({
    id: 'kivik',
    templateId: 'sofa',
    size: { width: 280, depth: 163, height: 83 },
    layout: 'chaise-left',
    measurements: { width: 280, depth: 95, height: 83, seatHeight: 45, seatDepth: 60, armWidth: 24, armHeight: 62, chaiseWidth: 90, chaiseDepth: 163 },
    ...changes,
  })

const near = (a: { x: number; z: number }[], b: { x: number; z: number }[]) => {
  expect(a).toHaveLength(b.length)
  a.forEach((p, i) => {
    expect(p.x).toBeCloseTo(b[i].x, 9)
    expect(p.z).toBeCloseTo(b[i].z, 9)
  })
}

const length = ([a, b]: FloorSegment) => Math.hypot(b.x - a.x, b.z - a.z)

/** An edge as a sortable string, whichever way round it runs. */
const key = ([a, b]: FloorSegment) => [`${a.x},${a.z}`, `${b.x},${b.z}`].sort().join(' – ')

describe('footprints', () => {
  it('a plain item has one rectangle: its box, as footprint() gives it', () => {
    const box = item({ position: { x: 30, z: -20 }, rotation: 35 })
    const rects = footprints(box)
    expect(rects).toHaveLength(1)
    near(rects[0], footprint(box))
  })

  it('a sofa without measurements, a straight sofa, and one whose measurements break the limits have one rectangle', () => {
    const plain = item({ templateId: 'sofa', size: { width: 210, depth: 95, height: 83 } })
    expect(localFootprint(plain)).toEqual([{ x0: -105, x1: 105, z0: -47.5, z1: 47.5 }])
    expect(localFootprint({ ...plain, layout: 'straight', measurements: {} })).toEqual([{ x0: -105, x1: 105, z0: -47.5, z1: 47.5 }])
    const broken = kivik({ measurements: { ...kivik().measurements, seatHeight: 90 } })
    expect(localFootprint(broken)).toEqual([{ x0: -140, x1: 140, z0: -81.5, z1: 81.5 }])
  })

  it('the KIVIK chaise-left at (0, 0): the main seat x −140…140, z −81.5…13.5 and the chaise x −140…−50, z −81.5…81.5', () => {
    expect(localFootprint(kivik())).toEqual([
      { x0: -140, x1: 140, z0: -81.5, z1: 13.5 },
      { x0: -140, x1: -50, z0: -81.5, z1: 81.5 },
    ])
    near(footprints(kivik())[1], [
      { x: -140, z: -81.5 },
      { x: -50, z: -81.5 },
      { x: -50, z: 81.5 },
      { x: -140, z: 81.5 },
    ])
  })

  it('chaise-right is the mirror in X', () => {
    expect(localFootprint(kivik({ layout: 'chaise-right' }))).toEqual([
      { x0: -140, x1: 140, z0: -81.5, z1: 13.5 },
      { x0: 50, x1: 140, z0: -81.5, z1: 81.5 },
    ])
  })

  it('a corner sofa: the main seat and a second side as deep as the first, running to the corner length', () => {
    const corner = item({ templateId: 'sofa', size: { width: 250, depth: 200, height: 83 }, layout: 'corner-left', measurements: { width: 250, depth: 90, height: 83, seatHeight: 42, seatDepth: 70, armWidth: 20, armHeight: 62, cornerLength: 200 } })
    expect(localFootprint(corner)).toEqual([
      { x0: -125, x1: 125, z0: -100, z1: -10 },
      { x0: -125, x1: -35, z0: -100, z1: 100 },
    ])
    expect(localFootprint({ ...corner, layout: 'corner-right' })[1]).toEqual({ x0: 35, x1: 125, z0: -100, z1: 100 })
  })

  it('turns and moves with the item', () => {
    // Turned 90°, item-space (x, z) lands on the floor at (z, −x), from the position.
    const [seat, chaise] = footprints(kivik({ position: { x: 100, z: 200 }, rotation: 90 }))
    near(seat, [
      { x: 100 - 81.5, z: 200 + 140 },
      { x: 100 - 81.5, z: 200 - 140 },
      { x: 100 + 13.5, z: 200 - 140 },
      { x: 100 + 13.5, z: 200 + 140 },
    ])
    near(chaise, [
      { x: 100 - 81.5, z: 200 + 140 },
      { x: 100 - 81.5, z: 200 + 50 },
      { x: 100 + 81.5, z: 200 + 50 },
      { x: 100 + 81.5, z: 200 + 140 },
    ])
  })
})

describe('footprintOutline', () => {
  it('a plain item is outlined by the 4 sides of its box', () => {
    expect(footprintOutline(item()).map(key).sort()).toEqual(
      [
        [{ x: -50, z: -25 }, { x: -50, z: 25 }],
        [{ x: 50, z: -25 }, { x: 50, z: 25 }],
        [{ x: -50, z: -25 }, { x: 50, z: -25 }],
        [{ x: -50, z: 25 }, { x: 50, z: 25 }],
      ]
        .map((e) => key(e as FloorSegment))
        .sort(),
    )
  })

  it('the KIVIK is outlined as an L: 6 edges round the main seat and the chaise, none across the empty corner or inside', () => {
    const edges = footprintOutline(kivik())
    expect(edges.map(key).sort()).toEqual(
      [
        [{ x: -140, z: -81.5 }, { x: 140, z: -81.5 }], // the back
        [{ x: 140, z: -81.5 }, { x: 140, z: 13.5 }], // the right end
        [{ x: -50, z: 13.5 }, { x: 140, z: 13.5 }], // the main seat's front
        [{ x: -50, z: 13.5 }, { x: -50, z: 81.5 }], // the chaise's inner side
        [{ x: -140, z: 81.5 }, { x: -50, z: 81.5 }], // the chaise's front
        [{ x: -140, z: -81.5 }, { x: -140, z: 81.5 }], // the left end
      ]
        .map((e) => key(e as FloorSegment))
        .sort(),
    )
    // An L's outline is as long as its box's.
    expect(edges.reduce((sum, e) => sum + length(e), 0)).toBeCloseTo(2 * (280 + 163), 9)
  })
})
