import { describe, expect, it } from 'vitest'
import { BACK_CUSHION, box, crownOffset, CUSHION_RADIUS, cushion, cylinder, disc, frame, LEG_SHADE, legs, panel, roundedBox, roundedSlab, SEAT_CUSHION, sidePanels, span, type Part } from './toolkit.ts'
import { RUG_RADIUS, rugParts, TABLETOP_BEVEL, TABLETOP_RADIUS, tableParts, templates } from './templates.ts'
import { sofaDefaults, sofaParts } from './sofas.ts'
import type { Size } from './item.ts'

const bounds = (p: Part) => ({
  x0: p.center.x - p.size.width / 2,
  x1: p.center.x + p.size.width / 2,
  y0: p.center.y - p.size.height / 2,
  y1: p.center.y + p.size.height / 2,
  z0: p.center.z - p.size.depth / 2,
  z1: p.center.z + p.size.depth / 2,
})

describe('box', () => {
  it('is centred on x and z and stands on y0', () => {
    expect(box(10, 5, -3, 40, 20, 30)).toEqual({ shape: 'box', center: { x: 10, y: 15, z: -3 }, size: { width: 40, depth: 30, height: 20 } })
  })

  it('carries a shade only when given one', () => {
    expect(box(0, 0, 0, 1, 1, 1, -0.2).shade).toBe(-0.2)
    expect('shade' in box(0, 0, 0, 1, 1, 1)).toBe(false)
  })

  it('is the panel piece', () => {
    expect(panel(0, 70, 0, 160, 4, 90)).toEqual(box(0, 70, 0, 160, 4, 90))
  })
})

describe('span', () => {
  it('fills the given extents', () => {
    const [part] = span(-10, 30, 0, 42, -40, 10)
    expect(bounds(part)).toEqual({ x0: -10, x1: 30, y0: 0, y1: 42, z0: -40, z1: 10 })
    expect(part.radius).toBeUndefined()
  })

  it('is nothing when it would be empty', () => {
    expect(span(0, 0, 0, 1, 0, 1)).toEqual([])
    expect(span(0, 1, 2, 1, 0, 1)).toEqual([])
  })
})

describe('roundedBox', () => {
  it('keeps its radius whatever its size', () => {
    expect(roundedBox(0, 0, 0, 80, 40, 90, 5).radius).toBe(5)
    expect(roundedBox(0, 0, 0, 300, 40, 90, 5).radius).toBe(5)
  })

  it('caps the radius at half its smallest side', () => {
    expect(roundedBox(0, 0, 0, 80, 6, 90, 5).radius).toBe(3)
  })

  it('has no radius when the radius is 0', () => {
    expect('radius' in roundedBox(0, 0, 0, 80, 6, 90, 0)).toBe(false)
  })
})

describe('cushion', () => {
  it('is a rounded block over the given extents, with the cushion radius', () => {
    const [part] = cushion(-50, 50, 0, 42, -45, 45, 0.3)
    expect(bounds(part)).toEqual({ x0: -50, x1: 50, y0: 0, y1: 42, z0: -45, z1: 45 })
    expect(part.shape).toBe('box')
    expect(part.radius).toBe(CUSHION_RADIUS)
    expect(part.shade).toBe(0.3)
  })

  it('is nothing when it would be empty', () => {
    expect(cushion(0, 10, 5, 5, 0, 10)).toEqual([])
  })
})

describe('crownOffset', () => {
  it('is nothing on the edges and the crown in the middle', () => {
    for (const at of [-1, -0.4, 0, 0.7, 1]) {
      for (const edge of [-1, 1]) {
        expect(crownOffset(edge, at, 2)).toBeCloseTo(0)
        expect(crownOffset(at, edge, 2)).toBeCloseTo(0)
      }
    }
    expect(crownOffset(0, 0, 2)).toBe(2)
  })

  it('is the same on both sides of the middle, and falls toward the edges', () => {
    for (const [u, v] of [[0.3, 0.6], [0.5, 0], [0.9, 0.2]]) {
      for (const [a, b] of [[-u, v], [u, -v], [-u, -v], [v, u]]) expect(crownOffset(a, b, 3)).toBeCloseTo(crownOffset(u, v, 3))
      expect(crownOffset(u, v, 3)).toBeLessThan(3)
      expect(crownOffset(u, v, 3)).toBeGreaterThan(0)
    }
    expect(crownOffset(0.5, 0.5, 2)).toBeCloseTo(2 * 0.75 * 0.75)
  })
})

