// Draws the selected item's highlight: an outline of its footprint (an L for an L-shaped sofa), a rotate handle in front of it,
// and a tint on its parts. Always drawn on top, so walls and the item itself never hide it.
import * as THREE from 'three'
import { footprintOutline } from '../model/footprint.ts'
import type { Item } from '../model/item.ts'
import { itemPlacement } from '../model/placement.ts'

const COLOUR = 0x2f80ed
const TINT = 0x1d3f66
const HANDLE_RADIUS = 9 // cm
const HANDLE_GAP = 35 // cm from the item's front edge to the handle
const LIFT = 1 // cm above the item's base, so the outline doesn't flicker against the floor

export type SelectionView = {
  /** The rotate handle; pointer input tests hits against it. */
  handle: THREE.Mesh
  /** Shows the highlight around `item`, or hides it for `null`. */
  show: (item: Item | null) => void
}

const onTop = (object: THREE.Object3D) => {
  object.renderOrder = 10
  return object
}

export const createSelectionView = (scene: THREE.Scene): SelectionView => {
  const group = new THREE.Group()
  group.visible = false
  scene.add(group)

  const lineMaterial = new THREE.LineBasicMaterial({ color: COLOUR, depthTest: false, toneMapped: false })
  const outline = onTop(new THREE.LineSegments(new THREE.BufferGeometry(), lineMaterial)) as THREE.LineSegments
  const stem = onTop(new THREE.Line(new THREE.BufferGeometry(), lineMaterial)) as THREE.Line
  const handle = onTop(
    new THREE.Mesh(new THREE.SphereGeometry(HANDLE_RADIUS, 16, 12), new THREE.MeshBasicMaterial({ color: COLOUR, depthTest: false, toneMapped: false })),
  ) as THREE.Mesh
  // Only the handle takes pointer hits.
  outline.raycast = () => {}
  stem.raycast = () => {}
  group.add(outline, stem, handle)

  let shownShape = ''
  const show = (item: Item | null) => {
    group.visible = item !== null
    if (!item) return
    const { origin, angle } = itemPlacement(item)
    group.position.set(origin.x, origin.y, origin.z)
    group.rotation.y = angle
    group.updateMatrixWorld()
    const edges = footprintOutline(item)
    const shape = JSON.stringify(edges)
    if (shape === shownShape) return
    shownShape = shape
    const hd = item.size.depth / 2
    outline.geometry.setFromPoints(edges.flatMap(([a, b]) => [new THREE.Vector3(a.x, LIFT, a.z), new THREE.Vector3(b.x, LIFT, b.z)]))
    const front = hd + HANDLE_GAP
    stem.geometry.setFromPoints([new THREE.Vector3(0, LIFT, hd), new THREE.Vector3(0, LIFT, front - HANDLE_RADIUS)])
    handle.position.set(0, LIFT, front)
  }
  return { handle, show }
}

/** Tints a room's floor in the selection blue to mark the room selected, or clears the tint. */
export const tintFloor = (floor: THREE.Mesh, on: boolean) => {
  if (!(floor.material instanceof THREE.MeshStandardMaterial)) return
  floor.material.emissive.setHex(on ? COLOUR : 0x000000)
  floor.material.emissiveIntensity = on ? 0.45 : 1
}

/** Tints an item's parts to mark it selected, or clears the tint. */
export const tintItem = (group: THREE.Object3D, on: boolean) => {
  group.traverse((object) => {
    if (object instanceof THREE.Mesh && object.material instanceof THREE.MeshStandardMaterial) {
      object.material.emissive.setHex(on ? TINT : 0x000000)
    }
  })
}
