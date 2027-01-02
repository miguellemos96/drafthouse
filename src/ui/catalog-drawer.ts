// The catalog drawer along the bottom of the window: a card for every template in every style, filtered by category.
// It is hidden (just its header), a strip (one row that scrolls sideways) or open (a grid), and remembers which.
// Drag a card into the view to place the item there; a click, or Enter, adds it to the room in view.
// See "The catalog drawer" in docs/spec.md.
import { t, type StringKey } from '../i18n/index.ts'
import { catalogCards, CATEGORIES, categoryOf, type CatalogEntry, type Category } from '../model/catalog.ts'
import { DEFAULT_ITEM_COLOUR, type Item } from '../model/item.ts'
import { newItem } from '../model/newItem.ts'
import { DRAWER_HEIGHTS, loadDrawerHeight, saveDrawerHeight, type DrawerHeight } from '../model/viewSettings.ts'
import { icon, type IconName } from './icons.ts'
import type { ItemPlacer } from './item-placer.ts'
import { STRIP_CLASS } from './strip.ts'

/** A press that moves less than this many pixels before release is a click. */
const CLICK_SLOP = 5
/** A card's picture in pixels: twice its size on the page, so it stays sharp on a dense screen. */
const PICTURE = { width: 208, height: 144 }

const HEIGHT_ICONS: Record<DrawerHeight, IconName> = { hidden: 'drawerHidden', strip: 'drawerStrip', open: 'drawerOpen' }

export type CatalogDrawerOptions = {
  placer: ItemPlacer
  /** Draws an item's picture into a canvas. */
  drawPicture: (canvas: HTMLCanvasElement, item: Item) => void
  /** The item for form values, in the room in view. */
  create: (values: Parameters<typeof newItem>[2]) => Item
  /** Called when a card starts to be dragged or is added, so no other tool is in use. */
  onStart: () => void
}

export type CatalogDrawer = { render: () => void }

const nameOf = ({ templateId, style }: CatalogEntry) => {
  const name = t(`template.${templateId}` as StringKey)
  return style === undefined ? name : t('catalog.styled', { name, style: t(`item.style.${style}` as StringKey) })
}

