// The drawing toolkit: the building blocks every template draws with. See "Furniture" in docs/spec.md.
// Each piece is a part description in item space (see item.ts): the front faces +Z, +Y is up, and y0 is
// where a piece's bottom sits. Pieces keep their real sizes (a leg's thickness, a cushion's rounding)
// whatever the item's size, so a resized item never stretches them. Better-looking furniture comes from
// improving these pieces, not from tuning each template.

import type { Size } from './item.ts'
import type { Surface } from './surfaces.ts'

export interface Part {
  /**
   * A cylinder stands upright; its width and depth are its diameters along X and Z.
   * With `axis: 'z'` it lies along Z instead, facing the front: its width and height are its
   * diameters along X and Y, and its depth is its length.
   * A rounded slab (`roundedRect`) is a flat block, such as a tabletop or a rug, with its corners rounded in
   * plan by `cornerRadius` and its top and bottom edges bevelled by `bevel`.
   */
  shape: 'box' | 'cylinder' | 'roundedRect'
  axis?: 'z'
  center: { x: number; y: number; z: number }
  size: Size
  /** Lightness change from the item's colour, from -1 (black) to 1 (white). Negative is darker. */
  shade?: number
  /** A box's edges and corners are rounded with this radius, in cm. Never more than half its smallest side. */
  radius?: number
  /** A rounded slab's corner radius in plan, in cm. Never more than half its shorter plan side. */
  cornerRadius?: number
  /** A rounded slab's edge bevel, in cm. Never more than a quarter of its thickness, nor its corner radius. */
  bevel?: number
  /** What the part is made of: wood grain or fabric weave, tinted by the item's colour. Missing is plain. */
  surface?: Surface
}

/** The darker shade of legs, sides and other structure. */
export const LEG_SHADE = -0.3

/** How round a cushion's edges are, in cm. */
export const CUSHION_RADIUS = 5

const withShade = (part: Part, shade: number | undefined): Part => {
  if (shade !== undefined) part.shade = shade
  return part
}

/** The parts, all made of `surface`. */
export const made = (surface: Surface, parts: Part[]): Part[] => parts.map((part) => ({ ...part, surface }))

/** A block centred on `x` and `z`, standing on `y0`. */
export function box(x: number, y0: number, z: number, width: number, height: number, depth: number, shade?: number): Part {
  return withShade({ shape: 'box', center: { x, y: y0 + height / 2, z }, size: { width, depth, height } }, shade)
}

/** A block from x0 to x1, y0 to y1 and z0 to z1, or nothing when it would be empty. */
export function span(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, shade?: number): Part[] {
  if (x1 <= x0 || y1 <= y0 || z1 <= z0) return []
  return [box((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, shade)]
}

/** A block with rounded edges: the radius stays the same at any size, capped at half the smallest side. */
export function roundedBox(x: number, y0: number, z: number, width: number, height: number, depth: number, radius: number, shade?: number): Part {
  const part = box(x, y0, z, width, height, depth, shade)
  const r = Math.min(radius, width / 2, height / 2, depth / 2)
  if (r > 0) part.radius = r
  return part
}

/**
 * A slab with its corners rounded in plan, such as a tabletop or a rug, centred on `x` and `z`, standing on
 * `y0`. The corner radius stays the same at any size, capped at half the shorter plan side: a full radius
 * gives an oval, or a circle when the slab is square. The bevel rounds off its top and bottom edges. With no
 * corner radius it is a plain block.
 */
export function roundedSlab(
  x: number, y0: number, z: number, width: number, height: number, depth: number, cornerRadius: number, bevel = 0, shade?: number,
): Part {
  const part = box(x, y0, z, width, height, depth, shade)
  const r = Math.min(cornerRadius, width / 2, depth / 2)
  if (!(r > 0)) return part
  part.shape = 'roundedRect'
  part.cornerRadius = r
  const b = Math.min(bevel, height / 4, r)
  if (b > 0) part.bevel = b
  return part
}

/**
 * A padded block, such as a sofa's seat, back or arm, or a mattress: a rounded block from x0 to x1, y0 to y1
 * and z0 to z1, upholstered in fabric.
 */
export function cushion(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, shade?: number): Part[] {
  if (x1 <= x0 || y1 <= y0 || z1 <= z0) return []
  return made('fabric', [roundedBox((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, CUSHION_RADIUS, shade)])
}

/** An upright cylinder centred on `x` and `z`, standing on `y0`, with diameters along X and Z. */
export function cylinder(x: number, y0: number, z: number, diameterX: number, height: number, diameterZ: number, shade?: number): Part {
  return withShade({ shape: 'cylinder', center: { x, y: y0 + height / 2, z }, size: { width: diameterX, depth: diameterZ, height } }, shade)
}

/** A round piece facing the front, such as a washer's door: a cylinder lying along Z, centred at (x, y, z). */
export function disc(x: number, y: number, z: number, diameter: number, thickness: number, shade?: number): Part {
  return withShade({ shape: 'cylinder', axis: 'z', center: { x, y, z }, size: { width: diameter, depth: thickness, height: diameter } }, shade)
}

/**
 * Four legs in the corners of the item's footprint, `thickness` across and `height` tall, standing on the
 * floor: back left, back right, front right, front left.
 */
export function legs({ width, depth }: Pick<Size, 'width' | 'depth'>, thickness: number, height: number, shape: Part['shape'] = 'box'): Part[] {
  const x = width / 2 - thickness / 2
  const z = depth / 2 - thickness / 2
  return [
    [-x, -z],
    [x, -z],
    [x, z],
    [-x, z],
  ].map(([lx, lz]) => withShade({ shape, center: { x: lx, y: height / 2, z: lz }, size: { width: thickness, depth: thickness, height } }, LEG_SHADE))
}

/** A thin board, such as a shelf, a door or a table top: a block centred on `x` and `z`, standing on `y0`. */
export const panel = box

/** The left and right side boards of a piece, `thickness` wide, the full depth, from `y0` up `height`. */
export function sidePanels(width: number, depth: number, thickness: number, height: number, y0 = 0, shade: number = LEG_SHADE): Part[] {
  const x = width / 2 - thickness / 2
  return [box(-x, y0, 0, thickness, height, depth, shade), box(x, y0, 0, thickness, height, depth, shade)]
}

/**
 * Four boards around a hollow, `thickness` thick and `height` tall: left, right, back and front. The left and
 * right boards run the full depth; the back and front boards fit between them.
 */
export function frame({ width, depth }: Pick<Size, 'width' | 'depth'>, thickness: number, height: number, shade?: number): Part[] {
  const inner = width - 2 * thickness
  const x = width / 2 - thickness / 2
  const z = depth / 2 - thickness / 2
  return [
    box(-x, 0, 0, thickness, height, depth, shade),
    box(x, 0, 0, thickness, height, depth, shade),
    box(0, 0, -z, inner, height, thickness, shade),
    box(0, 0, z, inner, height, thickness, shade),
  ]
}
