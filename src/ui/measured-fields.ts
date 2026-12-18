// The layout pictures, the labelled drawing and the measurement fields of a measured item, shared by the
// item form and the item panel. The width, depth and height fields are the host's own size fields, moved
// in here while the template is measured, so each number has one field. See "Measured furniture" in docs/spec.md.
import { t, type StringKey } from '../i18n/index.ts'
import type { Size } from '../model/item.ts'
import { measurementErrors, measurementsFor } from '../model/measuredItem.ts'
import { SIZE_FIELDS, type SizeField } from '../model/newItem.ts'
import type { MeasuredTemplate, Measurements, Part } from '../model/templates.ts'

export type Field = { label: HTMLLabelElement; text: HTMLSpanElement; input: HTMLInputElement }

const isSizeField = (name: string): name is SizeField => (SIZE_FIELDS as string[]).includes(name)

/** A measurement's field label: the size labels for width, depth and height. */
export const measurementLabel = (name: string): string =>
  isSizeField(name) ? t(`item.form.${name}` satisfies StringKey) : t(`measure.${name}` as StringKey)

export const layoutName = (layout: string): string => t(`measure.layout.${layout}` as StringKey)

/** The letter of the n-th measurement in the drawing and beside its field: A, B, C… */
const letter = (index: number) => String.fromCharCode(65 + index)

const SVG = 'http://www.w3.org/2000/svg'
const svgElement = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}) => {
  const element = document.createElementNS(SVG, tag)
  for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, String(value))
  return element
}

type Rect = { x0: number; y0: number; x1: number; y1: number }

/** The parts seen from above (x and z) or from the front (x and minus the height), as drawing rectangles. */
const project = (parts: Part[], view: 'top' | 'front'): Rect[] =>
  parts.map(({ center: c, size: s }) =>
    view === 'top'
      ? { x0: c.x - s.width / 2, x1: c.x + s.width / 2, y0: c.z - s.depth / 2, y1: c.z + s.depth / 2 }
      : { x0: c.x - s.width / 2, x1: c.x + s.width / 2, y0: -(c.y + s.height / 2), y1: -(c.y - s.height / 2) },
  )

const boundsOf = (rects: Rect[]): Rect => ({
  x0: Math.min(...rects.map((r) => r.x0)),
  y0: Math.min(...rects.map((r) => r.y0)),
  x1: Math.max(...rects.map((r) => r.x1)),
  y1: Math.max(...rects.map((r) => r.y1)),
})

const rectElement = (r: Rect, dy = 0) =>
  svgElement('rect', { x: r.x0, y: r.y0 + dy, width: r.x1 - r.x0, height: r.y1 - r.y0, fill: '#dfe6ee', stroke: '#51606f', 'stroke-width': 1.5 })

/** What to draw: the measurements when they fit together, else the layout's defaults from the given size. */
const drawable = (measured: MeasuredTemplate, layout: string, m: Measurements, base: Size): Measurements =>
  measurementErrors(measured, layout, m).length === 0 ? m : measurementsFor(measured, layout, base)

/** A small top-view picture of a layout, front at the bottom, drawn from its default measurements. */
function layoutPicture(measured: MeasuredTemplate, layout: string, base: Size): SVGSVGElement {
  const rects = project(measured.parts(layout, measurementsFor(measured, layout, base)), 'top')
  const b = boundsOf(rects)
  const pad = 8
  const svg = svgElement('svg', { viewBox: `${b.x0 - pad} ${b.y0 - pad} ${b.x1 - b.x0 + 2 * pad} ${b.y1 - b.y0 + 2 * pad}`, width: 56, height: 40, 'aria-hidden': 'true' })
  svg.classList.add('layout-picture')
  svg.append(...rects.map((r) => rectElement(r)))
  return svg
}

/**
 * The labelled drawing: the top view, with the front view below it, and a lettered line per measurement.
 * The letters match the ones beside the fields.
 */
