// Entry point: the saved home (or the sample home) in 3D, with orbit controls, a top view,
// autosave, undo and redo, Export and Import, versions you switch, duplicate, rename and delete, items you select, move (free or snapped),
// rotate and edit, products added from a link, rooms you select to rename, change the height of, finish (floor material and
// colour, a colour per wall) or delete, walls you select, and doors and windows
// placed in the top view, and selected, dragged and edited in either view. Rooms of any shape are drawn corner by corner in the top view, and a selected
// room's corners are dragged to change its outline. While an item is dragged, the distances to the walls and the nearest item show,
// and while a door or window is dragged, the distances to its wall's ends;
// the Measure tool measures between two points. Double-click a room, or press Focus in its panel, to focus the camera on it;
// the rooms list shows or hides each room, as a view setting that isn't saved. Clashing items and blocked doors turn red,
// live while dragging, and the item panel says what the selected item clashes with.
// On a phone it is view only: look, orbit, measure, switch the view, the version and the language, Export, and tap an item to see it.
// On a computer or tablet, the top bar has the menus, the home, its versions, undo and redo, the view toggles, the total and Settings,
// and the status bar shows snap, the grid, the pointer's place on the floor, the selection, and the item count and total.
// The catalog drawer along the bottom has a card for every piece of furniture, dragged into the view to place it.
// A dark or light theme from the View menu or Settings, remembered in the browser. The grid is off until turned on.
// Rooms, items and panels are added issue by issue (see docs/spec.md).
import * as THREE from 'three'
import { loadLanguage, t } from './i18n/index.ts'
import { drawThenSave, HOME_KEY, openHome } from './model/autosave.ts'
import { blockedDoorIds, clashesOf, clashingItemIds, findClashes, type Clash } from './model/clashes.ts'
import { dragDistances } from './model/distances.ts'
import { frameRoom } from './model/focus.ts'
import { currentVersion } from './model/home.ts'
import { QUALITY, nextQuality, startQuality, type Quality } from './model/lighting.ts'
import type { Item } from './model/item.ts'
import { newItem } from './model/newItem.ts'
import { openingDistances, wallOf, type Opening } from './model/openings.ts'
import { wallsOf, type Plan, type Point, type Room, type Wall } from './model/plan.ts'
import { newSampleHome } from './model/sample.ts'
import { createStore, type Store } from './model/store.ts'
import { loadViewSetting, saveViewSetting } from './model/viewSettings.ts'
import type { HiddenRooms } from './model/visibility.ts'
import { createCameraRig, type CameraRig } from './scene/camera.ts'
import { buildHome, type HomeView } from './scene/home.ts'
import { createCornerHandles } from './scene/corner-handles.ts'
import { createFrameScheduler } from './scene/frames.ts'
import { createLights } from './scene/lights.ts'
import { createMeasureView, floorLine } from './scene/measures.ts'
import { createItemPictures } from './scene/item-pictures.ts'
import { createSelectionView } from './scene/selection.ts'
import { createSnapGuides } from './scene/snap-guides.ts'
import { useToneCurve } from './scene/tone-mapping.ts'
import { mountAddItem } from './ui/add-item.ts'
import { mountAddRoom } from './ui/add-room.ts'
import { mountCatalogDrawer } from './ui/catalog-drawer.ts'
import { mountCornerControls } from './ui/corner-controls.ts'
import { mountDrawRoom } from './ui/draw-room.ts'
import { currentDevice, isViewOnly } from './ui/device.ts'
import { exportHome, mountExportButton, mountImporter } from './ui/files.ts'
import { mountItemControls, type ItemControls } from './ui/item-controls.ts'
import { createItemPlacer } from './ui/item-placer.ts'
import { mountItemPanel } from './ui/item-panel.ts'
import { mountSnapToggle } from './ui/snap-toggle.ts'
import { applyLanguage, mountLanguageSwitcher } from './ui/language-switcher.ts'
import { mountOpeningControls, type OpeningControls } from './ui/opening-controls.ts'
import { mountOpeningPanel } from './ui/opening-panel.ts'
import { mountRoomPanel } from './ui/room-panel.ts'
import { mountRoomsList } from './ui/rooms-list.ts'
import { mountStatusBar } from './ui/status-bar.ts'
import { mountTapeMeasure } from './ui/tape-measure.ts'
import { mountTopBar } from './ui/top-bar.ts'
import { mountVersionBar } from './ui/version-bar.ts'
import { mountViewToggle } from './ui/view-toggle.ts'
import { loadTheme } from './ui/theme/theme.ts'
import { enableStripWheel } from './ui/strip.ts'

