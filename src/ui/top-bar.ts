// The top bar, on a computer or tablet: the app name, the File, Edit, View, Insert and Help menus, the home and its
// versions, undo and redo, the 2D/3D switch, the grid and see-through-walls toggles, the version's total, Settings and
// the language. See "Layout" in docs/spec.md. A phone has no top bar.
import { t } from '../i18n/index.ts'
import { currentVersion } from '../model/home.ts'
import type { Store } from '../model/store.ts'
import { THEMES, type Theme } from '../model/theme.ts'
import { icon, type IconName } from './icons.ts'
import { mountMenu, type Menu, type MenuEntry, type MenuGroup } from './menu.ts'
import { totalText } from './price-text.ts'
import { mountSettings, THEME_NAMES } from './settings.ts'
import { mountShortcutsDialog } from './shortcuts-dialog.ts'
import { commandKey, fileShortcut, isMacPlatform, isTypingTarget, viewShortcut } from './shortcuts.ts'
import { getTheme, setTheme } from './theme/theme.ts'
import { mountUndoRedo } from './undo-redo.ts'
import { mountVersionSwitcher } from './version-switcher.ts'
import { mountViewToggle } from './view-toggle.ts'

/** Something the view shows or a tool does, on or off. */
export type Toggle = { isOn: () => boolean; toggle: () => void }

export type TopBarOptions = {
  store: Store
  exportHome: () => void
  importHome: () => void
  /** The selected item's commands; they're off while no item is selected. */
  item: { selected: () => boolean; duplicate: () => void; remove: () => void }
  topView: { isOn: () => boolean; set: (on: boolean) => void }
  grid: Toggle
  seeThroughWalls: Toggle
  snap: Toggle
  insert: Record<'room' | 'door' | 'window' | 'furniture', () => void>
  mac?: boolean
}

export type TopBar = { element: HTMLElement; render: () => void }

