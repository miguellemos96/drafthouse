import { test, expect, devices, type Page } from '@playwright/test'
import type { Home } from '../src/model/home.ts'

// Measured sofas in the item form and the item panel ("Measured furniture" in docs/spec.md).

const frames = (page: Page) =>
  page.evaluate(() => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))))
const items = async (page: Page) => {
  const home: Home = await page.evaluate(() => window.drafthouse.store.get())
  return home.versions.find((v) => v.id === home.currentVersionId)!.items
}

test('the KIVIK sofa is added through the form with its layout and measurements, and edited in the panel', async ({ page }, testInfo) => {
  test.slow()
  await page.goto('/')
  await page.waitForFunction(() => window.drafthouse?.rig !== undefined)
  // An empty living room, so nothing stands in the way of the new sofa.
  await page.evaluate(() => {
    const { store } = window.drafthouse
    const home = store.get()
    store.set({ ...home, versions: home.versions.map((v) => (v.id === home.currentVersionId ? { ...v, items: [] } : v)) })
  })

  await page.getByRole('button', { name: 'Add item' }).click()
  const form = page.locator('#item-form')
  await form.getByLabel('Type').selectOption('sofa')

  // Straight by default, every measurement at its default, and no plain width, depth and height row.
  await expect(form.getByRole('radio', { name: 'Straight' })).toBeChecked()
  await expect(form.locator('.sizes label')).toHaveCount(0)
  const measures = form.locator('#item-measurements')
  await expect(measures.getByLabel('Width (cm)')).toHaveValue('210')
  await expect(measures.getByLabel('Depth (cm)')).toHaveValue('95')
  await expect(measures.getByLabel('Height (cm)')).toHaveValue('83')
  await expect(measures.getByLabel('Height of the seat (cm)')).toHaveValue('41.5')
  await expect(measures.getByLabel('Depth of the seat (cm)')).toHaveValue('75')
  await expect(measures.getByLabel('Width of each arm (cm)')).toHaveValue('20')
  await expect(measures.getByLabel('Height of the arms (cm)')).toHaveValue('62')
  await expect(measures.locator('label')).toHaveCount(7)
  await expect(measures.getByRole('img', { name: 'Which measurement is which' })).toBeVisible()

  // The chaise longue on the left adds its width and depth.
  await form.getByRole('radio', { name: 'Chaise longue, left' }).check()
  await expect(measures.getByLabel('Width of the chaise longue (cm)')).toHaveValue('90')
  await expect(measures.getByLabel('Depth of the chaise longue (cm)')).toHaveValue('160')
  await expect(measures.locator('label')).toHaveCount(9)

  // The KIVIK's numbers.
  const kivik: [string, string][] = [
    ['Width (cm)', '280'],
    ['Depth (cm)', '95'],
    ['Height (cm)', '83'],
    ['Height of the seat (cm)', '45'],
    ['Depth of the seat (cm)', '60'],
    ['Width of each arm (cm)', '24'],
    ['Height of the arms (cm)', '62'],
    ['Width of the chaise longue (cm)', '90'],
    ['Depth of the chaise longue (cm)', '163'],
  ]
  for (const [label, value] of kivik) await measures.getByLabel(label).fill(value)
  await form.getByLabel('Name').fill('KIVIK')

  // A seat higher than the sofa: the message names it, and Add is blocked.
  const add = form.getByRole('button', { name: 'Add', exact: true })
  const message = page.locator('#item-form-message')
  await measures.getByLabel('Height of the seat (cm)').fill('90')
  await expect(message).toBeVisible()
  await expect(message).toContainText('Height of the seat')
  await expect(add).toBeDisabled()
  await measures.getByLabel('Height of the seat (cm)').fill('45')
  await expect(message).toBeHidden()
  await expect(add).toBeEnabled()

  // In Spanish, the labels and the layout names are Spanish.
  await page.locator('#language').selectOption('es')
  await expect(measures.getByLabel('Altura del asiento (cm)')).toHaveValue('45')
  await expect(form.getByRole('radio', { name: 'Chaise longue, izquierda' })).toBeChecked()
  await expect(form.getByRole('radio', { name: 'Rinconera, derecha' })).toBeVisible()
  await page.locator('#language').selectOption('en')

  const formShot = await form.screenshot({ path: 'test-results/measured-sofa-form.png' })
  await testInfo.attach('the item form for the KIVIK sofa with a chaise longue on the left, with its labelled drawing', { body: formShot, contentType: 'image/png' })

  await add.click()
  await expect(form).toBeHidden()
  const [sofa] = await items(page)
  expect(sofa).toMatchObject({
    name: 'KIVIK',
    templateId: 'sofa',
    size: { width: 280, depth: 163, height: 83 },
    layout: 'chaise-left',
    measurements: { width: 280, depth: 95, height: 83, seatHeight: 45, seatDepth: 60, armWidth: 24, armHeight: 62, chaiseWidth: 90, chaiseDepth: 163 },
  })

  // Select it by its back, in the top view.
  await page.getByRole('button', { name: 'Top view' }).click()
  await frames(page)
  const back = await page.evaluate(([x, y, z]) => window.drafthouse.toScreen(x, y, z), [sofa.position.x + 60, 83, sofa.position.z - 70])
  await page.mouse.click(back.x, back.y)
  expect(await page.evaluate(() => window.drafthouse.selectedItemId())).toBe(sofa.id)

  const panel = page.locator('#item-panel')
  await expect(panel.getByRole('radio', { name: 'Chaise longue, left' })).toBeChecked()
  await expect(panel.locator('.sizes label')).toHaveCount(0)
  const seatDepth = panel.getByLabel('Depth of the seat (cm)')
  await expect(seatDepth).toHaveValue('60')
  await expect(panel.getByLabel('Depth of the chaise longue (cm)')).toHaveValue('163')

  // One change, then Ctrl+Z brings back 60.
  await seatDepth.fill('65')
  await seatDepth.press('Enter')
  expect((await items(page))[0].measurements?.seatDepth).toBe(65)
  await seatDepth.evaluate((input: HTMLInputElement) => input.blur())
  await page.keyboard.press('Control+z')
  await expect(seatDepth).toHaveValue('60')
  expect((await items(page))[0].measurements?.seatDepth).toBe(60)

  // A seat depth deeper than the sofa is refused with a message.
  await seatDepth.fill('120')
  await seatDepth.press('Enter')
  await expect(page.locator('#item-panel-message')).toContainText('Depth of the seat')
  expect((await items(page))[0].measurements?.seatDepth).toBe(60)

  const panelShot = await panel.screenshot({ path: 'test-results/measured-sofa-panel.png' })
  await testInfo.attach('the item panel of the KIVIK sofa', { body: panelShot, contentType: 'image/png' })
})

test.describe('on a Pixel 7', () => {
  const { viewport, userAgent, deviceScaleFactor, isMobile, hasTouch } = devices['Pixel 7']
  test.use({ viewport, userAgent, deviceScaleFactor, isMobile, hasTouch })

  test('the sample sofa’s panel shows its layout and measurements as text, with no fields', async ({ page }) => {
    await page.goto('/')
    await page.waitForFunction(() => window.drafthouse !== undefined)
    await frames(page)
    // The sample sofa stands at (200, 240), 210 × 95 × 83.
    const sofa = await page.evaluate(() => window.drafthouse.toScreen(200, 60, 240))
    await page.touchscreen.tap(sofa.x, sofa.y)
    await frames(page)
    expect(await page.evaluate(() => window.drafthouse.selectedItemId())).toBe('sample-sofa')
    const panel = page.locator('#item-panel')
    const text = panel.locator('#item-panel-measurements li')
    await expect(text.first()).toHaveText('Layout: Straight')
    await expect(text).toContainText(['Width (cm): 210', 'Depth (cm): 95', 'Height (cm): 83', 'Height of the seat (cm): 41.5'])
    await expect(panel.locator('input, button')).toHaveCount(0)
  })
})
