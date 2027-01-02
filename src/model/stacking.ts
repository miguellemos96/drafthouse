// Stacking: small items dropped onto another item stand on its top surface. See "Mount" under
// "Placing and moving items" in docs/spec.md.
// An item stands on another (its base) when its mount is `on-item`, its elevation is the base's top
// (elevation + height) and its footprint centre is over the base's footprint. Nothing else records it,
// so the save format is unchanged. The top surface of every template is its full height, hollow ones
// such as the bathtub or the sink included.
import { localFootprint, toFloor, toItem as toLocal } from './footprint.ts'
import type { FloorPoint, FloorRect, Item } from './item.ts'
import { normaliseAngle } from './move.ts'

/** How close two heights or lengths must be, in cm, to count as equal. */
const EPSILON = 1e-3

/** Rounds away float noise (and turns -0 into 0). */
const tidy = (n: number) => Math.round(n * 1e6) / 1e6 + 0

/** The height of an item's top surface above the floor. */
export const topOf = (item: Item): number => item.elevation + item.size.height

/** Whether a point in item space lies on the rectangle (its edge included). */
const onRect = (rect: FloorRect, p: FloorPoint) =>
  p.x >= rect.x0 - EPSILON && p.x <= rect.x1 + EPSILON && p.z >= rect.z0 - EPSILON && p.z <= rect.z1 + EPSILON

/**
 * Whether a floor point is over the item's footprint (its edge included). For an L-shaped item that is
 * over one of its rectangles, never over the empty corner of the L.
 */
export const isOver = (item: Item, point: FloorPoint): boolean => {
  const local = toLocal(item, point)
  return localFootprint(item).some((rect) => onRect(rect, local))
}

/** Half the size of the item's footprint along the base's width and depth, turned as it is turned against the base. */
const halfExtents = (item: Item, base: Item) => {
  const angle = ((item.rotation - base.rotation) * Math.PI) / 180
  const cos = Math.abs(Math.cos(angle))
  const sin = Math.abs(Math.sin(angle))
  const hw = item.size.width / 2
  const hd = item.size.depth / 2
  return { x: hw * cos + hd * sin, z: hw * sin + hd * cos }
}

const fitsRect = (half: FloorPoint, rect: FloorRect) => 2 * half.x <= rect.x1 - rect.x0 + EPSILON && 2 * half.z <= rect.z1 - rect.z0 + EPSILON

/** Whether the item's footprint, turned as it is, fits within the base's top surface: within one of its footprint's rectangles. */
export const fitsOn = (item: Item, base: Item): boolean => {
  const half = halfExtents(item, base)
  return localFootprint(base).some((rect) => fitsRect(half, rect))
}

/** The rectangle of the base's top, in the base's item space, that the item would stand on at a floor point: one under the point that it fits on. */
const surfaceAt = (item: Item, base: Item, point: FloorPoint): FloorRect | undefined => {
  const half = halfExtents(item, base)
  const local = toLocal(base, point)
  return localFootprint(base).find((rect) => onRect(rect, local) && fitsRect(half, rect))
}

/** Ceiling items hang from the ceiling: nothing stands on them. */
const canHold = (base: Item) => base.mount !== 'ceiling'

/** The item this one stands on, or undefined for an item that doesn't stand on another. */
export const baseOf = (items: readonly Item[], item: Item): Item | undefined => {
  if (item.mount !== 'on-item') return undefined
  return items.find((base) => base.id !== item.id && canHold(base) && Math.abs(topOf(base) - item.elevation) < EPSILON && isOver(base, item.position))
}

/** Base id → the items standing on it, in list order. Worked out once per walk, since finding each item's base looks through them all (#386). */
const byBase = (items: readonly Item[]): Map<string, Item[]> => {
  const standing = new Map<string, Item[]>()
  for (const item of items) {
    const base = baseOf(items, item)
    if (!base) continue
    const others = standing.get(base.id)
    if (others) others.push(item)
    else standing.set(base.id, [item])
  }
  return standing
}

/** The items standing on the base itself, one level up. */
export const stackedOn = (items: readonly Item[], base: Item): Item[] => byBase(items).get(base.id) ?? []

