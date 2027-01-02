// Draws small pictures of items for the catalog's cards, in the same light as the 3D view. One is drawn per frame, so
// opening the catalog doesn't freeze the page, and the renderer they share goes away once all are done.
import * as THREE from 'three'
import type { Item } from '../model/item.ts'
import { LIGHTING } from '../model/lighting.ts'
import { buildItem, disposeItem } from './items.ts'
import { createLights } from './lights.ts'

/** Where the pictures are taken from: in front of the item, to its right and above. */
const FROM = new THREE.Vector3(0.6, 0.6, 1).normalize()
/** The empty edge around the item, as a share of its size in the picture. */
const MARGIN = 0.06

/** A camera that looks at the whole item from FROM and fills a picture of the given aspect with it. */
export const pictureCamera = ({ width, depth, height }: Item['size'], aspect: number): THREE.OrthographicCamera => {
  const reach = Math.hypot(width, depth, height)
  const camera = new THREE.OrthographicCamera()
  const middle = new THREE.Vector3(0, height / 2, 0)
  camera.position.copy(middle).addScaledVector(FROM, reach)
  camera.lookAt(middle)
  camera.updateMatrixWorld()
  const seen = new THREE.Box3()
  for (const x of [-width / 2, width / 2]) {
    for (const y of [0, height]) for (const z of [-depth / 2, depth / 2]) seen.expandByPoint(camera.worldToLocal(new THREE.Vector3(x, y, z)))
  }
  const half = Math.max(seen.max.y, seen.max.x / aspect, -seen.min.y, -seen.min.x / aspect) * (1 + MARGIN)
  Object.assign(camera, { left: -half * aspect, right: half * aspect, top: half, bottom: -half, near: 0, far: reach * 2 })
  camera.updateProjectionMatrix()
  return camera
}

/** Returns a function that draws an item's picture into a canvas, at the canvas's own size, in one of the next frames. */
export const createItemPictures = (): ((canvas: HTMLCanvasElement, item: Item) => void) => {
  const queue: { canvas: HTMLCanvasElement; item: Item }[] = []
  let studio: { renderer: THREE.WebGLRenderer; scene: THREE.Scene } | null = null

  const open = () => {
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    // The app's tone curve is already in three.js (see tone-mapping.ts, which the 3D view calls once).
    renderer.toneMapping = THREE.CustomToneMapping
    renderer.toneMappingExposure = LIGHTING.exposure
    const scene = new THREE.Scene()
    const { sun } = createLights(scene, 'low')
    const { x, y, z } = LIGHTING.sun.direction
    sun.position.set(x, y, z)
    return { renderer, scene }
  }

  const step = () => {
    const next = queue.shift()
    if (!next) {
      studio?.renderer.dispose()
      studio?.renderer.forceContextLoss()
      studio = null
      return
    }
    studio ??= open()
    const { renderer, scene } = studio
    const { canvas, item } = next
    const group = buildItem({ ...item, position: { x: 0, z: 0 }, elevation: 0, rotation: 0 })
    scene.add(group)
    renderer.setSize(canvas.width, canvas.height, false)
    renderer.render(scene, pictureCamera(item.size, canvas.width / canvas.height))
    canvas.getContext('2d')!.drawImage(renderer.domElement, 0, 0)
    scene.remove(group)
    disposeItem(group)
    requestAnimationFrame(step)
  }

  return (canvas, item) => {
    queue.push({ canvas, item })
    if (queue.length === 1 && !studio) requestAnimationFrame(step)
  }
}
