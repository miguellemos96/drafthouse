// An item is anything placed in the home: existing furniture or a product.
// Item space: the origin is the centre of the item's footprint at its base,
// +X runs along the width, +Y is up along the height, +Z runs along the depth
// and the item's front faces +Z. All lengths are in cm.

import type { Outline } from './templates.ts'

export type Mount = 'floor' | 'wall' | 'ceiling' | 'on-item'

export interface Size {
  width: number
  depth: number
  height: number
}

export interface Product {
  /** The product page. Absent for an item added without a link that still has a price. */
  url?: string
  price?: number
  currency?: string
  photoUrl?: string
}

/** The colour a new item starts with when nothing else suggests one: a neutral mid grey. */
export const DEFAULT_ITEM_COLOUR = '#8c8c8c'

export interface Item {
  id: string
  name: string
  templateId: string
  size: Size
  /** Hex colour, for example `#a0522d`. */
  colour: string
  /** Centre of the footprint on the floor plan. */
  position: { x: number; z: number }
  /** Height of the item's base above the floor. */
  elevation: number
  /** Rotation about the vertical axis in degrees, any angle. Same sense as Three.js `rotation.y`. */
  rotation: number
  mount: Mount
  product?: Product
  /** A measured item's layout, such as `chaise-left`. See "Measured furniture" in docs/spec.md. */
  layout?: string
  /** A measured item's measurements in cm, by name, such as `seatHeight`. Missing ones take their default. */
  measurements?: Record<string, number>
  /**
   * A table's or a rug's outline from above. Missing means square. Only the drawing follows it: clashes,
   * snapping and the selection outline still use the item's rectangle.
   */
  outline?: Outline
  /** One of its template's styles, such as `classic` for a sofa. Missing means the template's first style. */
  style?: string
}

export interface FloorPoint {
  x: number
  z: number
}

/** A rectangle on the floor in item space: x from x0 to x1, z from z0 to z1. */
export interface FloorRect {
  x0: number
  x1: number
  z0: number
  z1: number
}

/**
 * The 4 corners of the item's rotated box on the floor, in order around it. An L-shaped item covers
 * less than this: see `footprints` in footprint.ts.
 */
export function footprint(item: Item): FloorPoint[] {
  const hw = item.size.width / 2
  const hd = item.size.depth / 2
  const angle = (item.rotation * Math.PI) / 180
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  const local: FloorPoint[] = [
    { x: -hw, z: -hd },
    { x: hw, z: -hd },
    { x: hw, z: hd },
    { x: -hw, z: hd },
  ]
  return local.map(({ x, z }) => ({
    x: item.position.x + x * cos + z * sin,
    z: item.position.z - x * sin + z * cos,
  }))
}
