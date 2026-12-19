import { describe, expect, it } from 'vitest'
import { box, CUSHION_RADIUS, cushion, cylinder, disc, frame, LEG_SHADE, legs, panel, roundedBox, sidePanels, span, type Part } from './toolkit.ts'
import { templates } from './templates.ts'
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
      const [seat, back, leftArm, rightArm] = templates.sofa.parts(size)
      expect(leftArm.size.width).toBe(20)
      expect(rightArm.size.width).toBe(20)
      expect(bounds(seat).y1).toBe(42)
      expect(back.size.depth).toBe(20)
      for (const part of [seat, back, leftArm, rightArm]) expect(part.radius).toBe(CUSHION_RADIUS)
    }
  })

  it('an armchair is drawn with the same cushions as a straight sofa', () => {
    const size = templates.armchair.defaultSize
    expect(templates.armchair.parts(size)).toEqual(sofaParts('straight', sofaDefaults(size, 'straight')))
  })

  it('measured sofa layouts are drawn with cushions', () => {
    const kivik = { ...sofaDefaults({ width: 280, depth: 95, height: 83 }, 'chaise-left'), chaiseDepth: 163 }
    for (const part of sofaParts('chaise-left', kivik)) expect(part.radius).toBe(CUSHION_RADIUS)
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
