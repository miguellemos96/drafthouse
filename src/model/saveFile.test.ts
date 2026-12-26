import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { BACKUP_KEY, drawThenSave, HOME_KEY, loadHome, openHome, saveHome } from './autosave.ts'
import { createStore } from './store.ts'
import { addItem, FORMAT_VERSION, newHome, type Home } from './home.ts'
import { sampleHome } from './sample.ts'
import { fileName, fromFile, migrate, MIGRATIONS, toFile, type Migration } from './saveFile.ts'

const furnished = (): Home => {
  const home = { ...newHome(sampleHome()), name: 'Flat' }
  return addItem(home, {
    id: 'sofa',
    name: 'Sofa',
    templateId: 'sofa',
    size: { width: 200, depth: 90, height: 80 },
    colour: '#556677',
    position: { x: 150, z: 120 },
    elevation: 0,
    rotation: 45,
    mount: 'floor',
    product: { url: 'https://example.com/sofa', price: 499, currency: 'EUR' },
  })
}

describe('toFile and fromFile', () => {
  it('export then import gives an equal home', () => {
    const home = furnished()
    expect(fromFile(toFile(home))).toEqual({ ok: true, home })
    const empty = newHome()
    expect(fromFile(toFile(empty))).toEqual({ ok: true, home: empty })
  })

  it('keeps a price without a link (an item added through the form)', () => {
    const home = furnished()
    const item = { ...home.versions[0].items[0], id: 'lamp', product: { price: 30, currency: 'EUR' } }
    const priced = addItem(home, item)
    expect(fromFile(toFile(priced))).toEqual({ ok: true, home: priced })
  })

  it.each([
    ['{', 'not-json'],
    ['', 'not-json'],
    ['{"formatVersion": 99}', 'newer-version'],
    ['[]', 'not-a-home'],
    ['null', 'not-a-home'],
    ['"home"', 'not-a-home'],
    ['{}', 'not-a-home'],
    ['{"formatVersion": 0}', 'not-a-home'],
    ['{"formatVersion": "1"}', 'not-a-home'],
    ['{"formatVersion": 1}', 'not-a-home'],
  ] as const)('fromFile(%j) gives %s', (text, error) => {
    expect(fromFile(text)).toEqual({ ok: false, error })
  })

  it('rejects files whose parts are the wrong shape', () => {
    const good = JSON.parse(toFile(furnished()))
    const broken = [
      { ...good, plan: { rooms: 'none' } },
      { ...good, plan: { rooms: [{ ...good.plan.rooms[0], corners: [{ x: 0, y: 0 }, { x: 1, y: 1 }] }] } },
      { ...good, versions: [] },
      { ...good, currentVersionId: 'missing' },
      { ...good, versions: [{ ...good.versions[0], items: [{ id: 'x' }] }] },
      { ...good, versions: [{ ...good.versions[0], items: [{ ...good.versions[0].items[0], mount: 'roof' }] }] },
      { ...good, versions: [good.versions[0], good.versions[0]] },
      { ...good, name: 7 },
    ]
    for (const file of broken) expect(fromFile(JSON.stringify(file))).toEqual({ ok: false, error: 'not-a-home' })
  })

  it('refuses an item whose size, position or elevation is out of bounds (#186)', () => {
    const good = JSON.parse(toFile(furnished()))
    const item = good.versions[0].items[0]
    const withItem = (change: object) => ({ ...good, versions: [{ ...good.versions[0], items: [{ ...item, ...change }] }] })
    const broken = [
      withItem({ size: { ...item.size, height: 1e9 } }),
      withItem({ size: { ...item.size, width: 1001 } }),
      withItem({ position: { x: 1e12, z: 0 } }),
      withItem({ position: { x: 0, z: -100_001 } }),
      withItem({ elevation: 1e9 }),
      withItem({ elevation: -100_001 }),
    ]
    for (const file of broken) expect(fromFile(JSON.stringify(file))).toEqual({ ok: false, error: 'not-a-home' })
    const atLimits = withItem({ size: { width: 1000, depth: 1000, height: 1000 }, position: { x: 100_000, z: -100_000 }, elevation: 100_000 })
    expect(fromFile(JSON.stringify(atLimits)).ok).toBe(true)
  })

  it('names the file after the home, or "home"', () => {
    expect(fileName(furnished())).toBe('Flat.drafthouse.json')
    expect(fileName(newHome())).toBe('home.drafthouse.json')
    expect(fileName({ ...newHome(), name: '  ' })).toBe('home.drafthouse.json')
  })
})

