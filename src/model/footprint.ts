// Footprints: the shape an item covers on the floor, as one or more rectangles. A plain item covers its box;
// an L-shaped item, such as a sofa with a chaise longue, covers two, and nothing in the empty corner of the L.
// See "Footprint" in the glossary and "Measured furniture" in docs/spec.md.
// Clashes, snapping, distances, stacking and the selection outline all use it.
import type { FloorPoint, FloorRect, Item } from './item.ts'
import { templateFor } from './placement.ts'
import { resolveMeasured } from './templates.ts'

/** The rectangles the item covers, in item space. A measured item with problems covers its box, as it is drawn. */
export function localFootprint(item: Item): FloorRect[] {
  const template = templateFor(item.templateId)
  const resolved = resolveMeasured(template, item)
  if (template.measured && resolved && resolved.problems.length === 0) return template.measured.footprint(resolved.layout, resolved.measurements)
  const hw = item.size.width / 2
  const hd = item.size.depth / 2
  return [{ x0: -hw, x1: hw, z0: -hd, z1: hd }]
}

/** A point in item space on the floor plan: turned by the item's rotation, then moved to its position. */
export const toFloor = (item: Item, { x, z }: FloorPoint): FloorPoint => {
  const angle = (item.rotation * Math.PI) / 180
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  return { x: item.position.x + x * cos + z * sin, z: item.position.z - x * sin + z * cos }
}

/** A floor point in the item's own frame: the reverse of `toFloor`. */
export const toItem = (item: Item, { x, z }: FloorPoint): FloorPoint => {
  const angle = (item.rotation * Math.PI) / 180
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  const dx = x - item.position.x
  const dz = z - item.position.z
  return { x: dx * cos - dz * sin, z: dx * sin + dz * cos }
}

/** A rectangle's 4 corners in item space, in the same order as `footprint` in item.ts: back-left, back-right, front-right, front-left. */
export const rectCorners = ({ x0, x1, z0, z1 }: FloorRect): FloorPoint[] => [
  { x: x0, z: z0 },
  { x: x1, z: z0 },
  { x: x1, z: z1 },
  { x: x0, z: z1 },
]

/** The item's footprint on the floor plan: each rectangle as its 4 rotated corners, in the order of `rectCorners`. */
export const footprints = (item: Item): FloorPoint[][] => localFootprint(item).map((rect) => rectCorners(rect).map((p) => toFloor(item, p)))

/** A line on the floor in item space. */
export type FloorSegment = [FloorPoint, FloorPoint]

/**
 * The outline of the footprint in item space, as the edges around the area the rectangles cover together.
 * Lines inside it, where two rectangles overlap, are left out; each straight stretch is one edge.
 */
export function footprintOutline(item: Item): FloorSegment[] {
  const rects = localFootprint(item)
  const xs = [...new Set(rects.flatMap((r) => [r.x0, r.x1]))].sort((a, b) => a - b)
  const zs = [...new Set(rects.flatMap((r) => [r.z0, r.z1]))].sort((a, b) => a - b)
  const covered = (i: number, j: number): boolean => {
    if (i < 0 || j < 0 || i >= xs.length - 1 || j >= zs.length - 1) return false
    const x = (xs[i] + xs[i + 1]) / 2
    const z = (zs[j] + zs[j + 1]) / 2
    return rects.some((r) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1)
  }
  const edges: FloorSegment[] = []
  // Walks a grid line, joining the cell sides where the cells on its two sides differ into straight edges.
  const walk = (count: number, isEdge: (k: number) => boolean, from: (k: number) => FloorPoint, to: (k: number) => FloorPoint) => {
    let start = -1
    for (let k = 0; k <= count; k++) {
      const on = k < count && isEdge(k)
      if (on && start < 0) start = k
      if (!on && start >= 0) {
        edges.push([from(start), to(k - 1)])
        start = -1
      }
    }
  }
  xs.forEach((x, i) =>
    walk(zs.length - 1, (j) => covered(i - 1, j) !== covered(i, j), (j) => ({ x, z: zs[j] }), (j) => ({ x, z: zs[j + 1] })),
  )
  zs.forEach((z, j) =>
    walk(xs.length - 1, (i) => covered(i, j - 1) !== covered(i, j), (i) => ({ x: xs[i], z }), (i) => ({ x: xs[i + 1], z })),
  )
  return edges
}