function measureDrawing(measured: MeasuredTemplate, layout: string, m: Measurements): SVGSVGElement {
  const names = measured.measurementNames(layout)
  const parts = measured.parts(layout, m)
  const top = project(parts, 'top')
  const front = project(parts, 'front')
  const dims = measured.dimensions(layout, m)
  const moved = dims.map((d) => {
    const level = d.a.y === d.b.y
    const dx = level ? 0 : d.offset
    const dy = level ? d.offset : 0
    return { ...d, a: { x: d.a.x + dx, y: d.a.y + dy }, b: { x: d.b.x + dx, y: d.b.y + dy }, level }
  })
  const lineRects = (view: 'top' | 'front') =>
    moved.filter((d) => d.view === view).map((d) => ({ x0: Math.min(d.a.x, d.b.x), x1: Math.max(d.a.x, d.b.x), y0: Math.min(d.a.y, d.b.y), y1: Math.max(d.a.y, d.b.y) }))
  const topBounds = boundsOf([...top, ...lineRects('top')])
  const frontBounds = boundsOf([...front, ...lineRects('front')])
  const gap = 40
  // The front view sits below the top view.
  const shift = topBounds.y1 + gap - frontBounds.y0
  const pad = 24
  const x0 = Math.min(topBounds.x0, frontBounds.x0) - pad
  const x1 = Math.max(topBounds.x1, frontBounds.x1) + pad
  const y0 = topBounds.y0 - pad
  const y1 = frontBounds.y1 + shift + pad
  const svg = svgElement('svg', { viewBox: `${x0} ${y0} ${x1 - x0} ${y1 - y0}`, role: 'img' })
  svg.classList.add('measure-drawing')
  const title = svgElement('title')
  title.textContent = t('measure.drawing')
  svg.append(title, ...top.map((r) => rectElement(r)), ...front.map((r) => rectElement(r, shift)))

  const fontSize = Math.max(14, (x1 - x0) / 18)
  for (const d of moved) {
    const dy = d.view === 'front' ? shift : 0
    const group = svgElement('g', { 'data-measurement': d.name })
    const groupTitle = svgElement('title')
    groupTitle.textContent = measurementLabel(d.name)
    group.append(groupTitle, svgElement('line', { x1: d.a.x, y1: d.a.y + dy, x2: d.b.x, y2: d.b.y + dy, stroke: '#c0392b', 'stroke-width': 2 }))
    // A short end mark across the line at each end.
    for (const p of [d.a, d.b]) {
      const tick = d.level ? { x1: p.x, x2: p.x, y1: p.y + dy - 5, y2: p.y + dy + 5 } : { x1: p.x - 5, x2: p.x + 5, y1: p.y + dy, y2: p.y + dy }
      group.append(svgElement('line', { ...tick, stroke: '#c0392b', 'stroke-width': 2 }))
    }
    // The letter sits beside the middle of the line, on its outer side.
    const side = d.offset < 0 ? -1 : 1
    const mx = (d.a.x + d.b.x) / 2 + (d.level ? 0 : side * fontSize * 0.75)
    const my = (d.a.y + d.b.y) / 2 + dy + (d.level ? side * fontSize * 0.75 : 0)
    const text = svgElement('text', { x: mx, y: my, 'font-size': fontSize, 'font-weight': 'bold', fill: '#c0392b', 'text-anchor': 'middle', 'dominant-baseline': 'central' })
    text.textContent = letter(names.indexOf(d.name))
    group.append(text)
    svg.append(group)
  }
  return svg
}

export type LayoutPicker = {
  element: HTMLFieldSetElement
  value: () => string
  set: (layout: string) => void
  render: () => void
}

