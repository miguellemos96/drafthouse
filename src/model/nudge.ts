// Keyboard control of items in the 3D view: Tab and Shift+Tab move the selection between items, the
// arrow keys nudge the selected item, and R turns it. See "UI rules" → "Accessibility" in docs/spec.md.
import type { FloorPoint, Item } from './item.ts'
import { placeOnMount } from './mounts.ts'
import { normaliseAngle } from './move.ts'
import type { Plan } from './plan.ts'
import { dropAt } from './stacking.ts'

/** How far an arrow key moves the selected item, in cm. */
export const NUDGE_STEP = 10
/** How far an arrow key moves it with Shift held, in cm. */
export const FINE_NUDGE_STEP = 1
/** How far R turns the selected item, in degrees. */
export const KEY_ROTATION_STEP = 15

const ARROWS: Record<string, { across: number; away: number }> = {
  ArrowRight: { across: 1, away: 0 },
  ArrowLeft: { across: -1, away: 0 },
  ArrowUp: { across: 0, away: 1 },
  ArrowDown: { across: 0, away: -1 },
}

/**
 * How far an arrow key moves the selected item on the floor, or null for any other key. Right and left
 * move across the screen, up and down away from and towards the viewer. Each moves along the floor axis
 * (X or Z) nearest that screen direction, so a nudge stays square to the plan. `right` is the camera's
 * right-hand direction on the floor.
 */
export const arrowOffset = (key: string, fine: boolean, right: FloorPoint): FloorPoint | null => {
  const arrow = ARROWS[key]
  if (!arrow) return null
  const step = fine ? FINE_NUDGE_STEP : NUDGE_STEP
  // The camera's right, squared to the nearest floor axis; "away" is a quarter turn from it.
  const across = Math.abs(right.x) >= Math.abs(right.z) ? { x: Math.sign(right.x) || 1, z: 0 } : { x: 0, z: Math.sign(right.z) }
  const away = { x: across.z, z: -across.x }
  const x = (arrow.across * across.x + arrow.away * away.x) * step
  const z = (arrow.across * across.z + arrow.away * away.z) * step
  return { x: x || 0, z: z || 0 } // no -0
}

/**
 * The item moved by `offset`, on its mount the way a drag places it: a floor item stands on the floor or
 * on the item it's moved over, a wall item stays flush to the nearest wall, a ceiling item hangs from its
 * room's ceiling.
 */
export const nudgeItem = (plan: Plan, items: readonly Item[], item: Item, offset: FloorPoint): Item => {
  const point = { x: item.position.x + offset.x, z: item.position.z + offset.z }
  return item.mount === 'floor' || item.mount === 'on-item' ? dropAt(items, item, point) : placeOnMount(plan, item, point)
}

/** The rotation after one press of R. */
export const rotateByKey = (rotation: number): number => normaliseAngle(rotation + KEY_ROTATION_STEP)

/**
 * The item Tab selects next among `ids`, in order, or Shift+Tab (`backwards`). With nothing selected it
 * starts at the first, or the last backwards. Past either end it's null: the focus leaves the view.
 */
export const cycleItem = (ids: readonly string[], selected: string | null, backwards: boolean): string | null => {
  const at = selected === null ? -1 : ids.indexOf(selected)
  if (at === -1) return (backwards ? ids.at(-1) : ids[0]) ?? null
  return ids[at + (backwards ? -1 : 1)] ?? null
}