loadLanguage(navigator.languages)
applyLanguage()
// The remembered theme, or dark; never the computer's setting. Before anything draws.
loadTheme()

// Phones open the home to look at, with every editing control hidden (see src/ui/device.ts).
// Decided once, when the page opens.
const viewOnly = isViewOnly(currentDevice())
enableStripWheel()

// The saved home, else the backup, else the sample: the first that draws (#185).
const opened = openHome(newSampleHome, (saved) => {
  const version = currentVersion(saved)
  const view = buildHome(saved.plan, version.items, version.finishes)
  // Fading the walls for the 3D view can fail on a home that builds (#385). Any camera position will do; the first frame sets the real one.
  view.applyFade(new THREE.Vector3())
  return view
})
const store = createStore(opened.home)
// Another tab saved the home: reload, so this tab never saves its older copy over it.
// The event only fires in the other tabs, never in the one that saved.
window.addEventListener('storage', (event) => {
  if (event.key === HOME_KEY) location.reload()
})
// For end-to-end tests and the browser console.
declare global {
  interface Window {
    drafthouse: {
      store: Store
      rig: CameraRig
      /** The id of the selected item, or `null`. */
      selectedItemId: () => string | null
      /** True when the app opened in view-only mode (a phone). */
      viewOnly: boolean
      /** The id of the selected door or window, or `null`. */
      selectedOpeningId: () => string | null
      /** The id of the selected room, or `null`. */
      selectedRoomId: () => string | null
      /** The selected wall's ends, or `null`. */
      selectedWall: () => Wall | null
      /** Whether the floor grid shows, and whether walls in front of the camera fade. */
      viewSettings: () => { grid: boolean; seeThroughWalls: boolean }
      /** The ids of the hidden rooms (a view setting, not part of the home). */
      hiddenRoomIds: () => string[]
      /** The ids of the items drawn and not hidden. */
      shownItemIds: () => string[]
      /** The ids of the items drawn red for a clash, and of the doors drawn red as blocked. */
      clashing: () => { items: string[]; doors: string[] }
      /** Where a point in the home shows on the page, in client pixels. */
      toScreen: (x: number, y: number, z: number) => { x: number; y: number }
      /** How many frames the view has drawn: it draws only when something changes. */
      readonly frames: number
      /** How much the view draws: 'high', or 'low' on a tablet or a slow device. */
      quality: () => Quality
      /** Draws one frame now, waits for the GPU to finish it, and returns how long that took in ms. With `shadow`, the sun's shadow is drawn again too. */
      timeFrame: (shadow?: boolean) => number
    }
  }
}

const container = document.getElementById('view')!
// The view is see-through: the page behind it shows the --color-view token, so the theme sets the background.
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
// The soft architectural look (src/model/lighting.ts): tone mapping that keeps materials' colours true, and soft shadows.
useToneCurve(renderer)
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFShadowMap
/** How much the view draws: less on a tablet or a slow device, and less again once moving it turns out slow. */
let quality: Quality = startQuality({
  coarsePointer: currentDevice().coarsePointer,
  cores: navigator.hardwareConcurrency || undefined,
  memory: (navigator as Navigator & { deviceMemory?: number }).deviceMemory,
})
renderer.setPixelRatio(Math.min(window.devicePixelRatio, QUALITY[quality].pixelRatio))
container.appendChild(renderer.domElement)

const scene = new THREE.Scene()
const grid = new THREE.GridHelper(2000, 40) // 20 m, 50 cm squares; 1 unit = 1 cm
grid.position.y = -1 // just under the floors, so they don't flicker against it
grid.visible = loadViewSetting('grid')
scene.add(grid)
const lights = createLights(scene, quality)
/** The times between the frames of a moving view, newest last, to step the quality down on a slow device. */
const frameTimes: number[] = []
let lastFrame: number | null = null
const timeFrame = (moving: boolean) => {
  const now = performance.now()
  if (lastFrame !== null) frameTimes.push(now - lastFrame)
  if (frameTimes.length > 60) frameTimes.shift()
  // Only a run of frames counts: the gap before a frame that follows a still view is idle time, not drawing.
  lastFrame = moving ? now : null
  const next = nextQuality(quality, frameTimes)
  if (next === quality) return
  quality = next
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, QUALITY[quality].pixelRatio))
  lights.setQuality(quality)
}

