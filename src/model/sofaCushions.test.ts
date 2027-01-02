// Sofas and armchairs drawn with a base and separate seat and back cushions (#155).
import { describe, expect, it } from 'vitest'
import { SOFA_LAYOUTS, sofaDefaults, sofaParts, sofaProblems, sofaSize } from './sofas.ts'
import { templates, type Measurements, type Part } from './templates.ts'
import { BACK_CUSHION, SEAT_CUSHION } from './toolkit.ts'

const EPS = 1e-9
const LOOSE = ['modern', 'scandi', 'chaise']
const bounds = ({ center: c, size: s }: Part) => ({
  x0: c.x - s.width / 2, x1: c.x + s.width / 2,
  y0: c.y - s.height / 2, y1: c.y + s.height / 2,
  z0: c.z - s.depth / 2, z1: c.z + s.depth / 2,
})
const measures = (layout: string, width: number, changes: Measurements = {}): Measurements => ({ ...sofaDefaults({ width, depth: 95, height: 83 }, layout), ...changes })
const seatsOf = (parts: Part[]) => parts.filter((p) => p.crown?.face === 'top')
const backsOf = (parts: Part[], face = 'front') => parts.filter((p) => p.crown?.face === face)

describe('seat cushions', () => {
  it('are one per seat, about 65 cm wide, with gaps of 0.5 to 1 cm', () => {
    const widths = [[80, 1], [140, 2], [180, 2], [210, 3], [260, 3], [300, 4]]
    for (const [width, count] of widths) {
      const seats = seatsOf(templates.sofa.parts({ width, depth: 95, height: 83 })).map(bounds)
      expect(seats).toHaveLength(count)
      for (let i = 1; i < seats.length; i++) {
        expect(seats[i].x0 - seats[i - 1].x1).toBeGreaterThanOrEqual(0.5)
        expect(seats[i].x0 - seats[i - 1].x1).toBeLessThanOrEqual(1)
      }
    }
    for (const width of [180, 210, 235, 260, 300]) {
      for (const seat of seatsOf(templates.sofa.parts({ width, depth: 95, height: 83 }))) {
        expect(seat.size.width).toBeGreaterThanOrEqual(55)
        expect(seat.size.width).toBeLessThanOrEqual(75)
      }
    }
  })

  it('lie on the base, with no gap under them, and an armchair has one', () => {
    for (const id of ['sofa', 'armchair'] as const) {
      const parts = templates[id].parts(templates[id].defaultSize)
      const [base] = parts
      expect(bounds(base).y0).toBe(0)
      for (const seat of seatsOf(parts)) expect(bounds(seat).y0).toBeCloseTo(bounds(base).y1)
    }
    expect(seatsOf(templates.armchair.parts(templates.armchair.defaultSize))).toHaveLength(1)
  })

  it.each(LOOSE)('run under the back cushions of a %s sofa, up to the board, so there is no hollow', (style) => {
    for (const layout of ['straight', 'chaise-left']) {
      const parts = sofaParts(layout, measures(layout, 260), style)
      for (const seat of seatsOf(parts)) {
        for (const back of backsOf(parts)) expect(bounds(seat).z0).toBeCloseTo(bounds(back).z0)
      }
    }
  })
})

