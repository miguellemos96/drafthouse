// The status bar along the bottom of the window: snap, the grid, where the pointer is on the floor, the selection,
// and the current version's item count and total. See "Layout" in docs/spec.md.
import { t } from '../i18n/index.ts'
import { currentVersion } from '../model/home.ts'
import type { FloorPoint } from '../model/item.ts'
import type { Store } from '../model/store.ts'
import { totalText } from './price-text.ts'

export type StatusBar = {
  /** Where the Snap toggle goes. */
  element: HTMLElement
  /** Shows the floor point under the pointer, or none. */
  showCursor: (point: FloorPoint | null) => void
  render: () => void
}

export type StatusBarOptions = {
  store: Store
  gridOn: () => boolean
  /** What is selected, or null. */
  selection: () => string | null
}

export function mountStatusBar(parent: HTMLElement, { store, gridOn, selection }: StatusBarOptions): StatusBar {
  const bar = document.createElement('footer')
  bar.id = 'status-bar'
  const snap = document.createElement('div')
  const text = (id: string) => {
    const span = document.createElement('span')
    span.id = id
    return span
  }
  const grid = text('status-grid')
  const cursor = text('status-cursor')
  const selected = text('status-selection')
  const count = text('status-count')
  const total = text('status-total')
  bar.append(snap, grid, cursor, selected, count, total)
  parent.append(bar)

  let point: FloorPoint | null = null
  const renderCursor = () => {
    const whole = (cm: number | undefined) => (cm === undefined ? '–' : String(Math.round(cm)))
    cursor.textContent = t('status.cursor', { x: whole(point?.x), y: whole(point?.z) })
  }

  const render = () => {
    const version = currentVersion(store.get())
    const n = version.items.length
    grid.textContent = t(gridOn() ? 'status.on' : 'status.off', { name: t('grid.label') })
    selected.textContent = selection() ?? t('status.noSelection')
    selected.title = selected.textContent
    count.textContent = n === 1 ? t('status.items.one') : t('status.items.many', { n })
    total.textContent = totalText(version)
    total.hidden = total.textContent === ''
    renderCursor()
  }
  store.subscribe(render)
  render()
  return {
    element: snap,
    showCursor: (next) => {
      point = next
      renderCursor()
    },
    render,
  }
}
