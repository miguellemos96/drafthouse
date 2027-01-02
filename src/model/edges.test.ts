// Rounded and chamfered edges on furniture parts (#145).
import { describe, expect, it } from 'vitest'
import { sofaDefaults, sofaParts } from './sofas.ts'
import { sharpPoint } from './surfaces.ts'
import { templateIds, templates, type TemplateId } from './templates.ts'
import { box, edged, EDGES, frame, legs, padded, roundedBox, sidePanels, type Edge, type Part } from './toolkit.ts'

const edgeOf = ({ radius, segments }: Part) => ({ radius, segments })
const partsOf = (id: TemplateId): Part[] => templates[id].parts(templates[id].defaultSize)
const smallestSide = ({ size }: Part) => Math.min(size.width, size.depth, size.height)

describe('edges', () => {
  it('has the radius and segments of each kind of part', () => {
    const defaults = Object.fromEntries(Object.entries(EDGES).map(([edge, { radius, segments }]) => [edge, [radius.min, radius.default, radius.max, segments]]))
    expect(defaults).toEqual({
      carcass: [0.3, 0.4, 0.5, 1],
      door: [0.2, 0.3, 0.4, 1],
      shelf: [0.3, 0.5, 1, 1],
      arm: [2, 4, 8, 2],
      back: [2, 3, 5, 2],
      headboard: [2, 3, 5, 2],
      cushion: [3, 5, 8, 3],
      mattress: [4, 6, 8, 3],
      pouffe: [5, 6, 10, 3],
    })
  })

  it.each(Object.keys(EDGES) as Edge[])('gives a %s its default edge, the same when the part is resized', (edge) => {
    const expected = { radius: EDGES[edge].radius.default, segments: EDGES[edge].segments }
    for (const [width, height, depth] of [[60, 60, 60], [300, 60, 60], [60, 200, 90]]) {
      expect(edgeOf(edged(edge, box(0, 0, 0, width, height, depth)))).toEqual(expected)
    }
  })

  it('caps the radius at half the smallest side, whichever side that is', () => {
    expect(edged('cushion', box(0, 0, 0, 6, 50, 50)).radius).toBe(3)
    expect(edged('cushion', box(0, 0, 0, 50, 6, 50)).radius).toBe(3)
    expect(edged('cushion', box(0, 0, 0, 50, 50, 6)).radius).toBe(3)
  })

  it("keeps a given radius within the kind's range", () => {
    const block = box(0, 0, 0, 100, 100, 100)
    expect(edged('arm', block, 1).radius).toBe(2)
    expect(edged('arm', block, 5).radius).toBe(5)
    expect(edged('arm', block, 20).radius).toBe(8)
  })

  it('leaves the part it is given as it was, and keeps everything but the edge', () => {
    const block = box(1, 2, 3, 40, 50, 60, -0.2)
    expect(edged('door', block)).toEqual({ ...block, radius: 0.3, segments: 1 })
    expect('radius' in block).toBe(false)
  })

  it('rounds a rounded box with 3 segments unless told otherwise', () => {
    expect(edgeOf(roundedBox(0, 0, 0, 80, 40, 90, 5))).toEqual({ radius: 5, segments: 3 })
  })

  it('pads a block in fabric, or gives nothing when it would be empty', () => {
    expect(padded('pouffe', -20, 20, 0, 40, -20, 20)).toEqual([{ ...box(0, 0, 0, 40, 40, 40), radius: 6, segments: 3, surface: 'fabric' }])
    expect(padded('pouffe', 0, 0, 0, 40, -20, 20)).toEqual([])
  })

  it('chamfers square legs and side panels, and leaves round legs and frames alone', () => {
    const footprint = { width: 160, depth: 90 }
    for (const part of [...legs(footprint, 6, 70), ...sidePanels(160, 90, 3, 70)]) {
      expect(edgeOf(part)).toEqual({ radius: 0.4, segments: 1 })
    }
    for (const part of [...legs(footprint, 4, 70, 'cylinder'), ...frame(footprint, 8, 50)]) expect('radius' in part).toBe(false)
  })
})