export function mountCatalogDrawer(parent: HTMLElement, { placer, drawPicture, create, onStart }: CatalogDrawerOptions): CatalogDrawer {
  let height = loadDrawerHeight()
  let category: Category | null = null

  const drawer = document.createElement('section')
  drawer.id = 'catalog'
  const header = document.createElement('header')
  const title = document.createElement('h2')
  title.id = 'catalog-title'
  drawer.setAttribute('aria-labelledby', title.id)
  const chips = document.createElement('div')
  chips.className = `chips ${STRIP_CLASS}`
  chips.setAttribute('role', 'group')
  const heights = document.createElement('div')
  heights.className = 'heights'
  heights.setAttribute('role', 'group')
  const list = document.createElement('ul')
  list.className = 'cards'
  header.append(title, chips, heights)
  drawer.append(header, list)
  parent.append(drawer)

  const button = (onClick: (event: MouseEvent) => void) => {
    const element = document.createElement('button')
    element.type = 'button'
    element.addEventListener('click', onClick)
    return element
  }

  const chipButtons = [null, ...CATEGORIES].map((value) => {
    const element = button(() => {
      category = value
      list.scrollTo(0, 0)
      render()
    })
    chips.append(element)
    return { value, element }
  })
  const heightButtons = DRAWER_HEIGHTS.map((value) => {
    const element = button(() => {
      height = value
      saveDrawerHeight(value)
      render()
    })
    element.className = 'icon-button'
    element.append(icon(HEIGHT_ICONS[value]))
    heights.append(element)
    return { value, element }
  })

  // A card being pressed or dragged. `ghost` is its picture under the pointer while that isn't over the view.
  type Drag = { item: Item; picture: HTMLCanvasElement; x: number; y: number; ghost: HTMLCanvasElement | null }
  let drag: Drag | null = null
  /** The click that follows the end of a drag on the card itself isn't a click. */
  let dragged = false

  const itemOf = (entry: CatalogEntry) =>
    create({ ...entry, name: t(`template.${entry.templateId}` as StringKey), colour: DEFAULT_ITEM_COLOUR })

  const endDrag = () => {
    drag?.ghost?.remove()
    drag = null
    placer.cancel()
  }

  const card = (entry: CatalogEntry) => {
    const row = document.createElement('li')
    const picture = document.createElement('canvas')
    Object.assign(picture, PICTURE)
    picture.setAttribute('aria-hidden', 'true')
    const [name, size, price] = ['name', 'size', 'price'].map((className) => {
      const span = document.createElement('span')
      span.className = className
      return span
    })
    const element = button((event) => {
      // Enter's click has no press behind it (its detail is 0), so it always counts.
      if (dragged && event.detail > 0) return
      onStart()
      placer.add(itemOf(entry))
    })
    element.dataset.template = entry.templateId
    if (entry.style !== undefined) element.dataset.style = entry.style
    element.append(picture, name, size, price)
    element.addEventListener('pointerdown', (event) => {
      dragged = false
      if (event.button === 0 && event.isPrimary) drag = { item: itemOf(entry), picture, x: event.clientX, y: event.clientY, ghost: null }
    })
    row.append(element)
    drawPicture(picture, itemOf(entry))
    return {
      entry,
      row,
      render: () => {
        name.textContent = nameOf(entry)
        size.textContent = t('catalog.size', { ...entry.size })
        price.textContent = t('catalog.noPrice')
      },
    }
  }
  // Made when the drawer first shows them, so a hidden drawer draws no pictures.
  let cards: ReturnType<typeof card>[] = []

  window.addEventListener('pointermove', (event) => {
    if (!drag || !event.isPrimary) return
    if (!drag.ghost) {
      if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < CLICK_SLOP) return
      dragged = true
      onStart()
      // A canvas's clone is empty, so the picture is drawn into it.
      const ghost = drag.picture.cloneNode() as HTMLCanvasElement
      ghost.getContext('2d')!.drawImage(drag.picture, 0, 0)
      ghost.className = 'catalog-ghost'
      parent.append(ghost)
      drag.ghost = ghost
    }
    const { ghost, item } = drag
    ghost.hidden = placer.over(item, event)
    ghost.style.left = `${event.clientX}px`
    ghost.style.top = `${event.clientY}px`
  })
  window.addEventListener('pointerup', (event) => {
    if (!drag || !event.isPrimary) return
    if (drag.ghost) placer.drop(drag.item, event)
    endDrag()
  })
  window.addEventListener('pointercancel', endDrag)
  // Esc ends a drag and does nothing else.
  document.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Escape' || !drag?.ghost) return
      event.preventDefault()
      event.stopImmediatePropagation()
      endDrag()
    },
    { capture: true },
  )

  const render = () => {
    if (height !== 'hidden' && cards.length === 0) {
      cards = catalogCards().map(card)
      list.append(...cards.map(({ row }) => row))
    }
    drawer.dataset.height = height
    title.textContent = t('catalog.title')
    chips.hidden = height === 'hidden'
    chips.setAttribute('aria-label', t('catalog.category'))
    list.hidden = height === 'hidden'
    list.classList.toggle(STRIP_CLASS, height === 'strip')
    for (const { value, element } of chipButtons) {
      element.textContent = t(`catalog.${value ?? 'all'}`)
      element.setAttribute('aria-pressed', String(value === category))
    }
    heights.setAttribute('aria-label', t('catalog.height'))
    for (const { value, element } of heightButtons) {
      element.title = t(`catalog.height.${value}`)
      element.setAttribute('aria-label', element.title)
      element.setAttribute('aria-pressed', String(value === height))
    }
    for (const { entry, row, render } of cards) {
      row.hidden = category !== null && categoryOf(entry) !== category
      render()
    }
  }
  render()
  return { render }
}
