// Both themes, read block by block from the tokens file: the dark default (:root) and the light theme (:root[data-theme="light"]).
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const CSS = readFileSync(fileURLToPath(new URL('./tokens.css', import.meta.url)), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')

/** The custom properties of the block with exactly this selector. */
function block(selector: string): Map<string, string> {
  const blocks = [...CSS.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter((m) => m[1].trim() === selector)
  expect(blocks).toHaveLength(1)
  return new Map([...blocks[0][2].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]))
}

const DARK = ':root'
const LIGHT = ':root[data-theme="light"]'

/** A theme's tokens with var() resolved: the light theme falls back to the default for anything it doesn't set. */
function theme(selector: string): Map<string, string> {
  const raw = selector === DARK ? block(DARK) : new Map([...block(DARK), ...block(LIGHT)])
  const resolve = (value: string): string => value.replace(/var\((--[\w-]+)\)/g, (_, name: string) => resolve(raw.get(name) ?? ''))
  return new Map([...raw].map(([name, value]) => [name, resolve(value)]))
}

type Rgba = [number, number, number, number]

const parseColour = (value: string): Rgba => {
  const hex = /^#([0-9a-f]{6})$/i.exec(value)
  if (hex) return [0, 2, 4].map((i) => parseInt(hex[1].slice(i, i + 2), 16)).concat(1) as Rgba
  const rgba = /^rgba?\(([^)]+)\)$/i.exec(value)
  if (rgba) {
    const [r, g, b, a = 1] = rgba[1].split(',').map(Number)
    return [r, g, b, a]
  }
  throw new Error(`not a colour: ${value}`)
}

const over = ([r, g, b, a]: Rgba, [br, bg, bb]: Rgba): Rgba => [r * a + br * (1 - a), g * a + bg * (1 - a), b * a + bb * (1 - a), 1]

const luminance = ([r, g, b]: Rgba) => {
  const channel = (c: number) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

const contrast = (a: Rgba, b: Rgba) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

// Text and the background it sits on. See-through backgrounds are checked over the view behind them, and over the
// worst case for the theme: white behind a dark theme's overlay, black behind a light theme's.
const pairs: [text: string, background: string][] = [
  ['--color-text', '--color-bg'],
  ['--color-text', '--color-view'],
  ['--color-text', '--color-surface'],
  ['--color-text', '--color-surface-raised'],
  ['--color-text', '--color-surface-hover'],
  ['--color-text', '--color-surface-inset'],
  ['--color-text', '--color-surface-overlay'],
  ['--color-text', '--color-chip-bg'],
  ['--color-text', '--color-accent-soft'],
  ['--color-text-muted', '--color-surface'],
  ['--color-text-muted', '--color-accent-soft'],
  ['--color-text-muted', '--color-surface-raised'],
  ['--color-link', '--color-surface'],
  ['--color-on-accent', '--color-accent'],
  ['--color-on-danger', '--color-danger-strong'],
  ['--color-danger', '--color-surface'],
  ['--color-danger', '--color-surface-inset'],
  ['--color-danger-text', '--color-danger-bg'],
  ['--color-warning-text', '--color-warning-bg'],
]

const WHITE: Rgba = [255, 255, 255, 1]
const BLACK: Rgba = [0, 0, 0, 1]

describe.each([
  ['dark', DARK, WHITE],
  ['light', LIGHT, BLACK],
])('the %s theme', (_, selector, worstBehind) => {
  it.each(pairs)('%s on %s meets WCAG AA (4.5:1)', (text, background) => {
    const t = theme(selector)
    for (const behind of [worstBehind, parseColour(t.get('--color-view')!)]) {
      const bg = over(parseColour(t.get(background)!), behind)
      const fg = over(parseColour(t.get(text)!), bg)
      expect(contrast(fg, bg)).toBeGreaterThanOrEqual(4.5)
    }
  })
})

describe('the light theme', () => {
  it('sets its own value for every colour and shadow of the default theme', () => {
    const light = block(LIGHT)
    const themed = [...block(DARK).keys()].filter((name) => name.startsWith('--color-') || name.startsWith('--shadow-'))
    expect(themed.filter((name) => !light.has(name))).toEqual([])
  })

  it('leaves spacing and radii to the default theme', () => {
    expect([...block(LIGHT).keys()].filter((name) => name.startsWith('--space-') || name.startsWith('--radius-'))).toEqual([])
  })

  it('is light: the page, the view and the panels', () => {
    const t = theme(LIGHT)
    for (const name of ['--color-bg', '--color-view', '--color-surface']) expect(luminance(parseColour(t.get(name)!))).toBeGreaterThan(0.6)
  })

  it('tells the browser which scheme each theme is, for its own controls', () => {
    expect(CSS).toMatch(/:root\[data-theme="light"\]\s*\{\s*color-scheme:\s*light;/)
    expect(CSS).toMatch(/:root\s*\{\s*color-scheme:\s*dark;/)
  })

  it('never follows the computer setting', () => {
    expect(CSS).not.toMatch(/prefers-color-scheme/)
  })
})
