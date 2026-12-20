import { describe, expect, it } from 'vitest'
import { DEFAULT_THEME, isTheme, parseTheme, THEMES } from './theme.ts'

describe('theme', () => {
  it('is dark or light, dark by default', () => {
    expect(THEMES).toEqual(['dark', 'light'])
    expect(DEFAULT_THEME).toBe('dark')
  })

  it('reads a remembered choice', () => {
    expect(parseTheme('light')).toBe('light')
    expect(parseTheme('dark')).toBe('dark')
  })

  it('falls back to dark when nothing valid was remembered', () => {
    for (const saved of [null, undefined, '', 'Light', 'system', 'blue']) expect(parseTheme(saved)).toBe('dark')
  })

  it('knows its own values', () => {
    expect(isTheme('light')).toBe(true)
    expect(isTheme('auto')).toBe(false)
    expect(isTheme(1)).toBe(false)
  })
})
