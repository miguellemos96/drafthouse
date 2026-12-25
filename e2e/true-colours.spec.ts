// Items show close to the colour the user picked (#302): the drawn colours of flat box tops, read from a screenshot.
import { test, expect, type Page } from '@playwright/test'
import type { Item } from '../src/model/item.ts'

type Rgb = [number, number, number]

const CHOSEN = ['#ffffff', '#f2efe9', '#d9c6a5', '#808080', '#a0522d', '#5b7083', '#8a9a7b', '#c0392b', '#222222']

// A 800 × 800 room with no window. The boxes stand in the middle, out of the shadows of the walls and of each other.
const ROOM = 800
const BOX = 60
const boxes: Item[] = CHOSEN.map((colour, i) => ({
  id: `box-${i}`,
  name: colour,
  templateId: 'box',
  colour,
  size: { width: BOX, depth: BOX, height: 40 },
  position: { x: 250 + 150 * (i % 3), z: 200 + 150 * Math.floor(i / 3) },
  rotation: 0,
  mount: 'floor',
  elevation: 0,
}))

/** CIE L*a*b* (D65) of an sRGB colour. */
const lab = (rgb: Rgb): Rgb => {
  const [r, g, b] = rgb.map((c) => (c / 255 <= 0.04045 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4))
  const f = (t: number) => (t > (6 / 29) ** 3 ? Math.cbrt(t) : t / (3 * (6 / 29) ** 2) + 4 / 29)
  const x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.9505)
  const y = f(0.2126 * r + 0.7152 * g + 0.0722 * b)
  const z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.089)
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)]
}

/** The CIE76 colour difference. */
const deltaE = (p: Rgb, q: Rgb) => {
  const [a, b] = [lab(p), lab(q)]
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
}

const rgbOf = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb

/** The mean colour drawn in the 8 × 8 pixels around each point of the home. */
const drawnAt = async (page: Page, points: [number, number, number][]): Promise<Rgb[]> => {
  const at = await page.evaluate((points) => points.map(([x, y, z]) => window.drafthouse.toScreen(x, y, z)), points)
  const shot = await page.screenshot()
  return page.evaluate(
    async ({ base64, at }) => {
      const img = new Image()
      img.src = `data:image/png;base64,${base64}`
      await img.decode()
      const c = document.createElement('canvas')
      c.width = img.width
      c.height = img.height
      const g = c.getContext('2d')!
      g.drawImage(img, 0, 0)
      return at.map(({ x, y }) => {
        const { data } = g.getImageData(Math.round(x) - 4, Math.round(y) - 4, 8, 8)
        const sum: [number, number, number] = [0, 0, 0]
        for (let i = 0; i < data.length; i += 4) for (let k = 0; k < 3; k++) sum[k] += data[i + k] / 64
        return sum
      })
    },
    { base64: shot.toString('base64'), at },
  )
}

const frames = (page: Page) =>
  page.evaluate(() => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))))

test.beforeEach(async ({ page }) => {
  // A capable computer, whatever runs the test: the view opens at high quality.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 16 })
    Object.defineProperty(navigator, 'deviceMemory', { get: () => 8 })
  })
  await page.goto('/')
  await page.waitForFunction(() => window.drafthouse !== undefined)
  await page.evaluate(
    ({ items, side }) => {
      const { store, rig } = window.drafthouse
      const home = store.get()
      const corners = [{ x: 0, y: 0 }, { x: side, y: 0 }, { x: side, y: side }, { x: 0, y: side }]
      store.set({
        ...home,
        plan: { rooms: [{ id: 'room', name: 'Room', height: 250, corners }] },
        versions: home.versions.map((v) => (v.id === home.currentVersionId ? { ...v, items } : v)),
      })
      // Above the middle of the room, looking in through its open top: no wall fades, and none is in the way.
      rig.controls.target.set(400, 0, 350)
      rig.camera.position.set(400, 700, 600)
      rig.controls.update()
    },
    { items: boxes, side: ROOM },
  )
  await frames(page)
})

test('box tops are drawn close to their chosen colours', async ({ page }) => {
  const drawn = await drawnAt(page, boxes.map(({ position, size }) => [position.x, size.height, position.z]))
  const off = drawn.map((rgb, i) => deltaE(rgb, rgbOf(CHOSEN[i])))
  const mean = off.reduce((sum, d) => sum + d, 0) / off.length
  const table = CHOSEN.map((hex, i) => `${hex} → ${drawn[i].map((c) => Math.round(c)).join(',')} ΔE ${off[i].toFixed(1)}`).join('\n')
  expect(await page.evaluate(() => window.drafthouse.quality())).toBe('high')
  expect(mean, table).toBeLessThanOrEqual(5)
})

test('the rotate handle of a selected item keeps its own colour', async ({ page }) => {
  const box = boxes[4]
  const at = await page.evaluate(([x, y, z]) => window.drafthouse.toScreen(x, y, z), [box.position.x, box.size.height, box.position.z])
  await page.mouse.click(at.x, at.y)
  expect(await page.evaluate(() => window.drafthouse.selectedItemId())).toBe(box.id)
  await frames(page)
  // The handle is a ball 35 cm in front of the item (src/scene/selection.ts).
  const [handle] = await drawnAt(page, [[box.position.x, 1, box.position.z + BOX / 2 + 35]])
  expect(handle.map(Math.round)).toEqual(rgbOf('#2f80ed'))
})

test('a furnished room, for a look at a white, a black and a sage item', async ({ page }) => {
  const item = (id: string, colour: string, [width, depth, height]: Rgb, x: number, z: number, rotation = 0): Item => ({
    id, name: id, templateId: id, colour, size: { width, depth, height }, position: { x, z }, rotation, mount: 'floor', elevation: 0,
  })
  const items = [
    item('rug', '#f2efe9', [240, 170, 1], 230, 200),
    item('sofa', '#8a9a7b', [210, 95, 83], 230, 55),
    item('tv-unit', '#222222', [180, 40, 50], 230, 370, 180),
    item('table', '#a0522d', [110, 60, 42], 230, 195),
    item('wardrobe', '#ffffff', [100, 60, 200], 38, 250, 90),
    item('box', '#808080', [45, 45, 45], 400, 80),
  ]
  await page.evaluate((items) => {
    const { store, rig } = window.drafthouse
    const home = store.get()
    const corners = [{ x: 0, y: 0 }, { x: 460, y: 0 }, { x: 460, y: 400 }, { x: 0, y: 400 }]
    store.set({
      ...home,
      plan: { rooms: [{ id: 'room', name: 'Room', height: 250, corners }] },
      versions: home.versions.map((v) => (v.id === home.currentVersionId ? { ...v, items } : v)),
    })
    rig.controls.target.set(230, 40, 190)
    rig.camera.position.set(520, 430, 700)
    rig.controls.update()
  }, items)
  await frames(page)
  expect(await page.evaluate(() => window.drafthouse.shownItemIds())).toHaveLength(items.length)
  // A clashing item is tinted red, which would hide its colour.
  expect(await page.evaluate(() => window.drafthouse.clashing().items)).toEqual([])
  await page.screenshot({ path: 'test-results/true-colours.png' })
})