describe('back cushions', () => {
  it.each(LOOSE)('meet where the seat cushions of a %s sofa do', (style) => {
    for (const layout of SOFA_LAYOUTS) {
      for (const width of [210, 230, 250, 290]) {
        const parts = sofaParts(layout, measures(layout, width), style)
        const ends = (all: Part[]) => all.map((p) => [bounds(p).x0, bounds(p).x1].map((x) => x.toFixed(6)).join())
        const main = (all: Part[]) => all.filter((p) => bounds(p).z0 < -sofaSize(layout, measures(layout, width)).depth / 2 + 20)
        expect(ends(backsOf(parts))).toEqual(ends(main(seatsOf(parts))))
      }
    }
  })

  it('face the room: the front, and inward on the second side of a corner', () => {
    expect(backsOf(sofaParts('corner-left', measures('corner-left', 260)), 'right')).toHaveLength(1)
    expect(backsOf(sofaParts('corner-right', measures('corner-right', 260)), 'left')).toHaveLength(1)
    expect(backsOf(sofaParts('corner-right', measures('corner-right', 260)), 'right')).toHaveLength(0)
  })

  it('are 12 to 22 cm thick, with a thicker board behind them on a deep back', () => {
    for (const seatDepth of [75, 70, 60, 45]) {
      for (const back of backsOf(sofaParts('straight', measures('straight', 210, { seatDepth })))) {
        expect(back.size.depth).toBeGreaterThanOrEqual(BACK_CUSHION.thickness.min)
        expect(back.size.depth).toBeLessThanOrEqual(BACK_CUSHION.thickness.max)
        expect(bounds(back).z1).toBeCloseTo(-95 / 2 + 95 - seatDepth)
      }
    }
  })

  it.each(['corner-left', 'corner-right'])('are 12 to 22 cm thick on both sides of a %s sofa, with a board behind them on a deep back', (layout) => {
    for (const style of LOOSE) {
      for (const seatDepth of [75, 73, 72, 65, 60, 45]) {
        const m = measures(layout, 260, { seatDepth, cornerLength: 220 })
        const parts = sofaParts(layout, m, style)
        const second = layout === 'corner-left' ? 'right' : 'left'
        const side = backsOf(parts, second)
        expect(side.length).toBeGreaterThan(0)
        const thicknesses = [...backsOf(parts).map((p) => p.size.depth), ...side.map((p) => p.size.width)]
        for (const thickness of thicknesses) {
          expect(thickness).toBeGreaterThanOrEqual(BACK_CUSHION.thickness.min - EPS)
          expect(thickness).toBeLessThanOrEqual(BACK_CUSHION.thickness.max + EPS)
        }
        // The cushion still ends where the seat depth starts, and what it leaves of the back is a board at the outer edge.
        const fromEdge = (x: number) => 130 - Math.abs(x)
        for (const cushion of side) {
          const { x0, x1 } = bounds(cushion)
          const [outer, inner] = second === 'right' ? [x0, x1] : [x1, x0]
          expect(fromEdge(inner)).toBeCloseTo(95 - seatDepth)
          const boards = parts.filter((p) => !p.crown && bounds(p).y0 > 0 && p.size.depth > 60 && p.size.width < 60 && bounds(p).y1 > 62)
          expect(boards).toHaveLength(fromEdge(outer) > EPS ? 1 : 0)
          for (const board of boards) {
            const b = bounds(board)
            expect(second === 'right' ? b.x0 : b.x1).toBeCloseTo(second === 'right' ? -130 : 130)
            expect(second === 'right' ? b.x1 : b.x0).toBeCloseTo(outer)
          }
        }
      }
    }
  })

  it('give way to one padded back where there is no room for them', () => {
    const noRoom: Measurements[] = [{ seatDepth: 80 }, { seatHeight: 70 }]
    for (const change of noRoom) {
      const parts = sofaParts('straight', measures('straight', 210, change))
      expect(backsOf(parts)).toHaveLength(0)
      expect(parts.filter((p) => bounds(p).y1 === 83)).toHaveLength(1)
    }
  })
})

it('a narrow seat beside the corner joins the corner cushion', () => {
  const main = (width: number) => seatsOf(sofaParts('corner-left', measures('corner-left', width))).filter((p) => bounds(p).z0 < -60)
  expect(main(140)).toHaveLength(1)
  expect(main(190)).toHaveLength(2)
})

it('only a classic sofa has piping, on its seats', () => {
  const piped = (style: string) => sofaParts('straight', measures('straight', 210), style).filter((p) => p.piping)
  expect(piped('classic')).toEqual(seatsOf(sofaParts('straight', measures('straight', 210), 'classic')))
  for (const style of LOOSE) expect(piped(style)).toEqual([])
})

it('a modern sofa stays inside its size, with its cushions in real sizes, for any measurements within the limits', () => {
  for (const layout of SOFA_LAYOUTS) {
    for (const width of [1, 60, 210, 1000]) {
      for (const depth of [1, 40, 95]) {
        for (const height of [1, 83]) {
          for (const v of [0.4, 5, 45, 163]) {
            const m: Measurements = {
              width, depth, height,
              seatHeight: Math.min(v, height * 0.9), seatDepth: Math.min(v, depth * 0.9), armWidth: Math.min(v, width * 0.45), armHeight: v,
              chaiseWidth: Math.min(v, width * 0.95), chaiseDepth: depth + v, cornerLength: depth + v,
            }
            expect(sofaProblems(layout, m)).toEqual([])
            const size = sofaSize(layout, m)
            let worst = -Infinity
            for (const part of sofaParts(layout, m)) {
              const b = bounds(part)
              worst = Math.max(worst, -b.x0 - size.width / 2, b.x1 - size.width / 2, -b.z0 - size.depth / 2, b.z1 - size.depth / 2, -b.y0, b.y1 - size.height)
              expect(Math.min(part.size.width, part.size.height, part.size.depth)).toBeGreaterThan(0)
              if (part.crown?.face === 'top') expect(part.size.height).toBeLessThanOrEqual(SEAT_CUSHION.thickness.default + EPS)
            }
            expect(worst).toBeLessThanOrEqual(EPS)
          }
        }
      }
    }
  }
})
