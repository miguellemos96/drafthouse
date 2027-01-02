// Draws items: one group per item, one mesh per template part (see src/model/placement.ts).
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import type { Item } from '../model/item.ts'
import { itemPlacement, partsOf, shadeColour } from '../model/placement.ts'
import { boxUv, cylinderSideUv, faceAxis, grainAxis, sharpPoint, SURFACE_ROUGHNESS } from '../model/surfaces.ts'
import type { Part } from '../model/templates.ts'
import { CushionGeometry } from './cushion-geometry.ts'
import { surfaceTexture } from './surface-textures.ts'

const CYLINDER_SEGMENTS = 24
/** Segments in each plan corner of a rounded slab. */
export const CORNER_SEGMENTS = 6
/** Segments across a rounded slab's edge bevel. */
const BEVEL_SEGMENTS = 2
/** A clashing item's parts are mixed this far toward red, so their own colour still shows. */
const CLASH_RED = 0xe0242a
const CLASH_MIX = 0.55

export type ItemMesh = THREE.Mesh<THREE.BoxGeometry | THREE.CylinderGeometry | THREE.ExtrudeGeometry, THREE.MeshStandardMaterial>

/** A rectangle `width` by `depth`, centred on the origin, with its corners rounded by `radius`. */
export const roundedRectShape = (width: number, depth: number, radius: number): THREE.Shape => {
  const x = width / 2 - radius
  const y = depth / 2 - radius
  const shape = new THREE.Shape()
  shape.moveTo(x + radius, -y)
  // Each arc draws the straight edge before it, and none when the radius takes the whole side.
  shape.absarc(x, y, radius, 0, Math.PI / 2, false)
  shape.absarc(-x, y, radius, Math.PI / 2, Math.PI, false)
  shape.absarc(-x, -y, radius, Math.PI, (3 * Math.PI) / 2, false)
  shape.absarc(x, -y, radius, (3 * Math.PI) / 2, 2 * Math.PI, false)
  return shape
}

/**
 * A rounded slab: the rounded rectangle extruded up, centred on the origin. The bevel starts inside the outline,
 * so the slab is exactly its part's size: the extrusion is the height less the bevel at the top and bottom.
 */
const roundedSlabGeometry = ({ size, cornerRadius = 0, bevel = 0 }: Part) => {
  const geometry = new THREE.ExtrudeGeometry(roundedRectShape(size.width, size.depth, cornerRadius), {
    depth: size.height - 2 * bevel,
    // three makes CORNER_SEGMENTS / 2 the steps of each curve, doubled for an arc.
    curveSegments: CORNER_SEGMENTS / 2,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: BEVEL_SEGMENTS,
  })
  // Laid flat: the extrusion runs up +Y, then centred on its height.
  geometry.rotateX(-Math.PI / 2)
  geometry.translate(0, -(size.height - 2 * bevel) / 2, 0)
  return geometry
}

/** The geometry of one part, built at its real size and centred on the origin. A leg is straight: see `taperLeg` and `placePart`. */
export const partGeometry = (part: Part) => {
  const { shape, size, axis, radius, segments } = part
  if (shape === 'roundedRect') return roundedSlabGeometry(part)
  if (shape === 'box' && part.crown) return new CushionGeometry(part)
  if (shape === 'box' && radius) return new RoundedBoxGeometry(size.width, size.height, size.depth, segments, radius)
  if (shape === 'box') return new THREE.BoxGeometry(size.width, size.height, size.depth)
  // A unit-diameter cylinder scaled to the part's diameters, so an oval leg keeps its width and depth.
  const geometry = new THREE.CylinderGeometry(0.5, 0.5, 1, CYLINDER_SEGMENTS)
  if (axis === 'z') {
    // Built along Y with its diameters on X and Y, then laid down so its length runs along Z.
    geometry.scale(size.width, size.depth, size.height)
    geometry.rotateX(Math.PI / 2)
  } else if (axis === 'x') {
    geometry.scale(size.height, size.width, size.depth)
    geometry.rotateZ(Math.PI / 2)
  } else {
    geometry.scale(size.width, size.height, size.depth)
  }
  return geometry
}

/** Bump height of the fabric weave: faint, so it reads as softness from across a room. */
const FABRIC_BUMP = 0.6

/**
 * Writes a part's texture coordinates in cm, projected from each face, with u along its grain (see surfaces.ts).
 * A rounded box's triangles each belong to one face, the one their normals mostly point to, so the texture is
 * never smeared across an edge. An upright cylinder's side has it wrapped around. A crowned cushion already has its own.
 */