describe('crowned cushions', () => {
  const top = (height: number) => ({ height, face: 'top' as const })
  const front = (height: number) => ({ height, face: 'front' as const })

  it('fill the same block as a flat one, crown included', () => {
    const [flat] = cushion(-30, 30, 28, 42, -40, 40)
    const [crowned] = cushion(-30, 30, 28, 42, -40, 40, undefined, { radius: 4, crown: top(2) })
    expect(crowned).toEqual({ ...flat, radius: 4, crown: top(2) })
    expect('crown' in flat).toBe(false)
  })

  it('have a crown of 1 to 3 cm on a seat and 2 to 5 cm on a back', () => {
    const seat = (crown: number) => cushion(0, 60, 0, 40, 0, 60, undefined, { crown: top(crown) })[0].crown!.height
    const back = (crown: number) => cushion(0, 60, 0, 40, 0, 60, undefined, { crown: front(crown) })[0].crown!.height
    expect([0.2, 2, 9].map(seat)).toEqual([1, 2, 3])
    expect([0.2, 3, 9].map(back)).toEqual([2, 3, 5])
  })

  it('cap the crown at a quarter of the thickness, and the radius at half of what is left', () => {
    const [seat] = cushion(0, 60, 0, 6, 0, 60, undefined, { radius: 6, crown: top(3) })
    expect(seat.crown!.height).toBe(1.5)
    expect(seat.radius).toBe(2.25)
    // A back's thickness is its depth, and a side's its width.
    expect(cushion(0, 60, 0, 40, 0, 8, undefined, { crown: front(5) })[0].crown!.height).toBe(2)
    expect(cushion(0, 8, 0, 40, 0, 60, undefined, { crown: { height: 5, face: 'right' } })[0].crown!.height).toBe(2)
  })

  it('have piping only when asked, of 0.4 to 0.6 cm', () => {
    const piping = (value?: boolean | number) => cushion(0, 60, 0, 14, 0, 60, undefined, { crown: top(2), piping: value })[0].piping
    expect([undefined, false, true, 0.1, 0.45, 3].map(piping)).toEqual([undefined, undefined, 0.5, 0.4, 0.45, 0.6])
  })

  it('keep a back\'s default radius of 6 when it is at its default thickness', () => {
    const { thickness, radius, crown } = BACK_CUSHION
    const [back] = cushion(0, 60, 0, 40, 0, thickness.default, undefined, { radius: radius.default, crown: front(crown.default) })
    expect(back.radius).toBe(6)
  })

  it('bulge as much on a one-seat sofa as on a three-seat one', () => {
    const sofa = (width: number) => templates.sofa.parts({ width, depth: 95, height: 83 })
    const crowns = (width: number, face: string) => sofa(width).filter((p) => p.crown?.face === face).map((p) => p.crown!.height)
    expect(crowns(100, 'top')).toEqual([SEAT_CUSHION.crown.default])
    expect(crowns(235, 'top')).toEqual(Array(3).fill(SEAT_CUSHION.crown.default))
    expect(crowns(100, 'front')).toEqual([BACK_CUSHION.crown.default])
    expect(crowns(235, 'front')).toEqual(Array(3).fill(BACK_CUSHION.crown.default))
  })
})

describe('cylinder and disc', () => {
  it('stands a cylinder on y0 with its diameters along X and Z', () => {
    expect(cylinder(3, 10, -4, 20, 30, 12, -0.1)).toEqual({
      shape: 'cylinder',
      center: { x: 3, y: 25, z: -4 },
      size: { width: 20, depth: 12, height: 30 },
      shade: -0.1,
    })
  })

  it('lays a disc along Z, facing the front, as wide as it is tall', () => {
    const part = disc(0, 40, 28, 35, 3)
    expect(part.shape).toBe('cylinder')
    expect(part.axis).toBe('z')
    expect(part.center).toEqual({ x: 0, y: 40, z: 28 })
    expect(part.size).toEqual({ width: 35, depth: 3, height: 35 })
  })
})

