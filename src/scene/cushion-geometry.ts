// A crowned cushion: a rounded box with one face that bulges out in its middle, and a cord around that face if it has
// piping. Exactly its part's size, crown included, and centred on the origin.
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { boxUv, grainAxis, sharpPoint } from '../model/surfaces.ts'
import { crownOffset, type Crown, type Part } from '../model/toolkit.ts'

/** Steps across the flat part of the crowned face. Even, so one point is at the top of the crown. */
const FLAT_STEPS = 4
/** Sides of a piping cord, and its steps around each corner of the cushion. */
const CORD_SIDES = 6
const CORD_CORNER_STEPS = 3

const AXES = ['x', 'y', 'z'] as const
type AxisIndex = 0 | 1 | 2
const next = (axis: AxisIndex, by: 1 | 2) => ((axis + by) % 3) as AxisIndex

const CROWNED: Record<Crown['face'], { axis: AxisIndex; side: 1 | -1 }> = {
  top: { axis: 1, side: 1 },
  front: { axis: 2, side: 1 },
  right: { axis: 0, side: 1 },
  left: { axis: 0, side: -1 },
}

/** A line of a face's grid: which half it is on, how far into the rounded edge (0 to 1), and where on the flat part (-1 to 1). */
type Line = { half: 1 | -1; round: number; flat: number }

const linesOf = (segments: number, flatSteps: number): Line[] => {
  const arc = Array.from({ length: segments }, (_, i) => (segments - i) / segments)
  const flat = Array.from({ length: flatSteps + 1 }, (_, i) => (2 * i) / flatSteps - 1)
  return [
    ...arc.map((round): Line => ({ half: -1, round, flat: -1 })),
    ...flat.map((at): Line => ({ half: at < 0 ? -1 : 1, round: 0, flat: at })),
    ...arc.reverse().map((round): Line => ({ half: 1, round, flat: 1 })),
  ]
}

