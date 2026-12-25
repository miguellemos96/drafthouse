// Rounded and chamfered boxes from a table (#295): the shape of three's RoundedBoxGeometry, with its vertices shared
// inside each face. Only the positions depend on a box's size, so the rest is worked out once per segment count.
import * as THREE from 'three'
import type { Axis } from '../model/surfaces.ts'
import type { Part } from '../model/templates.ts'

type Table = {
  /** Which corner of the box each vertex is rounded around: -1 or 1 on each axis. */
  signs: Float32Array
  normals: Float32Array
  index: number[]
}

const tables = new Map<number, Table>()

const makeTable = (segments: number): Table => {
  // An odd number of cuts, so one flat strip joins the rounded edges of each face.
  const cuts = 2 * segments + 1
  const grid = new THREE.BoxGeometry(1, 1, 1, cuts, cuts, cuts)
  const points = grid.getAttribute('position')
  const signs = new Float32Array(points.count * 3)
  const normals = new Float32Array(points.count * 3)
  const n = new THREE.Vector3()
  for (let i = 0; i < points.count; i++) {
    n.fromBufferAttribute(points, i)
    const sign = [Math.sign(n.x), Math.sign(n.y), Math.sign(n.z)]
    signs.set(sign, i * 3)
    n.set(n.x - (sign[0] * 0.5) / cuts, n.y - (sign[1] * 0.5) / cuts, n.z - (sign[2] * 0.5) / cuts).normalize()
    n.toArray(normals, i * 3)
  }
  return { signs, normals, index: Array.from(grid.getIndex()!.array) }
}

const tableFor = (segments: number): Table => {
  let table = tables.get(segments)
  if (!table) tables.set(segments, (table = makeTable(segments)))
  return table
}

/**
 * A box of `size` with every edge rounded by `radius`, centred on the origin. The radius is at most half the smallest
 * side: the model caps it. The geometry has its own copy of the normals, because a tapered leg changes them.
 */
export const roundedBoxGeometry = ({ width, height, depth }: Part['size'], radius: number, segments = 2): THREE.BufferGeometry => {
  const { signs, normals, index } = tableFor(segments)
  const core = [width / 2 - radius, height / 2 - radius, depth / 2 - radius]
  const positions = new Float32Array(signs.length)
  for (let i = 0; i < signs.length; i++) positions[i] = signs[i] * core[i % 3] + normals[i] * radius
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals.slice(), 3))
  geometry.setIndex(index)
  return geometry
}

/** The axis of the face that vertex `i` of a rounded box's `count` belongs to: they run +x, -x, +y, -y, +z, -z. */
export const roundedBoxFace = (i: number, count: number): Axis => (['x', 'y', 'z'] as const)[Math.floor((i * 3) / count)]
