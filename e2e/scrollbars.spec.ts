import { test, expect, type Page } from '@playwright/test'

// Headless Chromium hides scrollbars unless told not to.
test.use({ launchOptions: { ignoreDefaultArgs: ['--hide-scrollbars'] } })

// The scrollbar's look is read from screenshot pixels: Chromium draws ::-webkit-scrollbar parts, which no API reports.
const THUMB = [0x55, 0x59, 0x5f]
const THUMB_HOVER = [0x7d, 0x82, 0x8a]

const ready = async (page: Page) => {
  await page.goto('/')
  await page.waitForFunction(() => window.drafthouse?.rig !== undefined)
}

/** The colours of a one-pixel-wide column of the page, top to bottom. */
const column = async (page: Page, x: number, y0: number, y1: number): Promise<number[][]> => {
  const png = await page.screenshot({ clip: { x, y: y0, width: 1, height: y1 - y0 } })
  return page.evaluate(async (b64) => {
    const img = new Image()
    img.src = 'data:image/png;base64,' + b64
    await img.decode()
    const canvas = document.createElement('canvas')
    canvas.width = img.width
    canvas.height = img.height
    const ctx = canvas.getContext('2d')!
    ctx.drawImage(img, 0, 0)
    const data = ctx.getImageData(0, 0, img.width, img.height).data
    const out: number[][] = []
    for (let i = 0; i < data.length; i += 4 * img.width) out.push([data[i], data[i + 1], data[i + 2]])
    return out
  }, png.toString('base64'))
}

const near = (a: number[], b: number[]) => a.every((c, i) => Math.abs(c - b[i]) <= 3)

test('a scrolling panel shows a thin, token-coloured scrollbar on a see-through track, brighter under the pointer', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 480 })
  await ready(page)
  await page.getByRole('button', { name: 'Add item' }).click()
  const form = page.locator('#item-form')
  await expect(form).toBeVisible()
  const box = (await form.boundingBox())!
  const scroll = await form.evaluate((el) => ({ scrollHeight: el.scrollHeight, clientHeight: el.clientHeight, clientWidth: el.clientWidth, borderLeft: el.clientLeft }))
  expect(scroll.scrollHeight).toBeGreaterThan(scroll.clientHeight)

  // The bar sits between the content box and the right border: 8 px wide.
  const barX0 = box.x + scroll.borderLeft + scroll.clientWidth
  const barWidth = box.width - scroll.borderLeft * 2 - scroll.clientWidth
  expect(barWidth).toBe(8)

  await page.mouse.move(5, 5) // away from the form
  const idle = await column(page, Math.round(barX0 + 4), Math.round(box.y + 2), Math.round(box.y + box.height - 2))
  expect(idle.some((p) => near(p, THUMB))).toBe(true)
  // The track is see-through: below the thumb, the panel's own surface shows.
  const surface = await form.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--color-surface').trim())
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(surface.slice(i, i + 2), 16))
  expect(near(idle[idle.length - 4], [r, g, b])).toBe(true)
  // Rounded: the thumb's top corner pixels are not thumb coloured, its middle is.
  const firstThumbRow = idle.findIndex((p) => near(p, THUMB))
  const corner = await column(page, Math.round(barX0), Math.round(box.y + 2 + firstThumbRow), Math.round(box.y + 3 + firstThumbRow))
  expect(near(corner[0], THUMB)).toBe(false)

  // Brighter with the pointer on the thumb.
  await page.mouse.move(barX0 + 4, box.y + 2 + firstThumbRow + 10)
  const hovered = await column(page, Math.round(barX0 + 4), Math.round(box.y + 2), Math.round(box.y + box.height - 2))
  expect(hovered.some((p) => near(p, THUMB_HOVER))).toBe(true)
  await page.screenshot({ path: 'test-results/scrollbars.png' })
})

test('a one-row strip has no vertical scrollbar and the mouse wheel scrolls it sideways', async ({ page }) => {
  await ready(page)
  // No strip ships yet (the catalog drawer comes later), so the test builds one from the strip class.
  await page.evaluate(() => {
    const strip = document.createElement('div')
    strip.className = 'strip'
    strip.id = 'test-strip'
    Object.assign(strip.style, { position: 'fixed', left: '300px', bottom: '80px', width: '500px', height: '90px', zIndex: '5', gap: '8px' })
    for (let i = 0; i < 20; i++) {
      const card = document.createElement('div')
      Object.assign(card.style, { width: '100px', height: '120px', background: 'var(--color-surface-raised)' })
      card.textContent = `Card ${i + 1}`
      strip.append(card)
    }
    document.body.append(strip)
  })
  const strip = page.locator('#test-strip')
  const before = await strip.evaluate((el) => ({ overflowY: getComputedStyle(el).overflowY, scrollTop: el.scrollTop, scrollLeft: el.scrollLeft, verticalBar: (el as HTMLElement).offsetWidth - el.clientWidth }))
  expect(before.overflowY).toBe('hidden')
  expect(before.verticalBar).toBe(0)
  expect(before.scrollLeft).toBe(0)

  await strip.hover()
  await page.mouse.wheel(0, 200)
  await expect.poll(() => strip.evaluate((el) => el.scrollLeft)).toBe(200)
  expect(await strip.evaluate((el) => el.scrollTop)).toBe(0)

  await page.mouse.wheel(0, -120)
  await expect.poll(() => strip.evaluate((el) => el.scrollLeft)).toBe(80)
  await page.screenshot({ path: 'test-results/strip.png' })
})
