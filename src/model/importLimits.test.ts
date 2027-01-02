import { describe, expect, it } from 'vitest'
import { addItem, newHome, type Home } from './home.ts'
import type { Item } from './item.ts'
import { safePhotoUrl } from './linkProduct.ts'
import { sampleHome } from './sample.ts'
import { fromFile, IMPORT_LIMITS, importFile, toFile } from './saveFile.ts'

const chair: Item = {
  id: 'chair',
  name: 'Chair',
  templateId: 'chair',
  size: { width: 50, depth: 50, height: 90 },
  colour: '#556677',
  position: { x: 150, z: 120 },
  elevation: 0,
  rotation: 0,
  mount: 'floor',
}
const home = (): Home => addItem(newHome(sampleHome()), chair)

const asFile = (value: unknown) => new Blob([JSON.stringify(value)])
const TOO_LARGE = { ok: false, error: 'too-large' }

const room = (i: number, corners = 4) => ({
  id: `room-${i}`,
  name: 'Room',
  height: 250,
  // A regular polygon: valid whatever its number of corners.
  corners: Array.from({ length: corners }, (_, c) => ({
    x: i * 2000 + 500 * Math.cos((2 * Math.PI * c) / corners),
    y: 500 * Math.sin((2 * Math.PI * c) / corners),
  })),
})
const times = <T>(n: number, make: (i: number) => T): T[] => Array.from({ length: n }, (_, i) => make(i))
const opening = (i: number) => ({ id: `w${i}`, kind: 'window', wall: { a: { x: 0, y: 0 }, b: { x: 400, y: 0 } }, offset: 0, width: 50, height: 50, sillHeight: 90 })

describe('import limits (#143)', () => {
  it('opens an ordinary home', async () => {
    const ordinary = home()
    expect(await importFile(asFile(ordinary))).toEqual({ ok: true, home: ordinary })
  })

  it('refuses a file over the size limit without reading it', async () => {
    const text = () => Promise.reject(new Error('read'))
    expect(await importFile({ size: IMPORT_LIMITS.bytes + 1, text })).toEqual(TOO_LARGE)
    await expect(importFile({ size: IMPORT_LIMITS.bytes, text })).rejects.toThrow('read')
  })

  const withVersion = (change: object) => {
    const base = home()
    return { ...base, versions: [{ ...base.versions[0], ...change }] }
  }
  const cases: [string, number, (n: number) => unknown][] = [
    ['rooms', IMPORT_LIMITS.rooms, (n) => ({ ...home(), plan: { rooms: times(n, (i) => room(i)) } })],
    ['corners in a room', IMPORT_LIMITS.cornersPerRoom, (n) => ({ ...home(), plan: { rooms: [room(0, n)] } })],
    ['doors and windows', IMPORT_LIMITS.openings, (n) => ({ ...home(), plan: { rooms: [], openings: times(n, opening) } })],
    ['versions', IMPORT_LIMITS.versions, (n) => ({ ...home(), currentVersionId: 'v0', versions: times(n, (i) => ({ id: `v${i}`, name: 'Plan', items: [] })) })],
    ['items in a version', IMPORT_LIMITS.itemsPerVersion, (n) => withVersion({ items: times(n, (i) => ({ ...chair, id: `i${i}` })) })],
    ['characters in the home name', IMPORT_LIMITS.textLength, (n) => ({ ...home(), name: 'x'.repeat(n) })],
    ['characters in an item name', IMPORT_LIMITS.textLength, (n) => withVersion({ items: [{ ...chair, name: 'x'.repeat(n) }] })],
    ['characters in a photo link', IMPORT_LIMITS.textLength, (n) => withVersion({ items: [{ ...chair, product: { photoUrl: 'x'.repeat(n) } }] })],
    ['characters in a key', IMPORT_LIMITS.textLength, (n) => withVersion({ finishes: { rooms: { ['x'.repeat(n)]: {} } } })],
    ['characters in an unknown field', IMPORT_LIMITS.textLength, (n) => ({ ...home(), extra: ['x'.repeat(n)] })],
  ]
  it.each(cases)('limits the %s to %i', async (_, max, make) => {
    expect(await importFile(asFile(make(max)))).toMatchObject({ ok: true })
    expect(await importFile(asFile(make(max + 1)))).toEqual(TOO_LARGE)
  })

  it('refuses a file nested so deep that it could not be saved again', async () => {
    const text = `{"extra": ${'['.repeat(100_000)}${']'.repeat(100_000)},${toFile(home()).slice(1)}`
    expect(await importFile(new Blob([text]))).toEqual(TOO_LARGE)
  })

  it('still says what is wrong with a file that is not a home', async () => {
    expect(await importFile(new Blob(['{']))).toEqual({ ok: false, error: 'not-json' })
    expect(await importFile(asFile({ formatVersion: 2, plan: { rooms: [7] }, versions: [7] }))).toEqual({ ok: false, error: 'not-a-home' })
  })

  it("does not apply to the browser's own saved home", () => {
    const big = { ...home(), name: 'x'.repeat(IMPORT_LIMITS.textLength + 1) }
    expect(fromFile(toFile(big))).toEqual({ ok: true, home: big })
  })
})

