import { describe, expect, it } from 'vitest'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import type { Item } from '../model/item.ts'
import { partCentre, partsOf, shadeColour } from '../model/placement.ts'
import { sampleHome, sampleItems } from '../model/sample.ts'
import { buildHome } from './home.ts'
import { buildItem, CORNER_SEGMENTS, partGeometry, roundedRectShape, type ItemMesh } from './items.ts'
import { rugParts, tableParts } from '../model/templates.ts'
import { roundedSlab } from '../model/toolkit.ts'

const sofa = (changes: Partial<Item> = {}): Item => ({
  id: 'sofa',
  name: 'Sofa',
  templateId: 'sofa',
  size: { width: 200, depth: 90, height: 80 },
  colour: '#5b7083',
  position: { x: 100, z: 50 },
  elevation: 0,
  rotation: 90,
  mount: 'floor',
  ...changes,
})

const meshes = (group: THREE.Group) => group.children as ItemMesh[]
const hex = (mesh: ItemMesh) => `#${mesh.material.color.getHexString()}`

describe('buildItem', () => {
  it('a 200 × 90 × 80 sofa at (100, 50) rotated 90° covers 90 cm along x and 200 cm along z, centred there', () => {
    const group = buildItem(sofa())
    group.updateMatrixWorld()
    const bounds = new THREE.Box3().setFromObject(group)
    const centre = bounds.getCenter(new THREE.Vector3())
    const size = bounds.getSize(new THREE.Vector3())
    expect(centre.x).toBeCloseTo(100)
    expect(centre.z).toBeCloseTo(50)
    expect(size.x).toBeCloseTo(90)
    expect(size.z).toBeCloseTo(200)
    expect(bounds.min.y).toBeCloseTo(0)
    expect(bounds.max.y).toBeCloseTo(80)
  })

  it('places the group at the position and elevation, turned by the rotation', () => {
    const group = buildItem(sofa({ elevation: 20 }))
    expect(group.position.toArray()).toEqual([100, 20, 50])
    expect(group.rotation.y).toBeCloseTo(Math.PI / 2)
  })

  it('puts each part mesh at the world centre the model gives', () => {
    for (const item of [sofa({ rotation: 33, elevation: 12 }), ...sampleItems()]) {
      const group = buildItem(item)
      group.updateMatrixWorld()
      const parts = partsOf(item)
      expect(meshes(group)).toHaveLength(parts.length)
      meshes(group).forEach((mesh, i) => {
        const world = mesh.getWorldPosition(new THREE.Vector3())
        const expected = partCentre(item, parts[i])
        expect(world.x).toBeCloseTo(expected.x)
        expect(world.y).toBeCloseTo(expected.y)
        expect(world.z).toBeCloseTo(expected.z)
      })
    }
  })

  it('draws cylinders as cylinders, sized to their part', () => {
    const chair = { ...sofa({ templateId: 'chair', size: { width: 45, depth: 50, height: 85 } }) }
    const legs = meshes(buildItem(chair)).filter((m) => m.geometry instanceof THREE.CylinderGeometry)
    expect(legs).toHaveLength(4)
    const leg = partsOf(chair).find((p) => p.shape === 'cylinder')!
    legs[0].geometry.computeBoundingBox()
    const size = legs[0].geometry.boundingBox!.getSize(new THREE.Vector3())
    expect(size.x).toBeCloseTo(leg.size.width)
    expect(size.y).toBeCloseTo(leg.size.height)
    expect(size.z).toBeCloseTo(leg.size.depth)
  })

  it('lays a cylinder with axis z along Z, sized to its part', () => {
    const washer = sofa({ templateId: 'washer', size: { width: 60, depth: 60, height: 85 }, rotation: 0 })
    const parts = partsOf(washer)
    const index = parts.findIndex((p) => p.axis === 'z')
    expect(index).toBeGreaterThanOrEqual(0)
    const door = parts[index]
    const mesh = meshes(buildItem(washer))[index]
    expect(mesh.geometry).toBeInstanceOf(THREE.CylinderGeometry)
    mesh.geometry.computeBoundingBox()
    const size = mesh.geometry.boundingBox!.getSize(new THREE.Vector3())
    expect(size.x).toBeCloseTo(door.size.width)
    expect(size.y).toBeCloseTo(door.size.height)
    expect(size.z).toBeCloseTo(door.size.depth)
  })

  it('draws a rounded part as a rounded box, sized to its part, with its radius', () => {
    const item = sofa({ rotation: 0 })
    const parts = partsOf(item)
    meshes(buildItem(item)).forEach((mesh, i) => {
      expect(parts[i].radius).toBeGreaterThan(0)
      expect(mesh.geometry).toBeInstanceOf(RoundedBoxGeometry)
      // three's typings leave out the radius, which RoundedBoxGeometry keeps in its parameters.
      const { width, height, depth, radius } = mesh.geometry.parameters as THREE.BoxGeometry['parameters'] & { radius: number }
      expect([width, depth, height]).toEqual([parts[i].size.width, parts[i].size.depth, parts[i].size.height])
      expect(radius).toBe(parts[i].radius)
    })
  })

  it('draws an unknown template as a box of the item size', () => {
    const group = buildItem(sofa({ templateId: 'unknown', rotation: 0 }))
    expect(meshes(group)).toHaveLength(1)
    const [mesh] = meshes(group)
    expect(mesh.geometry).toBeInstanceOf(THREE.BoxGeometry)
    const { width, height, depth } = (mesh.geometry as THREE.BoxGeometry).parameters
    expect([width, depth, height]).toEqual([200, 90, 80])
  })

  it('colours parts with the item colour and each part shade', () => {
    const item = sofa({ templateId: 'table', colour: '#a0522d' })
    const parts = partsOf(item)
    meshes(buildItem(item)).forEach((mesh, i) => expect(hex(mesh)).toBe(shadeColour('#a0522d', parts[i].shade)))
    expect(hex(meshes(buildItem(item))[0])).toBe('#a0522d') // the top has no shade
  })

  it('changing the colour and rebuilding changes the mesh colours', () => {
    const before = meshes(buildItem(sofa({ colour: '#5b7083' }))).map(hex)
    const after = meshes(buildItem(sofa({ colour: '#ff0000' }))).map(hex)
    expect(after).not.toEqual(before)
    expect(after[0]).toBe('#ff0000')
  })
})