/**
 * The homes `draw` replaced since the last frame. They're disposed only once the new home has rendered: three.js
 * deletes a shader program when its last material goes, so disposing them sooner would recompile it on every edit.
 */
const retired: THREE.Group[] = []
const disposeHome = (group: THREE.Group) => {
  group.traverse((object) => {
    if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
      object.geometry.dispose()
      object.material.dispose()
    }
  })
}

/** One frame: what the view does each time it draws. True while the camera is still moving. */
const frame = () => {
  const focusing = rig.update()
  const damping = controls.update()
  if (home.applyFade(fadeFrom())) lights.redrawShadow()
  home.showArcs(rig.isTopView())
  renderer.render(scene, camera)
  for (const old of retired.splice(0)) disposeHome(old)
  measures.update()
  timeFrame(focusing || damping)
  return focusing || damping
}
// The view draws only when the picture can have changed, not 60 times a second.
const frames = createFrameScheduler(frame, (callback) => requestAnimationFrame(callback))
const { requestRender } = frames

/** Whether walls between the camera and the rooms fade: the see-through walls toggle. */
let seeThroughWalls = loadViewSetting('seeThroughWalls')
/** Where the camera fades walls from, or null to fade none. Looking straight down, every room is already open to view. */
const fadeFrom = () => (rig.isTopView() || !seeThroughWalls ? null : camera.position)

let home: HomeView = opened.built
scene.add(home.group)
lights.place(store.get().plan)
/** The rooms hidden from the rooms list: a view setting, never in the store. */
let hiddenRooms: HiddenRooms = new Set()
/** The wall whose row is hovered in the room panel, else the selected wall: tinted in the view. */
let hoveredWall: { a: Point; b: Point } | null = null
let selectedWall: { a: Point; b: Point } | null = null
let highlightedWall: { a: Point; b: Point } | null = null
const showWall = () => {
  highlightedWall = hoveredWall ?? selectedWall
  home.highlightWall(highlightedWall)
  requestRender()
}
const highlightWall = (wall: { a: Point; b: Point } | null) => {
  hoveredWall = wall
  showWall()
}

/** The clashes among the items as last drawn or previewed: a warning only, never saved. */
let clashes: Clash[] = []
let clashItems: Item[] = []
/** Works out the clashes among `items` in `plan`, tints the scene and updates the item panel. */
const showClashes = (plan: Plan, items: Item[]) => {
  clashes = findClashes(plan, items)
  clashItems = items
  home.showClashes(clashingItemIds(clashes), blockedDoorIds(clashes))
  const selected = itemControls.selectedId()
  itemPanel.showClashes(selected === null ? [] : clashesOf(clashes, items, selected))
}

const draw = (plan: Plan) => {
  scene.remove(home.group)
  retired.push(home.group)
  const version = currentVersion(store.get())
  home = buildHome(plan, version.items, version.finishes)
  home.applyHidden(hiddenRooms)
  scene.add(home.group)
  lights.place(plan)
  // Make the new home match the screen now, not at the next frame: a click before that frame
  // would otherwise hit solid, unfaded walls, or items whose world positions aren't computed yet.
  home.applyFade(fadeFrom())
  home.group.updateMatrixWorld(true)
  itemControls.refresh()
  showClashes(plan, currentVersion(store.get()).items)
  openingControls.refresh()
  home.highlightWall(highlightedWall)
}

// The scene redraws whenever the home changes: the plan, the items, the version, undo and redo, import.
// The home is saved only once it has drawn, so one that fails to draw never replaces the saved home (#185).
drawThenSave(store, (next) => {
  draw(next.plan)
  requestRender()
})

const rig = createCameraRig(renderer.domElement, home.group)
const { camera, controls } = rig
// The camera moved: orbit, pan, zoom, and each damped step after letting go.
controls.addEventListener('change', requestRender)
/** Moves the camera smoothly to frame a room. */
const focusRoom = (room: Room) => {
  rig.focus(frameRoom(room, camera.fov, camera.aspect))
  requestRender()
}

