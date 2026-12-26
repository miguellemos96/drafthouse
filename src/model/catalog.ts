// The catalog: every template in every style, each as a new item in it starts. See "Catalog" in docs/spec.md.
// The Add item form starts a style from here, and the catalog drawer (#105) will show the entries as cards.
import type { Size } from './item.ts'
import { measuredItemValues, measurementsFor } from './measuredItem.ts'
import { templateFor } from './placement.ts'
import { templateIds, type Measurements, type TemplateId } from './templates.ts'

export type CatalogEntry = {
  templateId: TemplateId
  /** Missing for a template without styles. */
  style?: string
  size: Size
  /** A measured item's layout and measurements. */
  layout?: string
  measurements?: Measurements
}

/**
 * The size and the layout a new item starts with. The size is what a measured template works its measurements
 * out from: with a chaise longue, the box around the whole shape is deeper.
 */
export const styleStart = (templateId: string, style?: string): { size: Size; layout?: string } => {
  const { defaultSize, measured, styles } = templateFor(templateId)
  return styles?.find((s) => s.id === style)?.start ?? { size: defaultSize, layout: measured?.layouts[0] }
}

const entry = (templateId: TemplateId, style?: string): CatalogEntry => {
  const { measured } = templateFor(templateId)
  const { size, layout } = styleStart(templateId, style)
  const values = measured && layout ? measuredItemValues(measured, layout, measurementsFor(measured, layout, size)) : { size }
  return style === undefined ? { templateId, ...values } : { templateId, style, ...values }
}

/** Every template in every style, in the order the form lists them. */
export const catalog = (): CatalogEntry[] =>
  templateIds.flatMap((id) => {
    const { styles } = templateFor(id)
    return styles ? styles.map((style) => entry(id, style.id)) : [entry(id)]
  })