describe('legs', () => {
  it('puts four legs in the corners of the footprint, on the floor, in the leg shade', () => {
    const parts = legs({ width: 160, depth: 90 }, 6, 71)
    expect(parts).toHaveLength(4)
    expect(parts.map((p) => [bounds(p).x0, bounds(p).z0])).toEqual([
      [-80, -45],
      [74, -45],
      [74, 39],
      [-80, 39],
    ])
    for (const leg of parts) {
      expect(leg.shape).toBe('box')
      expect(bounds(leg).y0).toBe(0)
      expect(bounds(leg).y1).toBe(71)
      expect(leg.shade).toBe(LEG_SHADE)
    }
  })

  it('can be round', () => {
    expect(legs({ width: 45, depth: 50 }, 4, 41, 'cylinder').every((p) => p.shape === 'cylinder')).toBe(true)
  })
})

describe('sidePanels', () => {
  it('puts a board on each side, the full depth, in the leg shade', () => {
    const [left, right] = sidePanels(120, 60, 3, 72)
    expect(bounds(left)).toEqual({ x0: -60, x1: -57, y0: 0, y1: 72, z0: -30, z1: 30 })
    expect(bounds(right)).toEqual({ x0: 57, x1: 60, y0: 0, y1: 72, z0: -30, z1: 30 })
    expect(left.shade).toBe(LEG_SHADE)
  })
})

describe('frame', () => {
  it('puts four boards around a hollow: left, right, back and front', () => {
    const parts = frame({ width: 170, depth: 75 }, 8, 55)
    expect(parts.map(bounds)).toEqual([
      { x0: -85, x1: -77, y0: 0, y1: 55, z0: -37.5, z1: 37.5 },
      { x0: 77, x1: 85, y0: 0, y1: 55, z0: -37.5, z1: 37.5 },
      { x0: -77, x1: 77, y0: 0, y1: 55, z0: -37.5, z1: -29.5 },
      { x0: -77, x1: 77, y0: 0, y1: 55, z0: 29.5, z1: 37.5 },
    ])
  })
})

describe('templates drawn with the toolkit keep the real size of arms, legs and cushions', () => {
  const widths = (parts: Part[]) => parts.map((p) => p.size.width)

  it('a sofa keeps its arms 20 cm wide and its seat 42 cm high when it gets wider or deeper', () => {
    for (const size of [
      { width: 210, depth: 95, height: 85 },
      { width: 300, depth: 95, height: 85 },
      { width: 210, depth: 120, height: 90 },
    ]) {
      const parts = templates.sofa.parts(size)
      const [leftArm, rightArm] = parts.slice(-2)
      expect(leftArm.size.width).toBe(20)
      expect(rightArm.size.width).toBe(20)
      for (const arm of [leftArm, rightArm]) expect(arm.radius).toBe(CUSHION_RADIUS)
      const seats = parts.filter((p) => p.crown?.face === 'top')
      const backs = parts.filter((p) => p.crown?.face === 'front')
      const [base, board, ...others] = parts.slice(0, -2).filter((p) => !p.crown)
      expect(others).toEqual([])
      expect(backs).toHaveLength(seats.length)
      for (const seat of seats) {
        expect(bounds(seat).y1).toBe(42)
        expect(seat.size.height).toBe(14)
        expect(seat.radius).toBe(4)
      }
      for (const back of backs) {
        expect(board.size.depth + back.size.depth).toBe(20)
        // A 20 cm back leaves 14 for the cushion: 11 under its crown, so its edge is 5.5 instead of 6.
        expect(back.size.depth).toBe(14)
        expect(back.radius).toBe(5.5)
      }
      for (const part of [base, board]) expect(part.radius).toBe(2)
    }
  })

  it('an armchair is drawn with the same cushions as a straight sofa', () => {
    const size = templates.armchair.defaultSize
    expect(templates.armchair.parts(size)).toEqual(sofaParts('straight', sofaDefaults(size, 'straight')))
  })

  it('measured sofa layouts are drawn with cushions', () => {
    const kivik = { ...sofaDefaults({ width: 280, depth: 95, height: 83 }, 'chaise-left'), chaiseDepth: 163 }
    const radii = { top: 4, front: 5.5 } as Record<string, number>
    const parts = sofaParts('chaise-left', kivik)
    for (const part of parts.slice(0, -2)) expect(part.radius).toBe(part.crown ? radii[part.crown.face] : 2)
    for (const arm of parts.slice(-2)) expect(arm.radius).toBe(CUSHION_RADIUS)
  })

  it('a chair and a table keep their legs the same thickness when they get bigger', () => {
    const legThickness = (id: 'chair' | 'table', size: Size) => widths(templates[id].parts(size).filter((p) => p.shade === LEG_SHADE))
    expect(legThickness('chair', { width: 45, depth: 50, height: 85 })).toEqual([4, 4, 4, 4])
    expect(legThickness('chair', { width: 70, depth: 70, height: 100 })).toEqual([4, 4, 4, 4])
    expect(legThickness('table', { width: 160, depth: 90, height: 75 })).toEqual([6, 6, 6, 6])
    expect(legThickness('table', { width: 300, depth: 120, height: 75 })).toEqual([6, 6, 6, 6])
  })

  it('a bed keeps its mattress 20 cm thick, with the cushion radius, at any bed size', () => {
    for (const size of [templates.bed.defaultSize, { width: 200, depth: 220, height: 110 }]) {
      const mattress = templates.bed.parts(size)[1]
      expect(mattress.size.height).toBe(20)
      expect(mattress.radius).toBe(CUSHION_RADIUS)
    }
  })
})