/** What is selected, for the status bar. An item, a door or window, and a room are never selected together. */
const selectedNow: { item: Item | null; opening: Opening | null; room: Room | null; wall: Wall | null } = { item: null, opening: null, room: null, wall: null }
const selectionText = (): string | null => {
  const { item, opening, room, wall } = selectedNow
  if (item) return item.name
  if (opening) return t(`opening.${opening.kind}`)
  if (!room) return null
  return wall ? t('status.wall', { room: room.name }) : room.name
}
const statusBar = viewOnly ? null : mountStatusBar(document.body, { store, gridOn: () => grid.visible, selection: selectionText })

const itemPanel = mountItemPanel(document.body, store, {
  duplicate: () => itemControls.duplicateSelected(),
  remove: () => itemControls.deleteSelected(),
}, { viewOnly })
const selection = createSelectionView(scene)
// No rotate handle where nothing can be turned.
selection.handle.visible = !viewOnly
const measures = createMeasureView(scene, container, camera, renderer.domElement)
const tapeMeasure = mountTapeMeasure({ parent: document.body, surface: container, canvas: renderer.domElement, camera, view: () => home, measures })
/** Switches between the orbit view and the top view, and tells the tools that care. */
const setTopView = (on: boolean) => {
  rig.setTopView(on)
  requestRender()
  // Doors and windows are placed in the top view only, and rooms drawn there; they're selected and dragged in either.
  openingControls.render()
  drawRoom?.render()
  topBar.render()
}
// View only (phones): like Add room and Add item, these editing controls aren't created at all.
// Mounted first, so while a room is being drawn its clicks reach no other tool.
const drawRoom = viewOnly
  ? null
  : mountDrawRoom({
      parent: document.body,
      surface: container,
      canvas: renderer.domElement,
      camera,
      store,
      isTopView: rig.isTopView,
      enterTopView: () => setTopView(true),
      measures,
      dots: createCornerHandles(scene, 0x2f80ed),
      onStart: () => {
        itemControls.clear()
        openingControls.deselect()
      },
      paused: tapeMeasure.active,
      // With an item selected, R turns it (item controls).
      itemSelected: () => itemControls.selectedId() !== null,
    })
const drawing = () => drawRoom?.active() ?? false
// Then the selected room's corner handles, before the doors and windows that sit on the same walls.
const cornerControls = viewOnly
  ? null
  : mountCornerControls({
      surface: container,
      canvas: renderer.domElement,
      camera,
      controls,
      store,
      handles: createCornerHandles(scene, 0x1d3f66),
      preview: (plan) => draw(plan ?? store.get().plan),
      paused: () => tapeMeasure.active() || drawing(),
    })
const openingPanel = viewOnly ? null : mountOpeningPanel(document.body, store, () => openingControls.deselect())
// Mounted before the item controls, so a press on a door or window in the top view reaches it first.
const openingControls: OpeningControls = viewOnly
  ? { selectedId: () => null, deselect: () => {}, place: () => {}, refresh: () => {}, render: () => {} }
  : mountOpeningControls({
      parent: document.body,
      surface: container,
      canvas: renderer.domElement,
      camera,
      controls,
      store,
      view: () => home,
      isTopView: rig.isTopView,
      paused: () => tapeMeasure.active() || drawing(),
      preview: (plan) => draw(plan ?? store.get().plan),
      onSelect: (opening) => {
        if (opening) itemControls.deselect()
        openingPanel?.show(opening)
        selectedNow.opening = opening
        statusBar?.render()
      },
      onDrag: (opening, plan) => {
        const wall = opening && wallOf(plan, opening.wall)
        measures.showDrag(opening && wall ? openingDistances(opening, wall).map((line) => floorLine(line, 'opening')) : [])
      },
    })
