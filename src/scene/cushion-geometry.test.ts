// Crowned cushions, as drawn (#155).
import { describe, expect, it } from 'vitest'
import * as THREE from 'three'
import { cushion, type Crown, type Part } from '../model/toolkit.ts'
import { CushionGeometry } from './cushion-geometry.ts'
import { buildItem, partGeometry } from './items.ts'

const FACES: Crown['face'][] = ['top', 'front', 'left', 'right']
const UP: Record<Crown['face'], THREE.Vector3> = {
  top: new THREE.Vector3(0, 1, 0), front: new THREE.Vector3(0, 0, 1), left: new THREE.Vector3(-1, 0, 0), right: new THREE.Vector3(1, 0, 0),
}
const AXIS = { top: 'y', front: 'z', left: 'x', right: 'x' } as const

/** A cushion 60 × 50 across its crowned face and `thickness` thick. */
const make = (face: Crown['face'], { thickness = 14, radius = 4, crown = 2, piping = false } = {}): Part => {
  const size = { x: 60, y: 50, z: 50 }
  size[AXIS[face]] = thickness
  if (face !== 'top' && face !== 'front') size.z = 60
  return cushion(-size.x / 2, size.x / 2, 0, size.y, -size.z / 2, size.z / 2, undefined, { radius, crown: { height: crown, face }, piping })[0]
}

const read = (geometry: THREE.BufferGeometry, name: string) => {
  const attribute = geometry.getAttribute(name)
  return Array.from({ length: attribute.count }, (_, i) => new THREE.Vector3().fromBufferAttribute(attribute, i))
}
const triangles = (geometry: THREE.BufferGeometry) => {
  const index = geometry.getIndex()!
  return Array.from({ length: index.count / 3 }, (_, t) => [0, 1, 2].map((k) => index.getX(t * 3 + k)))
}
const sizeOf = (geometry: THREE.BufferGeometry) => new THREE.Box3().setFromPoints(read(geometry, 'position'))

// Plain, with piping, and with a radius of half the block under the crown, where its two halves meet.
const SHAPES = [{}, { piping: true }, { thickness: 8, radius: 8 }, { thickness: 8, radius: 8, piping: true }, { thickness: 20, radius: 8, crown: 5 }]
const CASES = FACES.flatMap((face) => SHAPES.map((shape) => ({ face, shape, name: `${face} ${JSON.stringify(shape)}` })))

describe.each(CASES)('a cushion crowned on its $name', ({ face, shape }) => {
  const part = make(face, shape)
  const geometry = partGeometry(part)
  const points = read(geometry, 'position')
  const normals = read(geometry, 'normal')

  it('is exactly its part\'s size, centred, and one geometry', () => {
    expect(geometry).toBeInstanceOf(CushionGeometry)
    const { min, max } = sizeOf(geometry)
    const half = [part.size.width / 2, part.size.height / 2, part.size.depth / 2]
    max.toArray().forEach((value, axis) => expect(value).toBeCloseTo(half[axis], 3))
    min.toArray().forEach((value, axis) => expect(value).toBeCloseTo(-half[axis], 3))
    expect(geometry.groups).toEqual([])
  })

  it('has no triangle facing inward, and normals of length 1 that match the faces', () => {
    for (const corners of triangles(geometry)) {
      const [a, b, c] = corners.map((i) => points[i])
      const out = new THREE.Vector3().crossVectors(b.clone().sub(a), c.clone().sub(a))
      if (out.length() < 1e-4) continue // squeezed flat where the radius takes the whole side
      for (const i of corners) {
        expect(normals[i].length()).toBeCloseTo(1)
        expect(out.angleTo(normals[i])).toBeLessThan(Math.PI / 4)
      }
    }
  })

  it('has no gap: each triangle edge is shared by two triangles', () => {
    const key = (i: number) => points[i].toArray().map((v) => Math.round(v * 1000) + 0).join()
    const edges = new Map<string, number>()
    for (const corners of triangles(geometry)) {
      const keys = corners.map(key)
      if (new Set(keys).size < 3) continue
      for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) {
        edges.set(`${keys[a]}>${keys[b]}`, (edges.get(`${keys[a]}>${keys[b]}`) ?? 0) + 1)
      }
    }
    for (const [edge, count] of edges) expect(edges.get(edge.split('>').reverse().join('>'))).toBe(count)
  })

  it('rises from its edge to its middle without turning back', () => {
    const up = UP[face]
    const along = face === 'top' || face === 'front' ? 'x' : 'z'
    const other = (['x', 'y', 'z'] as const).find((k) => k !== along && k !== AXIS[face])!
    const body = read(partGeometry({ ...part, piping: undefined }), 'position')
    // The line across the middle of the crowned face, from one side to the centre.
    const line = body.filter((p) => Math.abs(p[other]) < 1e-6 && p[along] <= 1e-6 && p.dot(up) > 0).sort((a, b) => a[along] - b[along] || a.dot(up) - b.dot(up))
    expect(line.length).toBeGreaterThan(4)
    for (let i = 1; i < line.length; i++) expect(line[i].dot(up)).toBeGreaterThanOrEqual(line[i - 1].dot(up) - 1e-4)
  })
})

it('keeps its texture in cm, never smeared across an edge', () => {
  for (const face of FACES) {
    const geometry = partGeometry(make(face))
    const points = read(geometry, 'position')
    const uv = geometry.getAttribute('uv')
    for (const corners of triangles(geometry)) {
      for (const [a, b] of [[0, 1], [1, 2], [2, 0]].map((pair) => pair.map((k) => corners[k]))) {
        const onTexture = Math.hypot(uv.getX(a) - uv.getX(b), uv.getY(a) - uv.getY(b))
        expect(onTexture).toBeLessThanOrEqual(points[a].distanceTo(points[b]) * 3 + 1e-4)
      }
    }
  }
})

it('piping adds a cord to the same mesh, and no mesh of its own', () => {
  expect(triangles(partGeometry(make('top'))).length).toBe(960)
  expect(triangles(partGeometry(make('top', { piping: true }))).length).toBe(960 + 240)
  const sofa = { id: 's', name: 's', templateId: 'sofa', style: 'classic', size: { width: 210, depth: 95, height: 83 }, colour: '#888888', position: { x: 0, z: 0 }, elevation: 0, rotation: 0, mount: 'floor' } as const
  const group = buildItem(sofa)
  expect(group.children.filter((mesh) => triangleCount(mesh) === 1200)).toHaveLength(3)
  expect(group.children).toHaveLength(13)
})

const triangleCount = (mesh: THREE.Object3D) => ((mesh as THREE.Mesh).geometry.getIndex()?.count ?? 0) / 3