describe('roundedSlab', () => {
  it('covers the given footprint and thickness, standing on y0', () => {
    const part = roundedSlab(5, 71, -2, 160, 4, 90, 5, 0.5, 0.1)
    expect(part.shape).toBe('roundedRect')
    expect(bounds(part)).toEqual({ x0: -75, x1: 85, y0: 71, y1: 75, z0: -47, z1: 43 })
    expect(part.shade).toBe(0.1)
  })

  it('keeps its corner radius and bevel whatever its size', () => {
    for (const [width, depth] of [[160, 90], [300, 120], [60, 60]]) {
      const part = roundedSlab(0, 0, 0, width, 4, depth, 5, 0.5)
      expect(part.cornerRadius).toBe(5)
      expect(part.bevel).toBe(0.5)
    }
  })

  it('caps the corner radius at half the shorter plan side: an oval, or a circle when square', () => {
    expect(roundedSlab(0, 0, 0, 160, 4, 90, 100).cornerRadius).toBe(45)
    expect(roundedSlab(0, 0, 0, 40, 4, 120, 100).cornerRadius).toBe(20)
    expect(roundedSlab(0, 0, 0, 80, 4, 80, 100).cornerRadius).toBe(40)
  })

  it('caps the bevel at a quarter of its thickness and at its corner radius', () => {
    expect(roundedSlab(0, 0, 0, 160, 1, 90, 5, 0.5).bevel).toBe(0.25)
    expect(roundedSlab(0, 0, 0, 160, 4, 90, 0.2, 0.5).bevel).toBe(0.2)
  })

  it('has no bevel when the bevel is 0', () => {
    expect('bevel' in roundedSlab(0, 0, 0, 200, 1, 140, 3)).toBe(false)
  })

  it('is a plain block with no corner radius', () => {
    expect(roundedSlab(0, 0, 0, 200, 1, 140, 0, 0.5)).toEqual(box(0, 0, 0, 200, 1, 140))
  })
})

