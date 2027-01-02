import { test, expect, type Locator, type Page } from '@playwright/test'
import type { Home } from '../src/model/home.ts'
import type { Item } from '../src/model/item.ts'

// The catalog drawer (#105). The sample home: the living room from (0, 0) to (400, 300), 250 high, with a table,
// 160 × 90 × 75, at (200, 100) and a sofa at (200, 240).

const frames = (page: Page) =>
  page.evaluate(() => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))))
const ready = async (page: Page) => {
  await page.goto('/')
  await page.waitForFunction(() => window.drafthouse?.rig !== undefined)
  await frames(page)
}
const drawer = (page: Page) => page.locator('#catalog')
const setHeight = (page: Page, name: 'Hidden' | 'Strip' | 'Open') => drawer(page).getByRole('button', { name, exact: true }).click()
const card = (page: Page, template: string, style?: string) =>
  drawer(page).locator(`button[data-template="${template}"]${style ? `[data-style="${style}"]` : ''}`)
const screen = (page: Page, x: number, y: number, z: number) => page.evaluate(([x, y, z]) => window.drafthouse.toScreen(x, y, z), [x, y, z])
const savedItems = (page: Page): Promise<Item[]> =>
  page.evaluate(() => {
    const home = JSON.parse(localStorage.getItem('drafthouse.home') ?? 'null') as Home | null
    return home ? home.versions.find((v) => v.id === home.currentVersionId)!.items : window.drafthouse.store.get().versions[0]!.items
  })

/** Drags a card to a point in the home, without letting go. */
const dragTo = async (page: Page, from: Locator, x: number, y: number, z: number) => {
  await from.scrollIntoViewIfNeeded()
  const box = (await from.boundingBox())!
  const to = await screen(page, x, y, z)
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(to.x, to.y, { steps: 8 })
}
const expectAt = (item: Item, x: number, z: number) => {
  expect(Math.abs(item.position.x - x)).toBeLessThan(1)
  expect(Math.abs(item.position.z - z)).toBeLessThan(1)
}

