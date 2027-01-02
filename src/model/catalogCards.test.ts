// The catalog drawer's cards and the height it remembers (#105).
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { catalog, CATEGORIES, catalogCards, categoryOf } from './catalog.ts'
import { loadDrawerHeight, saveDrawerHeight } from './viewSettings.ts'

describe('catalog cards', () => {
  it('are every catalog entry once, grouped by category, with none empty', () => {
    const cards = catalogCards()
    expect(cards).toHaveLength(catalog().length)
    expect(cards).toEqual(expect.arrayContaining(catalog()))
    expect([...new Set(cards.map(categoryOf))]).toEqual([...CATEGORIES])
  })

  it('put every style of a sofa under sofas', () => {
    const sofas = catalogCards().filter((card) => categoryOf(card) === 'sofas')
    expect(sofas.map((card) => card.style)).toEqual(['modern', 'classic', 'scandi', 'chaise'])
  })
})

describe('the drawer height', () => {
  beforeEach(() => {
    const data = new Map<string, string>()
    vi.stubGlobal('localStorage', { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v) })
  })
  afterEach(() => vi.unstubAllGlobals())

  it('starts hidden and is remembered', () => {
    expect(loadDrawerHeight()).toBe('hidden')
    saveDrawerHeight('open')
    expect(loadDrawerHeight()).toBe('open')
  })

  it('ignores a remembered value it does not know, and blocked storage', () => {
    localStorage.setItem('drafthouse.catalog', 'huge')
    expect(loadDrawerHeight()).toBe('hidden')
    const blocked = () => {
      throw new Error('SecurityError')
    }
    vi.stubGlobal('localStorage', { getItem: blocked, setItem: blocked })
    expect(loadDrawerHeight()).toBe('hidden')
    expect(() => saveDrawerHeight('strip')).not.toThrow()
  })
})