export function mountTopBar(parent: HTMLElement, options: TopBarOptions): TopBar {
  const { store, item, topView, grid, seeThroughWalls, snap, insert, mac = isMacPlatform(navigator.platform) } = options
  const bar = document.createElement('header')
  bar.id = 'top-bar'
  const appName = document.createElement('span')
  appName.className = 'app-name'
  const menuBar = document.createElement('nav')
  menuBar.id = 'menus'
  const homeGroup = document.createElement('div')
  homeGroup.className = 'group home'
  const viewGroup = document.createElement('div')
  viewGroup.className = 'group view'
  const end = document.createElement('div')
  end.className = 'group end'
  bar.append(appName, menuBar, homeGroup, viewGroup, end)
  // First on the page after the view, so Tab reaches it before the panels.
  parent.querySelector('#view')!.after(bar)

  const shortcuts = mountShortcutsDialog(parent, mac)
  const switchTheme = (theme: Theme) => {
    setTheme(theme)
    render()
  }

  const fileEntries = (): MenuEntry[] => [
    { command: 'import', label: () => t('menu.import'), keys: () => commandKey('O', mac), run: options.importHome },
    { command: 'export', label: () => t('menu.export'), keys: () => commandKey('S', mac), run: options.exportHome },
  ]
  const toggleEntry = (command: string, label: () => string, key: string, { isOn, toggle }: Toggle): MenuEntry => ({ command, label, keys: () => key, checked: isOn, run: toggle })

  const menus: Menu[] = []
  const addMenu = (id: string, label: () => string, groups: MenuGroup[]) => {
    const at = menus.length
    menus.push(
      mountMenu(menuBar, {
        id,
        groups,
        renderButton: (button) => (button.textContent = label()),
        onSide: (step) => {
          menus[at].close()
          menus[(at + step + menus.length) % menus.length].open()
        },
      }),
    )
  }
  addMenu('file-menu', () => t('menu.file'), [{ entries: fileEntries() }])
  addMenu('edit-menu', () => t('menu.edit'), [
    {
      entries: [
        { command: 'undo', label: () => t('history.undo'), keys: () => commandKey('Z', mac), enabled: store.canUndo, run: () => store.undo() },
        { command: 'redo', label: () => t('history.redo'), keys: () => (mac ? '⌘⇧Z' : 'Ctrl+Y'), enabled: store.canRedo, run: () => store.redo() },
      ],
    },
    {
      entries: [
        { command: 'duplicate', label: () => t('item.panel.duplicate'), keys: () => commandKey('D', mac), enabled: item.selected, run: item.duplicate },
        { command: 'delete', label: () => t('item.panel.delete'), keys: () => t('key.delete'), enabled: item.selected, run: item.remove },
      ],
    },
  ])
  addMenu('view-menu', () => t('menu.view'), [
    {
      heading: () => t('theme.label'),
      entries: THEMES.map((theme): MenuEntry => ({ command: `theme-${theme}`, label: () => t(THEME_NAMES[theme]), radio: true, checked: () => getTheme() === theme, run: () => switchTheme(theme) })),
    },
    {
      entries: [
        { command: 'top-view', label: () => t('view.top'), checked: topView.isOn, run: () => topView.set(!topView.isOn()) },
        toggleEntry('grid', () => t('grid.label'), 'G', grid),
        toggleEntry('walls', () => t('walls.label'), 'W', seeThroughWalls),
        toggleEntry('snap', () => t('snap.label'), 'S', snap),
      ],
    },
  ])
  addMenu('insert-menu', () => t('menu.insert'), [
    {
      entries: [
        { command: 'room', label: () => t('menu.insert.room'), keys: () => 'R', run: insert.room },
        { command: 'door', label: () => t('opening.door'), run: insert.door },
        { command: 'window', label: () => t('opening.window'), run: insert.window },
        { command: 'furniture', label: () => t('menu.insert.furniture'), run: insert.furniture },
      ],
    },
  ])
  addMenu('help-menu', () => t('menu.help'), [{ entries: [{ command: 'shortcuts', label: () => t('shortcuts.title'), keys: () => '?', run: shortcuts.open }] }])

  // The home: its name in a framed button, which lists the home with what it holds, Import and Export.
  const homeName = () => store.get().name?.trim() || t('home.unnamed')
  const count = (n: number, kind: 'versions' | 'rooms') => (n === 1 ? t(`home.${kind}.one`) : t(`home.${kind}.many`, { n }))
  const nameText = document.createElement('span')
  nameText.className = 'name'
  const homeMenu = mountMenu(homeGroup, {
    id: 'home-switcher',
    renderButton: (button) => {
      if (!button.firstChild) button.append(icon('house'), nameText, icon('chevron'))
      nameText.textContent = homeName()
      button.title = t('home.label', { name: homeName() })
      button.setAttribute('aria-label', button.title)
    },
    groups: [
      {
        entries: [
          {
            command: 'home',
            label: homeName,
            detail: () => `${count(store.get().versions.length, 'versions')} · ${count(store.get().plan.rooms.length, 'rooms')}`,
            radio: true,
            checked: () => true,
            run: () => {},
          },
        ],
      },
      { entries: fileEntries() },
    ],
  })
  const slash = document.createElement('span')
  slash.className = 'slash'
  slash.textContent = '/'
  slash.setAttribute('aria-hidden', 'true')
  homeGroup.append(slash)
  const versions = mountVersionSwitcher(homeGroup, store)

  const history = mountUndoRedo(viewGroup, store, mac)
  const viewToggle = mountViewToggle(viewGroup, topView.isOn, topView.set)
  const iconToggle = (id: string, name: IconName, title: () => string, label: () => string, { isOn, toggle }: Toggle) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.id = id
    button.className = 'icon-button'
    button.append(icon(name))
    button.addEventListener('click', toggle)
    viewGroup.append(button)
    return () => {
      button.title = title()
      button.setAttribute('aria-label', label())
      button.setAttribute('aria-pressed', String(isOn()))
    }
  }
  const renderGrid = iconToggle('grid-toggle', 'grid', () => t('grid.title', { key: 'G' }), () => t('grid.label'), grid)
  const renderWalls = iconToggle('walls-toggle', 'walls', () => t('walls.title', { key: 'W' }), () => t('walls.label'), seeThroughWalls)

  const total = document.createElement('output')
  total.id = 'home-total'
  end.append(total)
  const settings = mountSettings(end, switchTheme)

  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented) return
    const file = fileShortcut(event, mac)
    // Letters typed in a field stay there, and a focused dropdown keeps its own letter keys.
    const view = isTypingTarget(event.target) || event.target instanceof HTMLSelectElement ? null : viewShortcut(event)
    if (!file && !view) return
    event.preventDefault()
    if (file === 'export') options.exportHome()
    else if (file === 'import') options.importHome()
    else if (view === 'grid') grid.toggle()
    else if (view === 'walls') seeThroughWalls.toggle()
    else shortcuts.open()
  })

  const render = () => {
    appName.textContent = t('app.title')
    for (const part of [...menus, homeMenu, versions, history, viewToggle, settings, shortcuts]) part.render()
    renderGrid()
    renderWalls()
    total.textContent = totalText(currentVersion(store.get()))
    total.title = total.textContent
    total.hidden = total.textContent === ''
  }
  store.subscribe(render)
  render()
  // The language goes at the very end.
  return { element: end, render }
}
