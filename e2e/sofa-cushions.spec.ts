import { test, expect } from '@playwright/test'
import type { Item } from '../src/model/item.ts'

// Sofas and armchairs with a base and separate, crowned seat and back cushions (#155), for a look at them.

const item = (id: string, x: number, z: number, changes: Partial<Item> = {}): Item => ({
  id, name: id, templateId: 'sofa', size: { width: 210, depth: 95, height: 83 }, colour: '#b9a48a', position: { x, z }, elevation: 0, rotation: 0, mount: 'floor', ...changes,
})
const common = { depth: 95, height: 83, seatDepth: 75 }
const blue = { colour: '#5b7083' }
const ITEMS: Item[] = [
  item('straight', 130, 90),
  item('armchair', 320, 90, { templateId: 'armchair', size: { width: 80, depth: 85, height: 80 }, ...blue }),
  item('chaise', 550, 120, { layout: 'chaise-left', size: { width: 280, depth: 163, height: 83 }, measurements: { ...common, width: 280, chaiseDepth: 163 } }),
  item('corner', 150, 390, { layout: 'corner-left', size: { width: 260, depth: 220, height: 83 }, measurements: { ...common, width: 260, cornerLength: 220 }, ...blue }),
  item('behind', 420, 430, { rotation: 180 }),
  item('classic', 640, 400, { style: 'classic', ...blue }),
]

test('sofas and an armchair have a base with separate seat and back cushions', async ({ page }, testInfo) => {
  const errors: Error[] = []
  page.on('pageerror', (e) => errors.push(e))
  await page.goto('/')
  await page.waitForFunction(() => window.drafthouse !== undefined)
  const shoot = async (name: string, camera: [number, number, number], target: [number, number, number]) => {
    await page.evaluate(
      ({ camera, target }) => {
        const { rig } = window.drafthouse
        rig.camera.position.set(...camera)
        rig.controls.target.set(...target)
        rig.controls.update()
        // The view only, without the panels over it.
        document.querySelectorAll<HTMLElement>('body > :not(#view)').forEach((el) => (el.style.visibility = 'hidden'))
      },
      { camera, target },
    )
    await page.evaluate(() => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))))
    const path = `test-results/sofa-cushions-${name}.png`
    await page.screenshot({ path })
    await testInfo.attach(name, { path, contentType: 'image/png' })
  }
  await page.evaluate((items) => {
    const { store } = window.drafthouse
    const home = store.get()
    const room = { id: 'show', name: 'Show', height: 20, corners: [{ x: 0, y: 0 }, { x: 780, y: 0 }, { x: 780, y: 540 }, { x: 0, y: 540 }] }
    store.set({ ...home, plan: { rooms: [room] }, versions: home.versions.map((v) => ({ ...v, items })) })
  }, ITEMS)
  expect(await page.evaluate(() => window.drafthouse.shownItemIds())).toEqual(ITEMS.map((i) => i.id))

  await shoot('all', [390, 420, 900], [390, 20, 250])
  await shoot('corner', [330, 210, 660], [150, 40, 380])
  await shoot('chaise', [480, 190, 400], [550, 40, 110])
  await shoot('behind', [-260, 230, 40], [130, 40, 300])
  expect(errors).toEqual([])
})
