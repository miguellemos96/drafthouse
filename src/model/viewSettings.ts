// The view toggles: the floor grid and see-through walls. Remembered per browser, like snap; never in the home file.

export type ViewSetting = 'grid' | 'seeThroughWalls'

const DEFAULTS: Record<ViewSetting, boolean> = { grid: false, seeThroughWalls: true }

const keyOf = (setting: ViewSetting) => `drafthouse.${setting}`

export function loadViewSetting(setting: ViewSetting): boolean {
  try {
    const saved = localStorage.getItem(keyOf(setting))
    return saved === 'on' || saved === 'off' ? saved === 'on' : DEFAULTS[setting]
  } catch {
    return DEFAULTS[setting]
  }
}

export function saveViewSetting(setting: ViewSetting, on: boolean): void {
  try {
    localStorage.setItem(keyOf(setting), on ? 'on' : 'off')
  } catch {
    // Storage blocked or unavailable: the setting lasts until the page closes.
  }
}
