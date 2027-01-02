// What a stack costs to walk (#386), counted rather than timed, so a slow machine can't change the result.
// The unit is one look at a footprint, which is what finding the item under another one spends its time on.
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Item } from './item.ts'
import { IMPORT_LIMITS } from './saveFile.ts'
import { removeWithStack, stackAbove } from './stacking.ts'

const work = vi.hoisted(() => ({ looks: 0 }))
vi.mock('./footprint.ts', async (original) => {
  const footprint = await original<typeof import('./footprint.ts')>()
  return {
    ...footprint,
    localFootprint: (item: Item) => {
      work.looks++
      return footprint.localFootprint(item)
    },
  }
})

const COUNT = IMPORT_LIMITS.itemsPerVersion
/** Each item compared once with every item. */
const ONE_PASS = COUNT * COUNT

const box = (i: number, changes: Partial<Item> = {}): Item => ({
  id: `box-${i}`,
  name: 'Box',
  templateId: 'box',
  size: { width: 20, depth: 20, height: 0 },
  colour: '#888888',
  position: { x: 0, z: 0 },
  elevation: 0,
  rotation: 0,
  mount: i === 0 ? 'floor' : 'on-item',
  ...changes,
})
const boxes = (make: (i: number) => Item) => Array.from({ length: COUNT }, (_, i) => make(i))
const ids = (items: Item[]) => items.map((item) => item.id)

beforeEach(() => {
  work.looks = 0
})

describe('a stack of as many items as Import accepts', () => {
  // Boxes without height, each with its centre over the edge of the one before.
  const chain = boxes((i) => box(i, { position: { x: i * 10, z: 0 } }))

  it('a chain, each on the one before, is walked in one pass', () => {
    expect(ids(stackAbove(chain, chain[0]))).toEqual(ids(chain.slice(1)))
    expect(work.looks).toBeLessThanOrEqual(ONE_PASS)
  })

  it('deleting the bottom of a chain takes one pass', () => {
    const left = removeWithStack(chain, 'box-0')
    expect(ids(left)).toEqual(ids(chain.slice(1)))
    expect(left[0].mount).toBe('floor')
    expect(work.looks).toBeLessThanOrEqual(ONE_PASS)
  })

  it('deleting an item that all the others stand on takes one pass', () => {
    // Side by side and as flat as the table's top, with the table last: each one looks at all the others before it finds the table.
    const table = box(0, { size: { width: 400, depth: 400, height: 75 } })
    const flat = boxes((i) => box(i, { size: { width: 0.5, depth: 0.5, height: 0 }, position: { x: i - COUNT / 2, z: 0 }, elevation: 75 })).slice(1)
    const items = [...flat, table]
    const left = removeWithStack(items, table.id)
    expect(left).toEqual(flat.map((item) => ({ ...item, mount: 'floor', elevation: 0 })))
    expect(work.looks).toBeLessThanOrEqual(ONE_PASS)
  })
})
