import { describe, expect, it } from 'vitest'
import type { Item } from './item.ts'
import { baseOf, dropAt, fitsOn, moveWithStack, removeWithStack, stackAbove, stackedOn, supportAt, topOf } from './stacking.ts'

const item = (id: string, changes: Partial<Item> = {}): Item => ({
  id,
  name: id,
  templateId: 'box',
  size: { width: 20, depth: 20, height: 20 },
  colour: '#cccccc',
  position: { x: 0, z: 0 },
  elevation: 0,
  rotation: 0,
  mount: 'floor',
  ...changes,
})

// The sample table: 160 × 90 × 75 at (200, 100).
const table = item('table', { templateId: 'table', size: { width: 160, depth: 90, height: 75 }, position: { x: 200, z: 100 } })
const lamp = item('lamp', { templateId: 'lamp', size: { width: 20, depth: 20, height: 50 }, position: { x: 500, z: 500 } })
const sofa = item('sofa', { templateId: 'sofa', size: { width: 200, depth: 90, height: 83 }, position: { x: 500, z: 200 } })
const book = item('book', { size: { width: 30, depth: 20, height: 4 }, position: { x: 600, z: 600 } })

/** The lamp standing on the table at a point. */
const lampOnTable = (x = 200, z = 100): Item => ({ ...lamp, position: { x, z }, mount: 'on-item', elevation: 75 })

const byId = (items: Item[], id: string) => items.find((i) => i.id === id)!

describe('dropAt', () => {
  it('stands a 20 × 20 × 50 lamp dropped at the centre of a 75 cm table on its top', () => {
    const dropped = dropAt([table, lamp], lamp, { x: 200, z: 100 })
    expect(dropped.mount).toBe('on-item')
    expect(dropped.elevation).toBe(75)
    expect(dropped.position).toEqual({ x: 200, z: 100 })
  })

  it('keeps the lamp within the table top while its centre is over it', () => {
    // The table runs from x = 120 to 280; the lamp's 10 cm half width keeps its centre at 270 or less.
    const dropped = dropAt([table, lampOnTable()], lampOnTable(), { x: 278, z: 100 })
    expect(dropped).toMatchObject({ mount: 'on-item', elevation: 75, position: { x: 270, z: 100 } })
  })

  it('keeps the lamp within the top of a turned table', () => {
    const turned = { ...table, rotation: 90 } // now 90 wide along x and 160 deep along z
    const dropped = dropAt([turned, lamp], lamp, { x: 244, z: 100 })
    expect(dropped.mount).toBe('on-item')
    expect(dropped.position.x).toBeCloseTo(235)
    expect(dropped.position.z).toBeCloseTo(100)
  })

  it('puts the lamp on the floor once it is dragged past the table’s edge', () => {
    const dropped = dropAt([table, lampOnTable()], lampOnTable(), { x: 290, z: 100 })
    expect(dropped).toMatchObject({ mount: 'floor', elevation: 0, position: { x: 290, z: 100 } })
  })

  it('leaves a 200 × 90 sofa dropped on the table on the floor', () => {
    const dropped = dropAt([table, sofa], sofa, { x: 200, z: 100 })
    expect(dropped).toMatchObject({ mount: 'floor', elevation: 0, position: { x: 200, z: 100 } })
  })

  it('stacks more than one level deep: a lamp on a book on a table', () => {
    const bookOnTable = dropAt([table, book, lamp], book, { x: 200, z: 100 })
    expect(bookOnTable).toMatchObject({ mount: 'on-item', elevation: 75 })
    const items = [table, bookOnTable, lamp]
    const lampOnBook = dropAt(items, lamp, { x: 200, z: 100 })
    expect(lampOnBook).toMatchObject({ mount: 'on-item', elevation: 79 })
  })
})

