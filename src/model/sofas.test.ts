import { describe, expect, it } from 'vitest'
import type { Item, Size } from './item.ts'
import { partsOf } from './placement.ts'
import { SOFA_LAYOUTS, sofaDefaults, sofaParts, sofaProblems, sofaSize } from './sofas.ts'
import { resolveMeasured, templates, type Measurements, type Part } from './templates.ts'

const EPS = 1e-9

// The IKEA KIVIK 3-seat sofa with a chaise longue.
const kivik: Measurements = {
  width: 280,
  depth: 95,
  height: 83,
  seatHeight: 45,
  seatDepth: 60,
  armWidth: 24,
  armHeight: 62,
  chaiseWidth: 90,
  chaiseDepth: 163,
}

const bounds = (p: Part) => ({
  x0: p.center.x - p.size.width / 2,
  x1: p.center.x + p.size.width / 2,
  y0: p.center.y - p.size.height / 2,
  y1: p.center.y + p.size.height / 2,
  z0: p.center.z - p.size.depth / 2,
  z1: p.center.z + p.size.depth / 2,
})

function expectInside(parts: Part[], size: Size): void {
  expect(parts.length).toBeGreaterThan(0)
  for (const part of parts) {
    const b = bounds(part)
    for (const v of [part.size.width, part.size.depth, part.size.height]) expect(v).toBeGreaterThan(0)
    expect(b.x0).toBeGreaterThanOrEqual(-size.width / 2 - EPS)
    expect(b.x1).toBeLessThanOrEqual(size.width / 2 + EPS)
    expect(b.y0).toBeGreaterThanOrEqual(-EPS)
    expect(b.y1).toBeLessThanOrEqual(size.height + EPS)
    expect(b.z0).toBeGreaterThanOrEqual(-size.depth / 2 - EPS)
    expect(b.z1).toBeLessThanOrEqual(size.depth / 2 + EPS)
  }
}

/** Parts that match all of the given bounds (only the keys given). */
const withBounds = (parts: Part[], want: Partial<ReturnType<typeof bounds>>) =>
  parts.filter((p) => {
    const b = bounds(p)
    return Object.entries(want).every(([k, v]) => Math.abs(b[k as keyof typeof b] - v) < EPS)
  })

