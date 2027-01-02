// Dropping a catalog card into the home (#105).
import { describe, expect, it } from 'vitest'
import type { Item } from './item.ts'
import { placeNew } from './placeNew.ts'
import { WALL_THICKNESS, wallsOf } from './plan.ts'
import { sampleHome, sampleItems } from './sample.ts'

// The living room runs from (0, 0) to (400, 300), 250 high; its table, 160 × 90 × 75, stands at (200, 100).
const plan = sampleHome()
const items = sampleItems()
const wallAt = (x: number) => wallsOf(plan).find((w) => w.a.x === x && w.b.x === x)!
const FACE = WALL_THICKNESS / 2

const item = (changes: Partial<Item> = {}): Item => ({
  id: 'new', name: 'New', templateId: 'box', size: { width: 50, depth: 40, height: 50 }, colour: '#8c8c8c',
  position: { x: 0, z: 0 }, elevation: 0, rotation: 0, mount: 'floor', ...changes,
})
const panel = item({ templateId: 'wall-panel', mount: 'wall', size: { width: 60, depth: 4, height: 80 } })

describe('placeNew', () => {
  it('stands a floor item on the floor at the drop point', () => {
    expect(placeNew(plan, items, item(), { point: { x: 40, z: 200 } })).toMatchObject({ position: { x: 40, z: 200 }, elevation: 0, mount: 'floor', rotation: 0 })
  })

  it('stands an item on the one under the point when it fits, and on the floor when it does not', () => {
    const point = { x: 200, z: 100 }
    expect(placeNew(plan, items, item(), { point })).toMatchObject({ position: point, elevation: 75, mount: 'on-item' })
    expect(placeNew(plan, items, item({ size: { width: 210, depth: 95, height: 83 } }), { point })).toMatchObject({ position: point, elevation: 0, mount: 'floor' })
  })

  it('stands an on-item template, such as a hob, on the floor where there is nothing under it', () => {
    expect(placeNew(plan, items, item({ mount: 'on-item' }), { point: { x: 40, z: 200 } })).toMatchObject({ elevation: 0, mount: 'floor' })
  })

  it('puts a wall item on the nearest wall at 120 cm, or centred where the pointer is on a wall, within its height', () => {
    expect(placeNew(plan, items, panel, { point: { x: 30, z: 150 } })).toMatchObject({ position: { x: FACE + 2, z: 150 }, elevation: 120, rotation: 90, mount: 'wall' })
    const on = (height: number) => placeNew(plan, items, panel, { point: { x: FACE, z: 150 }, wall: wallAt(0), height }).elevation
    expect(on(140)).toBe(100)
    expect(on(10)).toBe(0)
    expect(on(245)).toBe(170)
  })

  it('puts a wall item on the side of a shared wall that the pointer is on', () => {
    const side = (x: number) => placeNew(plan, items, panel, { point: { x, z: 150 }, wall: wallAt(400), height: 140 })
    expect(side(400 - FACE).position.x).toBe(400 - FACE - 2)
    expect(side(400 + FACE).position.x).toBe(400 + FACE + 2)
  })

  it('stands a floor item dropped on a wall against it, facing the room', () => {
    expect(placeNew(plan, items, item(), { point: { x: FACE, z: 200 }, wall: wallAt(0), height: 120 })).toMatchObject({
      position: { x: FACE + 20, z: 200 }, rotation: 90, elevation: 0, mount: 'floor',
    })
  })

  it('hangs a ceiling item from the ceiling', () => {
    expect(placeNew(plan, items, item({ mount: 'ceiling' }), { point: { x: 40, z: 200 } })).toMatchObject({ position: { x: 40, z: 200 }, elevation: 200 })
  })

  it('snaps to the 5 cm grid only with snap on', () => {
    const at = (snap: boolean) => placeNew(plan, [], item(), { point: { x: 152, z: 153 } }, snap).position
    expect(at(false)).toEqual({ x: 152, z: 153 })
    expect(at(true)).toEqual({ x: 150, z: 155 })
  })

  it('leaves a wall item at the point in a home without walls', () => {
    expect(placeNew({ rooms: [] }, [], panel, { point: { x: 10, z: 20 } }).position).toEqual({ x: 10, z: 20 })
  })
})
