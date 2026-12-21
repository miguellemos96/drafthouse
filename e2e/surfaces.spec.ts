import { test, expect } from '@playwright/test'

// Code-made textures (#118): the sample table is wood and the sofa is fabric. A close look at both.
// The sample home: the table is 160 × 90 × 75 at (200, 100); the sofa at (200, 240).

const frames = (page: import('@playwright/test').Page) =>
  page.evaluate(() => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))))

test('the table shows wood grain up close', async ({ page }) => {
  await page.goto('/')
  await page.waitForFunction(() => window.drafthouse !== undefined)
  await page.evaluate(() => {
    const { camera, controls } = window.drafthouse.rig
    controls.target.set(200, 50, 170)
    camera.position.set(330, 190, 380)
    controls.update()
  })
  await frames(page)
  await frames(page)
  await page.screenshot({ path: 'test-results/surfaces.png' })

  // A patch of the tabletop: grain makes many shades of the table's colour, where a plain top is one flat shade.
  const centre = await page.evaluate(() => window.drafthouse.toScreen(200, 75, 100))
  const shot = await page.screenshot({ clip: { x: centre.x - 40, y: centre.y - 10, width: 80, height: 20 } })
  const shades = await page.evaluate(async (base64) => {
    const img = new Image()
    img.src = `data:image/png;base64,${base64}`
    await img.decode()
    const c = document.createElement('canvas')
    c.width = img.width
    c.height = img.height
    const g = c.getContext('2d')!
    g.drawImage(img, 0, 0)
    const { data } = g.getImageData(0, 0, c.width, c.height)
    const seen = new Set<number>()
    for (let i = 0; i < data.length; i += 4) seen.add((data[i] << 16) | (data[i + 1] << 8) | data[i + 2])
    return seen.size
  }, shot.toString('base64'))
  expect(shades).toBeGreaterThan(5)
})