describe('tables and rugs with round-cornered and oval outlines', () => {
  const size = templates.table.defaultSize

  it('a table top is square by default, as before', () => {
    expect(templates.table.parts(size)).toEqual(tableParts(size, 'square'))
    expect(templates.table.parts(size)[0].shape).toBe('box')
  })

  it('a table can have a rounded-corner top, with the default radius and bevel', () => {
    const [top] = tableParts(size, 'rounded')
    expect(top.shape).toBe('roundedRect')
    expect(top.cornerRadius).toBe(TABLETOP_RADIUS.default)
    expect(top.bevel).toBe(TABLETOP_BEVEL.default)
    expect(bounds(top)).toEqual({ x0: -80, x1: 80, y0: 71, y1: 75, z0: -45, z1: 45 })
  })

  it('a tabletop keeps its corner radius when the table is resized', () => {
    for (const s of [size, { width: 300, depth: 120, height: 75 }, { width: 80, depth: 80, height: 75 }]) {
      expect(tableParts(s, 'rounded')[0].cornerRadius).toBe(5)
    }
  })

  it('a tabletop corner radius stays between 3 and 15 cm, and the bevel between 0.3 and 1 cm', () => {
    expect(tableParts(size, 'rounded', 1, 0.1)[0]).toMatchObject({ cornerRadius: 3, bevel: 0.3 })
    expect(tableParts(size, 'rounded', 40, 3)[0]).toMatchObject({ cornerRadius: 15, bevel: 1 })
    expect(tableParts(size, 'rounded', 12, 0.8)[0]).toMatchObject({ cornerRadius: 12, bevel: 0.8 })
  })

  it('an oval tabletop has round ends half the depth across, over the same footprint', () => {
    const [top] = tableParts(size, 'oval')
    expect(top.cornerRadius).toBe(45)
    expect(bounds(top)).toEqual({ x0: -80, x1: 80, y0: 71, y1: 75, z0: -45, z1: 45 })
  })

  it('fits a rounded or oval table or rug inside its size box, with positive parts, at any size from 10 to 400 cm', () => {
    const lengths = [10, 17, 35, 52, 100, 173, 250, 333, 400]
    for (const width of lengths) {
      for (const depth of lengths) {
        for (const height of lengths) {
          const s = { width, depth, height }
          for (const outline of ['rounded', 'oval'] as const) {
            for (const part of [...tableParts(s, outline), ...rugParts(s, outline)]) {
              const b = bounds(part)
              expect(Math.min(part.size.width, part.size.depth, part.size.height)).toBeGreaterThan(0)
              expect(b.x0).toBeGreaterThanOrEqual(-width / 2 - 1e-9)
              expect(b.x1).toBeLessThanOrEqual(width / 2 + 1e-9)
              expect(b.z0).toBeGreaterThanOrEqual(-depth / 2 - 1e-9)
              expect(b.z1).toBeLessThanOrEqual(depth / 2 + 1e-9)
              expect(b.y0).toBeGreaterThanOrEqual(-1e-9)
              expect(b.y1).toBeLessThanOrEqual(height + 1e-9)
              if (part.shape === 'roundedRect') {
                expect(part.cornerRadius!).toBeLessThanOrEqual(Math.min(width, depth) / 2)
                expect(part.bevel ?? 0).toBeLessThanOrEqual(part.size.height / 4)
              }
            }
          }
        }
      }
    }
  })

  it('a table keeps its legs under a rounded or oval top', () => {
    for (const outline of ['rounded', 'oval'] as const) {
      const [top, ...legParts] = tableParts(size, outline)
      const r = top.cornerRadius!
      const inner = r - top.bevel!
      expect(legParts).toHaveLength(4)
      for (const leg of legParts) {
        // The leg's outer corner lies within the top's underside, which the bevel pulls in.
        const b = bounds(leg)
        const cx = Math.max(Math.abs(b.x0), Math.abs(b.x1))
        const cz = Math.max(Math.abs(b.z0), Math.abs(b.z1))
        const dx = Math.max(0, cx - (size.width / 2 - r))
        const dz = Math.max(0, cz - (size.depth / 2 - r))
        expect(Math.hypot(dx, dz)).toBeLessThanOrEqual(inner + 1e-9)
        expect(leg.size.width).toBe(6)
      }
    }
  })

  it('a rug is square by default and can have rounded corners or be oval, 1 cm thick over its footprint', () => {
    const rug = templates.rug.defaultSize
    expect(templates.rug.parts(rug)[0].shape).toBe('box')
    const [rounded] = rugParts(rug, 'rounded')
    expect(rounded.shape).toBe('roundedRect')
    expect(rounded.cornerRadius).toBe(RUG_RADIUS.default)
    expect(rounded.bevel).toBeUndefined()
    expect(bounds(rounded)).toEqual({ x0: -100, x1: 100, y0: 0, y1: 1, z0: -70, z1: 70 })
    const [oval] = rugParts(rug, 'oval')
    expect(oval.cornerRadius).toBe(70)
    expect(bounds(oval)).toEqual(bounds(rounded))
  })

  it('a rug keeps its corner radius when resized, between 2 and 10 cm', () => {
    expect(rugParts({ width: 300, depth: 200, height: 1 }, 'rounded')[0].cornerRadius).toBe(3)
    expect(rugParts({ width: 300, depth: 200, height: 1 }, 'rounded', 1)[0].cornerRadius).toBe(2)
    expect(rugParts({ width: 300, depth: 200, height: 1 }, 'rounded', 25)[0].cornerRadius).toBe(10)
  })
})
