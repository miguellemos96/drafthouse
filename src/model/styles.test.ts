// Styles (#119): sofas in four looks at any size, chosen in the form and the panel, saved with the item.
import { describe, expect, it } from 'vitest'
import { catalog, styleStart } from './catalog.ts'
import { duplicateItem, setStyle } from './editItem.ts'
import { footprints } from './footprint.ts'
import { addItem, newHome } from './home.ts'
import type { Item } from './item.ts'
import { newItem } from './newItem.ts'
import { partsOf } from './placement.ts'
import { fromFile, MIGRATIONS, toFile } from './saveFile.ts'
import { SOFA_LAYOUTS, SOFA_STYLES, sofaDefaults, sofaParts, sofaProblems, sofaSize } from './sofas.ts'
import { templateIds, templates, type Measurements, type Part } from './templates.ts'

const STYLES = SOFA_STYLES.map((s) => s.id)
const NEW_STYLES = ['classic', 'scandi', 'chaise']
const EPS = 1e-9

const sofa = (changes: Partial<Item> = {}): Item => ({
  id: 'sofa',
  name: 'Sofa',
  templateId: 'sofa',
  size: { width: 210, depth: 95, height: 83 },
  colour: '#5b7083',
  position: { x: 0, z: 0 },
  elevation: 0,
  rotation: 0,
  mount: 'floor',
  ...changes,
})

const bounds = ({ center: c, size: s }: Part) => ({
  x0: c.x - s.width / 2, x1: c.x + s.width / 2,
  y0: c.y - s.height / 2, y1: c.y + s.height / 2,
  z0: c.z - s.depth / 2, z1: c.z + s.depth / 2,
})
const around = (parts: Part[]) => {
  const all = parts.map(bounds)
  const min = (k: 'x0' | 'y0' | 'z0') => Math.min(...all.map((b) => b[k]))
  const max = (k: 'x1' | 'y1' | 'z1') => Math.max(...all.map((b) => b[k]))
  return { width: max('x1') - min('x0'), height: max('y1') - min('y0'), depth: max('z1') - min('z0') }
}

const measures = (layout: string, width = 210): Measurements => sofaDefaults({ width, depth: 95, height: 83 }, layout)
const seatCushions = (parts: Part[], seat: number) => parts.filter((p) => p.segments === 3 && Math.abs(bounds(p).y1 - seat) < EPS)