describe('supportAt', () => {
  it('is the highest item under the point that the item fits on', () => {
    const coaster = item('coaster', { size: { width: 10, depth: 10, height: 1 }, position: { x: 200, z: 100 }, mount: 'on-item', elevation: 75 })
    // The lamp doesn't fit on the coaster, so it stands on the table.
    expect(supportAt([table, coaster, lamp], lamp, { x: 200, z: 100 })?.id).toBe('table')
    const bookOnTable = { ...book, position: { x: 200, z: 100 }, mount: 'on-item' as const, elevation: 75 }
    expect(supportAt([table, bookOnTable, lamp], lamp, { x: 200, z: 100 })?.id).toBe('book')
  })

  it('is never the item itself or anything stacked on it', () => {
    const bookOnTable = { ...book, position: { x: 200, z: 100 }, mount: 'on-item' as const, elevation: 75 }
    const lampOnBook = { ...lamp, position: { x: 200, z: 100 }, mount: 'on-item' as const, elevation: 79 }
    // The book dragged over its own spot can't stand on the lamp standing on it.
    expect(supportAt([table, bookOnTable, lampOnBook], bookOnTable, { x: 200, z: 100 })?.id).toBe('table')
  })

  it('is never a ceiling item', () => {
    const pendant = item('pendant', { size: { width: 100, depth: 100, height: 20 }, position: { x: 500, z: 500 }, mount: 'ceiling', elevation: 230 })
    expect(supportAt([pendant, lamp], lamp, { x: 500, z: 500 })).toBeUndefined()
  })

  it('is undefined over the bare floor', () => {
    expect(supportAt([table, lamp], lamp, { x: 0, z: 0 })).toBeUndefined()
  })
})

describe('fitsOn', () => {
  it('compares the footprint as turned against the base', () => {
    const long = item('long', { size: { width: 100, depth: 10, height: 10 } })
    expect(fitsOn(long, table)).toBe(true)
    expect(fitsOn({ ...long, rotation: 90 }, table)).toBe(false) // 100 along the table's 90 cm depth
    expect(fitsOn(sofa, table)).toBe(false)
  })
})

describe('baseOf, stackedOn and stackAbove', () => {
  const bookOnTable = { ...book, position: { x: 180, z: 100 }, mount: 'on-item' as const, elevation: 75 }
  const lampOnBook = { ...lamp, position: { x: 180, z: 100 }, mount: 'on-item' as const, elevation: 79 }
  const items = [table, bookOnTable, lampOnBook, sofa]

  it('finds what an item stands on from its mount, elevation and position', () => {
    expect(baseOf(items, lampOnBook)?.id).toBe('book')
    expect(baseOf(items, bookOnTable)?.id).toBe('table')
    expect(baseOf(items, table)).toBeUndefined()
    // On-item but not at the table's top: it stands on nothing.
    expect(baseOf([table, { ...lamp, position: { x: 200, z: 100 }, mount: 'on-item', elevation: 0 }], lamp)).toBeUndefined()
  })

  it('lists the stack one level up, and at every level', () => {
    expect(stackedOn(items, table).map((i) => i.id)).toEqual(['book'])
    expect(stackAbove(items, table).map((i) => i.id)).toEqual(['book', 'lamp'])
    expect(stackAbove(items, sofa)).toEqual([])
  })

  it('gives the top of an item', () => {
    expect(topOf(bookOnTable)).toBe(79)
  })
})

describe('moveWithStack', () => {
  it('moves the lamp 100 cm when the table moves 100 cm', () => {
    const items = moveWithStack([table, lampOnTable(210, 90)], { ...table, position: { x: 300, z: 100 } })
    expect(byId(items, 'table').position).toEqual({ x: 300, z: 100 })
    expect(byId(items, 'lamp')).toMatchObject({ position: { x: 310, z: 90 }, elevation: 75, mount: 'on-item' })
  })

  it('turns the stack with the base, keeping its place and rotation on it', () => {
    const items = moveWithStack([table, { ...lampOnTable(250, 100), rotation: 10 }], { ...table, rotation: 90 })
    const moved = byId(items, 'lamp')
    // 50 cm along the table's width; the table turned 90° now has its width along -z.
    expect(moved.position.x).toBeCloseTo(200)
    expect(moved.position.z).toBeCloseTo(50)
    expect(moved.rotation).toBe(100)
  })

  it('carries every level of the stack, and raises it with the base’s top', () => {
    const bookOnTable = { ...book, position: { x: 200, z: 100 }, mount: 'on-item' as const, elevation: 75 }
    const lampOnBook = { ...lamp, position: { x: 200, z: 100 }, mount: 'on-item' as const, elevation: 79 }
    const items = moveWithStack([table, bookOnTable, lampOnBook], { ...table, position: { x: 250, z: 150 }, size: { ...table.size, height: 80 } })
    expect(byId(items, 'book')).toMatchObject({ position: { x: 250, z: 150 }, elevation: 80 })
    expect(byId(items, 'lamp')).toMatchObject({ position: { x: 250, z: 150 }, elevation: 84 })
  })

  it('leaves the other items alone', () => {
    const items = moveWithStack([table, lampOnTable(), sofa], { ...table, position: { x: 300, z: 100 } })
    expect(byId(items, 'sofa')).toBe(sofa)
  })
})

