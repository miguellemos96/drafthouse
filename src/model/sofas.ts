// Measured sofas: their layouts, measurements, limits, size and parts. See "Measured furniture" in docs/spec.md.
// Parts are in item space (see item.ts): the front faces +Z, so a viewer in front looks towards -Z and
// "left" (as you face the sofa) is the -X side.
// Only type imports from templates.ts: templates.ts imports this module, and a value import back would be a cycle.

import type { FloorRect, Size } from './item.ts'
import type { Dimension, MeasuredTemplate, Measurements, Style } from './templates.ts'
import { BACK_CUSHION, cushion, LEG_SHADE, legs, made, modules, padded, roll, SEAT_CUSHION, span, type Crown, type CushionOptions, type Part } from './toolkit.ts'

export const SOFA_LAYOUTS = ['straight', 'chaise-left', 'chaise-right', 'corner-left', 'corner-right'] as const

export type SofaLayout = (typeof SOFA_LAYOUTS)[number]

/**
 * The looks a sofa comes in, the default first. Each one draws in every layout. A chaise sofa starts as one with
 * a chaise longue, at the width those are usually sold in (see research/catalog/living-room.md).
 */
export const SOFA_STYLES: readonly Style[] = [
  { id: 'modern' },
  { id: 'classic' },
  { id: 'scandi' },
  { id: 'chaise', start: { size: { width: 250, depth: 95, height: 85 }, layout: 'chaise-left' } },
]

type Kind = 'straight' | 'chaise' | 'corner'

const kindOf = (layout: string): Kind => (layout.startsWith('chaise') ? 'chaise' : layout.startsWith('corner') ? 'corner' : 'straight')

const COMMON = ['width', 'depth', 'height', 'seatHeight', 'seatDepth', 'armWidth', 'armHeight']

/** The measurements a layout uses, in the order the form shows them. */
export function sofaMeasurementNames(layout: string): string[] {
  const kind = kindOf(layout)
  if (kind === 'chaise') return [...COMMON, 'chaiseWidth', 'chaiseDepth']
  if (kind === 'corner') return [...COMMON, 'cornerLength']
  return [...COMMON]
}

/**
 * Each measurement's default, worked out from the item's size. These are the proportions sofas were drawn
 * with before measurements, so a straight sofa without measurements keeps them.
 */
export function sofaDefaults({ width, depth, height }: Size, layout: string): Measurements {
  const all: Measurements = {
    width,
    depth,
    height,
    seatHeight: Math.min(42, height * 0.5),
    seatDepth: depth - Math.min(20, depth * 0.25),
    armWidth: Math.min(20, width * 0.15),
    armHeight: Math.min(62, height * 0.75),
    chaiseWidth: Math.min(90, width * 0.5),
    chaiseDepth: 160,
    cornerLength: 200,
  }
  return Object.fromEntries(sofaMeasurementNames(layout).map((name) => [name, all[name]]))
}

/** The names of the measurements that break the limits, in form order. Empty when all is well. */
export function sofaProblems(layout: string, m: Measurements): string[] {
  const names = sofaMeasurementNames(layout)
  const wrong = new Set(names.filter((name) => !(Number.isFinite(m[name]) && m[name] > 0)))
  const fits = (name: string, ok: (v: number) => boolean, ...others: string[]) => {
    if (wrong.has(name) || others.some((o) => wrong.has(o))) return
    if (!ok(m[name])) wrong.add(name)
  }
  fits('seatHeight', (v) => v < m.height, 'height')
  fits('seatDepth', (v) => v < m.depth, 'depth')
  fits('armWidth', (v) => 2 * v < m.width, 'width')
  const kind = kindOf(layout)
  if (kind === 'chaise') {
    fits('chaiseWidth', (v) => v < m.width, 'width')
    fits('chaiseDepth', (v) => v > m.depth, 'depth')
  }
  if (kind === 'corner') fits('cornerLength', (v) => v > m.depth, 'depth')
  return names.filter((name) => wrong.has(name))
}

