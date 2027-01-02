// Keeps the Home in the browser's localStorage. A blocked or missing storage never throws:
// the home then lasts until the page closes. See "Saving" in docs/spec.md.
import type { Home } from './home.ts'
import { fromFile, toFile } from './saveFile.ts'
import type { Listener, Store } from './store.ts'

export const HOME_KEY = 'drafthouse.home'
/** The last saved home that opened: used when the saved home fails to draw (#185). */
export const BACKUP_KEY = 'drafthouse.home.backup'

/** The home saved under `key` and its text, or `null` when there is none or it doesn't read cleanly. */
const read = (key: string): { text: string; home: Home } | null => {
  let text: string | null = null
  try {
    text = localStorage.getItem(key)
  } catch {
    // Storage blocked or unavailable.
  }
  if (text === null) return null
  const result = fromFile(text)
  return result.ok ? { text, home: result.home } : null
}

const write = (key: string, text: string): void => {
  try {
    localStorage.setItem(key, text)
  } catch {
    // Storage blocked, unavailable or full: keep going without saving.
  }
}

/** The saved home if there is one and it reads cleanly; otherwise `fallback()`. */
export function loadHome(fallback: () => Home): Home {
  return read(HOME_KEY)?.home ?? fallback()
}

export function saveHome(home: Home): void {
  write(HOME_KEY, toFile(home))
}

/**
 * The home to open, with what `build` made of it: the saved home, else the backup, else `fallback()`,
 * the first one `build` doesn't throw on. A saved home that builds becomes the backup, so `build` must also do
 * what can throw later, when the view draws (#385).
 * An error from building the fallback is not caught.
 */
export function openHome<T>(fallback: () => Home, build: (home: Home) => T): { home: Home; built: T } {
  for (const key of [HOME_KEY, BACKUP_KEY]) {
    const saved = read(key)
    if (saved === null) continue
    let built: T
    try {
      built = build(saved.home)
    } catch {
      continue // This home doesn't draw: try the next.
    }
    if (key === HOME_KEY) write(BACKUP_KEY, saved.text)
    return { home: saved.home, built }
  }
  const home = fallback()
  return { home, built: build(home) }
}

/**
 * Calls `draw` with each home the store shows, then saves that home. A home that `draw` throws on
 * is never saved, so it can't replace the saved home (#185).
 */
export function drawThenSave(store: Store, draw: Listener): () => void {
  return store.subscribe((home) => {
    draw(home)
    saveHome(home)
  })
}
