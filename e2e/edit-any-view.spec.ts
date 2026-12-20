import { test, expect, type Page } from '@playwright/test'
import type { Home } from '../src/model/home.ts'
import type { Opening } from '../src/model/openings.ts'

// The sample home: the living room is 0–400 × 0–300 and the bedroom 400–700 × 0–300, both 250 cm high.
// The 3D view opens looking from the +x, +z side, so the walls at z = 0 and x = 0 face it, solid, seen from inside.

const frames = (page: Page) =>
  page.evaluate(() => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))))

const ready = async (page: Page) => {
  await page.goto('/')
  await page.waitForFunction(() => window.drafthouse !== undefined)
  await page.evaluate(() => {
    const w = window as unknown as { changes: number }
    w.changes = 0
    window.drafthouse.store.subscribe(() => w.changes++)
  })
  await frames(page)
}

const screen = (page: Page, x: number, y: number, z: number) => page.evaluate(([x, y, z]) => window.drafthouse.toScreen(x, y, z), [x, y, z])
const changes = (page: Page) => page.evaluate(() => (window as unknown as { changes: number }).changes)
const savedOpenings = (page: Page): Promise<Opening[]> =>
  page.evaluate(() => (JSON.parse(localStorage.getItem('drafthouse.home')!) as Home).plan.openings ?? [])
/** Where the window starts along the wall at z = 0, from x = 0, whichever way round it names its wall. */
const startFromLeft = (o: Opening) => (o.wall.a.x === 0 ? o.offset : 400 - o.offset - o.width)

test('in the 3D view a window is selected and dragged along its wall with distance lines, and a wall is selected', async ({ page }, testInfo) => {
  test.slow() // many steps, each drawn in software WebGL
  await ready(page)

  // A window on the living room's back wall (z = 0), placed in the top view: 120 wide, centred at x = 200.
  await page.getByRole('button', { name: 'Top view' }).click()
  await page.getByRole('button', { name: 'Add window' }).click()
  await frames(page)
  const top = await screen(page, 200, 250, 0)
  await page.mouse.click(top.x, top.y)
  await expect.poll(() => savedOpenings(page)).toHaveLength(1)
  const [placed] = await savedOpenings(page)
  expect(startFromLeft(placed)).toBe(140)

  // The 3D view keeps the selection; a click on the floor clears it.
  await page.getByRole('button', { name: '3D view' }).click()
  await frames(page)
  expect(await page.evaluate(() => window.drafthouse.selectedOpeningId())).toBe(placed.id)
  const floor = await screen(page, 200, 0, 150)
  await page.mouse.click(floor.x, floor.y)
  await expect.poll(() => page.evaluate(() => window.drafthouse.selectedOpeningId())).toBeNull()

  // A click on the window's pane, on the room side of the wall, selects it and opens its panel.
  await frames(page)
  const pane = await screen(page, 200, 150, 5)
  await page.mouse.click(pane.x, pane.y)
  await expect.poll(() => page.evaluate(() => window.drafthouse.selectedOpeningId())).toBe(placed.id)
  await expect(page.locator('#opening-panel')).toBeVisible()
  await expect(page.locator('#opening-panel h2')).toHaveText('Window')

  // Drag it 100 cm towards x = 0: it slides along its wall, with a distance line to each end, saved once.
  await frames(page)
  const to = await screen(page, 100, 150, 5)
  await page.mouse.move(pane.x, pane.y)
  await page.mouse.down()
  await page.mouse.move((pane.x + to.x) / 2, (pane.y + to.y) / 2, { steps: 4 })
  await page.mouse.move(to.x, to.y, { steps: 4 })
  const lines = page.locator('.measure-label[data-kind="opening"]')
  await expect(lines).toHaveCount(2)
  await expect.poll(async () => (await lines.allTextContents()).sort()).toEqual(['2.4 m', '40 cm'])
  await testInfo.attach('dragging a window in 3D', { body: await page.screenshot({ path: 'test-results/edit-any-view-drag.png' }), contentType: 'image/png' })
  expect(await changes(page)).toBe(1) // nothing saved mid-drag
  await page.mouse.up()
  await expect.poll(async () => startFromLeft((await savedOpenings(page))[0])).toBe(40)
  expect(await changes(page)).toBe(2)
  await expect(lines).toHaveCount(0)
  expect(await page.evaluate(() => window.drafthouse.selectedOpeningId())).toBe(placed.id)

  // A click on the wall at x = 0 selects that wall and the living room, on whose side it was clicked.
  await frames(page)
  const wall = await screen(page, 5, 150, 150)
  await page.mouse.click(wall.x, wall.y)
  await expect.poll(() => page.evaluate(() => window.drafthouse.selectedWall())).toMatchObject({ a: { x: 0 }, b: { x: 0 } })
  const living = await page.evaluate(() => window.drafthouse.store.get().plan.rooms.find((r) => r.corners.every((p) => p.x <= 400))!.id)
  expect(await page.evaluate(() => window.drafthouse.selectedRoomId())).toBe(living)
  expect(await page.evaluate(() => window.drafthouse.selectedOpeningId())).toBeNull()
  await expect(page.locator('#room-panel')).toBeVisible()
  await frames(page)
  await testInfo.attach('a wall selected in 3D', { body: await page.screenshot({ path: 'test-results/edit-any-view-wall.png' }), contentType: 'image/png' })

  // A drag that starts on a wall still turns the camera.
  const before = await page.evaluate(() => window.drafthouse.rig.camera.position.x)
  await page.mouse.move(wall.x, wall.y)
  await page.mouse.down()
  await page.mouse.move(wall.x + 120, wall.y, { steps: 6 })
  await page.mouse.up()
  await expect.poll(() => page.evaluate(() => window.drafthouse.rig.camera.position.x)).not.toBeCloseTo(before, 0)
  expect(await changes(page)).toBe(2)
})
