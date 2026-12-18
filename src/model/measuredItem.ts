// A measured item in the form and the item panel: which layout and measurements it shows, what blocks
// a change, and what is saved. See "Measured furniture" in docs/spec.md.
import type { Size } from './item.ts'
import { ITEM_SIZE_LIMITS } from './newItem.ts'
import { resolveMeasured, type MeasuredTemplate, type Measurements, type Template } from './templates.ts'

export type MeasuredValues = { layout: string; measurements: Measurements }

/** Only the measurements the layout uses. */
const only = (measured: MeasuredTemplate, layout: string, m: Measurements): Measurements =>
  Object.fromEntries(measured.measurementNames(layout).map((name) => [name, m[name]]))

/**
 * The measurements of a layout: the given ones it uses, and defaults worked out from `base` for the rest.
 * The form fills untyped fields this way, and the panel when the layout changes.
 */
export function measurementsFor(measured: MeasuredTemplate, layout: string, base: Size, given: Measurements = {}): Measurements {
  const defaults = measured.defaults(base, layout)
  return Object.fromEntries(Object.keys(defaults).map((name) => [name, given[name] ?? defaults[name]]))
}

/**
 * The layout and measurements the panel shows for an item, or null when its template isn't measured.
 * An item saved before measurements, or with an unknown layout, shows the first layout with defaults from its size.
 */
export function measuredValuesOf(template: Template, item: { size: Size; layout?: string; measurements?: Measurements }): MeasuredValues | null {
  const { measured } = template
  if (!measured) return null
  const resolved = resolveMeasured(template, item)
  if (resolved && !resolved.problems.includes('layout')) {
    return { layout: resolved.layout, measurements: only(measured, resolved.layout, resolved.measurements) }
  }
  const layout = measured.layouts[0]
  return { layout, measurements: measurementsFor(measured, layout, item.size) }
}

/**
 * The measurements that block adding or saving, in form order: those that break the template's limits
 * (or aren't numbers), and those over the item size limit of 1000 cm.
 */
export function measurementErrors(measured: MeasuredTemplate, layout: string, m: Measurements): string[] {
  const problems = new Set(measured.problems(layout, m))
  return measured.measurementNames(layout).filter((name) => problems.has(name) || m[name] > ITEM_SIZE_LIMITS.max)
}

/** What a measured item is saved with: its layout, the measurements that layout uses, and the size they give. */
export function measuredItemValues(measured: MeasuredTemplate, layout: string, m: Measurements): MeasuredValues & { size: Size } {
  const measurements = only(measured, layout, m)
  return { layout, measurements, size: measured.size(layout, measurements) }
}
