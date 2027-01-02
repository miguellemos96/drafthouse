// Puts a new item from the catalog into the home: shown live in the view while its card is dragged, added where it is
// dropped, and then selected. The rules for where it goes are in src/model/placeNew.ts.
import * as THREE from 'three'
import { addItem, currentVersion } from '../model/home.ts'
import type { Item } from '../model/item.ts'
import { placeNew, type DropTarget } from '../model/placeNew.ts'
import { itemPlacement } from '../model/placement.ts'
import type { Store } from '../model/store.ts'
import { dropTarget } from '../scene/drop-target.ts'
import type { HomeView } from '../scene/home.ts'
import { buildItem, disposeItem } from '../scene/items.ts'

export type ItemPlacer = {
  /** Shows the item where the pointer would drop it. False, and nothing shown, when the pointer isn't over the view. */
  over: (item: Item, event: PointerEvent) => boolean
  /** Adds the item at the pointer and selects it. False when the pointer isn't over the view. */
  drop: (item: Item, event: PointerEvent) => boolean
  /** Takes the shown item away. */
  cancel: () => void
  /** Adds the item where it is, by its mount, and selects it. */
  add: (item: Item) => void
}

export type ItemPlacerOptions = {
  surface: HTMLElement
  canvas: HTMLElement
  camera: THREE.Camera
  scene: THREE.Scene
  store: Store
  view: () => HomeView
  snap: () => boolean
  /** Called with the item on each step of the drag, and with null when it ends. */
  onDrag: (item: Item | null) => void
  select: (id: string) => void
}

export function createItemPlacer({ surface, canvas, camera, scene, store, view, snap, onDrag, select }: ItemPlacerOptions): ItemPlacer {
  const raycaster = new THREE.Raycaster()
  let shown: THREE.Group | null = null

  const place = (item: Item, target: DropTarget, snapping = false) => {
    const home = store.get()
    return placeNew(home.plan, currentVersion(home).items, item, target, snapping)
  }

  const placeAt = (item: Item, event: PointerEvent): Item | null => {
    // A panel in front of the view isn't the view.
    if (!surface.contains(document.elementFromPoint(event.clientX, event.clientY))) return null
    const rect = canvas.getBoundingClientRect()
    raycaster.setFromCamera(new THREE.Vector2(((event.clientX - rect.left) / rect.width) * 2 - 1, 1 - ((event.clientY - rect.top) / rect.height) * 2), camera)
    const target = dropTarget(raycaster, view())
    return target && place(item, target, snap() && !event.altKey)
  }

  const cancel = () => {
    if (!shown) return
    scene.remove(shown)
    disposeItem(shown)
    shown = null
    onDrag(null)
  }

  const save = (item: Item) => {
    store.set(addItem(store.get(), item))
    select(item.id)
  }

  return {
    over: (item, event) => {
      const placed = placeAt(item, event)
      if (!placed) {
        cancel()
        return false
      }
      if (!shown) {
        shown = buildItem(placed)
        scene.add(shown)
      }
      const { origin, angle } = itemPlacement(placed)
      shown.position.set(origin.x, origin.y, origin.z)
      shown.rotation.y = angle
      onDrag(placed)
      return true
    },
    drop: (item, event) => {
      const placed = placeAt(item, event)
      cancel()
      if (!placed) return false
      save(placed)
      // The arrow keys and R then act on the new item.
      surface.focus({ preventScroll: true })
      return true
    },
    cancel,
    add: (item) => save(place(item, { point: item.position })),
  }
}