describe('repeated ids (#385)', () => {
  const NOT_A_HOME = { ok: false, error: 'not-a-home' }
  const withPlan = (ids: { rooms?: string[]; openings?: string[] }) => ({
    ...home(),
    plan: { rooms: (ids.rooms ?? []).map((id, i) => ({ ...room(i), id })), openings: (ids.openings ?? []).map((id, i) => ({ ...opening(i), id })) },
  })
  const withVersions = (...versions: string[][]) => ({
    ...home(),
    currentVersionId: 'v0',
    versions: versions.map((ids, i) => ({ id: `v${i}`, name: 'Plan', items: ids.map((id) => ({ ...chair, id })) })),
  })
  const repeated: [string, unknown][] = [
    ['rooms', withPlan({ rooms: ['a', 'b', 'a'] })],
    ['doors or windows', withPlan({ openings: ['a', 'b', 'a'] })],
    ['items in the current version', withVersions(['a', 'b', 'a'])],
    ['items in another version', withVersions(['a'], ['b', 'b'])],
  ]

  it.each(repeated)('refuses a file where two %s share an id', async (_, file) => {
    expect(await importFile(asFile(file))).toEqual(NOT_A_HOME)
  })

  it.each(repeated)("still opens the browser's own saved home where two %s share an id", (_, file) => {
    expect(fromFile(JSON.stringify(file))).toEqual({ ok: true, home: file })
  })

  it('opens a file where a room, a window and items in two versions share an id', async () => {
    const file = { ...withVersions(['a', 'b'], ['a', 'b']), plan: withPlan({ rooms: ['a', 'b'], openings: ['a', 'b'] }).plan }
    expect(await importFile(asFile(file))).toEqual({ ok: true, home: file })
  })
})

describe('safePhotoUrl', () => {
  it.each(['https://shop.example/a.jpg', 'https://www.ikea.com/a.jpg', 'https://shop.example:8443/a.jpg', 'https://10.shop.example/a.jpg', 'https://mylocal.example/a.jpg'])('loads %s', (url) => {
    expect(safePhotoUrl(url)).toBe(url)
  })

  it.each([
    undefined,
    '',
    'not a url',
    'http://shop.example/a.jpg',
    'data:image/png;base64,AAAA',
    'javascript:alert(1)',
    'https://localhost/a.jpg',
    'https://LOCALHOST./a.jpg',
    'https://app.localhost/a.jpg',
    'https://router/a.jpg',
    'https://printer.local/a.jpg',
    'https://nas.lan/a.jpg',
    'https://box.home.arpa/a.jpg',
    'https://metadata.google.internal/a.jpg',
    'https://192.168.1.1/a.jpg',
    'https://127.0.0.1/a.jpg',
    'https://2130706433/a.jpg',
    'https://0x7f.1/a.jpg',
    'https://192.168.1.1./a.jpg',
    'https://user@10.0.0.1/a.jpg',
    'https://[::1]/a.jpg',
    'https://[::ffff:192.168.1.1]/a.jpg',
  ])('refuses %s', (url) => {
    expect(safePhotoUrl(url)).toBeUndefined()
  })
})
