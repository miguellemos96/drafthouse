// The drawing toolkit: the building blocks every template draws with. See "Furniture" in docs/spec.md.
// Each piece is a part description in item space (see item.ts): the front faces +Z, +Y is up, and y0 is
// where a piece's bottom sits. Pieces keep their real sizes (a leg's thickness, a cushion's rounding)
// whatever the item's size, so a resized item never stretches them. Better-looking furniture comes from
// improving these pieces, not from tuning each template.

import type { Size } from './item.ts'
import type { Surface } from './surfaces.ts'

/** How far a cushion's face bulges out in its middle, in cm, and which face: its top, its front, or a side (left is -X). */
export type Crown = { height: number; face: 'top' | 'front' | 'left' | 'right' }

export interface Part {
  /**
   * A cylinder stands upright; its width and depth are its diameters along X and Z.
   * With `axis: 'z'` it lies along Z instead, facing the front: its width and height are its
   * diameters along X and Y, and its depth is its length. With `axis: 'x'` it lies along X: its width is its length.
   * A rounded slab (`roundedRect`) is a flat block, such as a tabletop or a rug, with its corners rounded in
   * plan by `cornerRadius` and its top and bottom edges bevelled by `bevel`.
   */
  shape: 'box' | 'cylinder' | 'roundedRect'
  axis?: 'x' | 'z'
  center: { x: number; y: number; z: number }
  size: Size
  /** Lightness change from the item's colour, from -1 (black) to 1 (white). Negative is darker. */
  shade?: number
  /** A box's edges and corners are rounded with this radius, in cm. Never more than half its smallest side. */
  radius?: number
  /** Steps across each rounded edge of a box: 1 is a flat chamfer, more is a softer round. Goes with `radius`. */
  segments?: number
  /** A cushion's bulge. It is inside the part's size: the block under it is thinner by its height. Goes with `radius`. */
  crown?: Crown
  /** The radius of the cord sewn around a cushion's crowned face, in cm. Goes with `crown`. */
  piping?: number
  /** A rounded slab's corner radius in plan, in cm. Never more than half its shorter plan side. */
  cornerRadius?: number
  /** A rounded slab's edge bevel, in cm. Never more than a quarter of its thickness, nor its corner radius. */
  bevel?: number
  /** A leg's foot thickness ÷ its top thickness, which is its size. Missing is 1: straight. */
  taper?: number
  /** How far a leg's foot is moved from under its top along x and z, in cm. The centre is the leg's at mid height. */
  splay?: { x: number; z: number }
  /** What the part is made of: wood grain or fabric weave, tinted by the item's colour. Missing is plain. */
  surface?: Surface
}

/** The darker shade of legs, sides and other structure. */
export const LEG_SHADE = -0.3

/**
 * The edge of each kind of part: its radius in cm (the allowed range and the default) and its segments. Boards
 * get a crisp chamfer, frames a round edge and padding a soft one. These are real sizes: they stay the same
 * whatever the item's size.
 */
export const EDGES = {
  carcass: { radius: { min: 0.3, max: 0.5, default: 0.4 }, segments: 1 },
  door: { radius: { min: 0.2, max: 0.4, default: 0.3 }, segments: 1 },
  shelf: { radius: { min: 0.3, max: 1, default: 0.5 }, segments: 1 },
  arm: { radius: { min: 2, max: 8, default: 4 }, segments: 2 },
  back: { radius: { min: 2, max: 5, default: 3 }, segments: 2 },
  headboard: { radius: { min: 2, max: 5, default: 3 }, segments: 2 },
  cushion: { radius: { min: 3, max: 8, default: 5 }, segments: 3 },
  mattress: { radius: { min: 4, max: 8, default: 6 }, segments: 3 },
  pouffe: { radius: { min: 5, max: 10, default: 6 }, segments: 3 },
} as const

export type Edge = keyof typeof EDGES

/** How round a cushion's edges are, in cm. */
export const CUSHION_RADIUS = EDGES.cushion.radius.default

