// Draws the soft dark patches of the soft architectural look on the floors: one under each item standing on a
// floor (its contact shadow) and a band along each room's edges, darker in the corners. The model gives the
// shapes and how dark they are (src/model/lighting.ts); here each is a flat mesh just above the floor, fading
// from dark to see-through by its vertices' alpha. Like the door arcs, they let pointer input through.
import * as THREE from 'three'
import type { ContactShadow, EdgeBand } from '../model/lighting.ts'

const CONTACT_LIFT = 0.3 // cm above the floor, so a patch doesn't flicker against it
const BAND_LIFT = 0.2 // cm, under the contact patches

const decalMaterial = () =>
  new THREE.MeshBasicMaterial({ color: 0x000000, vertexColors: true, transparent: true, depthWrite: false, toneMapped: false })

/** Vertices with an alpha each, and triangles over them, as one flat geometry at `lift` cm. */
const decalGeometry = (vertices: { x: number; z: number; alpha: number }[], triangles: number[], lift: number) => {
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices.flatMap((v) => [v.x, lift, v.z]), 3))
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(vertices.flatMap((v) => [0, 0, 0, v.alpha]), 4))
  geometry.setIndex(triangles)
  geometry.computeBoundingSphere()
  return geometry
}

/** The contact patches: each footprint rectangle dark, a ring around it fading out. */
const contactGeometry = (shadows: readonly ContactShadow[]) => {
  const vertices: { x: number; z: number; alpha: number }[] = []
  const triangles: number[] = []
  for (const { inner, outer, opacity } of shadows) {
    const at = vertices.length
    for (const p of inner) vertices.push({ ...p, alpha: opacity })
    for (const p of outer) vertices.push({ ...p, alpha: 0 })
    // Both faces up: the order doesn't matter with DoubleSide.
    triangles.push(at, at + 1, at + 2, at, at + 2, at + 3)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      triangles.push(at + i, at + 4 + i, at + 4 + j, at + i, at + 4 + j, at + j)
    }
  }
  return decalGeometry(vertices, triangles, CONTACT_LIFT)
}

const noPick = (mesh: THREE.Mesh) => {
  mesh.raycast = () => {}
  mesh.renderOrder = -1 // before the see-through walls and panes
  return mesh
}

export type ContactShadowView = {
  mesh: THREE.Mesh
  /** Draws these patches in place of the ones drawn before. */
  show: (shadows: readonly ContactShadow[]) => void
}

export const createContactShadows = (shadows: readonly ContactShadow[]): ContactShadowView => {
  const material = decalMaterial()
  material.side = THREE.DoubleSide
  const mesh = noPick(new THREE.Mesh(contactGeometry(shadows), material))
  mesh.name = 'contact-shadows'
  const show = (next: readonly ContactShadow[]) => {
    mesh.geometry.dispose()
    mesh.geometry = contactGeometry(next)
  }
  return { mesh, show }
}

/** A room's floor band: dark along each wall's foot, fading out towards the middle of the room. */
export const edgeBandMesh = (bands: readonly EdgeBand[]): THREE.Mesh => {
  const vertices: { x: number; z: number; alpha: number }[] = []
  const triangles: number[] = []
  for (const { edge, inner, opacity } of bands) {
    const at = vertices.length
    vertices.push(
      { x: edge[0].x, z: edge[0].y, alpha: opacity },
      { x: edge[1].x, z: edge[1].y, alpha: opacity },
      { x: inner[1].x, z: inner[1].y, alpha: 0 },
      { x: inner[0].x, z: inner[0].y, alpha: 0 },
    )
    triangles.push(at, at + 1, at + 2, at, at + 2, at + 3)
  }
  const material = decalMaterial()
  material.side = THREE.DoubleSide
  return noPick(new THREE.Mesh(decalGeometry(vertices, triangles, BAND_LIFT), material))
}
