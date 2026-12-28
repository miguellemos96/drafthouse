// The panel for the selected item: its name, width, depth, height and colour, each edited in place,
// and Duplicate and Delete buttons. For an item with a product it also shows the photo as a thumbnail,
// loaded straight from the shop, and a link that opens the product page in a new tab.
// Each finished edit (on change or Enter, not on every keystroke) is one change through the store,
// so it's autosaved and one undo step. A size out of 1–1000 cm shows a message and isn't saved.
// In view-only mode (phones) it shows only the name, the photo and the link.
// A measured item (a sofa) shows its layout pictures and a field per measurement in place of the sizes;
// a change that breaks the limits shows a message and isn't saved (see src/model/measuredItem.ts). On a
// phone it shows the layout name and the measurements as text.
// A table or a rug also shows its outline from above (Square, Rounded, Oval); each choice is one undo step.
// An item whose template has styles (a sofa) shows its style; another one changes only how it's drawn, in one undo step.
// In both modes it lists what the item clashes with ("Overlaps Sofa", "Blocks the door"); see src/model/clashes.ts.
import { t, type StringKey } from '../i18n/index.ts'
import { isValidSize, resizeItem, setOutline, setStyle } from '../model/editItem.ts'
import { currentVersion, setItems, updateItem } from '../model/home.ts'
import type { ItemClash } from '../model/clashes.ts'
import type { Item, Mount } from '../model/item.ts'
import { safeHttpUrl, safePhotoUrl } from '../model/linkProduct.ts'
import { measuredItemValues, measuredValuesOf, measurementErrors, measurementsFor, type MeasuredValues } from '../model/measuredItem.ts'
import { changeMount, placeOnMount } from '../model/mounts.ts'
import { ITEM_SIZE_LIMITS, SIZE_FIELDS, type SizeField } from '../model/newItem.ts'
import { templateFor } from '../model/placement.ts'
import { moveWithStack } from '../model/stacking.ts'
import type { Store } from '../model/store.ts'
import { OUTLINES, type Outline } from '../model/templates.ts'
import { createLayoutPicker, createMeasureFields, layoutName, measurementLabel, type LayoutPicker, type MeasureFields } from './measured-fields.ts'
import { isMacPlatform } from './shortcuts.ts'

export type ItemPanel = {
  show: (item: Item | null) => void
  /** Lists what the shown item clashes with; an empty list hides the list. */
  showClashes: (clashes: ItemClash[]) => void
  render: () => void
}

const PANEL_MOUNTS = ['floor', 'wall', 'ceiling'] as const
type PanelMount = (typeof PANEL_MOUNTS)[number]

export type ItemPanelActions = { duplicate: () => void; remove: () => void }

export type ItemPanelOptions = {
  /** View-only mode (phones): the panel shows the item's name and, for a product, its photo and link, with nothing to edit. */
  viewOnly?: boolean
  mac?: boolean
}

