# Code-made textures (wood, fabric, tiles)

Researched 2026-12-19. Builds on [rounded-and-bevelled-boxes.md](rounded-and-bevelled-boxes.md) and [legs-and-frames.md](legs-and-frames.md).

## Revisit 2026-12-20

What changed since the first round: the drawing toolkit landed (`src/model/toolkit.ts`, #116). Parts now carry `shape`, `size`, `shade` and `radius`, and cushions are rounded boxes. Nothing about textures moved yet.

| Where | Today | What a texture needs |
|---|---|---|
| `Part` in `src/model/toolkit.ts` | no finish, no grain axis | `finish?: 'wood' \| 'fabric' \| 'metal' \| 'plain'` and `grain?: 'x' \| 'y' \| 'z'` on the part; the toolkit sets them (`legs` → wood, grain `y`; `cushion` → fabric; `panel` → wood, grain along the longest side) so templates mostly get them for free |
| `src/scene/items.ts` | a new `MeshStandardMaterial` per part, default roughness 1, metalness 0, no map | a material per finish and colour (or per shade, once parts merge), with the finish's shared texture and roughness |
| `BoxGeometry` / `CylinderGeometry` UVs | 0–1 per face: stretch with size | overwrite the `uv` attribute in cm (box projection), cached with the geometry |
| `RoundedBoxGeometry` UVs | also 0–1 per face (arc length around the round edges, divided by the face's size) | the same overwrite: it's non-indexed and has normals, so project each vertex by its normal's main axis. Seams fall on the round edges, where they don't show |
| `floorTexture` | grey canvas, `repeat = 1 / cm`, no `anisotropy` | add `anisotropy` (the default of 1 blurs plank lines and grout at grazing angles); share the helper with furniture finishes |

### Fit with the planned merge by shade

[performance-on-tablets.md](performance-on-tablets.md) plans to merge each item's parts by shade into one mesh. Textures fit that plan if:

- every part has a `uv` attribute **before** merging (`mergeGeometries` refuses a mix of geometries with and without an attribute), so write the cm UVs on every part, textured or not;
- merging groups by **finish and shade**, not shade alone: a wood leg and a fabric cushion of the same shade need different maps and roughness. Expect about one mesh per finish per item (2–3 for a sofa, 1–2 for a table);
- or merge by finish only and carry the shade as a vertex colour (`vertexColors: true`): the map, the vertex colour and the material colour multiply in the standard shader, so one material per finish and item colour covers all shades.

### Cost check

| Piece | Memory | Frame cost |
|---|---|---|
| Wood grain, 512² grey canvas + mipmaps | ≈ 1.4 MB | one texture read per pixel |
| Fabric weave, 128² bump map | ≈ 0.09 MB | a few extra texture reads per pixel for the bump slope |
| Anisotropy 4 on tablets, up to 8 on desktop | none | small; the extension is missing on some phones, so read `renderer.capabilities.getMaxAnisotropy()` and take the smaller |
| cm UVs | 2 floats per vertex, already in the buffer | none; computed once per cached geometry |

### Order of work (when a drawing slot frees up)

1. **cm UVs for every part** (pure `boxUv` in the model, tested; the scene writes it into each geometry's `uv`). Nothing visible yet, but it unblocks the rest and the merge.
2. **Finishes on toolkit pieces**: `finish` and `grain` on `Part`, roughness and metalness per finish, then the wood grain map and the fabric bump map. Improves every template at once.
3. **Anisotropy** on floor and furniture textures, capped at 4 on tablets: a one-line change that could ride along with 2.

Still not filed: the drawing issue cap of 3 is full (#145, #146, #155).

## How the app draws today (first round, 2026-12-19)

- `src/scene/floor-textures.ts`: floors get a grey pattern drawn once on a 256 px canvas (planks, a tile grid, a concrete speckle; carpet is flat). The floor colour multiplies it, so one texture serves every colour. Floors take UVs from plan coordinates in cm, and `repeat = 1 / cm` sets the pattern's real size. This is the right model to extend.
- `src/scene/items.ts`: furniture parts have a plain colour and no texture. `BoxGeometry` and `CylinderGeometry` give each face UVs from 0 to 1, so a texture put on them would stretch with the part's size.
- Walls have no texture.

## What to texture

| Surface | Pattern | What reads at room scale |
|---|---|---|
| Wood (table tops, legs, cabinets, floors) | grain lines along the board's length, a few darker streaks; planks on floors | the grain's direction. Rings and pores are invisible from across a room |
| Fabric (sofas, cushions, beds) | a fine weave as a bump/normal map, plus low, even roughness | soft shading, no shine. Colour stays flat |
| Tiles (bathroom and kitchen walls, floors) | a grid with grout lines, size in cm | the grid size: 10×10, 20×20, 30×60, 60×60 |
| Metal (legs, frames) | none; low roughness, `metalness` 0.6–1 | a sharp highlight. No texture needed |
| Stone / concrete | speckle, as the floor has today | |

## Techniques

| Technique | What it does | Cost | Notes |
|---|---|---|---|
| Canvas texture, grey, multiplied by colour | draw the pattern in greys on a 2D canvas once, use it as `map`; the material colour tints it | 1 texture per pattern (256² ≈ 0.25 MB, 512² ≈ 1 MB with mipmaps); no extra draw calls; drawn in a few ms at start | what floors do now. One texture per pattern for every item and colour. Recommended for wood and tiles |
| Box-projected UVs in cm | after building a part's geometry, set each vertex's UV from its position on the face's two axes, in cm (for a box face facing ±X, `u = z`, `v = y`); `texture.repeat = 1 / patternCm` | a loop over the vertices once per geometry, cached with it | the key to no stretching: a 200 cm table top shows twice the grain of a 100 cm one. Works for rounded boxes too (project by the vertex normal's main axis) |
| Grain direction | pick the face axes so the grain runs along the part's longest side | free | a model rule: the part says which axis its grain runs along (default: longest of width and depth; legs: height) |
| Bump / normal map for fabric | a small tileable weave (64–128 px) as `bumpMap`, or a canvas-made normal map | 1 small texture; slightly more fragment work | `bumpMap` from a grey weave is simplest: no normal math in code. Tile every 1–2 cm. From across a room it reads as softness, not threads, so keep `bumpScale` low |
| Roughness per material | wood 0.6–0.8, fabric 0.9–1, metal 0.3–0.5, glazed tile 0.2–0.4 | free | the cheapest cue of all, and needs no texture |
| Shader noise (`onBeforeCompile` or TSL) | wood grain computed per pixel from 3D noise in object space | no texture; more fragment work on every pixel | no UVs needed and no seams, but heavier on tablets and harder to test. `onBeforeCompile` hooks into material internals that change between three.js versions. Not needed yet |
| Triplanar mapping | samples the texture three times, blended by normal | 3× texture reads | works for speckle and stone, fails for wood (grain turns on the side faces). Box-projected UVs give the same result on boxes for a third of the cost |

### Sketch

In the model (pure, tested):

- A `finish` on a part: `wood | fabric | tile | metal | plain`, plus an optional `grain` axis (`x | y | z`). Templates set it per part (top: wood, legs: wood or metal, cushions: fabric). The item's chosen colour still tints it.
- A pure `boxUv(position, normal, grain)` that gives `(u, v)` in cm for a point on a face: pick the two axes of the face from the normal's largest component, and order them so `u` runs along the grain. Unit tests: a face doubled in size gives UVs twice as large (no stretching); the grain axis maps to `u` on every face that contains it.

In the scene:

- One shared canvas texture per finish, drawn in greys like `floorTexture`. Wood: 512 px for 100 cm, thin darker lines along `u` with slow wobble (sum of two sines with seeded phases) and a few wider streaks. Tile: reuse the floor tile pattern with the tile size in cm as `repeat`. Fabric: a 128 px weave used as `bumpMap`.
- After building or loading a part's geometry from the cache, write its `uv` attribute with `boxUv`. Cache key gains the finish and grain.
- `anisotropy` up to `renderer.capabilities.getMaxAnisotropy()` (cap at 4 on tablets) so grain and grout stay sharp at grazing angles; `generateMipmaps` stays on.
- Textures stay out of unit tests (no canvas there), as floors do now.

## Typical sizes

| Pattern | Real size of one repeat | Detail |
|---|---|---|
| Wood grain (furniture) | 100 × 30 cm | lines 0.3–1 cm apart, a streak every 5–15 cm |
| Wood planks (floor) | already 20 cm planks, 100 cm repeat | |
| Fabric weave | 1–2 cm | bump only |
| Wall tile | 10×10, 15×15, 20×20, 30×60 (metro tile 7.5×15 or 10×20) | grout 0.2–0.3 cm |
| Floor tile | 30×30, 45×45, 60×60, 60×120 | grout 0.2–0.5 cm |

## Suggested issues (not filed: the drawing issue cap of 3 is full)

1. **Box-projected UVs in cm for furniture parts**: a pure `boxUv` with grain direction; every part gets UVs so a texture never stretches.
2. **Wood, fabric and metal finishes for furniture parts**: shared grey canvas textures tinted by the item colour, plus roughness and metalness per finish.
3. **Tiled walls**: a wall finish with a tile size in cm, reusing the floor tile pattern.

## Sources

- [Texture scale 1×1 for a mesh, three.js forum](https://discourse.threejs.org/t/texture-scale-1x1-for-a-mesh/1597) and [Repeat texture on meshes of different sizes, three.js forum](https://discourse.threejs.org/t/repeat-texture-on-different-meshes-of-different-sizes/50875): why box faces stretch, and scaling UVs per face
- [Calculate UV scale based on mesh scaling, three.js forum](https://discourse.threejs.org/t/calculate-uv-scale-reliably-based-on-mesh-scaling/67784): per-face UVs vs triplanar
- [Triplanar mapping, Shader Lab](https://easymaking-site.pages.dev/shader-lab/23-triplanar.html): triplanar suits non-directional materials, not wood
- [Wood shader, UW–Madison CS559](https://pages.graphics.cs.wisc.edu/559-sp23/posts/wood): wood from object-space coordinates
- [tsl-textures, GitHub](https://github.com/boytchev/tsl-textures): procedural textures in three.js shading language (for reference; not adopted)
- [Extending three.js materials with GLSL](https://medium.com/@pailhead011/extending-three-js-materials-with-glsl-78ea7bbb9270): `onBeforeCompile` and its trade-offs
- [Three.js Shading Language, threejs.org](https://threejs.org/docs/TSL.html)
- [Rounded cube with checkerboard texture, three.js forum](https://discourse.threejs.org/t/rounded-cube-with-checkerboard-texture/30397): `RoundedBoxGeometry` has UVs
- [Round-edged box flat, three.js forum](https://discourse.threejs.org/t/round-edged-box-flat/30012): writing your own UVs for a rounded box
- [How to texture merged geometries?, three.js forum](https://discourse.threejs.org/t/how-to-texture-merged-geometries/38507/2) and [Merging geometries with different attributes, three.js forum](https://discourse.threejs.org/t/using-mergebuffergeometries-with-geometries-that-have-different-attributes/19166): every merged geometry needs the same attributes
- [How to increase MaxAnisotropy?, three.js forum](https://discourse.threejs.org/t/how-to-increase-maxanisotropy/252) and [Anisotropic filtering not supported on mobile, three.js forum](https://discourse.threejs.org/t/three-webglrenderer-ext-texture-filter-anisotropic-extension-not-supported-only-in-mobile/23138)
- [EXT_texture_filter_anisotropic, MDN](https://developer.mozilla.org/docs/Web/API/EXT_texture_filter_anisotropic)
