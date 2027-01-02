# Warm interior lighting

Researched 2026-12-19. Builds on [soft-shadows-and-ambient-occlusion.md](soft-shadows-and-ambient-occlusion.md) and [code-made-textures.md](code-made-textures.md).

## How the app draws today

- `src/main.ts`: `WebGLRenderer` with defaults for three r187: sRGB output, **no tone mapping**. Two lights, both pure white: `HemisphereLight(0xffffff, 0x888888, 2)` and a `DirectionalLight` "sun" (1.2) from above and behind-left.
- Every surface uses `MeshStandardMaterial` with default roughness 1 and metalness 0, and **no environment map**, so nothing has a reflection and every material looks equally matte.
- `src/model/templates.ts` already has a `lamp` (floor lamp, and a ceiling pendant when mounted on the ceiling). It is drawn like any other item: the shade does not glow and gives no light.
- Result: an even, cool-grey, daylight-studio look. Colours read correctly, but rooms don't feel like a home.

## What makes light read as "warm interior"

| Cue | How | Cost |
|---|---|---|
| Warm key light | sun/ceiling light tinted ~3000–3500 K (a pale amber, e.g. `#ffe2c0`–`#fff0dc`), sky fill slightly cool | free |
| Warm bounce from below | hemisphere ground colour a warm mid-tone (floor bounce) instead of grey `#888` | free |
| Highlights that roll off instead of clipping | a tone mapper (Neutral or AgX), exposure ~1 | a few ALU per pixel, no extra pass |
| Soft reflections on wood, tiles and metal | an environment map from `RoomEnvironment` through `PMREMGenerator`, `scene.environment`, low `envMapIntensity` | one PMREM bake at start (~tens of ms), one cube-UV texture (~1–2 MB); no extra draw calls |
| Lamps that glow | the shade's material gets an `emissive` warm colour | free |
| Lamps that light the room | a `PointLight` per lamp, warm, with `distance` and `decay` in cm | each real-time light adds per-pixel cost to every lit material; budget ~4 on tablets, ~8 on desktop. Shadows from point lights cost 6 renders each: never |

## Techniques