/** The box around the whole sofa: width × depth × height, with the chaise depth or the corner length as the depth. */
export function sofaSize(layout: string, m: Measurements): Size {
  const kind = kindOf(layout)
  const depth = kind === 'chaise' ? m.chaiseDepth : kind === 'corner' ? m.cornerLength : m.depth
  return { width: m.width, depth, height: m.height }
}

const MIRRORED: Record<Crown['face'], Crown['face']> = { top: 'top', front: 'front', left: 'right', right: 'left' }

const mirrorX = (part: Part): Part => ({
  ...part,
  center: { ...part.center, x: part.center.x === 0 ? 0 : -part.center.x },
  ...(part.splay && { splay: { x: -part.splay.x, z: part.splay.z } }),
  ...(part.crown && { crown: { ...part.crown, face: MIRRORED[part.crown.face] } }),
})

/** A block of a sofa seen from above. */
type Block = { x0: number; x1: number; z0: number; z1: number }
/** A run of cushions, split along `along` into cushions of a real width, or one cushion when it's missing. */
type Run = Block & { along?: 'x' | 'z' }
/** A run of back cushions, and the way they face: the front, or the right for the second side's. */
type BackRun = Run & { face: 'front' | 'right' }

/**
 * Where a sofa's pieces stand on the floor, built with the chaise or the second side on the left (-X).
 * `main` is the seat with the main back; `side` is the chaise or the second side, in front of `main`.
 */
interface SofaPlan {
  main: Block
  side?: Block
  seats: Run[]
  backs: BackRun[]
  /** The arms, with the way each one runs. */
  arms: (Block & { along: 'x' | 'z' })[]
  /** The boards behind the back cushions, or the whole upholstered back when there are none. */
  boards: Block[]
  /** The rectangles the feet stand under: `main` and `side` with their arms. */
  ground: { main: Block; side?: Block }
}

/** A seat this narrow beside a corner sofa's corner joins the corner's cushion, in cm. */
const SLIVER = 35

/**
 * The plan of a layout. `loose` is the board behind loose back cushions, if the sofa has them: the seats then run
 * under those cushions up to the board, so there is no hollow behind them. With `wholeSide`, the second side of a
 * corner sofa has one long back cushion, as deep as the back with no board while a cushion can be that thick.
 */
