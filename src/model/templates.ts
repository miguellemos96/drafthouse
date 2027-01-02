// Templates turn an item's size into simple 3D parts, in item space (see item.ts), drawn with the
// pieces of the drawing toolkit (toolkit.ts).
// Every part lies inside the box from (-width/2, 0, -depth/2) to (width/2, height, depth/2).
// Each fixed measurement (a leg's thickness, a seat's height) is capped by a share of the
// size, so tiny or odd sizes still give positive parts that fit.

import type { FloorRect, Mount, Size } from './item.ts'
import { SOFA_STYLES, sofaDefaults, sofaMeasured, sofaParts } from './sofas.ts'
import { box, clamp, CUSHION_RADIUS, cylinder, disc, edged, frame, LEG_SHADE, legs, made, modules, padded, panel, roundedSlab, sidePanels, uprightSplay, type Part } from './toolkit.ts'

export type { Part }

/** Named sizes of a measured item's parts, in cm, such as `seatHeight`. See "Measurement" in docs/spec.md. */
export type Measurements = Record<string, number>

/**
 * The recipe of a measured template: its layouts and measurements. Every function that takes a layout
 * expects one of `layouts`.
 */
export interface MeasuredTemplate {
  /** The first one is the default, used when an item has measurements but no layout. */
  layouts: readonly string[]
  /** The measurements a layout uses, in the order the form shows them. */
  measurementNames: (layout: string) => string[]
  /** Each measurement's default, worked out from the item's size. */
  defaults: (size: Size, layout: string) => Measurements
  /** The names of the measurements that break the limits. Empty when all is well. */
  problems: (layout: string, measurements: Measurements) => string[]
  /** The item's size: the box around the whole shape. */
  size: (layout: string, measurements: Measurements) => Size
  /** The parts, for measurements without problems, in the given style or the first one. */
  parts: (layout: string, measurements: Measurements, style?: string) => Part[]
  /** The rectangles the shape covers on the floor, in item space, for measurements without problems. */
  footprint: (layout: string, measurements: Measurements) => FloorRect[]
  /** Where each measurement of a layout goes in the form's labelled drawing, for measurements without problems. */
  dimensions: (layout: string, measurements: Measurements) => Dimension[]
}

/**
 * One measurement in a labelled drawing: a line from `a` to `b` in one view, moved `offset` cm to one side
 * (down for a level line, right for an upright one; negative is the other way). Drawing coordinates have
 * y pointing down: in the top view x and y are the item's x and z (the front is at the bottom), and in the
 * front view they are x and minus the height (the floor is at y 0).
 */
export interface Dimension {
  name: string
  view: 'top' | 'front'
  a: { x: number; y: number }
  b: { x: number; y: number }
  offset: number
}

/** One look of a template. A style only changes how an item is drawn: its size and footprint stay the same. */
export interface Style {
  id: string
  /** What a new item in this style starts with, when it isn't the template's default size and first layout. */
  start?: { size: Size; layout: string }
}

export interface Template {
  defaultSize: Size
  defaultMount: Mount
  /**
   * The parts for this size. Only the lamp looks at the mount: a ceiling lamp hangs down. Only a template
   * with `outlines` looks at the outline; a missing one is square. Only a template with `styles` looks at the
   * style; a missing one is the first.
   */
  parts: (size: Size, mount?: Mount, outline?: Outline, style?: string) => Part[]
  /** Present on a template drawn in several styles. The first one is the default. */
  styles?: readonly Style[]
  /** Present on a template that can be drawn square, rounded or oval from above: a table or a rug. */
  outlines?: true
  /** Present on a measured template. An item without a layout or measurements is still drawn by `parts`. */
  measured?: MeasuredTemplate
}

/** What a measured item is built from: its layout, and every measurement, with defaults for the missing ones. */
export interface Resolved {
  layout: string
  measurements: Measurements
  /** The measurements that break the limits; an unknown layout is listed as `layout`. */
  problems: string[]
}

/**
 * Fills in a measured item's layout and measurements. Returns null when the item has neither, or its
 * template isn't measured: such an item is drawn from its size alone.
 */
