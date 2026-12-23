// Measured sofas: their layouts, measurements, limits, size and parts. See "Measured furniture" in docs/spec.md.
// Parts are in item space (see item.ts): the front faces +Z, so a viewer in front looks towards -Z and
// "left" (as you face the sofa) is the -X side.
// Only type imports from templates.ts: templates.ts imports this module, and a value import back would be a cycle.

import type { FloorRect, Size } from './item.ts'
import type { Dimension, MeasuredTemplate, Measurements } from './templates.ts'
import { CUSHION_RADIUS, cushion, padded, type Part } from './toolkit.ts'

export const SOFA_LAYOUTS = ['straight', 'chaise-left', 'chaise-right', 'corner-left', 'corner-right'] as const

export type SofaLayout = (typeof SOFA_LAYOUTS)[number]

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
 * with before measurements, so a straight sofa without measurements looks the same.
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

const mirrorX = (part: Part): Part => ({ ...part, center: { ...part.center, x: part.center.x === 0 ? 0 : -part.center.x } })

// Arms and backs are as round as the seats they meet.
const armOf = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => padded('arm', x0, x1, y0, y1, z0, z1, undefined, CUSHION_RADIUS)
const backOf = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => padded('back', x0, x1, y0, y1, z0, z1, undefined, CUSHION_RADIUS)

/**
 * The parts of a sofa whose measurements pass `sofaProblems`. Seats run under the back, as before measurements:
 * each seat is a block up to the seat height, and the back stands on it at the rear, up to the height.
 * Every part lies inside the box from `sofaSize`.
 */
export function sofaParts(layout: string, m: Measurements): Part[] {
  const kind = kindOf(layout)
  const { width: w, depth: d, height: h, seatHeight: seat, armWidth: arm } = m
  const back = d - m.seatDepth
  const armHeight = Math.min(m.armHeight, h)
  const length = sofaSize(layout, m).depth
  const left = -w / 2
  const right = w / 2
  const rear = -length / 2
  const front = length / 2
  const rightArm = armOf(right - arm, right, 0, armHeight, rear, rear + d)

  // Built with the chaise or the second side on the left (-X); a right layout is the mirror image.
  let parts: Part[]
  if (kind === 'straight') {
    parts = [
      ...cushion(left + arm, right - arm, 0, seat, rear, rear + d),
      ...backOf(left + arm, right - arm, seat, h, rear, rear + back),
      ...armOf(left, left + arm, 0, armHeight, rear, rear + d),
      ...rightArm,
    ]
  } else if (kind === 'chaise') {
    const chaise = left + m.chaiseWidth
    parts = [
      ...cushion(chaise, right - arm, 0, seat, rear, rear + d),
      ...cushion(left + arm, chaise, 0, seat, rear, front),
      ...backOf(left + arm, right - arm, seat, h, rear, rear + back),
      ...armOf(left, left + arm, 0, armHeight, rear, front),
      ...rightArm,
    ]
  } else {
    // The second side is as deep as the first, but never wider than the sofa.
    const side = left + Math.min(d, w)
    const sideBack = left + Math.min(back, d, w)
    const sideEnd = Math.max(rear + d, front - arm)
    parts = [
      ...cushion(left, right - arm, 0, seat, rear, rear + d),
      ...cushion(left, side, 0, seat, rear + d, sideEnd),
      ...backOf(left, right - arm, seat, h, rear, rear + back),
      ...backOf(left, sideBack, seat, h, rear + back, sideEnd),
      ...armOf(left, side, 0, armHeight, sideEnd, front),
      ...rightArm,
    ]
  }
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
