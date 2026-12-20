// Applies the interface theme to the page and remembers the choice in the browser.
// The theme is data-theme on <html>; src/ui/theme/tokens.css holds each theme's token values.
import { DEFAULT_THEME, parseTheme, type Theme } from '../../model/theme.ts'

const STORAGE_KEY = 'drafthouse.theme'

let current: Theme = DEFAULT_THEME

export const getTheme = (): Theme => current

const apply = (theme: Theme) => {
  current = theme
  document.documentElement.dataset.theme = theme
}

/** The remembered theme, or dark. Never the computer's colour-scheme setting. */
export function loadTheme(): Theme {
  let saved: string | null = null
  try {
    saved = localStorage.getItem(STORAGE_KEY)
  } catch {
    // Storage blocked or unavailable: the default theme.
  }
  apply(parseTheme(saved))
  return current
}

/** The user's own choice: applies the theme and remembers it. */
export function setTheme(theme: Theme): void {
  apply(theme)
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Storage blocked or unavailable: the choice lasts until the page closes.
  }
}
