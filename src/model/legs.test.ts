// Inset, tapered and splayed legs (#273).
import { describe, expect, it } from 'vitest'
import type { Size } from './item.ts'
import { OUTLINES, tableParts, templates } from './templates.ts'
import { LEG_SHADE, legs, type Part } from './toolkit.ts'

/** The sides of a leg's top and foot in plan. The centre is the leg's at mid height. */
const ends = ({ center, size, taper = 1, splay = { x: 0, z: 0 } }: Part) => {
  const end = (side: -1 | 1, scale: number) => {
    const x = center.x + (side * splay.x) / 2
    const z = center.z + (side * splay.z) / 2
    const w = (size.width * scale) / 2
    const d = (size.depth * scale) / 2
    return { x0: x - w, x1: x + w, z0: z - d, z1: z + d }
  }
  return { top: end(-1, 1), foot: end(1, taper) }
}

/** How far a rectangle's outermost side is from the edge of a footprint, along x and z. */
const insets = (r: ReturnType<typeof ends>['top'], { width, depth }: Pick<Size, 'width' | 'depth'>) => ({
  x: width / 2 - Math.max(-r.x0, r.x1),
  z: depth / 2 - Math.max(-r.z0, r.z1),
})

const splayOf = ({ splay }: Part) => [Math.abs(splay?.x ?? 0), Math.abs(splay?.z ?? 0)]
const legsOf = (parts: Part[]) => parts.filter((p) => p.shade === LEG_SHADE)

const FOOTPRINT = { width: 100, depth: 80 }

describe('legs', () => {
  it('are straight and flush with the corners unless told otherwise', () => {
    for (const shape of ['box', 'cylinder'] as const) {
      const plain = legs(FOOTPRINT, 4, 40, shape)
      expect(legs(FOOTPRINT, 4, 40, shape, { inset: 0, taper: 1, splay: 0 })).toEqual(plain)
      for (const leg of plain) {
        expect('taper' in leg || 'splay' in leg).toBe(false)
        expect(insets(ends(leg).top, FOOTPRINT)).toEqual({ x: 0, z: 0 })
      }
    }
  })

  it('stand in from the edge by the inset', () => {
    for (const leg of legs(FOOTPRINT, 4, 40, 'box', { inset: 5 })) {
      expect(insets(ends(leg).top, FOOTPRINT)).toEqual({ x: 5, z: 5 })
      expect(insets(ends(leg).foot, FOOTPRINT)).toEqual({ x: 5, z: 5 })
    }
  })

  it('taper to a thinner foot, and splay it outward from under the top', () => {
    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
    legs(FOOTPRINT, 4, 40, 'cylinder', { inset: 3, taper: 0.5, splay: 2 }).forEach((leg, i) => {
      const { top, foot } = ends(leg)
      expect(leg.size).toEqual({ width: 4, depth: 4, height: 40 })
      expect(foot.x1 - foot.x0).toBeCloseTo(2)
      expect(foot.z1 - foot.z0).toBeCloseTo(2)
      expect(insets(top, FOOTPRINT).x).toBeCloseTo(3)
      expect(insets(top, FOOTPRINT).z).toBeCloseTo(3)
      expect((foot.x0 + foot.x1 - top.x0 - top.x1) / 2).toBeCloseTo(2 * corners[i][0])
      expect((foot.z0 + foot.z1 - top.z0 - top.z1) / 2).toBeCloseTo(2 * corners[i][1])
    })
  })

  it('keep the taper between 0.5 and 1', () => {
    expect(legs(FOOTPRINT, 4, 40, 'box', { taper: 0.1 })[0].taper).toBe(0.5)
    expect('taper' in legs(FOOTPRINT, 4, 40, 'box', { taper: 2 })[0]).toBe(false)
  })

  it('on a smaller footprint give up the splay first, then the inset, and never the thickness', () => {
    const at = (side: number) => {
      const [leg] = legs({ width: side, depth: side }, 2, 40, 'box', { inset: 3, splay: 2 })
      return { thickness: leg.size.width, splay: splayOf(leg)[0], inset: insets(ends(leg).top, { width: side, depth: side }).x }
    }
    const sides = Array.from({ length: 60 }, (_, i) => 60 - i).filter((side) => side >= 5)
    let before = at(60)
    expect(before).toEqual({ thickness: 2, splay: 2, inset: 3 })
    let shrunkSplay = false
    for (const side of sides) {
      const now = at(side)
      expect(now.thickness).toBe(2)
      expect(now.splay).toBeLessThanOrEqual(before.splay + 1e-9)
      expect(now.inset).toBeLessThanOrEqual(before.inset + 1e-9)
      if (now.splay > 1e-9 && now.splay < 2 - 1e-9) {
        shrunkSplay = true
        expect(now.inset).toBeCloseTo(3)
      }
      if (now.inset < 3 - 1e-9) expect(now.splay).toBeCloseTo(0)
      before = now
    }
    expect(shrunkSplay).toBe(true)
    expect(before.inset).toBeLessThan(1)
  })

  it('keep a square leg\'s chamfer small enough for its foot', () => {
    expect(legs(FOOTPRINT, 6, 40, 'box', { taper: 0.5 })[0].radius).toBe(0.4)
    expect(legs(FOOTPRINT, 0.8, 40, 'box', { taper: 0.5 })[0].radius).toBeCloseTo(0.2)
  })

  it('do not splay far on a very low item', () => {
    for (const leg of legs(FOOTPRINT, 4, 2, 'cylinder', { inset: 3, splay: 3 })) expect(splayOf(leg)[0]).toBeLessThanOrEqual(0.2 + 1e-9)
  })
})

