import { test, expect, type Page } from '@playwright/test'

// `vite preview` sends the server's security headers (vite.config.ts), so this runs the built app
// under the same Content Security Policy as production (#132). The shop is stubbed with page.route.
const PHOTO_URL = 'https://shop.example/photo.png'
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64')

const load = (page: Page, url: string) =>
  page.evaluate(
    (src) =>
      new Promise<boolean>((done) => {
        const img = new Image()
        img.onload = () => done(true)
        img.onerror = () => done(false)
        img.src = src
      }),
    url,
  )

test('the app runs under its CSP with no violations, and shop photos still load', async ({ page }) => {
  await page.addInitScript(() => {
    const seen: string[] = []
    ;(window as unknown as { cspViolations: string[] }).cspViolations = seen
    document.addEventListener('securitypolicyviolation', (e) => seen.push(`${e.violatedDirective} ${e.blockedURI}`))
  })
  await page.route(PHOTO_URL, (route) => route.fulfill({ status: 200, contentType: 'image/png', body: PNG }))
  await page.route('http://shop.example/photo.png', (route) => route.fulfill({ status: 200, contentType: 'image/png', body: PNG }))

  const response = await page.goto('/')
  const headers = response!.headers()
  expect(headers['content-security-policy']).toContain("frame-ancestors 'none'")
  expect(headers['x-content-type-options']).toBe('nosniff')
  expect(headers['referrer-policy']).toBe('no-referrer')
  expect(headers['permissions-policy']).toContain('camera=()')

  await page.waitForFunction(() => window.drafthouse?.rig !== undefined)
  await expect(page.locator('#view canvas')).toBeVisible()
  expect(await page.evaluate(() => (window as unknown as { cspViolations: string[] }).cspViolations)).toEqual([])

  // A thumbnail over https loads; a plain-http image is blocked by img-src.
  expect(await load(page, PHOTO_URL)).toBe(true)
  expect(await load(page, 'http://shop.example/photo.png')).toBe(false)
  expect(await page.evaluate(() => (window as unknown as { cspViolations: string[] }).cspViolations)).toEqual([
    'img-src http://shop.example/photo.png',
  ])
})
