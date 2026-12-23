// Tapered and splayed legs, as drawn (#273).
import { describe, expect, it } from 'vitest'
import * as THREE from 'three'
import type { Item } from '../model/item.ts'
import { partsOf } from '../model/placement.ts'
import { LEG_SHADE, legs, made, type Part } from '../model/toolkit.ts'
import { buildItem, partGeometry, type ItemMesh, writeSurfaceUvs } from './items.ts'

const item = (templateId: 'chair' | 'table'): Item => ({
  id: templateId,
  name: templateId,
  templateId,
  size: templateId === 'chair' ? { width: 45, depth: 50, height: 85 } : { width: 160, depth: 90, height: 75 },
  colour: '#a0522d',
  position: { x: 0, z: 0 },
  elevation: 0,
  rotation: 0,
  mount: 'floor',
})

/** Each leg of an item with its mesh. */
const legsOf = (of: Item): { part: Part; mesh: ItemMesh }[] => {
  const group = buildItem(of)
  group.updateMatrixWorld()
  return partsOf(of)
    .map((part, i) => ({ part, mesh: group.children[i] as ItemMesh }))
    .filter(({ part }) => part.shade === LEG_SHADE)
}

/** A mesh's points and normals where they stand in the home. */
const drawn = (mesh: ItemMesh) => {
  const position = mesh.geometry.getAttribute('position')
  const normal = mesh.geometry.getAttribute('normal')
  const normalMatrix = new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld)
  return {
    points: Array.from({ length: position.count }, (_, i) => new THREE.Vector3().fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld)),
    normals: Array.from({ length: normal.count }, (_, i) => new THREE.Vector3().fromBufferAttribute(normal, i).applyNormalMatrix(normalMatrix)),
  }
}

const triangles = (geometry: THREE.BufferGeometry): number[][] => {
  const index = geometry.getIndex()
  const count = index?.count ?? geometry.getAttribute('position').count
  return Array.from({ length: count / 3 }, (_, t) => [0, 1, 2].map((k) => index?.getX(t * 3 + k) ?? t * 3 + k))
}

/** The widest angle between a drawn vertex's normal and its triangle's face, in degrees. */
const worstNormal = (mesh: ItemMesh) => {
  const { points, normals } = drawn(mesh)
  let worst = 0
  for (const [a, b, c] of triangles(mesh.geometry)) {
    const face = new THREE.Vector3().crossVectors(points[b].clone().sub(points[a]), points[c].clone().sub(points[a]))
    if (face.length() < 1e-6) continue
    for (const i of [a, b, c]) worst = Math.max(worst, THREE.MathUtils.radToDeg(face.angleTo(normals[i])))
  }
  return worst
}

