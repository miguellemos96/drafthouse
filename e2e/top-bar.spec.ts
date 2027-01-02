import { test, expect, type Page } from '@playwright/test'
import type { Home } from '../src/model/home.ts'

// The top bar and the status bar ("Layout" in docs/spec.md). The sample home has two rooms and three items;
// its sofa stands at (200, 240).

const ready = async (page: Page) => {
  await page.goto('/')
  await page.waitForFunction(() => window.drafthouse?.rig !== undefined)
  await frames(page)
}
const frames = (page: Page) =>
  page.evaluate(() => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))))
const screen = (page: Page, x: number, y: number, z: number) => page.evaluate(([x, y, z]) => window.drafthouse.toScreen(x, y, z), [x, y, z])
const getHome = (page: Page): Promise<Home> => page.evaluate(() => window.drafthouse.store.get())
const itemCount = async (page: Page) => (await getHome(page)).versions[0]!.items.length
const viewSettings = (page: Page) => page.evaluate(() => window.drafthouse.viewSettings())
const menuButton = (page: Page, name: string) => page.locator('#menus').getByRole('button', { name, exact: true })
const command = async (page: Page, menu: string, name: string) => {
  await menuButton(page, menu).click()
  await page.getByRole('menu').getByText(name, { exact: true }).click()
}
const clickSofa = async (page: Page) => {
  const sofa = await screen(page, 200, 40, 240)
  await page.mouse.click(sofa.x, sofa.y)
  expect(await page.evaluate(() => window.drafthouse.selectedItemId())).toBe('sample-sofa')
}

test('each menu opens on a click, lists its commands with their shortcuts, and closes on Esc or a click outside', async ({ page }) => {
  await ready(page)
  const menus: [string, string[]][] = [
    ['File', ['Import…Ctrl+O', 'Export…Ctrl+S']],
    ['Edit', ['UndoCtrl+Z', 'RedoCtrl+Y', 'DuplicateCtrl+D', 'DeleteDel']],
    ['View', ['Dark', 'Light', 'Top view', 'GridG', 'See-through wallsW', 'SnapS']],
    ['Insert', ['RoomR', 'Door', 'Window', 'Furniture']],
    ['Help', ['Shortcuts?']],
  ]
  const menu = page.getByRole('menu')
  for (const [name, commands] of menus) {
    await menuButton(page, name).click()
    await expect(menu).toBeVisible()
    await expect(menu.getByRole('button').or(menu.locator('[role^="menuitem"]'))).toHaveText(commands)
    if (name === 'View') await page.screenshot({ path: 'test-results/menu-view.png' })
    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
    await expect(menuButton(page, name)).toBeFocused()
    await menuButton(page, name).click()
    // Over the 3D view, on the sofa: a press the item tools take still closes the menu.
    const sofa = await screen(page, 200, 40, 240)
    await page.mouse.click(sofa.x, sofa.y)
    await expect(menu).toBeHidden()
  }
})

test('the arrow keys move inside a menu and between menus, and a letter there is not a shortcut', async ({ page }) => {
  await ready(page)
  await menuButton(page, 'File').focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('menuitem', { name: 'Import' })).toBeFocused()
  await page.keyboard.press('ArrowUp')
  await expect(page.getByRole('menuitem', { name: 'Export' })).toBeFocused()
  await page.keyboard.press('g')
  expect((await viewSettings(page)).grid).toBe(false)
  await page.keyboard.press('ArrowLeft')
  await expect(page.getByRole('menuitem', { name: 'Shortcuts' })).toBeFocused()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('menuitem', { name: 'Import' })).toBeFocused()
})

test('Edit duplicates and deletes the selected item, and undoes it', async ({ page }) => {
  await ready(page)
  await menuButton(page, 'Edit').click()
  for (const name of ['Undo', 'Redo', 'Duplicate', 'Delete']) await expect(page.getByRole('menuitem', { name })).toBeDisabled()
  await page.keyboard.press('Escape')

  await clickSofa(page)
  await command(page, 'Edit', 'Duplicate')
  expect(await itemCount(page)).toBe(4)
  await command(page, 'Edit', 'Delete')
  expect(await itemCount(page)).toBe(3)
  await command(page, 'Edit', 'Undo')
  expect(await itemCount(page)).toBe(4)
  await command(page, 'Edit', 'Redo')
  expect(await itemCount(page)).toBe(3)
})

