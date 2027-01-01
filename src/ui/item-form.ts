// The item form: name, template, width, depth and height in cm, colour, and an optional price and currency.
// Reusable: Add item opens it empty, and adding from a link (#34) opens it pre-filled.
// The sizes follow the chosen template's default size, except the ones the user typed (or that came pre-filled).
// Opened from a link, it also shows unlabeled numbers as chips, the read error if any, and a confirm box
// that Add waits for (see src/model/linkProduct.ts).
// For a measured template (the sofa) it shows the layout pictures, a labelled drawing and a field per
// measurement in place of the plain sizes; the width, depth and height fields move in among them.
// Add is blocked while a measurement breaks the limits (see src/model/measuredItem.ts).
// For a table or a rug it also shows the outline from above: Square, Rounded or Oval.
// For a template with styles (the sofa) it shows the style, which starts with its own size and layout (see src/model/catalog.ts).
import { t, type StringKey } from '../i18n/index.ts'
import { styleStart } from '../model/catalog.ts'
import { DEFAULT_ITEM_COLOUR, type Size } from '../model/item.ts'
import { addAllowed, assignChip, chipSizes, limitProductText, MAX_CURRENCY, MAX_NAME, type ChipAssignment, type ReadError } from '../model/linkProduct.ts'
import { measuredItemValues, measurementErrors, measurementsFor } from '../model/measuredItem.ts'
import { ITEM_SIZE_LIMITS, itemFormErrors, SIZE_FIELDS, type ItemFormField, type ItemFormValues, type SizeField } from '../model/newItem.ts'
import { templateFor } from '../model/placement.ts'
import { OUTLINES, templateIds, type MeasuredTemplate, type Measurements, type Outline } from '../model/templates.ts'
import { createLayoutPicker, createMeasureFields, measurementLabel, type LayoutPicker, type MeasureFields } from './measured-fields.ts'

export type ItemFormPrefill = Partial<Omit<ItemFormValues, 'size'>> & {
  size?: Partial<Size>
  /** Unlabeled numbers from the link, for the user to assign to sizes. */
  chips?: number[]
  /** Why the link couldn't be read; the form opens empty with the link kept. */
  error?: ReadError
}

export type ItemForm = {
  element: HTMLFormElement
  /** Shows the form, empty or with the given values. */
  open: (prefill?: ItemFormPrefill) => void
  close: () => void
  isOpen: () => boolean
  /** Redraws the labels in the current language. */
  render: () => void
}

const DEFAULT_TEMPLATE = 'box'
const DEFAULT_CURRENCY = 'EUR'