function sofaPlan(layout: string, m: Measurements, loose?: { board: number; wholeSide?: true }): SofaPlan {
  const kind = kindOf(layout)
  const { width: w, depth: d, armWidth: arm } = m
  const back = d - m.seatDepth
  const length = sofaSize(layout, m).depth
  const left = -w / 2
  const right = w / 2
  const rear = -length / 2
  const front = length / 2
  const lip = rear + d
  const seatBack = rear + back
  const inner = right - arm
  // A deep back gets a thicker board, not a thicker cushion.
  const boardFor = (thickness: number) =>
    loose ? Math.max(Math.min(loose.board, thickness * 0.4, w * 0.1), thickness - BACK_CUSHION.thickness.max) : Math.min(thickness, w)
  const board = boardFor(back)
  const seatRear = loose ? rear + board : seatBack
  const rightArm = { x0: inner, x1: right, z0: rear, z1: lip, along: 'z' } as const
  const wide = { x0: left, x1: right, z0: rear, z1: lip }

  if (kind === 'corner') {
    // As in the modern sofa: the second side is as deep as the first, but never wider than the sofa.
    const side = left + Math.min(d, w)
    const sideBack = left + Math.min(back, d, w)
    const sideEnd = Math.max(lip, front - arm)
    const corner = inner - side <= SLIVER ? inner : side
    const sideThickness = sideBack - left
    const sideBoard = loose?.wholeSide && sideThickness <= BACK_CUSHION.thickness.max ? 0 : boardFor(sideThickness)
    const sideRear = loose ? left + sideBoard : sideBack
    return {
      main: { x0: left, x1: inner, z0: rear, z1: lip },
      side: { x0: left, x1: side, z0: lip, z1: sideEnd },
      seats: [
        { x0: sideRear, x1: corner, z0: seatRear, z1: lip },
        { x0: corner, x1: inner, z0: seatRear, z1: lip, along: 'x' },
        { x0: sideRear, x1: side, z0: lip, z1: sideEnd, along: 'z' },
      ],
      // Split where the seats are, so the seams line up. The main back's first cushion fills the corner.
      backs: [
        { x0: left + sideBoard, x1: corner, z0: rear + board, z1: seatBack, face: 'front' },
        { x0: corner, x1: inner, z0: rear + board, z1: seatBack, along: 'x', face: 'front' },
        ...(loose?.wholeSide
          ? [{ x0: left + sideBoard, x1: sideBack, z0: seatBack, z1: sideEnd, face: 'right' } as const]
          : [
              { x0: left + sideBoard, x1: sideBack, z0: seatBack, z1: lip, face: 'right' } as const,
              { x0: left + sideBoard, x1: sideBack, z0: lip, z1: sideEnd, along: 'z', face: 'right' } as const,
            ]),
      ],
      arms: [{ x0: left, x1: side, z0: sideEnd, z1: front, along: 'x' }, rightArm],
      boards: [
        { x0: left, x1: inner, z0: rear, z1: rear + board },
        { x0: left, x1: left + sideBoard, z0: rear + board, z1: sideEnd },
      ],
      ground: { main: wide, side: { x0: left, x1: side, z0: lip, z1: front } },
    }
  }

  const main = { x0: left + arm, x1: inner, z0: rear, z1: lip }
  const boards = [{ x0: left + arm, x1: inner, z0: rear, z1: rear + board }]
  if (kind === 'straight') {
    return {
      main,
      seats: [{ ...main, z0: seatRear, along: 'x' }],
      backs: [{ ...main, z0: rear + board, z1: seatBack, along: 'x', face: 'front' }],
      arms: [{ x0: left, x1: left + arm, z0: rear, z1: lip, along: 'z' }, rightArm],
      boards,
      ground: { main: wide },
    }
  }
  // The chaise's own seat, if it's wider than its arm.
  const chaise = Math.min(Math.max(left + m.chaiseWidth, left + arm), inner)
  return {
    main,
    side: { x0: left + arm, x1: chaise, z0: lip, z1: front },
    seats: [
      { x0: left + arm, x1: chaise, z0: seatRear, z1: front },
      { x0: chaise, x1: inner, z0: seatRear, z1: lip, along: 'x' },
    ],
    backs: [
      { x0: left + arm, x1: chaise, z0: rear + board, z1: seatBack, face: 'front' },
      { x0: chaise, x1: inner, z0: rear + board, z1: seatBack, along: 'x', face: 'front' },
    ],
    arms: [{ x0: left, x1: left + arm, z0: rear, z1: front, along: 'z' }, rightArm],
    boards,
    ground: { main: wide, side: { x0: left, x1: Math.max(chaise, left + arm), z0: lip, z1: front } },
  }
}

/** The gap between two cushions, in cm. */
const CUSHION_GAP = 0.8
/** The upholstered base is a little darker, so the cushions on it read as separate. */
const BASE_SHADE = -0.12

/** A back thinner than this, or that stands up less above the seat, has no room for cushions: it is one padded back. In cm. */
const MIN_LOOSE_BACK = 18

