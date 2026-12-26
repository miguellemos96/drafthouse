import { test, expect, type Page } from '@playwright/test'
import type { Home } from '../src/model/home.ts'
import type { Item } from '../src/model/item.ts'

// Sofa styles (#119): modern, classic, scandi and chaise, chosen in the Add item form and in the item panel.

const ready = async (page: Page) => {
  await page.goto('/')
  await page.waitForFunction(() => window.drafthouse !== undefined)
}

const frames = (page: Page) =>
  page.evaluate(() => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))))

/** The home as saved in the browser. */
const saved = (page: Page): Promise<Home> => page.evaluate(() => JSON.parse(localStorage.getItem('drafthouse.home')!) as Home)
const savedItems = async (page: Page): Promise<Item[]> => (await saved(page)).versions[0].items

const selectSofa = async (page: Page) => {
  await page.getByRole('button', { name: 'Top view' }).click()
  await frames(page)
  const at = await page.evaluate(() => window.drafthouse.toScreen(200, 40, 240))
  await page.mouse.click(at.x, at.y)
  expect(await page.evaluate(() => window.drafthouse.selectedItemId())).toBe('sample-sofa')
}

test('the panel changes the style of a sofa in one undo step, without changing its size', async ({ page }) => {
  await ready(page)
  await selectSofa(page)
  const style = page.locator('#item-panel').getByLabel('Style')
  await expect(style.locator('option')).toHaveText(['Modern', 'Classic', 'Scandi', 'Chaise'])
  await expect(style).toHaveValue('modern')

  await style.selectOption({ label: 'Scandi' })
  const sofa = (await savedItems(page)).find((i) => i.id === 'sample-sofa')!
  expect(sofa).toMatchObject({ style: 'scandi', size: { width: 210, depth: 95, height: 83 }, position: { x: 200, z: 240 } })

  await page.reload()
  await page.waitForFunction(() => window.drafthouse !== undefined)
  await selectSofa(page)
  await expect(style).toHaveValue('scandi')
  await style.selectOption({ label: 'Classic' })
  await page.locator('#undo').click()
  expect((await savedItems(page)).find((i) => i.id === 'sample-sofa')!.style).toBe('scandi')

  // A table has no styles.
  const table = await page.evaluate(() => window.drafthouse.toScreen(200, 75, 100))
  await page.mouse.click(table.x, table.y)
  await expect(page.locator('#item-panel-name')).toHaveValue('Table')
  await expect(page.locator('#item-panel-style')).toBeHidden()
})

test('the Add item form lists the styles of a sofa, and a chaise sofa starts with a chaise longue', async ({ page }) => {
  await ready(page)
  await page.getByRole('button', { name: 'Add item' }).click()
  const form = page.locator('#item-form')
  const style = form.getByLabel('Style')
  await expect(style).toBeHidden()
  await form.getByLabel('Type').selectOption('sofa')
  await expect(style).toHaveValue('modern')
  await expect(form.locator('#item-layout-straight')).toBeChecked()

  await style.selectOption({ label: 'Chaise' })
  await expect(form.locator('#item-layout-chaise-left')).toBeChecked()
  await expect(form.locator('#item-width')).toHaveValue('250')
  // Another style goes back to its own start, until the user picks a layout.
  await style.selectOption({ label: 'Classic' })
  await expect(form.locator('#item-layout-straight')).toBeChecked()
  await expect(form.locator('#item-width')).toHaveValue('210')
  await form.locator('#item-layout-corner-right').check()
  await style.selectOption({ label: 'Chaise' })
  await expect(form.locator('#item-layout-corner-right')).toBeChecked()

  await form.locator('#item-layout-chaise-left').check()
  await form.getByRole('button', { name: 'Add', exact: true }).click()
  expect((await savedItems(page)).at(-1)).toMatchObject({ templateId: 'sofa', style: 'chaise', layout: 'chaise-left', size: { width: 250, depth: 160, height: 85 } })
})

test('the four styles, straight and with a chaise longue or a corner', async ({ page }, testInfo) => {
  test.slow()
  const errors: Error[] = []
  page.on('pageerror', (e) => errors.push(e))
  await ready(page)
  const shoot = async (name: string, layout: string, depth: number) => {
    await page.evaluate(
      ({ layout, depth }) => {
        const { store, rig } = window.drafthouse
        const home = store.get()
        const room = { id: 'show', name: 'Show', height: 20, corners: [{ x: 0, y: 0 }, { x: 640, y: 0 }, { x: 640, y: 560 }, { x: 0, y: 560 }] }
        const items = ['modern', 'classic', 'scandi', 'chaise'].map((style, i) => ({
          id: style, name: style, templateId: 'sofa', style, layout, colour: '#b9a48a', elevation: 0, rotation: 0, mount: 'floor' as const,
          size: { width: 230, depth, height: 83 },
          measurements: { width: 230, depth: 95, height: 83, seatDepth: 75 },
          position: { x: 170 + (i % 2) * 300, z: 140 + Math.floor(i / 2) * 260 },
        }))
        store.set({ ...home, plan: { rooms: [room] }, versions: home.versions.map((v) => ({ ...v, items })) })
        rig.camera.position.set(420, 330, 860)
        rig.controls.target.set(320, 20, 280)
        rig.controls.update()
      },
      { layout, depth },
    )
    await frames(page)
    // The view only, without the panels over it.
    await page.evaluate(() => document.querySelectorAll<HTMLElement>('body > :not(#view)').forEach((el) => (el.style.visibility = 'hidden')))
    const path = `test-results/sofa-styles-${name}.png`
    await page.screenshot({ path })
    await testInfo.attach(name, { path, contentType: 'image/png' })
  }
  await shoot('straight', 'straight', 95)
  await shoot('chaise', 'chaise-left', 160)
  await shoot('corner', 'corner-right', 200)
  expect(errors).toEqual([])
})
