# Soft shadows and ambient occlusion on a budget

Researched 2026-12-19. Builds on [rounded-and-bevelled-boxes.md](rounded-and-bevelled-boxes.md), [legs-and-frames.md](legs-and-frames.md) and [code-made-textures.md](code-made-textures.md).

## Revisit 2026-12-21

The renderer is still unchanged: no shadow map, `setPixelRatio(window.devicePixelRatio)` uncapped, the same hemisphere (2) and sun (1.2) in `src/main.ts`. New findings this round:

### Keep the shadow map per light, not per renderer

| Control | What it does | Use it for |
|---|---|---|
| `renderer.shadowMap.autoUpdate = false` + `renderer.shadowMap.needsUpdate = true` | stops or forces a redraw of **every** light's shadow map | fine while the sun is the only shadow caster |
| `sun.shadow.autoUpdate = false` + `sun.shadow.needsUpdate = true` | the same, **per light** | **preferred**: the planned pool of 4 warm point lights ([warm-interior-lighting.md](warm-interior-lighting.md)) won't cast, and a later lamp shadow can redraw on its own schedule |
| `renderer.shadowMap.enabled = false` after the first frame (an old trick to freeze the map) | reported to stop working after r164 | **never**: use the flags above |

A forced redraw costs one depth pass of every caster; one forum report saw 60 → 20 fps when `needsUpdate` was set every frame. So never set it per frame.

### Drags: blobs follow, the sun shadow waits

Since #107/#169, items, doors, windows, corners and walls are dragged in 3D, and a drag rebuilds items on each move ([performance-on-tablets.md](performance-on-tablets.md)).

