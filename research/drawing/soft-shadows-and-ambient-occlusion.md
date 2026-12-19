# Soft shadows and ambient occlusion on a budget

Researched 2026-12-19. Builds on [rounded-and-bevelled-boxes.md](rounded-and-bevelled-boxes.md), [legs-and-frames.md](legs-and-frames.md) and [code-made-textures.md](code-made-textures.md).

## How the app draws today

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

## Suggested issues (not filed: the drawing issue cap of 3 is full)

1. **Soft contact shadows under floor-standing items**: a fixed-margin blob per item and spots under legs, from a pure model rect; never stretched.
2. **Darker wall foot and corners**: extend the walls' vertex colours with a soft band near the floor and at corners.
3. **Soft sun shadows, redrawn only on change**: shadow map with `autoUpdate = false`, light camera fitted to the home, capped at 1024² on tablets.
