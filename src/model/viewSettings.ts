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

/** The catalog drawer's heights, lowest first: just its header, one row of cards, or a grid of them. */
export const DRAWER_HEIGHTS = ['hidden', 'strip', 'open'] as const

export type DrawerHeight = (typeof DRAWER_HEIGHTS)[number]

const DRAWER_KEY = 'drafthouse.catalog'

export function loadDrawerHeight(): DrawerHeight {
  try {
    const saved = localStorage.getItem(DRAWER_KEY)
    return DRAWER_HEIGHTS.find((height) => height === saved) ?? 'hidden'
  } catch {
    return 'hidden'
  }
}

export function saveDrawerHeight(height: DrawerHeight): void {
  try {
    localStorage.setItem(DRAWER_KEY, height)
  } catch {
    // Storage blocked or unavailable: the height lasts until the page closes.
  }
}
