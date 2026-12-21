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
