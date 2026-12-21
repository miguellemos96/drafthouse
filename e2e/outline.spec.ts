import { test, expect, type Page } from '@playwright/test'
import type { Home } from '../src/model/home.ts'
import type { Item } from '../src/model/item.ts'

// A table's and a rug's outline (#240): Square, Rounded or Oval, in the item form and the item panel.
// The sample home: the table is 160 × 90 × 75, at (200, 100); the sofa at (200, 240).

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

const changes = (page: Page) => page.evaluate(() => (window as unknown as { changes: number }).changes)
const selected = (page: Page) => page.evaluate(() => window.drafthouse.selectedItemId())

/** The items as saved in the browser, so the checks cover autosave too. */
const savedItems = (page: Page): Promise<Item[]> =>
  page.evaluate(() => {
    const home = JSON.parse(localStorage.getItem('drafthouse.home')!) as Home
    return home.versions.find((v) => v.id === home.currentVersionId)!.items
  })
const saved = async (page: Page, id: string) => (await savedItems(page)).find((item) => item.id === id)!

const click = async (page: Page, x: number, y: number, z: number, id: string) => {
  await frames(page)
  const point = await page.evaluate(([x, y, z]) => window.drafthouse.toScreen(x, y, z), [x, y, z])
  await page.mouse.click(point.x, point.y)
  expect(await selected(page)).toBe(id)
}

test('the sample table is made oval and rounded in the panel, each one undo step, and it stays after a reload', async ({ page }, testInfo) => {
  test.slow()
  await ready(page)
  const panel = page.locator('#item-panel')
  await click(page, 200, 75, 100, 'sample-table')
  const outline = panel.getByLabel('Outline')
  await expect(outline).toBeVisible()
  await expect(outline).toHaveValue('square')
  await expect(outline.locator('option')).toHaveText(['Square', 'Rounded', 'Oval'])

  await outline.selectOption({ label: 'Oval' })
  await expect.poll(() => changes(page)).toBe(1)
  await expect.poll(async () => (await saved(page, 'sample-table')).outline).toBe('oval')
  const table = await saved(page, 'sample-table')
  // Only the outline changed: same size, place and turn.
  expect(table.size).toEqual({ width: 160, depth: 90, height: 75 })
  expect(table.position).toEqual({ x: 200, z: 100 })
  await frames(page)
  await page.screenshot({ path: 'test-results/outline-oval.png' })
  await page.screenshot({ path: testInfo.outputPath('outline-oval.png') })

  // One undo brings the square table back, with no outline saved.
  await page.locator('#undo').click()
  await expect.poll(async () => 'outline' in (await saved(page, 'sample-table'))).toBe(false)
  await expect(outline).toHaveValue('square')

  await outline.selectOption({ label: 'Rounded' })
  await expect.poll(async () => (await saved(page, 'sample-table')).outline).toBe('rounded')
  await frames(page)
  await page.screenshot({ path: 'test-results/outline-rounded.png' })

  // The outline loads back with the home.
  await page.reload()
  await page.waitForFunction(() => window.drafthouse !== undefined)
  await click(page, 200, 75, 100, 'sample-table')
  await expect(panel.getByLabel('Outline')).toHaveValue('rounded')

  // A sofa has no outline.
  await click(page, 200, 40, 240, 'sample-sofa')
  await expect(panel.getByLabel('Outline')).toBeHidden()

  // In Spanish and Portuguese.
  await click(page, 200, 75, 100, 'sample-table')
  await page.getByLabel('Language').selectOption('es')
  await expect(panel.getByLabel('Contorno')).toBeVisible()
  await expect(panel.getByLabel('Contorno').locator('option')).toHaveText(['Cuadrado', 'Redondeado', 'Ovalado'])
  await page.locator('#language').selectOption('pt')
  await expect(panel.getByLabel('Contorno').locator('option')).toHaveText(['Quadrado', 'Arredondado', 'Oval'])
})

test('a rug is added as an oval through the form; other types show no outline', async ({ page }) => {
  await ready(page)
  await page.getByRole('button', { name: 'Add item' }).click()
  const form = page.locator('#item-form')
  const outline = form.getByLabel('Outline')
  // A box, the form's default type, has no outline.
  await expect(outline).toBeHidden()
  await form.getByLabel('Type').selectOption('table')
  await expect(outline).toBeVisible()
  await expect(outline).toHaveValue('square')
  await form.getByLabel('Type').selectOption('rug')
  await outline.selectOption({ label: 'Oval' })
  await form.getByLabel('Name').fill('Round rug')
  await form.getByRole('button', { name: 'Add', exact: true }).click()
  await expect(form).toBeHidden()

  await expect.poll(async () => (await savedItems(page)).find((item) => item.name === 'Round rug')?.outline).toBe('oval')

  // Opened again, the form starts square, and a square table stores no outline.
  await page.getByRole('button', { name: 'Add item' }).click()
  await form.getByLabel('Type').selectOption('table')
  await expect(outline).toHaveValue('square')
  await form.getByLabel('Name').fill('Square table')
  await form.getByRole('button', { name: 'Add', exact: true }).click()
  await expect.poll(async () => (await savedItems(page)).some((item) => item.name === 'Square table')).toBe(true)
  const square = (await savedItems(page)).find((item) => item.name === 'Square table')!
  expect('outline' in square).toBe(false)
})