| During a drag | At drag end |
|---|---|
| blob shadow and leg spots move with the item (they're part of its group; no extra cost) | — |
| the sun shadow map is **not** redrawn: the old shadow stays where the item was | one `sun.shadow.needsUpdate = true`, then the frame scheduler's next frame redraws it |

A shadow lagging for the length of a drag reads fine because the blob carries the contact. On desktop, a throttled redraw (at most every 150–200 ms during a drag) is an option; tablets keep the drag-end redraw only.

### Shadow strength without touching the light

`light.shadow.intensity` (since r166, default 1, ignored by `BasicShadowMap`) sets how dark the cast shadow is, independently of the light's own intensity. For the soft indoor look:

- sun shadow `intensity` ≈ 0.4–0.6, so the shadow reads as a faint indoor shade while the strong hemisphere fill stays as is;
- after the planned Neutral tone mapping and kelvin lights, re-tune this one number instead of the light balance.

### Fit with the toolkit's legs

[legs-and-frames.md](legs-and-frames.md) plans inset, tapered and splayed legs whose feet stay inside the footprint. Leg spots should sit under each leg's **foot**, not its top: take the foot's centre from the part (the bottom of a tapered or splayed leg), and size the spot from the foot's diameter × 2–3. Feet staying inside the footprint also means the blob's footprint + margin always covers every spot.

### Order (unchanged)

1. Blob shadows and leg spots (raycast-proof floor decals).
2. A floor-side band along room edges.
3. A soft sun shadow map, per-light `autoUpdate = false`, redrawn on change and at drag end, `shadow.intensity` ≈ 0.5, faded walls not casting.
4. Baked vertex AO on cushions once #155 lands.

Still not filed: the drawing issue cap of 3 is full (#145, #146, #155).

### Sources (this round)

- [LightShadow, three.js docs](https://threejs.org/docs/pages/LightShadow.html): `intensity`, `autoUpdate`, `needsUpdate`
- [Shadow intensity per light from r166, three.js forum](https://discourse.threejs.org/t/how-make-three-js-shadow-more-darkness-i-dont-want-set-directlight-intensity-too-big/66519)
- [How to render shadow map one time, three.js forum](https://discourse.threejs.org/t/how-to-render-shadow-map-one-time/7176): `autoUpdate = false` and `needsUpdate`, and the per-frame cost
- [Shadow map can't be cached after r164, three.js forum](https://discourse.threejs.org/t/when-three-js-version-bigger-than-164-the-shadowmap-cant-be-cache-this-leads-to-a-decrease-in-rendering-performance/67687): the `enabled = false` trick stopped working; the reply points to the per-light `autoUpdate`
- [How to update things, three.js manual](https://threejs.org/manual/en/how-to-update-things)

## Revisit 2026-12-20

The renderer is unchanged: still no shadow map, no pixel-ratio cap, the same two lights. What changed around it, and what that means:

| Change since the first round | Effect on the plan |
|---|---|
| Drawing toolkit (`src/model/toolkit.ts`): `legs()` returns the four leg parts, all with `LEG_SHADE` | leg spots can come from the item's parts. Take every part that touches the floor (`center.y - height / 2 === 0`) and is smaller than ~15 cm across. No new template data is needed. Same for a plinth or sofa base: a floor-touching part wider than that gets the item's blob only |
| Door swing arcs (`arcObject` in `src/scene/home.ts`) are already floor decals: lifted by `ARC_LIFT`, `depthWrite: false`, `transparent`, `raycast = () => {}` | **reuse this pattern for blob shadows**, the raycast stub included. Otherwise a shadow quad steals clicks and drags meant for the floor or the item (#169 made walls and doors draggable in 3D, so picking matters more) |
| Walls paint one colour per face through `vertexColors`, on a plain `BoxGeometry`: **4 vertices per face** | the first round's "darker wall foot via vertex colours" **doesn't work as is**. A 4-vertex face can only fade over the whole wall height. Options below |
| Walls are `transparent: true` (they fade to show inside) | in three.js a transparent mesh still casts a full shadow. With a shadow map, a faded wall must also stop casting (`castShadow = false` while faded), or the room stays dark behind a wall you can't see |
| three.js is `^0.187.0` | `PCFShadowMap` is already the soft one (since r182; `PCFSoftShadowMap` is deprecated). Use `PCFShadowMap` and tune `shadow.radius`. One forum report saw more pixelated shadows in r182 than r181, so test 1024² on a tablet before settling |
| Dark theme by default; the canvas is transparent over the page | blob shadows only darken floors (they sit on them), so the page colour doesn't matter. An item standing outside any room gets no blob: there's no floor to darken, and a grey patch on the page background looks wrong |

### Wall foot and corner darkening, revised

| Option | How | Cost | Verdict |
|---|---|---|---|
| Floor-side band | a decal strip along each room's floor edge, 10–20 cm wide, alpha fading away from the wall; drawn like the blob (same texture family, 9-slice along its length) | 1 draw call per room (one merged strip geometry), a few dozen triangles | **recommended**: it's on the floor, where contact reads; no change to walls; its width is fixed in cm |
| Wall split at the band height | build each wall face with a vertex row at 15 cm (and near each end for corners), so `vertexColors` can fade from dark at the foot | +8–16 vertices per wall piece | works, but `BoxGeometry` segments are uniform, so it needs its own wall geometry. Worth it only once walls get their own geometry anyway |
| Skirting board part | a real 7–10 cm skirting on each wall face, slightly darker | 1 thin box per wall piece | a real detail, not a shadow; a room-finish issue, not this one |

### Order, unchanged in substance

1. Blob shadows under floor-standing items, plus leg spots taken from floor-touching parts. Floor decals, raycast-proof.
2. A floor-side band along room edges (replaces "wall foot via vertex colours").
3. A soft sun shadow map redrawn only on change (`autoUpdate = false`, `needsUpdate` on plan or item changes, drags included), with faded walls not casting.
4. Baked vertex AO on cushions once #155 (crowned cushions) lands.

Still not filed: the drawing issue cap of 3 is full (#145, #146, #155).

## How the app draws today (first round, 2026-12-19)

- `src/main.ts`: one `WebGLRenderer` with `antialias: true, alpha: true` (the page behind the canvas is the background), `setPixelRatio(devicePixelRatio)` with no cap.
- Lights: one `HemisphereLight` (intensity 2) and one `DirectionalLight` "sun" (1.2) at (-300, 800, 500). **No shadows**: `shadowMap` is off and no mesh casts or receives.
- The view draws **only when something changes** (`createFrameScheduler`), not 60 times a second. This matters: any shadow or AO cost is paid per change, not per frame, and a shadow map can be kept between frames.
- Furniture stands on the floor with nothing tying it down, so items look like they float. This is the biggest visual gap, and the cheapest to fix.

## What reads at room scale

| Cue | What it fixes | Must be sharp? |
|---|---|---|
| Contact darkening under feet, sofa bases and beds | "floating" furniture | no: a soft blob is enough |
| Darkening where walls meet the floor and each other | rooms look flat, corners vanish | no |
| A cast shadow from the sun/ceiling light | depth between items | no: soft and faint reads as indoor light |
| Fine crevice AO (between cushions, under a tabletop) | detail | nice to have; invisible from across a room |

## Techniques

| Technique | What it does | Cost | Fit |
|---|---|---|---|
| **Blob shadow per item** | a flat quad just above the floor under each item, textured with a soft grey radial/rounded-rect gradient drawn once on a canvas; size = item footprint + a margin in cm | 1 shared 128² texture; 2 triangles and 1 draw call per item (or one `InstancedMesh` for all); `depthWrite: false`, multiply-like blending | **Best first step.** Fixed size in cm, so never stretches. Model gives the footprint (already known for clashes). Works with the transparent canvas and MSAA. Wall-mounted items get none |
| **Per-leg contact spot** | a small soft disc (leg diameter × 2–3) under each leg/foot | 2 triangles per leg, instanced | adds to the blob for tables and chairs, where the blob alone reads too uniform. Needs the leg positions from the template (see legs-and-frames) |
| **Shadow map, kept between frames** | the sun casts real shadows; `renderer.shadowMap.autoUpdate = false`, set `needsUpdate = true` only when the plan, items or the light changes, not on camera moves | one extra depth render of the casters per change; 1024² map ≈ 4 MB, 2048² ≈ 16 MB | fits the on-demand renderer well: orbiting costs nothing extra. Fit the light's orthographic camera to the home's bounding box (in cm) so texels stay ~1–2 cm. Soft look: `PCFShadowMap` (now soft by default; `PCFSoftShadowMap` is reported deprecated in recent releases) or `VSMShadowMap` with `radius` 4–8. VSM makes every receiver also cast and bleeds light on thin parts, so prefer PCF. Only furniture and walls cast; floors only receive |
| **Contact shadows (depth render + blur)** | renders the items from below into a small target, blurs it twice, shows it as a floor plane (three.js `webgl_shadow_contact` example) | 1 extra render + 2 blur passes per change; 256–512² targets | nicer than blobs for odd shapes, but per-room planes, and reported shimmering at a distance. Not needed while furniture is boxy |
| **Baked vertex AO on parts** | darken vertices near a part's bottom or inner corners by a fixed distance in cm, stored in the `color` attribute when the geometry is built | free at draw time; a loop over vertices, cached with the geometry | good for rounded cushions and seat bases (darker toward the seam). Pure function, unit-testable. Walls already use `vertexColors`, so they can take a darker band in the last 10–20 cm above the floor and near corners the same way |
| **Screen-space AO (SSAO/GTAO/N8AO)** | per-pixel AO from the depth buffer, as a post-process | a full-screen pass, plus normal/depth pass; GTAO is better but heavier than SSAO; N8AO's "performance" preset (8 samples, half resolution) targets mobile | **Skip for now.** Needs an `EffectComposer` chain: loses the transparent canvas (`alpha: true`) and built-in MSAA (needs SMAA instead), and adds a dependency for N8AO. Costs every frame while orbiting. Worth revisiting only if the scene moves to a post-processing chain anyway |
| **Light maps / progressive baking** | bake GI and AO into textures | seconds per bake, a texture per surface | wrong fit: the home changes all the time and every item is resizable |

## Recommended order

1. **Blob shadows under floor-standing items** (and spots under legs). Biggest gain, no renderer change, testable in the model (footprint + margin rect per item).
2. **Wall foot and corner darkening** via the walls' existing vertex colours. Cheap, makes rooms read.
3. **Soft sun shadow map, updated only on change**, capped at 1024² on tablets. Turn off for the top view, where it adds nothing.
4. Baked vertex AO on cushion and seat geometry, once #155 lands.

### Sketch

Model (pure, tested):

- `contactShadow(item, template)` → a rect in plan cm: the item's footprint grown by a margin (≈ 8 % of the smaller side, clamped 3–15 cm), with a corner radius, plus an opacity from the item's height-off-floor (0 for wall-mounted and hanging items). Unit tests: margin in cm does not scale with width; wall items return none.
- `legSpots(item, template)` → points and radii in cm from the leg layout.

Scene:

- One shared canvas texture: a grey rounded-rect with a gaussian-like falloff drawn with a few concentric strokes of rising alpha. Because the margin is fixed in cm, use a 9-slice layout (corners keep their size, edges stretch along one axis only) or build the quad as 9 cells with fixed-size corner UVs, so a 300 cm sofa and a 40 cm stool get the same softness.
- `MeshBasicMaterial({ map, transparent: true, depthWrite: false, opacity })`, `polygonOffset` or y = 0.2 cm above the floor; `renderOrder` before items. Hidden when the item's room is faded.
- Shadow map: `renderer.shadowMap.enabled = true; autoUpdate = false`; on every plan/item change set `needsUpdate = true` before the next requested frame. `sun.shadow.camera` left/right/top/bottom from the home's bounds + 50 cm; `bias` ≈ -0.0005, `normalBias` ≈ 1 (cm). Shadow intensity kept soft by the strong hemisphere fill already present.
- Cap `setPixelRatio(Math.min(devicePixelRatio, 2))` at the same time: shadows and AO cost per pixel.

## Costs at a glance (100 items, typical room)

| Option | Extra draw calls | Extra triangles | Per change | Per orbit frame |
|---|---|---|---|---|
| Blob + leg spots (instanced) | 1–2 | ~1 k | update instance matrices | none |
| Vertex AO | 0 | 0 | at geometry build | none |
| Shadow map 1024², kept | +casters once per change | 0 | 1 depth pass | sampling in each lit material |
| SSAO/GTAO | composer passes | 0 | — | 2–4 full-screen passes |

## Sources

- three.js manual, shadows: <https://threejs.org/manual/en/shadows.html> (incl. fake "blob" shadows)
- three.js `webgl_shadow_contact` example and Discourse thread on it: <https://discourse.threejs.org/t/example-contact-shadows-is-blinking-artifacts/21318>
- PCF now soft, `PCFSoftShadowMap` deprecated (forum report, r182): <https://discourse.threejs.org/t/shadow-pixelation-issue-in-three-js-0-182-0/88746>
- Optimising shadow rendering: <https://discourse.threejs.org/t/how-to-optimize-shadow-rendering-in-three-js-for-better-performance/64681>
- GTAOPass docs: <https://threejs.org/docs/pages/GTAOPass.html>
- N8AO (quality presets, half-resolution mode, MSAA note): <https://github.com/N8python/n8ao>
- HBAO vs N8AO thread: <https://discourse.threejs.org/t/new-ambient-occlusion-example-hbao-vs-n8ao/58847>
- Fake shadows and z-fighting (lift, `depthWrite: false`, `renderOrder`): <https://discourse.threejs.org/t/how-to-prevent-z-fighting-with-fake-shadows/27246>
- model-viewer's shadow plane, for the small vertical gap: <https://cdn.jsdelivr.net/npm/@google/model-viewer@4.2.0/src/three-components/Shadow.ts>
- Point-light shadow bias after r182: <https://discourse.threejs.org/t/upgrading-to-r182-incorrect-point-light-shadows/88891>
- three.js migration guide: <https://github.com/mrdoob/three.js/wiki/Migration-Guide>

## Suggested issues (not filed: the drawing issue cap of 3 is full)

1. **Soft contact shadows under floor-standing items**: a fixed-margin blob per item and spots under legs, from a pure model rect; never stretched.
2. **Darker wall foot and corners**: extend the walls' vertex colours with a soft band near the floor and at corners.
3. **Soft sun shadows, redrawn only on change**: shadow map with `autoUpdate = false`, light camera fitted to the home, capped at 1024² on tablets.
