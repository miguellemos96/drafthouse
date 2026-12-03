import { test, expect, type Page } from '@playwright/test'

// Two tabs of one browser share the saved home. A save in one tab reloads the other,
// so neither saves an old copy over the other's changes. See issue #78.

const open = async (page: Page) => {
  await page.goto('/')
  await page.waitForFunction(() => window.drafthouse !== undefined)
}

/** Adds a copy of the sample sofa, with id `extra-sofa`, to the current version. */
const addSofa = (page: Page) =>
  page.evaluate(() => {
    const home = window.drafthouse.store.get()
    const version = home.versions.find((v) => v.id === home.currentVersionId)!
    const sofa = version.items.find((item) => item.id === 'sample-sofa')!
    const items = [...version.items, { ...sofa, id: 'extra-sofa' }]
    window.drafthouse.store.set({ ...home, versions: home.versions.map((v) => (v === version ? { ...v, items } : v)) })
  })

const renameLiving = (page: Page, name: string) =>
  page.evaluate((name) => {
    const home = window.drafthouse.store.get()
    const rooms = home.plan.rooms.map((room) => (room.id === 'living' ? { ...room, name } : room))
    window.drafthouse.store.set({ ...home, plan: { ...home.plan, rooms } })
  }, name)

const itemIds = (page: Page) =>
  page.evaluate(() => {
    const home = window.drafthouse.store.get()
    return home.versions.find((v) => v.id === home.currentVersionId)!.items.map((item) => item.id)
  })

/** `read(page)`, or undefined while the page is reloading. */
const settled = async <T>(page: Page, read: (page: Page) => Promise<T>): Promise<T | undefined> => {
  try {
    await page.waitForFunction(() => window.drafthouse !== undefined)
    return await read(page)
  } catch {
    return undefined
  }
}

const livingName = (page: Page) =>
  page.evaluate(() => window.drafthouse.store.get().plan.rooms.find((room) => room.id === 'living')!.name)

test('changes made in two tabs both survive a reload', async ({ context }) => {
  const a = await context.newPage()
  const b = await context.newPage()
  await open(a)
  await open(b)

  // A marker in tab A shows whether tab A reloaded.
  await a.evaluate(() => ((window as unknown as { marker: boolean }).marker = true))
  await addSofa(a)

  // Tab B shows the sofa without a manual reload.
  await expect.poll(() => settled(b, itemIds)).toContain('extra-sofa')

  // A change in tab A did not reload tab A itself.
  expect(await a.evaluate(() => (window as unknown as { marker?: boolean }).marker)).toBe(true)

  await renameLiving(b, 'Lounge')

  // Tab A follows tab B's save too; after a reload it still has both changes.
  await expect.poll(() => settled(a, livingName)).toBe('Lounge')
  await a.reload()
  await a.waitForFunction(() => window.drafthouse !== undefined)
  expect(await itemIds(a)).toContain('extra-sofa')
  expect(await livingName(a)).toBe('Lounge')
})
