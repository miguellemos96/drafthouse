// The Settings button and its panel, with the theme.
import { t, type StringKey } from '../i18n/index.ts'
import { THEMES, type Theme } from '../model/theme.ts'
import { icon } from './icons.ts'
import { mountPopup } from './popup.ts'
import { getTheme } from './theme/theme.ts'

export const THEME_NAMES: Record<Theme, StringKey> = { dark: 'theme.dark', light: 'theme.light' }

export function mountSettings(parent: HTMLElement, onTheme: (theme: Theme) => void): { render: () => void } {
  const root = document.createElement('div')
  root.className = 'menu'
  const button = document.createElement('button')
  button.type = 'button'
  button.id = 'settings-button'
  button.className = 'icon-button'
  button.setAttribute('aria-haspopup', 'dialog')
  button.append(icon('settings'))
  const panel = document.createElement('section')
  panel.id = 'settings'
  panel.className = 'popup'
  panel.setAttribute('role', 'dialog')
  const title = document.createElement('h2')
  title.id = 'settings-title'
  panel.setAttribute('aria-labelledby', title.id)
  const label = document.createElement('label')
  const text = document.createElement('span')
  const select = document.createElement('select')
  select.id = 'settings-theme'
  select.addEventListener('change', () => onTheme(select.value as Theme))
  label.append(text, select)
  panel.append(title, label)
  root.append(button, panel)
  parent.append(root)

  const render = () => {
    button.title = t('settings.label')
    button.setAttribute('aria-label', t('settings.label'))
    title.textContent = t('settings.label')
    text.textContent = t('theme.label')
    select.replaceChildren(
      ...THEMES.map((theme) => {
        const option = document.createElement('option')
        option.value = theme
        option.textContent = t(THEME_NAMES[theme])
        option.selected = theme === getTheme()
        return option
      }),
    )
  }
  mountPopup(button, panel, { onOpen: () => select.focus() })
  render()
  return { render }
}