/** How thick a seat and a back cushion are, how round their edges are and how far they bulge, in cm: real sizes, at any item size. */
export const SEAT_CUSHION = {
  thickness: { min: 10, max: 18, default: 14 },
  radius: { min: 3, max: 6, default: 4 },
  crown: { min: 1, max: 3, default: 2 },
} as const
export const BACK_CUSHION = {
  thickness: { min: 12, max: 22, default: 16 },
  radius: { min: 4, max: 8, default: 6 },
  crown: { min: 2, max: 5, default: 3 },
} as const
/** The radius of a piping cord, in cm. */
export const PIPING_RADIUS = { min: 0.4, max: 0.6, default: 0.5 }

export const clamp = (value: number, { min, max }: { min: number; max: number }) => Math.min(max, Math.max(min, value))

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
export function roundedBox(
  x: number, y0: number, z: number, width: number, height: number, depth: number, radius: number, shade?: number, segments: number = EDGES.cushion.segments,
): Part {
  return withRadius(box(x, y0, z, width, height, depth, shade), radius, segments)
}

const withRadius = (part: Part, radius: number, segments: number): Part => {
  const { width, height, depth } = part.size
  const r = Math.min(radius, width / 2, height / 2, depth / 2)
  return r > 0 ? { ...part, radius: r, segments } : part
}

/** A block with the edges of its kind of part (see EDGES). A radius outside the kind's range is moved into it. */
export const edged = (edge: Edge, part: Part, radius: number = EDGES[edge].radius.default): Part =>
  withRadius(part, clamp(radius, EDGES[edge].radius), EDGES[edge].segments)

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
 * A padded block, such as a sofa's back or arm, or a mattress: a block from x0 to x1, y0 to y1 and z0 to z1 with
 * the edges of its kind, upholstered in fabric. Nothing when it would be empty.
 */
export const padded = (
  edge: Edge, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, shade?: number, radius?: number,
): Part[] => made('fabric', span(x0, x1, y0, y1, z0, z1, shade).map((part) => edged(edge, part, radius)))

/**
 * How far a crowned face stands out at a point, where `u` and `v` run from -1 to 1 across the whole face: nothing
 * on its edges and `crown` in its middle.
 */
export const crownOffset = (u: number, v: number, crown: number): number => crown * (1 - u * u) * (1 - v * v)

export type CushionOptions = { radius?: number; crown?: Crown; piping?: boolean | number }

/**
 * A cushion: a padded block from x0 to x1, y0 to y1 and z0 to z1, flat unless given a crown. The crown is a real size,
 * at most a quarter of the cushion's thickness, and fits inside the block, so its middle reaches the block's side.
 */
