// Select, move and rotate items with the pointer and the keyboard, in the orbit view and the top view.
// The maths is in src/model/move.ts. A drag or a turn shows live in the scene and reaches the
// store once, when it ends, so autosave and undo see one change per move.
// Duplicate (Ctrl+D or ⌘D) and Delete (Delete or Backspace) act on the selected item, each as one change.
// While an item is dragged, `onDrag` follows it, so the distances to the walls and the nearest item can show.
// `onPreview` follows every live step of a move or turn, so clash warnings can update before the store does.
// A floor or on-item item dragged over another item it fits on stands on its top (src/model/stacking.ts),
// and moving, turning or deleting an item carries what stands on it, in the same one change.
// With the focus on the view, Tab and Shift+Tab select the next and previous item, and the arrow keys nudge the
// selected item (src/model/nudge.ts). R turns it by 15°. Each nudge or turn is one change.
import * as THREE from 'three'
import { duplicateItem } from '../model/editItem.ts'
import { addItem, currentVersion, setItems } from '../model/home.ts'
import type { FloorPoint, Item } from '../model/item.ts'
import { placeOnMount } from '../model/mounts.ts'
import { dragPosition, pointerAngle, rotateByHandle, stepRotation } from '../model/move.ts'
import { arrowOffset, cycleItem, nudgeItem, rotateByKey } from '../model/nudge.ts'
import { itemPlacement } from '../model/placement.ts'
import { isOnWall, roomOnSide } from '../model/openings.ts'
import { wallsOf, type Room, type Wall } from '../model/plan.ts'
import { snapPosition, snapRotation, snapStepRotation, type Guide } from '../model/snap.ts'
import { dropAt, moveWithStack, removeWithStack, stackAbove } from '../model/stacking.ts'
import type { Store } from '../model/store.ts'
import type { HomeView } from '../scene/home.ts'
import type { SnapGuidesView } from '../scene/snap-guides.ts'
import { tintFloor, tintItem, type SelectionView } from '../scene/selection.ts'
import { isMacPlatform, isTypingTarget, itemShortcut } from './shortcuts.ts'

/** A press that moves less than this many pixels before release is a click. */
const CLICK_SLOP = 5

type Gesture =
  | { kind: 'move'; item: Item; pointerStart: FloorPoint; preview: Item }
  | { kind: 'rotate'; item: Item; pointerStartAngle: number; preview: Item }
  | { kind: 'press'; x: number; y: number }

export type ItemControlsOptions = {
  /** The element that receives pointer events, in front of the canvas or containing it. */
  surface: HTMLElement
  canvas: HTMLElement
  camera: THREE.Camera
  controls: { enabled: boolean }
  store: Store
  view: () => HomeView
  selection: SelectionView
  /** Whether the Snap toggle is on. Holding Alt during a drag turns it off for that drag. */
  snap?: () => boolean
  /** Shows what a dragged item snapped to. */
  guides?: SnapGuidesView
  /** Called with the selected item (or null) whenever the selection or the home changes. */
  onSelect?: (item: Item | null) => void
  /** View-only mode (phones): a tap selects an item to show it, a drag always orbits, and no key edits. */
  viewOnly?: boolean
  /**
   * Called with the selected room (or null) whenever the selection or the home changes, and with the selected wall
   * when a click on a wall selected the room, so the wall can show.
   */
  onSelectRoom?: (room: Room | null, wall: Wall | null) => void
  /** Called with the item where it is now on each step of a drag, and with null when the drag ends. */
  onDrag?: (item: Item | null) => void
  /** Called with all the items as they show on each live step of a move or turn, and as they went back to after a cancel. */
  onPreview?: (items: Item[]) => void
  /** Called with the room whose floor is double-clicked, to focus the camera on it. */
  onFocusRoom?: (room: Room) => void
  /** While this returns true, the pointer neither selects nor moves items (another tool has it). */
  paused?: () => boolean
  mac?: boolean
}

export type ItemControls = {
  selectedId: () => string | null
  /** The id of the selected room, or `null`. An item and a room are never selected together. */
  selectedRoomId: () => string | null
  /** The selected wall, or `null`: a click on a wall selects it and the room on that side. */
  selectedWall: () => Wall | null
  /** Clears the selection, item or room. */
  clear: () => void
  /** Selects a room, which clears any selected item. */
  selectRoom: (id: string | null) => void
  /** Selects an item, which clears any selected room. */
  selectItem: (id: string) => void
  /** Call after the home view is rebuilt, so the highlight lands on the new meshes. */
  refresh: () => void
  /** Copies the selected item 20 cm to the right and towards the camera, and selects the copy. */
  duplicateSelected: () => void
  /** Removes the selected item and clears the selection. */
  deleteSelected: () => void
  /** Clears the selection. */
  deselect: () => void
}

