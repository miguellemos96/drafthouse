// Rounded boxes from a table, compared with three's own (#295).
import { describe, expect, it } from 'vitest'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import type { Item } from '../model/item.ts'
import { partsOf } from '../model/placement.ts'
import { boxUv, faceAxis, grainAxis, sharpPoint } from '../model/surfaces.ts'
import { box, edged, EDGES, made, type Edge, type Part } from '../model/toolkit.ts'
import { buildItem, partGeometry, writeSurfaceUvs } from './items.ts'

const edges = Object.keys(EDGES) as Edge[]
const threes = ({ size, radius, segments }: Part) => new RoundedBoxGeometry(size.width, size.height, size.depth, segments, radius)

/** An attribute's values for each corner of each triangle, in the order they are drawn. */
const corners = (geometry: THREE.BufferGeometry, name: string): number[] => {
  const attribute = (geometry.getIndex() ? geometry.toNonIndexed() : geometry).getAttribute(name)
  return Array.from(attribute.array)
}

const widestGap = (a: number[], b: number[]) => {
  expect(a).toHaveLength(b.length)
  return a.reduce((worst, value, i) => Math.max(worst, Math.abs(value - b[i])), 0)
}

describe('rounded boxes from a table', () => {
  it.each(edges)('draws a %s with the positions, normals and triangles of three\'s rounded box', (edge) => {
    // The last one is thinner than twice the radius, so the model caps it.
    for (const [width, height, depth] of [[80, 20, 45], [160, 30, 90], [200, 0.4, 60]]) {
      const part = edged(edge, box(0, 0, 0, width, height, depth))
      const geometry = partGeometry(part)
      const expected = threes(part)
      expect(widestGap(corners(geometry, 'position'), corners(expected, 'position'))).toBeLessThan(1e-4)
      expect(widestGap(corners(geometry, 'normal'), corners(expected, 'normal'))).toBeLessThan(1e-4)
    }
  })

  it.each([['carcass', 96, 108], ['arm', 216, 300], ['cushion', 384, 588]] as const)('shares the vertices of a %s inside each face: %i for %i triangles', (edge, vertices, triangles) => {
    const geometry = partGeometry(edged(edge, box(0, 0, 0, 80, 20, 45)))
    expect(geometry.getAttribute('position').count).toBe(vertices)
    expect(geometry.getIndex()!.count / 3).toBe(triangles)
  })

  it.each(edges)('lays the texture on a %s as on three\'s rounded box, one face per triangle', (edge) => {
    for (const [width, height, depth] of [[160, 30, 90], [40, 200, 60], [40, 30, 90]]) {
      const [part] = made('wood', [edged(edge, box(0, 0, 0, width, height, depth))])
      const geometry = partGeometry(part)
      writeSurfaceUvs(geometry, part)
      const expected = threes(part)
      const position = expected.getAttribute('position')
      const normal = expected.getAttribute('normal')
      const uvs: number[] = []
      for (let i = 0; i < position.count; i += 3) {
        const facing = new THREE.Vector3()
        for (let k = i; k < i + 3; k++) facing.add(new THREE.Vector3().fromBufferAttribute(normal, k))
        for (let k = i; k < i + 3; k++) {
          const p = new THREE.Vector3().fromBufferAttribute(position, k)
          const n = new THREE.Vector3().fromBufferAttribute(normal, k)
          const { u, v } = boxUv(sharpPoint(p, n, faceAxis(facing), part.radius!), facing, grainAxis(part.size))
          uvs.push(u, v)
        }
      }
      expect(widestGap(corners(geometry, 'uv'), uvs)).toBeLessThan(1e-4)
    }
  })

  it('keeps its own normals: a tapered leg leaves the next box with the same segments unchanged', () => {
    const table: Item = {
      id: 't', name: 't', templateId: 'table', size: { width: 160, depth: 90, height: 75 }, colour: '#a0522d',
      position: { x: 0, z: 0 }, elevation: 0, rotation: 0, mount: 'floor',
    }
    const parts = partsOf(table)
    const at = parts.findIndex((part) => part.taper !== undefined && part.taper !== 1)
    const leg = parts[at]
    expect(leg.radius).toBeGreaterThan(0)
    const mesh = buildItem(table).children[at] as THREE.Mesh
    expect(widestGap(corners(mesh.geometry, 'normal'), corners(threes(leg), 'normal'))).toBeGreaterThan(1e-3)
    const plain: Part = { ...box(0, 0, 0, 80, 20, 45), radius: 0.4, segments: leg.segments }
    expect(widestGap(corners(partGeometry(plain), 'normal'), corners(threes(plain), 'normal'))).toBeLessThan(1e-4)
  })
})
