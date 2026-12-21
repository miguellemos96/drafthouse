import { describe, expect, it } from 'vitest'
import type { Item } from './item.ts'
import { createRoom, type Plan } from './plan.ts'
import { FINE_NUDGE_STEP, KEY_ROTATION_STEP, NUDGE_STEP, arrowOffset, cycleItem, nudgeItem, rotateByKey } from './nudge.ts'

const item = (over: Partial<Item> = {}): Item => ({
  id: 'a',
  name: 'Box',
  templateId: 'box',
  colour: '#cccccc',
  size: { width: 100, depth: 50, height: 80 },
  position: { x: 0, z: 0 },
  rotation: 0,
  mount: 'floor',
  elevation: 0,
  ...over,
})

describe('arrowOffset', () => {
  const right = { x: 1, z: 0 } // the default orbit view and the top view: +X is to the right, -Z away

  it('moves 10 cm, or 1 cm with Shift', () => {
    expect(NUDGE_STEP).toBe(10)
    expect(FINE_NUDGE_STEP).toBe(1)
    expect(arrowOffset('ArrowRight', false, right)).toEqual({ x: 10, z: 0 })
    expect(arrowOffset('ArrowRight', true, right)).toEqual({ x: 1, z: 0 })
  })

  it('moves along the screen: up is away from the viewer, left and right across', () => {
    expect(arrowOffset('ArrowLeft', false, right)).toEqual({ x: -10, z: 0 })
    expect(arrowOffset('ArrowUp', false, right)).toEqual({ x: 0, z: -10 })
    expect(arrowOffset('ArrowDown', false, right)).toEqual({ x: 0, z: 10 })
  })

  it('follows the wall axis nearest the screen direction when the camera has turned', () => {
    // The camera turned a little more than 45°: its right points mostly along -Z.
    const turned = { x: 0.6, z: -0.8 }
    expect(arrowOffset('ArrowRight', false, turned)).toEqual({ x: 0, z: -10 })
    expect(arrowOffset('ArrowUp', false, turned)).toEqual({ x: -10, z: 0 })
  })

  it('is null for any other key', () => {
    expect(arrowOffset('a', false, right)).toBeNull()
    expect(arrowOffset('Tab', false, right)).toBeNull()
  })
})

describe('nudgeItem', () => {
  const plan: Plan = {
    rooms: [createRoom({ id: 'r', name: 'Room', height: 250, corners: [{ x: 0, y: 0 }, { x: 400, y: 0 }, { x: 400, y: 300 }, { x: 0, y: 300 }] })],
  }

  it('moves a floor item by the offset, on the floor', () => {
    const moved = nudgeItem(plan, [item()], item({ position: { x: 100, z: 100 } }), { x: 10, z: 0 })
    expect(moved.position).toEqual({ x: 110, z: 100 })
    expect(moved.elevation).toBe(0)
  })

  it('keeps a wall item flush to its wall', () => {
    const shelf = item({ id: 's', mount: 'wall', size: { width: 60, depth: 20, height: 30 }, position: { x: 200, z: 10 }, elevation: 120 })
    const placed = nudgeItem(plan, [shelf], shelf, { x: 0, z: 0 })
    // Away from the wall: it stays flush. Along it: it slides.
    expect(nudgeItem(plan, [shelf], placed, { x: 0, z: 10 }).position).toEqual(placed.position)
    expect(nudgeItem(plan, [shelf], placed, { x: 10, z: 0 }).position).toEqual({ x: placed.position.x + 10, z: placed.position.z })
  })

  it('keeps a ceiling item hanging from the ceiling', () => {
    const lamp = item({ id: 'l', mount: 'ceiling', size: { width: 40, depth: 40, height: 50 }, position: { x: 200, z: 150 }, elevation: 200 })
    const moved = nudgeItem(plan, [lamp], lamp, { x: 0, z: 10 })
    expect(moved.position).toEqual({ x: 200, z: 160 })
    expect(moved.elevation).toBe(200)
  })

  it('stands an item on the one it is nudged over, as a drag does', () => {
    const table = item({ id: 't', size: { width: 120, depth: 80, height: 75 }, position: { x: 200, z: 150 } })
    const vase = item({ id: 'v', size: { width: 20, depth: 20, height: 30 }, position: { x: 200, z: 195 } })
    const moved = nudgeItem(plan, [table, vase], vase, { x: 0, z: -10 })
    expect(moved.mount).toBe('on-item')
    expect(moved.elevation).toBe(75)
  })
})

describe('rotateByKey', () => {
  it('turns by 15°, round past 360°', () => {
    expect(KEY_ROTATION_STEP).toBe(15)
    expect(rotateByKey(0)).toBe(15)
    expect(rotateByKey(350)).toBe(5)
    expect(rotateByKey(7)).toBe(22)
  })
})

describe('cycleItem', () => {
  const ids = ['a', 'b', 'c']

  it('goes to the next item, and to the previous one backwards', () => {
    expect(cycleItem(ids, 'a', false)).toBe('b')
    expect(cycleItem(ids, 'c', true)).toBe('b')
  })

  it('starts at the first, or the last backwards, when nothing is selected', () => {
    expect(cycleItem(ids, null, false)).toBe('a')
    expect(cycleItem(ids, null, true)).toBe('c')
    expect(cycleItem(ids, 'gone', false)).toBe('a')
  })

  it('is null past either end, so the focus can leave the view', () => {
    expect(cycleItem(ids, 'c', false)).toBeNull()
    expect(cycleItem(ids, 'a', true)).toBeNull()
    expect(cycleItem([], null, false)).toBeNull()
  })
})