/** What sets a style apart. All lengths are real sizes in cm: a wider sofa gets more cushions, not wider ones. */
interface SofaLook {
  /** What the sofa stands on, and how far that lifts it off the floor. Missing: its base stands on the floor. */
  stand?: 'bun' | 'legs' | 'plinth'
  lift: number
  /** The shade of the base and the boards. Missing: the sofa's own colour. */
  baseShade?: number
  /** The width a cushion aims for. */
  module: number
  cushion: { thickness: number; radius: number; piping?: true }
  arm: { rolled?: true; radius: number }
  /**
   * Loose back cushions in front of a board that ends `drop` below their top. The board is thicker than the arms'
   * rounding, so no light shows where they meet. Missing: one upholstered back. See `sofaPlan` for `wholeSide`.
   */
  looseBack?: { board: number; drop: number; radius: number; wholeSide?: true }
}

/** The default style, and the armchair's. */
const MODERN: SofaLook = {
  lift: 0, module: 65, cushion: { thickness: SEAT_CUSHION.thickness.default, radius: SEAT_CUSHION.radius.default }, arm: { radius: 5 },
  looseBack: { board: 6, drop: 3, radius: BACK_CUSHION.radius.default, wholeSide: true },
}

const LOOKS: Record<string, SofaLook> = {
  classic: { stand: 'bun', lift: 7, baseShade: BASE_SHADE, module: 65, cushion: { thickness: 15, radius: 6, piping: true }, arm: { rolled: true, radius: 3 } },
  scandi: {
    stand: 'legs', lift: 16, baseShade: BASE_SHADE, module: 65, cushion: { thickness: 12, radius: 4 }, arm: { radius: 2 },
    looseBack: { board: 5, drop: 6, radius: 4 },
  },
  chaise: {
    stand: 'plinth', lift: 5, baseShade: BASE_SHADE, module: 80, cushion: { thickness: 18, radius: 8 }, arm: { radius: 6 },
    looseBack: { board: 8, drop: 10, radius: 8 },
  },
}

/** The cushions of a run, from y0 to y1. */
const cushions = ({ x0, x1, z0, z1, along }: Run, y0: number, y1: number, module: number, shape: CushionOptions): Part[] => {
  const from = along === 'z' ? z0 : x0
  const to = along === 'z' ? z1 : x1
  if (to <= from) return []
  const pieces = along ? modules(to - from, module, 1, Infinity, CUSHION_GAP) : [{ center: 0, length: to - from }]
  return pieces.flatMap(({ center, length }) => {
    const a = (from + to) / 2 + center - length / 2
    return along === 'z'
      ? cushion(x0, x1, y0, y1, a, a + length, undefined, shape)
      : cushion(a, a + length, y0, y1, z0, z1, undefined, shape)
  })
}

/** Four feet under `main`, and two more under the front of the side. */
function feet(stand: 'bun' | 'legs', { main, side }: SofaPlan['ground'], height: number): Part[] {
  const under = ({ x0, x1, z0, z1 }: Block) => {
    const size = { width: x1 - x0, depth: z1 - z0 }
    const thickness = Math.min(stand === 'bun' ? 8 : 5, size.width * 0.2, size.depth * 0.2)
    const shape = stand === 'bun' ? { inset: 3, taper: 0.7 } : { inset: 6, taper: 0.6, splay: 3 }
    return legs(size, thickness, height, 'cylinder', shape).map((leg) => ({
      ...leg,
      center: { ...leg.center, x: leg.center.x + (x0 + x1) / 2, z: leg.center.z + (z0 + z1) / 2 },
    }))
  }
  // legs() lists the back two first.
  return made('wood', [...under(main), ...(side ? under(side).slice(2) : [])])
}

/** A plinth under the whole sofa, set back from its edges. */
function plinth({ main, side }: SofaPlan['ground'], height: number): Part[] {
  const inset = Math.min(4, (main.x1 - main.x0) * 0.1, (main.z1 - main.z0) * 0.1)
  const under = ({ x0, x1, z0, z1 }: Block, z = z0 + inset) => span(x0 + inset, x1 - inset, 0, height, z, z1 - inset, LEG_SHADE)
  return made('wood', [...under(main), ...(side ? under(side, main.z1 - inset) : [])])
}

