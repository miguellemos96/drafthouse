// Code-made textures (#118): surfaces on parts, grain direction, and texture coordinates in cm.
import { describe, expect, it } from 'vitest'
import { boxUv, cylinderSideUv, grainAxis, SURFACE_REPEAT_CM, SURFACE_ROUGHNESS } from './surfaces.ts'
import { templates, type TemplateId } from './templates.ts'
import { sofaDefaults, sofaParts } from './sofas.ts'
import { cushion } from './toolkit.ts'

const surfacesOf = (id: TemplateId) => {
  const t = templates[id]
  return t.parts(t.defaultSize).map((p) => p.surface)
}

describe('grainAxis', () => {
  it('runs along the longest side', () => {
    expect(grainAxis({ width: 160, depth: 90, height: 4 })).toBe('x')
    expect(grainAxis({ width: 60, depth: 200, height: 4 })).toBe('z')
    expect(grainAxis({ width: 6, depth: 6, height: 71 })).toBe('y')
  })
})

describe('boxUv', () => {
  it('gives coordinates in cm, so a face twice as big gets twice the pattern, never a stretched one', () => {
    const up = { x: 0, y: 1, z: 0 }
    expect(boxUv({ x: 80, y: 2, z: 45 }, up, 'x')).toEqual({ u: 80, v: 45 })
    expect(boxUv({ x: 160, y: 2, z: 90 }, up, 'x')).toEqual({ u: 160, v: 90 })
  })

  it('lays u along the grain on every face that contains the grain axis', () => {
    const p = { x: 10, y: 20, z: 30 }
    // Grain along x: the top (normal y) and the front (normal z) both run u along x.
    expect(boxUv(p, { x: 0, y: 1, z: 0 }, 'x').u).toBe(10)
    expect(boxUv(p, { x: 0, y: 0, z: 1 }, 'x').u).toBe(10)
    // Grain up a leg: the leg's four sides run u up y.
    expect(boxUv(p, { x: 1, y: 0, z: 0 }, 'y').u).toBe(20)
    expect(boxUv(p, { x: 0, y: 0, z: -1 }, 'y').u).toBe(20)
    // Grain along z: the top and the side run u along z.
    expect(boxUv(p, { x: 0, y: 1, z: 0 }, 'z').u).toBe(30)
    expect(boxUv(p, { x: -1, y: 0, z: 0 }, 'z').u).toBe(30)
  })

  it('projects a rounded edge by the axis its normal mostly faces', () => {
    const p = { x: 10, y: 20, z: 30 }
    expect(boxUv(p, { x: 0.3, y: 0.9, z: 0.3 }, 'x')).toEqual({ u: 10, v: 30 })
    expect(boxUv(p, { x: 0.9, y: 0.3, z: 0.3 }, 'y')).toEqual({ u: 20, v: 30 })
  })

  it('uses the face axes on an end grain', () => {
    // A table's end, facing x, with the grain along x: u along z, v up y.
    expect(boxUv({ x: 80, y: 2, z: 30 }, { x: 1, y: 0, z: 0 }, 'x')).toEqual({ u: 30, v: 2 })
  })
})

describe('cylinderSideUv', () => {
  it('runs the grain up the cylinder and wraps the pattern around it, in cm', () => {
    const size = { width: 4, depth: 4 }
    expect(cylinderSideUv(20, 0, size)).toEqual({ u: 20, v: 0 })
    expect(cylinderSideUv(-5, 0.5, size).v).toBeCloseTo(2 * Math.PI)
    expect(cylinderSideUv(-5, 1, size).v).toBeCloseTo(4 * Math.PI)
  })
})

describe('surfaces on templates', () => {
  it('tables are wood, top and legs', () => {
    expect(surfacesOf('table')).toEqual(['wood', 'wood', 'wood', 'wood', 'wood'])
    expect(surfacesOf('desk').every((s) => s === 'wood')).toBe(true)
  })

  it('frames are wood: chairs, the bed base and headboard, wardrobes, shelves and TV units', () => {
    for (const id of ['chair', 'wardrobe', 'shelf', 'tv-unit'] as const) expect(surfacesOf(id).every((s) => s === 'wood')).toBe(true)
    // Base, mattress, headboard.
    expect(surfacesOf('bed')).toEqual(['wood', 'fabric', 'wood'])
  })

  it('upholstery is fabric: every cushion of a sofa and an armchair, and a mattress', () => {
    expect(cushion(0, 10, 0, 10, 0, 10)[0].surface).toBe('fabric')
    expect(surfacesOf('sofa').every((s) => s === 'fabric')).toBe(true)
    expect(surfacesOf('armchair').every((s) => s === 'fabric')).toBe(true)
    const size = { width: 280, depth: 163, height: 83 }
    expect(sofaParts('chaise-left', sofaDefaults(size, 'chaise-left')).every((p) => p.surface === 'fabric')).toBe(true)
  })

  it('leaves the plain box, lamps, rugs, the bathroom and the kitchen plain', () => {
    for (const id of ['box', 'lamp', 'rug', 'toilet', 'bidet', 'sink', 'bathtub', 'hob', 'oven', 'fridge', 'washer'] as const) {
      expect(surfacesOf(id).every((s) => s === undefined)).toBe(true)
    }
  })

  it('wood is less matte than fabric, and the patterns have a real size', () => {
    expect(SURFACE_ROUGHNESS.wood).toBeLessThan(SURFACE_ROUGHNESS.fabric)
    expect(SURFACE_REPEAT_CM.wood).toEqual({ u: 100, v: 30 })
    expect(SURFACE_REPEAT_CM.fabric.u).toBeLessThanOrEqual(2)
  })
})
