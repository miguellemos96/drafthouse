# Code-made textures (wood, fabric, tiles)

Researched 2026-12-19. Builds on [rounded-and-bevelled-boxes.md](rounded-and-bevelled-boxes.md) and [legs-and-frames.md](legs-and-frames.md).

## Revisit 2027-01-02: fabric on pale, mid and dark sofas

The 2027-01-01 round left three things untried: other colours, long sofas, and wrapped arm rolls on screen. This round drew them in today's app: three classic sofas (210 wide), a modern sofa 360 wide and a bed, 1280 × 720, Chromium on a PC, software rendering.

### Strength 50 works on all three colours

Brightness and contrast are for the fabric only, close up (about 2 m), against the same fabric with no texture. Brightness 1 = exactly the colour picked.

| Version | Brightness: pale, mid, dark | Contrast: pale, mid, dark | How it looks |
|---|---|---|---|
| Today (bump map) | 1.00, 1.00, 1.00 | 0, 0, 0 | no weave at all, on any colour |
| Strength 30 | 0.94, 0.95, 0.95 | 0.023, 0.023, 0.024 | faint; almost gone across the room |
| **Strength 50** | 0.91, 0.91, 0.91 | 0.038, 0.037, 0.036 | reads as cloth on pale and mid; subtle on dark |
| Strength 90 | 0.83, 0.83, 0.84 | 0.069, 0.064, 0.055 | coarse tweed; the pale sofa looks grubby |

- **Keep 50, lifted by 0.28, for every colour.** No rule by colour is needed.
- **Long sofa (360) and mattress:** the 32 cm repeat doesn't stand out at 50. At 90 a regular mottle starts to show along the sofa.
- A dark sofa gains least: at most 13 colour levels change. That is fine, since dark cloth shows little weave in a real room too.

### Three extras that aren't worth doing

Share of all colour values in the picture that change by more than 2 levels, and by more than 10:

| Extra | Close up, worst colour | Across the room | Verdict |
|---|---|---|---|
| Wrap the texture around the arm rolls | 1.2 %, 0.005 % | 0.09 %, 0 % | can't be told apart, even zoomed in 3×: **skip** (corrects our advice) |
| Offset per part, so cushions differ | 15 %, 0.3 % | 1.9 %, 0.002 % | moves the weave about, but the cushions didn't look like copies without it: **skip** for fabric, keep it for wood |
| Anisotropy 4 | 0.8 %, 0 % | 0.06 %, 0 % | **skip** for fabric, keep it for floors |

So fabric needs no change to the texture coordinates. The whole job is in `surface-textures.ts`, the fabric repeat in `surfaces.ts` (2 → 32 cm), and one branch in `partMaterial`.

Not tried: the light theme's background, low quality, a real tablet, and crowned cushions (#155).

### Issue text, ready for the next free slot

Replaces the 2027-01-01 text below.

> **Title:** Sofas and beds look like woven fabric
>
> **What:** fabric shows a soft woven tone at room distance, instead of a weave too fine to see.
>
> **Done when**
> - Fabric parts take a code-made grey woven map that covers 32 × 32 cm, tinted by the item's colour; the fabric bump map is gone.
> - The grey formula is a pure function with unit tests: it averages at least 0.9 in linear light, tiles both ways, and gives the same grey every time.
> - Texture coordinates don't change: no wrapping of arm rolls, no offset per part.
> - The PR shows a pale, a mid and a dark sofa before and after, for a human to judge.

