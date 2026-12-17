import { test, expect, type Page } from '@playwright/test'
import type { Item } from '../src/model/item.ts'

// The KIVIK sofa with a chaise longue on the left, at (200, 120) in the living room (0…400 × 0…300), rotation 0:
// its main seat covers x 60…340, z 38.5…133.5 and its chaise x 60…150, z 38.5…201.5.
// An 80 × 80 armchair at (290, 180) stands in the empty corner of the L: x 250…330, z 140…220.

const KIVIK: Item = {
  id: 'kivik',
  name: 'KIVIK',
  templateId: 'sofa',
  size: { width: 280, depth: 163, height: 83 },
  colour: '#5b7083',
  position: { x: 200, z: 120 },
  elevation: 0,
  rotation: 0,
  mount: 'floor',
  layout: 'chaise-left',
  measurements: { width: 280, depth: 95, height: 83, seatHeight: 45, seatDepth: 60, armWidth: 24, armHeight: 62, chaiseWidth: 90, chaiseDepth: 163 },
}

const ARMCHAIR: Item = {
  id: 'armchair',
  name: 'Armchair',
  templateId: 'armchair',
  size: { width: 80, depth: 80, height: 80 },
  colour: '#c08040',
  position: { x: 290, z: 180 },
  elevation: 0,
  rotation: 0,
  mount: 'floor',
}

const frames = (page: Page) =>
  page.evaluate(() => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))))

const screen = (page: Page, x: number, y: number, z: number) => page.evaluate(([x, y, z]) => window.drafthouse.toScreen(x, y, z), [x, y, z])
const clashing = (page: Page) => page.evaluate(() => window.drafthouse.clashing())

/** Puts the items in the current version in place of the sample's. */
const place = (page: Page, items: Item[]) =>
  page.evaluate((items) => {
    const { store } = window.drafthouse
    const home = store.get()
    store.set({ ...home, versions: home.versions.map((v) => (v.id === home.currentVersionId ? { ...v, items } : v)) })
  }, items)

test('an armchair in the empty corner of the KIVIK’s L does not clash, and the selected sofa is outlined as an L', async ({ page }, testInfo) => {
  await page.goto('/')
  await page.waitForFunction(() => window.drafthouse !== undefined)
  await place(page, [KIVIK, ARMCHAIR])
  await frames(page)
  expect(await clashing(page)).toEqual({ items: [], doors: [] })

  // On the chaise instead, both are flagged.
  await place(page, [KIVIK, { ...ARMCHAIR, position: { x: 100, z: 170 } }])
  expect((await clashing(page)).items.sort()).toEqual(['armchair', 'kivik'])
  await place(page, [KIVIK, ARMCHAIR])
  expect(await clashing(page)).toEqual({ items: [], doors: [] })

  // Select the sofa by clicking its main seat in the top view.
  await page.getByRole('button', { name: 'Top view' }).click()
  await frames(page)
  const seat = await screen(page, 250, 45, 100)
  await page.mouse.click(seat.x, seat.y)
  expect(await page.evaluate(() => window.drafthouse.selectedItemId())).toBe('kivik')
  await expect(page.locator('#item-clashes')).toBeHidden()
  await frames(page)

  const shot = await page.screenshot({ path: 'test-results/l-shaped-sofa.png' })
  await testInfo.attach('the selected KIVIK sofa with its L-shaped outline, and an armchair in the empty corner', { body: shot, contentType: 'image/png' })
})
