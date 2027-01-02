// Where a card dragged from the catalog goes: on the mount its template belongs to, at the point it is dropped on.
// See "The catalog drawer" in docs/spec.md. Dragging an item already in the home follows the same mounts.
import type { FloorPoint, Item } from './item.ts'
import { flushToWall, nearestWall, placeOnMount, wallElevation, WALL_MOUNT_ELEVATION } from './mounts.ts'
import { wallsOf, type Plan, type Wall } from './plan.ts'
import { snapPosition } from './snap.ts'
import { dropAt } from './stacking.ts'

/** What the pointer is on. `wall` and `height` are set when it is on the face of a wall: which one, and how far up. */
export type DropTarget = { point: FloorPoint; wall?: Wall; height?: number }

/**
 * A new item placed at a drop target:
 * - a wall item goes flush to the wall under the pointer, centred on it, or else to the nearest wall at 120 cm;
 * - a ceiling item hangs over the point;
 * - any other stands on the item under the point if it fits there, else on the floor. Dropped on a wall's face, it
 *   stands with its back against that wall. With `snap` on it snaps as a dragged item does.
 */
export const placeNew = (plan: Plan, items: readonly Item[], item: Item, { point, wall, height }: DropTarget, snap = false): Item => {
  if (item.mount === 'wall') {
    const on = wall ?? nearestWall(plan, point)
    if (!on) return placeOnMount(plan, item, point)
    const elevation = height === undefined ? WALL_MOUNT_ELEVATION : height - item.size.height / 2
    return { ...item, ...flushToWall(plan, on, point, item.size), elevation: wallElevation(plan, on, item.size.height, elevation) }
  }
  if (item.mount === 'ceiling') return placeOnMount(plan, item, point)
  if (wall) {
    const { position, rotation } = flushToWall(plan, wall, point, item.size)
    return dropAt(items, { ...item, rotation }, position)
  }
  return dropAt(items, item, snap ? snapPosition(item, point, [...items], wallsOf(plan)).position : point)
}