/** Extends RoundedBoxGeometry, as it is one with a crown: its parameters are the same, with the crown in the size. */
export class CushionGeometry extends RoundedBoxGeometry {
  constructor(part: Part) {
    const { size, radius = 0, segments = 1, piping } = part
    const { height: crown, face } = part.crown ?? { height: 0, face: 'top' }
    // No segments: only a plain box is built, which the points below replace.
    super(size.width, size.height, size.depth, 0, radius)
    Object.assign(this.parameters, { segments })

    const { axis: up, side } = CROWNED[face]
    const [across, along] = [next(up, 1), next(up, 2)]
    /** Half the whole size, and half the block under the crown, on each axis. */
    const whole = [size.width / 2, size.height / 2, size.depth / 2]
    const half = whole.map((h, axis) => (axis === up ? h - crown / 2 : h))
    const sunk = (-side * crown) / 2

    const positions: number[] = []
    const normals: number[] = []
    const uvs: number[] = []
    const index: number[] = []
    const grain = grainAxis(size)
    const lift = (p: number[]) => side * crownOffset(p[across] / half[across], p[along] / half[along], crown)

    for (const axis of [0, 1, 2] as const) {
      const b = next(axis, 1)
      const c = next(axis, 2)
      const bLines = linesOf(segments, b === up ? 1 : FLAT_STEPS)
      const cLines = linesOf(segments, c === up ? 1 : FLAT_STEPS)
      for (const sign of [-1, 1] as const) {
        const first = positions.length / 3
        const facing = new THREE.Vector3().setComponent(axis, sign)
        for (const bLine of bLines) {
          for (const cLine of cLines) {
            const n = [0, 0, 0]
            n[axis] = sign
            n[b] = bLine.half * bLine.round
            n[c] = cLine.half * cLine.round
            const normal = new THREE.Vector3(...n).normalize()
            const p = [0, 0, 0]
            p[axis] = sign * (half[axis] - radius)
            p[b] = bLine.flat * (half[b] - radius)
            p[c] = cLine.flat * (half[c] - radius)
            for (const i of [0, 1, 2] as const) p[i] += normal.getComponent(i) * radius

            // The texture is laid on the block before it is crowned.
            const { u, v } = boxUv(sharpPoint({ x: p[0], y: p[1], z: p[2] }, normal, AXES[axis], radius), facing, grain)
            uvs.push(u, v)

            // The half on the crowned face's side is lifted, rounded edge and all, and its normals lean with the slope.
            const upper = axis === up ? sign === side : (b === up ? bLine : cLine).half === side
            if (upper) {
              const [s, t] = [p[across] / half[across], p[along] / half[along]]
              const rise = normal.getComponent(up)
              const slope = (at: number, other: number, reach: number) => (side * -2 * crown * at * (1 - other * other)) / reach
              normal.setComponent(across, normal.getComponent(across) - slope(s, t, half[across]) * rise)
              normal.setComponent(along, normal.getComponent(along) - slope(t, s, half[along]) * rise)
              normal.normalize()
              p[up] += lift(p)
            }
            p[up] += sunk
            positions.push(...p)
            normals.push(normal.x, normal.y, normal.z)
          }
        }
        const row = cLines.length
        for (let i = 0; i + 1 < bLines.length; i++) {
          for (let j = 0; j + 1 < row; j++) {
            const p00 = first + i * row + j
            const [p10, p01, p11] = [p00 + row, p00 + 1, p00 + row + 1]
            if (sign > 0) index.push(p00, p10, p11, p00, p11, p01)
            else index.push(p00, p11, p10, p00, p01, p11)
          }
        }
      }
    }

    if (piping) {
      // The cord runs along the middle of the rounded edge, where the seam is. On a small radius it is thinner, to stay inside the size.
      const reach = radius * Math.SQRT1_2
      const cord = Math.min(piping, radius - reach)
      const path: { p: number[]; out: number[] }[] = []
      const add = (s: number, t: number, outS: number, outT: number) => {
        const p = [0, 0, 0]
        p[across] = s + outS * reach
        p[along] = t + outT * reach
        p[up] = side * (half[up] - radius + reach)
        p[up] += lift(p) + sunk
        const out = [0, 0, 0]
        out[across] = outS
        out[along] = outT
        path.push({ p, out })
      }
      const [s, t] = [half[across] - radius, half[along] - radius]
      for (const [corner, [ks, kt]] of [[1, 1], [-1, 1], [-1, -1], [1, -1]].entries()) {
        for (let step = 0; step <= CORD_CORNER_STEPS; step++) {
          const turn = ((corner + step / CORD_CORNER_STEPS) * Math.PI) / 2
          add(ks * s, kt * t, Math.cos(turn), Math.sin(turn))
        }
        // The middle of the side that follows, where the crown lifts it most.
        if (corner % 2 === 0) add(0, kt * t, 0, kt)
        else add(ks * s, 0, ks, 0)
      }
      const first = positions.length / 3
      let length = 0
      path.push(path[0])
      path.forEach(({ p, out }, i) => {
        if (i > 0) length += Math.hypot(...p.map((value, axis) => value - path[i - 1].p[axis]))
        for (let k = 0; k <= CORD_SIDES; k++) {
          const turn = (k / CORD_SIDES) * 2 * Math.PI
          const n = out.map((value) => value * Math.cos(turn))
          n[up] += side * Math.sin(turn)
          positions.push(...p.map((value, axis) => value + n[axis] * cord))
          normals.push(...n)
          uvs.push(length, turn * cord)
        }
      })
      const row = CORD_SIDES + 1
      for (let i = 0; i + 1 < path.length; i++) {
        for (let k = 0; k < CORD_SIDES; k++) {
          const p00 = first + i * row + k
          const [p10, p01, p11] = [p00 + row, p00 + 1, p00 + row + 1]
          if (side > 0) index.push(p00, p10, p11, p00, p11, p01)
          else index.push(p00, p11, p10, p00, p01, p11)
        }
      }
    }

    this.clearGroups()
    this.setIndex(index)
    this.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    this.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3))
    this.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  }
}
