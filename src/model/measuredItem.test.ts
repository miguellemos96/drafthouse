import { describe, expect, it } from 'vitest'
import { measuredItemValues, measuredValuesOf, measurementErrors, measurementsFor } from './measuredItem.ts'
import { newItem, type ItemFormValues } from './newItem.ts'
import type { Plan } from './plan.ts'
import { SOFA_LAYOUTS, sofaDimensions } from './sofas.ts'
import { templates } from './templates.ts'

const sofa = templates.sofa
const measured = sofa.measured!

// The IKEA KIVIK sofa with a chaise longue, as typed into the form.
const KIVIK = { width: 280, depth: 95, height: 83, seatHeight: 45, seatDepth: 60, armWidth: 24, armHeight: 62, chaiseWidth: 90, chaiseDepth: 163 }

describe('the form fields of a measured sofa', () => {
  it('the straight layout starts at the defaults from the sofa’s default size', () => {
    expect(measurementsFor(measured, 'straight', sofa.defaultSize)).toEqual({
      width: 210,
      depth: 95,
      height: 83,
      seatHeight: 41.5,
      seatDepth: 75,
      armWidth: 20,
      armHeight: 62,
    })
  })

  it('a chaise longue adds the chaise width and depth at 90 and 160; a corner adds the corner length', () => {
    const chaise = measurementsFor(measured, 'chaise-left', sofa.defaultSize)
    expect(Object.keys(chaise)).toEqual(['width', 'depth', 'height', 'seatHeight', 'seatDepth', 'armWidth', 'armHeight', 'chaiseWidth', 'chaiseDepth'])
    expect(chaise).toMatchObject({ chaiseWidth: 90, chaiseDepth: 160 })
    expect(measurementsFor(measured, 'corner-right', sofa.defaultSize)).toMatchObject({ cornerLength: 200 })
    expect(measurementsFor(measured, 'corner-right', sofa.defaultSize)).not.toHaveProperty('chaiseWidth')
  })

  it('keeps the given measurements the layout uses and drops the others', () => {
    const corner = measurementsFor(measured, 'corner-left', { width: 280, depth: 163, height: 83 }, KIVIK)
    expect(corner).toEqual({ width: 280, depth: 95, height: 83, seatHeight: 45, seatDepth: 60, armWidth: 24, armHeight: 62, cornerLength: 200 })
  })
})

describe('measurementErrors', () => {
  it('names the seat height when it is above the height', () => {
    expect(measurementErrors(measured, 'chaise-left', { ...KIVIK, seatHeight: 90 })).toEqual(['seatHeight'])
  })

  it('names each wrong measurement in form order, including one over 1000 cm', () => {
    expect(measurementErrors(measured, 'chaise-left', { ...KIVIK, chaiseDepth: 1200, armWidth: 0 })).toEqual(['armWidth', 'chaiseDepth'])
    expect(measurementErrors(measured, 'chaise-left', { ...KIVIK, chaiseDepth: Number.NaN })).toEqual(['chaiseDepth'])
  })

  it('is empty for the KIVIK', () => {
    expect(measurementErrors(measured, 'chaise-left', KIVIK)).toEqual([])
  })
})

describe('measuredItemValues', () => {
  it('gives the KIVIK with a left chaise longue a size of 280 × 163 × 83', () => {
    expect(measuredItemValues(measured, 'chaise-left', KIVIK)).toEqual({ layout: 'chaise-left', measurements: KIVIK, size: { width: 280, depth: 163, height: 83 } })
  })

  it('saves only the measurements of the layout', () => {
    expect(measuredItemValues(measured, 'straight', KIVIK).measurements).not.toHaveProperty('chaiseDepth')
    expect(measuredItemValues(measured, 'straight', KIVIK).size).toEqual({ width: 280, depth: 95, height: 83 })
  })
})

describe('measuredValuesOf', () => {
  it('is null for a template that is not measured', () => {
    expect(measuredValuesOf(templates.table, { size: { width: 160, depth: 90, height: 75 } })).toBeNull()
  })

  it('shows a sofa saved before measurements as straight, with defaults from its size', () => {
    expect(measuredValuesOf(sofa, { size: { width: 210, depth: 95, height: 83 } })).toEqual({
      layout: 'straight',
      measurements: measurementsFor(measured, 'straight', { width: 210, depth: 95, height: 83 }),
    })
  })

  it('shows a measured sofa’s own layout and measurements', () => {
    expect(measuredValuesOf(sofa, { size: { width: 280, depth: 163, height: 83 }, layout: 'chaise-left', measurements: KIVIK })).toEqual({
      layout: 'chaise-left',
      measurements: KIVIK,
    })
  })

  it('shows an unknown layout as the first one', () => {
    expect(measuredValuesOf(sofa, { size: { width: 210, depth: 95, height: 83 }, layout: 'round' })?.layout).toBe('straight')
  })
})

describe('the labelled drawing', () => {
  it('has one line per measurement of each layout, in form order', () => {
    for (const layout of SOFA_LAYOUTS) {
      const m = measurementsFor(measured, layout, sofa.defaultSize)
      expect(sofaDimensions(layout, m).map((d) => d.name)).toEqual(measured.measurementNames(layout))
    }
  })

  it('draws the chaise on the left for chaise-left and mirrors it for chaise-right', () => {
    const left = sofaDimensions('chaise-left', KIVIK).find((d) => d.name === 'chaiseDepth')!
    const right = sofaDimensions('chaise-right', KIVIK).find((d) => d.name === 'chaiseDepth')!
    expect(left).toEqual({ name: 'chaiseDepth', view: 'top', a: { x: -140, y: -81.5 }, b: { x: -140, y: 81.5 }, offset: -15 })
    expect(right).toEqual({ ...left, a: { x: 140, y: -81.5 }, b: { x: 140, y: 81.5 }, offset: 15 })
  })

  it('puts the heights in the front view, up from the floor', () => {
    const height = sofaDimensions('straight', KIVIK).find((d) => d.name === 'height')!
    expect(height).toMatchObject({ view: 'front', a: { y: 0 }, b: { y: -83 } })
  })
})

describe('newItem with measurements', () => {
  it('keeps the layout and measurements', () => {
    const plan: Plan = { rooms: [] }
    const values: ItemFormValues = { name: 'KIVIK', templateId: 'sofa', colour: '#556677', ...measuredItemValues(measured, 'chaise-left', KIVIK) }
    const item = newItem(plan, null, values)
    expect(item).toMatchObject({ layout: 'chaise-left', measurements: KIVIK, size: { width: 280, depth: 163, height: 83 } })
  })
})
