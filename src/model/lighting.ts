// The soft architectural look (docs/spec.md → v2 → "Furniture"): warm light, soft shadows, and gently darker
// corners and contact areas. This module holds the numbers and shapes; src/scene/ only draws them.
// Research: research/drawing/soft-shadows-and-ambient-occlusion.md and research/drawing/warm-interior-lighting.md.
import { outwardNormal } from './fade.ts'
import { localFootprint, rectCorners, toFloor } from './footprint.ts'
import type { FloorPoint, Item } from './item.ts'
import { openingsOf, spanOn, wallFinder } from './openings.ts'
import { WALL_THICKNESS, wallsOf, type Plan, type Point } from './plan.ts'
import { containsPoint } from './room.ts'

/** A colour with channels from 0 to 1. */
export type Rgb = { r: number; g: number; b: number }

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

/**
 * The colour of light at a colour temperature in kelvin, as a lighting shop names it: 2700 K is a warm bulb,
 * 6500 K daylight white. A curve fit to the black-body colours, clamped to 1000–12000 K.
 */
export const kelvinToRgb = (kelvin: number): Rgb => {
  const t = clamp(kelvin, 1000, 12000) / 100
  const r = t <= 66 ? 255 : 329.698727446 * (t - 60) ** -0.1332047592
  const g = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * (t - 60) ** -0.0755148492
  const b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307
  return { r: clamp(r, 0, 255) / 255, g: clamp(g, 0, 255) / 255, b: clamp(b, 0, 255) / 255 }
}

/** Candela in a scene where 1 unit is 1 cm: light falls off with the square of the distance, so 1 cd at 1 m is 10⁴ here. */
export const candela = (lumens: number): number => (lumens / (4 * Math.PI)) * 1e4

/**
 * The lights of every home, the same in both themes. A slightly cool sky over a warm floor bounce, a barely warm key
 * light from above that casts the soft shadows, and warm light through each window.
 */
export const LIGHTING = {
  /** Tone mapping exposure, set with the sun so that items show close to the colour the user picked (e2e/true-colours.spec.ts). */
  exposure: 1.15,
  /** Colours are drawn as they are up to `start`; brighter ones roll off toward white, losing colour by `desaturation`. */
  highlights: { start: 0.76, desaturation: 0.15 },
  sky: { kelvin: 6800, groundKelvin: 3800, groundShade: 0.55, intensity: 1.6 },
  sun: { kelvin: 5200, intensity: 1.4, direction: { x: -300, y: 800, z: 500 }, shadowIntensity: 0.5, shadowRadius: 6 },
  window: { kelvin: 3400, lumens: 250, reach: 500, spread: 55, inset: 5, throw: 150 },
} as const

/** The sky's colour, and the ground colour that stands for light bounced off a warm floor. */
export const skyColours = (): { sky: Rgb; ground: Rgb } => {
  const ground = kelvinToRgb(LIGHTING.sky.groundKelvin)
  const shade = LIGHTING.sky.groundShade
  return { sky: kelvinToRgb(LIGHTING.sky.kelvin), ground: { r: ground.r * shade, g: ground.g * shade, b: ground.b * shade } }
}

/** A point in the home, in cm: x and z on the floor plan, y up. */
export type Point3 = { x: number; y: number; z: number }

/** Light through one window: from just inside its middle, aimed down into the room. */
export type WindowLight = { opening: string; position: Point3; target: Point3 }

/**
 * The light each window lets in, in plan order. Only windows in outside walls let light in: a window
 * between two rooms has no daylight behind it.
 */
export const windowLights = (plan: Plan): WindowLight[] => {
  const findWall = wallFinder(wallsOf(plan))
  return openingsOf(plan).flatMap((opening) => {
    if (opening.kind !== 'window') return []
    const wall = findWall(opening.wall)
    const room = wall && wall.rooms.length === 1 ? plan.rooms.find((r) => r.id === wall.rooms[0]) : undefined
    if (!wall || !room) return []
    const { start, end } = spanOn(opening, wall)
    const length = Math.hypot(wall.b.x - wall.a.x, wall.b.y - wall.a.y)
    const along = (start + end) / 2 / length
    const mid = { x: wall.a.x + (wall.b.x - wall.a.x) * along, y: wall.a.y + (wall.b.y - wall.a.y) * along }
    const out = outwardNormal(room, wall)
    const inside = WALL_THICKNESS / 2 + LIGHTING.window.inset
    const reach = inside + LIGHTING.window.throw
    return [
      {
        opening: opening.id,
        position: { x: mid.x - out.x * inside, y: opening.sillHeight + opening.height / 2, z: mid.y - out.y * inside },
        target: { x: mid.x - out.x * reach, y: 0, z: mid.y - out.y * reach },
      },
    ]
  })
}

/**
 * The soft dark patch under an item standing on the floor, so it doesn't look like it floats: each rectangle of
 * its footprint (`inner`), darkest there and fading out to nothing at `outer`, a margin further out. The margin
 * is in cm, the same softness under a stool and a long sofa.
 */
export type ContactShadow = { item: string; inner: FloorPoint[]; outer: FloorPoint[]; opacity: number }

export const CONTACT_SHADOW = { share: 0.08, min: 3, max: 15, opacity: 0.4 } as const