describe('the KIVIK sofa with a chaise longue on the left', () => {
  const parts = sofaParts('chaise-left', kivik)

  it('is 280 × 163 × 83', () => {
    expect(sofaSize('chaise-left', kivik)).toEqual({ width: 280, depth: 163, height: 83 })
  })

  it('lies inside the box from (−140, 0, −81.5) to (140, 83, 81.5)', () => {
    expectInside(parts, { width: 280, depth: 163, height: 83 })
  })

  it('has every seat top at 45, and a back 35 deep that reaches 83', () => {
    // The chaise's cushion and three on the main seat, each on a base from the floor.
    const seats = parts.filter((p) => p.crown?.face === 'top')
    expect(seats).toHaveLength(4)
    for (const seat of seats) expect(bounds(seat).y1).toBeCloseTo(45)
    const bases = parts.filter((p) => bounds(p).y0 === 0 && bounds(p).y1 !== 62)
    expect(bases).toHaveLength(2)
    for (const base of bases) expect(bounds(base).y1).toBeCloseTo(45 - 14)
    // A back cushion for each seat, and one unbroken board behind them: 35 deep together.
    const backs = parts.filter((p) => bounds(p).y1 === 83)
    expect(backs).toHaveLength(4)
    for (const back of backs) expect(bounds(back).z1).toBeCloseTo(-81.5 + 35)
    const boards = parts.filter((p) => !p.crown && bounds(p).y0 > 0)
    expect(boards).toHaveLength(1)
    expect(bounds(boards[0]).z0).toBeCloseTo(-81.5)
    for (const back of backs) expect(bounds(back).z0).toBeCloseTo(bounds(boards[0]).z1)
  })

  it('has a chaise from x −140 to −50 running to z 81.5, with a 24 cm arm on the −X side', () => {
    const chaiseParts = parts.filter((p) => bounds(p).z1 > 13.5 + EPS)
    expect(Math.min(...chaiseParts.map((p) => bounds(p).x0))).toBeCloseTo(-140)
    expect(Math.max(...chaiseParts.map((p) => bounds(p).x1))).toBeCloseTo(-50)
    for (const p of chaiseParts) expect(bounds(p).z1).toBeCloseTo(81.5)
    expect(withBounds(chaiseParts, { x0: -140, x1: -116, y0: 0, z0: -81.5, z1: 81.5 })).toHaveLength(1)
    // Its base and its one long cushion, from the floor to 45.
    expect(withBounds(chaiseParts, { x0: -116, x1: -50, y0: 0, y1: 31 })).toHaveLength(1)
    expect(withBounds(chaiseParts, { x0: -116, x1: -50, y0: 31, y1: 45 })).toHaveLength(1)
  })

  it('has the main seat’s right arm from x 116 to 140', () => {
    expect(withBounds(parts, { x0: 116, x1: 140, y0: 0, z0: -81.5, z1: 13.5 })).toHaveLength(1)
  })

  it('is mirrored in X with chaise-right', () => {
    const mirror = (p: Part) => ({ ...p, center: { ...p.center, x: -p.center.x } })
    const right = sofaParts('chaise-right', kivik)
    expect(right).toHaveLength(parts.length)
    right.forEach((part, i) => {
      const expected = mirror(parts[i])
      expect(part.size).toEqual(expected.size)
      for (const k of ['x', 'y', 'z'] as const) expect(part.center[k]).toBeCloseTo(expected.center[k])
    })
  })
})

describe('straight sofa', () => {
  it('without measurements gives the same parts as today', () => {
    const size = { width: 210, depth: 95, height: 83 }
    // The sofa template's own parts are the ones drawn before measurements.
    expect(sofaParts('straight', sofaDefaults(size, 'straight'))).toEqual(templates.sofa.parts(size))
  })

  it('draws an item without a layout or measurements exactly as before', () => {
    const item: Item = {
      id: 's',
      name: 'Sofa',
      templateId: 'sofa',
      size: { width: 210, depth: 95, height: 83 },
      colour: '#888888',
      position: { x: 0, z: 0 },
      elevation: 0,
      rotation: 0,
      mount: 'floor',
    }
    expect(partsOf(item)).toEqual(templates.sofa.parts(item.size))
    expect(partsOf({ ...item, layout: 'straight' })).toEqual(templates.sofa.parts(item.size))
  })
})

describe('corner sofa', () => {
  const corner: Measurements = { ...sofaDefaults({ width: 260, depth: 95, height: 83 }, 'corner-left'), cornerLength: 220 }

  it('is width × corner length × height', () => {
    expect(sofaSize('corner-left', corner)).toEqual({ width: 260, depth: 220, height: 83 })
  })

  it('has a second side on the −X side, as deep as the first, with its own back and a front arm', () => {
    const parts = sofaParts('corner-left', corner)
    expectInside(parts, { width: 260, depth: 220, height: 83 })
    const side = parts.filter((p) => bounds(p).z1 > -110 + 95 + EPS)
    for (const p of side) {
      expect(bounds(p).x0).toBeCloseTo(-130)
      expect(bounds(p).x1).toBeLessThanOrEqual(-130 + 95 + EPS)
    }
    // Its back runs along its outer edge, as thick as the main back.
    expect(withBounds(side, { x0: -130, x1: -130 + 20, y1: 83 })).toHaveLength(1)
    // Its arm closes its front end.
    expect(withBounds(side, { x0: -130, x1: -35, z0: 110 - 20, z1: 110, y1: 62 })).toHaveLength(1)
  })

  it('is mirrored in X with corner-right', () => {
    const left = sofaParts('corner-left', corner)
    const right = sofaParts('corner-right', corner)
    right.forEach((part, i) => expect(part.center.x).toBeCloseTo(-left[i].center.x))
  })
})