test('Ctrl+S exports the home and Ctrl+O asks for a file to import', async ({ page }) => {
  await ready(page)
  const downloading = page.waitForEvent('download')
  await page.keyboard.press('Control+s')
  expect((await downloading).suggestedFilename()).toBe('home.drafthouse.json')
  // The plain S key's own toggle stays as it was.
  await expect(page.locator('#snap-toggle')).toHaveAttribute('aria-pressed', 'false')

  const imported = { ...(await getHome(page)), name: 'Beach flat' }
  const choosing = page.waitForEvent('filechooser')
  await page.keyboard.press('Control+o')
  await (await choosing).setFiles({ name: 'b.drafthouse.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(imported)) })
  await expect(page.locator('#home-switcher-button')).toHaveText('Beach flat')
})

test('the home name is the main control and lists the home; the version switcher follows it, smaller', async ({ page }) => {
  await ready(page)
  const home = page.locator('#home-switcher-button')
  const version = page.locator('#version-switcher')
  await expect(home).toHaveText('Home')
  await expect(version).toHaveText('As it is')
  const look = (id: string) =>
    page.locator(id).evaluate((el) => {
      const style = getComputedStyle(el)
      return { size: parseFloat(style.fontSize), weight: Number(style.fontWeight), border: style.borderTopColor, left: el.getBoundingClientRect().left }
    })
  const [main, quiet] = [await look('#home-switcher-button'), await look('#version-switcher')]
  expect(main.size).toBeGreaterThan(quiet.size)
  expect(main.weight).toBeGreaterThan(quiet.weight)
  expect(main.left).toBeLessThan(quiet.left)
  expect(main.border).not.toBe('rgba(0, 0, 0, 0)')
  expect(quiet.border).toBe('rgba(0, 0, 0, 0)')

  await home.click()
  await expect(page.getByRole('menuitemradio', { name: 'Home' })).toContainText('1 version · 2 rooms')
  await expect(page.getByRole('menuitem')).toHaveText(['Import…Ctrl+O', 'Export…Ctrl+S'])
})

test('the version list shows every total, and Compare each difference from the first version', async ({ page }) => {
  await ready(page)
  await page.evaluate(() => {
    const { store } = window.drafthouse
    const home = store.get()
    const first = home.versions[0]!
    const priced = (price: number) => first.items.map((item) => ({ ...item, product: { price, currency: 'EUR' } }))
    store.set({
      ...home,
      name: 'Flat',
      versions: [{ ...first, items: priced(100) }, { ...first, id: 'b', name: 'Plan A', items: priced(150) }, { ...first, id: 'c', name: 'Plan B', items: priced(50) }],
    })
  })
  await expect(page.locator('#home-total')).toHaveText('Total: €300.00')
  await page.locator('#version-switcher').click()
  const panel = page.getByRole('dialog', { name: 'Versions of Flat' })
  await expect(panel.locator('li .name')).toHaveText(['As it is', 'Plan A', 'Plan B'])
  await expect(panel.locator('li .total')).toHaveText(['€300.00', '€450.00', '€150.00'])
  await expect(panel.locator('li .difference')).toHaveCount(0)
  await panel.getByRole('button', { name: 'Compare' }).click()
  await expect(panel.locator('li .difference')).toHaveText(['+€150.00 vs As it is', '-€150.00 vs As it is'])
  await page.screenshot({ path: 'test-results/version-list.png' })

  await panel.getByRole('button', { name: 'Plan A' }).click()
  await expect(panel).toBeHidden()
  await expect(page.locator('#version-switcher')).toHaveText('Plan A')
  await expect(page.locator('#home-total')).toHaveText('Total: €450.00')
  await expect(page.locator('#status-total')).toHaveText('Total: €450.00')
})

test('the grid is off until G, its button or the View menu turns it on, and the choice is remembered', async ({ page }) => {
  await ready(page)
  const button = page.getByRole('button', { name: 'Grid', exact: true })
  const canvas = page.locator('#view canvas')
  expect((await viewSettings(page)).grid).toBe(false)
  await expect(button).toHaveAttribute('aria-pressed', 'false')
  await expect(page.locator('#status-grid')).toHaveText('Grid: off')
  const without = await canvas.screenshot()

  await page.keyboard.press('g')
  expect((await viewSettings(page)).grid).toBe(true)
  await expect(button).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('#status-grid')).toHaveText('Grid: on')
  await frames(page)
  expect((await canvas.screenshot()).equals(without)).toBe(false)
  await button.click()
  expect((await viewSettings(page)).grid).toBe(false)
  await command(page, 'View', 'Grid')
  expect((await viewSettings(page)).grid).toBe(true)
  await page.reload()
  await page.waitForFunction(() => window.drafthouse?.rig !== undefined)
  expect((await viewSettings(page)).grid).toBe(true)

  // Typed in a field, G is a letter.
  await page.locator('#room-name').fill('')
  await page.locator('#room-name').pressSequentially('gw')
  expect(await viewSettings(page)).toEqual({ grid: true, seeThroughWalls: true })
})

test('W makes the walls in front of the camera solid, and see-through again', async ({ page }) => {
  await ready(page)
  const button = page.getByRole('button', { name: 'See-through walls', exact: true })
  await expect(button).toHaveAttribute('aria-pressed', 'true')
  // The sofa stands behind the front wall: a click goes through the wall only while it is see-through.
  await clickSofa(page)
  await page.keyboard.press('Escape')
  await page.keyboard.press('w')
  await expect(button).toHaveAttribute('aria-pressed', 'false')
  await frames(page)
  await page.screenshot({ path: 'test-results/solid-walls.png' })
  const sofa = await screen(page, 200, 40, 240)
  await page.mouse.click(sofa.x, sofa.y)
  expect(await page.evaluate(() => window.drafthouse.selectedItemId())).toBeNull()
  await page.keyboard.press('Escape')
  await button.click()
  await frames(page)
  await clickSofa(page)
})

test('Insert draws a room, places a door, and opens the furniture form', async ({ page }) => {
  await ready(page)
  await command(page, 'Insert', 'Room')
  await expect(page.locator('#draw-room-tool')).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('button', { name: '3D view' })).toBeVisible()

  // Another Insert command ends the drawing.
  await command(page, 'Insert', 'Door')
  await expect(page.locator('#draw-room-tool')).toHaveAttribute('aria-pressed', 'false')
  await expect(page.locator('#add-door')).toHaveAttribute('aria-pressed', 'true')
  await frames(page)
  const doors = (await getHome(page)).plan.openings?.length ?? 0
  const wall = await screen(page, 600, 250, 0)
  await page.mouse.click(wall.x, wall.y)
  expect((await getHome(page)).plan.openings).toHaveLength(doors + 1)
  await expect(page.locator('#status-selection')).toHaveText('Door')

  await command(page, 'Insert', 'Furniture')
  await expect(page.locator('#item-form')).toBeVisible()
})