export function resolveMeasured(
  template: Template,
  item: { size: Size; layout?: string; measurements?: Measurements },
): Resolved | null {
  const { measured } = template
  if (!measured || (item.layout === undefined && item.measurements === undefined)) return null
  const layout = item.layout ?? measured.layouts[0]
  if (!measured.layouts.includes(layout)) return { layout, measurements: {}, problems: ['layout'] }
  const measurements = { ...measured.defaults(item.size, layout), ...item.measurements }
  return { layout, measurements, problems: measured.problems(layout, measurements) }
}

// A base with seat and back cushions and two arms: a straight sofa with the default measurements for its size.
// Used by the sofa and the armchair.
const upholstered = (size: Size, style?: string): Part[] => sofaParts('straight', sofaDefaults(size, 'straight'), style)

/** Height per shelf: one shelf per ~35 cm of height, and at least one. */
const SHELF_SPACING = 35

/** At most this many shelves: a 1000 cm shelf, the tallest an item can be, has 29 (#186). */
const MAX_SHELVES = 30

export const shelfCount = (height: number): number =>
  Math.min(MAX_SHELVES, Math.max(1, Math.round(height / SHELF_SPACING)))

// Two sides and shelves from the bottom to the top, evenly spaced.
function shelfParts({ width, depth, height }: Size): Part[] {
  const side = Math.min(2, width * 0.1)
  const count = shelfCount(height)
  const board = Math.min(2, (height * 0.5) / count)
  const step = count > 1 ? (height - board) / (count - 1) : 0
  const shelves = Array.from({ length: count }, (_, i) => edged('shelf', panel(0, i * step, 0, width - 2 * side, board, depth)))
  return [...sidePanels(width, depth, side, height), ...shelves]
}

// Base, pole and shade. A ceiling lamp is a pendant: a canopy at the top, a cord, and the shade at the bottom.
function lampParts({ width, depth, height }: Size, mount: Mount = 'floor'): Part[] {
  const shadeHeight = Math.min(30, height * 0.3)
  const end = Math.min(3, height * 0.05)
  const pole = Math.min(3, width * 0.1, depth * 0.1)
  const stem = height - shadeHeight - end
  if (mount === 'ceiling') {
    const canopy = Math.min(12, width * 0.4, depth * 0.4)
    return [
      cylinder(0, 0, 0, width, shadeHeight, depth, 0.3),
      cylinder(0, shadeHeight, 0, pole, stem, pole, LEG_SHADE),
      cylinder(0, height - end, 0, canopy, end, canopy, LEG_SHADE),
    ]
  }
  const base = Math.min(30, width * 0.6, depth * 0.6)
  return [
    cylinder(0, 0, 0, base, end, base, LEG_SHADE),
    cylinder(0, end, 0, pole, stem, pole, LEG_SHADE),
    cylinder(0, height - shadeHeight, 0, width, shadeHeight, depth, 0.3),
  ]
}

/** How a tabletop or a rug looks from above: square corners, rounded corners, or an oval with round ends half the depth across. */
export type Outline = 'square' | 'rounded' | 'oval'

/** Every outline, in the order the form and the panel list them. */
export const OUTLINES: readonly Outline[] = ['square', 'rounded', 'oval']

/** A tabletop's corner radius in plan, in cm: the allowed range and the default. */
export const TABLETOP_RADIUS = { min: 3, max: 15, default: 5 }
/** A tabletop's edge bevel, in cm. A square top's edges are chamfered by the same amount. */
export const TABLETOP_BEVEL = { min: 0.3, max: 1, default: 0.5 }
/** A rug's corner radius in plan, in cm. */
export const RUG_RADIUS = { min: 2, max: 10, default: 3 }

/** A table's legs: how thick they are at the top and how far in from the edge, in cm, and foot ÷ top thickness. */
const TABLE_LEG = { thickness: 6, inset: 6, taper: 0.7 }
/** A chair's legs, as a table's, and how far each foot is splayed outward, in cm. */
const CHAIR_LEG = { thickness: 4, inset: 2, taper: 0.7, splay: 2 }

/** The corner radius for an outline: an oval's is half the depth, which the toolkit caps at half the shorter side. */
const outlineRadius = (outline: Outline, depth: number, radius: number) =>
  outline === 'square' ? 0 : outline === 'oval' ? depth / 2 : radius

