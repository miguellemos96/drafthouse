import { test, expect, devices, type Page } from '@playwright/test'

// The computer asks for light: the app still opens dark, because it never follows that setting.
test.use({ colorScheme: 'light' })

const DARK_VIEW = 'rgb(57, 59, 64)' // --color-view, dark
const LIGHT_VIEW = 'rgb(223, 226, 231)' // --color-view, light

const ready = async (page: Page) => {
  await page.goto('/')
  await page.waitForFunction(() => window.drafthouse?.rig !== undefined)
}

const theme = (page: Page) => page.evaluate(() => document.documentElement.dataset.theme)
const viewBackground = (page: Page) => page.locator('#view').evaluate((view) => getComputedStyle(view).backgroundColor)

test('opens dark even when the computer prefers light', async ({ page }) => {
  await ready(page)
  expect(await page.evaluate(() => matchMedia('(prefers-color-scheme: light)').matches)).toBe(true)
  expect(await theme(page)).toBe('dark')
  expect(await viewBackground(page)).toBe(DARK_VIEW)
})

test('View > Theme switches to light, the 3D view follows, and the choice is remembered', async ({ page }) => {
  await ready(page)
  await page.getByRole('button', { name: 'View', exact: true }).click()
  const menu = page.getByRole('menu')
  await expect(menu).toBeVisible()
  await expect(menu.getByRole('menuitemradio', { name: 'Dark', exact: true })).toHaveAttribute('aria-checked', 'true')
  await menu.getByRole('menuitemradio', { name: 'Light', exact: true }).click()
  await expect(menu).toBeHidden()
  expect(await theme(page)).toBe('light')
  expect(await viewBackground(page)).toBe(LIGHT_VIEW)
  // The canvas over the view is see-through, so the view's background is what shows.
  expect(await page.locator('#view canvas').evaluate((canvas) => getComputedStyle(canvas).backgroundColor)).toBe('rgba(0, 0, 0, 0)')
  await page.screenshot({ path: 'test-results/app-light.png' })

  await page.reload()
  await page.waitForFunction(() => window.drafthouse?.rig !== undefined)
  expect(await theme(page)).toBe('light')
  await page.getByRole('button', { name: 'View', exact: true }).click()
  await expect(page.getByRole('menuitemradio', { name: 'Light', exact: true })).toHaveAttribute('aria-checked', 'true')
})

test('Settings switches the theme back to dark, and the View menu agrees', async ({ page }) => {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('seeded')) {
      localStorage.setItem('drafthouse.theme', 'light')
      sessionStorage.setItem('seeded', '1')
    }
  })
  await ready(page)
  expect(await theme(page)).toBe('light')
  await page.getByRole('button', { name: 'Settings', exact: true }).click()
  const settings = page.getByRole('dialog', { name: 'Settings', exact: true })
  await expect(settings).toBeVisible()
  await settings.getByLabel('Theme').selectOption('dark')
  expect(await theme(page)).toBe('dark')
  expect(await viewBackground(page)).toBe(DARK_VIEW)
  await page.getByRole('button', { name: 'View', exact: true }).click()
  await expect(settings).toBeHidden()
  await expect(page.getByRole('menuitemradio', { name: 'Dark', exact: true })).toHaveAttribute('aria-checked', 'true')

  await page.reload()
  await page.waitForFunction(() => window.drafthouse?.rig !== undefined)
  expect(await theme(page)).toBe('dark')
})

test('the menu and Settings close on Esc and on a click outside, and work from the keyboard', async ({ page }) => {
  await ready(page)
  const view = page.getByRole('button', { name: 'View', exact: true })
  await view.click()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('menu')).toBeHidden()
  await expect(view).toBeFocused()

  await page.getByRole('button', { name: 'Settings', exact: true }).click()
  await page.mouse.click(400, 600)
  await expect(page.getByRole('dialog', { name: 'Settings', exact: true })).toBeHidden()

  // Keyboard only: open the menu, move to Light, choose it.
  await view.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('menuitemradio', { name: 'Dark', exact: true })).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await expect(page.getByRole('menuitemradio', { name: 'Light', exact: true })).toBeFocused()
  await page.keyboard.press('Enter')
  expect(await theme(page)).toBe('light')
  await expect(view).toBeFocused()
})

test('the menu and Settings show in Spanish and Portuguese', async ({ page }) => {
  await ready(page)
  await page.locator('#language').selectOption('es')
  await page.getByRole('button', { name: 'Ver', exact: true }).click()
  await expect(page.getByRole('menuitemradio', { name: 'Claro', exact: true })).toBeVisible()
  await expect(page.getByRole('menuitemradio', { name: 'Oscuro', exact: true })).toBeVisible()
  await page.keyboard.press('Escape')
  await page.locator('#language').selectOption('pt')
  await page.getByRole('button', { name: 'Definições', exact: true }).click()
  await expect(page.getByRole('dialog', { name: 'Definições', exact: true }).getByLabel('Tema')).toBeVisible()
})

test.describe('on a Pixel 7', () => {
  const { viewport, userAgent, deviceScaleFactor, isMobile, hasTouch } = devices['Pixel 7']
  test.use({ viewport, userAgent, deviceScaleFactor, isMobile, hasTouch })

  test('the top row keeps Export and the language: no View menu or Settings, and the dark theme', async ({ page }) => {
    await ready(page)
    await expect(page.locator('#app-menus')).toHaveCount(0)
    await expect(page.getByRole('button', { name: 'Export', exact: true })).toBeVisible()
    await expect(page.locator('#language')).toBeVisible()
    expect(await theme(page)).toBe('dark')
  })
})