| Technique | What it does | Cost | Fit |
|---|---|---|---|
| **Tone mapping: `NeutralToneMapping`** | Khronos PBR Neutral: keeps hue and saturation close to the material colour, only compresses highlights | free (in the material shader) | **recommended.** The app's job is showing the real colour of a product the user picked; Neutral was designed for this colour accuracy (e-commerce). ACES Filmic shifts hues and darkens; AgX desaturates by design. Changing it recompiles materials once |
| **Colour temperature helper** | a pure `kelvinToRgb(k)` (a well-known curve fit, ~10 lines) so lights are set in K, not hex | free | a model function, unit-testable (2700 K is warmer than 6500 K; 6500 K ≈ white). Light presets read like a lighting shop: 2700 K warm, 4000 K neutral |
| **`RoomEnvironment` + PMREM** | a procedural room (boxes and area lights, part of three.js' addons, no image asset) baked into an environment map | one bake at start; ~1–2 MB GPU; no per-frame cost beyond sampling | gives roughness meaning: glossy tiles and metal legs pick up highlights. Keep `scene.environmentIntensity` ~0.3–0.6 so it doesn't flatten the key light. Not a third-party asset: it's geometry built by code in three.js itself |
| **Emissive lamp shades** | the lamp's shade part gets `emissive` + `emissiveIntensity` when the lamp is on | free | needs only a part role ("shade") in the template; the model says which part glows |
| **Point light per lamp, capped** | warm `PointLight` at the shade, `decay: 2`, `distance` ~400–600 cm (1 unit = 1 cm, so intensities must be tuned for cm) | +1 light per lamp on every lit pixel | cap at the N lamps nearest the camera or the selected room (N = 4 on tablets); the rest only glow. Changing the light count recompiles shaders, so keep a fixed pool of N lights and move/dim them instead of adding and removing |
| **`RectAreaLight` for windows** | soft panel light from each window | no shadows; needs `RectAreaLightUniformsLib.init()`; heavier than a point light, and LTC lookup textures (~80 KB) | nice daylight from windows, but costs per window. Later, after shadows; at most 1–2 |
| **Day / evening switch** | a view setting: "day" (cool sky, sun through windows, lamps off) vs "evening" (dim sky, lamps on, warm) | swaps light colours and intensities | cheap and demonstrates the lamps; a view setting, never saved in the home |
| Baked lighting / lightmaps | precomputed GI | seconds per change | wrong fit: everything moves and resizes |

## Recommended order

1. **Warm, tone-mapped base lighting**: `NeutralToneMapping`, warm key light (~3500 K), warm ground bounce, `kelvinToRgb` in the model. One renderer change; every piece benefits.
2. **Environment map from `RoomEnvironment`**, low intensity, together with the roughness/metalness per finish from [code-made-textures.md](code-made-textures.md) (wood 0.7, metal 0.4 / metalness 0.8, glazed tile 0.3).
3. **Lamps that glow and light**: emissive shade, and a fixed pool of up to 4 warm point lights given to the nearest lamps.
4. Day/evening view setting; window area lights later.

### Sketch

Model (pure, tested):

- `kelvinToRgb(kelvin)` → `{ r, g, b }` in 0–1 (Tanner Helland-style piecewise fit, written in our own words). Tests: monotonic warmth, 6500 K within a few % of white, clamps outside 1000–12000 K.
- `lightingPreset(mode: 'day' | 'evening')` → key, fill and ground colours in K and intensities. Tests pin the numbers.
- Lamp template: the shade part is marked `glows: true`; `lampLight(item)` → position (shade centre, in cm) and colour (2700 K).
- `nearestLamps(items, focus, n)` → the n lamps to light.

Scene:

- `renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1`. Re-tune the hemisphere and sun intensities once (expect hemisphere ~1–1.5, sun ~1.5–2).
- `const pmrem = new THREE.PMREMGenerator(renderer); scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.4; pmrem.dispose()`. Done once at start; the view draws on demand, so no per-frame cost while idle.
- A pool of 4 `PointLight`s created at start with intensity 0; on each change, `nearestLamps` assigns positions and turns them on. The light count never changes, so shaders never recompile while dragging.
- Selection tints (`src/scene/selection.ts`) and the clash colours stay `MeshBasicMaterial` or are set after tone mapping, so the UI colours (from design tokens) aren't shifted by the tone mapper. Check `toneMapped: false` on overlay materials.

## Sizes and numbers

| Light | Colour temperature | Notes |
|---|---|---|
| Warm white bulb (living, bedroom) | 2700–3000 K | the default for lamps |
| Neutral white (kitchen, bathroom, office) | 3500–4000 K | |
| Daylight through a window | 5500–6500 K | sky fill, day mode |
| Point light reach in a room | 300–600 cm | `distance`, with `decay: 2` |
| Real-time lights | ≤ 4 on tablets, ≤ 8 desktop | fixed pool, never added/removed while editing |

## Sources

- three.js physical lights example (incandescent bulb, real units): <https://threejs.org/examples/webgl_lights_physical>
- Lighting changes in three.js r155 (physically correct lights by default): <https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733>
- Tone mapping overview thread (ACES vs AgX vs Neutral): <https://discourse.threejs.org/t/tone-mapping-overview/75204>
- Neutral tone mapping PR in three.js: <https://github.com/mrdoob/three.js/pull/27413>
- model-viewer, lighting and environment (Neutral for colour accuracy, exposure vs ACES): <https://modelviewer.dev/examples/lightingandenv/>
- Physically based rendering in three.js (discover three.js): <https://github.com/looeee/discoverthreejs-site/blob/main/markdown/en/book/first-steps/physically-based-rendering.md>
- RectAreaLight cost: <https://discourse.threejs.org/t/rectarealight-cost-for-deffered-rendering/47352>

## Revisit 2026-12-20

The lighting in `src/main.ts` is the same as on 2026-12-19: no tone mapping, two pure white lights, no environment, and an uncapped pixel ratio. three is `^0.187.0`. Since then, the code changed in ways that affect the plan above:

| Finding | Where | What it means for the lighting work |
|---|---|---|
| Selection and highlight tints **set `emissive`, then reset it to black** | `src/scene/selection.ts:66–74`, `src/scene/home.ts:182`, `src/ui/opening-controls.ts:103` | If a lamp shade glows through `emissive`, selecting the lamp and then deselecting it turns the glow off. Keep each material's resting emissive (for example on `userData.baseEmissive`) and restore that value instead of `0x000000`. Or draw the glow as a separate shade mesh with `MeshBasicMaterial`. Add a test: select and deselect a glowing lamp, and it still glows. |
| Overlays use `MeshBasicMaterial` and `LineBasicMaterial`, which have `toneMapped: true` by default | selection box and handles, measures, snap guides, corner handles, door arcs | Once tone mapping is on, Neutral compresses bright values above about 0.8, so token colours such as the selection blue and the tape colour would shift a little. Set `toneMapped: false` on every overlay material in the same PR. The `GridHelper` can stay tone mapped. |
| The toolkit exists, and `Part` has `shape`, `center`, `size`, `shade` and `radius`, but no role | `src/model/toolkit.ts` | Add an optional `glow?: true` (or `role: 'shade'`) to `Part`. Then the model decides which part glows, and the scene only reads the flag. In `lampParts` the shade is the first part for both the floor and the ceiling version. Mark it there and unit-test it. |
| Floor textures are canvas textures with `colorSpace = SRGBColorSpace` | `src/scene/floor-textures.ts:73` | This is already correct for tone mapping. New code-made furniture textures must do the same. |
| The renderer uses `alpha: true` (the page shows behind the view) | `src/main.ts` | Tone mapping only changes drawn pixels, so the themed background is unaffected. `RoomEnvironment` only affects lighting and reflections. Never set it as `scene.background`. |

### API checks (three.js source, dev branch)

- `new RoomEnvironment()` takes no arguments (it no longer takes a renderer) and has `dispose()`. Call it after the PMREM bake.
- `scene.environmentIntensity` (default 1) overrides each material's `envMapIntensity`, so one value per scene is enough. `scene.environmentRotation` can turn the reflections to match the sun.
- Tone mapping options: `NeutralToneMapping` (7) and `AgXToneMapping` (6) are both available. The choice of Neutral stands.
- `PointLight` intensity is in **candela**, with `decay` 2 (inverse square) by default. Physical units assume 1 unit = 1 m. Here 1 unit = 1 cm, so at the same real distance the falloff is 10⁴ times stronger. A warm 800 lm bulb is about 64 cd, so set it as about **64 × 10⁴ cd** in this scene. Better still: `lampIntensity(lumens)` in the model returns `lumens / (4π) × 10⁴`, with tests. `distance` stays in cm (300–600).

### Order unchanged

1. Base lighting: Neutral tone mapping, `kelvinToRgb`, and `toneMapped: false` on overlays.
2. `RoomEnvironment` reflections, together with roughness per finish.
3. Lamps: a `glow` flag on `Part`, emissive that survives selection, and a pool of 4 point lights in cm-scaled candela.

Sources for the revisit: [RoomEnvironment.js](https://github.com/mrdoob/three.js/blob/dev/examples/jsm/environments/RoomEnvironment.js), [Material.js](https://github.com/mrdoob/three.js/blob/dev/src/materials/Material.js) (`toneMapped`), [PointLight.js](https://github.com/mrdoob/three.js/blob/dev/src/lights/PointLight.js), [Scene.js](https://github.com/mrdoob/three.js/blob/dev/src/scenes/Scene.js), [constants.js](https://github.com/mrdoob/three.js/blob/dev/src/constants.js).

## Suggested issues (not filed: the drawing issue cap of 3 is full)

1. **Warm, tone-mapped base lighting**: Neutral tone mapping, warm key and bounce from a pure `kelvinToRgb`, overlays kept untoned.
2. **Soft reflections from a code-made room environment**: `RoomEnvironment` + PMREM at low intensity, with roughness/metalness per finish.
3. **Lamps that glow and light the room**: emissive shades and a fixed pool of 4 warm point lights for the nearest lamps.

## Revisit 2026-12-21

The lighting in `src/main.ts:117–120` is still the same: no tone mapping, a white `HemisphereLight` (2) and a white sun (1.2), no environment, uncapped pixel ratio (`:110`). three is still `^0.187.0`. The emissive resets to black are still in the same four places (`selection.ts:66–74`, `home.ts:182`, `opening-controls.ts:103`). What is new since the last revisit, and what it changes:

| Finding | Where | What it means |
|---|---|---|
| Two themes now, and the view's background is the page behind a see-through canvas | `src/ui/theme/tokens.css` (`--color-view` `#dfe2e7` light, `#393b40` dark), `src/main.ts:108` | Lighting must be **one setup for both themes**: the home's colours must not change with the theme. Tone mapping and lights only touch drawn pixels, so both backgrounds stay as they are. Check the warmth against the cool light-grey background: a 2700 K key looks muddy next to it, so keep the **key at ~3500 K** and leave 2700 K for lamps. |
| An environment map also lights the diffuse side of `MeshStandardMaterial` | three.js forum threads on light probes | Once `scene.environment` is set, the room gets fill light from it too. **Lower the hemisphere at the same time** (from 2 to about 0.8–1.2), or the room washes out. Don't add a `LightProbe` from the same environment: it counts that light twice. |
| `toneMapped: false` matters only when drawing straight to the screen | three.js forum, tone mapping and post-processing | The app draws straight to the screen with no post-processing, so the flag works and is still needed on overlay materials (selection box, handles, measures, snap guides, arcs). If a post-processing pass is ever added, this has to move into the output pass. |
| No published PMREM bake times for phones and tablets | forum threads, PMREMGenerator docs | Bake **once at start**, never per frame, then `dispose()` the `RoomEnvironment` and the generator. Measure the bake with `performance.now()` and expose it on the test hook next to `frames`, so a slow tablet shows up in numbers. The environment never changes when items move, so it never needs a rebake. |
| The light numbers live in `main.ts` as bare literals | `src/main.ts:117–120` | Move them to a pure `src/model/lighting.ts` (`kelvinToRgb`, a `baseLighting()` that returns colours in K and intensities), so the scene only reads them and unit tests pin them. This matches the "no rules in `src/scene/`" rule in `CLAUDE.md`. |

### Order: unchanged, with one tweak

1. Base lighting: Neutral tone mapping, a `lighting.ts` model with `kelvinToRgb`, a key at ~3500 K, a warm ground bounce, and `toneMapped: false` on overlays. Check both themes in the e2e screenshot.
2. `RoomEnvironment` reflections, with roughness per surface, **and the hemisphere lowered in the same change**.
3. Lamps: a `glow` flag on `Part`, an emissive that survives selection, and a pool of 4 point lights in cm-scaled candela.

Still not filed: the drawing cap of 3 is full (#145, #146, #155). The three suggested issues above stand.

Sources for this revisit:
- PMREMGenerator docs: <https://threejs.org/docs/pages/PMREMGenerator.html>
- RoomEnvironment docs: <https://threejs.org/docs/pages/RoomEnvironment.html>
- Regenerating a PMREM every frame is slow, so capture it once: <https://discourse.threejs.org/t/bad-performances-when-animating-a-pmremgenerator-environment/48043>
- LightProbe docs (diffuse only, works like an irradiance map): <https://threejs.org/docs/pages/LightProbe.html>
- Environment maps already give irradiance, so a probe would count it twice: <https://discourse.threejs.org/t/threejs-light-probes/55981>
- `toneMapped` and post-processing: <https://discourse.threejs.org/t/pmndrs-post-processing-tone-mapping-guidance/59374>

## Revisit 2026-12-23

#117 (PR #245) landed the base lighting: Neutral tone mapping, light colours in kelvin in `src/model/lighting.ts`, `toneMapped: false` on overlays, and warm spot lights at the windows. Reflections (`RoomEnvironment`) and glowing lamps are not built. This round measures whether item colours still read true, which matters most in an app for comparing products.

### 1. Colours come out darker, pinker and more saturated than chosen

Flat box tops in full sun, no window, quality high, read back from the canvas (headless, software WebGL):

| Chosen | Drawn | | Chosen | Drawn |
|---|---|---|---|---|
| `#ffffff` white | `#e5d3ce` | | `#5b7083` slate | `#404e5e` |
| `#f2efe9` off-white | `#d9c5bb` | | `#8a9a7b` sage | `#747856` |
| `#d9c6a5` light wood | `#c2a17e` | | `#c0392b` red | `#ae2107` |
| `#808080` grey | `#695e5b` | | `#222222` black | `#120803` |
| `#a0522d` brown | `#903c08` | | default wall `#f2efe9`, back wall | `#af998c` |

Causes, from three.js 0.187's shader source and a small model of our lights (within a few steps of the table for mid and light colours, further off for black):

| Cause | Effect |
|---|---|
| Neutral subtracts up to 0.04 (linear) from every channel. That suits a scene whose surfaces also reflect about 4 % of an environment; ours has none | darks turn nearly black, mid colours gain saturation |
| 4300 K sun with nothing to balance it: the sky is only slightly cool | white and grey turn pink |
| A white surface facing up gets about 0.87 of full light, a wall about 0.58 | walls look grey-brown |

Options, from the same model. Mean colour difference (ΔE, CIE76) over the 9 tops; lower is truer:

| Setting | Mean ΔE | White top | Black top | Default wall |
|---|---|---|---|---|
| today | 13.5 | `#e7d5cf` | `#0c0402` | `#b09b8e` |
| exposure 1.2 | 11.3 | `#f0ded8` | `#0e0603` | `#c1aa9c` |
| sun 5200 K, exposure 1.3 | 8.5 | `#f3e7e6` | `#0c0605` | `#c8b7ac` |
| today, without the 0.04 subtraction | 8.3 | `#ead9d3` | `#1f1c1b` | `#b7a397` |
| **sun 5200 K, exposure 1.15, without the subtraction** | **4.1** | `#f0e5e4` | `#211f1f` | `#c3b3aa` |
| sun 5600 K, exposure 1.15, without the subtraction | 3.3 | `#f0e8e8` | `#212020` | `#c3b6ad` |

Recommended:

1. Now, two numbers in `LIGHTING`: sun 5200 K and exposure about 1.3. No shader change.
2. Then remove the subtraction: `CustomToneMapping` with our own curve (only the highlight roll-off). It patches a three.js shader chunk, so pin it with a test. Go back to exposure 1.15.
3. If `RoomEnvironment` lands instead, keep Neutral as it is: the reflections then supply what it subtracts. Measure again, and lower the sky light.

This reverses our earlier advice of a ~3500 K key, and goes past the 4300 K that #117 chose: warmth should come from lamps and windows, not from the light on every surface. The model has flat, matte, sunlit surfaces only, so judge the final numbers in a screenshot.

**Test to add:** a pure `renderedColour(hex, normal)` in the model, pinned so that white, grey and black tops stay within a set ΔE of their own colour.

### 2. Window light is strong, orange, and passes through walls

A 120 × 120 cm window in the back wall, 60 cm from an inside wall. Floor colour on the window's axis, by distance from the wall:

| | 40 cm | 120 cm | 200 cm | 260 cm |
|---|---|---|---|---|
| without the window | `#bf9e7c` | `#bf9e7c` | `#be9d7b` | `#be9d7b` |
| with it | `#f9be8f` | `#f8bc8c` | `#edb787` | `#dbad83` |

- It draws a bright orange disc, not a window-shaped patch, and nearly hides the floor's texture.
- **It leaks:** the next room's floor turns `#d6ae8a` at 40 cm behind the inside wall (`#c2a485` without the window) and only fades out after about 2 m. Spot lights without shadows ignore walls.
- Daylight is 5500–6500 K. 3400 K is lamp light.

| Fix | Leak | Cost |
|---|---|---|
| Fewer lumens (about 80) and 5000 K | fainter, still there | none |
| **A light patch on the floor**: the window's outline thrown along the sun's direction, clipped to the room, drawn like the contact patches but additive | none | 1 draw call for all windows; drops all 4 spot lights from every material |
| Shadows on the spot lights | none | 1 more shadow map and texture per window |

The floor patch is the best fit: right shape, no leak, any number of windows (today only the first 4 in plan order light up), and cheaper. It lights the floor only, not furniture standing in it.

### 3. The low tier still pays for 4 spot lights

`createLights` always makes `QUALITY.high.windowLights` (4) spots, and low only sets the extra 2 to intensity 0. In three.js a light at intensity 0 is still computed for every lit pixel; only its result is zero. So tablets run the loop for 4 lights, also in a home with no windows. Making the pool from the starting quality fixes it for tablets. Setting `visible = false` on the extras would recompile the materials once, which is acceptable at a step-down and not while editing. The floor patch above removes the question.

### 4. Lamps, when they come

- Point lights leak through walls just like the windows. Prefer a glowing shade plus a soft round light patch on the floor, clipped to the lamp's room, over a real `PointLight`.
- The rest of the earlier plan holds: a `glow` flag on `Part`, and a resting emissive that survives selection.

### Suggested issues (not filed: the cap of 3 is full with #145, #155, #247)

1. **True colours under the warm light** (section 1). First: it changes every item, wall and floor.
2. **Window light as a patch on the floor** (sections 2 and 3).
3. **Lamps that glow** (section 4).

### Sources (this round)

- three.js 0.187 source, as installed: `tonemapping_pars_fragment.glsl.js`, `lights_pars_begin.glsl.js`, `lights_fragment_begin.glsl.js`
- [What Khronos PBR Neutral is for, Blender pull request](https://projects.blender.org/blender/blender/pulls/118936): made for grayscale lighting, so tinted lights fall outside it
- [Lights at intensity 0 are still computed, three.js forum](https://discourse.threejs.org/t/dynamically-disable-enable-lights-at-runtime/6545)

## Revisit 2026-12-23, evening: the colour fixes, tried in the real app

The lighting code hasn't changed since the last round, which predicted its fixes with a small model. This round ran them in the app itself with a throwaway prototype (not in the repo), and also tried `RoomEnvironment`. Same 9 colours on flat box tops, no window, high quality, headless with software WebGL. The "today" row came out the same as last round's table.

| Setting | Mean ΔE | Worst | White top | Black top `#222222` | Default wall `#f2efe9` |
|---|---|---|---|---|---|
| today | 13.5 | 15.9 | `#e5d3ce` | `#120803` | `#af998c` |
| sun 5200 K, exposure 1.3 (two numbers) | 8.1 | 13.6 | `#f2e7e5` | `#120b08` | `#c6b5aa` |
| **own curve, sun 5200 K, exposure 1.15** | **4.3** | 9.1 | `#efe5e3` | `#272423` | `#c1b2a8` |
| own curve, sun 5600 K, exposure 1.15 | 3.8 | 8.3 | `#efe7e7` | `#272524` | `#c1b4ac` |
| reflections 0.3, sky 0.6, sun 5200 K, Neutral | 7.1 | 10.4 | `#f0e8e4` | `#14100d` | `#dbd1c8` |
| reflections 0.4, sky 0.3, sun 5200 K, Neutral | 6.2 | 10.6 | `#f2ebe7` | `#171310` | `#e7ded5` |
| reflections 0.3, sky 0.6, sun 5200 K, own curve | 3.7 | 7.7 | `#f2eae6` | `#2f2d2c` | `#e0d7ce` |

ΔE is CIE76, lower is truer. "Own curve" is Neutral without its 0.04 subtraction. "Reflections" is `scene.environmentIntensity`; exposure is 1 unless given. Colours were read from three camera positions and the averages moved by at most 0.2, so the results don't depend on the view from above.

### What it settles

- **The own curve is the fix.** It works in the app as the model predicted (4.3 against 4.1). In a furnished room, the black TV unit turns from brown to black, the sage sofa from olive to sage, and the walls lose most of their pink.
- **Correction to last round's point 3:** reflections do *not* supply what Neutral subtracts. Our surfaces are too matte, so blacks stay crushed (`#14100d`). Use the own curve with or without reflections.
- **Reflections fix the walls,** which the own curve alone leaves grey (`#c1b2a8`). They light upright surfaces about as well as flat ones.
- **Reflections make dark wood look grey** at a low camera angle: the `#222222` TV unit reads as mid-grey in the render. Its flat top from above doesn't show this. Tune that before shipping them, for example with a lower `envMapIntensity` on dark or wood materials.
- **Setting the reflections up took 0.8–1.5 s** here, with software WebGL and several browsers running at once. That says little about a real GPU, but it is a one-off cost at start, so time it on a tablet.

### How the own curve goes in

`THREE.CustomToneMapping` calls an empty shader function meant to be replaced, before the first material is compiled:

```ts
// scene: replace the empty CustomToneMapping once, before the first render
const EMPTY = 'vec3 CustomToneMapping( vec3 color ) { return color; }'
// Neutral's highlight roll-off (start 0.76, desaturation 0.15) with no subtraction
const chunk = THREE.ShaderChunk.tonemapping_pars_fragment.replace(EMPTY, ownCurve)
if (chunk === THREE.ShaderChunk.tonemapping_pars_fragment) throw new Error('three.js changed CustomToneMapping')
THREE.ShaderChunk.tonemapping_pars_fragment = chunk
renderer.toneMapping = THREE.CustomToneMapping
```

- Cost: slightly less work per pixel than Neutral, and no extra pass.
- Test that the replaced text exists in the installed three.js, so an update can't silently turn tone mapping off.
- Overlays already have `toneMapped: false`, so they don't change.

### Order

1. **True colours under the warm light:** own curve, sun 5200 K, exposure 1.15. Done when the 9 colours above have a mean ΔE of 5 or less in an e2e check on box tops, and a screenshot shows a furnished room. File this first when a slot frees up.
2. **Window light as a patch on the floor** (section 2 of the last round).
3. **Reflections:** intensity about 0.3 with the sky lowered to 0.6 and exposure 1, once dark materials are handled.
4. **Lamps that glow.**

Not filed: the cap of 3 is full (#155, #247, #273).

**For the next check:** keep every measured point out of line with a faded wall. A faded wall is still slightly visible, and it shifted a first run's colours by 2–4 ΔE.

Source: three.js 0.187 as installed, `tonemapping_pars_fragment.glsl.js` and `RoomEnvironment.js`.

## Revisit 2026-12-25: window light as a floor patch, tried in the app

The lighting code hasn't changed since the last round. This round built "a light patch on the floor" (section 2 of the first 2026-12-23 revisit) as a throwaway prototype and compared it with today's 4 spot lights: two 400 × 400 cm rooms side by side, one 120 × 120 cm window each, high quality, 1000 × 640, headless with software WebGL. The prototype isn't in the repo.

| | Today: 4 spot lights | 2 spot lights | Floor patch, no spots |
|---|---|---|---|
| Frame, median of 21 (two runs) | 36.0, 35.9 ms | 27.6, 28.2 ms | 22.7, 23.2 ms |
| Shape | orange glow that hides the floor's planks | same | the window's outline, planks still visible |
| At the inside wall | shines through | same | stops |
| Floor in the light (unlit `#bc9c7a`) | `#f4ba88` | `#f4ba88` | `#f4c99a` |
| Windows that light up | first 4 in plan order | first 2 | all of them |
| Draw calls, triangles | none of its own | none of its own | 1, and 39 for both windows |

- **The spot lights cost about a third of the frame**, in every material, even where they shine on nothing. The patch itself costs under 1 ms. These are software-rendered times: expect the direction to hold on a tablet, not the size.
- **On low, 2 of the 4 spots are wasted today:** low lights up 2 windows but still computes 4. A pool of 2 gave 28 ms against 36 here.
- The patch lights only the floor and rugs. Furniture standing in it isn't lit, and today's glow on the nearby walls goes away. In the render that reads as cleaner, not darker.

### How it was drawn

1. **Shape.** Throw each point of the window at height `h` onto the floor: `0.9 × h` into the room and `0.35 × h` along the wall. The same throw for every window, so patches look alike whichever way a wall faces. It isn't the sun's direction: the app's sun comes from the front, so windows in the back wall would get none.
2. **Soft edge.** Split the outline into 3 × 3 cells, with brightness 0 on the outer edge and 1 inside; the fade is 14 cm, measured on the window.
3. **Cut to the room.** Clip the room's outline by each cell triangle, not the other way round: the triangle is convex, so the simple clipping method also suits L-shaped rooms. Work out each new point's brightness from its place in the triangle.
4. **Blend by multiplying up.** Drawn = floor × (1 + patch), so the floor keeps its colour and grain. Plain additive light would wash dark floors out.
5. **Height 1.25 cm**, just above a rug's 1 cm. At 0.25 cm the rug hid the patch. Draw it before the contact shadows, so those still darken it.

```ts
// scene: brightens what is already drawn; leaves the canvas's own transparency alone
const lightBlend = {
  transparent: true, depthWrite: false, blending: THREE.CustomBlending,
  blendSrc: THREE.DstColorFactor, blendDst: THREE.OneFactor,
  blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
}
```

- The prototype wrote the colours with a tiny shader of its own. A `MeshBasicMaterial` with `toneMapped: false` should do the same, but it converts vertex colours to sRGB on output, so the strength would need setting again.
- Strength 0.3, slightly warm (1 : 0.97 : 0.88). Tune it after "True colours" lands, since that brightens the floor.

### Watch out for

- **Rooms and walls:** hide a patch with its room, and keep the rule that only windows in outside walls count (`windowLights` already has it).
- **Very light floors:** at strength 0.3 anything above about 77 % brightness clips to white in the patch. Not tried on the white tile floor.
- **L-shaped rooms:** clipping should handle them, but only rectangles were rendered. A patch may also land past an inner corner, where the wall would really block it. Unit-test one.
- **Shader programs:** removing the spot lights changes every material's program once, at start. Nothing recompiles while editing.

### Issues, in this order

1. **True colours under the warm light** (last round): every item, wall and floor. Filed this round as #302.
2. **Window light as a patch on the floor.** Done when: a pure function in `src/model/lighting.ts` returns each window's patch in cm, with unit tests (stays inside its room, also when the window is next to an inside wall and in an L-shaped room; inside windows give none; more than 4 windows all get one); the spot lights and `windowLights` quality settings are gone; a screenshot shows a patch on the floor and across a rug.
3. **Reflections**, then **lamps that glow**. A lamp's light on the floor can use the same patch, as a disc cut to its room.

Only #302 was filed: with it the cap of 3 is full again (#155, #295, #302).

Source: three.js 0.187 as installed (blending constants, `lights_fragment_begin.glsl.js`).

## Revisit 2026-12-26: lamps that glow, tried in the app

#302 landed the true colours; the window spot lights are unchanged. This round built lamps for the first time, as a throwaway prototype (not in the repo): two rooms side by side, with a floor lamp 70 cm from the inside wall, a pendant over a rug and a table lamp, at high quality, headless with software WebGL.

| | Glowing shade + light pool | Real `PointLight` per lamp (800 lm, 2700 K) |
|---|---|---|
| Look | soft warm pool; items keep their colours | walls and floor turn peach; the slate sofa turns beige |
| Floor 45 cm past the inside wall (unlit `#ccb49a`) | `#ccb49a`, no leak | `#f5cbb6`, leaks |
| Cost | 1 draw call and about 1 100 triangles for 3 lamps | a light in every material, and a recompile when the number of lamps changes |

**Use the pool, not point lights.** Fewer lumens would tone the point lights down, but they would still leak. Frame times aren't given: the machine was busy, and the same view took 39 ms once and 78 ms later.

### The pool

1. **Where:** on the surface under the lamp. On a floor or rug, cut to the room; for a lamp on a table, cut to the tabletop. No wall or table edge is crossed.
2. **Size:** `h` is the shade's middle above that surface, at least 30 cm. Radius is `2 × h`, at most 220 cm.
3. **Fade:** `(1 + (r / h)²) ^ -1.5`, the light a small lamp gives a flat floor, shifted to reach 0 at the edge. 8 rings of 32 segments show no bands.
4. **Drawing:** the same multiplying blend as the window patch, tinted 1 : 0.9 : 0.65, 1.25 cm above a floor or 0.25 cm above a tabletop.
5. **Strength 0.2.** Floor under a pendant:

| Floor | No pool | 0.15 | 0.3 |
|---|---|---|---|
| White | `#e8ddda` | `#f6f3ed` | `#f6f3f2`, warmth lost |
| Off-white `#f2efe9` | `#e4d7cf` | `#f6efe0` | `#f6f3f1`, warmth lost |
| Light oak | `#d2b89b` | `#eccca8` | `#f6e2b4` |
| Grey | `#88817e` | `#978e88` | `#a89c92` |
| Dark wood `#4a3527` | `#5d483b` | `#664e3f` | `#6f5442` |

This also settles a doubt about the **window patch**: at 0.3 it will wash out on white and off-white floors. Use about 0.15–0.2 there too.

### The shade

- `emissive` = the shade's own drawn colour × 2700 K, **times 0.4**. At 0.8 and above a pale shade turns flat peach and a black one brown, which hides the product's colour.
- **Correction: the glow is wiped at once, not only after a selection.** `tintItem` in `src/scene/selection.ts` runs for every item on every redraw and sets `emissive` to black, so the first try showed no glow at all. Keep the resting glow on the mesh (`userData.glow`) and restore that. The other three resets touch only floors, walls and panes.
- A lamp with a black shade glowing brown is still a small lie about its colour. A cooler tint (3500 K) may help; not tried.

### Watch out for

- **Drags:** the pool must follow the lamp, like `previewShadows` does for contact patches. In the prototype it only moved on a redraw.
- **Hidden rooms:** hide a pool with its room.
- **L-shaped rooms and corner desks:** only rectangles were rendered, and the tabletop cut used the first footprint rectangle.
- **The owner's call:** `docs/spec.md` doesn't mention lamps giving light, or whether they can be off. Always on is the simplest; ask before filing.

### Issues, in this order

1. **Window light as a patch on the floor** (as on 2026-12-25, strength 0.15–0.2). Its cut-to-an-outline function is the one lamps need.
2. **Lamps that glow.** Done when: a pure function in `src/model/lighting.ts` returns each lamp's pool in cm, with unit tests (stays inside its room; a table lamp's stays on the tabletop; a pendant's is wider than a table lamp's); the shade is marked by a `glow` flag on `Part`; a test selects and deselects a lamp and it still glows; a screenshot shows a floor, table and ceiling lamp.
3. **Reflections.**

Not filed: the cap of 3 is full (#155, #295, #311).

Source: three.js 0.187 as installed, and our own `src/scene/selection.ts`, `home.ts` and `opening-controls.ts`.

## Revisit 2027-01-01: window light in L-shaped rooms and on pale floors

The lighting code hasn't changed since #302. This round tried the two things left open about the window patch, which is the next lighting issue: L-shaped rooms, and how strong the patch can be (headless, software WebGL, high quality, spot lights off). The prototype isn't in the repo.

### Corrects our advice: cutting the patch to the room isn't enough

In an L-shaped room with a window near the inner corner, light passes through the wall and shows on the floor behind it, because that floor belongs to the same room. Seen in the render for a normal window and for one down to the floor.

**Stop the light at the first wall it meets.** All the light is thrown the same way, `D = 0.35 × along + 0.9 × inward`, so this takes little code:

1. Slide each corner of the room back along `D` to the window's wall. Those landing inside the window split it into strips.
2. In each strip, every ray meets the same wall first. Find it with one ray from the strip's middle.
3. Cut each triangle of the patch by three lines: the strip's two sides and that wall.

```ts
// cross(p, q) = p.x * q.y - p.y * q.x; a is the wall's start, u its direction
const marks = corners
  .map((c) => cross({ x: c.x - a.x, y: c.y - a.y }, D) / cross(u, D)) // cm along the wall
  .filter((s) => s > from && s < to)
  .sort((p, q) => p - q)
```

- It replaces cutting to the room's outline: the first wall met is always the room's own, so the light also stays inside.
- Each cut is by a straight line, so the triangles stay convex. Clipping a whole L-shaped outline isn't needed.
- Cost is the same: 22 triangles against 21 for the normal window, 29 against 29 for the tall one.
- The edge at the wall's shadow is sharp, while the patch's other edges are soft. It looks natural, since it starts at the corner.
- `from` and `to` include half the soft edge (7 cm) at each side.

Lamp pools spread in every direction, so this doesn't fit them. They need the same care in L-shaped rooms; not tried.

### Strength depends on the floor

Floor colour drawn in the middle of the patch:

| Floor | No patch | 0.05 | 0.1 | 0.15 | 0.2 | 0.3 |
|---|---|---|---|---|---|---|
| White tile | `#eee4e2` | `#faefec` | `#fffaf6` | `#fffffe` | `#ffffff` | `#ffffff` |
| Off-white `#f2efe9` | `#e9dcd5` | `#f5e7de` | `#fff1e8` | `#fffcf1` | `#fffffa` | `#ffffff` |
| Light oak `#d9c6a5` | `#d2b797` | `#ddc09e` | `#e7c8a4` | `#f2d1ab` | `#fcdab2` | `#ffecbf` |
| Grey `#808080` | `#7e7776` | `#847d7b` | `#8a8380` | `#908886` | `#968e8b` | `#a39a95` |
| Dark wood `#4a3527` | `#4a3327` | `#4e3629` | `#51382b` | `#553b2c` | `#593d2e` | `#614232` |

- **Corrects "about 0.15–0.2":** that still turns white and off-white floors pure white, and the tile joints vanish. Light oak takes 0.2.
- **Use the floor's own limit:** `strength = min(0.2, 1 / (0.96 × c) - 1)`, where `c` is the floor colour's brightest channel (0–1).

| Floor | Strength from the rule |
|---|---|
| White | 0.04 |
| Off-white | 0.10 |
| Light oak, grey, dark wood | 0.2 |

- The rule is worked out from the table, not rendered by itself. 0.96 is how bright a pale floor is drawn compared with the colour picked (0.93 to 0.97 here).
- A pale rug on a darker floor gets the floor's strength, so it may still turn white. Not tried.

### Issue text, ready to file when a slot frees up

Not filed: the cap of 3 is full (#155, #295, #311). File it after the contact shadow issue in [soft-shadows-and-ambient-occlusion.md](soft-shadows-and-ambient-occlusion.md).

```markdown
**Research:** research/drawing/warm-interior-lighting.md
**What:** Daylight from each window falls on the floor as a soft patch, in place of the spot lights that shine through walls.

## Done when
- a pure function in `src/model/lighting.ts` returns each outside window's patch in cm; windows between two rooms give none, and every window gets one, also past the fourth
- the light stops at the first wall it meets, with unit tests for a rectangular room, a window next to an inside wall, and a window by the inner corner of an L-shaped room
- the patch brightens the floor by at most 20 %, and less on pale floors, so no floor in it turns pure white; unit tests for white, off-white, oak and dark wood
- it shows on rugs too, hides with its room, and contact shadows still darken it
- the spot lights and the `windowLights` quality setting are gone
- screenshots show a patch on a wood floor, on a white tile floor, across a rug, and in an L-shaped room
```

**Lamps that glow** stay after this one, and still need the owner's answer on whether lamps are always on.

Source: our own renders, and three.js 0.187 as installed. A web search for the limits of this blend found nothing useful.

## Revisit 2027-01-02: lamps in L-shaped rooms, window light on pale rugs

The lighting code still hasn't changed since #302. This round tried the two things the last one left open (headless, software WebGL, high quality, spot lights off). The prototype isn't in the repo.

### Lamp pools: build them as rays, don't cut them

Cutting a lamp's pool to its room lights the floor behind an inner corner. Floor colour in an L-shaped room (strength 0.3, mid-brown wood), at a spot the corner hides from the lamp and at one it doesn't:

| Lamp | Spot | No pool | Cut to the room | Stops at the first wall |
|---|---|---|---|---|
| Floor lamp, 150 cm | hidden | `#9c8062` | `#a28465`, leaks | `#9c8062` |
| | in sight | `#a68c71` | `#aa8f73` | `#aa8f73` |
| Pendant | hidden | `#9c8062` | `#b08f6a`, leaks | `#9c8062` |
| | in sight | `#a68c71` | `#bb9b7a` | `#bb9b7a` |

**Replaces "cut to the room" from 2026-12-26.** The new way needs no clipping code:

1. Take 48 directions around the lamp, plus two for each room corner within the pool's radius `R`, one a hair to each side of it (± 0.0001 rad).
2. In each direction, find the distance to the first wall, at most `R`.
3. Put the 8 rings' points at `min(ring radius, that distance)`, and take the brightness from the point's real distance.
4. Drop the triangles with no area.

```ts
// the distance from the lamp to the first edge of the outline in direction d, at most R
const reach = (lamp: Point, d: Point, outline: readonly Point[], R: number) =>
  Math.min(R, ...outline.flatMap((p, i) => hitDistance(lamp, d, p, outline[(i + 1) % outline.length])))
```

- Cost: 486 triangles for the floor lamp and 590 for the pendant, still one draw call for all lamps.
- The shadow's edge from the corner is sharp and looks natural. Any bands between rings weren't noticeable at strength 0.3.
- The same function should suit a table lamp, with the tabletop's outline in place of the room's, oval tops included. Not tried.

### Window light: each surface needs its own strength

Last round's rule, `min(0.2, 1 / (0.96 × c) - 1)`, is now rendered, and a rug can't share the floor's number. Colours inside the patch:

| Floor, rug | | No patch | Floor's strength for both | The weaker for both | **Each its own** |
|---|---|---|---|---|---|
| Dark wood, white rug | floor | `#473126` | `#553b2c` | `#4a3327`, hardly visible | `#553b2c` |
| | rug | `#efe5e3` | `#ffffff`, pure white | `#f9eeeb` | `#f9eeeb` |
| Light oak, off-white rug | floor | `#caaf91` | `#f1d1aa` | `#ddc09d` | `#f1d1aa` |
| | rug | `#eaddd6` | `#fffffc`, nearly pure white | `#fff2e8` | `#fff2e8` |
| White floor, dark rug | floor | `#e4dad8` | `#ede2e0` | `#ede2e0` | `#ede2e0` |
| | rug | `#4b3428` | `#4e3629` | `#4e3629` | `#5a3e2f` |

**Give each surface its own strength:**

- The floor's patch lies at 0.25 cm, so a rug (1 cm) hides the part under it.
- Each rug gets its own piece at 1.25 cm, with the strength from the rug's colour: the rug's outline cut by each triangle of the patch. The triangles are convex, so the same small clipping function does it, for oval rugs too. Only rectangular rugs were rendered.
- All of it stays in one mesh.

### Issue text: one line changes

Not filed: the cap of 3 is full (#155, #295, #311). Use last round's text for the window patch, still after the contact shadow issue, with this line in place of "the patch brightens the floor…":

```markdown
- the patch brightens a surface by at most 20 %, and less on pale ones (`min(0.2, 1 / (0.96 × brightest channel) - 1)`), worked out apart for the floor and for each rug, so nothing in it turns pure white; unit tests for white, off-white, oak and dark wood, and for a white rug on a dark floor
```

**Lamps that glow** come after it, now with a way to draw the pool in any room. They still need the owner's answer on whether lamps are always on.

Source: our own renders.
