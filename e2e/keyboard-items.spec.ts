import { test, expect, type Page } from '@playwright/test'
import type { Home } from '../src/model/home.ts'
import type { Item } from '../src/model/item.ts'

// The sample home, in order: the sofa at (200, 240), 95 cm deep; the table at (200, 100), 90 cm deep; the bed.
// The table's front edge is 47.5 cm from the sofa's back.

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

const frames = (page: Page) =>
  page.evaluate(() => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))))
const screen = (page: Page, x: number, y: number, z: number) => page.evaluate(([x, y, z]) => window.drafthouse.toScreen(x, y, z), [x, y, z])
const changes = (page: Page) => page.evaluate(() => (window as unknown as { changes: number }).changes)
const selected = (page: Page) => page.evaluate(() => window.drafthouse.selectedItemId())
const viewFocused = (page: Page) => page.evaluate(() => document.activeElement?.id === 'view')
const saved = (page: Page, id: string) =>
  page.evaluate((id) => {
    const home = JSON.parse(localStorage.getItem('drafthouse.home')!) as Home
    return home.versions.find((v) => v.id === home.currentVersionId)!.items.find((item: Item) => item.id === id)!
  }, id)

const clickTable = async (page: Page) => {
  const table = await screen(page, 200, 75, 100)
  await page.mouse.click(table.x, table.y)
  expect(await selected(page)).toBe('sample-table')
}

test('Tab and Shift+Tab move the selection between items, then let the focus leave the view', async ({ page }) => {
  await ready(page)
  await expect(page.locator('#view')).toHaveAttribute('aria-label', 'View')
  await clickTable(page)
  expect(await viewFocused(page)).toBe(true)

  await page.keyboard.press('Tab')
  expect(await selected(page)).toBe('sample-bed')
  await page.keyboard.press('Shift+Tab')
  expect(await selected(page)).toBe('sample-table')
  await page.keyboard.press('Shift+Tab')
  expect(await selected(page)).toBe('sample-sofa')
  await expect(page.locator('#item-panel')).toBeVisible()

  // Before the first item, Shift+Tab leaves the view like any other control.
  await page.keyboard.press('Shift+Tab')
  expect(await viewFocused(page)).toBe(false)
  expect(await selected(page)).toBe('sample-sofa')
  expect(await changes(page)).toBe(0)
})

test('the arrow keys nudge the selected item 10 cm, 1 cm with Shift, each one undo step, and show clashes', async ({ page }) => {
  await ready(page)
  await page.getByRole('button', { name: 'Top view' }).click()
  await frames(page)
  await clickTable(page)

  // In the top view, down on the screen is +Z: towards the sofa.
  for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Shift+ArrowRight')
  expect((await saved(page, 'sample-table')).position).toEqual({ x: 201, z: 150 })
  expect(await changes(page)).toBe(6)

  // The table now overlaps the sofa by 2.5 cm: both show the clash colour, as after a drag.
  const clashing = await page.evaluate(() => window.drafthouse.clashing().items)
  expect(clashing).toEqual(expect.arrayContaining(['sample-table', 'sample-sofa']))
  await frames(page)
  await page.screenshot({ path: 'test-results/keyboard-nudge.png' })

  // One undo takes back one nudge.
  await page.keyboard.press('Control+z')
  expect((await saved(page, 'sample-table')).position).toEqual({ x: 200, z: 150 })
  await page.keyboard.press('ArrowUp')
  expect((await saved(page, 'sample-table')).position).toEqual({ x: 200, z: 140 })
  expect(await page.evaluate(() => window.drafthouse.clashing().items)).toEqual([])
})

test('R turns the selected item by 15° as one undo step, and starts drawing a room when nothing is selected', async ({ page }) => {
  await ready(page)
  await clickTable(page)

  await page.keyboard.press('r')
  await page.keyboard.press('r')
  expect((await saved(page, 'sample-table')).rotation).toBe(30)
  expect(await changes(page)).toBe(2)
  await expect(page.getByRole('button', { name: 'Draw room' })).toHaveAttribute('aria-pressed', 'false')

  await page.keyboard.press('Control+z')
  expect((await saved(page, 'sample-table')).rotation).toBe(15)

  await page.keyboard.press('Escape')
  await page.keyboard.press('r')
  await expect(page.getByRole('button', { name: 'Draw room' })).toHaveAttribute('aria-pressed', 'true')
})

test('the arrow keys leave a selected item alone while a panel control has the focus', async ({ page }) => {
  await ready(page)
  await clickTable(page)
  await page.getByRole('button', { name: 'Top view' }).focus()
  await page.keyboard.press('ArrowDown')
  expect(await changes(page)).toBe(0)
  const table = await page.evaluate(() => {
    const home = window.drafthouse.store.get()
    return home.versions.find((v) => v.id === home.currentVersionId)!.items.find((item) => item.id === 'sample-table')!
  })
  expect(table.position).toEqual({ x: 200, z: 100 })
})