for (const [tool, button, start] of [
  ['Measure', '#tape-measure button', (page: Page) => page.keyboard.press('m')],
  ['Draw room', '#draw-room-tool', (page: Page) => command(page, 'Insert', 'Room')],
  ['Add door', '#add-door', (page: Page) => command(page, 'Insert', 'Door')],
  ['Add window', '#add-window', (page: Page) => command(page, 'Insert', 'Window')],
] as const) {
  test(`Insert > Furniture ends ${tool}`, async ({ page }) => {
    await ready(page)
    await start(page)
    await expect(page.locator(button)).toHaveAttribute('aria-pressed', 'true')
    await command(page, 'Insert', 'Furniture')
    await expect(page.locator(button)).toHaveAttribute('aria-pressed', 'false')
    await expect(page.locator('#item-form')).toBeVisible()
  })
}

test('the status bar follows the pointer, the selection, snap and the item count', async ({ page }) => {
  await ready(page)
  const selection = page.locator('#status-selection')
  await expect(selection).toHaveText('No selection')
  await expect(page.locator('#status-count')).toHaveText('3 items')
  await expect(page.locator('#status-bar').getByRole('button', { name: 'Snap' })).toHaveAttribute('aria-pressed', 'false')

  await page.getByRole('button', { name: 'Top view' }).click()
  await frames(page)
  const point = await screen(page, 120, 0, 180)
  await page.mouse.move(point.x, point.y)
  const cursor = /^X (-?\d+) · Y (-?\d+) cm$/
  await expect(page.locator('#status-cursor')).toHaveText(cursor)
  const [, x, y] = cursor.exec((await page.locator('#status-cursor').textContent())!)!
  expect(Math.abs(Number(x) - 120)).toBeLessThanOrEqual(1)
  expect(Math.abs(Number(y) - 180)).toBeLessThanOrEqual(1)
  await page.mouse.move(point.x, 5) // onto the top bar
  await expect(page.locator('#status-cursor')).toHaveText('X – · Y – cm')

  const sofa = await screen(page, 200, 40, 240)
  await page.mouse.click(sofa.x, sofa.y)
  await expect(selection).toHaveText('Sofa')
  const floor = await screen(page, 50, 0, 150)
  await page.mouse.click(floor.x, floor.y)
  await expect(selection).toHaveText('Living room')
  await page.screenshot({ path: 'test-results/status-bar.png' })
  await page.locator('#language').selectOption('es')
  await expect(page.locator('#status-count')).toHaveText('3 objetos')
})