const kivik = {
  layout: 'chaise-left',
  measurements: { width: 280, depth: 95, height: 83, seatHeight: 45, seatDepth: 60, armWidth: 24, armHeight: 62, chaiseWidth: 90, chaiseDepth: 163 },
}

const withKivik = (): Home => {
  const home = furnished()
  const sofa = home.versions[0].items[0]
  return addItem(home, { ...sofa, id: 'kivik', name: 'KIVIK', size: { width: 280, depth: 163, height: 83 }, ...kivik })
}

describe('measured items (format 2)', () => {
  it('export then import keeps the layout and measurements', () => {
    const home = withKivik()
    expect(fromFile(toFile(home))).toEqual({ ok: true, home })
  })

  it('refuses a sofa whose layout is unknown or whose measurements break the limits', () => {
    const good = JSON.parse(toFile(withKivik()))
    const withItem = (change: object) => ({
      ...good,
      versions: [{ ...good.versions[0], items: [good.versions[0].items[0], { ...good.versions[0].items[1], ...change }] }],
    })
    const broken = [
      withItem({ layout: 'round' }),
      withItem({ layout: 7 }),
      withItem({ measurements: { ...kivik.measurements, seatHeight: 90 } }),
      withItem({ measurements: { ...kivik.measurements, chaiseWidth: 300 } }),
      withItem({ measurements: { ...kivik.measurements, armWidth: 'wide' } }),
      withItem({ measurements: [1, 2] }),
    ]
    for (const file of broken) expect(fromFile(JSON.stringify(file))).toEqual({ ok: false, error: 'not-a-home' })
  })
})

describe('migrations', () => {
  it('MIGRATIONS[1] changes nothing: a version 1 file opens as version 3 with every item unchanged but the style of its sofa', () => {
    const v3 = JSON.parse(toFile(furnished()))
    const v1 = { ...v3, formatVersion: 1 }
    expect(MIGRATIONS[1](v1)).toEqual(v1)
    const [version] = v3.versions
    const home = { ...v3, versions: [{ ...version, items: [{ ...version.items[0], style: 'modern' }] }] }
    expect(home.formatVersion).toBe(3)
    expect(fromFile(JSON.stringify(v1))).toEqual({ ok: true, home })
  })

  it('refuses a version 4 file as newer', () => {
    const v4 = { ...JSON.parse(toFile(furnished())), formatVersion: 4 }
    expect(fromFile(JSON.stringify(v4))).toEqual({ ok: false, error: 'newer-version' })
  })

  it('migrate runs MIGRATIONS[1] to turn a version 1 file into version 2', () => {
    const toVersion2: Migration = (file) => ({ ...file, finishes: [] })
    const v1 = { ...JSON.parse(toFile(furnished())), formatVersion: 1 }
    const result = migrate(v1, { 1: toVersion2 }, 2)
    expect(result).toEqual({ ok: true, file: { ...v1, formatVersion: 2, finishes: [] } })
    expect(migrate({ formatVersion: 3 }, { 1: toVersion2 }, 2)).toEqual({ ok: false, error: 'newer-version' })
  })

  it('leaves a current file as it is', () => {
    const v1 = JSON.parse(toFile(furnished()))
    expect(migrate(v1, MIGRATIONS, FORMAT_VERSION)).toEqual({ ok: true, file: v1 })
  })
})

