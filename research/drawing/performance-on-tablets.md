# Performance on tablets

What keeps the 3D view smooth on an iPad or mid-range Android tablet, in Three.js (the app uses `three` ^0.187, WebGL). Researched 2026-12-20.

## How the app draws today

| Area | Today (`src/main.ts`, `src/scene/`) | Cost on a tablet |
|---|---|---|
| Frame loop | On demand: `createFrameScheduler` draws only when something changes, plus while damping runs | Already the biggest win: an idle view costs nothing and saves battery. Keep it. |
| Pixel ratio | `renderer.setPixelRatio(window.devicePixelRatio)`, uncapped | iPads are 2, many Android tablets 2.25–3. At 3 the view fills 9× the pixels of ratio 1, and with `antialias: true` (MSAA) on top. Fill rate is what tablets run out of first. |
| Draw calls | One `Mesh` and one `MeshStandardMaterial` per template part (`items.ts`) | A sofa is ~10–15 parts, so ~10–15 draw calls. 40 items ≈ 400–600 calls before walls and floors. Low-end mobile budget is roughly 100–200. |
| Geometry | New geometry per part per build; rounded box = 3 segments ≈ 430 triangles; cylinder = 24 segments ≈ 96 triangles | Triangles are cheap at this scale; the build time and GC churn are not (see next row). |
| Rebuilds | Every store change disposes and rebuilds the whole home. Dragging a room corner or a door/window calls `draw(plan)` on every pointer move, rebuilding every item too | Rebuild cost grows with the number of items. On a tablet this is the likeliest source of a stuttering drag. Item drags already only move groups (good). |
| Walls | Every wall material is `transparent: true`, even when not faded | Transparent meshes are sorted back to front each frame and draw after the opaque pass; harmless at today's counts, worth flipping `transparent` only when faded. |
| Lights | Hemisphere + one directional, no shadows | Cheap. The lighting and shadow research adds tone mapping, an environment map, up to 4 point lights and a shadow map: each multiplies fragment cost, so they need the tablet tier below. |

## Techniques