export function mountItemPanel(
  parent: HTMLElement,
  store: Store,
  actions: ItemPanelActions,
  { viewOnly = false, mac = isMacPlatform(navigator.platform) }: ItemPanelOptions = {},
): ItemPanel {
  const panel = document.createElement('aside')
  panel.id = 'item-panel'
  const title = document.createElement('h2')
  title.id = 'item-panel-title'
  panel.hidden = true

  let current: Item | null = null

  const field = (id: string, type: string) => {
    const label = document.createElement('label')
    const text = document.createElement('span')
    const input = document.createElement('input')
    input.id = id
    input.type = type
    label.append(text, input)
    return { label, text, input }
  }

  const name = field('item-panel-name', 'text')
  const sizes = Object.fromEntries(
    SIZE_FIELDS.map((f) => {
      const entry = field(`item-panel-${f}`, 'number')
      entry.input.min = String(ITEM_SIZE_LIMITS.min)
      entry.input.max = String(ITEM_SIZE_LIMITS.max)
      entry.input.step = '1'
      return [f, entry]
    }),
  ) as Record<SizeField, ReturnType<typeof field>>
  const colour = field('item-panel-colour', 'color')

  // The mount, and for a wall item its height on the wall. Each change re-places the item by its mount's rule.
  const mountLabel = document.createElement('label')
  const mountText = document.createElement('span')
  const mountSelect = document.createElement('select')
  mountSelect.id = 'item-panel-mount'
  const mountOptions = PANEL_MOUNTS.map((value) => {
    const option = document.createElement('option')
    option.value = value
    return option
  })
  mountSelect.append(...mountOptions)
  mountLabel.append(mountText, mountSelect)
  const elevation = field('item-panel-elevation', 'number')
  elevation.input.min = '0'
  elevation.input.step = '1'

  // A table's or a rug's outline from above.
  const outlineLabel = document.createElement('label')
  const outlineText = document.createElement('span')
  const outlineSelect = document.createElement('select')
  outlineSelect.id = 'item-panel-outline'
  const outlineOptions = OUTLINES.map((value) => {
    const option = document.createElement('option')
    option.value = value
    return option
  })
  outlineSelect.append(...outlineOptions)
  outlineLabel.append(outlineText, outlineSelect)

  // The template's styles, listed when an item of it is shown.
  const styleLabel = document.createElement('label')
  const styleText = document.createElement('span')
  const styleSelect = document.createElement('select')
  styleSelect.id = 'item-panel-style'
  styleLabel.append(styleText, styleSelect)
  const nameStyles = () => {
    for (const option of styleSelect.options) option.textContent = t(`item.style.${option.value}` as StringKey)
  }

  const message = document.createElement('p')
  message.id = 'item-panel-message'
  message.setAttribute('role', 'alert')
  message.hidden = true

  const button = (id: string, onClick: () => void) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.id = id
    b.addEventListener('click', onClick)
    return b
  }
  const duplicate = button('item-duplicate', () => actions.duplicate())
  const remove = button('item-delete', () => actions.remove())
  const buttons = document.createElement('div')
  buttons.className = 'buttons'
  buttons.append(duplicate, remove)

  const photo = document.createElement('img')
  photo.id = 'item-photo'
  photo.referrerPolicy = 'no-referrer'
  photo.hidden = true
  // A photo that fails to load just hides.
  photo.addEventListener('error', () => (photo.hidden = true))
  const link = document.createElement('a')
  link.id = 'item-link'
  link.target = '_blank'
  link.rel = 'noopener noreferrer'

  let shownPhoto: string | undefined

  const clashList = document.createElement('ul')
  clashList.id = 'item-clashes'
  clashList.setAttribute('role', 'status')
  clashList.hidden = true
  let clashes: ItemClash[] = []

  const clashText = (clash: ItemClash) =>
    clash.kind === 'item' ? t('item.panel.clash.item', { name: clash.name }) : t(clash.kind === 'wall' ? 'item.panel.clash.wall' : 'item.panel.clash.door')

  const renderClashes = () => {
    // Going through two walls reads once.
    const lines = [...new Set(clashes.map(clashText))]
    clashList.hidden = lines.length === 0
    clashList.replaceChildren(
      ...lines.map((line) => {
        const li = document.createElement('li')
        li.textContent = line
        return li
      }),
    )
  }

  const showClashes = (next: ItemClash[]) => {
    clashes = next
    renderClashes()
  }

  const save = (changes: Partial<Omit<Item, 'id'>>) => {
    if (current) store.set(updateItem(store.get(), current.id, changes))
  }

  /**
   * Saves an edited item, re-placed by its mount's rule (a resized wall item stays flush and on its wall).
   * What stands on it is carried along, so a taller table raises the lamp on it.
   */
  const saveItem = (edited: Item) => {
    if (!current) return
    const home = store.get()
    const { position, rotation, elevation, mount, size } = placeOnMount(home.plan, edited)
    store.set(setItems(home, moveWithStack(currentVersion(home).items, { ...edited, position, rotation, elevation, mount, size })))
  }

  /** Runs `commit` on change, and on Enter (which some browsers don't count as a change). */
  const onCommit = (input: HTMLInputElement, commit: () => void) => {
    input.addEventListener('change', commit)
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') commit()
    })
  }

  onCommit(name.input, () => {
    if (!current) return
    const value = name.input.value.trim()
    // An empty name isn't saved; the field goes back to the item's name.
    if (!value) name.input.value = current.name
    else if (value !== current.name) save({ name: value })
  })

  // A measured item: its layout and measurements as shown, and the ones a refused change broke.
  type MeasuredUi = { picker: LayoutPicker; fields: MeasureFields }
  const measuredUis = new Map<string, MeasuredUi>()
  let measuredNow: MeasuredValues | null = null
  let measureErrors: string[] = []
  // The template and layout whose fields are laid out now, so re-showing the same item keeps the focus.
  let shownKey = ''
  const sizeBox = document.createElement('div')
  sizeBox.className = 'sizes'
  const measuredBox = document.createElement('div')
  measuredBox.className = 'measured'
  const measuredText = document.createElement('ul')
  measuredText.id = 'item-panel-measurements'

  const showSizeError = () => {
    const invalid = SIZE_FIELDS.filter((f) => sizes[f].input.getAttribute('aria-invalid') === 'true' && !measureErrors.includes(f))
    message.hidden = invalid.length === 0 && measureErrors.length === 0
    message.textContent = [
      measureErrors.length > 0 ? t('measure.error', { names: measureErrors.map(measurementLabel).join(', ') }) : '',
      invalid.length > 0 ? t('item.form.error.size', { min: ITEM_SIZE_LIMITS.min, max: ITEM_SIZE_LIMITS.max }) : '',
    ]
      .filter(Boolean)
      .join(' · ')
  }

  /** The measured item's ui, made when one of its template is first shown. */
  const measuredUi = (templateId: string): MeasuredUi | null => {
    const { measured, defaultSize } = templateFor(templateId)
    if (!measured) return null
    let ui = measuredUis.get(templateId)
    if (!ui) {
      const fields = createMeasureFields('item-panel', measured, defaultSize, sizes)
      const picker = createLayoutPicker('item-panel', measured, defaultSize, (layout) => {
        if (!current || !measuredNow) return
        changeMeasured(layout, measurementsFor(measured, layout, current.size, measuredNow.measurements))
      })
      for (const [name, field] of Object.entries(fields.fields)) {
        if (name in sizes) continue
        onCommit(field.input, () => commitMeasure(name, field.input))
      }
      ui = { picker, fields }
      measuredUis.set(templateId, ui)
    }
    return ui
  }

  /** Saves a new layout or measurements as one change, or refuses them with a message naming the wrong ones. */
  const changeMeasured = (layout: string, m: Record<string, number>) => {
    if (!current || !measuredNow) return
    const { measured } = templateFor(current.templateId)
    const ui = measuredUi(current.templateId)
    if (!measured || !ui) return
    measureErrors = measurementErrors(measured, layout, m)
    for (const [name, field] of Object.entries(ui.fields.fields)) field.input.setAttribute('aria-invalid', String(measureErrors.includes(name)))
    showSizeError()
    if (measureErrors.length > 0) {
      // A refused layout goes back to the item's.
      ui.picker.set(measuredNow.layout)
      return
    }
    const next = measuredItemValues(measured, layout, m)
    const same = layout === measuredNow.layout && Object.entries(next.measurements).every(([name, v]) => measuredNow!.measurements[name] === v)
    if (!same) saveItem({ ...current, ...next })
  }

  function commitMeasure(name: string, input: HTMLInputElement) {
    if (!current || !measuredNow) return
    const value = input.value.trim() === '' ? NaN : Number(input.value)
    changeMeasured(measuredNow.layout, { ...measuredNow.measurements, [name]: value })
  }

  for (const f of SIZE_FIELDS) {
    const { input } = sizes[f]
    onCommit(input, () => {
      if (!current) return
      if (measuredNow) return commitMeasure(f, input)
      const value = input.value.trim() === '' ? NaN : Number(input.value)
      const valid = isValidSize(value)
      input.setAttribute('aria-invalid', String(!valid))
      showSizeError()
      if (valid && value !== current.size[f]) saveItem(resizeItem(current, { [f]: value }))
    })
  }

  mountSelect.addEventListener('change', () => {
    const mount = mountSelect.value as Mount
    if (current && mount !== current.mount) saveItem(changeMount(store.get().plan, current, mount))
  })

  onCommit(elevation.input, () => {
    if (!current) return
    const value = elevation.input.value.trim() === '' ? NaN : Number(elevation.input.value)
    // Kept on the wall: from 0 to the wall height minus the item's height.
    const placed = Number.isFinite(value) ? placeOnMount(store.get().plan, { ...current, elevation: value }) : current
    elevation.input.value = String(placed.elevation)
    if (placed.elevation !== current.elevation) saveItem(placed)
  })

  outlineSelect.addEventListener('change', () => {
    if (!current) return
    const edited = setOutline(current, outlineSelect.value as Outline)
    if (edited.outline !== current.outline) saveItem(edited)
  })

  styleSelect.addEventListener('change', () => {
    if (!current) return
    const edited = setStyle(current, styleSelect.value)
    if (edited.style !== current.style) saveItem(edited)
  })

  colour.input.addEventListener('change', () => {
    if (current && colour.input.value !== current.colour) save({ colour: colour.input.value })
  })

  const render = () => {
    name.text.textContent = t('item.form.name')
    for (const f of SIZE_FIELDS) sizes[f].text.textContent = t(`item.form.${f}`)
    colour.text.textContent = t('item.form.colour')
    mountText.textContent = t('item.panel.mount')
    for (const option of mountOptions) option.textContent = t(`item.mount.${option.value as PanelMount}`)
    elevation.text.textContent = t('item.panel.elevation')
    outlineText.textContent = t('item.form.outline')
    for (const option of outlineOptions) option.textContent = t(`item.outline.${option.value as Outline}`)
    styleText.textContent = t('item.form.style')
    nameStyles()
    duplicate.textContent = t('item.panel.duplicate')
    duplicate.title = t('item.panel.duplicate.title', { keys: mac ? '⌘D' : 'Ctrl+D' })
    remove.textContent = t('item.panel.delete')
    remove.title = t('item.panel.delete.title')
    photo.alt = t('item.panel.photo')
    link.textContent = t('item.panel.link')
    clashList.setAttribute('aria-label', t('item.panel.clashes'))
    renderClashes()
    if (!message.hidden) showSizeError()
    for (const ui of measuredUis.values()) {
      ui.picker.render()
      ui.fields.render()
    }
    renderMeasuredText()
  }

  /** On a phone: the layout name and each measurement as text. */
  function renderMeasuredText() {
    measuredText.hidden = !measuredNow
    if (!measuredNow) return measuredText.replaceChildren()
    const lines = [
      t('measure.text', { name: t('measure.layout'), value: layoutName(measuredNow.layout) }),
      ...Object.entries(measuredNow.measurements).map(([name, value]) => t('measure.text', { name: measurementLabel(name), value: String(value) })),
    ]
    measuredText.replaceChildren(
      ...lines.map((line) => {
        const li = document.createElement('li')
        li.textContent = line
        return li
      }),
    )
  }

  const show = (item: Item | null) => {
    const opened = item?.id !== current?.id
    current = item
    panel.hidden = !item
    if (!item) return
    title.textContent = item.name
    name.input.value = item.name
    for (const f of SIZE_FIELDS) {
      sizes[f].input.value = String(item.size[f])
      sizes[f].input.removeAttribute('aria-invalid')
    }
    message.hidden = true
    measureErrors = []
    measuredNow = measuredValuesOf(templateFor(item.templateId), item)
    const ui = measuredUi(item.templateId)
    for (const other of measuredUis.values()) if (other !== ui) other.fields.release()
    if (ui && measuredNow) {
      for (const [name, value] of Object.entries(measuredNow.measurements)) {
        ui.fields.fields[name].input.value = String(value)
        ui.fields.fields[name].input.removeAttribute('aria-invalid')
      }
      ui.picker.set(measuredNow.layout)
      // Moving a focused field loses the focus: the fields are only laid out again for another layout.
      const key = `${item.templateId}:${measuredNow.layout}`
      if (key !== shownKey) ui.fields.show(measuredNow.layout, measuredNow.measurements)
      else ui.fields.redraw(measuredNow.layout, measuredNow.measurements)
      shownKey = key
      if (measuredBox.firstChild !== ui.picker.element) measuredBox.replaceChildren(ui.picker.element, ui.fields.element)
    } else {
      for (const other of measuredUis.values()) other.fields.release()
      shownKey = ''
      sizeBox.replaceChildren(...SIZE_FIELDS.map((f) => sizes[f].label))
      measuredBox.replaceChildren()
    }
    renderMeasuredText()
    colour.input.value = item.colour
    // An item on another item has no option here, so the select shows none.
    mountSelect.value = item.mount
    elevation.label.hidden = item.mount !== 'wall'
    elevation.input.value = String(item.elevation)
    outlineLabel.hidden = !templateFor(item.templateId).outlines
    outlineSelect.value = item.outline ?? 'square'
    const styles = templateFor(item.templateId).styles ?? []
    styleLabel.hidden = styles.length === 0
    // Listed again only for another template, so an open list or a focused field stays as it is.
    if ([...styleSelect.options].map((o) => o.value).join() !== styles.map((s) => s.id).join()) {
      styleSelect.replaceChildren(...styles.map(({ id }) => new Option('', id)))
      nameStyles()
    }
    styleSelect.value = item.style ?? styles[0]?.id ?? ''

    const url = safeHttpUrl(item.product?.url)
    const photoUrl = safePhotoUrl(item.product?.photoUrl)
    if (url) link.href = url
    link.hidden = !url
    // Only reload (and un-hide) the photo when it changes, so a failed one stays hidden.
    if (photoUrl !== shownPhoto) {
      // Only opening an item loads its photo. A home that changes under an open item (redoing an import) must not.
      shownPhoto = opened ? photoUrl : undefined
      photo.hidden = !shownPhoto
      if (shownPhoto) photo.src = shownPhoto
      else photo.removeAttribute('src')
    }
  }

  render()
  if (viewOnly) panel.append(title, measuredText, clashList, photo, link)
  else
    panel.append(
      name.label,
      styleLabel,
      sizeBox,
      measuredBox,
      outlineLabel,
      colour.label,
      mountLabel,
      elevation.label,
      message,
      clashList,
      photo,
      link,
      buttons,
    )
  parent.appendChild(panel)
  return { show, showClashes, render }
}