describe('sofa styles', () => {
  it('are modern, classic, scandi and chaise, and only the sofa has styles', () => {
    expect(STYLES).toEqual(['modern', 'classic', 'scandi', 'chaise'])
    expect(templateIds.filter((id) => 'styles' in templates[id])).toEqual(['sofa'])
  })

  it('modern, no style and an unknown style are the look sofas had before', () => {
    for (const layout of SOFA_LAYOUTS) {
      const m = measures(layout)
      expect(sofaParts(layout, m, 'modern')).toEqual(sofaParts(layout, m))
      expect(sofaParts(layout, m, 'toString')).toEqual(sofaParts(layout, m))
    }
  })

  it('each looks different, with or without a layout', () => {
    for (const change of [{}, { layout: 'corner-left' }]) {
      const looks = STYLES.map((style) => JSON.stringify(partsOf(sofa({ ...change, style }))))
      expect(new Set(looks).size).toBe(STYLES.length)
    }
  })

  it.each(NEW_STYLES)('a %s sofa fills its size in every layout, with its seat at the seat height', (style) => {
    for (const layout of SOFA_LAYOUTS) {
      const m = measures(layout, 260)
      const parts = sofaParts(layout, m, style)
      const size = sofaSize(layout, m)
      const box = around(parts)
      expect(box.width).toBeCloseTo(size.width)
      expect(box.depth).toBeCloseTo(size.depth)
      expect(box.height).toBeCloseTo(size.height)
      expect(seatCushions(parts, m.seatHeight).length).toBeGreaterThan(1)
    }
  })

  it('stay inside the size box, with no empty part, for any measurements within the limits', () => {
    for (const layout of SOFA_LAYOUTS) {
      for (const width of [1, 60, 280, 1000]) {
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
              for (const style of NEW_STYLES) {
                for (const part of sofaParts(layout, m, style)) {
                  const b = bounds(part)
                  for (const side of Object.values(part.size)) expect(side).toBeGreaterThan(0)
                  expect(Math.max(-b.x0, b.x1)).toBeLessThanOrEqual(size.width / 2 + EPS)
                  expect(Math.max(-b.z0, b.z1)).toBeLessThanOrEqual(size.depth / 2 + EPS)
                  expect(b.y0).toBeGreaterThanOrEqual(-EPS)
                  expect(b.y1).toBeLessThanOrEqual(size.height + EPS)
                }
              }
            }
          }
        }
      }
    }
  })

  it.each(NEW_STYLES)('a wider %s sofa gets more cushions, not stretched ones, and keeps its other sizes', (style) => {
    const at = (width: number) => sofaParts('straight', measures('straight', width), style)
    const seats = (width: number) => seatCushions(at(width), 41.5)
    expect(seats(340).length).toBeGreaterThan(seats(180).length)
    for (const width of [180, 210, 340, 600]) for (const p of seats(width)) expect(p.size.width).toBeLessThan(105)
    const heights = (width: number) => [...new Set(at(width).map((p) => p.size.height.toFixed(3)))]
    expect(heights(340)).toEqual(heights(210))
  })

  it('classic has rolled arms and bun feet', () => {
    const parts = sofaParts('straight', measures('straight'), 'classic')
    const rolls = parts.filter((p) => p.axis)
    expect(rolls.map((p) => [p.axis, p.size.width, bounds(p).y1])).toEqual([['z', 20, 62], ['z', 20, 62]])
    const feet = parts.filter((p) => p.surface === 'wood')
    expect(feet.map((p) => [p.shape, p.size.height])).toEqual(Array(4).fill(['cylinder', 7]))
    // The arm that closes a corner sofa's second side rolls along the side's width.
    const corner = sofaParts('corner-left', measures('corner-left', 260), 'classic')
    expect(corner.filter((p) => p.axis).map((p) => p.axis)).toEqual(['x', 'z'])
  })

  it('classic has one upholstered back, unbroken over a chaise longue, and one along each side of a corner', () => {
    const backs = (layout: string) => sofaParts(layout, measures(layout, 260), 'classic').filter((p) => p.segments === 2 && bounds(p).y1 === 83)
    expect(backs('straight')).toHaveLength(1)
    expect(backs('chaise-left').map((p) => [p.size.width, p.size.depth])).toEqual([[220, 20]])
    expect(backs('corner-left').map((p) => p.size)).toHaveLength(2)
  })

  it('scandi stands on thin legs, two more under a chaise longue, with loose back cushions', () => {
    const m = measures('straight')
    const parts = sofaParts('straight', m, 'scandi')
    const legsOf = (all: Part[]) => all.filter((p) => p.surface === 'wood')
    expect(legsOf(parts).map((p) => [p.size.width, p.size.height])).toEqual(Array(4).fill([5, 16]))
    expect(parts.filter((p) => p.segments === 3 && Math.abs(bounds(p).y0 - m.seatHeight) < EPS)).toHaveLength(3)
    expect(legsOf(sofaParts('chaise-left', measures('chaise-left'), 'scandi'))).toHaveLength(6)
  })

  it('chaise stands on a plinth set back from its edges, with one long cushion on the chaise longue', () => {
    const m = measures('chaise-left', 250)
    const parts = sofaParts('chaise-left', m, 'chaise')
    const plinth = parts.filter((p) => p.surface === 'wood')
    expect(plinth).toHaveLength(2)
    for (const p of plinth) expect(bounds(p).x0).toBeCloseTo(-125 + 4)
    const long = seatCushions(parts, m.seatHeight).filter((p) => p.size.depth > 95)
    expect(long).toHaveLength(1)
    expect(bounds(long[0]).z1).toBeCloseTo(80)
  })

  it('a right layout mirrors the left one, legs included', () => {
    for (const style of NEW_STYLES) {
      for (const kind of ['chaise', 'corner']) {
        const left = sofaParts(`${kind}-left`, measures(`${kind}-left`), style)
        const right = sofaParts(`${kind}-right`, measures(`${kind}-right`), style)
        expect(right).toHaveLength(left.length)
        right.forEach((p, i) => {
          expect(p.center.x).toBeCloseTo(-left[i].center.x)
          expect(p.splay?.x ?? 0).toBeCloseTo(-(left[i].splay?.x ?? 0))
        })
      }
    }
  })

  it('the footprint is the same in every style', () => {
    for (const style of STYLES) expect(footprints(sofa({ layout: 'chaise-left', style }))).toEqual(footprints(sofa({ layout: 'chaise-left' })))
  })
})

