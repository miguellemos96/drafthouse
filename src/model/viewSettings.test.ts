import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { loadViewSetting, saveViewSetting } from './viewSettings.ts'

describe('view settings', () => {
  beforeEach(() => {
    const data = new Map<string, string>()
    vi.stubGlobal('localStorage', { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v) })
  })
  afterEach(() => vi.unstubAllGlobals())

  it('start with the grid off and see-through walls on', () => {
    expect(loadViewSetting('grid')).toBe(false)
    expect(loadViewSetting('seeThroughWalls')).toBe(true)
  })

  it('remember each choice on its own', () => {
    saveViewSetting('grid', true)
    saveViewSetting('seeThroughWalls', false)
    expect(loadViewSetting('grid')).toBe(true)
    expect(loadViewSetting('seeThroughWalls')).toBe(false)
  })

  it('ignore a remembered value that is neither on nor off', () => {
    localStorage.setItem('drafthouse.seeThroughWalls', 'maybe')
    expect(loadViewSetting('seeThroughWalls')).toBe(true)
  })

  it('fall back to the defaults when storage is blocked', () => {
    const blocked = () => {
      throw new Error('SecurityError')
    }
    vi.stubGlobal('localStorage', { getItem: blocked, setItem: blocked })
    expect(loadViewSetting('grid')).toBe(false)
    expect(() => saveViewSetting('grid', true)).not.toThrow()
  })
})
