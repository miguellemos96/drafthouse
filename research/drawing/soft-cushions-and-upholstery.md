# Soft cushions and upholstery

Researched 2026-12-19, revisited 2026-12-20, twice on 2026-12-21, twice on 2026-12-23, on 2026-12-26, on 2027-01-01 and on 2027-01-02. **Building #155? Start with "Styles check, 2027-01-01": #119 changed what is left to do. Then read "Revisit, 2026-12-23" for the crown's shape and normals.** **Drawing a bed? See "Bed check, 2027-01-02".** Builds on [rounded-and-bevelled-boxes.md](rounded-and-bevelled-boxes.md).

## How the app draws today

- `src/model/sofas.ts`: a sofa is a set of solid boxes. Each seat is one block from the floor to the seat height, the back is a block on top of it at the rear, and the arms are blocks. There are no separate cushions, no crown and no seams.
- Rounding is filed as #145 (rounded and chamfered edges) on top of the toolkit (#116). On their own, rounded edges make a cushion look like a soft brick, not a cushion.

### Revisit, 2026-12-20

The toolkit (#116) has landed. What changed, and what it means for #155:

| Now | Where | What it means |
|---|---|---|
| `cushion(x0, x1, y0, y1, z0, z1, shade)` is a rounded box with one fixed `CUSHION_RADIUS = 5` | `src/model/toolkit.ts` | seat, back, arms and the mattress all share one radius. #155 needs a radius per use (seat 4, back 6, arms and base smaller), so the radius should become an optional argument with 5 as the default, keeping today's tests |
| The seat is still one 0 → `seatHeight` block per seat area (a 42–45 cm tall rounded box) | `src/model/sofas.ts` `sofaParts` | the base/cushion split in #155 is the change that shows most; the base should use a small radius (1–2), not 5 |
| Rounded parts use `RoundedBoxGeometry` with `ROUND_SEGMENTS = 3` | `src/scene/items.ts` | see below: this geometry can't carry a crown |
| Corner sofas have two seat blocks and two back blocks meeting at the corner | `sofaParts` corner branch | the corner square is one cushion of its own (about `depth − back` square), never split; the cushions along each side are counted from that side's free length |

#### Why `RoundedBoxGeometry` can't be crowned

Read from the three.js source: it builds a unit `BoxGeometry` with `2·segments + 1` segments per axis, snaps each vertex to an inner box (the size minus the radius) and pushes it out along a normal by the radius. Only the single middle segment of each axis is flat, so each flat face is one big quad, whatever `segments` is. It then calls `toNonIndexed()`, so vertices are not shared. Moving vertices on that face gives nothing to bend. At `segments = 3`: 7 per axis, 6 × 7 × 7 × 2 = 588 triangles per part.

#### Recommended: one own generator for rounded and crowned boxes

Same idea as the addon, but with separate counts for the arc and the flat part:

1. Make a grid along each axis: `arc` steps across the radius on each side, `flat` steps across the flat part. Place grid lines in cm, so the flat steps are even and the arc steps follow the angle.
2. For each vertex on the box's surface, take the inner box (half sizes minus `r`). The normal is the direction from the nearest point of the inner box to the vertex; the position is that point plus `normal · r`.
3. For the crowned face, add `crownOffset(u, v, crown) · faceNormal`, with `u`, `v` from −1 to 1 across the flat part only. The arcs don't move, so the edge radius stays.
4. Build it indexed, with vertices shared along the face seams, then `computeVertexNormals()` once. Shared vertices close the gaps, and an indexed result also fixes the merge problem in the rounded-boxes notes (no un-indexing of other parts needed).

| Choice | Triangles per cushion | Notes |
|---|---|---|
| `arc 3`, `flat 1` (like today) | ≈ 600 | uncrowned arms, bases, mattresses |
| `arc 3`, `flat 8` along the crowned face's two axes, `flat 1` along the third | ≈ 1 600 | enough for a 2–3 cm crown to read at the silhouette; the four side faces share those steps along their edges, so seams stay shared |
| `arc 3`, `flat 12` on every axis | ≈ 3 900 | not needed: only the crowned face bulges |

Per sofa (3 seat + 3 back cushions + base + 2 arms) that is ≈ 11 500 triangles: fine on a tablet once parts are merged by shade (see [performance-on-tablets.md](performance-on-tablets.md)). Cache by width, height, depth, radius and crown, rounded to the cm.

#### Cushion count from the width

Use the `modules` helper from [drawing-at-any-size.md](drawing-at-any-size.md): seat cushions = `round(free width / 65)`, at least 1, each 55–75 cm; gaps of 0.75 cm come out of the free width. Back cushions follow the seat count, so seams line up. The chaise is one long seat cushion; its back cushion is over the main seat only.

### Revisit, 2026-12-21: fabric shading

No change to the drawing code since the last revisit: `cushion` still has one `CUSHION_RADIUS = 5`, `src/scene/items.ts` still uses `RoundedBoxGeometry` with `ROUND_SEGMENTS = 3`, and #145 and #155 are both open with no PR. three.js is `^0.187.0`. The new question this round: what makes fabric *shade* like fabric, at tablet cost.

| Technique | What it does | Cost | Verdict |
|---|---|---|---|
| `MeshPhysicalMaterial` with `sheen` | a soft rim of light at grazing angles, the velvet and microfibre look | the most expensive three.js material per pixel; sheen, like each physical feature, adds cost only once turned on. Sheen needs `sheen > 0` **and** a non-black `sheenColor` (default black), `sheenRoughness` defaults to 1 | later, and only on a desktop tier. Upholstery covers a large share of the screen, so per-pixel cost matters most there. The docs advise an environment map with this material, which [warm-interior-lighting.md](warm-interior-lighting.md) already plans |
| Higher `roughness` on fabric (`MeshStandardMaterial`) | kills the plastic highlight a default standard material gives a sofa | free | do first. A `finish` on `Part` is already recommended in [code-made-textures.md](code-made-textures.md): fabric → roughness ≈ 0.9, metalness 0 |
| Baked darkening at the cushion seams | vertex colours darker within a few cm of the bottom face and of the gaps between cushions | free at draw time; one loop when the geometry is built and cached | good fit for the own crowned-box generator in #155, since it owns the vertices. Same idea as the baked vertex AO in [soft-shadows-and-ambient-occlusion.md](soft-shadows-and-ambient-occlusion.md) |
| Fabric bump map | a small tiling weave | one shared canvas texture | already the plan in code-made-textures.md |

#### Materials: one per part today

`partMesh` makes a new `MeshStandardMaterial` for every part of every item. A 3-seat sofa after #155 has about 9 parts, so 9 materials that are identical except for the shade. Sharing doesn't cut draw calls by itself, but fewer materials means less per-frame state switching and less JS work on first draw ([forum](https://discourse.threejs.org/t/cost-of-not-reusing-materials/18683)). `tintClash` sets the colour on each part's material, so materials can't be shared across items, but they can be shared **within one item by shade**: build one material per distinct `shade` in `buildItem`. That is the same grouping as merging parts by shade in [performance-on-tablets.md](performance-on-tablets.md), so do it as part of that merge rather than as its own issue.

#### For #155

- Give the cushion and base a fabric finish (rough, no metal), not the default roughness.
- Bake seam darkening into the generator's vertex colours, opt-in per part, so non-cushion parts stay unchanged.
- No sheen yet; record it as a desktop-only option alongside the lighting tiers.

### Revisit, 2026-12-21 evening: cushions under the new shadows

No change to cushions themselves: `cushion` still uses one `CUSHION_RADIUS = 5`, `partGeometry` still uses `RoundedBoxGeometry` (3 segments), and #145 and #155 are open with no PR (#155 is blocked by #145). What did change is the lighting: #117 landed soft shadows, and #240 added outline choice for tables and rugs (no effect on cushions).

| Now (after #117) | Where | What it means for cushions |
|---|---|---|
| Every item part has `castShadow` and `receiveShadow` on | `src/scene/items.ts` `partMesh` | each new cushion is one more draw in the shadow pass, but only when the shadow is redrawn (`sun.shadow.autoUpdate = false`), never on a camera move. 6 more parts per 3-seat sofa is fine |
| One sun shadow map over the whole plan, 2048 (high) or 1024 (low), `PCFShadowMap`, `radius 6`, `intensity 0.5` | `src/scene/lights.ts`, `src/model/lighting.ts` `QUALITY`, `shadowFrame` | a 10 × 8 m flat gives a frame ≈ 1 300 cm wide, so one texel is ≈ 0.65 cm (high) to ≈ 1.3 cm (low), blurred over several texels. A 0.75 cm gap between cushions is below that: **the sun will never darken cushion seams**. Baked seam darkening is still needed |
| `normalBias = 1` cm, `bias = −0.0005` | `lights.ts` | a crowned face with smooth normals is curved, the classic place for shadow acne. 1 cm along the normal should cover a 2–3 cm crown; check the e2e screenshot for stripes on cushion tops, and raise the normal bias before adding triangles |
| The back casts a soft shadow onto the seat | sun at (−300, 800, 500) | a free, blurred crease where the back meets the seat, on some sofa turns only. Don't rely on it: bake the crease darkening too |
| Floor contact patches under each item | `src/scene/soft-light.ts` | already darken the floor under a sofa; nothing to add for cushions |
| `NeutralToneMapping` on | `src/main.ts` | baked darkening is applied before tone mapping, so keep it mild (see below) or it reads as dirt |

#### Correction: fabric roughness

The earlier revisit said a default standard material gives a sofa a "plastic highlight". It doesn't: `MeshStandardMaterial` defaults are `roughness = 1` and `metalness = 0` ([docs](https://threejs.org/docs/pages/MeshStandardMaterial.html)), and `partMesh` sets neither. Fabric is already fully rough. A `surface` field still matters for wood and metal (lower roughness), not for upholstery.

#### Seam darkening: vertex colours, not an AO map

| Way | What it darkens | Cost | Verdict |
|---|---|---|---|
| Vertex colours (`color` attribute, `vertexColors: true`) | everything: sun, window spots and sky | one loop when the cached geometry is built; no texture, no UVs | use this. The material's `color` multiplies the vertex colour, so `tintClash` (which sets `material.color`) keeps working |
| `aoMap` | ambient (sky) light only, per the docs | needs a texture and a UV layout per cushion size | skip: a texture per size breaks the geometry cache, and the sky is only part of the light |

Rule, in the model so it can be tested: darkness at a vertex = `max(0, 1 − d / reach) · strength`, where `d` is the distance in cm to the nearest seam (the bottom face, a side touching another cushion, or the back/seat crease). Real sizes: `reach` 3–5 cm (default 4), `strength` 0.15–0.25 (default 0.2). Both stay the same at any cushion width. Vertex colour = `1 − darkness` on all three channels. Parts without seams get no `color` attribute and no `vertexColors`, so they're unchanged.

#### For #155 (unchanged scope)

- No sun-shadow work is needed: cushions get shadows through `partMesh` like every part.
- Add seam darkening as above; it stays in #155's generator, so it is not a new issue.
- Check the screenshot for acne on crowned faces.

### Revisit, 2026-12-23: a crowned cushion, prototyped

A throwaway generator was built and measured in Node: vertices from a grid per face, exact normals, crown on the top face. It was not rendered. #145 has an open PR (#267); #155 is still blocked by it.

#### Corrections for #155

| The sketch or issue says | Measured | Do instead |
|---|---|---|
| Crown only the flat part, so the edge radius is kept | The crown starts at a slope while the round edge ends level, so the surface turns back up where they meet: 8° on a 65 cm seat (crown 2, radius 4), 20° on a 65 × 45 back (crown 3, radius 6). That risks a visible crease around the cushion | Measure `u` and `v` across the **whole** width, edges included, and lift every vertex of the upper half. No upward turn across the middle in any case tried. The edge keeps its radius to within about 9° of slope |
| Recompute normals on shared vertices | Not needed, and it fights the texture coordinates, which need each face's vertices kept apart | Exact normals (below). Neighbouring faces then agree without sharing vertices |
| 8 steps across the crowned face (≈ 1 600 triangles) | 4 steps give 960 triangles and 594 vertices; 8 give 1 568 and 930. With 4, the facets are at most 0.13 cm off a 2 cm crown and 0.19 cm off a 3 cm one | Start with 4. A sofa with 6 cushions, a base and 2 arms is then about 7 500 triangles, not 11 500 |
| Crown added on top of the size | The part would be taller than its size. #267 tests that every template part is drawn exactly at its size, and the seat's top must stay at `seatHeight` | Take the crown out of the thickness: body = thickness − crown, and the peak is at the part's top |

Building one takes about 70–110 µs with no caching. The plain rounded box from three.js takes about 250 µs at the same 3 segments.

#### The shape and its normal

```ts
// (x, y, z) and normal n on the rounded box; halfW and halfD are half the whole size, edges included.
const u = x / halfW, v = z / halfD
y += crown * (1 - u * u) * (1 - v * v)          // the model's crownOffset
const slopeX = (-2 * crown * u * (1 - v * v)) / halfW
const slopeZ = (-2 * crown * v * (1 - u * u)) / halfD
n = normalize(n.x - slopeX * n.y, n.y, n.z - slopeZ * n.y)
```

- `crownOffset` stays as #155 defines it: zero on the edges, `crown` at the centre.
- A back cushion is the same with the crown along +Z instead of +Y.
- Work out texture coordinates from the uncrowned box. #267's `sharpPoint` expects the rounded box's own normals.

#### Traps found while building it

| Trap | What happens | Rule |
|---|---|---|
| Radius larger than half the body | A 14 cm seat with a 3 cm crown leaves an 11 cm body; radius 6 turns it inside out | Cap the radius after taking the crown out |
| Radius exactly half the body | The upper and lower halves start at the same height, so a test on height (`y > 0`) finds no upper half and the crown vanishes | Pick the upper half by which side of the grid the vertex is on |
| Fold tests at the corners | The uncrowned box also shows folds of up to 9° between corner triangles | Test the profile across the middle, not every pair of triangles |

Good unit tests: the bounding box equals the part's size, the profile across the middle never turns back up, and no triangle faces inward, each at radius = half the body too.

#### Fit with the rounded-box table

The "Rounded box from a table" in [rounded-and-bevelled-boxes.md](rounded-and-bevelled-boxes.md) is the same generator with 1 flat step and no crown. Build one function with `flat` and `crown` options, inside #155, rather than two. If #155 does that, the table needs no issue of its own.

#### Issues

None filed: the `drawing` label is at its cap (#145, #155, #247), and all of this belongs in #155.

### Evening check, 2026-12-23: crowned cushions seen in the app

The generator from the last revisit was drawn in the app on `main` (`213ab64`), high quality: a 235 × 90 × 85 cm straight sofa with a base, a back frame, two arms, and three seat and three back cushions, in a dark and a light fabric. Judged from screenshots on a desktop PC. #155 is parked: its split needs 7 existing tests changed, which is the owner's call.

| Question | Seen | For #155 |
|---|---|---|
| What changes the look most? | The split. Without any crown, the sofa already reads as a sofa and not as blocks | If #155 is cut down, keep the split and drop the rest |
| What does the crown add? | A soft change of shade across each back cushion. On the seats it is faint | Keep it: 3 cm on backs, 2 cm on seats |
| Crown the whole face or only the flat part? | Flat part only: backs show dark, dished patches. Whole face: smooth | Whole face. The measured upward turn does show |
| 4 or 8 steps? | Only 82 of 921 600 pixels differ by more than 8 levels (of 255) | 4 steps |
| Stripes (shadow acne) on crowned faces? | None in either fabric, with today's `normalBias` of 1 cm. Low quality wasn't tried | No light change needed |
| Baked seam darkening (4 cm reach, 20 %)? | Hardly visible: at most 14 levels on the dark fabric and 20 on the light one. The round edges and the gaps already read as dark lines | **Drop it from #155** (corrects our advice). It saves the vertex colours and their rule |

#### Cost of one sofa

| | Today | Split and crowned |
|---|---|---|
| Parts (draw calls, before shadows) | 4 | 10 |
| Triangles | 1 488 | 8 112 |
| Vertices | 4 464 | 5 100 |
| Building the geometry | not measured | under 1 ms |

The draw calls are the real cost: 6 more per sofa, and again in the shadow pass when it is redrawn. All ten parts share one shade and fabric, so merging parts (see [performance-on-tablets.md](performance-on-tablets.md)) brings them back to one.

#### Layout that worked

- Base: floor to `seatHeight − 14`, full depth, 1 cm back from the cushions' front, radius 1.5. Its top edge catches the light as a thin pale line under the cushions.
- Seat cushions: from the front of the back to the sofa's front, not under the back.
- Back: a 6 cm frame, 3 cm lower than the cushions, with the cushions in front of it from the seat height up.
- Every part measured exactly its part's size, with the crown taken out of the thickness.

Not tried: chaise and corner layouts, armchairs, piping.

#### Issues

None filed: the `drawing` label is at its cap (#155, #247, #284).

### Layout check, 2026-12-26: chaise, corner and armchair

The owner has now approved the test changes for #155, so it can be built. The last check only tried a straight sofa. This one drew an armchair, a 280 × 163 chaise sofa and a 260 × 220 corner sofa in the app, split and crowned, and compared them with today's blocks. All three read as upholstery, with no holes at the corner. Judged from screenshots on a desktop PC, high quality.

#### Rules that worked

| Piece | Rule |
|---|---|
| Seat cushion | 14 cm thick, at most half the seat height. Its top is at `seatHeight` |
| **Seat cushions run under the back cushions, up to the frame** | **Corrects "not under the back" in the last check.** Stopping at the back cushion's front leaves a hollow you can see into on the armchair and the chaise |
| Back cushion | thickness = `depth − seatDepth − 6`, kept between 12 and 22; the frame gets the rest. Its front stays at `seatDepth`, so the measurement is still right. A default sofa has a 20 cm back: 14 cushion, 6 frame |
| Thin or low backs | Under 18 cm deep, or less than 18 cm above the seat: one padded back, as today |
| Count | `modules(free width, 65, 1, 16, 0.75)`. Back cushions use the same pieces, so the seams line up |
| Chaise | One long seat cushion and one back cushion of its own. The main seat is counted from the chaise's edge to the arm |
| Corner | One corner cushion as deep as the seat both ways. Each side is counted from it to its arm |
| Corner back | The main back's cushion runs to the side's frame, and the side's first cushion starts in front of it. Ending both at the seat would leave a square hole behind them |
| Leftover of 35 cm or less beside the corner | Joins the corner cushion, instead of becoming a sliver |
| Crown direction | Up on seats, towards the room on backs: +Z on the main back, ±X on a corner's side. `mirrorX` only moves centres, so it must flip this too |

#### Sizes it gives

| Sofa | Seat cushion widths (cm) | Parts now → split |
|---|---|---|
| Armchair 80 | 56 | 4 → 6 |
| 140 / 160 / 180 | 2 × 50 / 60 / 70 | 4 → 8 |
| 210 / 235 / 260 | 3 × 56 / 65 / 73 | 4 → 10 |
| 300 | 4 × 64 | 4 → 12 |
| Chaise 280 × 163 | 66 (chaise), 3 × 55 | 5 → 13 |
| Corner 260 × 220 | corner, 2 × 72, 2 × 52 | 6 → 17 |
| Corner 210 × 200 | corner, 94, 84 | 6 → 13 |

- **#155's "55–75 cm wide each" can't hold at every width.** A 140 cm sofa gets two of 50, and a short corner side gets one of 94. Test the count, not the range.
- **A corner sofa goes from 6 to 17 draw calls**, and again when shadows are redrawn. All parts share one shade and fabric, so merging brings it back to 1. That makes merging the next step after #155 and #295.

#### Checked in Node

85 694 valid combinations of layout, size and measurements: every part stays inside the sofa's box, seat tops are at `seatHeight`, and no two parts overlap. The exception is tiny corner sofas with no room for a seat, such as 40 × 41 cm with a 5 cm seat depth and 15 cm arms. Keep today's blocks when the corner cushion would be empty.

Not tried: piping, low quality, or a real tablet.

#### Issues

None filed: the `drawing` label is at its cap (#155, #295, #311), and all of this belongs in #155.

### Styles check, 2027-01-01: crowns on the new sofa styles

#119 landed after the last check: classic, scandi and chaise sofas already have a base with separate seat cushions, and scandi and chaise have loose back cushions. The modern sofa is still blocks. A prototype on `main` (`e64b59a`) added crowns to every style, in straight, chaise and corner layouts. Judged from screenshots on a desktop PC with software rendering; no new web reading.

#### What is left of #155

| Step | Existing tests that fail (905 in `src/model` and `src/scene`) |
|---|---|
| 1. Crowned cushions on classic, scandi and chaise, with seats running under loose backs | **0** |
| 2. Split the modern sofa too | 11, in `items`, `edges`, `placement`, `sofas`, `styles`, `templates` and `toolkit` tests. #155 has `tests-change-approved` |

- **The modern split is now one entry in `LOOKS`** (`src/model/sofas.ts`), plus a `'none'` stand. `sofaPlan` already handles the chaise, the corner and the cushion counts, so the layout rules in the last check need no code of their own. **Except on corner sofas** (found 2027-01-02): the backs are counted apart from the seats there, so their seams miss by up to 39 cm. See "Revisit 7" in [drawing-at-any-size.md](drawing-at-any-size.md) for the fix.
- Values tried, and they look right: lift 0, module 65, seat cushion 14 thick with radius 4, arm radius 5, loose back with a 6 cm board, drop 3, radius 6.
- The armchair uses the same function as the sofa, so it changes too. It wasn't drawn this time.

#### A hollow that is in the app today

Scandi and chaise seat cushions stop at the front of the back cushions. Nothing fills the space behind them, so a dark slot shows under the back cushions. It is clearest on scandi, in every layout. A crown makes it worse, because it lowers the seat cushion's rear edge.

Fix: run the seat cushions under the back cushions, up to the board. Only looks with `looseBack` need it; classic has a full back.

| Run in `sofaPlan` | Change |
|---|---|
| Any seat that starts at `seatBack` | `z0` becomes `rear + board` |
| Corner: the corner seat and the second side's seats | `x0` also becomes `left + board` |

Seat tops stay at the seat height, and the slot is gone in all three layouts.

#### What was tried

| Question | Seen | Do |
|---|---|---|
| Crown 2 on seats, 3 on backs? | Backs get a soft change of shade. Seats change little | Keep both |
| Which way do backs crown? | +Z on the main back, +X on a corner's side. `mirrorX` must turn +X into −X | Store the face on the part |
| Piping (0.5 cm cord, top seam, classic seats) | A thin line close up; not noticeable across a room | Leave it out of the first version |
| Low quality (1 024 shadow map)? | No stripes on crowned faces | No light change needed |

#### Cost

Default measurements; straight is 210 cm wide, the others 250. Crowned parts are indexed, so vertices drop even though triangles rise.

| Sofa | Parts | Triangles | Vertices |
|---|---|---|---|
| Classic, straight | 13 → 13 | 3 540 → 4 656 | 9 780 → 6 270 |
| Scandi, straight | 14 → 14 | 5 112 → 7 344 | 14 776 → 7 756 |
| Scandi, corner | 22 → 22 | 8 256 → 11 976 | 23 928 → 12 228 |
| Chaise, chaise layout | 13 → 13 | 5 052 → 7 284 | 15 132 → 8 112 |
| Modern, straight (split) | 4 → 10 | 1 488 → 6 960 | 4 464 → 7 164 |
| Modern, corner (split) | 6 → 16 | 2 376 → 11 400 | 7 128 → 11 340 |

- Crowns add no draw calls. Only the modern split does.
- Piping adds 240 triangles per cushion.

#### Building it

- `Part` needs the crown's size and its face. The prototype builds the cushion with the crown up, then turns it, so there is one shape to test.
- `writeSurfaceUvs` reads a rounded part's vertices three at a time, which is wrong for an indexed shape. The prototype wrote its own, from the uncrowned box. #295 has to solve the same thing, so build on it if it has landed.
- Checked in Node: 148 crowned parts are exactly their part's size and centred, and no triangle faces inward. In 2 880 combinations of style, layout and size, every part stays inside the sofa's box. Loose backs get as thin as 9 cm there, so the cap of a quarter of the thickness matters.

Not tried: armchairs, a real tablet, and frame times.

#### Issues

None filed: the `drawing` label is at its cap (#155, #295, #311). The hollow belongs in #155. If #155 is closed without it, file it on its own.

### Bed check, 2027-01-02: pillows and a duvet

The cushions here were all for sofas. The bed is still a bare mattress on a box, and [bedroom.md](../catalog/bedroom.md) asks for a duvet and pillows in #121 without saying how to draw them. Four versions were drawn in the app on `main` (`47a1d10`), as a 160 and a 90 cm bed. Judged from screenshots on a desktop PC with software rendering. Two web searches found no ready method for either shape, so this rests on the prototype.

| Version | Seen |
|---|---|
| Today | Reads as a block on a box |
| Pillows and duvet as today's rounded cushions | Already reads as a bed, but the pillows look like foam blocks |
| Shaped pillows, and a duvet with folds and puffs | The pillows look right. The folds hardly show, even close up, and the wavy hem looks like a mistake |
| **Shaped pillows, plain duvet hanging over the base, top folded back** | **Best: a made bed at a glance** |

**Draw a new shape for the pillow only.** The duvet is two of today's rounded boxes. Don't build folds.

#### The pillow

Two sheets that share their rim, on a grid of 10 × 10 steps. 400 triangles, 202 vertices, indexed, about 0.1 ms to build.

```ts
const at = (i) => Math.sin(((2 * i) / steps - 1) * (Math.PI / 2)) // steps crowd toward the rim
const puff = ((1 - u * u) * (1 - v * v)) ** 0.4
x = u * (width / 2 - pinch * (1 - v * v))   // the sides pull in between the corners
z = v * (depth / 2 - pinch * (1 - u * u))
y = puff * height * (top ? 0.75 : -0.25)    // a flatter underside, so it sits on the mattress
```

- `pinch` is 3 cm, at most 5 % of a side. The corners stay at the part's full width and depth.
- Then centre it on its height. Every pillow measured exactly its part's size.
- `computeVertexNormals()` works, since the sheets share their rim. It rounds the seam slightly. At the corner tips, 2 of 400 triangles get a normal that faces the wrong way; it can't be seen.
- An even split (0.5 and −0.5) leaves the corners floating 6 cm above the mattress.
- Give it its own `shape`. As a `'box'` without a radius it fails the edge tests.
- It suits scatter cushions on sofas too, but those lean, and a `Part` can't be tilted today.

#### The layout that worked

| Part | Rule (cm) | Shade |
|---|---|---|
| Pillows | `modules(width − 8, 75, 1, 2, 2)`, each at most 85 wide; 43 deep, at most 30 % of the mattress; 12 high, at most the room above the mattress | 0.75 |
| Duvet | the bed's full width, from 4 cm under the pillows' front edge to the foot; top 3 above the mattress; hem 12 below the base's top, at most half the base | 0.55 |
| Fold at the duvet's head | 25 deep, at most 20 % of the duvet; 1.5 higher than the duvet | 0.75 |
| Base | 2 narrower at each side and the foot, so the duvet hangs in front of it and the footprint stays the same | as today |

- **Pillow count:** one up to a 120 cm bed, two from 125. Two are 60–75 wide on 130–160 beds.
- **Small beds:** draw today's bed under 60 wide, 120 deep or 30 high. Without that limit, a 10 cm bed gets parts of negative size.
- **Checked in Node:** in 20 646 sizes from 40 × 60 × 10 to 220 × 230 × 160, every part stays inside the bed's box.
- Bedding takes the bed's colour, made lighter. A bed with its own bedding colour needs the optional `colour` on `Part` from [legs-and-frames.md](legs-and-frames.md).

#### Cost

| Bed | Parts | Triangles | Vertices |
|---|---|---|---|
| 160, today → best | 3 → 7 | 996 → 2 972 | 2 988 → 6 920 |
| 90, today → best | 3 → 6 | 996 → 2 572 | 2 988 → 6 718 |

The extra draw calls are the real cost. Merging parts ([performance-on-tablets.md](performance-on-tablets.md)) takes some back: the pillows and the fold share one shade.

#### Tests

| How it is added | Existing tests that fail (918 in `src/model` and `src/scene`) |
|---|---|
| A second bed style, today's bed staying first | 0, checked with the new bed switched off |
| The default bed | 3: the part count in `templates`, the surfaces list in `surfaces`, and the edge test in `edges`, which a `shape` of its own fixes |

So make it a style. Styles for beds belong to #121, which is waiting on `needs-info`.

Not tried: pillows leaning on the headboard, a real tablet, frame times, low quality, and the fabric texture on the pillow (it needs coordinates from the flat grid, `u` and `v` in cm, not `writeSurfaceUvs`).

#### Issues

None filed: the `drawing` label is at its cap (#155, #295, #311). Issue text, for when a slot frees up:

> **Title:** Draw a made bed: pillows and a duvet
>
> **Research:** research/drawing/soft-cushions-and-upholstery.md
> **What:** Add a pillow piece to the drawing toolkit, and a bed style with pillows and a duvet.
>
> - The toolkit has a `pillow` piece with its own shape. The drawn pillow is exactly its part's size (unit test).
> - The bed has a second style with pillows, a duvet hanging over the base, and its top folded back. Today's bed stays the default.
> - One pillow up to 120 cm wide, two from 125 (unit tests at 90, 120, 140, 160 and 180).
> - Every part stays inside the bed's size from 10 to 400 cm. Under 60 wide, 120 deep or 30 high, the style draws today's bed.
> - sizes: 90–180 wide, 190–210 deep, 80–120 high; default 160 × 210 × 100.
> - The style shows in the catalog and the gallery, and the PR has the e2e screenshot.

## What makes upholstery read as soft

| Cue | What it is | Cheap way to draw it |
|---|---|---|
| Split cushions | the seat and back are separate cushions with small gaps between them, one per seat (about 55–75 cm wide) | more parts, and a 0.5–1 cm gap between them |
| Crown | the top and front of a cushion bulge out in the middle | move the vertices of a subdivided rounded box (see below) |
| Round edges | big radius on the edges | a rounded box, from #145 |
| Piping (welt) | a thin cord along the top and bottom seams | a tube along a rounded-rectangle path, merged into the cushion |
| Base vs cushion | a firm base (frame) with soft cushions on top | split the seat block: base up to about 25 cm below the seat height, then the cushion |
| Tufting | buttons pulling the surface into dimples | dents in the vertices plus a tiny sphere per button (only for classic and chesterfield styles) |

## Techniques

| Technique | What it does | Cost | Notes |
|---|---|---|---|
| Crowned rounded box (CPU) | a rounded box whose flat faces are subdivided into a grid, then pushed out by a bulge that is greatest at the face's centre and zero at its edges; normals recomputed | ≈ 2 000–3 000 triangles per cushion with a 12×12 grid per face; no extra draw calls | the recommended one. Built once per size and kept in the geometry cache |
| Superellipsoid | one parametric formula with "squareness" exponents, from sphere to box | ≈ 2 000 triangles for a 32×32 grid | easy, but the rounding is set by the shape's proportions: scaled to a long, thin cushion, the corners stretch. That breaks the no-stretching rule, so avoid it |
| Vertex-shader displacement | the bulge is done on the GPU in `onBeforeCompile` | same triangles; saves building geometry | normals must also be recomputed in the shader. Only worth it if building geometry becomes slow. Not needed now |
| Normal map only | a fake bulge through shading | 1 texture, no extra triangles | the outline stays a flat box, which gives it away at the silhouette. Use it later for fabric weave, not for shape |
| Piping tube | `TubeGeometry` along a rounded-rectangle `CurvePath`, 6–8 sides | ≈ 600–1 000 triangles per seam | merge it into the cushion with `mergeGeometries` (same material), so it adds no draw call |

### Crowned rounded box: sketch

In the model (pure, tested):

- A `cushion` toolkit part: size, edge radius, `crown` (cm), and `piping: boolean`.
- Rule: the crown is a real size in cm, capped at a quarter of the cushion's thickness. It does not grow with width, so a 3-seat cushion and a 1-seat cushion bulge by the same amount. The seat crown is on the top face. The back crown is on the front face.
- A pure `crownOffset(u, v, crown)` for a point on a face, where `u` and `v` run from −1 to 1. It gives `crown · (1 − u²)(1 − v²)`: zero on the edges and greatest at the centre. Unit test: zero at the edges, `crown` at the centre, symmetric.

In the scene:

- Build the rounded box with an interior grid (the three.js addon leaves each flat face as one big quad, so use our own generator or subdivide).
- Move each vertex on the crowned face along that face's normal by `crownOffset`, with `u` and `v` measured from the flat part of the face, not the whole box, so the rounded edges keep their radius.
- `computeVertexNormals()` after moving vertices. Work on an indexed geometry with shared vertices (`mergeVertices`), or the seams split into gaps.
- Optional piping: a tube following the rounded-rectangle outline at the top and bottom seams, merged in.

## Typical sizes

Estimates from how sofas and armchairs are built. All in cm, real sizes that don't change with the item's size.

| Part | Thickness | Edge radius | Crown | Width |
|---|---|---|---|---|
| Seat cushion | 10–18 (default 14) | 3–6 (default 4) | 1–3 (default 2) | one per seat, 55–75 (default about 65); a bench seat is one cushion for the whole width |
| Back cushion | 12–22 (default 16) | 4–8 (default 6) | 2–5 (default 3) | same split as the seat |
| Scatter cushion | 10–15 thick at the centre, 40–50 square | 5–8 | 3–5 | loose, tilted 10–20° |
| Seat base under the cushions | from the floor to the seat height minus the cushion | 1–2 | none | the full seat width |
| Gap between cushions | 0.5–1 | | | |
| Piping cord | 0.4–0.6 radius | | | top and bottom seams |

Seat height stays the sofa's `seatHeight`: the cushion's top is at the seat height, and the base fills the rest.

## Styles (what to vary per style)

| Style | Cushions |
|---|---|
| Modern | bench seat or few cushions, tight back, small radius (3), low crown (1), no piping |
| Scandi | separate seat cushions, loose back cushions, medium radius (4–5), crown 2, thin legs (see "Legs and frames") |
| Classic | piping, crown 3, rolled arms (rounded boxes with a big radius) |
| Chesterfield | tufted back and arms (dimples plus buttons), arms as high as the back |
| Chaise | the same cushions; the chaise seat is one long cushion |

## Sources

- [Superellipsoid, Wikipedia](https://en.wikipedia.org/wiki/Superellipsoid): shape exponents and why rounding depends on proportions
- [Displaced sphere with a custom material, Codrops](https://tympanus.net/codrops/2024/07/09/creating-an-animated-displaced-sphere-with-a-custom-three-js-material/): moving vertices along normals and recomputing normals
- [Modifying buffer geometry vertices, three.js forum](https://discourse.threejs.org/t/modifying-buffer-geometry-vertices-for-low-poly-randomness/73108): gaps from unshared vertices, and `mergeVertices`
- [Custom parametric geometry, Observable](https://observablehq.com/@jwolondon/three-js-adding-custom-geometry): building a grid and `computeVertexNormals`
- [RoundedBoxGeometry docs, threejs.org](https://threejs.org/docs/pages/RoundedBoxGeometry.html)
- [MeshPhysicalMaterial docs, threejs.org](https://threejs.org/docs/pages/MeshPhysicalMaterial.html): sheen properties and defaults, per-pixel cost
- [MeshPhysicalMaterial cost, three.js forum](https://discourse.threejs.org/t/meshphysicalmaterial-can-i-measure-how-much-more-expensive-it-is/60398): material cost ranking and timing one mesh with a GPU query
- [Cost of not reusing materials, three.js forum](https://discourse.threejs.org/t/cost-of-not-reusing-materials/18683): fewer materials, less setup work
- [LightShadow docs, threejs.org](https://threejs.org/docs/pages/LightShadow.html): `normalBias` against acne, `radius` blur and banding
- [RoundedBoxGeometry source, three.js dev branch](https://github.com/mrdoob/three.js/blob/dev/examples/jsm/geometries/RoundedBoxGeometry.js): `2·segments + 1` steps per axis, one flat step, non-indexed output
- [Transforming normals, Scratchapixel](https://scratchapixel.com/lessons/mathematics-physics-for-computer-graphics/geometry/transforming-normals.html): why a normal needs the inverse transpose, the basis of the exact normal above