function memoryStorage(): Storage {
  const data = new Map<string, string>()
  return {
    get length() {
      return data.size
    },
    clear: () => data.clear(),
    getItem: (k) => data.get(k) ?? null,
    key: (i) => [...data.keys()][i] ?? null,
    removeItem: (k) => void data.delete(k),
    setItem: (k, v) => void data.set(k, String(v)),
  }
}

describe('autosave', () => {
  beforeEach(() => vi.stubGlobal('localStorage', memoryStorage()))
  afterEach(() => vi.unstubAllGlobals())

  const sample = () => newHome(sampleHome())

  it('saves under drafthouse.home and loads it back', () => {
    const home = furnished()
    saveHome(home)
    expect(localStorage.getItem(HOME_KEY)).toBe(toFile(home))
    expect(loadHome(sample)).toEqual(home)
  })

  it('uses the fallback when nothing is saved', () => {
    expect(loadHome(sample).plan).toEqual(sampleHome())
  })

  it.each(['{broken', '[]', '{"formatVersion": 99}'])('falls back to the sample home when the saved home is %j', (text) => {
    localStorage.setItem(HOME_KEY, text)
    expect(loadHome(sample).plan).toEqual(sampleHome())
  })

  it('never throws when storage is blocked or missing', () => {
    const fail = () => {
      throw new Error('SecurityError')
    }
    vi.stubGlobal('localStorage', { length: 0, clear: fail, getItem: fail, key: fail, removeItem: fail, setItem: fail })
    expect(() => saveHome(furnished())).not.toThrow()
    expect(loadHome(sample).plan).toEqual(sampleHome())

    vi.stubGlobal('localStorage', undefined)
    expect(() => saveHome(furnished())).not.toThrow()
    expect(loadHome(sample).plan).toEqual(sampleHome())
  })

  // #185: a home that fails to draw must never replace the saved home, and the app must still open.
  const broken = (): Home => ({ ...furnished(), name: 'Broken' })
  const build = (home: Home): string => {
    if (home.name === 'Broken') throw new RangeError('Invalid array length')
    return `drawn ${home.name ?? 'sample'}`
  }

  it('does not save a home whose draw throws, and keeps the saved home', () => {
    const saved = furnished()
    saveHome(saved)
    const store = createStore(saved)
    drawThenSave(store, build)

    expect(() => store.set(broken())).toThrow(RangeError)
    expect(localStorage.getItem(HOME_KEY)).toBe(toFile(saved))

    const changed = { ...saved, name: 'Flat 2' }
    store.set(changed)
    expect(localStorage.getItem(HOME_KEY)).toBe(toFile(changed))
  })

  it('opens the saved home when it draws, and keeps it as the backup', () => {
    const saved = furnished()
    saveHome(saved)
    expect(openHome(sample, build)).toEqual({ home: saved, built: 'drawn Flat' })
    expect(localStorage.getItem(BACKUP_KEY)).toBe(toFile(saved))
  })

  it('falls back to the backup when the saved home fails to draw at startup', () => {
    const backup = furnished()
    localStorage.setItem(BACKUP_KEY, toFile(backup))
    localStorage.setItem(HOME_KEY, toFile(broken()))
    expect(openHome(sample, build)).toEqual({ home: backup, built: 'drawn Flat' })
    expect(localStorage.getItem(BACKUP_KEY)).toBe(toFile(backup))
  })

  it('falls back to the sample when neither the saved home nor the backup draws', () => {
    const text = toFile(broken())
    localStorage.setItem(HOME_KEY, text)
    localStorage.setItem(BACKUP_KEY, text)
    const opened = openHome(sample, build)
    expect(opened.home.plan).toEqual(sampleHome())
    expect(opened.built).toBe('drawn sample')
    expect(localStorage.getItem(HOME_KEY)).toBe(text)
  })

  it('opens the sample without writing anything when nothing is saved or storage is blocked', () => {
    expect(openHome(sample, build).home.plan).toEqual(sampleHome())
    expect(localStorage.length).toBe(0)
    vi.stubGlobal('localStorage', undefined)
    expect(openHome(sample, build).home.plan).toEqual(sampleHome())
  })
})