describe('sofa limits', () => {
  it('accepts the KIVIK', () => {
    expect(sofaProblems('chaise-left', kivik)).toEqual([])
  })

  it('refuses a seat higher than the sofa, and a chaise wider than it', () => {
    expect(sofaProblems('chaise-left', { ...kivik, seatHeight: 90 })).toEqual(['seatHeight'])
    expect(sofaProblems('chaise-left', { ...kivik, chaiseWidth: 300 })).toEqual(['chaiseWidth'])
  })

  it.each([
    ['seatDepth', 95],
    ['armWidth', 140],
    ['chaiseDepth', 95],
    ['width', 0],
    ['armHeight', -1],
    ['seatHeight', Number.NaN],
  ])('refuses %s = %s', (name, value) => {
    expect(sofaProblems('chaise-left', { ...kivik, [name]: value })).toContain(name)
  })

  it('refuses a corner length no longer than the depth', () => {
    const corner = sofaDefaults({ width: 260, depth: 95, height: 83 }, 'corner-left')
    expect(sofaProblems('corner-left', corner)).toEqual([])
    expect(sofaProblems('corner-left', { ...corner, cornerLength: 95 })).toEqual(['cornerLength'])
  })

  it('names a missing measurement', () => {
    const rest = { ...kivik }
    delete rest.chaiseWidth
    expect(sofaProblems('chaise-left', rest)).toEqual(['chaiseWidth'])
  })

  it('keeps every layout inside its size box for any measurements within the limits', () => {
    const values = [5, 20, 45, 95, 163, 280]
    for (const layout of SOFA_LAYOUTS) {
      for (const width of [60, 280]) {
        for (const depth of [40, 95]) {
          for (const v of values) {
            const m: Measurements = {
              width,
              depth,
              height: 83,
              seatHeight: Math.min(v, 80),
              seatDepth: Math.min(v, depth - 1),
              armWidth: Math.min(v, width / 2 - 1),
              armHeight: v,
              chaiseWidth: Math.min(v, width - 1),
              chaiseDepth: depth + v,
              cornerLength: depth + v,
            }
            expect(sofaProblems(layout, m)).toEqual([])
            expectInside(sofaParts(layout, m), sofaSize(layout, m))
          }
        }
      }
    }
  })
})

describe('resolveMeasured', () => {
  const size = { width: 210, depth: 95, height: 83 }

  it('is null for an item without a layout or measurements, or a template that is not measured', () => {
    expect(resolveMeasured(templates.sofa, { size })).toBeNull()
    expect(resolveMeasured(templates.armchair, { size, layout: 'straight' })).toBeNull()
  })

  it('fills missing measurements with their defaults, and defaults the layout to straight', () => {
    expect(resolveMeasured(templates.sofa, { size, measurements: { seatHeight: 45 } })).toEqual({
      layout: 'straight',
      measurements: { ...sofaDefaults(size, 'straight'), seatHeight: 45 },
      problems: [],
    })
  })

  it('lists an unknown layout as a problem', () => {
    expect(resolveMeasured(templates.sofa, { size, layout: 'round' })?.problems).toEqual(['layout'])
  })

  it('draws a measured item from its measurements', () => {
    const item: Item = {
      id: 'k',
      name: 'KIVIK',
      templateId: 'sofa',
      size: { width: 280, depth: 163, height: 83 },
      colour: '#888888',
      position: { x: 0, z: 0 },
      elevation: 0,
      rotation: 0,
      mount: 'floor',
      layout: 'chaise-left',
      measurements: kivik,
    }
    expect(partsOf(item)).toEqual(sofaParts('chaise-left', kivik))
  })
})
