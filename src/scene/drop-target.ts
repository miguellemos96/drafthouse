// What the pointer is on when something from the catalog is dropped into the view.
import * as THREE from 'three'
import type { DropTarget } from '../model/placeNew.ts'
import type { HomeView } from './home.ts'

const FLOOR = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)

/** Faces that look up more than this count as tops: floors, tabletops, and the tops of walls. */
const LOOKS_UP = 0.5

/**
 * The target along the ray: the top of an item, the face of a solid wall, or the floor. Faded walls and the sides of
 * items let it through to the floor. Null where the ray misses the floor.
 */
export const dropTarget = (raycaster: THREE.Raycaster, home: HomeView): DropTarget | null => {
  const walls = home.walls.filter(({ mesh }) => mesh.visible && mesh.material.opacity === 1)
  const [hit] = raycaster.intersectObjects([...home.items.filter((group) => group.visible), ...walls.map(({ mesh }) => mesh)], true)
  const up = hit?.normal ? hit.normal.clone().transformDirection(hit.object.matrixWorld).y > LOOKS_UP : false
  const wall = walls.find(({ mesh }) => mesh === hit?.object)?.wall
  if (hit && (wall || up)) {
    const point = { x: hit.point.x, z: hit.point.z }
    return wall ? { point, wall, ...(up ? {} : { height: hit.point.y }) } : { point }
  }
  const floor = raycaster.ray.intersectPlane(FLOOR, new THREE.Vector3())
  return floor ? { point: { x: floor.x, z: floor.z } } : null
}