/**
 * A table: a top on four legs. The top is square by default, and can have rounded corners (see TABLETOP_RADIUS
 * and TABLETOP_BEVEL) or be oval. The legs stand in from the edge, and further in under a rounded or oval top so
 * they stay under it. They taper on their two inside faces only.
 */
export function tableParts(
  size: Size, outline: Outline = 'square', cornerRadius = TABLETOP_RADIUS.default, bevel = TABLETOP_BEVEL.default,
): Part[] {
  const top = Math.min(4, size.height * 0.1)
  const leg = Math.min(TABLE_LEG.thickness, size.width * 0.1, size.depth * 0.1)
  const legHeight = size.height - top
  const radius = outlineRadius(outline, size.depth, clamp(cornerRadius, TABLETOP_RADIUS))
  const slab = roundedSlab(0, legHeight, 0, size.width, top, size.depth, radius, clamp(bevel, TABLETOP_BEVEL))
  const tabletop = slab.shape === 'box' ? edged('shelf', slab, bevel) : slab
  // A leg's outer corner sits on the arc of the top's underside, which the bevel pulls in.
  const r = slab.cornerRadius ?? 0
  const rim = r > 0 ? r - (r - (slab.bevel ?? 0)) / Math.SQRT2 : 0
  const { inset, taper } = TABLE_LEG
  const under = { width: size.width - 2 * rim, depth: size.depth - 2 * rim }
  return made('wood', [tabletop, ...legs(under, leg, legHeight, 'box', { inset, taper, splay: uprightSplay(leg, taper) })])
}

/** A rug: one flat slab, at most 1 cm thick, square by default (see RUG_RADIUS for rounded corners). */
export function rugParts({ width, depth, height }: Size, outline: Outline = 'square', cornerRadius = RUG_RADIUS.default): Part[] {
  return [roundedSlab(0, 0, 0, width, Math.min(1, height), depth, outlineRadius(outline, depth, clamp(cornerRadius, RUG_RADIUS)))]
}

/** The width a wardrobe's doors aim for, in cm. */
const DOOR_WIDTH = 50