test('Help > Shortcuts lists the shortcuts, which do nothing while it is open', async ({ page }) => {
  await ready(page)
  await page.keyboard.press('?')
  const dialog = page.getByRole('dialog', { name: 'Shortcuts' })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByText('See-through walls')).toBeVisible()
  await page.screenshot({ path: 'test-results/shortcuts.png' })
  await page.keyboard.press('g')
  expect((await viewSettings(page)).grid).toBe(false)
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await command(page, 'Help', 'Shortcuts')
  await expect(dialog).toBeVisible()
  await dialog.getByRole('button', { name: 'Close' }).click()
  await expect(dialog).toBeHidden()
})

/** Every visible button and dropdown in the top bar is inside the window and overlaps no other, in every language. */
const expectBarFits = async (page: Page, width: number) => {
  await page.evaluate(() => {
    const { store } = window.drafthouse
    const home = store.get()
    store.set({ ...home, name: 'A home with quite a long name by the sea', versions: home.versions.map((v) => ({ ...v, name: 'A version with a long name too', items: v.items.map((i) => ({ ...i, product: { price: 12345.67, currency: 'EUR' } })) })) })
  })
  for (const language of ['es', 'pt', 'en']) {
    await page.locator('#language').selectOption(language)
    const boxes = await page.locator('#top-bar').evaluate((bar) =>
      [...bar.querySelectorAll('button, select')].filter((el) => el.checkVisibility()).map((el) => el.getBoundingClientRect()).map(({ left, right }) => ({ left, right })),
    )
    for (const [i, { left, right }] of boxes.entries()) {
      expect(right).toBeLessThanOrEqual(width)
      if (i > 0) expect(left).toBeGreaterThanOrEqual(boxes[i - 1]!.right - 1)
    }
  }
}

for (const width of [1280, 1024, 800]) {
  test(`the top bar fits a window ${width} px wide, in every language`, async ({ page }) => {
    await page.setViewportSize({ width, height: 768 })
    await ready(page)
    await expectBarFits(page, width)
    await page.screenshot({ path: `test-results/top-bar-${width}.png` })
  })
}

test.describe('on a tablet', () => {
  test.use({ viewport: { width: 768, height: 1024 }, isMobile: true, hasTouch: true })

  test('the top bar fits, with touch targets at least 40 px high and wide', async ({ page }) => {
    await ready(page)
    expect(await page.evaluate(() => window.drafthouse.viewOnly)).toBe(false)
    await expectBarFits(page, 768)
    for (const button of await page.locator('#top-bar').locator('button:visible, select:visible').all()) {
      const box = (await button.boundingBox())!
      expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(40)
    }
    await page.screenshot({ path: 'test-results/top-bar-tablet.png' })
  })
})