Not filed: the drawing cap of 3 is full (#155, #295, #311).

The order of work is unchanged: woven fabric, then floors, then truer wood.

### Trying textures without a copy of the app

A scratch spec can try a texture in the unmodified app with `npm run e2e:scratch`. three.js hands every scene it makes to a `__THREE_DEVTOOLS__` event target if the page has one. Set one in `addInitScript`, keep the scene, then swap `material.map` on its meshes. Changing the home redraws the items, so swap again after each change.

Sources this round: our own renders, and [the three.js `Texture` docs](https://threejs.org/docs/pages/Texture.html) on anisotropy (from a search summary, not read in full).

## Revisit 2027-01-01: fabric, tried in the app

Sofas now come in four styles (#119), and fabric covers most of each one. This round checked what the fabric texture adds, on a green classic sofa (210 wide) in a scratch copy of the app, 1280 × 720 in Chromium on a PC. The camera stood about 1.3, 3.6 and 7.5 m away.

### Today's weave can't be seen

Each picture against the same one with no fabric texture at all:

| Fabric | 1.3 m: colour values changed by more than 2 levels | 3.6 m | 7.5 m | How it looks |
|---|---|---|---|---|
| Today: bump map, strength 0.6 | 0.03 %, by 3 at most | **identical** | **identical** | plain plastic-smooth colour |
| Bump ten times stronger | 9.6 % | identical | identical | fine stripes close up, nothing further away |
| **Woven tone, light** (below) | 44.7 %, by 17 at most | 9.3 % | 2.0 % | reads as cloth, at room distance too |

- The threads are 0.25 cm wide, far less than a pixel from across a room, so they average out to a flat surface.
- A stronger bump doesn't help: it only adds stripes close up.
- **This corrects our advice** ("fabric `bumpMap` first"). Use a colour map for fabric, and drop the bump map: it is extra texture reads on every fabric pixel, for nothing. The time saved wasn't measured.

### The woven tone

A grey colour map, tinted by the item's colour as wood is. It uses the `wrappedNoise` already in `src/scene/surface-textures.ts`.

- **Size:** one 256 × 256 canvas covers 32 × 32 cm.
- **Threads:** noise stretched along `u` (8 × 128 cells) plus noise stretched along `v` (128 × 8), 40 % each. That gives slightly uneven threads 0.25 cm apart, in patches 4 cm long.
- **Mottle:** 10 × 10 cells, 20 %. This is the part that still shows from far away.
- **Grey:** `255 − 50 × (noise − 0.28)`, capped at 255.
- Anisotropy 4 was on in every try. Roughness stays 0.95.

| Version | Average in linear light | Contrast | Verdict |
|---|---|---|---|
| Strength 50, no lift | 0.79 | 0.063 | same weave, but the sofa is clearly darker than the colour picked |
| **Strength 50, lifted by 0.28** | **0.90** | 0.057 | meets the 0.9 target |
| Strength 90, no lift | 0.64 | 0.123 | looks like coarse tweed, far too dark |

- It takes about 10 ms to draw in Node on this PC, once. With mipmaps it uses about 0.35 MB.
- It tiles: the step across the canvas edge (2.6 greys) is about the same as between neighbours inside it (2.4).
- The 32 cm repeat didn't stand out on a 210 sofa. Longer sofas weren't tried.
- Only one colour was tried. Look at a pale and a dark sofa before choosing the strength.

### Rolled arms need wrapped coordinates

`writeSurfaceUvs` wraps the texture around upright cylinders only. The rolls on classic arms lie on their side (`axis` `x` or `z`), so they still use box projection:

| | Area with the pattern at less than half or more than twice its size | Worst |
|---|---|---|
| Classic arm rolls, today | 7.6 % | 2.2× |
| The same, wrapped | 0 | 1.0× |
| Boxes, every style | up to 0.05 % | 2.0× |

The fix is the upright rule with the axes changed: `u` is the position along the roll, `v` is the turn × π × diameter, and the turn comes from the cylinder's own coordinates. It is invisible today because the weave is, so do it together with the woven tone. The wrapped version was measured, not rendered.

### Tests

No existing test checks the bump map or the weave. New ones, with the grey formula as a pure function:

- the average is at least 0.9 in linear light;
- it tiles both ways;
- the same input gives the same grey;
- on every fabric part, less than 1 % of the area is off scale, rolls included.

### Issue text, ready for the next free slot

> **Title:** Sofas and beds look like woven fabric
>
> **What:** fabric shows a soft woven tone at room distance, instead of a weave too fine to see.
>
> **Done when**
> - Fabric parts take a code-made grey woven map, tinted by the item's colour; the fabric bump map is gone.
> - The map averages at least 0.9 in linear light, tiles both ways, and is the same on every redraw.
> - The pattern keeps its real size on every fabric part, including the rolls on classic arms.
> - The PR shows a pale, a medium and a dark sofa before and after, for a human to judge.

Not filed: the drawing cap of 3 is full (#155, #295, #311).

### Order of work now

1. **Woven fabric** (above): sofas, armchairs and mattresses, and today's version shows nothing.
2. **Floors** (2026-12-26, below).
3. **Truer wood** (2026-12-25, below).

Sources this round: our own renders, and [a three.js forum thread on fine normal detail sparkling at a distance](https://discourse.threejs.org/t/specular-aliasing-with-high-frequency-normal-map-details/73234) (from a search summary, not read in full).

## Revisit 2026-12-26: floors, tried in the app

Earlier rounds were about furniture. Floors fill more of the screen than anything else and still use the first, plainest patterns. This round drew new ones in a scratch copy of `main`: a 600 × 500 room with a table and a sofa, seen from above and from low down, 1100 × 700.

### What the floors draw today

| | Today | Real | Source |
|---|---|---|---|
| Wood plank | 100 × 20 cm, all the same tone, no grain | laminate 120–138 × 16–19 | shop and maker sheets, below |
| Gap between planks | 0.8 cm | a hairline; 0.4 with a bevel | our estimate |
| Tile joint | 0.9 cm on a 60 cm tile | 0.15–0.3 | installation guides, below |
| Anisotropy | 1 (off) | | |

Lines this wide make up for the missing anisotropy: thin ones would blur away.

### Results

Brightness is against the same floor with no pattern (1 = exactly the colour picked). Contrast far is the spread of brightness over the third of the floor furthest from the camera, low view.

| Floor | Version | Brightness, two views | Contrast far | How it looks |
|---|---|---|---|---|
| Wood | Today | 0.98 | 0.041 | reads as a line drawing; lines blur towards the back |
| Wood | Today + anisotropy 4 | 0.98 | 0.059 | the same, sharp to the back wall |
| Wood | **New planks, soft** | 0.92–0.93 | 0.051 | reads as real boards; close to the colour picked |
| Wood | New planks, strong | 0.88–0.90 | 0.061 | the most wood-like, but clearly darker |
| Tile | Today | 0.98 | 0.040 | far joints blur into wide grey bands |
| Tile | **Today + anisotropy 4** | 0.98 | 0.067 | crisp joints everywhere: the biggest gain for one line |
| Tile | Thin joints, a tone per tile, soft clouding | 0.94–0.95 | 0.034 | worse: joints fade out and the clouding looks like dirt |

- **Turn anisotropy on for floors now.** These notes had it waiting for the tablet work, because it barely showed on furniture. On floors it shows at once (corrects our advice). Take the smaller of 4 and `renderer.capabilities.getMaxAnisotropy()`. Its cost on a real tablet is still unmeasured.
- **Tiles need nothing else.** Keep the 0.9 cm joint: a true 0.3 cm one is too thin to see across a room.
- **For wood, the tone per plank does most of the work.** The grain only shows close up.

### The new planks

One canvas covers 240 × 160 cm: 8 rows of 20 cm, two 120 cm boards in each. New planks were drawn with anisotropy 4.

- **Tone per board:** a repeatable random number from the row and board, taking off 0–10 greys (soft) or 0–16 (strong).
- **Grain:** thin lines along the board, warped by coarse noise, up to 8 greys (soft) or 12 (strong). Each board uses its own noise, so no two match.
- **Joints:** 0.4 cm wide and 90 greys darker. Work out how much of each pixel the joint covers, so a joint thinner than a pixel fades instead of breaking up.
- **Stagger:** shift each row by `(3 × row mod 8) / 8` of a board, so the ends in neighbouring rows are always 45 cm apart.
- **Tiling:** no visible seam in either direction. The pattern repeats every 240 cm, and no repeat stood out in a 6 m room.

| Canvas | Time to draw (Node, this PC) | Memory with mipmaps |
|---|---|---|
| 512 × 512 | 50 ms | 1.4 MB |
| 1024 × 512 (used here) | 99 ms | 2.8 MB |
| 1024 × 1024 | 198 ms | 5.6 MB |

It is drawn once, on first use. 100 ms on a PC could be a visible pause on a tablet, so try 512 × 512 there. It hasn't been compared on screen yet.

**Direction:** planks always run along the plan's x axis. Boards are often laid along a room's longer side, so a pure `plankAxis(corners)` in the model could turn them. That is a separate, optional step. Rooms that open into each other would then need to agree.

### Issue text, ready for the next free slot

**Real-looking wood floors, and sharp floor patterns at a distance**

- Floor textures use anisotropy 4, or the device's maximum if that is lower.
- Wood floors show boards of 120 × 20 cm, each with its own tone and faint grain, with staggered ends.
- The grey formula is a pure function with unit tests: average at least 0.9 in linear light, the pattern tiles in both directions, and the same input always gives the same grey.
- Tile, carpet and concrete keep their patterns.
- The PR shows a wood floor and a tiled floor before and after, for a human to judge.

Not filed: the drawing cap of 3 is full (#155, #295, #311).

### Order of work now

1. **Floors** (above): the largest surface, and a small change.
2. **Truer wood** on furniture (2026-12-25, below). Same file style and the same kind of test, so it could follow straight after.
3. Tiled walls: reuse today's tile pattern with anisotropy, not the clouded one.

### Sources (this round)

All from search summaries, not read in full:

- Laminate board sizes: [Finfloor data sheet](https://www.interempresas.net/FeriaVirtual/Catalogos_y_documentos/206767/FICHA-TECNICA-FINFLOOR-1-.pdf) (120 × 18.9), [Durafloor](https://www.aecweb.com.br/produto/durafloor-studio/19139) (134 × 18.7), [Homecenter](https://www.homecenter.com.co/homecenter-co/product/292100/) (138 × 15.7). The last two are from Brazil and Colombia, not Spain or Portugal
- Tile joints: [ANFAPA on UNE 138002](https://www.aparejadoresmadrid.es/documents/d/aparejadores/anfapa_une-138002_seleccion-del-material-de-rejuntado-pdf) (1.5–3 mm counts as a minimum joint), [installation guide](https://cdn.shopify.com/s/files/1/0530/8629/0092/files/Guia_Basica_de_Instalacion_-_Ceramicas_Gres_y_Porcelanatos_WEB.pdf) (2 mm at least for rectified tiles)

## Revisit 2026-12-25: truer wood, tried in the app

The advice from 2026-12-23 had only been worked out on paper. This round patched it into a scratch copy of `main` and rendered a wardrobe, shelf, table and chair in one colour (`#c89b6a`), 1280 × 720, in Chromium on a PC. Brightness is compared with the same scene with a plain white wood map, so 1 is exactly the colour picked.

| Pattern | Brightness: doors, chair back, table top | Grain contrast on a door | How it looks |
|---|---|---|---|
| Today: base 245, lines 40, streaks 22, power 6 | 0.76–0.77 | 0.099 | clearly darker than the colour picked |
| **B: base 255, lines 40, streaks 10, power 6** | 0.88–0.90 | 0.088 | half the error gone, the same grain |
| C: base 255, lines 34, streaks 8, power 10 | 0.92–0.93 | 0.064 | closest colour, a third less grain, still reads as wood |

- **Today is about 24 % too dark on screen**, a little more than the 21 % worked out before.
- **B misses the 0.9 target on most parts**; C meets it. B is still the safer first step, because it keeps the grain. A human should pick from the screenshots.

### An offset per part also makes the wardrobe's doors visible

Today the two doors carry the same grain and their gap nearly disappears: the front reads as one board. With `u + 37 · i`, `v + 11 · i` cm (`i` is the part's index in the item), each door has its own grain and the line between them shows.

| | How alike the two doors are (correlation, 1 = identical) |
|---|---|
| Today | 0.68 (perspective keeps it below 1) |
| With the offset | 0.18 |

- It is a few lines in `partMesh`, after `writeSurfaceUvs`, for wood only. Fabric repeats every 2 cm, so an offset does nothing visible there.
- Across the grain the pattern repeats every 30 cm. Steps of 11 cm therefore give 30 parts different positions, which covers the 30 shelves an item can have.
- It matters more once #247 draws three or four doors side by side.
- Each part still has its own geometry, so nothing is shared less. If a geometry cache comes later, add the offset to its key.

### Anisotropy barely shows at room distance

Anisotropy 4 on the wood map changed 0.8–2.7 % of colour values by more than 2 levels, and none by more than 10. Grain on the doors gained contrast (0.088 to 0.112). It was set on furniture wood only, not on floors, where long shallow views should gain more. No benchmark for tablets was found, only one developer's report that 4 was noticeable on a phone. Keep it with the tablet work, and measure it there.

### Issue text, ready for the next free slot

**Truer wood grain: closer to the picked colour, different on each part**

- The wood map's average, in linear light, is at least 0.87 (0.79 today). The grey formula is a pure function with a unit test for this.
- Two parts of the same item never have the same texture coordinates, and a redraw gives the same ones again.
- The pattern still tiles, and grain still runs along each part's longest side at its real size.
- The PR shows a wardrobe and a table before and after, for a human to judge.

Not filed: the drawing cap of 3 is full (#155, #247, #295).

## Revisit 2026-12-23, evening

#118 landed (PR #253), and #145 then rounded the wooden parts. This round measured what `main` draws now, on every template at its default size.

### Stretched pattern: fixed on boxes, left on round legs

"Off" is the same test as below: the pattern at less than half or more than twice its real size.

| Parts | Area off | Worst | Verdict |
|---|---|---|---|
| Wood boxes, chamfered (chair, table, desk, wardrobe, shelf, TV unit) | up to 0.02 % | 2.1× | done |
| Sofa, armchair and bed, rounded | 0.02–0.26 % | 2.7× | done |
| Rounded and oval tabletops | 0 | 1.4× | done |
| Round chair legs | 8 % | 4.6× | still off, now part of #273 |

So `writeSurfaceUvs` already works by face for rounded boxes, and the "face normals" step in the 2026-12-23 order of work is finished. What is left in boxes is tiny corner triangles. A strict "never above 2×" test would fail on them, so test the share of the area (below 1 %) instead.

### Still open: wood is about 21 % darker than the colour picked

Same loop as `drawWood`, averaged in linear light:

| Pattern | Average | Contrast (spread ÷ average) | Darkest grey |
|---|---|---|---|
| Today: base 245, lines 40, streaks 22, power 6 | 0.79 | 0.13 | 191 |
| Base 255, rest the same | 0.87 | 0.13 | 201 |
| Base 255, streaks 10 | 0.90 | 0.12 | 209 |
| **Base 255, lines 34, streaks 8, power 10** | **0.93** | 0.09 | 216 |

- Raising the base to 255 costs no contrast at all, so do that whatever else changes.
- The last row meets the 0.9 target with grain about a third fainter. "Streaks 10" just reaches it and keeps nearly all of the grain, so it is the safer first try. A human should judge both on the screenshot.
- To test without a canvas, move the grey formula to a pure function and check its average.

### Still open: identical parts share identical grain

`writeSurfaceUvs` starts at each part's centre and takes no index, so all four legs, both wardrobe doors and all shelves match. Add the offset to the coordinates themselves (`u + 37 · i`, `v + 11 · i` cm, `i` the part's index in the item). Setting `texture.offset` would need a texture per part, which would stop parts sharing one.

### Cheaper wood canvas

256 × 512 (along × across) takes 18 ms against 36 ms for 512 × 512 in Node on this PC, with the same average and contrast. Both sides are powers of two, so mipmaps and tiling work as before.

### Order of work now

1. **Truer wood**: lighter base, an offset per part, the smaller canvas. One small issue, all in `surface-textures.ts` and `writeSurfaceUvs`.
2. Anisotropy, with the tablet work.
3. Tiled walls.

Not filed: the drawing cap of 3 is full (#155, #247, #273).

## Revisit 2026-12-23

The work now has an issue, #118, and an open PR, #253 (wood and fabric on furniture, following these notes). This round ran the PR's `boxUv` and wood pattern, at commit `1f54a14`, on the app's own parts. Wood boxes are right. Three things are worth improving, and the first corrects **advice in these notes**.

### Correction: project by the triangle's face, not each vertex's normal

These notes said to project each vertex by its own normal's main axis. On smooth-shaded parts, a triangle on a round edge can have vertices that pick different axes, so its texture coordinates come from two different planes and the pattern smears.

"Off" means the pattern is drawn at less than half or more than twice its real size:

| Part (default sizes) | By vertex normal (#253) | By face normal | By arc length |
|---|---|---|---|
| Sofa parts | 2.2–4.2 % of the area off, 152 of 588 triangles; up to 25× too large | none off; 1–1.64× | — |
| Mattress | 2.0 % off, 152 of 588; up to 7× | none off; 1–1.64× | — |
| Round chair leg | 7.9 % off, 4 of 96 | none off; 1–1.26× | exact |
| Square table top | exact | exact | — |

- It hides well today: it's a thin line at rounded corners, on a faint weave. It would show once **wood gets rounded edges** (#145) or on crowned cushions (#155), where more triangles curve.
- Fix: work out one normal per triangle (the cross product of its sides) and pass it for all three vertices. `boxUv` itself doesn't change. `RoundedBoxGeometry` and `ExtrudeGeometry` are already non-indexed, so each triangle owns its vertices. An indexed cylinder needs `toNonIndexed()` first, or arc-length coordinates.
- Up to 1.64× at 45° on a round edge is the normal limit of box projection, and it is confined to the edge.
- Test to add: for every template, no triangle's pattern scale is below 0.5 or above 2.

An own indexed generator for crowned cushions (planned in [soft-cushions-and-upholstery.md](soft-cushions-and-upholstery.md)) shares vertices between triangles, so it can't use this. It should write its own cm coordinates, one patch per face, with the seam's vertices doubled.

### A grey map darkens the chosen colour

The map multiplies the item's colour, so its average brightness matters. Averages in linear light, where the multiplying happens:

| Pattern | Average | Effect |
|---|---|---|
| #253's wood (greys from about 183 to 245) | ≈ 0.76 | wood reads about 24 % darker than the colour picked |
| Test grain, contrast 15 % | 0.83 | |
| Test grain, contrast 25 % | 0.72 | |
| Test grain, contrast 40 % | 0.59 | |

A colour matched to a product should look like that product. Options, best first:

1. Start the base at 255 and keep the dark lines thin, so most pixels stay white. Aim for an average of at least 0.9.
2. Divide the material colour by the map's average. Watch the clash tint: it stores the colour with `getHex()`, which cuts off anything over 1, so pale woods would change after a clash.

### Identical parts get identical grain

Coordinates start at each part's centre, so all four legs, both wardrobe doors and every shelf show the same grain, in the same place. Real boards differ, and copies side by side look like a stamp. Add an offset per part to `u` and `v`, worked out from its index in the item (for example `u + 37 · i`, `v + 11 · i` cm). It costs nothing, the pattern still tiles, and it stays the same on every redraw.

### Cost, measured

- A 512 × 512 wood canvas with three noise lookups per pixel takes about 23–26 ms in Node on this PC. Earlier notes guessed "a few ms". Tablets will be slower, so draw it while the view first loads, never in the middle of a drag. 256 × 512 (along × across) halves it, as grain changes slowly along the board.
- The wrapped-noise grain does tile: the step across the canvas edge is no bigger than between neighbouring pixels inside it, in both directions.

### Order of work now

1. After #253: face normals for the coordinates, a lighter wood base, and an offset per part. One small issue, best **before** #145 rounds the wooden parts.
2. Anisotropy, which #253 left out on purpose, with the tablet work in [performance-on-tablets.md](performance-on-tablets.md).
3. Tiled walls.

Not filed: the drawing cap of 3 is full (#145, #155, #247), and #253 is still open.

## Revisit 2026-12-21

No app change since the last revisit: `Part` has no finish or grain, `src/scene/items.ts` still makes a `MeshStandardMaterial` per part with no map, and `floor-textures.ts` is unchanged (still no `anisotropy`). three.js is `^0.187.0`. New findings this round:

### Name clash: "finish" is taken

`src/model/finishes.ts` and the spec already use **finish** for a room's floor material and wall colours (`Finishes`, `RoomFinish`, `floorOf`). A `finish` field on `Part` would mean something else in the same codebase. Use **`surface`** on `Part` instead (`'wood' | 'fabric' | 'metal' | 'plain'`), and keep "finish" for rooms. The rest of these notes still say "finish" for the idea; the code name should be `surface`.

### Spec wording to settle

`docs/spec.md` lists "textures" under "Out of scope for v1", while "The soft architectural look" asks for "matte materials with code-made textures". Read together, the out-of-scope entry most likely means textures taken from shops or photos, not code-made patterns, and floors already have code-made patterns. A builder working a texture issue could still read it as a blocker. Whoever files the first texture issue should quote the "soft architectural look" line in it.

### Cylinders need their own UVs, not box projection

| Part | Today | Box projection by normal | Cylindrical UVs in cm |
|---|---|---|---|
| Round leg, `CylinderGeometry(0.5, 0.5, 1)` then `scale()` | 0–1 around and along: a 4 cm leg and a 40 cm column show the same pattern, stretched | seams every 90° where the main axis flips; the grain jumps at each seam | `u` = angle × radius (arc length in cm), `v` = height in cm: the grain runs along the leg with one seam at the back |
| Round tabletop (`disc`, axis `z`) | caps are 0–1 across the diameter | caps work (they're flat); the rim gets the 90° seams | caps: plan `x`, `z` in cm; rim: arc length × thickness |
| Lathe bases (planned, [legs-and-frames.md](legs-and-frames.md)) | `LatheGeometry` gives `u` 0–1 around, `v` 0–1 along the profile | same seams | `u` = angle × the point's radius, `v` = distance along the profile in cm |

So the pure helper is two functions, both in the model and unit-tested: `boxUv(position, normal, grain)` for boxes and rounded boxes, and `cylinderUv(position, axis)` for the sides of cylinders and lathes (caps use `boxUv`). The scene picks one by `part.shape`. Because `partGeometry` bakes the size in with `geometry.scale(...)`, positions are already in cm when the UVs are written: no extra step.

Oval cylinders (`width` ≠ `depth`): arc length varies around the ellipse. Using angle × the average radius stretches the pattern by at most (larger / smaller diameter) on the long side, which is fine for legs; don't integrate the ellipse.

### Making a canvas pattern tile without a seam

The floor patterns tile because they're lines on a grid. Wood grain and fabric need noise, and noise only tiles if it wraps:

- **Value noise on a wrapped lattice:** random values on an N × N grid, read with `i % N`, blended between the four neighbours. It tiles by construction and is ~20 lines with the seeded random the concrete pattern already uses.
- **Wood grain from it:** lines along `u` (`sin(v × lines + noise(u, v) × warp)`), with the noise lattice coarse along `u` (2–4 cells per 100 cm) and finer across, so the lines wobble slowly along the board. Write it into an `ImageData` once; the canvas is grey and the item colour tints it, as floors do.
- **Simplex noise on a torus** (4D) also tiles and looks more natural, but needs a noise library or ~100 lines; not worth it for grain seen from across a room.
- Keep the pattern's grain axis exactly horizontal on the canvas, so `repeat` along `u` and `v` can differ (100 cm along the grain, 30 cm across) without a seam.

Cost: one 512 × 512 pass in JavaScript is about 260 000 pixels, a few ms once at start; draw it on first use, as `floorTexture` does.

### Bump map or normal map for fabric

| | `bumpMap` (grey height) | `normalMap` |
|---|---|---|
| Made in code | draw the weave in greys, done | needs a height-to-normal pass on the canvas (a few lines more) |
| Shader cost | a few texture reads per pixel to find the slope from screen-space derivatives | one texture read; three.js builds the tangent frame from derivatives when the geometry has no tangents |
| Scale | since r158 `bumpScale` no longer changes with the texture's UV repeat, so one value works at any `repeat` | `normalScale` |

No measured comparison on tablets was found. Start with `bumpMap` (simplest, and the weave is faint from across a room); switch to a canvas-made normal map only if the frame-time count on the test hook ([performance-on-tablets.md](performance-on-tablets.md)) shows fabric-heavy rooms are slow. Never set both on one material. On the lighter tablet tier, drop the fabric bump and keep the roughness: roughness is free and carries most of the look.

### Geometry is rebuilt, not cached

`partGeometry` makes a new geometry for every part on every rebuild; there's no cache yet. Writing UVs costs one loop over the vertices (~100–1 600 per part), so it's cheap even uncached, but the geometry cache planned in [rounded-and-bevelled-boxes.md](rounded-and-bevelled-boxes.md) should key on shape, size, radius and grain, so UVs are written once per distinct part.

### Order of work (unchanged, refined)

1. **cm UVs for every part:** `boxUv` and `cylinderUv` in the model, written into every part's geometry. Nothing visible; unblocks finishes and the merge by shade.
2. **Surfaces on toolkit pieces:** `surface` and `grain` on `Part`, roughness per surface (wood 0.7, fabric 0.95, metal 0.4 with metalness 0.8), then a wrapped-noise wood map and a fabric bump map; anisotropy (capped at 4) on these and on floors.
3. **Tiled walls** later, once walls carry a material.

Still not filed: the drawing issue cap of 3 is full (#145, #146, #155).

### Sources (this round)

- [Warping when applying texture to a cylinder, three.js forum](https://discourse.threejs.org/t/warping-when-applying-texture-to-a-cylinder/496) and [How can I get a cylindrical texture?, three.js forum](https://discourse.threejs.org/t/how-can-i-get-a-cylindrical-texture/3544): cylinder UVs are 0–1 around and along
- [How do I repeat texture with fixed size?, three.js forum](https://discourse.threejs.org/t/how-do-i-repeat-texture-with-fixed-size/9158): UVs from positions instead of per-mesh `repeat`
- [Noise, Matt's graphics tutorials](https://invisiblewater.github.io/MattGraphicsTutorials/textures/noise.html): value noise on a lattice wrapped with modulo
- [texture-generator, GitHub](https://github.com/webmemo-code/texture-generator): seamless noise by mapping onto a torus in 4D (reference only)
- [Bump maps tag, three.js forum](https://discourse.threejs.org/tag/bump-maps/335): threads on the r158 change that made bump scale independent of the texture's UV scale
- [If the normal map is set, will the bump map be invalidated?, three.js forum](https://discourse.threejs.org/t/if-the-normal-map-is-set-will-the-bump-map-be-invalidated/28768/2): use one or the other

## Revisit 2026-12-20

What changed since the first round: the drawing toolkit landed (`src/model/toolkit.ts`, #116). Parts now carry `shape`, `size`, `shade` and `radius`, and cushions are rounded boxes. Nothing about textures moved yet.

| Where | Today | What a texture needs |
|---|---|---|
| `Part` in `src/model/toolkit.ts` | no finish, no grain axis | `finish?: 'wood' \| 'fabric' \| 'metal' \| 'plain'` and `grain?: 'x' \| 'y' \| 'z'` on the part; the toolkit sets them (`legs` → wood, grain `y`; `cushion` → fabric; `panel` → wood, grain along the longest side) so templates mostly get them for free |
| `src/scene/items.ts` | a new `MeshStandardMaterial` per part, default roughness 1, metalness 0, no map | a material per finish and colour (or per shade, once parts merge), with the finish's shared texture and roughness |
| `BoxGeometry` / `CylinderGeometry` UVs | 0–1 per face: stretch with size | overwrite the `uv` attribute in cm (box projection), cached with the geometry |
| `RoundedBoxGeometry` UVs | also 0–1 per face (arc length around the round edges, divided by the face's size) | the same overwrite: it's non-indexed and has normals, so project each vertex by its normal's main axis (wrong: use the triangle's face normal, see the 2026-12-23 revisit). Seams fall on the round edges, where they don't show |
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
| Box-projected UVs in cm | after building a part's geometry, set each vertex's UV from its position on the face's two axes, in cm (for a box face facing ±X, `u = z`, `v = y`); `texture.repeat = 1 / patternCm` | a loop over the vertices once per geometry, cached with it | the key to no stretching: a 200 cm table top shows twice the grain of a 100 cm one. Works for rounded boxes too (project by the triangle's face normal, see the 2026-12-23 revisit) |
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

1 and 2 are covered by #118 (PR #253).

4. **Truer wood**: a wood map that doesn't darken the colour, and different grain on identical parts. (Coordinates by face are done for boxes; round legs are in #273.)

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
- [Performance on mobile devices, three.js forum](https://discourse.threejs.org/t/problems-with-performance-on-mobile-devices/23734.md), [How to increase MaxAnisotropy? (reply), three.js forum](https://discourse.threejs.org/t/how-to-increase-maxanisotropy/252/3): threads on the cost of anisotropy, read as search summaries
- [EXT_texture_filter_anisotropic, MDN](https://developer.mozilla.org/docs/Web/API/EXT_texture_filter_anisotropic)