describe('an item with a style', () => {
  it('setStyle changes only the style, and leaves an unknown style or another template alone', () => {
    const item = sofa({ layout: 'chaise-left' })
    expect(setStyle(item, 'classic')).toEqual({ ...item, style: 'classic' })
    expect(setStyle(item, 'baroque')).toBe(item)
    const table = sofa({ templateId: 'table' })
    expect(setStyle(table, 'classic')).toBe(table)
    expect(duplicateItem(setStyle(item, 'classic'), 'copy', { x: 1, z: 0 }).style).toBe('classic')
  })

  it('a new item keeps the style from the form, when its template has it', () => {
    const values = { name: 'Sofa', templateId: 'sofa', size: sofa().size, colour: '#8c8c8c' }
    expect(newItem({ rooms: [] }, null, { ...values, style: 'scandi' }).style).toBe('scandi')
    expect('style' in newItem({ rooms: [] }, null, values)).toBe(false)
    expect('style' in newItem({ rooms: [] }, null, { ...values, templateId: 'table', style: 'scandi' })).toBe(false)
  })
})

describe('the save file (format 3)', () => {
  it('keeps the style, and an item without one stays without', () => {
    const home = [sofa({ style: 'classic' }), sofa({ id: 'plain' })].reduce(addItem, newHome())
    expect(fromFile(toFile(home))).toEqual({ ok: true, home })
  })

  it('refuses a style the template does not have', () => {
    for (const change of [{ style: 'baroque' }, { style: 7 }, { style: 'classic', templateId: 'table' }]) {
      const file = JSON.parse(toFile(addItem(newHome(), sofa())))
      Object.assign(file.versions[0].items[0], change)
      expect(fromFile(JSON.stringify(file))).toEqual({ ok: false, error: 'not-a-home' })
    }
  })

  it('gives every sofa of a version 2 file the modern style, drawn as before, and leaves the rest', () => {
    const items = [sofa({ layout: 'chaise-left' }), sofa({ id: 'table', templateId: 'table' })]
    const home = items.reduce(addItem, newHome())
    const v2 = { ...JSON.parse(toFile(home)), formatVersion: 2 }
    v2.versions.push({ ...v2.versions[0], id: 'plan-a' })
    const read = fromFile(JSON.stringify(v2))
    if (!read.ok) throw new Error(read.error)
    expect(read.home.versions).toHaveLength(2)
    for (const version of read.home.versions) {
      expect(version.items).toEqual([{ ...items[0], style: 'modern' }, items[1]])
      expect(version.items.map(partsOf)).toEqual(items.map(partsOf))
    }
  })

  it('passes over a broken file, for the shape check to refuse', () => {
    for (const versions of [7, [7], [{ items: 7 }], [{ items: [null] }]]) expect(MIGRATIONS[2]({ versions })).toEqual({ versions })
  })
})

describe('the catalog', () => {
  it('lists every template, and the sofa once per style', () => {
    const entries = catalog()
    expect([...new Set(entries.map((e) => e.templateId))]).toEqual(templateIds)
    expect(entries.filter((e) => e.templateId === 'sofa').map((e) => e.style)).toEqual(STYLES)
    expect(entries).toHaveLength(templateIds.length + STYLES.length - 1)
  })

  it('starts the chaise sofa with a chaise longue, and the others straight at the default size', () => {
    const [modern, classic, scandi, chaise] = catalog().filter((e) => e.templateId === 'sofa')
    for (const e of [modern, classic, scandi]) expect([e.layout, e.size]).toEqual(['straight', templates.sofa.defaultSize])
    expect([chaise.layout, chaise.size]).toEqual(['chaise-left', { width: 250, depth: 160, height: 85 }])
    expect(styleStart('table')).toEqual({ size: templates.table.defaultSize, layout: undefined })
  })

  it('every entry makes an item that saves and loads', () => {
    const home = catalog()
      .map((e, i) => newItem({ rooms: [] }, null, { ...e, id: String(i), name: e.templateId, colour: '#8c8c8c' }))
      .reduce(addItem, newHome())
    expect(fromFile(toFile(home))).toEqual({ ok: true, home })
  })
})