describe('rounded slabs', () => {
  it('draws a table and a rug with the outline saved on the item', () => {
    const table = sofa({ templateId: 'table', size: { width: 160, depth: 90, height: 75 } })
    expect(meshes(buildItem(table))[0].geometry).toBeInstanceOf(THREE.BoxGeometry)
    expect(meshes(buildItem({ ...table, outline: 'oval' }))[0].geometry).toBeInstanceOf(THREE.ExtrudeGeometry)
    const rug = sofa({ templateId: 'rug', size: { width: 200, depth: 140, height: 1 } })
    expect(meshes(buildItem({ ...rug, outline: 'rounded' }))[0].geometry).toBeInstanceOf(THREE.ExtrudeGeometry)
  })

  const boundsOf = (geometry: THREE.BufferGeometry) => {
    geometry.computeBoundingBox()
    return geometry.boundingBox!
  }

  it('draws a rounded table top as an extruded rounded rectangle exactly the size of its part, centred on it', () => {
    const [top] = tableParts({ width: 160, depth: 90, height: 75 }, 'rounded')
    const geometry = partGeometry(top)
    expect(geometry).toBeInstanceOf(THREE.ExtrudeGeometry)
    const box = boundsOf(geometry)
    expect(box.min.x).toBeCloseTo(-80)
    expect(box.max.x).toBeCloseTo(80)
    expect(box.min.z).toBeCloseTo(-45)
    expect(box.max.z).toBeCloseTo(45)
    expect(box.min.y).toBeCloseTo(-top.size.height / 2)
    expect(box.max.y).toBeCloseTo(top.size.height / 2)
  })

  it('draws rounded, oval and round slabs, with and without a bevel, at the size of their part', () => {
    const parts = [
      tableParts({ width: 160, depth: 90, height: 75 }, 'rounded', 15, 1)[0],
      tableParts({ width: 160, depth: 90, height: 75 }, 'oval')[0],
      tableParts({ width: 40, depth: 120, height: 75 }, 'oval')[0],
      roundedSlab(0, 0, 0, 80, 4, 80, 100, 0.5),
      rugParts({ width: 200, depth: 140, height: 1 }, 'rounded')[0],
      rugParts({ width: 200, depth: 140, height: 1 }, 'oval')[0],
    ]
    for (const part of parts) {
      const geometry = partGeometry(part)
      expect(geometry).toBeInstanceOf(THREE.ExtrudeGeometry)
      const size = boundsOf(geometry).getSize(new THREE.Vector3())
      expect(size.x).toBeCloseTo(part.size.width)
      expect(size.y).toBeCloseTo(part.size.height)
      expect(size.z).toBeCloseTo(part.size.depth)
      expect(geometry.boundingBox!.getCenter(new THREE.Vector3()).length()).toBeCloseTo(0)
    }
  })

  it('rounds each plan corner with 6 segments', () => {
    expect(CORNER_SEGMENTS).toBe(6)
    // A 100 × 60 rectangle with 10 cm corners: 4 corners of 6 segments, 7 points each, and no point twice.
    const points = roundedRectShape(100, 60, 10).getPoints(CORNER_SEGMENTS / 2)
    const unique = new Set(points.map((p) => `${p.x.toFixed(6)},${p.y.toFixed(6)}`))
    expect(unique.size).toBe(4 * (CORNER_SEGMENTS + 1))
  })
})

