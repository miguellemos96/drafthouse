import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const UI = fileURLToPath(new URL('..', import.meta.url))
const ROOT = fileURLToPath(new URL('../../..', import.meta.url))
const TOKENS = join(UI, 'theme', 'tokens.css')
const STYLES = join(UI, 'styles.css')

/** Every source file under src/ui, except tests. */
const uiFiles = (dir: string = UI): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return uiFiles(path)
    return /\.(ts|css)$/.test(entry.name) && !entry.name.endsWith('.test.ts') ? [path] : []
  })

// A hex colour (#abc, #aabbcc, with or without alpha), but not an id selector such as #add-room, or rgb()/hsl().
const COLOUR = /#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})(?![\w-])|\b(rgba?|hsla?)\(/i

/** The tokens file's custom properties, with var() references resolved. */
function tokens(): Map<string, string> {
  const css = readFileSync(TOKENS, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
  const raw = new Map([...css.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]))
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

/** A see-through colour over what lies behind it. */
const over = ([r, g, b, a]: Rgba, [br, bg, bb]: Rgba): Rgba => [r * a + br * (1 - a), g * a + bg * (1 - a), b * a + bb * (1 - a), 1]

const luminance = ([r, g, b]: Rgba) => {
  const channel = (c: number) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

/** WCAG contrast ratio between two opaque colours. */
const contrast = (a: Rgba, b: Rgba) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

describe('design tokens', () => {
  it('no file in src/ui sets a colour outside the tokens file', () => {
    const offenders = uiFiles()
      .filter((path) => path !== TOKENS)
      .flatMap((path) =>
        readFileSync(path, 'utf8')
          .split('\n')
          .map((line, i) => ({ line, at: `${path.slice(UI.length)}:${i + 1}` }))
          .filter(({ line }) => COLOUR.test(line))
          .map(({ at, line }) => `${at}: ${line.trim()}`),
      )
    expect(offenders).toEqual([])
  })

  it('the page itself sets no colour either', () => {
    expect(readFileSync(join(ROOT, 'index.html'), 'utf8')).not.toMatch(COLOUR)
  })

  it('spacing, radii and shadows in the styles come from tokens', () => {
    const css = readFileSync(STYLES, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
    const declarations = [...css.matchAll(/(padding[\w-]*|margin[\w-]*|gap|row-gap|column-gap|border-radius|box-shadow)\s*:\s*([^;}]+)/g)]
    expect(declarations.length).toBeGreaterThan(0)
    const raw = declarations.filter(([, , value]) => !value.trim().split(/\s+/).every((part) => part === '0' || part === 'auto' || /^var\(--[\w-]+\)$/.test(part)))
    expect(raw.map(([declaration]) => declaration)).toEqual([])
  })

  it('every var() the styles use is defined', () => {
    const defined = tokens()
    const used = [...readFileSync(STYLES, 'utf8').matchAll(/var\((--[\w-]+)\)/g)].map((m) => m[1])
    expect(used.filter((name) => !defined.has(name))).toEqual([])
  })

  it('the default theme is dark grey', () => {
    const t = tokens()
    for (const name of ['--color-bg', '--color-view', '--color-surface']) expect(luminance(parseColour(t.get(name)!))).toBeLessThan(0.06)
  })

  // Text and the background it sits on. See-through backgrounds are checked over white, the worst case behind them.
  const pairs: [text: string, background: string][] = [
    ['--color-text', '--color-bg'],
    ['--color-text', '--color-view'],
    ['--color-text', '--color-surface'],
    ['--color-text', '--color-surface-raised'],
    ['--color-text', '--color-surface-hover'],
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

  it.each(pairs)('%s on %s meets WCAG AA (4.5:1)', (text, background) => {
    const t = tokens()
    const white: Rgba = [255, 255, 255, 1]
    const bg = over(parseColour(t.get(background)!), white)
    const fg = over(parseColour(t.get(text)!), bg)
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(4.5)
  })
})