export const templates = {
  box: {
    defaultSize: { width: 50, depth: 50, height: 50 },
    defaultMount: 'floor',
    parts: ({ width, depth, height }) => [box(0, 0, 0, width, height, depth)],
  },
  sofa: {
    defaultSize: { width: 210, depth: 95, height: 83 },
    defaultMount: 'floor',
    parts: (size: Size, _mount?: Mount, _outline?: Outline, style?: string) => upholstered(size, style),
    styles: SOFA_STYLES,
    measured: sofaMeasured,
  },
  armchair: {
    defaultSize: { width: 80, depth: 85, height: 80 },
    defaultMount: 'floor',
    parts: (size) => upholstered(size),
  },
  chair: {
    defaultSize: { width: 45, depth: 50, height: 85 },
    defaultMount: 'floor',
    parts: (size) => {
      const { width, depth, height } = size
      const seat = Math.min(45, height * 0.55)
      const thickness = Math.min(4, height * 0.08)
      const back = Math.min(4, depth * 0.1)
      const leg = Math.min(CHAIR_LEG.thickness, width * 0.15, depth * 0.15)
      const legHeight = seat - thickness
      return made('wood', [
        edged('shelf', panel(0, legHeight, 0, width, thickness, depth)),
        edged('shelf', panel(0, seat, -depth / 2 + back / 2, width, height - seat, back)),
        ...legs(size, leg, legHeight, 'cylinder', CHAIR_LEG),
      ])
    },
  },
  table: {
    defaultSize: { width: 160, depth: 90, height: 75 },
    defaultMount: 'floor',
    parts: (size: Size, _mount?: Mount, outline?: Outline) => tableParts(size, outline),
    outlines: true,
  },
  desk: {
    defaultSize: { width: 120, depth: 60, height: 75 },
    defaultMount: 'floor',
    parts: ({ width, depth, height }) => {
      const top = Math.min(3, height * 0.1)
      const side = Math.min(3, width * 0.1)
      const sideHeight = height - top
      return made('wood', [edged('shelf', panel(0, sideHeight, 0, width, top, depth)), ...sidePanels(width, depth, side, sideHeight)])
    },
  },
  bed: {
    defaultSize: { width: 160, depth: 210, height: 100 },
    defaultMount: 'floor',
    parts: ({ width, depth, height }) => {
      const head = Math.min(8, depth * 0.1)
      const base = Math.min(30, height * 0.3)
      const mattress = Math.min(20, height * 0.2)
      const inset = Math.min(2, width * 0.02, depth * 0.02)
      const front = depth / 2
      const back = -depth / 2 + head
      return [
        ...made('wood', [edged('carcass', box(0, 0, (back + front) / 2, width, base, front - back, -0.2))]),
        ...padded('mattress', -width / 2 + inset, width / 2 - inset, base, base + mattress, back + inset, front - inset, 0.3, CUSHION_RADIUS),
        ...made('wood', [edged('headboard', panel(0, 0, -depth / 2 + head / 2, width, height, head, -0.2))]),
      ]
    },
  },
  wardrobe: {
    defaultSize: { width: 100, depth: 60, height: 200 },
    defaultMount: 'floor',
    parts: ({ width, depth, height }) => {
      const door = Math.min(2, depth * 0.05)
      const gap = Math.min(0.5, width * 0.01)
      const doorZ = depth / 2 - door / 2
      return made('wood', [
        edged('carcass', box(0, 0, -door / 2, width, height, depth - door)),
        ...modules(width, DOOR_WIDTH, 1, 6, gap).map((piece) => edged('door', panel(piece.center, 0, doorZ, piece.length, height, door, 0.1))),
      ])
    },
  },
  shelf: {
    defaultSize: { width: 80, depth: 30, height: 140 },
    defaultMount: 'floor',
    parts: (size) => made('wood', shelfParts(size)),
  },
  'tv-unit': {
    defaultSize: { width: 160, depth: 40, height: 50 },
    defaultMount: 'floor',
    parts: ({ width, depth, height }) => made('wood', [edged('carcass', box(0, 0, 0, width, height, depth))]),
  },
  rug: {
    defaultSize: { width: 200, depth: 140, height: 1 },
    defaultMount: 'floor',
    parts: (size: Size, _mount?: Mount, outline?: Outline) => rugParts(size, outline),
    outlines: true,
  },
  lamp: {
    defaultSize: { width: 40, depth: 40, height: 160 },
    defaultMount: 'floor',
    parts: lampParts,
  },
  'wall-panel': {
    defaultSize: { width: 60, depth: 3, height: 80 },
    defaultMount: 'wall',
    parts: ({ width, depth, height }) => [edged('carcass', box(0, 0, 0, width, height, depth))],
  },
  toilet: {
    defaultSize: { width: 38, depth: 68, height: 78 },
    defaultMount: 'floor',
    // Bowl and seat at the front, tank at the back (-Z), against the wall.
    parts: ({ width, depth, height }) => {
      const tank = Math.min(18, depth * 0.3)
      const bowlDepth = depth - tank
      const seatTop = Math.min(42, height * 0.55)
      const seat = Math.min(3, seatTop * 0.1)
      const bowlHeight = seatTop - seat
      const bowlWidth = width * 0.85
      const bowlZ = -depth / 2 + tank + bowlDepth / 2
      return [
        cylinder(0, 0, bowlZ, bowlWidth, bowlHeight, bowlDepth),
        cylinder(0, bowlHeight, bowlZ, bowlWidth, seat, bowlDepth, 0.2),
        edged('carcass', box(0, bowlHeight / 2, -depth / 2 + tank / 2, width, height - bowlHeight / 2, tank)),
      ]
    },
  },
  bidet: {
    defaultSize: { width: 37, depth: 54, height: 40 },
    defaultMount: 'floor',
    parts: ({ width, depth, height }) => {
      const rim = Math.min(15, height * 0.4)
      return [
        edged('carcass', box(0, 0, 0, width * 0.6, height - rim, depth * 0.7, -0.1)),
        cylinder(0, height - rim, 0, width, rim, depth),
      ]
    },
  },
  sink: {
    defaultSize: { width: 60, depth: 45, height: 85 },
    defaultMount: 'floor',
    // A basin on a pedestal.
    parts: ({ width, depth, height }) => {
      const basin = Math.min(18, height * 0.3)
      const pedestal = Math.min(20, width * 0.4, depth * 0.6)
      return [
        cylinder(0, 0, 0, pedestal, height - basin, pedestal, -0.1),
        edged('carcass', box(0, height - basin, 0, width, basin, depth)),
      ]
    },
  },
  'shower-tray': {
    defaultSize: { width: 90, depth: 90, height: 4 },
    defaultMount: 'floor',
    parts: ({ width, depth, height }) => [edged('carcass', box(0, 0, 0, width, Math.min(4, height), depth))],
  },
  bathtub: {
    defaultSize: { width: 170, depth: 75, height: 55 },
    defaultMount: 'floor',
    // A low bottom between four full-height sides, so the hollow inside shows.
    parts: ({ width, depth, height }) => {
      const side = Math.min(8, width * 0.15, depth * 0.15)
      const bottom = Math.min(5, height * 0.2)
      return [panel(0, 0, 0, width - 2 * side, bottom, depth - 2 * side, 0.2), ...frame({ width, depth }, side, height)]
    },
  },
  hob: {
    defaultSize: { width: 60, depth: 52, height: 5 },
    defaultMount: 'on-item',
    // A thin slab with 4 burner discs on top.
    parts: ({ width, depth, height }) => {
      const burner = Math.min(0.5, height * 0.2)
      const slab = height - burner
      const diameter = Math.min(20, width * 0.3, depth * 0.3)
      const burners = [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ].map(([sx, sz]) => cylinder((sx * width) / 4, slab, (sz * depth) / 4, diameter, burner, diameter, -0.4))
      return [edged('carcass', box(0, 0, 0, width, slab, depth)), ...burners]
    },
  },
  oven: {
    defaultSize: { width: 60, depth: 57, height: 60 },
    defaultMount: 'floor',
    // A body with a dark door panel on the front, below a strip for the controls.
    parts: ({ width, depth, height }) => {
      const door = Math.min(3, depth * 0.1)
      return [
        edged('carcass', box(0, 0, -door / 2, width, height, depth - door)),
        edged('door', panel(0, 0, depth / 2 - door / 2, width, height * 0.8, door, -0.4)),
      ]
    },
  },
  'cooker-hood': {
    defaultSize: { width: 60, depth: 50, height: 90 },
    defaultMount: 'wall',
    // A canopy at the bottom and a narrower chimney above it, against the wall (-Z).
    parts: ({ width, depth, height }) => {
      const canopy = Math.min(15, height * 0.3)
      const chimneyWidth = Math.min(30, width * 0.5)
      const chimneyDepth = Math.min(25, depth * 0.5)
      return [
        edged('carcass', box(0, 0, 0, width, canopy, depth)),
        edged('carcass', box(0, canopy, -depth / 2 + chimneyDepth / 2, chimneyWidth, height - canopy, chimneyDepth)),
      ]
    },
  },
  fridge: {
    defaultSize: { width: 60, depth: 65, height: 185 },
    defaultMount: 'floor',
    // A body with a lower and an upper door on the front.
    parts: ({ width, depth, height }) => {
      const door = Math.min(4, depth * 0.1)
      const gap = Math.min(1, height * 0.01)
      const lower = (height - gap) * 0.35
      const doorZ = depth / 2 - door / 2
      return [
        edged('carcass', box(0, 0, -door / 2, width, height, depth - door)),
        edged('door', panel(0, 0, doorZ, width, lower, door, 0.1)),
        edged('door', panel(0, lower + gap, doorZ, width, height - lower - gap, door, 0.1)),
      ]
    },
  },
  washer: {
    // Also used for dryers: they are the same shape, and the name tells them apart.
    defaultSize: { width: 60, depth: 60, height: 85 },
    defaultMount: 'floor',
    // A body with a round door on the front.
    parts: ({ width, depth, height }) => {
      const door = Math.min(3, depth * 0.1)
      const diameter = Math.min(35, width * 0.6, height * 0.6)
      return [edged('carcass', box(0, 0, -door / 2, width, height, depth - door)), disc(0, height * 0.45, depth / 2 - door / 2, diameter, door, -0.4)]
    },
  },
} satisfies Record<string, Template>

export type TemplateId = keyof typeof templates

export const templateIds = Object.keys(templates) as TemplateId[]