describe('removeWithStack', () => {
  it('puts what stood on the deleted base on the floor where it was', () => {
    const items = removeWithStack([table, lampOnTable(210, 90), sofa], 'table')
    expect(items.map((i) => i.id)).toEqual(['lamp', 'sofa'])
    expect(byId(items, 'lamp')).toMatchObject({ position: { x: 210, z: 90 }, mount: 'floor', elevation: 0 })
  })

  it('keeps the upper levels on what they stood on', () => {
    const bookOnTable = { ...book, position: { x: 200, z: 100 }, mount: 'on-item' as const, elevation: 75 }
    const lampOnBook = { ...lamp, position: { x: 200, z: 100 }, mount: 'on-item' as const, elevation: 79 }
    const items = removeWithStack([table, bookOnTable, lampOnBook], 'table')
    expect(byId(items, 'book')).toMatchObject({ mount: 'floor', elevation: 0 })
    expect(byId(items, 'lamp')).toMatchObject({ mount: 'on-item', elevation: 4 })
  })

  it('keeps an item on its own stack when another stack comes down past its height (#386)', () => {
    const on = (id: string, x: number, width: number, height: number, elevation: number) =>
      item(id, { size: { width, depth: 20, height }, position: { x, z: 0 }, mount: 'on-item', elevation })
    const bench = item('bench', { size: { width: 120, depth: 20, height: 20 } })
    // The board comes down with the crate to a top of 30, which is where the cup stood on the tin.
    const items = removeWithStack([on('board', 0, 120, 10, 40), bench, on('crate', 0, 20, 20, 20), on('tin', 25, 20, 10, 20), on('cup', 25, 10, 10, 30)], 'bench')
    expect(items.map((i) => [i.id, i.elevation])).toEqual([['board', 20], ['crate', 0], ['tin', 0], ['cup', 10]])
  })
})

describe('stacking on an L-shaped sofa', () => {
  // The KIVIK sofa, chaise-left, 83 high, at (0, 0): the main seat x −140…140, z −81.5…13.5 and the chaise x −140…−50, z −81.5…81.5.
  const kivik = item('kivik', {
    templateId: 'sofa',
    size: { width: 280, depth: 163, height: 83 },
    layout: 'chaise-left',
    measurements: { width: 280, depth: 95, height: 83, seatHeight: 45, seatDepth: 60, armWidth: 24, armHeight: 62, chaiseWidth: 90, chaiseDepth: 163 },
  })
  const cushion = item('cushion', { size: { width: 40, depth: 40, height: 15 }, position: { x: 500, z: 500 } })

  it('a cushion dropped on the main seat or the chaise stands on the sofa', () => {
    expect(dropAt([kivik, cushion], cushion, { x: 60, z: -30 })).toMatchObject({ mount: 'on-item', elevation: 83, position: { x: 60, z: -30 } })
    expect(dropAt([kivik, cushion], cushion, { x: -95, z: 50 })).toMatchObject({ mount: 'on-item', elevation: 83, position: { x: -95, z: 50 } })
  })

  it('a cushion dropped in the empty corner of the L stands on the floor', () => {
    expect(supportAt([kivik, cushion], cushion, { x: 60, z: 50 })).toBeUndefined()
    expect(dropAt([kivik, cushion], cushion, { x: 60, z: 50 })).toMatchObject({ mount: 'floor', elevation: 0, position: { x: 60, z: 50 } })
  })

  it('a cushion over the edge of the chaise is kept within the chaise, not pushed into the empty corner', () => {
    // Its centre on the chaise's inner side: it would stick 20 cm into the empty corner, so it moves 20 cm onto the chaise.
    expect(dropAt([kivik, cushion], cushion, { x: -50, z: 50 }).position).toEqual({ x: -70, z: 50 })
  })

  it('what stands over the empty corner does not stand on the sofa', () => {
    const onCorner = { ...cushion, position: { x: 60, z: 50 }, mount: 'on-item' as const, elevation: 83 }
    expect(baseOf([kivik, onCorner], onCorner)).toBeUndefined()
    const onChaise = { ...onCorner, position: { x: -95, z: 50 } }
    expect(baseOf([kivik, onChaise], onChaise)?.id).toBe('kivik')
  })

  it('turned 90°, the chaise and the empty corner turn with it', () => {
    // Item-space (x, z) lands at (z, −x) on the floor.
    const turned = { ...kivik, rotation: 90 }
    expect(supportAt([turned, cushion], cushion, { x: 50, z: 95 })?.id).toBe('kivik')
    expect(supportAt([turned, cushion], cushion, { x: 50, z: -60 })).toBeUndefined()
  })
})
