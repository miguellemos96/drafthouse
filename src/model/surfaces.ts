// What a part is made of, and how its texture lies on it. See "The soft architectural look" in docs/spec.md.
// A part's surface picks a code-made texture (wood grain or fabric weave) and how matte it is; the item's
// colour still tints it. Texture coordinates are in cm, projected from each face, so a pattern keeps its real
// size on a part of any size and never stretches. Wood grain runs along the part's longest side.

/** What a part is made of. Parts without one are plain: the item's colour, no texture. */
export type Surface = 'wood' | 'fabric'

export type Axis = 'x' | 'y' | 'z'

type Vec3 = { x: number; y: number; z: number }

/** How rough (matte) each surface is, from 0 (mirror) to 1 (fully matte). */
export const SURFACE_ROUGHNESS: Record<Surface, number> = { wood: 0.7, fabric: 0.95 }

/** The real size of one repeat of each surface's pattern, in cm: along the grain (u) and across it (v). */
export const SURFACE_REPEAT_CM: Record<Surface, { u: number; v: number }> = {
  wood: { u: 100, v: 30 },
  fabric: { u: 2, v: 2 },
}

/** The axis a part's grain runs along: its longest side (width on x, height on y, depth on z). Ties go x, then z, then y. */
export const grainAxis = (size: { width: number; depth: number; height: number }): Axis => {
  const { width, depth, height } = size
  if (width >= depth && width >= height) return 'x'
  if (depth >= height) return 'z'
  return 'y'
}

/** The axis a normal mostly faces along. */
export const faceAxis = (normal: Vec3): Axis => {
  const ax = Math.abs(normal.x)
  const ay = Math.abs(normal.y)
  const az = Math.abs(normal.z)
  if (ax >= ay && ax >= az) return 'x'
  if (ay >= az) return 'y'
  return 'z'
}

/**
 * Where a point on a block rounded by `radius` would be on the sharp block it was rounded from, seen from the
 * face along `face`. A texture laid on that point stays put on the flat of the face and meets the next face's
 * at the middle of the edge.
 */
export const sharpPoint = (position: Vec3, normal: Vec3, face: Axis, radius: number): Vec3 => {
  const reach = radius * (1 / Math.abs(normal[face]) - 1)
  return { x: position.x + normal.x * reach, y: position.y + normal.y * reach, z: position.z + normal.z * reach }
}

/**
 * Texture coordinates in cm on the side of an upright cylinder: the grain runs up it, and the pattern is wrapped
 * around it. `turn` is how far around the point is, from 0 to 1. The seam is at both.
 */
export const cylinderSideUv = (y: number, turn: number, size: { width: number; depth: number }): { u: number; v: number } => ({
  u: y,
  v: (turn * Math.PI * (size.width + size.depth)) / 2,
})

const OTHER_AXES: Record<Axis, [Axis, Axis]> = { x: ['z', 'y'], y: ['x', 'z'], z: ['x', 'y'] }

/**
 * A point's texture coordinates in cm, projected onto the face it belongs to (the axis its normal mostly
 * faces). `u` runs along the grain wherever the face contains the grain's axis; on a face across the grain
 * (an end grain) the face's own first axis is used.
 */
export const boxUv = (position: Vec3, normal: Vec3, grain: Axis): { u: number; v: number } => {
  const [a, b] = OTHER_AXES[faceAxis(normal)]
  const [along, across] = b === grain ? [b, a] : [a, b]
  return { u: position[along], v: position[across] }
}