/** The margin of an item's contact shadow, in cm: 8 % of its smaller side, from 3 to 15 cm. */
export const contactMargin = (item: Item): number =>
  clamp(CONTACT_SHADOW.share * Math.min(item.size.width, item.size.depth), CONTACT_SHADOW.min, CONTACT_SHADOW.max)

/**
 * The contact shadows of the items that stand on a room's floor. Wall and ceiling items don't touch the floor,
 * an item on another item stands in that item's shade, and an item outside every room has no floor to darken.
 */
export const contactShadows = (plan: Plan, items: readonly Item[]): ContactShadow[] =>
  items.flatMap((item) => {
    if (item.mount !== 'floor' || item.elevation > 0) return []
    if (!plan.rooms.some((room) => containsPoint(room.corners, { x: item.position.x, y: item.position.z }))) return []
    const margin = contactMargin(item)
    return localFootprint(item).map((rect) => ({
      item: item.id,
      inner: rectCorners(rect).map((p) => toFloor(item, p)),
      outer: rectCorners({ x0: rect.x0 - margin, x1: rect.x1 + margin, z0: rect.z0 - margin, z1: rect.z1 + margin }).map((p) => toFloor(item, p)),
      opacity: CONTACT_SHADOW.opacity,
    }))
  })

/**
 * A band on the floor along one edge of a room: dark at the wall (`edge`), fading out at `inner`. Where two
 * bands meet in a corner they overlap, so corners come out a little darker than the walls' feet.
 */
export type EdgeBand = { edge: [Point, Point]; inner: [Point, Point]; opacity: number }

export const EDGE_BAND = { width: 18, opacity: 0.22 } as const

/** The floor bands along a room's edges, each running inwards by `EDGE_BAND.width` cm, whichever way the corners go round. */
export const edgeBands = (corners: readonly Point[]): EdgeBand[] => {
  let twiceArea = 0
  corners.forEach((p, i) => {
    const q = corners[(i + 1) % corners.length]
    twiceArea += p.x * q.y - q.x * p.y
  })
  // Corners going round with a positive area have the inside on the left of each edge.
  const side = twiceArea >= 0 ? 1 : -1
  return corners.map((a, i) => {
    const b = corners[(i + 1) % corners.length]
    const length = Math.hypot(b.x - a.x, b.y - a.y) || 1
    const n = { x: (-(b.y - a.y) / length) * side, y: ((b.x - a.x) / length) * side }
    const w = EDGE_BAND.width
    return {
      edge: [a, b],
      inner: [
        { x: a.x + n.x * w, y: a.y + n.y * w },
        { x: b.x + n.x * w, y: b.y + n.y * w },
      ],
      opacity: EDGE_BAND.opacity,
    }
  })
}

const SHADOW_MARGIN = 50 // cm

/** The ball the sun's shadow must cover: every room, up to its walls' tops, with a margin in cm. Null with no rooms. */
export const shadowFrame = (plan: Plan): { centre: Point3; radius: number } | null => {
  const points = plan.rooms.flatMap((room) => room.corners)
  if (points.length === 0) return null
  const height = Math.max(...plan.rooms.map((room) => room.height))
  const xs = points.map((p) => p.x)
  const zs = points.map((p) => p.y)
  const min = { x: Math.min(...xs), z: Math.min(...zs) }
  const max = { x: Math.max(...xs), z: Math.max(...zs) }
  const centre = { x: (min.x + max.x) / 2, y: height / 2, z: (min.z + max.z) / 2 }
  const radius = Math.hypot(max.x - min.x, height, max.z - min.z) / 2 + SHADOW_MARGIN
  return { centre, radius }
}


/** How much the view draws: everything on a capable computer, less on a tablet or a slow one. */
export type Quality = 'high' | 'low'

export const QUALITY = {
  high: { shadowMapSize: 2048, pixelRatio: 2, windowLights: 4 },
  low: { shadowMapSize: 1024, pixelRatio: 1.25, windowLights: 2 },
} as const satisfies Record<Quality, { shadowMapSize: number; pixelRatio: number; windowLights: number }>

/** What the browser says about the device. `cores` and `memory` (GB) are missing where the browser doesn't tell. */
export type Device = { coarsePointer: boolean; cores?: number; memory?: number }

/** The quality to start at: low on a touch screen or a device with 4 cores or 4 GB or less. */
export const startQuality = ({ coarsePointer, cores, memory }: Device): Quality =>
  coarsePointer || (cores !== undefined && cores <= 4) || (memory !== undefined && memory <= 4) ? 'low' : 'high'

/** A moving view slower than this, frame to frame, steps the quality down. 32 ms is about 30 frames a second. */
export const SLOW_FRAME_MS = 32
/** How many frames of movement are timed before deciding. */
export const FRAME_SAMPLES = 20

/**
 * The quality after timing the view while it moved: `frameMs` are the times between frames, newest last.
 * High steps down to low when the middle time of the last `FRAME_SAMPLES` frames is slower than `SLOW_FRAME_MS`.
 * It never steps back up: going back and forth would make the view flicker between looks.
 */
export const nextQuality = (quality: Quality, frameMs: readonly number[]): Quality => {
  if (quality === 'low' || frameMs.length < FRAME_SAMPLES) return quality
  const recent = [...frameMs.slice(-FRAME_SAMPLES)].sort((a, b) => a - b)
  const middle = (recent[FRAME_SAMPLES / 2 - 1] + recent[FRAME_SAMPLES / 2]) / 2
  return middle > SLOW_FRAME_MS ? 'low' : quality
}