const snapToggle = statusBar && mountSnapToggle(statusBar.element)
/** Shows the distances from a dragged item to the walls and the nearest item, or none when the drag ends. */
const showDragDistances = (item: Item | null) => {
  if (!item) return measures.showDrag([])
  const home = store.get()
  const found = dragDistances(item, wallsOf(home.plan), currentVersion(home).items)
  measures.showDrag([...found.walls.map((line) => floorLine(line, line.side)), ...(found.item ? [floorLine(found.item, 'item')] : [])])
}
const roomPanel = viewOnly ? null : mountRoomPanel(document.body, store, focusRoom, highlightWall)
const itemControls: ItemControls = mountItemControls({
  surface: container,
  canvas: renderer.domElement,
  camera,
  controls,
  store,
  view: () => home,
  selection,
  snap: () => snapToggle?.isOn() ?? false,
  guides: createSnapGuides(scene),
  // Items, rooms, and doors and windows: selecting one clears the others.
  onSelect: (item) => {
    if (item) openingControls.deselect()
    itemPanel.show(item)
    selectedNow.item = item
    statusBar?.render()
    itemPanel.showClashes(item ? clashesOf(clashes, clashItems, item.id) : [])
  },
  onSelectRoom: (room, wall) => {
    if (room) openingControls.deselect()
    roomPanel?.show(room)
    cornerControls?.show(room)
    selectedWall = wall
    showWall()
    selectedNow.room = room
    selectedNow.wall = wall
    statusBar?.render()
  },
  onFocusRoom: focusRoom,
  paused: () => tapeMeasure.active() || drawing(),
  // A move or turn in progress: the clashes follow the item before it reaches the store.
  onPreview: (items) => {
    showClashes(store.get().plan, items)
    // The contact shadows follow the drag; the sun's shadow is drawn again when it ends.
    home.previewShadows(items)
  },
  onDrag: showDragDistances,
  viewOnly,
})

window.drafthouse = {
  store,
  rig,
  selectedItemId: itemControls.selectedId,
  viewOnly,
  selectedOpeningId: openingControls.selectedId,
  selectedRoomId: itemControls.selectedRoomId,
  selectedWall: itemControls.selectedWall,
  viewSettings: () => ({ grid: grid.visible, seeThroughWalls }),
  hiddenRoomIds: () => [...hiddenRooms],
  shownItemIds: () => home.items.filter((group) => group.visible).map((group) => group.name),
  clashing: () => ({ items: [...clashingItemIds(clashes)], doors: [...blockedDoorIds(clashes)] }),
  get frames() {
    return frames.count()
  },
  quality: () => quality,
  timeFrame: (shadow = false) => {
    if (shadow) lights.redrawShadow()
    const gl = renderer.getContext()
    const start = performance.now()
    renderer.render(scene, camera)
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)) // waits for the GPU
    return performance.now() - start
  },
  toScreen: (x, y, z) => {
    const ndc = new THREE.Vector3(x, y, z).project(camera)
    const rect = renderer.domElement.getBoundingClientRect()
    return { x: rect.left + ((ndc.x + 1) / 2) * rect.width, y: rect.top + ((1 - ndc.y) / 2) * rect.height }
  },
}

// The home as it opens may already have clashes.
showClashes(store.get().plan, currentVersion(store.get()).items)