const FLOOR = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))

export const mountItemControls = ({
  surface,
  canvas,
  camera,
  controls,
  store,
  view,
  selection,
  snap = () => false,
  guides,
  onSelect,
  onSelectRoom,
  onFocusRoom,
  onDrag,
  onPreview,
  paused = () => false,
  viewOnly = false,
  mac = isMacPlatform(navigator.platform),
}: ItemControlsOptions): ItemControls => {
  let selected: string | null = null
  let selectedRoom: string | null = null
  let selectedWall: Wall | null = null
  let gesture: Gesture | null = null
  const raycaster = new THREE.Raycaster()

  const items = () => currentVersion(store.get()).items
  const findItem = (id: string | null) => items().find((item) => item.id === id) ?? null
  const groupOf = (id: string) => view().items.find((group) => group.name === id)

  const aim = (event: MouseEvent) => {
    const rect = canvas.getBoundingClientRect()
    const ndc = new THREE.Vector2(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1)
    raycaster.setFromCamera(ndc, camera)
  }

  const floorPoint = (): FloorPoint | null => {
    const hit = raycaster.ray.intersectPlane(FLOOR, new THREE.Vector3())
    return hit ? { x: hit.x, z: hit.z } : null
  }

  /** The item under the pointer, unless a solid wall stands in front of it. Faded walls let clicks through. */
  const pickItem = (): string | null => {
    const home = view()
    const solidWalls = home.walls.filter(({ mesh }) => mesh.visible && mesh.material.opacity === 1).map(({ mesh }) => mesh)
    const [hit] = raycaster.intersectObjects([...home.items.filter((group) => group.visible), ...solidWalls], true)
    for (let object: THREE.Object3D | null = hit?.object ?? null; object; object = object.parent) {
      if (home.items.includes(object as THREE.Group)) return object.name
    }
    return null
  }

  /** The room whose floor is under the pointer, unless a solid wall stands in front of it. */
  const pickRoom = (): string | null => {
    const home = view()
    const solidWalls = home.walls.filter(({ mesh }) => mesh.visible && mesh.material.opacity === 1).map(({ mesh }) => mesh)
    const [hit] = raycaster.intersectObjects([...home.floors.filter((floor) => floor.visible), ...solidWalls], false)
    return hit && home.floors.includes(hit.object as THREE.Mesh) ? hit.object.name : null
  }

  /** The wall whose solid face is under the pointer, and the room on that side of it; null over anything else. */
  const pickWall = (): { wall: Wall; room: string } | null => {
    const home = view()
    const solidWalls = home.walls.filter(({ mesh }) => mesh.visible && mesh.material.opacity === 1)
    const [hit] = raycaster.intersectObjects([...home.floors.filter((floor) => floor.visible), ...home.items.filter((group) => group.visible), ...solidWalls.map(({ mesh }) => mesh)], true)
    const piece = hit && solidWalls.find(({ mesh }) => mesh === hit.object)
    if (!hit || !piece) return null
    return { wall: piece.wall, room: roomOnSide(store.get().plan, piece.wall, { x: hit.point.x, y: hit.point.z }) }
  }

  const findRoom = (id: string | null) => store.get().plan.rooms.find((room) => room.id === id) ?? null

  const show = (item: Item | null) => {
    for (const group of view().items) tintItem(group, group.name === item?.id)
    for (const floor of view().floors) tintFloor(floor, floor.name === selectedRoom)
    selection.show(item)
    onSelect?.(item)
    onSelectRoom?.(findRoom(selectedRoom), selectedRoom === null ? null : selectedWall)
  }

  /** Selects an item, which clears any selected room. */
  const select = (id: string | null) => {
    selected = id
    selectedRoom = null
    selectedWall = null
    show(findItem(id))
  }

  /** Selects a room, and one of its walls if given, which clears any selected item. */
  const selectRoom = (id: string | null, wall: Wall | null = null) => {
    selected = null
    selectedRoom = id
    selectedWall = id === null ? null : wall
    show(null)
  }

  /** Shows an item, and what stands on it, where they would be after the gesture, without touching the store. */
  const preview = (item: Item) => {
    const before = findItem(item.id)
    const all = moveWithStack(items(), item)
    const shown = new Set([item.id, ...(before ? stackAbove(items(), before).map((other) => other.id) : [])])
    for (const each of all) {
      const group = shown.has(each.id) ? groupOf(each.id) : undefined
      if (!group) continue
      const { origin, angle } = itemPlacement(each)
      group.position.set(origin.x, origin.y, origin.z)
      group.rotation.y = angle
    }
    selection.show(item)
    onPreview?.(all)
  }

  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0 || !event.isPrimary || gesture || paused()) return
    if (viewOnly) {
      // Nothing to drag: the camera orbits, and a tap picks the item when the finger lifts.
      gesture = { kind: 'press', x: event.clientX, y: event.clientY }
      return
    }
    aim(event)
    const point = floorPoint()
    const current = findItem(selected)
    if (current && point && raycaster.intersectObject(selection.handle).length > 0) {
      gesture = { kind: 'rotate', item: current, pointerStartAngle: pointerAngle(current.position, point), preview: current }
    } else {
      const id = pickItem()
      const item = findItem(id)
      if (item && point) {
        select(item.id)
        // The press below doesn't move the focus, so do it here: the arrow keys and Tab then act on the view.
        surface.focus({ preventScroll: true })
        gesture = { kind: 'move', item, pointerStart: point, preview: item }
      } else {
        gesture = { kind: 'press', x: event.clientX, y: event.clientY }
        return // empty floor: the camera orbits as before
      }
    }
    // Runs before the orbit controls see the press, so the camera stays still during the drag.
    controls.enabled = false
    event.preventDefault()
  }

  const onPointerMove = (event: PointerEvent) => {
    if (!gesture || gesture.kind === 'press') return
    aim(event)
    const point = floorPoint()
    if (!point) return
    const { item } = gesture
    const snapping = snap() && !event.altKey
    let shown: Guide[] = []
    if (gesture.kind === 'move') {
      const plan = store.get().plan
      const raw = dragPosition(item.position, gesture.pointerStart, point)
      let position = raw
      // A wall item slides flush along the nearest wall, so it doesn't snap; other items snap as before.
      if (snapping && item.mount !== 'wall') {
        const snapped = snapPosition(item, raw, items(), wallsOf(plan))
        position = snapped.position
        shown = [snapped.x, snapped.z].flatMap((target) => (target.kind === 'grid' ? [] : [target.guide]))
      }
      // The item follows the pointer on its mount: a wall item sits on the nearest wall, a ceiling item hangs from its room's ceiling,
      // and a floor item stands on the floor or on the item under it.
      const onFloorOrItem = item.mount === 'floor' || item.mount === 'on-item'
      gesture.preview = onFloorOrItem ? dropAt(items(), item, position) : placeOnMount(plan, item, position)
      onDrag?.(gesture.preview)
    } else {
      const angle = rotateByHandle(item.rotation, gesture.pointerStartAngle, pointerAngle(item.position, point))
      gesture.preview = { ...item, rotation: snapping ? snapRotation(angle) : angle }
    }
    guides?.show(shown)
    preview(gesture.preview)
  }

  const onPointerUp = (event: PointerEvent) => {
    if (!gesture || !event.isPrimary) return
    const ended = gesture
    gesture = null
    controls.enabled = true
    guides?.show([])
    if (ended.kind === 'move') onDrag?.(null)
    if (ended.kind === 'press') {
      if (Math.hypot(event.clientX - ended.x, event.clientY - ended.y) >= CLICK_SLOP) return
      aim(event)
      // View only: a tap shows the item under it. Otherwise a click on a room's floor selects the room,
      // and anywhere else clears the selection.
      // A click on a wall selects that wall and the room on the clicked side.
      if (viewOnly) select(pickItem())
      else {
        const wall = pickWall()
        if (wall) selectRoom(wall.room, wall.wall)
        else selectRoom(pickRoom())
      }
      return
    }
    const { item, preview: moved } = ended
    const same = moved.position.x === item.position.x && moved.position.z === item.position.z && moved.rotation === item.rotation
    if (same && moved.elevation === item.elevation && moved.mount === item.mount) return
    store.set(setItems(store.get(), moveWithStack(items(), moved)))
  }

  /** A cancelled drag puts the item back where it was and changes nothing. */
  const onPointerCancel = () => {
    if (!gesture) return
    const ended = gesture
    gesture = null
    controls.enabled = true
    guides?.show([])
    if (ended.kind === 'move') onDrag?.(null)
    if (ended.kind !== 'press') preview(ended.item)
  }

  const duplicateSelected = () => {
    const item = findItem(selected)
    if (!item || gesture) return
    const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0)
    const copy = duplicateItem(item, crypto.randomUUID(), { x: right.x, z: right.z })
    selected = copy.id // set first, so the refresh after the change shows the copy as selected
    store.set(addItem(store.get(), copy))
  }

  const deleteSelected = () => {
    const item = findItem(selected)
    if (!item || gesture) return
    selected = null
    store.set(setItems(store.get(), removeWithStack(items(), item.id)))
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (viewOnly) {
      if (event.key === 'Escape') select(null)
      return
    }
    // Like the other shortcuts, these are ignored while typing in a field.
    const action = isTypingTarget(event.target) || isTyping(event.target) ? null : itemShortcut(event, mac)
    if (action) {
      if (!findItem(selected)) return
      event.preventDefault() // Ctrl+D would otherwise bookmark the page
      if (action === 'duplicate') duplicateSelected()
      else deleteSelected()
      return
    }
    if (isTyping(event.target) || event.ctrlKey || event.metaKey || event.altKey) return
    if (event.key === 'Escape') {
      select(null)
      return
    }
    // Tab and the arrow keys act on the view only while it has the focus (or nothing does), so they still
    // move between and inside the panels and menus.
    const onView = event.target === surface || event.target === document.body
    if (event.key === 'Tab' && event.target === surface && !gesture) {
      const shown = new Set(view().items.filter((group) => group.visible).map((group) => group.name))
      const next = cycleItem(items().filter((each) => shown.has(each.id)).map((each) => each.id), selected, event.shiftKey)
      if (next === null) return // past the last item, or before the first: the focus leaves the view
      event.preventDefault()
      select(next)
      return
    }
    const current = findItem(selected)
    if (!current || gesture) return
    const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0)
    const offset = onView ? arrowOffset(event.key, event.shiftKey, { x: right.x, z: right.z }) : null
    if (offset) {
      event.preventDefault() // the page doesn't scroll
      const moved = nudgeItem(store.get().plan, items(), current, offset)
      const same = moved.position.x === current.position.x && moved.position.z === current.position.z && moved.elevation === current.elevation && moved.mount === current.mount
      if (!same) store.set(setItems(store.get(), moveWithStack(items(), moved)))
      return
    }
    if (event.key.toLowerCase() === 'r' && !event.shiftKey) {
      event.preventDefault()
      store.set(setItems(store.get(), moveWithStack(items(), { ...current, rotation: rotateByKey(current.rotation) })))
      return
    }
    const steps = { q: -1, e: 1 }[event.key.toLowerCase()]
    const item = findItem(selected)
    if (!steps || !item || gesture) return
    event.preventDefault()
    const rotation = snap() ? snapStepRotation(item.rotation, steps) : stepRotation(item.rotation, steps)
    store.set(setItems(store.get(), moveWithStack(items(), { ...item, rotation })))
  }

  /** A double click on a room's floor focuses the camera on that room, in every mode. */
  const onDoubleClick = (event: MouseEvent) => {
    if (paused() || !onFocusRoom) return
    aim(event)
    const room = findRoom(pickRoom())
    if (room) onFocusRoom(room)
  }

  // The view takes the focus, so Tab can move between its items. Its name is set by the caller, in the interface language.
  if (!viewOnly) {
    surface.tabIndex = 0
    surface.setAttribute('role', 'application')
  }

  // Capture on the surface: these run before the orbit controls' own listeners on the canvas.
  surface.addEventListener('dblclick', onDoubleClick)
  surface.addEventListener('pointerdown', onPointerDown, { capture: true })
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerCancel)
  window.addEventListener('keydown', onKeyDown)

  let versionId = store.get().currentVersionId
  const refresh = () => {
    // Switching versions clears the selection, and so does a home that no longer has the selected item (an import, say).
    const { currentVersionId } = store.get()
    if (currentVersionId !== versionId) selected = null
    versionId = currentVersionId
    if (selected !== null && !findItem(selected)) selected = null
    if (selectedRoom !== null && !findRoom(selectedRoom)) selectedRoom = null
    // A wall the plan no longer has (a corner moved, undo) is no longer selected; its room may still be.
    if (selectedWall !== null && !wallsOf(store.get().plan).some((w) => isOnWall(w, selectedWall!))) selectedWall = null
    show(findItem(selected))
  }

  /** Clears the item or room selection, if there is one. Used when a door or window is selected. */
  const deselect = () => {
    if (selected !== null || selectedRoom !== null) select(null)
  }

  return { selectedId: () => selected, selectedRoomId: () => selectedRoom, selectedWall: () => selectedWall, clear: () => select(null), selectRoom, selectItem: select, refresh, duplicateSelected, deleteSelected, deselect }
}