/** An arm: a padded block, or a narrower one under a roll that hangs over its outer side. */
function styledArm(block: SofaPlan['arms'][number], y0: number, y1: number, { rolled, radius }: SofaLook['arm']): Part[] {
  const { x0, x1, z0, z1, along } = block
  if (!rolled) return padded('arm', x0, x1, y0, y1, z0, z1, undefined, radius)
  const across = along === 'z' ? x1 - x0 : z1 - z0
  const diameter = Math.min(across, (y1 - y0) * 0.6)
  const over = across * 0.2
  // The block's ends stay just behind the roll's, so the two never share a face.
  const end = Math.min(1, (along === 'z' ? z1 - z0 : x1 - x0) * 0.1)
  const body =
    along === 'x' ? { x0: x0 + end, x1: x1 - end, z0, z1: z1 - over }
    : x0 < 0 ? { x0: x0 + over, x1, z0: z0 + end, z1: z1 - end }
    : { x0, x1: x1 - over, z0: z0 + end, z1: z1 - end }
  return [
    ...padded('arm', body.x0, body.x1, y0, y1 - diameter / 2, body.z0, body.z1, undefined, radius),
    ...roll(along, x0, x1, y1, z0, z1, diameter),
  ]
}

/** A sofa in one of LOOKS, with the chaise or the second side on the left. Seat tops are at the seat height. */
function styledParts(layout: string, m: Measurements, look: SofaLook): Part[] {
  const { height: h, seatHeight: seat } = m
  const loose = Math.min(m.depth - m.seatDepth, h - seat) < MIN_LOOSE_BACK ? undefined : look.looseBack
  const plan = sofaPlan(layout, m, loose)
  const armHeight = Math.min(m.armHeight, h)
  // On a tiny sofa the stand and the cushions shrink, so the rest still has room.
  const lift = Math.min(look.lift, seat * 0.4, armHeight * 0.4)
  const base = seat - Math.min(look.cushion.thickness, (seat - lift) * 0.6)
  const boardTop = h - Math.min(loose?.drop ?? 0, (h - seat) * 0.3)
  const seatShape: CushionOptions = { radius: look.cushion.radius, crown: { height: SEAT_CUSHION.crown.default, face: 'top' }, piping: look.cushion.piping }
  const block = ({ x0, x1, z0, z1 }: Block, y0: number, y1: number) => padded('back', x0, x1, y0, y1, z0, z1, look.baseShade, 2)
  return [
    ...(look.stand === 'plinth' ? plinth(plan.ground, lift) : look.stand ? feet(look.stand, plan.ground, lift) : []),
    ...[plan.main, ...(plan.side ? [plan.side] : [])].flatMap((b) => block(b, lift, base)),
    ...plan.seats.flatMap((run) => cushions(run, base, seat, look.module, seatShape)),
    ...(loose
      ? [
          ...plan.boards.flatMap((b) => block(b, base, boardTop)),
          ...plan.backs.flatMap((run) => cushions(run, seat, h, look.module, { radius: loose.radius, crown: { height: BACK_CUSHION.crown.default, face: run.face } })),
        ]
      : plan.boards.flatMap(({ x0, x1, z0, z1 }) => padded('back', x0, x1, base, h, z0, z1, undefined, 5))),
    ...plan.arms.flatMap((arm) => styledArm(arm, lift, armHeight, look.arm)),
  ]
}

/**
 * The parts of a sofa whose measurements pass `sofaProblems`, in one of SOFA_STYLES. Every part lies inside
 * the box from `sofaSize`, and the footprint is the same in every style.
 */
export function sofaParts(layout: string, m: Measurements, style?: string): Part[] {
  const look = style !== undefined && Object.hasOwn(LOOKS, style) ? LOOKS[style] : MODERN
  const parts = styledParts(layout, m, look)
  return layout.endsWith('right') ? parts.map(mirrorX) : parts
}

