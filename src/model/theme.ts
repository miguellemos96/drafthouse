// The interface theme: dark by default, or light. See "Themes" in docs/spec.md.
// A theme is one set of design-token values (src/ui/theme/tokens.css). The app never follows the computer's colour-scheme setting.

export const THEMES = ['dark', 'light'] as const
export type Theme = (typeof THEMES)[number]

export const DEFAULT_THEME: Theme = 'dark'

export const isTheme = (value: unknown): value is Theme => typeof value === 'string' && (THEMES as readonly string[]).includes(value)

/** The remembered theme, or the default when nothing (or nothing valid) was remembered. */
export const parseTheme = (saved: string | null | undefined): Theme => (isTheme(saved) ? saved : DEFAULT_THEME)
