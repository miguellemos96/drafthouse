// The top-right controls: the View menu (with the theme) and the Settings panel (with the theme).
// Both open on click and close on Esc or a click outside. The full top bar with every menu comes later (see "Layout" in docs/spec.md).
import { t, type StringKey } from '../i18n/index.ts'
import { THEMES, type Theme } from '../model/theme.ts'
import { getTheme, setTheme } from './theme/theme.ts'

export type AppMenus = { element: HTMLElement; render: () => void }

const THEME_NAMES: Record<Theme, StringKey> = { dark: 'theme.dark', light: 'theme.light' }

export function mountAppMenus(parent: HTMLElement, onThemeChange: () => void = () => {}): AppMenus {
  const root = document.createElement('div')
  root.id = 'app-menus'

  // View menu
  const viewMenu = document.createElement('div')
  viewMenu.className = 'menu'
  const viewButton = document.createElement('button')
  viewButton.type = 'button'
  viewButton.id = 'view-menu-button'
  viewButton.setAttribute('aria-haspopup', 'menu')
  viewButton.setAttribute('aria-controls', 'view-menu')
  const list = document.createElement('div')
  list.id = 'view-menu'
  list.setAttribute('role', 'menu')
  list.setAttribute('aria-labelledby', viewButton.id)
  const themeGroup = document.createElement('div')
  themeGroup.setAttribute('role', 'group')
  themeGroup.setAttribute('aria-labelledby', 'view-menu-theme')
  const themeHeading = document.createElement('div')
  themeHeading.id = 'view-menu-theme'
  themeHeading.className = 'menu-heading'
  const themeItems = THEMES.map((theme) => {
    const item = document.createElement('button')
    item.type = 'button'
    item.setAttribute('role', 'menuitemradio')
    item.dataset.theme = theme
    item.tabIndex = -1
    item.addEventListener('click', () => {
      choose(theme)
      closeMenu(true)
    })
    return item
  })
  themeGroup.append(themeHeading, ...themeItems)
  list.append(themeGroup)
  viewMenu.append(viewButton, list)

  // Settings
  const settingsButton = document.createElement('button')
  settingsButton.type = 'button'
  settingsButton.id = 'settings-button'
  settingsButton.setAttribute('aria-haspopup', 'dialog')
  settingsButton.setAttribute('aria-controls', 'settings')
  const settings = document.createElement('section')
  settings.id = 'settings'
  settings.setAttribute('role', 'dialog')
  const settingsTitle = document.createElement('h2')
  settingsTitle.id = 'settings-title'
  settings.setAttribute('aria-labelledby', settingsTitle.id)
  const themeLabel = document.createElement('label')
  const themeText = document.createElement('span')
  const themeSelect = document.createElement('select')
  themeSelect.id = 'settings-theme'
  themeSelect.addEventListener('change', () => choose(themeSelect.value as Theme))
  themeLabel.append(themeText, themeSelect)
  settings.append(settingsTitle, themeLabel)

  root.append(viewMenu, settingsButton, settings)
  parent.appendChild(root)

  const choose = (theme: Theme) => {
    setTheme(theme)
    render()
    onThemeChange()
  }

  const openMenu = () => {
    closeSettings(false)
    list.hidden = false
    viewButton.setAttribute('aria-expanded', 'true')
    ;(themeItems.find((item) => item.dataset.theme === getTheme()) ?? themeItems[0]).focus()
  }
  const closeMenu = (focusButton: boolean) => {
    if (list.hidden) return
    list.hidden = true
    viewButton.setAttribute('aria-expanded', 'false')
    if (focusButton) viewButton.focus()
  }
  const openSettings = () => {
    closeMenu(false)
    settings.hidden = false
    settingsButton.setAttribute('aria-expanded', 'true')
    themeSelect.focus()
  }
  const closeSettings = (focusButton: boolean) => {
    if (settings.hidden) return
    settings.hidden = true
    settingsButton.setAttribute('aria-expanded', 'false')
    if (focusButton) settingsButton.focus()
  }

  viewButton.addEventListener('click', () => (list.hidden ? openMenu() : closeMenu(false)))
  settingsButton.addEventListener('click', () => (settings.hidden ? openSettings() : closeSettings(false)))

  list.addEventListener('keydown', (event) => {
    const at = themeItems.indexOf(document.activeElement as HTMLButtonElement)
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      themeItems[(at + step + themeItems.length) % themeItems.length].focus()
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      themeItems[event.key === 'Home' ? 0 : themeItems.length - 1].focus()
    } else if (event.key === 'Tab') {
      closeMenu(false)
    }
  })
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return
    if (!list.hidden) closeMenu(true)
    else if (!settings.hidden) closeSettings(true)
  })
  document.addEventListener('pointerdown', (event) => {
    const target = event.target as Node
    if (!viewMenu.contains(target)) closeMenu(false)
    if (!settings.contains(target) && !settingsButton.contains(target)) closeSettings(false)
  })

  const render = () => {
    const theme = getTheme()
    viewButton.textContent = t('menu.view')
    themeHeading.textContent = t('theme.label')
    for (const item of themeItems) {
      // The tick is drawn by the styles; aria-checked says it to assistive tech, so it stays out of the name.
      const tick = document.createElement('span')
      tick.className = 'tick'
      tick.setAttribute('aria-hidden', 'true')
      item.replaceChildren(tick, t(THEME_NAMES[item.dataset.theme as Theme]))
      item.setAttribute('aria-checked', String(item.dataset.theme === theme))
    }
    settingsButton.textContent = t('settings.label')
    settingsTitle.textContent = t('settings.label')
    themeText.textContent = t('theme.label')
    themeSelect.replaceChildren(
      ...THEMES.map((value) => {
        const option = document.createElement('option')
        option.value = value
        option.textContent = t(THEME_NAMES[value])
        option.selected = value === theme
        return option
      }),
    )
  }

  list.hidden = true
  settings.hidden = true
  viewButton.setAttribute('aria-expanded', 'false')
  settingsButton.setAttribute('aria-expanded', 'false')
  render()
  return { element: root, render }
}