export function cushion(
  x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, shade?: number, { radius, crown, piping }: CushionOptions = {},
): Part[] {
  return padded('cushion', x0, x1, y0, y1, z0, z1, shade, radius).map((part) => {
    if (!crown) return part
    const { face } = crown
    const thickness = face === 'top' ? part.size.height : face === 'front' ? part.size.depth : part.size.width
    const height = Math.min(clamp(crown.height, (face === 'top' ? SEAT_CUSHION : BACK_CUSHION).crown), thickness / 4)
    const crowned: Part = { ...part, radius: Math.min(part.radius!, (thickness - height) / 2), crown: { height, face } }
    if (piping) crowned.piping = clamp(piping === true ? PIPING_RADIUS.default : piping, PIPING_RADIUS)
    return crowned
  })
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
 * An upholstered roll, such as the top of a rolled arm: a cylinder lying along `axis` that fills the length from
 * x0 to x1 or z0 to z1, centred across the other one, with its top at `top`.
 */
export function roll(axis: 'x' | 'z', x0: number, x1: number, top: number, z0: number, z1: number, diameter: number): Part[] {
  if (x1 <= x0 || z1 <= z0 || !(diameter > 0)) return []
  const size = axis === 'x' ? { width: x1 - x0, depth: diameter, height: diameter } : { width: diameter, depth: z1 - z0, height: diameter }
  return made('fabric', [{ shape: 'cylinder', axis, center: { x: (x0 + x1) / 2, y: top - diameter / 2, z: (z0 + z1) / 2 }, size }])
}

/** How far a leg's foot stays behind its outer face when it tapers evenly. Splayed by this much, its outer faces are upright. */
export const uprightSplay = (thickness: number, taper: number) => (thickness * (1 - taper)) / 2

/** How far the foot of a splayed leg may stand out past its top, as a share of the leg's height: about 6°. */
const MAX_LEAN = 0.1

/**
 * Four legs in the corners of the item's footprint, `thickness` across at the top and `height` tall, standing on
 * the floor: back left, back right, front right, front left. Square legs are chamfered.
 *
 * They stand `inset` cm in from the edge, their feet are `taper` (0.5 to 1) times as thick as their tops, and each
 * foot is moved `splay` cm outward along x and z. The feet stay inside the footprint. The inset and the foot's
 * reach past the top share half the room between a leg and the middle, so on a small item the splay shrinks
 * first, down to upright outer faces, then the inset, and never the thickness.
 */
export function legs(
  { width, depth }: Pick<Size, 'width' | 'depth'>, thickness: number, height: number, shape: Part['shape'] = 'box',
  { inset = 0, taper = 1, splay = 0 }: { inset?: number; taper?: number; splay?: number } = {},
): Part[] {
  const ratio = clamp(taper, { min: 0.5, max: 1 })
  const room = Math.max(0, (Math.min(width, depth) / 2 - thickness) / 2)
  const from = Math.min(inset, room)
  const out = Math.min(splay, uprightSplay(thickness, ratio) + Math.min(from, room - from, height * MAX_LEAN))
  const x = width / 2 - thickness / 2 - from + out / 2
  const z = depth / 2 - thickness / 2 - from + out / 2
  return [
    [-x, -z],
    [x, -z],
    [x, z],
    [-x, z],
  ].map(([lx, lz]) => {
    const leg: Part = { shape, center: { x: lx, y: height / 2, z: lz }, size: { width: thickness, depth: thickness, height }, shade: LEG_SHADE }
    if (ratio < 1) leg.taper = ratio
    if (out > 0) leg.splay = { x: Math.sign(lx) * out, z: Math.sign(lz) * out }
    if (shape !== 'box') return leg
    const square = edged('carcass', leg)
    // The chamfer fits the foot too.
    return ratio < 1 ? { ...square, radius: Math.min(square.radius!, (thickness * ratio) / 2) } : square
  })
}

/** A thin board, such as a shelf, a door or a table top: a block centred on `x` and `z`, standing on `y0`. */
export const panel = box

/**
 * Splits a run of `length` into equal pieces, such as a wardrobe's doors, each as close to `target` as the count
 * allows: from `min` to `max` pieces, `gap` apart. A longer run gets more pieces, not stretched ones. Each piece's
 * centre is measured from the middle of the run. Nothing when the gaps leave no room for the pieces.
 */
export function modules(length: number, target: number, min: number, max: number, gap: number): { center: number; length: number }[] {
  const count = Math.min(max, Math.max(min, Math.round(length / target)))
  const piece = (length - gap * (count - 1)) / count
  if (!(piece > 0)) return []
  return Array.from({ length: count }, (_, i) => ({ center: (i - (count - 1) / 2) * (piece + gap), length: piece }))
}

/** The left and right side boards of a piece, `thickness` wide, the full depth, from `y0` up `height`. */
export function sidePanels(width: number, depth: number, thickness: number, height: number, y0 = 0, shade: number = LEG_SHADE): Part[] {
  const x = width / 2 - thickness / 2
  return [-x, x].map((side) => edged('carcass', box(side, y0, 0, thickness, height, depth, shade)))
}

/**
 * Four boards around a hollow, `thickness` thick and `height` tall: left, right, back and front. The left and
 * right boards run the full depth; the back and front boards fit between them. Their edges are sharp, so they read
 * as one moulded piece: a chamfer would show a seam at every joint.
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
