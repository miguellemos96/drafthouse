import { test, expect, type Page } from '@playwright/test'
import type { Home } from '../src/model/home.ts'
import type { Item } from '../src/model/item.ts'

// The sample home: the table, 160 × 90 × 75, stands at (200, 100) in the living room.
// A 20 × 20 × 50 lamp starts on the floor at (50, 100), left of the table.

const LAMP: Item = {
  id: 'lamp',
  name: 'Lamp',
  templateId: 'lamp',
  size: { width: 20, depth: 20, height: 50 },
  colour: '#e0c068',
  position: { x: 50, z: 100 },
  elevation: 0,
  rotation: 0,
  mount: 'floor',
}

const ready = async (page: Page) => {
  await page.goto('/')
  await page.waitForFunction(() => window.drafthouse !== undefined)
  await page.evaluate((lamp) => {
    const { store } = window.drafthouse
    const home = store.get()
    store.set({ ...home, versions: home.versions.map((v) => (v.id === home.currentVersionId ? { ...v, items: [...v.items, lamp] } : v)) })
    // Counts changes from here on, so the test can check that each drag is one change.
    const w = window as unknown as { changes: number }
    w.changes = 0
    store.subscribe(() => w.changes++)
  }, LAMP)
  await frames(page)
}

const frames = (page: Page) =>
  page.evaluate(() => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))))

const screen = (page: Page, x: number, y: number, z: number) => page.evaluate(([x, y, z]) => window.drafthouse.toScreen(x, y, z), [x, y, z])
const changes = (page: Page) => page.evaluate(() => (window as unknown as { changes: number }).changes)

/** An item as saved in the browser, so the checks cover autosave too. */
const saved = (page: Page, id: string): Promise<Item | undefined> =>
  page.evaluate((id) => {
    const home = JSON.parse(localStorage.getItem('drafthouse.home')!) as Home
    return home.versions.find((v) => v.id === home.currentVersionId)!.items.find((i) => i.id === id)
  }, id)

/** In the top view, grabs an item at a height and drags it so it moves by the difference between two floor points. */
const drag = async (page: Page, height: number, from: { x: number; z: number }, to: { x: number; z: number }) => {
  await frames(page)
  const start = await screen(page, from.x, height, from.z)
  const floorFrom = await screen(page, from.x, 0, from.z)
  const floorTo = await screen(page, to.x, 0, to.z)
  const end = { x: start.x + floorTo.x - floorFrom.x, y: start.y + floorTo.y - floorFrom.y }
  await page.mouse.move(start.x, start.y)
  await page.mouse.down()
  await page.mouse.move(end.x, end.y, { steps: 10 })
  await page.mouse.up()
}

test('a lamp dropped on the table stands on it and moves with it; deleting the table puts it on the floor', async ({ page }) => {
  test.slow()
  await ready(page)
  await page.getByRole('button', { name: 'Top view' }).click()

  // Dropped at the table's centre: on the table, 75 cm up.
  await drag(page, 50, { x: 50, z: 100 }, { x: 200, z: 100 })
  let lamp = (await saved(page, 'lamp'))!
  expect(lamp.mount).toBe('on-item')
  expect(lamp.elevation).toBe(75)
  expect(lamp.position.x).toBeCloseTo(200, -1)
  expect(lamp.position.z).toBeCloseTo(100, -1)
  expect(await changes(page)).toBe(1)

  // The table, grabbed away from the lamp, moves 100 cm to the right: the lamp moves with it, in the same change.
  const table = (await saved(page, 'sample-table'))!
  await drag(page, 75, { x: 140, z: 70 }, { x: 240, z: 70 })
  const movedTable = (await saved(page, 'sample-table'))!
  const movedLamp = (await saved(page, 'lamp'))!
  const dx = movedTable.position.x - table.position.x
  expect(dx).toBeCloseTo(100, -1)
  expect(movedLamp.position.x - lamp.position.x).toBeCloseTo(dx, 6)
  expect(movedLamp.position.z - lamp.position.z).toBeCloseTo(movedTable.position.z - table.position.z, 6)
  expect(movedLamp.elevation).toBe(75)
  expect(movedLamp.mount).toBe('on-item')
  expect(await changes(page)).toBe(2)
  // Standing on the table isn't a clash.
  await expect(page.locator('#item-clashes')).toBeHidden()
  await page.getByRole('button', { name: '3D view' }).click()
  await frames(page)
  await page.screenshot({ path: 'test-results/stacking-lamp-on-table.png' })

  // Deleting the table puts the lamp on the floor where it was.
  lamp = movedLamp
  await page.getByRole('button', { name: 'Top view' }).click()
  expect(await page.evaluate(() => window.drafthouse.selectedItemId())).toBe('sample-table')
  await page.keyboard.press('Delete')
  await frames(page)
  expect(await saved(page, 'sample-table')).toBeUndefined()
  expect(await saved(page, 'lamp')).toMatchObject({ mount: 'floor', elevation: 0, position: lamp.position })
  expect(await changes(page)).toBe(3)
})

test('dragging the lamp past the table’s edge puts it on the floor', async ({ page }) => {
  test.slow()
  await ready(page)
  await page.getByRole('button', { name: 'Top view' }).click()
  await drag(page, 50, { x: 50, z: 100 }, { x: 200, z: 100 })
  const lamp = (await saved(page, 'lamp'))!
  expect(lamp.mount).toBe('on-item')

  // From the table top (125 cm up) to the floor beyond the table's front edge at z = 145, short of the sofa.
  await drag(page, 125, lamp.position, { x: lamp.position.x, z: 170 })
  const dropped = (await saved(page, 'lamp'))!
  expect(dropped.mount).toBe('floor')
  expect(dropped.elevation).toBe(0)
  expect(dropped.position.z).toBeGreaterThan(145)
  expect(await changes(page)).toBe(2)
})
