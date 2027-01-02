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

/** The catalog's filters, in the order the drawer shows them. */
export const CATEGORIES = ['sofas', 'chairs', 'tables', 'lighting', 'decor', 'storage', 'beds', 'bathroom', 'kitchen', 'other'] as const

export type Category = (typeof CATEGORIES)[number]

const CATEGORY: Record<TemplateId, Category> = {
  box: 'other',
  sofa: 'sofas',
  armchair: 'chairs',
  chair: 'chairs',
  table: 'tables',
  desk: 'tables',
  bed: 'beds',
  wardrobe: 'storage',
  shelf: 'storage',
  'tv-unit': 'storage',
  rug: 'decor',
  lamp: 'lighting',
  'wall-panel': 'decor',
  toilet: 'bathroom',
  bidet: 'bathroom',
  sink: 'bathroom',
  'shower-tray': 'bathroom',
  bathtub: 'bathroom',
  hob: 'kitchen',
  oven: 'kitchen',
  'cooker-hood': 'kitchen',
  fridge: 'kitchen',
  washer: 'kitchen',
}

export const categoryOf = (entry: CatalogEntry): Category => CATEGORY[entry.templateId]

/** The catalog's entries in the order of their categories, as the drawer shows them. */
export const catalogCards = (): CatalogEntry[] => {
  const cards = catalog()
  return CATEGORIES.flatMap((category) => cards.filter((card) => categoryOf(card) === category))
}