describe('templates with rounded edges', () => {
  // A rug is flat, a bathtub is one moulded piece, and a box can be anything.
  const SHARP: TemplateId[] = ['rug', 'bathtub', 'box']
  const edges = (id: TemplateId) => partsOf(id).map(edgeOf)
  const carcass = { radius: 0.4, segments: 1 }
  const door = { radius: 0.3, segments: 1 }
  const shelf = { radius: 0.5, segments: 1 }

  it('chamfers cabinets, doors, shelves and tabletops', () => {
    expect(edges('wardrobe')).toEqual([carcass, door, door])
    expect(edges('fridge')).toEqual([carcass, door, door])
    expect(edges('oven')).toEqual([carcass, door])
    expect(edges('tv-unit')).toEqual([carcass])
    expect(edges('shelf')).toEqual([carcass, carcass, shelf, shelf, shelf, shelf])
    expect(edges('table')).toEqual([shelf, carcass, carcass, carcass, carcass])
    expect(edges('desk')).toEqual([shelf, carcass, carcass])
  })

  it('rounds a sofa: 3 segments on cushions, 2 on the base, the board behind the back and the arms, in every layout', () => {
    const segments = (layout: string) => sofaParts(layout, sofaDefaults({ width: 280, depth: 95, height: 83 }, layout)).map((p) => p.segments)
    // Bases, seat cushions, board, back cushions, arms.
    expect(segments('straight')).toEqual([2, 3, 3, 3, 3, 2, 3, 3, 3, 3, 2, 2])
    expect(segments('chaise-left')).toEqual([2, 2, 3, 3, 3, 3, 2, 3, 3, 3, 3, 2, 2])
    expect(segments('corner-right')).toEqual([2, 2, 3, 3, 3, 3, 3, 2, 3, 3, 3, 3, 3, 2, 2])
  })

  it("rounds a bed's mattress and headboard, and chamfers its base", () => {
    const [base, mattress, headboard] = partsOf('bed')
    expect(edgeOf(base)).toEqual(carcass)
    expect(mattress.segments).toBe(3)
    expect(edgeOf(headboard)).toEqual({ radius: 3, segments: 2 })
  })

  it.each(templateIds.filter((id) => !SHARP.includes(id)))('gives every block of a %s an edge that fits it, at any size', (id) => {
    for (const size of [templates[id].defaultSize, { width: 1, depth: 1, height: 1 }, { width: 500, depth: 20, height: 250 }]) {
      for (const part of templates[id].parts(size)) {
        if (part.shape !== 'box') continue
        expect(part.radius).toBeGreaterThan(0)
        expect(part.radius).toBeLessThanOrEqual(smallestSide(part) / 2)
        expect(part.segments).toBeGreaterThanOrEqual(1)
      }
    }
  })

  it.each(SHARP)('leaves a %s sharp', (id) => {
    for (const part of partsOf(id)) expect('radius' in part).toBe(false)
  })
})

describe('sharpPoint', () => {
  const d = Math.SQRT1_2

  it('leaves a point on the flat of a face where it is', () => {
    expect(sharpPoint({ x: 10, y: 20, z: 5 }, { x: 0, y: 1, z: 0 }, 'y', 2)).toEqual({ x: 10, y: 20, z: 5 })
  })

  it('puts the middle of a rounded edge on the sharp edge it was rounded from', () => {
    // A block reaching x = 50 and y = 20, rounded by 2.
    const p = sharpPoint({ x: 48 + 2 * d, y: 18 + 2 * d, z: 5 }, { x: d, y: d, z: 0 }, 'y', 2)
    expect(p.x).toBeCloseTo(50)
    expect(p.y).toBeCloseTo(20)
    expect(p.z).toBeCloseTo(5)
  })
})
