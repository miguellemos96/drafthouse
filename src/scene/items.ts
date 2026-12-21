// Draws items: one group per item, one mesh per template part (see src/model/placement.ts).
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import type { Item } from '../model/item.ts'
import { itemPlacement, partsOf, shadeColour } from '../model/placement.ts'
import type { Part } from '../model/templates.ts'

const CYLINDER_SEGMENTS = 24
/** Segments in each rounded edge of a rounded box. */
const ROUND_SEGMENTS = 3
/** A clashing item's parts are mixed this far toward red, so their own colour still shows. */
const CLASH_RED = 0xe0242a
const CLASH_MIX = 0.55

export type ItemMesh = THREE.Mesh<THREE.BoxGeometry | THREE.CylinderGeometry, THREE.MeshStandardMaterial>

const partGeometry = ({ shape, size, axis, radius }: Part) => {
  if (shape === 'box' && radius) return new RoundedBoxGeometry(size.width, size.height, size.depth, ROUND_SEGMENTS, radius)
  if (shape === 'box') return new THREE.BoxGeometry(size.width, size.height, size.depth)
  // A unit-diameter cylinder scaled to the part's diameters, so an oval leg keeps its width and depth.
  const geometry = new THREE.CylinderGeometry(0.5, 0.5, 1, CYLINDER_SEGMENTS)
  if (axis === 'z') {
    // Built along Y with its diameters on X and Y, then laid down so its length runs along Z.
    geometry.scale(size.width, size.depth, size.height)
    geometry.rotateX(Math.PI / 2)
  } else {
    geometry.scale(size.width, size.height, size.depth)
  }
  return geometry
}

const partMesh = (item: Item, part: Part): ItemMesh => {
  const material = new THREE.MeshStandardMaterial({ color: shadeColour(item.colour, part.shade) })
  const mesh = new THREE.Mesh(partGeometry(part), material)
  mesh.userData.colour = material.color.getHex()
  mesh.position.set(part.center.x, part.center.y, part.center.z)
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