export function createItemForm(parent: HTMLElement, onSubmit: (values: ItemFormValues) => void): ItemForm {
  const form = document.createElement('form')
  form.id = 'item-form'
  form.noValidate = true // our own translated messages, not the browser's
  form.hidden = true

  const title = document.createElement('h2')

  const labelled = <T extends HTMLElement>(id: string, input: T) => {
    const label = document.createElement('label')
    const text = document.createElement('span')
    input.id = id
    input.setAttribute('name', id)
    label.append(text, input)
    return { label, text, input }
  }
  const inputField = (id: string, type: string) => {
    const input = document.createElement('input')
    input.type = type
    return labelled(id, input)
  }

  const name = inputField('item-name', 'text')
  name.input.maxLength = MAX_NAME
  const template = labelled('item-template', document.createElement('select'))
  for (const id of templateIds) {
    const option = document.createElement('option')
    option.value = id
    template.input.append(option)
  }
  const sizes = Object.fromEntries(
    SIZE_FIELDS.map((f) => {
      const entry = inputField(`item-${f}`, 'number')
      entry.input.min = String(ITEM_SIZE_LIMITS.min)
      entry.input.max = String(ITEM_SIZE_LIMITS.max)
      entry.input.step = '1'
      return [f, entry]
    }),
  ) as Record<SizeField, ReturnType<typeof inputField>>
  const outline = labelled('item-outline', document.createElement('select'))
  for (const value of OUTLINES) outline.input.append(new Option('', value))
  const showOutline = () => (outline.label.hidden = !templateFor(template.input.value).outlines)
  template.input.addEventListener('change', showOutline)
  const style = labelled('item-style', document.createElement('select'))
  /** Lists the chosen template's styles, or hides the field when it has none. */
  const showStyles = () => {
    const styles = templateFor(template.input.value).styles ?? []
    style.input.replaceChildren(...styles.map(({ id }) => new Option('', id)))
    style.label.hidden = styles.length === 0
  }
  template.input.addEventListener('change', showStyles)
  const colour = inputField('item-colour', 'color')
  const price = inputField('item-price', 'number')
  price.input.min = '0'
  price.input.step = '0.01'
  const currency = inputField('item-currency', 'text')
  currency.input.maxLength = MAX_CURRENCY
  currency.input.autocapitalize = 'characters'

  const submit = document.createElement('button')
  submit.type = 'submit'
  const cancel = document.createElement('button')
  cancel.type = 'button'
  const buttons = document.createElement('div')
  buttons.className = 'buttons'
  buttons.append(submit, cancel)

  const message = document.createElement('p')
  message.id = 'item-form-message'
  message.setAttribute('role', 'alert')

  // From a link: the read error, the chips and the confirm box.
  const linkMessage = document.createElement('p')
  linkMessage.id = 'item-form-link-message'
  linkMessage.setAttribute('role', 'status')
  const chipBox = document.createElement('fieldset')
  chipBox.id = 'item-form-chips'
  const chipLegend = document.createElement('legend')
  const confirm = document.createElement('label')
  confirm.className = 'confirm'
  const confirmBox = document.createElement('input')
  confirmBox.type = 'checkbox'
  confirmBox.id = 'item-confirm'
  const confirmText = document.createElement('span')
  confirm.append(confirmBox, confirmText)

  let link: { url: string; photoUrl?: string; error?: ReadError } | null = null
  let chips: number[] = []
  let assigned: ChipAssignment = []
  let chipSelects: HTMLSelectElement[] = []

  let errors: ItemFormField[] = []
  // Sizes the user typed (or that came pre-filled) stay when the template changes.
  const typed = new Set<SizeField>()

  // The plain size fields live here, unless a measured template has moved them in among its measurements.
  const sizeBox = document.createElement('div')
  sizeBox.className = 'sizes'
  const measuredBox = document.createElement('div')
  measuredBox.className = 'measured'

  // Measured templates: their layout pictures and measurement fields, made when first chosen.
  type MeasuredUi = { measured: MeasuredTemplate; picker: LayoutPicker; fields: MeasureFields }
  const measuredUis = new Map<string, MeasuredUi>()
  let layout = ''
  // A layout the user picked (or that came pre-filled) stays when the style changes.
  let layoutPicked = false
  // Measurements the user typed (or that came pre-filled) stay when the layout or the sizes change.
  const typedMeasures = new Set<string>()
  // The measurements that break the limits right now; Add waits for them.
  let measureErrors: string[] = []

  const read = (input: HTMLInputElement) => (input.value.trim() === '' ? Number.NaN : Number(input.value))

  const measuredUi = (): MeasuredUi | null => {
    const id = template.input.value
    const { measured, defaultSize } = templateFor(id)
    if (!measured) return null
    let ui = measuredUis.get(id)
    if (!ui) {
      const fields = createMeasureFields('item', measured, defaultSize, sizes)
      const picker = createLayoutPicker('item', measured, defaultSize, (next) => {
        layout = next
        layoutPicked = true
        fillDefaultMeasures()
        showMeasured()
      })
      for (const [name, field] of Object.entries(fields.fields)) {
        if (name in sizes) continue
        field.input.addEventListener('input', () => {
          typedMeasures.add(name)
          checkMeasures()
        })
      }
      ui = { measured, picker, fields }
      measuredUis.set(id, ui)
    }
    return ui
  }

  /** The defaults are worked out from the width, depth and height as they stand (the style's while empty). */
  const baseSize = (): Size => {
    const { size } = styleStart(template.input.value, style.input.value)
    const value = (f: SizeField) => {
      const v = read(sizes[f].input)
      return Number.isFinite(v) && v > 0 ? v : size[f]
    }
    return { width: value('width'), depth: value('depth'), height: value('height') }
  }

  const readMeasures = (ui: MeasuredUi): Measurements =>
    Object.fromEntries(ui.measured.measurementNames(layout).map((name) => [name, read(ui.fields.fields[name].input)]))

  /** Fills the measurements nobody typed with their defaults. */
  const fillDefaultMeasures = () => {
    const ui = measuredUi()
    if (!ui) return
    const defaults = measurementsFor(ui.measured, layout, baseSize())
    for (const [name, value] of Object.entries(defaults)) {
      if (!(name in sizes) && !typedMeasures.has(name)) ui.fields.fields[name].input.value = String(value)
    }
  }

  /** Checks the measurements as they are typed: marks the wrong ones, redraws, and blocks Add while any is wrong. */
  const checkMeasures = () => {
    const ui = measuredUi()
    measureErrors = ui ? measurementErrors(ui.measured, layout, readMeasures(ui)) : []
    if (ui) ui.fields.redraw(layout, readMeasures(ui))
    render()
  }

  /** Shows the plain size fields, or the chosen template's layouts and measurements in their place. */
  const showMeasured = () => {
    const ui = measuredUi()
    for (const other of measuredUis.values()) other.fields.release()
    if (!ui) {
      sizeBox.replaceChildren(...SIZE_FIELDS.map((f) => sizes[f].label))
      measuredBox.replaceChildren()
    } else {
      if (!ui.measured.layouts.includes(layout)) layout = ui.measured.layouts[0]
      ui.picker.set(layout)
      ui.fields.show(layout, readMeasures(ui))
      measuredBox.replaceChildren(ui.picker.element, ui.fields.element)
    }
    checkMeasures()
  }

  const fillDefaultSizes = () => {
    const start = styleStart(template.input.value, style.input.value)
    for (const f of SIZE_FIELDS) if (!typed.has(f)) sizes[f].input.value = String(start.size[f])
    if (!layoutPicked) layout = start.layout ?? ''
    fillDefaultMeasures()
    showMeasured()
  }
  for (const f of SIZE_FIELDS) {
    sizes[f].input.addEventListener('input', () => {
      typed.add(f)
      fillDefaultMeasures()
      checkMeasures()
    })
  }
  template.input.addEventListener('change', fillDefaultSizes)
  style.input.addEventListener('change', fillDefaultSizes)

  const updateSubmit = () => {
    submit.disabled = !addAllowed({ fromLink: link !== null, confirmed: confirmBox.checked }) || measureErrors.length > 0
  }
  confirmBox.addEventListener('change', updateSubmit)

  const buildChips = () => {
    chipBox.replaceChildren(chipLegend)
    chipSelects = chips.map((value, index) => {
      const label = document.createElement('label')
      label.className = 'chip'
      const number = document.createElement('span')
      number.textContent = `${value} cm`
      const select = document.createElement('select')
      select.setAttribute('aria-label', `${value} cm`)
      for (const option of ['', ...SIZE_FIELDS]) select.append(new Option('', option))
      select.addEventListener('change', () => {
        assigned = assignChip(assigned, index, (select.value || undefined) as SizeField | undefined)
        const size = chipSizes(chips, assigned)
        for (const f of SIZE_FIELDS) {
          const v = size[f]
          if (v === undefined) continue
          typed.add(f)
          sizes[f].input.value = String(v)
        }
        chipSelects.forEach((s, i) => (s.value = assigned[i] ?? ''))
        fillDefaultMeasures()
        checkMeasures()
      })
      label.append(number, select)
      chipBox.append(label)
      return select
    })
    chipBox.hidden = chips.length === 0
  }

  const render = () => {
    title.textContent = t('item.form.title')
    name.text.textContent = t('item.form.name')
    name.input.placeholder = t(`template.${template.input.value}` as StringKey)
    template.text.textContent = t('item.form.template')
    for (const option of template.input.options) option.textContent = t(`template.${option.value}` as StringKey)
    for (const f of SIZE_FIELDS) sizes[f].text.textContent = t(`item.form.${f}` satisfies StringKey)
    outline.text.textContent = t('item.form.outline')
    for (const option of outline.input.options) option.textContent = t(`item.outline.${option.value as Outline}`)
    style.text.textContent = t('item.form.style')
    for (const option of style.input.options) option.textContent = t(`item.style.${option.value}` as StringKey)
    colour.text.textContent = t('item.form.colour')
    price.text.textContent = t('item.form.price')
    currency.text.textContent = t('item.form.currency')
    submit.textContent = t('item.form.submit')
    cancel.textContent = t('item.form.cancel')
    const sizeError = errors.some((f) => f !== 'price')
    message.textContent = [
      measureErrors.length > 0 ? t('measure.error', { names: measureErrors.map(measurementLabel).join(', ') }) : '',
      sizeError ? t('item.form.error.size', ITEM_SIZE_LIMITS) : '',
      errors.includes('price') ? t('item.form.error.price') : '',
    ]
      .filter(Boolean)
      .join(' · ')
    message.hidden = errors.length === 0 && measureErrors.length === 0
    for (const f of SIZE_FIELDS) sizes[f].input.setAttribute('aria-invalid', String(errors.includes(f) || measureErrors.includes(f)))
    for (const ui of measuredUis.values()) {
      ui.picker.render()
      ui.fields.render()
      for (const [name, field] of Object.entries(ui.fields.fields)) {
        if (!(name in sizes)) field.input.setAttribute('aria-invalid', String(measureErrors.includes(name)))
      }
    }
    price.input.setAttribute('aria-invalid', String(errors.includes('price')))
    linkMessage.textContent = link?.error ? t(`link.error.${link.error}` satisfies StringKey) : ''
    linkMessage.hidden = !link?.error
    chipLegend.textContent = t('item.form.chips')
    for (const select of chipSelects) {
      for (const option of select.options) option.textContent = option.value ? t(`item.form.${option.value as SizeField}` satisfies StringKey) : t('item.form.chip.none')
    }
    confirmText.textContent = measuredUi() ? t('item.form.confirm.measured') : t('item.form.confirm')
    confirm.hidden = link === null
    updateSubmit()
  }
  template.input.addEventListener('change', render) // the name's placeholder follows the template

  const open = (prefill: ItemFormPrefill = {}) => {
    errors = []
    typed.clear()
    typedMeasures.clear()
    layout = prefill.layout ?? ''
    layoutPicked = prefill.layout !== undefined
    link = prefill.url === undefined ? null : { url: prefill.url, photoUrl: prefill.photoUrl, error: prefill.error }
    chips = prefill.chips ?? []
    assigned = chips.map(() => undefined)
    buildChips()
    confirmBox.checked = false
    name.input.value = prefill.name ?? ''
    template.input.value = prefill.templateId && templateIds.includes(prefill.templateId as never) ? prefill.templateId : DEFAULT_TEMPLATE
    showStyles()
    for (const f of SIZE_FIELDS) {
      const value = prefill.size?.[f]
      if (value !== undefined) {
        typed.add(f)
        sizes[f].input.value = String(value)
      }
    }
    const ui = measuredUi()
    if (ui) {
      for (const [name, value] of Object.entries(prefill.measurements ?? {})) {
        const field = ui.fields.fields[name]
        if (!field || name in sizes) continue
        typedMeasures.add(name)
        field.input.value = String(value)
      }
    }
    fillDefaultSizes()
    outline.input.value = prefill.outline ?? 'square'
    showOutline()
    colour.input.value = prefill.colour ?? DEFAULT_ITEM_COLOUR
    price.input.value = prefill.price === undefined ? '' : String(prefill.price)
    currency.input.value = prefill.currency ?? DEFAULT_CURRENCY
    render()
    form.hidden = false
    name.input.focus()
  }

  const close = () => {
    form.hidden = true
  }
  cancel.addEventListener('click', close)

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    // An empty or non-numeric box reads as NaN, which is out of range.
    const ui = measuredUi()
    const measuredValues = ui ? measuredItemValues(ui.measured, layout, readMeasures(ui)) : undefined
    const size = measuredValues?.size ?? { width: read(sizes.width.input), depth: read(sizes.depth.input), height: read(sizes.height.input) }
    const priceValue = price.input.value.trim() === '' && price.input.validity.valid ? undefined : read(price.input)
    if (!addAllowed({ fromLink: link !== null, confirmed: confirmBox.checked })) return
    errors = itemFormErrors({ size, price: priceValue })
    measureErrors = ui ? measurementErrors(ui.measured, layout, readMeasures(ui)) : []
    render()
    if (errors.length > 0 || measureErrors.length > 0) return
    const currencyValue = currency.input.value.trim().toUpperCase()
    const values: ItemFormValues = {
      name: name.input.value.trim() || t(`template.${template.input.value}` as StringKey),
      templateId: template.input.value,
      size,
      colour: colour.input.value,
    }
    if (templateFor(values.templateId).outlines && outline.input.value !== 'square') values.outline = outline.input.value as Outline
    if (style.input.value) values.style = style.input.value
    if (priceValue !== undefined) values.price = priceValue
    if (currencyValue) values.currency = currencyValue
    if (link) values.url = link.url
    if (link?.photoUrl) values.photoUrl = link.photoUrl
    if (measuredValues) {
      values.layout = measuredValues.layout
      values.measurements = measuredValues.measurements
    }
    close()
    onSubmit(limitProductText(values))
  })

  showStyles()
  showMeasured()
  form.append(
    title,
    linkMessage,
    name.label,
    template.label,
    style.label,
    chipBox,
    sizeBox,
    measuredBox,
    outline.label,
    colour.label,
    price.label,
    currency.label,
    confirm,
    buttons,
    message,
  )
  parent.appendChild(form)
  return { element: form, open, close, isOpen: () => !form.hidden, render }
}