export const writeSurfaceUvs = (geometry: THREE.BufferGeometry, part: Part) => {
  if (geometry instanceof CushionGeometry) return
  const positions = geometry.getAttribute('position')
  const normals = geometry.getAttribute('normal')
  const grain = grainAxis(part.size)
  const uvs = new Float32Array(positions.count * 2)
  // On its side, a cylinder's own coordinates run from 0 to 1 around it.
  const around = part.shape === 'cylinder' && !part.axis ? geometry.getAttribute('uv') : undefined
  const p = new THREE.Vector3()
  const n = new THREE.Vector3()
  const facing = new THREE.Vector3()
  for (let i = 0; i < positions.count; i++) {
    p.fromBufferAttribute(positions, i)
    n.fromBufferAttribute(normals, i)
    if (part.radius && i % 3 === 0) {
      facing.set(0, 0, 0)
      for (let k = i; k < i + 3; k++) facing.add(new THREE.Vector3().fromBufferAttribute(normals, k))
    }
    const { u, v } =
      around && faceAxis(n) !== 'y' ? cylinderSideUv(p.y, around.getX(i), part.size)
      : part.radius ? boxUv(sharpPoint(p, n, faceAxis(facing), part.radius), facing, grain)
      : boxUv(p, n, grain)
    uvs[i * 2] = u
    uvs[i * 2 + 1] = v
  }
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2))
}

/**
 * Narrows a straight leg evenly from its top to its foot, which gets `taper` times as thick. It moves the points the
 * leg has, so there are no more triangles, and tilts each normal with its face. A square leg's sides move in whole, so
 * its chamfer keeps its size.
 */
const taperLeg = (geometry: THREE.BufferGeometry, { shape, size, taper = 1 }: Part) => {
  if (taper === 1) return
  // How far out the leg's side is from its middle, on the side a point is on.
  const reach = (at: number, thickness: number) => (shape === 'box' ? (Math.sign(at) * thickness) / 2 : at)
  const positions = geometry.getAttribute('position')
  const normals = geometry.getAttribute('normal')
  const slope = (1 - taper) / size.height
  const n = new THREE.Vector3()
  for (let i = 0; i < positions.count; i++) {
    const x = reach(positions.getX(i), size.width)
    const z = reach(positions.getZ(i), size.depth)
    const lost = slope * (size.height / 2 - positions.getY(i))
    positions.setX(i, positions.getX(i) - x * lost)
    positions.setZ(i, positions.getZ(i) - z * lost)
    n.fromBufferAttribute(normals, i)
    n.y -= slope * (x * n.x + z * n.z)
    n.normalize()
    normals.setXYZ(i, n.x, n.y, n.z)
  }
}

/**
 * Puts a part's mesh at its centre. A splayed leg leans by a shear, which slides each level sideways: unlike a
 * turn, it keeps the foot level on the floor. A mesh can't hold a shear in its rotation or scale, so its matrix is
 * set here and not updated from them.
 */
const placePart = (mesh: THREE.Mesh, { center, size, splay }: Part) => {
  mesh.position.set(center.x, center.y, center.z)
  if (!splay) return
  const lean = new THREE.Matrix4().set(1, -splay.x / size.height, 0, 0, 0, 1, 0, 0, 0, -splay.z / size.height, 1, 0, 0, 0, 0, 1)
  mesh.matrix.makeTranslation(mesh.position).multiply(lean)
  mesh.matrixAutoUpdate = false
}

/** A part's material: its shaded colour, and for wood or fabric the code-made texture and how matte it is. */
const partMaterial = (item: Item, part: Part) => {
  const material = new THREE.MeshStandardMaterial({ color: shadeColour(item.colour, part.shade) })
  if (part.surface) {
    material.roughness = SURFACE_ROUGHNESS[part.surface]
    const texture = surfaceTexture(part.surface)
    if (part.surface === 'wood') material.map = texture
    else if (texture) {
      material.bumpMap = texture
      material.bumpScale = FABRIC_BUMP
    }
  }
  return material
}

const partMesh = (item: Item, part: Part): ItemMesh => {
  const material = partMaterial(item, part)
  const geometry = partGeometry(part)
  // The texture is laid on the straight leg, so the grain follows the leg as it narrows.
  if (part.surface) writeSurfaceUvs(geometry, part)
  taperLeg(geometry, part)
  const mesh = new THREE.Mesh(geometry, material)
  mesh.userData.colour = material.color.getHex()
  placePart(mesh, part)
  mesh.castShadow = true
  mesh.receiveShadow = true
  return mesh
}

/** One item as a group placed at its position and elevation, turned by its rotation. */
export const buildItem = (item: Item): THREE.Group => {
  const group = new THREE.Group()
  group.name = item.id
  const { origin, angle } = itemPlacement(item)
  group.position.set(origin.x, origin.y, origin.z)
  group.rotation.y = angle
  group.add(...partsOf(item).map((part) => partMesh(item, part)))
  return group
}

/** Tints an item's parts red to mark a clash, keeping some of their own colour, or clears the tint. */
export const tintClash = (group: THREE.Object3D, on: boolean) => {
  group.traverse((object) => {
    if (object instanceof THREE.Mesh && object.material instanceof THREE.MeshStandardMaterial && typeof object.userData.colour === 'number') {
      object.material.color.setHex(object.userData.colour)
      if (on) object.material.color.lerp(new THREE.Color(CLASH_RED), CLASH_MIX)
    }
  })
}

/** Frees what an item built with `buildItem` holds on the GPU. */
export const disposeItem = (group: THREE.Object3D) => {
  group.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return
    object.geometry.dispose()
    object.material.dispose()
  })
}