describe('buildHome with items', () => {
  it('adds one group per item to the home', () => {
    const home = buildHome(sampleHome(), sampleItems())
    expect(home.items).toHaveLength(3)
    for (const group of home.items) expect(home.group.children).toContain(group)
  })

  it('still fades the walls facing the camera with items present, and leaves items solid', () => {
    const home = buildHome(sampleHome(), sampleItems())
    home.applyFade(new THREE.Vector3(350, 500, -1000))
    const opacityAt = (z: number) => home.walls.filter((w) => w.wall.a.y === z && w.wall.b.y === z).map((w) => w.mesh.material.opacity)
    expect(opacityAt(0)).toEqual([0.15, 0.15])
    expect(opacityAt(300)).toEqual([1, 1])
    for (const group of home.items) for (const mesh of meshes(group)) expect(mesh.material.opacity).toBe(1)
  })

  it('places the sample items inside their rooms', () => {
    const rooms = { 'sample-sofa': [0, 400], 'sample-table': [0, 400], 'sample-bed': [400, 700] } as Record<string, number[]>
    const home = buildHome(sampleHome(), sampleItems())
    home.group.updateMatrixWorld()
    for (const group of home.items) {
      const b = new THREE.Box3().setFromObject(group)
      const [x0, x1] = rooms[group.name]
      expect(b.min.x).toBeGreaterThanOrEqual(x0 + 5) // clear of the 10 cm walls
      expect(b.max.x).toBeLessThanOrEqual(x1 - 5)
      expect(b.min.z).toBeGreaterThanOrEqual(5)
      expect(b.max.z).toBeLessThanOrEqual(295)
    }
  })
})

describe('surfaces (#118)', () => {
  const table: Item = sofa({ templateId: 'table', size: { width: 160, depth: 90, height: 75 }, rotation: 0 })

  it('makes wood less matte than fabric, and leaves plain parts fully matte', () => {
    const [top] = meshes(buildItem(table))
    expect(top.material.roughness).toBeCloseTo(0.7)
    for (const cushion of meshes(buildItem(sofa()))) expect(cushion.material.roughness).toBeCloseTo(0.95)
    const [plain] = meshes(buildItem(sofa({ templateId: 'box', size: { width: 50, depth: 50, height: 50 } })))
    expect(plain.material.roughness).toBe(1)
  })

  it('gives a tabletop texture coordinates in cm, along its length, so the grain never stretches', () => {
    const uvRange = (mesh: ItemMesh) => {
      const uv = mesh.geometry.getAttribute('uv')
      const us = Array.from({ length: uv.count }, (_, i) => uv.getX(i))
      return Math.max(...us) - Math.min(...us)
    }
    expect(uvRange(meshes(buildItem(table))[0])).toBeCloseTo(160)
    expect(uvRange(meshes(buildItem({ ...table, size: { width: 240, depth: 90, height: 75 } }))[0])).toBeCloseTo(240)
  })

  it('runs a leg\'s grain up its height', () => {
    const leg = meshes(buildItem(table))[1]
    const uv = leg.geometry.getAttribute('uv')
    const normal = leg.geometry.getAttribute('normal')
    const position = leg.geometry.getAttribute('position')
    for (let i = 0; i < uv.count; i++) {
      if (Math.abs(normal.getY(i)) < 0.5) expect(uv.getX(i)).toBeCloseTo(position.getY(i))
    }
  })
})
