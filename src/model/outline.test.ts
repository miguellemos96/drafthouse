// A table's and a rug's outline (#240): chosen in the form and the panel, saved with the item, drawn by the
// template, and ignored by clashes, snapping and the selection outline, which use the item's rectangle.
import { describe, expect, it } from 'vitest'
import { findClashes, itemsClash } from './clashes.ts'
import { duplicateItem, setOutline } from './editItem.ts'
import { footprintOutline, footprints } from './footprint.ts'
import { addItem, newHome, updateItem } from './home.ts'
import type { Item } from './item.ts'
import { newItem } from './newItem.ts'
import { partsOf } from './placement.ts'
import { fromFile, toFile } from './saveFile.ts'
import { snapPosition } from './snap.ts'
import { OUTLINES, rugParts, tableParts, templates } from './templates.ts'

const table = (changes: Partial<Item> = {}): Item => ({
  id: 'table',
  name: 'Table',
  templateId: 'table',
  size: { width: 160, depth: 90, height: 75 },
  colour: '#8c8c8c',
  position: { x: 0, z: 0 },
  elevation: 0,
  rotation: 0,
  mount: 'floor',
  ...changes,
})

const rug = (changes: Partial<Item> = {}): Item =>
  table({ id: 'rug', name: 'Rug', templateId: 'rug', size: { width: 200, depth: 140, height: 1 }, ...changes })

describe('outlines', () => {
  it('lists square, rounded and oval, and only tables and rugs have them', () => {
    expect(OUTLINES).toEqual(['square', 'rounded', 'oval'])
    const outlined = Object.entries(templates).filter(([, t]) => 'outlines' in t && t.outlines).map(([id]) => id)
    expect(outlined.sort()).toEqual(['rug', 'table'])
  })

  it('draws a table and a rug with their outline, and square without one', () => {
    for (const outline of OUTLINES) {
      expect(partsOf(table({ outline }))).toEqual(tableParts(table().size, outline))
      expect(partsOf(rug({ outline }))).toEqual(rugParts(rug().size, outline))
    }
    expect(partsOf(table())).toEqual(tableParts(table().size, 'square'))
    expect(partsOf(table())[0].shape).toBe('box')
    expect(partsOf(table({ outline: 'oval' }))[0]).toMatchObject({ shape: 'roundedRect', cornerRadius: 45 })
    expect(partsOf(rug({ outline: 'rounded' }))[0]).toMatchObject({ shape: 'roundedRect', cornerRadius: 3 })
  })
})

describe('setOutline', () => {
  it('sets a rounded or oval outline, and square removes it', () => {
    expect(setOutline(table(), 'oval').outline).toBe('oval')
    expect(setOutline(rug({ outline: 'oval' }), 'rounded').outline).toBe('rounded')
    const square = setOutline(table({ outline: 'rounded' }), 'square')
    expect('outline' in square).toBe(false)
    expect(square).toEqual(table())
  })

  it('leaves an item that is not a table or a rug as it is', () => {
    const shelf = table({ templateId: 'shelf' })
    expect(setOutline(shelf, 'oval')).toBe(shelf)
  })

  it('is one change to the home, and a duplicate keeps it', () => {
    const home = addItem(newHome(), table())
    const next = updateItem(home, 'table', { outline: setOutline(table(), 'oval').outline })
    expect(next.versions[0].items[0].outline).toBe('oval')
    expect(duplicateItem(setOutline(table(), 'oval'), 'copy', { x: 1, z: 0 }).outline).toBe('oval')
  })
})

describe('a new item from the form', () => {
  const values = { name: 'Table', templateId: 'table', size: { width: 160, depth: 90, height: 75 }, colour: '#8c8c8c' }

  it('keeps a rounded or oval outline for a table or a rug, and stores none for square', () => {
    expect(newItem({ rooms: [] }, null, { ...values, outline: 'oval' }).outline).toBe('oval')
    expect(newItem({ rooms: [] }, null, { ...values, templateId: 'rug', outline: 'rounded' }).outline).toBe('rounded')
    expect('outline' in newItem({ rooms: [] }, null, { ...values, outline: 'square' })).toBe(false)
    expect('outline' in newItem({ rooms: [] }, null, values)).toBe(false)
  })

  it('stores no outline for another template', () => {
    expect('outline' in newItem({ rooms: [] }, null, { ...values, templateId: 'desk', outline: 'oval' })).toBe(false)
  })
})

describe('the save file', () => {
  const homeWith = (...items: Item[]) => items.reduce(addItem, newHome())

  it('saves the outline with the item and loads it back', () => {
    const home = homeWith(table({ outline: 'oval' }), rug({ outline: 'rounded' }))
    const read = fromFile(toFile(home))
    expect(read).toEqual({ ok: true, home })
    if (!read.ok) return
    expect(read.home.versions[0].items.map((i) => i.outline)).toEqual(['oval', 'rounded'])
  })

  it('loads an item without an outline as square', () => {
    const read = fromFile(toFile(homeWith(table())))
    expect(read.ok).toBe(true)
    if (!read.ok) return
    const [loaded] = read.home.versions[0].items
    expect(loaded.outline).toBeUndefined()
    expect(partsOf(loaded)[0].shape).toBe('box')
  })

  it('refuses an unknown outline', () => {
    const file = JSON.parse(toFile(homeWith(table())))
    file.versions[0].items[0].outline = 'star'
    expect(fromFile(JSON.stringify(file))).toEqual({ ok: false, error: 'not-a-home' })
  })
})

describe('clashes, snapping and the selection outline use the item rectangle whatever the outline', () => {
  // A chair whose footprint touches only the table's corner, outside an oval top's round end.
  const chair: Item = table({ id: 'chair', name: 'Chair', templateId: 'chair', size: { width: 20, depth: 20, height: 80 }, position: { x: 75, z: 40 } })

  it('an oval table still clashes with what overlaps its rectangle', () => {
    for (const outline of OUTLINES) {
      const t = table({ outline })
      expect(itemsClash(t, chair)).toBe(true)
      expect(findClashes({ rooms: [] }, [t, chair])).toEqual(findClashes({ rooms: [] }, [table(), chair]))
    }
  })

  it('the footprint and the selection outline are the rectangle', () => {
    for (const outline of OUTLINES) {
      expect(footprints(table({ outline }))).toEqual(footprints(table()))
      expect(footprintOutline(table({ outline }))).toEqual(footprintOutline(table()))
      expect(footprints(rug({ outline }))).toEqual(footprints(rug()))
    }
  })

  it('snaps an oval table to the same place as a square one', () => {
    const other = table({ id: 'other', position: { x: 300, z: 0 } })
    const raw = { x: 137, z: 3 }
    for (const outline of OUTLINES) {
      expect(snapPosition(table({ outline }), raw, [other], [])).toEqual(snapPosition(table(), raw, [other], []))
    }
    // The square table's edge meets the other's: 300 − 160 = 140.
    expect(snapPosition(table({ outline: 'oval' }), raw, [other], []).position.x).toBe(140)
  })
})