test('the drawer is hidden, a strip or open, and remembers which', async ({ page }) => {
  await ready(page)
  const cards = drawer(page).locator('li')
  await expect(drawer(page)).toBeVisible()
  await expect(cards).toHaveCount(0)
  const tall = async () => (await drawer(page).boundingBox())!.height
  const hidden = await tall()

  await setHeight(page, 'Strip')
  await expect(card(page, 'sofa', 'modern')).toBeVisible()
  const strip = await tall()
  expect(strip).toBeGreaterThan(hidden)
  // One row, wider than the window.
  const tops = await cards.evaluateAll((all) => all.map((el) => el.getBoundingClientRect().top))
  expect(new Set(tops).size).toBe(1)
  expect(await drawer(page).locator('.cards').evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true)

  await setHeight(page, 'Open')
  expect(await tall()).toBeGreaterThan(strip)
  await page.reload()
  await page.waitForFunction(() => window.drafthouse?.rig !== undefined)
  await expect(drawer(page).getByRole('button', { name: 'Open', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(card(page, 'sofa', 'modern')).toBeVisible()
  await setHeight(page, 'Hidden')
  await expect(card(page, 'sofa', 'modern')).toBeHidden()
  expect(await tall()).toBe(hidden)
})

test('the chips filter the cards, and each card shows a picture, name, size and price', async ({ page }) => {
  await ready(page)
  await setHeight(page, 'Strip')
  const shown = drawer(page).locator('li:visible button')
  const all = await shown.count()
  const chip = (name: string) => drawer(page).getByRole('button', { name, exact: true })
  await expect(chip('All')).toHaveAttribute('aria-pressed', 'true')

  await chip('Sofas').click()
  await expect(shown.locator('.name')).toHaveText(['Sofa · Modern', 'Sofa · Classic', 'Sofa · Scandi', 'Sofa · Chaise'])
  await expect(shown.locator('.size')).toHaveText(['210 × 95 × 83 cm', '210 × 95 × 83 cm', '210 × 95 × 83 cm', '250 × 160 × 85 cm'])
  await expect(shown.locator('.price')).toHaveText(Array(4).fill('No price'))
  await chip('Storage').click()
  await expect(shown.locator('.name')).toHaveText(['Wardrobe', 'Shelf', 'TV unit'])
  await chip('All').click()
  await expect(shown).toHaveCount(all)

  // Every picture gets drawn: something, but not the whole canvas.
  const filled = () =>
    drawer(page).locator('li canvas').evaluateAll((canvases) =>
      canvases.map((canvas) => {
        const { width, height } = canvas as HTMLCanvasElement
        const { data } = (canvas as HTMLCanvasElement).getContext('2d')!.getImageData(0, 0, width, height)
        return data.filter((value, i) => i % 4 === 3 && value > 0).length / (width * height)
      }),
    )
  await expect.poll(async () => Math.min(...(await filled())), { timeout: 20_000 }).toBeGreaterThan(0.01)
  expect(Math.max(...(await filled()))).toBeLessThan(0.95)
  await page.screenshot({ path: 'test-results/catalog-strip.png' })
  await setHeight(page, 'Open')
  await page.screenshot({ path: 'test-results/catalog-open.png' })

  await page.locator('#language').selectOption('pt')
  await expect(drawer(page).getByRole('button', { name: 'Arrumação' })).toBeVisible()
  await expect(card(page, 'sofa', 'classic').locator('.price')).toHaveText('Sem preço')
})

for (const view of ['3D', 'top'] as const) {
  test(`a card dragged into the ${view} view places the item at the drop point, in one undo step`, async ({ page }) => {
    await ready(page)
    if (view === 'top') await page.getByRole('button', { name: 'Top view' }).click()
    await setHeight(page, 'Strip')
    await frames(page)
    await dragTo(page, card(page, 'armchair'), 340, 0, 190)
    // Shown live, but not in the home yet.
    await expect(page.locator('.catalog-ghost')).toBeHidden()
    expect(await savedItems(page)).toHaveLength(3)
    if (view === '3D') await page.screenshot({ path: 'test-results/catalog-drag.png' })
    await page.mouse.up()

    const items = await savedItems(page)
    expect(items).toHaveLength(4)
    const armchair = items.at(-1)!
    expect(armchair).toMatchObject({ templateId: 'armchair', name: 'Armchair', size: { width: 80, depth: 85, height: 80 }, mount: 'floor', elevation: 0 })
    expectAt(armchair, 340, 190)
    expect(await page.evaluate(() => window.drafthouse.selectedItemId())).toBe(armchair.id)
    await page.locator('#undo').click()
    expect(await savedItems(page)).toHaveLength(3)
  })
}

test('a style card places its style, and small items stand on a table', async ({ page }) => {
  await ready(page)
  await setHeight(page, 'Strip')
  await dragTo(page, card(page, 'hob'), 200, 75, 100)
  await page.mouse.up()
  const hob = (await savedItems(page)).at(-1)!
  expect(hob).toMatchObject({ templateId: 'hob', mount: 'on-item', elevation: 75 })
  expectAt(hob, 200, 100)

  await dragTo(page, card(page, 'sofa', 'chaise'), 440, 0, 120)
  await page.mouse.up()
  expect((await savedItems(page)).at(-1)).toMatchObject({ templateId: 'sofa', style: 'chaise', layout: 'chaise-left', size: { width: 250, depth: 160, height: 85 } })
})

test('a wall item goes on the wall it is dropped on', async ({ page }) => {
  await ready(page)
  await setHeight(page, 'Strip')
  // The back wall of the living room (z = 0), 180 cm up: solid, as it stands behind the rooms.
  await dragTo(page, card(page, 'wall-panel'), 120, 180, 5)
  await page.mouse.up()
  const panel = (await savedItems(page)).at(-1)!
  expect(panel).toMatchObject({ templateId: 'wall-panel', mount: 'wall', rotation: 0 })
  expect(Math.abs(panel.position.x - 120)).toBeLessThan(2)
  expect(panel.position.z).toBeLessThan(10)
  expect(Math.abs(panel.elevation + panel.size.height / 2 - 180)).toBeLessThan(2)
})

test('Esc, or a drop outside the view, adds nothing; the picture follows the pointer there', async ({ page }) => {
  await ready(page)
  await setHeight(page, 'Strip')
  const ghost = page.locator('.catalog-ghost')
  await dragTo(page, card(page, 'armchair'), 340, 0, 190)
  await page.mouse.move(600, 20) // onto the top bar
  await expect(ghost).toBeVisible()
  await page.mouse.up()
  await expect(ghost).toHaveCount(0)
  expect(await savedItems(page)).toHaveLength(3)

  await dragTo(page, card(page, 'armchair'), 340, 0, 190)
  await page.keyboard.press('Escape')
  await page.mouse.up()
  expect(await savedItems(page)).toHaveLength(3)

  // Let go back on the card itself: a drag, not a click.
  const box = (await card(page, 'armchair').boundingBox())!
  await page.mouse.move(box.x + 20, box.y + 20)
  await page.mouse.down()
  await page.mouse.move(box.x + 60, box.y + 40, { steps: 3 })
  await page.mouse.up()
  expect(await savedItems(page)).toHaveLength(3)
  // And the next Enter still adds.
  await card(page, 'armchair').focus()
  await page.keyboard.press('Enter')
  expect(await savedItems(page)).toHaveLength(4)
})

test('Enter on a card adds the item to the room in view and selects it', async ({ page }) => {
  await ready(page)
  await setHeight(page, 'Open')
  await card(page, 'lamp').focus()
  await page.keyboard.press('Enter')
  const items = await savedItems(page)
  expect(items).toHaveLength(4)
  expect(items.at(-1)!.templateId).toBe('lamp')
  expect(await page.evaluate(() => window.drafthouse.selectedItemId())).toBe(items.at(-1)!.id)
})

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  test('there is no catalog', async ({ page }) => {
    await ready(page)
    await expect(drawer(page)).toHaveCount(0)
  })
})