describe('table and chair legs', () => {
  const SIDES = [1, 5, 10, 20, 45, 90, 160, 500]

  it('stand on the floor with every top and foot inside the footprint, at any size', () => {
    for (const width of SIDES) {
      for (const depth of SIDES) {
        for (const height of SIDES) {
          const size = { width, depth, height }
          for (const parts of [templates.chair.parts(size), ...OUTLINES.map((outline) => tableParts(size, outline))]) {
            const found = legsOf(parts)
            expect(found).toHaveLength(4)
            for (const leg of found) {
              expect(leg.center.y - leg.size.height / 2).toBeCloseTo(0)
              for (const end of Object.values(ends(leg))) {
                const { x, z } = insets(end, size)
                expect(x).toBeGreaterThanOrEqual(-1e-9)
                expect(z).toBeGreaterThanOrEqual(-1e-9)
              }
            }
          }
        }
      }
    }
  })

  it('a table has square legs 6 cm in, tapered to 70 %, with upright outer faces, however big it is', () => {
    for (const size of [templates.table.defaultSize, { width: 300, depth: 120, height: 90 }]) {
      for (const leg of legsOf(templates.table.parts(size))) {
        const { top, foot } = ends(leg)
        expect(leg.shape).toBe('box')
        expect(leg.size.width).toBe(6)
        expect(leg.taper).toBe(0.7)
        for (const end of [top, foot]) {
          expect(insets(end, size).x).toBeCloseTo(6)
          expect(insets(end, size).z).toBeCloseTo(6)
        }
      }
    }
  })

  it('a table keeps the outer faces of its legs upright at any size', () => {
    for (const width of SIDES) {
      for (const outline of OUTLINES) {
        const size = { width, depth: 60, height: 75 }
        for (const leg of legsOf(tableParts(size, outline))) {
          const { top, foot } = ends(leg)
          expect(insets(foot, size).x).toBeCloseTo(insets(top, size).x)
          expect(insets(foot, size).z).toBeCloseTo(insets(top, size).z)
        }
      }
    }
  })

  it('under a rounded or oval top the inset adds to the one that keeps the legs under the rim', () => {
    const size = templates.table.defaultSize
    for (const outline of ['rounded', 'oval'] as const) {
      const [top, leg] = tableParts(size, outline)
      // The leg would touch the arc of the top's underside at 45° without its own inset.
      const rim = top.cornerRadius! - (top.cornerRadius! - top.bevel!) / Math.SQRT2
      expect(insets(ends(leg).top, size).x).toBeCloseTo(rim + 6)
      expect(insets(ends(leg).top, size).z).toBeCloseTo(rim + 6)
    }
  })

  it('a chair has round legs 2 cm in, tapered to 70 % and splayed 2 cm, however big it is', () => {
    for (const size of [templates.chair.defaultSize, { width: 90, depth: 80, height: 120 }]) {
      for (const leg of legsOf(templates.chair.parts(size))) {
        expect(leg.shape).toBe('cylinder')
        expect(leg.size.width).toBe(4)
        expect(leg.taper).toBe(0.7)
        expect(splayOf(leg)[0]).toBeCloseTo(2)
        expect(splayOf(leg)[1]).toBeCloseTo(2)
        expect(insets(ends(leg).top, size).x).toBeCloseTo(2)
        expect(insets(ends(leg).top, size).z).toBeCloseTo(2)
      }
    }
  })
})