/**
 * The rectangles a sofa covers on the floor, in item space: the whole box for a straight sofa; for a chaise
 * or a corner, the main seat (width × depth, at the back) and the chaise or second side, which runs from the
 * back to the front on its side. The two overlap at the back, and the empty corner of the L is in neither.
 */
export function sofaFootprint(layout: string, m: Measurements): FloorRect[] {
  const kind = kindOf(layout)
  const { width: w, depth: d } = m
  const length = sofaSize(layout, m).depth
  const rear = -length / 2
  const front = length / 2
  if (kind === 'straight') return [{ x0: -w / 2, x1: w / 2, z0: rear, z1: front }]
  const sideWidth = kind === 'chaise' ? m.chaiseWidth : Math.min(d, w)
  const rects: FloorRect[] = [
    { x0: -w / 2, x1: w / 2, z0: rear, z1: rear + d },
    { x0: -w / 2, x1: -w / 2 + sideWidth, z0: rear, z1: front },
  ]
  // + 0: no -0 from mirroring a centred edge.
  return layout.endsWith('right') ? rects.map((r) => ({ ...r, x0: -r.x1 + 0, x1: -r.x0 + 0 })) : rects
}

/** How far a dimension line stands off the sofa in the drawing, in cm. */
const GAP = 15

/**
 * Where each measurement of the layout goes in the labelled drawing (see `Dimension` in templates.ts): the
 * widths and depths in the top view, the heights in the front view. Built for the left layouts, then mirrored.
 */
export function sofaDimensions(layout: string, m: Measurements): Dimension[] {
  const kind = kindOf(layout)
  const { width: w, depth: d, height: h, armWidth: arm } = m
  const length = sofaSize(layout, m).depth
  const left = -w / 2
  const right = w / 2
  const rear = -length / 2
  const front = length / 2
  const back = d - m.seatDepth
  const line = (name: string, view: Dimension['view'], ax: number, ay: number, bx: number, by: number, offset: number): Dimension => ({
    name,
    view,
    a: { x: ax, y: ay },
    b: { x: bx, y: by },
    offset,
  })
  const inSeat = right - arm - Math.min(GAP, (w - 2 * arm) / 4)
  const dims = [
    line('width', 'top', left, rear, right, rear, -GAP),
    line('depth', 'top', right, rear, right, rear + d, GAP),
    line('height', 'front', left, 0, left, -h, -GAP),
    line('seatHeight', 'front', inSeat, 0, inSeat, -m.seatHeight, 0),
    line('seatDepth', 'top', inSeat, rear + back, inSeat, rear + d, 0),
    line('armWidth', 'top', right - arm, rear + d, right, rear + d, GAP),
    line('armHeight', 'front', right, 0, right, -Math.min(m.armHeight, h), GAP),
  ]
  if (kind === 'chaise') {
    dims.push(line('chaiseWidth', 'top', left, front, left + m.chaiseWidth, front, GAP))
    dims.push(line('chaiseDepth', 'top', left, rear, left, front, -GAP))
  }
  if (kind === 'corner') dims.push(line('cornerLength', 'top', left, rear, left, front, -GAP))
  const order = sofaMeasurementNames(layout)
  dims.sort((p, q) => order.indexOf(p.name) - order.indexOf(q.name))
  if (!layout.endsWith('right')) return dims
  // Mirrored: x changes sign, and an upright line's offset moves to the other side. + 0: no -0.
  return dims.map((dim) => ({
    ...dim,
    a: { x: -dim.a.x + 0, y: dim.a.y },
    b: { x: -dim.b.x + 0, y: dim.b.y },
    offset: dim.a.x === dim.b.x ? -dim.offset + 0 : dim.offset,
  }))
}

export const sofaMeasured: MeasuredTemplate = {
  layouts: SOFA_LAYOUTS,
  measurementNames: sofaMeasurementNames,
  defaults: sofaDefaults,
  problems: sofaProblems,
  size: sofaSize,
  parts: sofaParts,
  footprint: sofaFootprint,
  dimensions: sofaDimensions,
}