/** The layouts as radio buttons, each with its top-view picture. `onChange` runs when the user picks one. */
export function createLayoutPicker(idPrefix: string, measured: MeasuredTemplate, base: Size, onChange: (layout: string) => void): LayoutPicker {
  const element = document.createElement('fieldset')
  element.id = `${idPrefix}-layouts`
  element.className = 'layouts'
  const legend = document.createElement('legend')
  const note = document.createElement('small')
  element.append(legend)
  const options = measured.layouts.map((layout) => {
    const label = document.createElement('label')
    const radio = document.createElement('input')
    radio.type = 'radio'
    radio.name = `${idPrefix}-layout`
    radio.id = `${idPrefix}-layout-${layout}`
    radio.value = layout
    radio.addEventListener('change', () => {
      if (radio.checked) onChange(layout)
    })
    const text = document.createElement('span')
    label.append(radio, layoutPicture(measured, layout, base), text)
    element.append(label)
    return { radio, text, layout }
  })
  element.append(note)
  let current = measured.layouts[0]
  const set = (layout: string) => {
    current = layout
    for (const o of options) o.radio.checked = o.layout === layout
  }
  const render = () => {
    legend.textContent = t('measure.layout')
    note.textContent = t('measure.layout.note')
    for (const o of options) o.text.textContent = layoutName(o.layout)
  }
  set(current)
  render()
  return { element, value: () => current, set, render }
}

export type MeasureFields = {
  element: HTMLFieldSetElement
  /** Every measurement's field, by name; width, depth and height are the host's size fields. */
  fields: Record<string, Field>
  /** Shows the layout's fields, in order, with their letters, and the drawing of `m`. */
  show: (layout: string, m: Measurements) => void
  /** Redraws the drawing only, leaving the fields (and the focus) where they are. */
  redraw: (layout: string, m: Measurements) => void
  /** Takes the letters off the host's size fields, before the host puts them back in their own place. */
  release: () => void
  render: () => void
}

/**
 * The measurement fields and the labelled drawing. `sizeFields` are the host's width, depth and height fields.
 * Measurements that don't fit together are drawn as the defaults from `fallback`, the template's default size.
 */
export function createMeasureFields(idPrefix: string, measured: MeasuredTemplate, fallback: Size, sizeFields: Record<SizeField, Field>): MeasureFields {
  const element = document.createElement('fieldset')
  element.id = `${idPrefix}-measurements`
  element.className = 'measures'
  const drawingBox = document.createElement('div')
  drawingBox.className = 'drawing'
  const names = [...new Set(measured.layouts.flatMap((layout) => measured.measurementNames(layout)))]
  const fields: Record<string, Field> = {}
  for (const name of names) {
    if (isSizeField(name)) {
      fields[name] = sizeFields[name]
      continue
    }
    const label = document.createElement('label')
    const text = document.createElement('span')
    const input = document.createElement('input')
    input.type = 'number'
    input.id = `${idPrefix}-${name}`
    input.setAttribute('name', input.id)
    input.min = '0'
    input.step = 'any'
    label.append(text, input)
    fields[name] = { label, text, input }
  }
  const badges = new Map<string, HTMLElement>()
  for (const name of names) {
    const badge = document.createElement('b')
    badge.className = 'badge'
    badge.setAttribute('aria-hidden', 'true')
    badges.set(name, badge)
  }

  const redraw = (layout: string, m: Measurements) => {
    drawingBox.replaceChildren(measureDrawing(measured, layout, drawable(measured, layout, m, fallback)))
  }
  const show = (layout: string, m: Measurements) => {
    redraw(layout, m)
    element.replaceChildren(
      drawingBox,
      ...measured.measurementNames(layout).map((name, index) => {
        const badge = badges.get(name)!
        badge.textContent = letter(index)
        fields[name].label.prepend(badge)
        return fields[name].label
      }),
    )
  }
  const release = () => {
    for (const badge of badges.values()) badge.remove()
  }
  const render = () => {
    for (const name of names) if (!isSizeField(name)) fields[name].text.textContent = measurementLabel(name)
    const svg = drawingBox.querySelector('svg')
    if (!svg) return
    svg.querySelector(':scope > title')!.textContent = t('measure.drawing')
    for (const group of svg.querySelectorAll('g[data-measurement]')) group.querySelector('title')!.textContent = measurementLabel(group.getAttribute('data-measurement')!)
  }
  render()
  return { element, fields, show, redraw, release, render }
}
