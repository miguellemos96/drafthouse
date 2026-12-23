// Editing the home reuses the GPU's shader programs and frees the old home's buffers (#284).
// These tests count WebGL calls, never time: CI draws in software.
import { test, expect, type Page } from '@playwright/test'

declare global {
  interface Window {
    glCalls: { linkProgram: number; createBuffer: number; deleteBuffer: number }
  }
}

const count = (page: Page) => page.evaluate(() => window.drafthouse.frames)
const links = (page: Page) => page.evaluate(() => window.glCalls.linkProgram)
/** The buffers the GPU holds now. */
const buffers = (page: Page) => page.evaluate(() => window.glCalls.createBuffer - window.glCalls.deleteBuffer)

/** Waits until no frame has been drawn for a while: the camera has settled. */
const settled = async (page: Page) => {
  let last = -1
  await expect
    .poll(
      async () => {
        const now = await count(page)
        const same = now === last
        last = now
        return same
      },
      { intervals: [300], timeout: 15_000 },
    )
    .toBe(true)
}

/** Moves the living room's first corner to each `x` in turn, all before one frame, and waits for that frame. */
const moveCorner = async (page: Page, ...xs: number[]) => {
  const before = await page.evaluate((xs) => {
    const { store, frames } = window.drafthouse
    for (const x of xs) {
      const home = store.get()
      const rooms = home.plan.rooms.map((room) => (room.id === 'living' ? { ...room, corners: [{ x, y: 0 }, ...room.corners.slice(1)] } : room))
      store.set({ ...home, plan: { ...home.plan, rooms } })
    }
    return frames
  }, xs)
  await expect.poll(() => count(page)).toBeGreaterThan(before)
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.glCalls = { linkProgram: 0, createBuffer: 0, deleteBuffer: 0 }
    const gl = WebGL2RenderingContext.prototype
    const { linkProgram, createBuffer, deleteBuffer } = gl
    gl.linkProgram = function (program) {
      window.glCalls.linkProgram += 1
      linkProgram.call(this, program)
    }
    gl.createBuffer = function () {
      window.glCalls.createBuffer += 1
      return createBuffer.call(this)
    }
    gl.deleteBuffer = function (buffer) {
      window.glCalls.deleteBuffer += 1
      deleteBuffer.call(this, buffer)
    }
  })
  await page.goto('/')
  await page.waitForFunction(() => window.drafthouse?.frames > 0)
  await settled(page)
})

test('moving a room corner links no shader programs', async ({ page }) => {
  const before = await links(page)
  expect(before).toBeGreaterThan(0) // the counter works
  await moveCorner(page, 1)
  expect(await links(page)).toBe(before)
})

test('edits leave no buffers behind, even several before one frame', async ({ page }) => {
  await moveCorner(page, 1)
  const first = await buffers(page)
  expect(first).toBeGreaterThan(0) // the counter works
  for (let x = 2; x <= 11; x++) await moveCorner(page, x)
  expect(await buffers(page)).toBe(first)

  await moveCorner(page, 12, 13, 14)
  expect(await buffers(page)).toBe(first)
})
