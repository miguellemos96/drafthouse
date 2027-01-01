import { test, expect, type Page } from '@playwright/test'
import type { Home } from '../src/model/home.ts'

// Importing a home someone else made (#143): too large is refused, and its photos load only when an item is opened.

// A 1×1 PNG.
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64')
const PHOTO = 'https://shop.example/table.png'

const ready = async (page: Page) => {
  await page.goto('/')
  await page.waitForFunction(() => window.drafthouse?.rig !== undefined)
}
const getHome = (page: Page): Promise<Home> => page.evaluate(() => window.drafthouse.store.get())
const frames = (page: Page) =>
  page.evaluate(() => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))))

/** Picks a command in the top bar's File menu. */
const fileCommand = async (page: Page, command: string, menu = 'File') => {
  await page.getByRole('button', { name: menu, exact: true }).click()
  await page.getByRole('menuitem', { name: command }).click()
}

const importFile = async (page: Page, buffer: Buffer) => {
  const choosing = page.waitForEvent('filechooser')
  await fileCommand(page, 'Import')
  await (await choosing).setFiles({ name: 'shared.drafthouse.json', mimeType: 'application/json', buffer })
}

/** The home as a shared file, with a photo on every item. */
const withPhotos = (home: Home, photoUrl: string): Buffer =>
  Buffer.from(
    JSON.stringify({ ...home, name: 'Shared', versions: home.versions.map((v) => ({ ...v, items: v.items.map((item) => ({ ...item, product: { photoUrl } })) })) }),
  )

/** Clicks the sample table, which stands at (200, 100), in the top view. */
const clickTable = async (page: Page) => {
  const point = await page.evaluate(() => window.drafthouse.toScreen(200, 75, 100))
  await page.mouse.click(point.x, point.y)
  await expect.poll(() => page.evaluate(() => window.drafthouse.selectedItemId())).toBe('sample-table')
}

const topView = async (page: Page) => {
  await page.getByRole('button', { name: 'Top view' }).click()
  await frames(page)
}

/** Counts the photo requests, and answers them. */
const countPhotos = async (page: Page) => {
  const asked: string[] = []
  await page.route(PHOTO, (route) => {
    asked.push(route.request().url())
    return route.fulfill({ status: 200, contentType: 'image/png', body: PNG })
  })
  return asked
}

test('a home that is too large shows a short error and keeps the current home', async ({ page }) => {
  await ready(page)
  const before = await getHome(page)
  const message = page.locator('#file-message')

  await importFile(page, Buffer.alloc(2 * 1024 * 1024 + 1, ' '))
  await expect(message).toHaveText('Home too large')
  // No panel covers it.
  const onTop = await message.evaluate((el) => {
    const { left, right, top, bottom } = el.getBoundingClientRect()
    return document.elementFromPoint((left + right) / 2, (top + bottom) / 2) === el
  })
  expect(onTop).toBe(true)
  expect(await getHome(page)).toEqual(before)
  await page.screenshot({ path: 'test-results/import-too-large.png' })

  await importFile(page, Buffer.from('{'))
  await expect(message).not.toHaveText('Home too large')
  const items = Array.from({ length: 501 }, (_, i) => ({ ...before.versions[0]!.items[0]!, id: `item-${i}` }))
  await importFile(page, Buffer.from(JSON.stringify({ ...before, versions: [{ ...before.versions[0]!, items }] })))
  await expect(message).toHaveText('Home too large')
  expect(await getHome(page)).toEqual(before)
})

test('an imported photo loads only when its item is opened, even if an item with its id was open', async ({ page }) => {
  const asked = await countPhotos(page)
  await ready(page)
  await topView(page)
  await clickTable(page)

  await importFile(page, withPhotos(await getHome(page), PHOTO))
  await expect.poll(async () => (await getHome(page)).name).toBe('Shared')
  await frames(page)
  await expect(page.locator('#item-panel')).toBeHidden()

  // Undo, open the item in the old home, and redo: the imported item still isn't the one that was opened.
  await page.getByRole('button', { name: 'Undo' }).click()
  await clickTable(page)
  await page.getByRole('button', { name: 'Redo' }).click()
  await frames(page)
  await expect(page.locator('#item-photo')).toBeHidden()
  expect(asked).toEqual([])

  await page.keyboard.press('Escape')
  await clickTable(page)
  await expect(page.locator('#item-photo')).toHaveJSProperty('naturalWidth', 1)
  expect(asked).toEqual([PHOTO])
})

test('a photo on the local network is never loaded', async ({ page }) => {
  const asked: string[] = []
  page.on('request', (request) => {
    if (request.url().includes('192.168.')) asked.push(request.url())
  })
  await ready(page)
  await topView(page)
  await importFile(page, withPhotos(await getHome(page), 'https://192.168.1.1/a.png'))
  await expect.poll(async () => (await getHome(page)).name).toBe('Shared')
  await frames(page)
  await clickTable(page)
  await expect(page.locator('#item-panel')).toBeVisible()
  await expect(page.locator('#item-photo')).toBeHidden()
  expect(await page.locator('#item-photo').getAttribute('src')).toBeNull()
  expect(asked).toEqual([])
})