/** Everything above the base, nearest levels first. Never the base or an item in `seen`, even if flat items stand on each other in a circle. */
const walkUp = (standing: Map<string, Item[]>, base: Item, seen = new Set<string>()): Item[] => {
  seen.add(base.id)
  const found: Item[] = []
  const queue = [base]
  for (let next = queue.shift(); next; next = queue.shift()) {
    for (const item of standing.get(next.id) ?? []) {
      if (seen.has(item.id)) continue
      seen.add(item.id)
      found.push(item)
      queue.push(item)
    }
  }
  return found
}

/** Every item above the base in its stack, at every level: what stands on it, what stands on those, and so on. */
export const stackAbove = (items: readonly Item[], base: Item): Item[] => walkUp(byBase(items), base)

/**
 * The item a dragged item would stand on with its footprint centre at a floor point: the one with the
 * highest top among those under the point that the item fits on. Never the item itself or anything
 * stacked on it. Undefined when there is none.
 */
export const supportAt = (items: readonly Item[], item: Item, point: FloorPoint): Item | undefined => {
  const above = new Set(stackAbove(items, item).map((other) => other.id))
  let best: Item | undefined
  for (const base of items) {
    if (base.id === item.id || above.has(base.id) || !canHold(base) || !surfaceAt(item, base, point)) continue
    if (!best || topOf(base) > topOf(best)) best = base
  }
  return best
}

/**
 * Where a floor or `on-item` item goes when dragged to a floor point. Over an item it fits on, it
 * stands on that item's top, kept within the rectangle of its footprint it was dropped over. Anywhere else it stands on the floor.
 */
export const dropAt = (items: readonly Item[], item: Item, point: FloorPoint): Item => {
  const base = supportAt(items, item, point)
  if (!base) return { ...item, position: { x: point.x, z: point.z }, mount: 'floor', elevation: 0 }
  const surface = surfaceAt(item, base, point)!
  const half = halfExtents(item, base)
  const local = toLocal(base, point)
  const clamp = (value: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, value))
  const kept = {
    x: clamp(local.x, surface.x0 + half.x, surface.x1 - half.x),
    z: clamp(local.z, surface.z0 + half.z, surface.z1 - half.z),
  }
  // A point already within the surface stays exactly where it is.
  const position = kept.x === local.x && kept.z === local.z ? { x: point.x, z: point.z } : toFloor(base, kept)
  return { ...item, position: { x: tidy(position.x), z: tidy(position.z) }, mount: 'on-item', elevation: topOf(base) }
}

/** Puts `moved`, and the items above it carried along from where it was before, in `result`. */
const carry = (result: Map<string, Item>, before: Item, moved: Item, above: readonly Item[]) => {
  const turned = moved.rotation - before.rotation
  const raised = topOf(moved) - topOf(before)
  result.set(moved.id, moved)
  for (const item of above) {
    const place = toFloor(moved, toLocal(before, item.position))
    result.set(item.id, {
      ...item,
      position: { x: tidy(place.x), z: tidy(place.z) },
      rotation: turned === 0 ? item.rotation : tidy(normaliseAngle(item.rotation + turned)),
      elevation: tidy(item.elevation + raised),
    })
  }
}

/**
 * The items with one of them replaced by `moved`, and everything stacked on it carried along: turned
 * about it and moved with it, keeping their place and rotation on it, and raised or lowered as its top is.
 */
export const moveWithStack = (items: readonly Item[], moved: Item): Item[] => {
  const before = items.find((item) => item.id === moved.id)
  if (!before) return [...items]
  const carried = new Map<string, Item>()
  carry(carried, before, moved, stackAbove(items, before))
  return items.map((item) => carried.get(item.id) ?? item)
}

/**
 * The items without one of them. What stood on it goes down to the floor where it was, and what stood
 * on those stays on them.
 */
export const removeWithStack = (items: readonly Item[], id: string): Item[] => {
  const standing = byBase(items)
  const lowered = new Map<string, Item>()
  for (const item of standing.get(id) ?? []) {
    carry(lowered, item, { ...item, mount: 'floor', elevation: 0 }, walkUp(standing, item, new Set([id])))
  }
  return items.filter((item) => item.id !== id).map((item) => lowered.get(item.id) ?? item)
}