/** What the top of the window shows: on a phone the view switch, the version and Export; elsewhere the top bar. */
const mountPhoneControls = () => {
  const parts = [
    mountViewToggle(document.body, rig.isTopView, setTopView, { words: true }),
    mountExportButton(document.body, store),
    // On a phone, versions can be switched but not duplicated, renamed or deleted.
    mountVersionBar(document.body, store),
  ]
  return { element: document.body, render: () => parts.forEach((part) => part.render()) }
}
const mountEditingControls = () => {
  const addItem = mountAddItem(document.body, store, rig.lookPoint)
  // An imported item with the selected item's id isn't open until the user selects it, so its photo doesn't load (#143).
  const importer = mountImporter(document.body, store, () => itemControls.deselect())
  panels.push(mountAddRoom(document.body, store), addItem, importer)
  /** Ends the tool in use, so an Insert command starts clean. */
  const stopTools = () => {
    tapeMeasure.stop()
    drawRoom?.stop()
    openingControls.place(null)
  }
  panels.push(
    mountCatalogDrawer(document.body, {
      placer: createItemPlacer({
        surface: container,
        canvas: renderer.domElement,
        camera,
        scene,
        store,
        view: () => home,
        snap: () => snapToggle?.isOn() ?? false,
        onDrag: showDragDistances,
        select: itemControls.selectItem,
      }),
      drawPicture: createItemPictures(),
      create: (values) => newItem(store.get().plan, rig.lookPoint(), values),
      onStart: stopTools,
    }),
  )
  const placeOpening = (kind: Opening['kind']) => {
    stopTools()
    setTopView(true)
    openingControls.place(kind)
  }
  const showSetting = () => {
    topBar.render()
    statusBar?.render()
    requestRender()
  }
  const bar = mountTopBar(document.body, {
    store,
    exportHome: () => exportHome(store),
    importHome: importer.choose,
    item: { selected: () => itemControls.selectedId() !== null, duplicate: itemControls.duplicateSelected, remove: itemControls.deleteSelected },
    topView: { isOn: rig.isTopView, set: setTopView },
    grid: {
      isOn: () => grid.visible,
      toggle: () => {
        grid.visible = !grid.visible
        saveViewSetting('grid', grid.visible)
        showSetting()
      },
    },
    seeThroughWalls: {
      isOn: () => seeThroughWalls,
      toggle: () => {
        seeThroughWalls = !seeThroughWalls
        saveViewSetting('seeThroughWalls', seeThroughWalls)
        showSetting()
      },
    },
    snap: { isOn: () => snapToggle?.isOn() ?? false, toggle: () => snapToggle?.toggle() },
    insert: {
      room: () => {
        stopTools()
        drawRoom?.start()
      },
      door: () => placeOpening('door'),
      window: () => placeOpening('window'),
      furniture: () => {
        stopTools()
        if (!addItem.form.isOpen()) addItem.form.open()
      },
    },
  })
  return bar
}
// Each panel has a `render` that redraws its text in the current language.
const panels: { render: () => void }[] = [itemPanel, tapeMeasure, openingControls]
for (const panel of [openingPanel, snapToggle, roomPanel, drawRoom, statusBar]) if (panel) panels.push(panel)
const topBar = viewOnly ? mountPhoneControls() : mountEditingControls()
panels.push(topBar)
if (viewOnly) {
  const note = document.createElement('p')
  note.id = 'view-only-note'
  note.setAttribute('role', 'note')
  document.body.appendChild(note)
  panels.push({ render: () => (note.textContent = t('viewOnly.note')) })
}
// After the view-only note, so on a phone the list sits above it.
const roomsList = mountRoomsList({
  parent: document.body,
  store,
  onChange: (hidden) => {
    hiddenRooms = hidden
    home.applyHidden(hidden)
    lights.redrawShadow()
    requestRender()
    // What can't be seen can't stay selected.
    const item = itemControls.selectedId()
    if (item !== null && home.items.find((group) => group.name === item)?.visible === false) itemControls.clear()
    const opening = openingControls.selectedId()
    if (opening !== null && [...home.walls, ...home.panes].some((piece) => piece.opening === opening && !piece.mesh.visible)) openingControls.deselect()
  },
  // On a phone nothing is selected to edit: the name focuses the room instead.
  onSelect: (id) => {
    const room = store.get().plan.rooms.find((r) => r.id === id)
    if (!room) return
    if (viewOnly) focusRoom(room)
    else itemControls.selectRoom(id)
  },
})
panels.push(roomsList)
for (const panel of panels) panel.render()
/** Names the 3D view, which takes the focus so Tab can move between its items. */
const labelView = () => {
  if (!viewOnly) container.setAttribute('aria-label', t('view.label'))
}
labelView()
mountLanguageSwitcher(topBar.element, () => {
  labelView()
  applyLanguage()
  for (const panel of panels) panel.render()
  requestRender()
})

// The pointer's place on the floor, in the status bar.
const cursorFloor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)
const cursorRay = new THREE.Raycaster()
container.addEventListener('pointermove', (event) => {
  const rect = renderer.domElement.getBoundingClientRect()
  cursorRay.setFromCamera(new THREE.Vector2(((event.clientX - rect.left) / rect.width) * 2 - 1, 1 - ((event.clientY - rect.top) / rect.height) * 2), camera)
  statusBar?.showCursor(cursorRay.ray.intersectPlane(cursorFloor, new THREE.Vector3()))
})
container.addEventListener('pointerleave', () => statusBar?.showCursor(null))

const resize = () => {
  const { clientWidth: w, clientHeight: h } = container
  renderer.setSize(w, h)
  camera.aspect = w / h
  camera.updateProjectionMatrix()
  requestRender()
}
window.addEventListener('resize', resize)
resize()

// Input can change what the view shows: selection, rotate handles, drag previews, snap guides, door and window
// previews, the tape measure, a wall row hovered in a panel. Listened to on the whole page, ahead of the tools.
for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'wheel', 'keydown', 'keyup', 'click', 'dblclick', 'input', 'change']) {
  window.addEventListener(type, requestRender, { capture: true, passive: true })
}
requestRender()