describe.each(['chair', 'table'] as const)('the legs of a %s', (id) => {
  const found = legsOf(item(id))

  it('have a level foot on the floor, where the model puts it and as thick', () => {
    expect(found).toHaveLength(4)
    for (const { part, mesh } of found) {
      const { points } = drawn(mesh)
      const lowest = Math.min(...points.map((p) => p.y))
      expect(lowest).toBeCloseTo(0)
      for (const [level, side, scale] of [[0, 1, part.taper!], [part.size.height, -1, 1]]) {
        const end = new THREE.Box3().setFromPoints(points.filter((p) => Math.abs(p.y - level) < 0.01))
        // A chamfered leg's end face is smaller than the leg by its chamfer, and flat.
        const thickness = part.size.width * scale - 2 * (part.radius ?? 0)
        const size = end.getSize(new THREE.Vector3())
        const centre = end.getCenter(new THREE.Vector3())
        expect(Math.abs(size.x - thickness)).toBeLessThan(0.02)
        expect(Math.abs(size.z - thickness)).toBeLessThan(0.02)
        expect(centre.x).toBeCloseTo(part.center.x + (side * part.splay!.x) / 2)
        expect(centre.z).toBeCloseTo(part.center.z + (side * part.splay!.z) / 2)
      }
    }
  })

  it('have no more triangles than straight ones, and normals of length 1 that match their faces', () => {
    for (const { part, mesh } of found) {
      const straight = partGeometry({ ...part, taper: undefined, splay: undefined })
      expect(triangles(mesh.geometry).length).toBe(triangles(straight).length)
      for (const n of drawn(mesh).normals) expect(n.length()).toBeCloseTo(1)
      // Rounded parts are always a little off, a straight leg too: a chamfer's corners the most.
      expect(worstNormal(mesh)).toBeLessThan(worstNormal(new THREE.Mesh(straight) as unknown as ItemMesh) + 2)
    }
  })

  it('have flat sides shaded flat, leaning as the leg does', () => {
    for (const { part, mesh } of found) {
      const straight = partGeometry(part).getAttribute('normal')
      const { normals } = drawn(mesh)
      const { height, width } = part.size
      for (let i = 0; i < straight.count; i++) {
        if (straight.getX(i) < 0.9999) continue
        // The +x side goes from the top's edge to the foot's.
        const run = part.splay!.x - (width * (1 - part.taper!)) / 2
        const side = new THREE.Vector3(height, run, 0).normalize()
        expect(normals[i].angleTo(side)).toBeLessThan(0.01)
      }
    }
  })

  it('stay inside the item, and keep the grain running down the leg', () => {
    const { width, depth } = item(id).size
    for (const { mesh } of found) {
      for (const p of drawn(mesh).points) {
        expect(Math.abs(p.x)).toBeLessThanOrEqual(width / 2 + 1e-4)
        expect(Math.abs(p.z)).toBeLessThanOrEqual(depth / 2 + 1e-4)
      }
      const uv = mesh.geometry.getAttribute('uv')
      const position = mesh.geometry.getAttribute('position')
      const normal = mesh.geometry.getAttribute('normal')
      for (let i = 0; i < uv.count; i++) if (Math.abs(normal.getY(i)) < 0.5) expect(uv.getX(i)).toBeCloseTo(position.getY(i))
    }
  })
})

it('a table\'s legs keep their outer faces upright', () => {
  for (const { part, mesh } of legsOf(item('table'))) {
    const outward = Math.sign(part.center.x)
    const straight = partGeometry(part).getAttribute('normal')
    const { points } = drawn(mesh)
    const outer = points.filter((_, i) => straight.getX(i) * outward > 0.9999).map((p) => p.x)
    expect(outer.length).toBeGreaterThan(0)
    expect(Math.max(...outer) - Math.min(...outer)).toBeLessThan(1e-4)
  }
})

it('a round wooden leg has its grain at one even scale all the way around', () => {
  const [part] = made('wood', legs({ width: 45, depth: 50 }, 4, 41, 'cylinder'))
  const geometry = partGeometry(part)
  writeSurfaceUvs(geometry, part)
  const position = geometry.getAttribute('position')
  const normal = geometry.getAttribute('normal')
  const uv = geometry.getAttribute('uv')
  let edges = 0
  for (const corners of triangles(geometry)) {
    if (corners.some((i) => Math.abs(normal.getY(i)) > 0.5)) continue // a flat end
    for (const [a, b] of [[0, 1], [1, 2], [2, 0]].map((pair) => pair.map((k) => corners[k]))) {
      const onLeg = new THREE.Vector3().fromBufferAttribute(position, a).distanceTo(new THREE.Vector3().fromBufferAttribute(position, b))
      const onTexture = Math.hypot(uv.getX(a) - uv.getX(b), uv.getY(a) - uv.getY(b))
      expect(onTexture / onLeg).toBeGreaterThan(0.99)
      expect(onTexture / onLeg).toBeLessThan(1.01)
      edges++
    }
  }
  expect(edges).toBe(24 * 2 * 3)
})