| Technique | What it does | Cost / gain | Fits the toolkit |
|---|---|---|---|
| Cap pixel ratio | `Math.min(devicePixelRatio, 2)`; on touch devices without a fine pointer, 1.5 | Fragment work falls with the square of the ratio: 3 → 2 is 2.25× fewer pixels, 3 → 1.5 is 4×. Text and lines stay sharp at 1.5–2. | `src/main.ts` only. Re-apply on `resize` (page zoom changes the ratio). |
| Lower ratio while moving | Drop to ~1 while the camera orbits or a drag runs, back to the cap on the last frame | Smooth orbit, sharp still picture. Fits the on-demand scheduler: the "still moving" frame lowers, the final frame restores. | Frame scheduler already knows when motion stops. |
| Merge parts by shade | Per item, merge all parts with the same shade into one geometry (`BufferGeometryUtils.mergeGeometries`), one material each | An item drops from ~12 calls to 2–3 (body, legs, accent). 40 items: ~500 → ~100 calls. Merging costs a little at build time only. | Already proposed in legs-and-frames.md. Clash tint still works (tint the item's 2–3 materials). Picking hits the item group, not the part, which is what the app wants. |
| Share materials | Cache one `MeshStandardMaterial` per (colour, shade, finish) key | Fewer uniform uploads and state changes; three.js already shares shader programs, so the gain is moderate. Clash tint needs its own material per clashing item (clone on tint). | `src/scene/items.ts`. |
| Cache geometry | Key geometry by part shape + size + radius; reuse across rebuilds; dispose only when the key is gone | Rebuild no longer reallocates GPU buffers for unchanged parts. | Already proposed in rounded-and-bevelled-boxes.md. |
| Rebuild only what changed | Keep a map of item id → group; on a store change, rebuild only items whose data changed; on a corner or opening drag, rebuild walls and floors, not items | Removes the per-pointer-move full rebuild. Probably the largest win for drag smoothness on tablets. | `src/main.ts` `draw()` and `buildHome`. Model stays the source of truth; the scene diffs by id. |
| `InstancedMesh` | One draw call for many copies of the same geometry (e.g. all legs of the same size) | Big win for many identical pieces (chairs round a table, shelving). Less useful when every part has its own size: instancing needs scaling, which stretches rounded corners (see drawing-at-any-size). | Only for parts without radius (plain legs, cylinders). Later, if counts grow. |
| `BatchedMesh` | Many different geometries, one material, one call via `WEBGL_multi_draw` | Supported on iOS Safari 15+ and Chrome; Firefox falls back to a slower path. Forum reports of high CPU in some setups. | Not yet: merge-by-shade gets most of the gain with less risk. Revisit if a home has hundreds of items. |
| Measure | Read `renderer.info.render.calls` and `.triangles` after a frame | Free. | Expose on the existing `window` test hook next to `frames`, so e2e tests can assert a budget (e.g. the sample home stays under N calls). |
| Tablet tier for extras | When the pointer is coarse or the ratio cap kicks in: no shadow map, MSAA off when ratio ≥ 2, at most 1–2 point lights | Keeps the lighting and shadow work from costing tablets their frame rate. | One `quality` setting decided at start, read by the lighting and shadow code. |
| Handle context loss | Listen for `webglcontextlost` / `webglcontextrestored` on the canvas; on restore, rebuild the home from the store | iPad Safari drops WebGL contexts under memory pressure (backgrounded tabs). Without this the view stays blank. | `src/main.ts`; the store already has everything to rebuild. |

## Sketches (own words)

Pixel ratio cap, re-applied on resize:

```ts
const coarse = matchMedia('(pointer: coarse)').matches
const maxRatio = coarse ? 1.5 : 2
const applyRatio = (moving: boolean) => renderer.setPixelRatio(moving ? 1 : Math.min(devicePixelRatio, maxRatio))
// in frame(): applyRatio(stillMoving) before render; after the last frame, applyRatio(false) and draw once more
```

Merge an item's parts by shade:

```ts
const byShade = groupBy(partsOf(item), (part) => part.shade)
for (const [shade, parts] of byShade) {
  const geometries = parts.map((part) => cachedGeometry(part).clone().translate(part.center.x, part.center.y, part.center.z))
  group.add(new THREE.Mesh(mergeGeometries(geometries), materialFor(item.colour, shade)))
}
```

Rebuild only changed items:

```ts
// keep: Map<itemId, { data: Item; group: Group }>
// on change: for each item, if data !== kept.data → dispose kept.group, build new; remove ids no longer present
// corner / opening preview: rebuild walls and floors only
```

## Order of work

1. Cap pixel ratio (one line, biggest fill-rate win).
2. Rebuild only what changed; walls only during corner/opening drags.
3. Merge parts by shade with shared materials and cached geometry.
4. Draw-call counter on the test hook and an e2e budget.
5. Tablet tier for the lighting and shadow features, and context-loss recovery.

## Revisit (2026-12-20, evening)

What changed in the code since the first round, and new angles.

| Finding | Detail | What to do |
|---|---|---|
| Pixel ratio still uncapped | `src/main.ts` still calls `renderer.setPixelRatio(window.devicePixelRatio)` once, and `resize()` never re-applies it | Still step 1. Re-apply the cap inside `resize()`, since page zoom changes `devicePixelRatio`. |
| More full rebuilds per drag | #107 (edit doors and windows from the 3D view) wires the 3D opening drag to `preview: (plan) => draw(plan ?? …)`, the same path as corner drags. `draw()` disposes and rebuilds every item and runs `findClashes` on each pointer move | Rebuild-only-what-changed now helps two drags in each view. When an opening or corner moves, items don't change, so keep the item groups and redo only walls, floors and the clash check. |
| `draw()` disposes everything, cached textures excepted | `material.dispose()` frees the material but not its map; floor textures come from a 256 px cache (`floor-textures.ts`), so nothing leaks there | When furniture gets textures (code-made-textures.md), keep them in the same kind of cache, and never dispose a cached texture from `draw()`. |
| Shader compile hitch | Each new material setup (tone mapping, env map, a new number of point lights, a `glow` flag) compiles a new shader program the first time it is drawn. That can freeze the first frame for tens to hundreds of ms on a tablet | Call `renderer.compileAsync(scene, camera)` after the first `buildHome` and after quality-tier or lighting changes, before the first render that needs them. Keep the number of point lights fixed (lights on or off by intensity, not added or removed) so the program never changes. |
| `KHR_parallel_shader_compile` | `compileAsync` polls this extension so compiling doesn't block. Chrome and Edge have it; Firefox doesn't; WebKit bug 251514 says Safari still stalls | Works fine on Chrome tablets. On an iPad, `compileAsync` still cuts the hitch down to once, at load, instead of on the first orbit. |
| iOS context loss | Reports of iPad Safari losing the WebGL context under memory pressure, after backgrounding, and on some iOS 17 builds. One anecdote has the tab killed around 1.25 GB | Still unhandled (no `webglcontextlost` listener). Rebuild from the store on restore. Keep texture memory small (256 px canvases are fine). Avoid resizing the canvas on every frame. |
| Phones already lighter | `viewOnly` (phone) skips the editing tools | A tablet is not `viewOnly`, so it needs the `quality` tier from the table above, not the phone flag. |

Updated order of work: (1) cap pixel ratio, applied in `resize()`; (2) keep item groups during corner and opening drags; (3) merge by shade; (4) draw-call counter on `window.drafthouse`; (5) `compileAsync` and a fixed light count, together with the lighting work; (6) context-loss recovery.

No new issues this round: the `drawing` label is at its cap of 3 open issues (#145, #146, #155).

## Sources

- [three.js BatchedMesh docs](https://threejs.org/docs/pages/BatchedMesh.html): one material, many geometries, multi-draw with a slower fallback.
- [WEBGL_multi_draw on caniuse](https://caniuse.com/wf-webgl-multi-draw): Safari iOS 15+, Chrome; not Firefox.
- [BatchedMesh high CPU report (three.js forum)](https://discourse.threejs.org/t/significant-performance-drop-and-high-cpu-usage-with-batchedmesh/67324)
- [Low fps on iOS with full devicePixelRatio (three.js forum)](https://discourse.threejs.org/t/low-fps-on-ios-mobile-with-pixel-ration-set-as-window-devicepixelratio/4963)
- [HiDPI and fractional scaling pitfalls (three.js forum)](https://discourse.threejs.org/t/hidpi-fractional-scaling-performance-pitfalls-and-best-practices/87114)
- [Changing pixelRatio based on fps (three.js forum)](https://discourse.threejs.org/t/changing-pixelratio-based-on-fps-good-or-bad-idea/34563)
- [three.js PR #19752: WebGLRenderer.compileAsync](https://github.com/mrdoob/three.js/pull/19752)
- [KHR_parallel_shader_compile on MDN](https://developer.mozilla.org/docs/Web/API/KHR_parallel_shader_compile)
- [WebKit bug 251514: parallel shader compile still stalls](https://www2.webkit.org/show_bug.cgi?id=251514)
- [Three.js broken on iOS 17 with "Context Lost" (three.js forum)](https://discourse.threejs.org/t/three-js-broken-on-ios-17-with-context-lost/58025)
- [How to fix context lost on Android and iOS (three.js forum)](https://discourse.threejs.org/t/how-to-fix-context-lost-android-iphone-ios/56829)
- [Resizing a WebGL canvas in iOS Safari leaks memory (Apple forums)](https://developer.apple.com/forums/thread/668999)
- [PlayCanvas optimization guidelines](https://developer.playcanvas.com/user-manual/optimization/guidelines/): ~100–200 draw calls on low-end mobile.

## Revisit 2026-12-21

None of the earlier steps has landed yet: the ratio is still uncapped (`src/main.ts:110`), `resize()` (`:394`) still doesn't re-apply it, `draw()` (`:165`) still disposes and rebuilds every mesh on each change, and there is no context-loss listener. What changed, and new angles:

| Finding | Where | What to do |
|---|---|---|
| Camera damping now goes by elapsed time, not by frame count (#229) | `src/model/damping.ts`, `src/scene/camera.ts` | A slow tablet no longer draws ~200 frames after each orbit. It also makes **a lower ratio while moving** safe: a cheaper frame no longer changes how long the glide lasts. That step is ready to do. |
| Every input on the page asks for a frame | `src/main.ts:414–416`: 11 event types (`pointermove`, `wheel`, `input`…) on `window`, in the capture phase | The scheduler (`src/scene/frames.ts`) merges requests into at most one frame per animation tick. Even so, dragging a finger over a panel, or typing in a size field, redraws the whole 3D view every tick while the picture stays the same. Later: only ask for a frame when the event's target is the canvas, or when a tool says it changed something. Count frames on the test hook (`frames` already exists) to check it: scrolling a panel should add 0 frames. |
| iOS fires `resize` when the address bar or the keyboard shows or hides | `#view` is `position: fixed; inset: 0`, so the canvas does follow those changes | In `resize()`, skip `setSize` when width, height and ratio haven't changed, so the WebGL drawing buffer isn't reallocated for nothing. Re-apply the ratio cap there too. |
| `antialias` is fixed when the context is created | `new THREE.WebGLRenderer({ antialias: true, alpha: true })` | MSAA costs about 10–15 % of frame time on mobile GPUs (Meta's measurement at 4×) and uses extra memory bandwidth, while at ratio ≥ 2 the jagged edges are hard to see. For the tablet tier, pick `antialias: false` at start when the pointer is coarse and the capped ratio is ≥ 2. Desktop keeps MSAA. It can't be switched later without a new renderer. |
| A home is saved only after it draws (#185) | `drawThenSave` in `src/main.ts:189` | A context loss won't corrupt the save, but the view stays blank. Listen for `webglcontextrestored` on the canvas, then run `draw(currentPlan)` and `requestRender()`. Since `draw()` rebuilds every mesh from the store, the GPU gets fresh buffers whatever three.js re-uploads by itself (forum reports are mixed, especially for canvas textures). three.js already calls `preventDefault()` on `webglcontextlost`, so the browser may restore. Test it in e2e with `renderer.forceContextLoss()` / `forceContextRestore()` through the test hook. |
| CI draws with a software GPU (the #229 report) | the e2e job | Assert budgets in e2e by **draw calls and frame counts**, never by time: CI timings say nothing about tablets. |

Updated order of work: (1) cap the ratio and skip no-op resizes; (2) a lower ratio while the camera moves; (3) keep item groups during corner and opening drags; (4) merge by shade; (5) the draw-call counter and a budget in e2e; (6) restore the view after a context loss; (7) the tablet tier: no MSAA, `compileAsync`, a fixed light count, no shadow map.

Still not filed: the `drawing` label is at its cap of 3 (#145, #146, #155). Steps 1, 2 and 6 are small and touch only `src/main.ts`. File them first when a slot frees up.

Sources for this revisit:
- [Handling context restoration (three.js forum)](https://discourse.threejs.org/t/handling-context-restoration-in-2021/29371)
- [Handling context lost (Khronos WebGL wiki)](https://wikis.khronos.org/webgl/HandlingContextLost)
- [Phantom resize events in iOS (John Kavanagh)](https://johnkavanagh.co.uk/articles/understanding-phantom-window-resize-events-in-ios/)
- [Canvas jumps when the iOS address bar hides (three.js forum)](https://discourse.threejs.org/t/three-js-canvas-jumps-on-mobile-when-address-bar-hides-shows-100vh-issue/87435)
- [Mobile MSAA analysis (Meta)](https://developers.meta.com/horizon/documentation/native/android/mobile-msaa-analysis/)
- [Disabling MSAA on high-DPI mobile (Mozilla bug 912551)](https://bugzilla.mozilla.org/show_bug.cgi?id=912551)

## Revisit 2026-12-23: every edit recompiles the shaders

Measured on the built site in headless Chromium at 1280 × 800, low quality, one 18 × 9 m room, WebGL calls counted by wrapping the context. The times come from this machine and only compare with each other; the counts hold on any device.

| Items (tables, sofas, chairs) | Draw calls, still view | Draw calls, with the sun shadow redrawn | Triangles, still / with shadow | Programs linked per edit |
|---|---|---|---|---|
| 0 | 9 | 12 | 109 / 145 | 4 |
| 10 | 44 | 97 | 6 000 / 14 600 | 6 |
| 40 | 118 | 321 | 20 700 / 57 500 | 6 |

The still view skips items outside the camera's view, so a view of the whole home draws more than this.

**The cause.** `draw()` in `src/main.ts` disposes every material before the new home first renders. three.js counts the materials using each shader program and deletes a program when its count reaches 0 (`releaseProgram` in `WebGLPrograms.js`). So each store change, and each pointer move of a corner, door or window drag, deletes the programs and compiles them again.

| 40 items, frame after an edit (median of 9) | Programs linked | Time |
|---|---|---|
| Today | 6 | 342 ms |
| One set of materials never disposed | 0 | 82 ms |
| No edit, shadow redrawn (the floor for an edit) | 0 | 71–77 ms |

About three quarters of an edit's frame is recompiling. This corrects our earlier advice: rebuilding the meshes is **not** the main cost of a drag. The rebuild itself (`store.set`, clash check included) took 24 ms.

**The fix, smallest first**

1. Render the new home before disposing the old one's materials, or dispose them after the next frame. The programs then always have a user. This is the least code, but a frame with a surface type missing (the last window deleted, say) still drops that program.
2. Better: share materials from a cache that outlives `draw()`, keyed by colour, surface and shade, and don't dispose them there. Clash tints need their own material, since `tintClash` changes the colour in place; walls keep one each for their fade and highlight.

```ts
// Sketch of 1: hold the old home until the new one has rendered.
const retired: THREE.Object3D[] = []
// draw(): scene.remove(home.group); retired.push(home.group); home = buildHome(…)
// frame(): renderer.render(scene, camera); for (const old of retired.splice(0)) disposeAll(old)
```

The test: count `linkProgram` calls in e2e (wrap `WebGL2RenderingContext.prototype.linkProgram` in an init script). After the first frame, moving a room corner should link 0 programs. It's a count, so CI's software GPU doesn't matter.

**What landed since the last round, and what's left**

| Step | State |
|---|---|
| Cap the pixel ratio | Done in #117: 2 on high, 1.25 on low. `resize()` still doesn't re-apply it, so moving the window to another screen keeps the old ratio |
| Tablet tier | Done in part: `startQuality` picks low on a touch screen, and slow movement steps down to it. MSAA is still on for low, and a tablet that's slow on low has nowhere further to go |
| Lower ratio while moving | Not done |
| Fixed light count | Done (a pool of 4 spots), but low still computes all 4 |
| Shadow redraw only on change | Done. A wall fading during an orbit also redraws it: with 40 items that one frame makes 321 draw calls instead of 118 |
| Merge parts by shade | Not done. Now worth double, since the shadow pass draws every part again. Merge by surface as well: wood, fabric and plain use different programs |
| Draw-call budget, context loss | Not done |

Updated order of work: (1) **keep the shader programs alive across edits**; (2) merge parts by surface and shade; (3) keep item groups during corner and opening drags; (4) the draw-call and program-link counters in e2e; (5) a lower ratio while moving, and the ratio re-applied in `resize()`; (6) context loss.

Not filed: the `drawing` label is at its cap of 3 open issues (#145, #155, #247). Step 1 is small and touches only `src/main.ts`: file it first when a slot frees up.

Not checked: a real tablet. Compile times there will differ; the 6 recompiles per edit won't.

Sources for this revisit:
- [How to dispose of objects (three.js manual)](https://threejs.org/manual/pages/how-to-dispose-of-objects.html): a program goes once all its materials are disposed.
- [Consequences of disposing materials in use (three.js forum)](https://discourse.threejs.org/t/consequences-of-disposing-materials-in-use/18988)
- [The same recompile in drei's `Line` (pmndrs/drei #2771)](https://github.com/pmndrs/drei/issues/2771)

## Evening check 2026-12-23: both top fixes tried in the app

Tried in a scratch copy of `src/`, on the built site, headless Chromium at 1280 × 800, low quality, 40 items (10 tables, 10 sofas, 10 chairs, 10 shelves) in an 18 × 9 m room. Each edit moves a room corner by 1 cm; medians of 11. Times come from this machine's software GPU and only compare with each other.

| Version | Programs linked per edit | Draw calls, still / with shadow | GPU geometries | Edit until drawn |
|---|---|---|---|---|
| Today | 6 | 131 / 364 | 238 | 486 ms |
| Old home disposed after the new one renders | **0** | 131 / 364 | 238 | **199 ms** |
| Parts merged by surface and shade | 6 | **50 / 123** | 78 | 469 ms |
| Both | 0 | 50 / 123 | 78 | 194 ms |

"Edit until drawn" includes one extra still frame (about 75 ms), used to wait for the GPU.

**What this settles**

- **Late disposal is enough.** The smallest fix (sketch 1 in the revisit above) links 0 programs per edit, needs no material cache, changes only `src/main.ts`, and draws exactly the same picture. After 11 edits it holds the same 238 geometries as today's code, so nothing piles up.
- **It must be a list, not one slot.** Several edits can land before the next frame, and each retires a home.
- **Merging cuts draw calls by about two thirds, but didn't save measurable time here.** A software GPU is limited by pixels, not by draw calls. Whether a tablet gains is still to be measured on one, so late disposal comes first.
- **Merging leaves the picture alone:** 126 of 3 million colour values differ, by at most 18 of 255. Building took the same time (about 35 ms), and triangles rose 4 % in the still view.

**How to merge, for the builder**

- Key by `surface` and `shade`. Bake each part's matrix into its geometry, including the splayed legs' own matrix (`matrixAutoUpdate` is off, so don't call `updateMatrix()` on those).
- `mergeGeometries` needs all indexed or all non-indexed: `RoundedBoxGeometry` and the slabs are non-indexed, so call `toNonIndexed()` on the others.
- Do it in its own step after `buildItem`, called from `buildHome`. `items.test.ts` and `legs.test.ts` read `group.children` as one mesh per part, so merging inside `buildItem` would break tests that must stay as they are.
- Keep `userData.colour` on the merged mesh, since the clash tint reads it. Picking tests the item's group, so it should work unchanged (not tried).

**Order of work now:** (1) late disposal, filed as #284; (2) measure draw calls on a real tablet, then merge parts; (3) keep item groups during corner and opening drags; (4) the ratio re-applied in `resize()` and lowered while moving; (5) context loss.

Not checked: a real tablet or a real GPU.

Sources for this check:
- [How to dispose of objects (three.js manual)](https://threejs.org/manual/en/how-to-dispose-of-objects.html): a shared program is kept while another material uses it.
- [Merging geometries (three.js forum)](https://discourse.threejs.org/t/merging-three-geometry/29103), found through search summaries: merging cuts draw calls but gives up culling and moving the pieces separately. Merging within one item keeps both per item.

## Revisit 2026-12-26: the view after a context loss, and frames drawn for nothing

Run on the built site in headless Chromium (software GPU) at 1280 × 720 with the sample home, on today's `main` and on a scratch copy with the three fixes below. A lost context was simulated with `WEBGL_lose_context`; pictures were compared pixel by pixel with the one before the loss.

**#284 landed and works:** 0 programs linked over 11 edits with 40 items. An edit until drawn takes 229 ms, of which 43 ms is `store.set` and about 86 ms is the extra still frame used to wait for the GPU. Draw calls are unchanged: 131 still, 364 with the shadow.

| Checked | Today | With the fix |
|---|---|---|
| Context lost, then restored, nobody touches the page | **Blank view**, 0 frames drawn | Redraws by itself, identical picture |
| The next input after that | The home is back but **the sun's shadow is missing** (1.25 % of the screenshot differs) until an edit or a wall fade redraws it | Identical picture |
| 30 pointer moves over a panel | 30 frames | **0** |
| 30 pointer moves over the view, nothing pressed | 30 frames | 30 (not changed) |
| Page opened at ratio 1, then moved to a ratio 2 screen | Canvas stays 1280 px wide: blurry | 2560 px |
| 5 `resize` events that change nothing | Canvas reallocated 5 times | 0 |

**What this settles**

- **A restore needs two calls, not a rebuild** (corrects our advice to run `draw(currentPlan)`). three.js uploads geometry, materials and textures again by itself. Only the sun's shadow map is lost for good, because `sun.shadow.autoUpdate` is off, so ask for it again.
- **Register the listener after creating the renderer.** three.js listens on the same canvas and must reset its own state first.
- **The first edit after a restore logs WebGL "object does not belong to this context" warnings**, as the old home's buffers are deleted. The picture is right; leave them.
- **Filter only `pointermove` and `wheel`, and keep drawing while a button is down,** so a drag that crosses a panel still shows. Clicks, keys and form input keep asking for a frame.
- The whole e2e suite passes on the patched copy (88 of 88).

```ts
// Sketch, all in src/main.ts.
renderer.domElement.addEventListener('webglcontextrestored', () => {
  lights.redrawShadow()
  requestRender()
})

// resize(): the ratio again, and nothing when nothing changed.
const ratio = Math.min(devicePixelRatio, QUALITY[quality].pixelRatio)
if (sameSize && renderer.getPixelRatio() === ratio) return

// pointermove and wheel: only over the view, or with a button down.
if (event.buttons !== 0 || container.contains(event.target as Node)) requestRender()
```

**Tests for the builder:** lose and restore the context through `WEBGL_lose_context` (call `restoreContext()` in a later task than `loseContext()`), then compare a screenshot with the one before. Count `window.drafthouse.frames` while the pointer moves over a panel. Count frames and pixels, never time.

**Does it happen on real iPads?** Losing the context when Safari goes to the background was reported on iPadOS 17 betas; a forum post quotes the Safari 17.1 notes as fixing needless losses, but one reporter still saw it in the 17.1 beta. Some reports say WebGL stayed broken until the browser restarted, which no listener can fix. Newer iOS 18 bugs describe other causes. These come from search summaries, not from reading the full threads.

**Order of work now:** (1) the three fixes above as one issue, "Bring the 3D view back after the tablet drops it", next when a slot frees up; (2) measure draw calls on a real tablet, then merge parts; (3) keep item groups during corner and opening drags; (4) a lower ratio while moving.

Not filed: the `drawing` label is at its cap of 3 open issues (#155, #295, #302).

Not checked: a real tablet, a real GPU, or whether iPad Safari fires `webglcontextrestored` after a real loss.

Sources for this revisit:
- [WebKit bug 261331: context lost when backgrounding on iPadOS 17](https://bugs.webkit.org/show_bug.cgi?id=261331)
- [The same report on the Apple forums](https://developer.apple.com/forums/thread/737042)
- [WebKit bug 289601: context lost on buffer upload, iOS 18](https://bugs.webkit.org/show_bug.cgi?id=289601)
- [Handling context restoration (three.js forum)](https://discourse.threejs.org/t/handling-context-restoration-in-2021/29371)
- The restore and shadow code in our installed three.js: `WebGLRenderer.js` (`onContextRestore`) and `WebGLShadowMap.js`.

## Revisit 2026-12-27: keep the meshes of items that didn't change

Step 3 of the last order of work, tried on today's `main` in the built site: headless Chromium (software GPU), 1280 × 800, low quality, one 18 × 9 m room, medians of 15 edits, two runs of each version. Times come from this machine and only compare with each other; the upload counts hold on any device.

| 40 items, one edit | Today | Unchanged items kept |
|---|---|---|
| Move a room corner: script time (`store.set`) | 61–66 ms | **3–4 ms** |
| Move one item: script time | 55–60 ms | **3–4 ms** |
| Of which building items | 49–58 ms | 0 (corner), 1 ms (item) |
| `bufferData` calls: corner / item | 760 / 760 | **30 / 45** |
| Edit until drawn, with one extra still frame | 310–323 ms | 225–234 ms |
| Buffers alive after 30 edits | 762 | 762 (nothing piles up) |

With 10 items, script time goes from 13–15 to 1–2 ms, and uploads from 203 to 30 (corner) or 45 (item).

**What this settles**

- **Building items is about nine tenths of an edit's script time.** Walls, floors, clashes and shadows together take a few ms. An earlier revisit said rebuilding wasn't the main cost of a drag; that was true while shaders recompiled, and #284 fixed those.
- **It covers more than drags.** The key is the `Item` object itself. Edits in the model copy only the items they change, so every other item is found again, on corner, door and window drags, item moves, finishes and undo. Switching version, or importing a home, still builds everything.
- **No new disposal rule is needed.** `group.add` takes a kept item out of the old home's group, so `disposeHome` never reaches it.
- **Put a kept item back in its place.** Dragging moves the group itself, so set its position and rotation from the item again. Clash and selection tints, and hidden rooms, are already set again by every `draw()`.
- **The picture is the same.** Nine steps with real mouse drags (corner over the bed, drop, undo, item drag, undo key mid-drag, drop, undo, redo) gave the same state and picture. The few colour values that differ (at most 9, by 1 of 255) also differ between two runs of today's app.
- The whole e2e suite passes on the patched copy (91 of 91). The unit tests pass too, except two time limits in `server/app.test.ts` and `server/reader/extract.test.ts`, which also fail on unchanged `main` on this machine.

```ts
// main.ts, draw(): remember which group drew which item.
const kept = new Map(drawnItems.map((item, i) => [item, home.items[i]]))
home = buildHome(plan, version.items, version.finishes, kept)
drawnItems = version.items

// home.ts, buildHome(): placeItem is the position and rotation part of buildItem.
const itemGroups = items.map((item) => {
  const group = kept?.get(item)
  if (!group) return buildItem(item)
  placeItem(group, item)
  return group
})
```

**Tests for the builder:** in `home.test.ts`, building again with one item changed returns the same group for the others and a new one for it, and a kept group that was moved is back in place. In `shader-programs.spec.ts`, add a `bufferData` counter: moving a corner should upload the same number of buffers with 3 items as with 20. Count, never time.

**What it means for other work:** merging each item's parts, and crowned cushions (#155), make building an item dearer. With this in place that cost falls only on the item that changed, so do it before parts are merged. #295 then mostly helps opening a home and switching version (reasoned, not measured).

**Order of work now:** (1) keep unchanged items, "Redraw only the items that changed"; (2) the context-loss and wasted-frame fixes from the last revisit; (3) measure draw calls on a real tablet, then merge parts; (4) a lower ratio while moving.

Not filed: the `drawing` label is at its cap of 3 open issues (#155, #295, #311).

Not checked: a real tablet or a real GPU.

Sources for this revisit:
- [Object3D (three.js docs)](https://threejs.org/docs/pages/Object3D.html): an object has one parent, so adding it elsewhere removes it from the old one. Read as a search summary.
- [Remove "stealing" behavior from Object3D.add (three.js #13922)](https://github.com/mrdoob/three.js/issues/13922): found through search, not read in full.

## Revisit 2027-01-02: what a moving view costs, and frames nobody can see

Run on the built site, unmodified, in headless Chromium (software GPU) at 1180 × 820 and device ratio 2, like an iPad. A scratch spec changed the ratio, lights and antialiasing from outside, through the renderer that three.js announces to its dev tools. Times come from this machine, shared with other lanes, and only compare with each other. A software GPU exaggerates per-pixel work.

**After an orbit, the view keeps drawing for 3 s, and more than half of it is invisible.** Sample home, low quality, one orbit, two runs of each:

| After letting go | Today | Snap to the end when 0.25 px is left |
|---|---|---|
| Frames drawn | 64, 64 | **39, 38** |
| Still drawing for | 2.9–3.0 s | **1.8 s** |
| Frames that move the picture less than 0.5 px | 46–47 | 20–21 |
| Within 0.5 px of the resting view after | 1.4 s | 1.4 s |
| Resting view | – | within 0.002 px of today's |

The glide lasts as long at any frame rate (#229), so a tablet drawing 60 frames a second would draw about 180 frames after each orbit, and about 110 with the snap (worked out, not measured). A wheel zoom has no glide.

**Why:** OrbitControls reports movement until a step is under 0.001 cm (`_EPS` is a squared distance). Nothing on screen needs that.

- **Judge by what is left, not by the last step.** At 60 frames a second a 0.1 px step still has about 2 px to go. What is left is `step × (1 − f) / f`, where `f` is this frame's damping factor.
- **End it with `dampingFactor = 1` for one frame.** OrbitControls then makes the whole remaining move and clears its own state. No private fields needed.
- Measure the step in pixels, as the largest move among a few points of the home, so it holds when zoomed in.

```ts
// Sketch. camera.ts, update(): the last step lands exactly where the glide was going.
controls.dampingFactor = nearlyThere ? 1 : dampingFactor(elapsed)

// After controls.update(): shift = the largest screen move, in px, of a few points of the home.
const left = (shift * (1 - controls.dampingFactor)) / controls.dampingFactor
nearlyThere = !pressed && left > 0 && left < 0.25
```

**Tests for the builder:** `left` is a pure rule, so put it in `src/model/damping.ts` and unit-test it at 16 ms and 100 ms a frame. In e2e, orbit, wait until the view settles, and check that the last frames' camera moves are not below the limit. Count frames against positions, never time.

**What one moving frame costs** (40 items, one 18 × 9 m room, 125 draw calls, medians of 15, two runs):

| Setting | Low (ratio 1.25) | High (ratio 2) |
|---|---|---|
| Today | 105, 144 ms | 302, 313 ms |
| 2 window spot lights instead of 4 | 92, 141 ms | 235, 255 ms |
| No spot lights | 73, 89 ms | 195, 202 ms |
| Ratio 1 | 75, 106 ms | 98, 99 ms |
| Ratio 1 and no spot lights | 50, 63 ms | 62, 64 ms |
| No antialiasing | 88, 83 ms | not tried |

- **The 4 window spot lights take about a third of every frame, even with none lit.** This room has no windows, so all 4 were at intensity 0; three.js still computes each one for every pixel. Removing them relinks 6 programs once.
- **So the window floor patch in [warm-interior-lighting.md](warm-interior-lighting.md) is also the best speed-up we know of for a moving view**, since it replaces all 4 spot lights. Don't file a smaller light pool on its own.
- **Ratio 1 while moving helps high far more than low:** about two thirds off, against about a quarter. In an orbit of the sample home on low, frames went from 46 to 32 ms.
- **A lower ratio while moving has a trap:** a wheel zoom is one frame with no glide, so the first prototype stayed blurry after it. Whenever the ratio is lowered, ask for one more frame at the full ratio. After that fix every run ended at the full ratio. Resizing the canvas was fine here; an old iOS 14 leak on canvas resize is reported fixed.
- **High steps down to low for good after 20 slow frames.** A lower ratio while moving would let some of those devices stay on high, with a sharp still picture (reasoned; here even ratio 1 was too slow for that).
- Redrawing the sun's shadow added too little to tell from noise here, and an orbit does it only 2 or 3 times, when walls fade.

**Order of work now:** (1) keep unchanged items, "Redraw only the items that changed"; (2) the context-loss and wasted-frame fixes of 2026-12-26, with the glide snap added to the same issue, since all of them stop frames that change nothing; (3) the window floor patch, from the lighting notes; (4) a lower ratio while moving; (5) measure draw calls on a real tablet, then merge parts.

Not filed: the `drawing` label is at its cap of 3 open issues (#155, #295, #311).

Not checked: a real tablet or a real GPU, lit windows, pinch zoom and pan, or how the change of sharpness looks when a moving view comes to rest.

Sources for this revisit:
- Our installed three.js: `OrbitControls.js` (`_EPS`, `update`) and `WebGLRenderer.js` (`projectObject` skips hidden lights, but not lights at intensity 0).
- [Dynamically disable/enable lights at runtime (three.js forum)](https://discourse.threejs.org/t/dynamically-disable-enable-lights-at-runtime/6545): a light at intensity 0 still costs. Read as a search summary, like the rest below.
- [Changing pixelRatio based on fps (three.js forum)](https://discourse.threejs.org/t/changing-pixelratio-based-on-fps-good-or-bad-idea/34563): adapting to frame rate can go back and forth, so tie the ratio to movement instead.
- [AdaptiveDpr (drei docs)](https://drei.docs.pmnd.rs/performances/adaptive-dpr): the same idea in a React library.
- [Resizing a WebGL canvas in iOS Safari leaks memory (Apple forums)](https://developer.apple.com/forums/thread/668999): reported fixed in iOS 14.3.
