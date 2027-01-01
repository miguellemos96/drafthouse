// A menu: a button that opens a list of commands, each with its shortcut. The arrow keys, Home and End move in the list.
import { mountPopup, type Popup } from './popup.ts'

export type MenuEntry = {
  /** Names the entry for tests, as `data-command`. */
  command: string
  label: () => string
  /** The shortcut, as written in the list. */
  keys?: () => string
  /** A second, quieter text after the label. */
  detail?: () => string
  /** For an entry that is on or off; `radio` is one choice of its group. */
  checked?: () => boolean
  radio?: boolean
  enabled?: () => boolean
  run: () => void
}

export type MenuGroup = { heading?: () => string; entries: MenuEntry[] }

export type Menu = Popup & { button: HTMLButtonElement; render: () => void }

export type MenuOptions = {
  id: string
  /** Fills the button in the current language. */
  renderButton: (button: HTMLButtonElement) => void
  groups: MenuGroup[]
  /** Called on the left and right arrow keys, to go to the menu on that side. */
  onSide?: (step: -1 | 1) => void
}

const span = (className: string) => {
  const element = document.createElement('span')
  element.className = className
  return element
}

export function mountMenu(parent: HTMLElement, { id, renderButton, groups, onSide }: MenuOptions): Menu {
  const root = document.createElement('div')
  root.className = 'menu'
  const button = document.createElement('button')
  button.type = 'button'
  button.id = `${id}-button`
  button.setAttribute('aria-haspopup', 'menu')
  const list = document.createElement('div')
  list.id = id
  list.className = 'popup menu-list'
  list.tabIndex = -1
  list.setAttribute('role', 'menu')
  list.setAttribute('aria-labelledby', button.id)

  const renders: (() => void)[] = []
  const items: HTMLButtonElement[] = []
  const addEntry = (group: HTMLElement, entry: MenuEntry) => {
    const item = document.createElement('button')
    item.type = 'button'
    item.dataset.command = entry.command
    item.tabIndex = -1
    item.setAttribute('role', entry.checked ? (entry.radio ? 'menuitemradio' : 'menuitemcheckbox') : 'menuitem')
    // The tick is drawn by the styles; aria-checked says it to assistive tech, so it stays out of the name.
    const tick = span('tick')
    tick.setAttribute('aria-hidden', 'true')
    const label = span('label')
    const detail = span('detail')
    const keys = document.createElement('kbd')
    item.append(tick, label, ...(entry.detail ? [detail] : []), ...(entry.keys ? [keys] : []))
    item.addEventListener('click', () => {
      popup.close(true)
      entry.run()
    })
    renders.push(() => {
      label.textContent = entry.label()
      detail.textContent = entry.detail?.() ?? ''
      keys.textContent = entry.keys?.() ?? ''
      item.disabled = !(entry.enabled?.() ?? true)
      if (entry.checked) item.setAttribute('aria-checked', String(entry.checked()))
    })
    items.push(item)
    group.append(item)
  }
  groups.forEach(({ heading, entries }, i) => {
    const group = document.createElement('div')
    group.setAttribute('role', 'group')
    if (heading) {
      const title = document.createElement('div')
      title.id = `${id}-heading-${i}`
      title.className = 'menu-heading'
      group.setAttribute('aria-labelledby', title.id)
      group.append(title)
      renders.push(() => (title.textContent = heading()))
    }
    for (const entry of entries) addEntry(group, entry)
    list.append(group)
  })

  const render = () => {
    renderButton(button)
    for (const each of renders) each()
  }

  const focusItem = (pick: (enabled: HTMLButtonElement[], at: number) => number) => {
    const enabled = items.filter((item) => !item.disabled)
    const next = enabled[pick(enabled, enabled.indexOf(document.activeElement as HTMLButtonElement))]
    ;(next ?? list).focus()
  }
  list.addEventListener('keydown', (event) => {
    const moves: Record<string, () => void> = {
      ArrowDown: () => focusItem((enabled, at) => (at + 1) % enabled.length),
      ArrowUp: () => focusItem((enabled, at) => (at <= 0 ? enabled.length : at) - 1),
      Home: () => focusItem(() => 0),
      End: () => focusItem((enabled) => enabled.length - 1),
      ArrowLeft: () => onSide?.(-1),
      ArrowRight: () => onSide?.(1),
    }
    const move = moves[event.key]
    if (move) {
      event.preventDefault()
      move()
    } else if (event.key === 'Tab') {
      // The focus moves on from the button, not from inside a closed list.
      popup.close(true)
    }
  })

  root.append(button, list)
  parent.append(root)
  const popup = mountPopup(button, list, {
    onOpen: () => {
      render()
      // The choice that is on, when the menu starts with a group of choices; else the first command.
      const first = groups[0].entries.findIndex((entry) => entry.radio && entry.checked?.())
      if (first >= 0) items[first].focus()
      else focusItem(() => 0)
    },
  })
  render()
  return { ...popup, button, render }
}
