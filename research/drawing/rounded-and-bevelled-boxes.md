# Rounded and bevelled boxes

Researched 2026-12-19. Three.js in the app: `^0.187.0`.

## How the app draws today

- `src/scene/items.ts`: every template part is a plain `BoxGeometry` built at the part's real size, or a unit `CylinderGeometry` scaled to it. One new geometry and one new `MeshStandardMaterial` per part, so one draw call per part.
- `Part.shape` in `src/model/templates.ts` is `'box' | 'cylinder'`. No radius, no bevel: every edge is razor sharp, so faces of the same colour meet with no highlight and furniture reads as "blocks".
- The drawing toolkit (#116) is not built yet. It is where a rounded box belongs.

## Why round edges at all

- A sharp box edge has one normal per face, so light changes in a hard step. A rounded edge has a band of normals between the faces, which catches a thin highlight. That highlight is what makes a cushion read as soft and a cabinet read as made, even at room scale.
- Rounding is the cheapest look upgrade: it needs no textures, no shadows and no extra lights, and it improves every template at once.

## Techniques

| Technique | What it gives | Triangles per box | Draw calls | Fits for |
|---|---|---|---|---|
| `BoxGeometry` (today) | sharp edges | 12 | 1 | floors of drawers, hidden parts |
| `RoundedBoxGeometry` addon, `segments = 1` | a chamfer-like bevel on all 12 edges | 108 | 1 | cabinets, wardrobes, shelves, tabletops seen edge-on |
| `RoundedBoxGeometry`, `segments = 2` | smooth round on all edges | 300 | 1 | arms, backs, headboards |
| `RoundedBoxGeometry`, `segments = 3`–`4` | very soft, pillowy | 588–972 | 1 | seat and back cushions, mattresses, pouffes |
| Rounded-rectangle `Shape` + `ExtrudeGeometry` with a small bevel | corners rounded in plan (big radius) plus a thin edge bevel (small radius) | ≈ 300 for 6 segments per corner and 2 bevel segments | 1 | round-cornered tabletops, rugs, worktops, oval tables |
| Vertex-shader rounding ("cheap round-edged box") | rounding done on the GPU, one shared geometry for any size | as the shared mesh | 1 | only worth it with instancing; not needed now |

Triangle counts: the addon subdivides a box into `S = 2·segments + 1` cuts per side, so `12·S²` triangles. All counts are tiny next to a tablet's budget (hundreds of thousands per frame): a room of 30 items × 8 parts at 300 triangles is 72 000. Draw calls, not triangles, are the cost to watch (see "Performance on tablets").

### `RoundedBoxGeometry` (three/addons)

- `new RoundedBoxGeometry(width, height, depth, segments, radius)`, from `three/addons/geometries/RoundedBoxGeometry.js`. Defaults: `segments = 2`, `radius = 0.1`.
- It clamps the radius to half the smallest side, so a thin panel cannot turn inside out.
- Normals are smooth around the edges and flat on the faces. UVs exist, so code-made textures work on it later.
- A forum report says r178 had a regression in how the size reached the base class; check our version with a unit test that the bounding box equals the part size.
- Must be built **at the part's real size**. Scaling a unit rounded box (as the cylinder code does) stretches the corners into ovals: this is the "no stretching" rule from the spec.

### Rounded rectangle + `ExtrudeGeometry`

- Draw the plan outline with four `absarc` corners on a `THREE.Shape`, extrude it by the thickness, turn it so the extrusion runs up (+Y).
- Bevel options: `bevelThickness` and `bevelSize` set the edge round, `bevelSegments` its smoothness. Keep `bevelSize` ≤ the corner radius, and subtract `2 · bevelThickness` from the extrude depth so the total height stays the part's height.
- `curveSegments` sets how round the plan corners are: 6 is smooth at room scale.
- Side UVs from the default generator are poor; textures on edges will need our own UVs later.

### Chamfer vs round

- Chamfer (1 segment) is two narrow strips per edge with blended normals, not one flat 45° strip (corrected 2026-12-23, see the last check). Reads as "crisp joinery": right for cabinets, carcasses, doors and shelves.
- Round (2+ segments) reads as "soft". Right for upholstery, mattresses and arms.
- A toolkit rounded box can do both with one function: `segments = 1` for a chamfer, more for a round.

## Typical radii

Estimates from how furniture is built, to give each part a sensible default. They are real sizes in cm and stay the same when the item is resized.

| Part | Radius (cm) | Segments |
|---|---|---|
| Cabinet, wardrobe, chest carcass | 0.3–0.5 | 1 |
| Doors and drawer fronts | 0.2–0.4 | 1 |
| Shelf, tabletop edge | 0.3–1 | 1–2 |
| Tabletop corners in plan (rounded-rect tables) | 3–15; oval tables: half the depth | extrude, 6 per corner |
| Sofa or armchair arm | 2–8 | 2 |
| Sofa back frame | 2–5 | 2 |
| Seat and back cushions | 3–8 | 3 |
| Mattress | 4–8 | 3 |
| Headboard (upholstered) | 2–5 | 2 |
| Pouffe, ottoman | 5–10 | 3 |

At a normal camera distance, a radius under about 0.5 cm is smaller than a pixel. It still helps, because the shading band shows, but a minimum visible radius of 0.5 cm for everything is a fair simplification.

## Sketch for the toolkit

In the model (pure, tested):

- `Part` gains an optional `round?: { radius: number; segments: number }` and a new shape `'roundedRect'` for plan-rounded slabs with `cornerRadius`.
- Toolkit helpers like `panel(size, { edge: 'chamfer' })` and `cushion(size)` fill these in from the table above, so templates never pick numbers by hand.
- Rule, tested in the model: the radius is clamped to half the smallest side of the part, and it never changes with the item's size.

In the scene (drawing only):

- `partGeometry` picks `BoxGeometry`, `RoundedBoxGeometry` or the extruded rounded rectangle from the part's description.
- Keep a small cache keyed by `shape|w|h|d|radius|segments` (rounded to 0.1 cm): two chairs of the same size share geometry. Dispose geometry from the cache only when no mesh uses it.
- Share one material per colour and shade instead of one per part, so tinting a clash must clone the material first (or tint by a per-mesh colour attribute).

## Revisit 2026-12-20: after the toolkit (#116, #157)

### Where the app stands now

| Piece | Today | Still missing (see #145, #146) |
|---|---|---|
| `Part.radius` in `src/model/toolkit.ts` | yes, in cm, capped at half the smallest side, tested | segments per part; chamfer vs round |
| `roundedBox` / `cushion` helpers | yes; `cushion` uses `CUSHION_RADIUS = 5` | `arm`, `headboard`, `carcass` defaults from the radius table above |
| Templates using rounding | measured sofas (`src/model/sofas.ts`: seat, back, arms) and the bed's mattress, all via `cushion` | the plain sofa and armchair template, tables, cabinets, doors, shelves, headboard: all sharp `panel`s |
| Scene (`src/scene/items.ts`) | `RoundedBoxGeometry` at real size when `radius` is set | one segment count for all (`ROUND_SEGMENTS = 3`), no geometry cache |

### New findings from reading the addon's source

| Fact | Why it matters |
|---|---|
| The result is **non-indexed**: it calls `toNonIndexed()` and drops the index. | `BoxGeometry` and `CylinderGeometry` are indexed. `BufferGeometryUtils.mergeGeometries` refuses a mix, so the merge-by-shade plan (see "Performance on tablets") must turn every part non-indexed before merging (or merge rounded and sharp parts separately). |
| Vertices: `36 · N²`, with `N = 2·segments + 1`. At `segments = 3` that is 1 764 vertices for 588 triangles. | Three times the vertices of an indexed mesh. Still small, but another reason to use 1 segment for panels (324 vertices) and keep 3 for cushions. |
| `segments = 0` returns a plain 12-triangle box. | A `round: { segments: 0 }` path is free; no special case needed in `partGeometry`. |
| Normals point from an inner core box to each vertex: smooth around edges, flat on faces. | No `computeVertexNormals` needed after building; do not call it (it would flatten the faces' edges on a non-indexed mesh). |
| UVs run 0..1 on each face, split in proportion to arc and flat lengths. | Not in cm. Code-made textures (see `code-made-textures.md`) must replace them with box-projected UVs in cm, as for plain boxes. |
| Radius is clamped only from above; a negative radius is not caught. | The model already guards this: `roundedBox` sets `radius` only when `r > 0`. Keep that test. |
| Only five parameters: width, height, depth, segments, radius. No per-edge rounding. | A part rounded on top only (a tabletop with a sharp underside) needs the extrude path, or is accepted as fully rounded. |

### Suggested order

1. #145 as filed: `round: { radius, segments }`, segments from the part kind (1 for boards, 2 for frames, 3 for cushions).
2. Geometry cache keyed by `w|h|d|radius|segments` at 0.1 cm, which also helps resize drags.
3. When merging by shade lands, convert all part geometries to non-indexed first.

No new issues this round: the drawing cap (3 open: #145, #146, #155) is full, and #145 already covers the work above.

## Check 2026-12-20, 20:00

| Question | Answer |
|---|---|
| Did the app change since the revisit? | No. `src/scene/items.ts` still uses one `ROUND_SEGMENTS = 3` for every rounded part and has no geometry cache; only `sofas.ts` and the mattress call `cushion`/`roundedBox`. The only model or scene commit since is #107 (3D door and window edits). |
| Is the r178 size regression a risk? | No. Upstream fixed it in "Fix parameters of the parent class" (three.js #31319, June 2025, r178/r179); the app pins `^0.187.0`. The bounding-box test from the sketch is still cheap insurance. |
| Did the addon change upstream? | No behaviour change since July 2025 (#31340 added `type`, `parameters` and `toJSON`; later commits are typos). Output is still non-indexed with one segment count for all edges. |
| Issues | None filed: the cap is full (#145, #146, #155 open). #145 is still the next step for this topic. |

## Check 2026-12-21, 18:10: after rounded slabs (#146)

#146 landed a second way to round a part: `roundedSlab` (`shape: 'roundedRect'`, `cornerRadius`, `bevel`), drawn with `ExtrudeGeometry`. It is the "extrude path" this note pointed to for tops rounded in plan. #116 is closed, so #145 is no longer blocked.

| Finding | Detail | What it means for #145 |
|---|---|---|
| Two rounding models | Boxes: `radius` rounds all 12 edges (`RoundedBoxGeometry`). Slabs: `cornerRadius` in plan plus `bevel` on the top and bottom edges (extrude) | Keep both: a slab's bevel is the right tool for tabletops and rugs, a box's radius for everything else. Don't put a `radius` on a slab as well |
| A square top loses its bevel | `roundedSlab` returns a plain box when the corner radius is 0, and drops the bevel. The `square` outline (the table's default) draws sharp; `rounded` and `oval` get a 0.5 cm bevel | #145 should give a square top the same edge: with no corner radius but a bevel, return a `roundedBox` with `radius = bevel` (the vertical edges get it too, which is invisible at 0.5 cm) |
| The bevel is round, not flat | three's bevel follows a quarter circle (`cos`/`sin` of `t · π/2`, `ExtrudeGeometry.js`) over `BEVEL_SEGMENTS = 2` steps | Matches a 2-segment rounded box. Use the same segment counts for both paths, so a square and a rounded top catch the same highlight |
| Extrude is non-indexed too | Like `RoundedBoxGeometry`, it builds plain triangles and calls `computeVertexNormals()`, so its curved sides are faceted (see drawing-at-any-size.md, Revisit 2) | When merging parts by shade, two of the four geometry kinds are indexed (box, cylinder) and two aren't: convert all to non-indexed first, as already noted. `toCreasedNormals` returns non-indexed geometry as well |
| Cost | A slab with 5 cm corners: ~30 outline points × 5 bands (1 side + 2 × 2 bevel) ≈ 300 side triangles plus the two caps | Similar to a 3-segment rounded box (588 triangles). No budget concern |

Order unchanged: #145, then a geometry cache, then merge by shade. No new issues: the `drawing` label is at its cap (#145, #155, #247).

## Check 2026-12-23, 16:05: measured on #145's open PR (#267)

PR #267 gives nearly every box part an edge (`EDGES` and `edged` in the toolkit). It isn't merged yet. Measured in Node on its branch (`cf08233`), with one of each of the 23 templates at its default size (68 parts). Nothing here was rendered or timed on a tablet.

| Measure | Sharp boxes | PR #267 |
|---|---|---|
| Triangles, all 23 templates | 2 160 | 9 264 (4.3×) |
| Vertices, all 23 templates | not measured | 25 468 (825 KB of buffers) |
| Sofa | 48 triangles | 1 488 triangles, 4 464 vertices |
| Wardrobe | 36 triangles | 324 triangles, 972 vertices |

Draw calls don't change. The triangles are affordable; the waste is in vertices and build time.

### Findings

| Finding | Detail | What to do |
|---|---|---|
| The addon builds slowly | One part, geometry only: 47–49 µs at 1 segment, 137 µs at 2, about 250 µs at 3. A plain box takes 5 µs. #267's cm texture coordinates add 20 µs (1 segment) to 105 µs (3 segments) | Matters while items are rebuilt on every corner or door drag (see performance-on-tablets.md). Use the table below |
| Only the corner spots depend on size | Each vertex is `sign · (half size − radius) + normal · radius`. Signs, normals and triangles are the same for every box with the same segment count | Work them out once per segment count, then fill in positions |
| A 1-segment edge is not a flat chamfer | Normals across an edge are 0°, 45° and 90°, blended: two strips, shaded as a round | Fine as it is: it catches the highlight. This corrects "flat 45° strip" above |
| Chamfers are near one pixel | 0.4 cm on a view 800 px tall (50° camera): 1.7 px at 2 m, 1.1 px at 3 m, 0.7 px at 5 m, at pixel ratio 1 | Don't add segments to boards. Judge them close up, not in the whole-home screenshot |
| Mixed geometry can't merge | `mergeGeometries` fails on a plain box plus a rounded box (confirmed) | An indexed rounded box fixes this for boxes and cylinders; only extruded slabs stay non-indexed |

### Rounded box from a table (recommended)

Same shape as the addon: the largest difference in any position or normal was under 0.000001 cm.

| Segments | Vertices, addon | Vertices, table | Build, addon | Build, table |
|---|---|---|---|---|
| 1 | 324 | 96 | 46.6 µs | 2.0 µs |
| 2 | 900 | 216 | 136.7 µs | 3.0 µs |
| 3 | 1 764 | 384 | 254.4 µs | 4.4 µs |

Table times leave out texture coordinates and the one-off recipe.

```ts
// Once per segment count: vertices shared inside a face, never across faces.
type Recipe = { signs: Float32Array; normals: BufferAttribute; index: BufferAttribute; face: Uint8Array }

// Per part, at its real size:
for (let i = 0; i < signs.length; i++) {
  positions[i] = signs[i] * (half[i % 3] - radius) + normals.array[i] * radius
}
```

- Keep `face` in the recipe. Texture coordinates in cm need to know each vertex's face, and #267 works it out again for every triangle.
- Sharing vertices only inside a face keeps the texture seam at the middle of the edge, so the grain doesn't smear.
- Normals and index can be shared between geometries. Merging copies them, so moving a merged part can't affect the others.
- Test it against the addon: same positions and normals, at 1, 2 and 3 segments.
- A geometry cache matters less after this: the 68 parts have 49 different geometries, so a cache would save few of them in a varied home. It still helps with sets of equal chairs.

### Fewer triangles for boards (not now)

A one-strip chamfer needs 44 triangles instead of 108: 6 faces, 12 strips and 8 corners, with each vertex keeping its face's normal. Its normals differ from the addon's by at most 4.1°. It takes all 23 templates from 9 264 to 7 024 triangles. That is a small gain for a second generator, so keep it for the low tier if triangles ever become the limit.

### Next

1. Merge #267 as it is; none of this blocks it.
2. File "Build rounded boxes from a table" when a `drawing` slot frees up. #145, #155 and #247 fill the cap today, so nothing was filed.
3. Then merge parts by shade, with the slabs given an index or everything made non-indexed.

## Check 2026-12-23, evening: the table tried in the app

#145 (#267) and tapered legs (#273) have landed. The rounded box from a table was tried on `main` (`fdb19fe`), with texture coordinates in cm included. The picture didn't change: a sofa, table, chair and wardrobe gave the same screenshot in every pixel. Measured on a desktop PC, not a tablet.

| Measure | Addon (today) | Table |
|---|---|---|
| Applying an edit, home with 40 items (`store.set`, median of 20, two runs each) | 39–45 ms | about 10 ms |
| Geometry of all 23 templates (68 parts) | about 7 ms | about 1 ms |
| One part with cm texture coordinates, 1 / 2 / 3 segments | about 100 / 280 / 510 µs | 9 / 20 / 38 µs |
| Vertices, all templates | 25 468 | 8 560 |
| Buffers, all templates | 825 KB | 319 KB |
| Triangles, all templates | 9 264 | 9 264 |

The edit time covers our own code up to the end of `store.set`. The frame drawn after it is extra; #284 is about that part.

### What the builder needs to know

| Finding | Detail |
|---|---|
| Copy the normals (corrects "can be shared" above) | `taperLeg` changes a leg's normals in place, so shared normals would spoil every other box. Copying them is included in the times above. The index numbers can be shared, each geometry with its own `BufferAttribute` |
| Texture coordinates need no stored face | Vertices come in six equal runs: +x, −x, +y, −y, +z, −z. So the face axis is `['x', 'y', 'z'][Math.floor((i * 3) / count)]`. This replaces the "sum three normals" step, which only works on non-indexed geometry |
| Same result as the addon | Positions and texture coordinates differ by less than 0.00001 cm; normals are equal |
| Merging needs texture coordinates on every part | Merging each template's parts by shade and surface fails for one group today, the toilet's plain cylinder and rounded box. The table alone doesn't fix it, because a plain part gets no texture coordinates. Writing them on every rounded box does. Default sizes and outlines only, so no extruded slabs |
| 11 tests check the addon's class | `edges.test.ts` (9) and `items.test.ts` (2) expect a `RoundedBoxGeometry` or `BoxGeometry`. No other scene or model test fails. The issue must allow replacing those checks with a stricter one: same positions, normals and triangles as the addon, for every edge kind |
| The smear test needs care | `edges.test.ts` also walks vertices three at a time as triangles. On indexed geometry it must go through the index, or it passes without checking real triangles |

### Next

1. File "Build rounded boxes from a table" as soon as a `drawing` slot frees up. Not filed today: #155, #247 and #284 fill the cap.
2. Then merge parts by shade and surface (see performance-on-tablets.md).

## Check 2026-12-26: #295's branch timed, and the same idea tried on round slabs

`src/scene/items.ts` hasn't changed since the last check. #295 (rounded boxes from a table) has a pushed branch, `factory/295-rounded-box-table`, with no PR yet. It was parked for approval to change tests, and the issue now has that label. Measured in Node 26 on a desktop PC; nothing was rendered this round.

### #295's branch is fast enough

One part, median, in µs. "With texture" adds the cm texture coordinates.

| Segments | `main` | Branch | `main`, with texture | Branch, with texture |
|---|---|---|---|---|
| 1 | 55 | 3.6 | 87 | 11 |
| 2 | 182 | 6.0 | 239 | 22 |
| 3 | 326 | 11 | 460 | 31 |

- About 8–15 times faster with texture, close to the prototype. It still merges cleanly with `main`.
- It hands `setIndex` a plain array, which three copies into a typed one for every box. Keeping a `Uint16Array` in the table could save a little; not measured, and not a reason to hold the PR.

### Round slabs: keep `ExtrudeGeometry`

The prototype builds a slab from a ring of points per level of its edge, plus two flat caps: indexed, with exact normals and with texture wrapped around the side by length. Both columns include texture coordinates. The prototype also uses more steps on big corners, so it draws more triangles.

| Slab | Extrude today: vertices, triangles, µs | Rings: vertices, triangles, µs |
|---|---|---|
| Table 160 × 90, 15 cm corners | 996, 332, 111 | 262, 380, 27 |
| Oval table 160 × 90 | 924, 308, 106 | 406, 596, 32 |
| Round table 120 | 852, 284, 94 | 454, 668, 33 |
| Oval rug 200 × 140 | 300, 100, 41 | 250, 244, 29 |

It works, but it isn't worth building:

- **Little to save.** A table or rug has one slab, so this is under 0.1 ms per item.
- **Merging doesn't need it** (corrects "the slabs given an index" above). With #295's branch, no slab in today's templates shares a shade and surface with another part, so none has to merge. The only group that fails, in all outlines, is still the toilet's, and it passes once every part has texture coordinates.
- **It would change tests.** Four checks in `items.test.ts` expect an `ExtrudeGeometry`. Fixing the normals on the extruded slab gives the same smooth rim and changes none.
- **One thing it does better:** today's texture on a curved side is squeezed to 77–79 % at worst, because it is projected flat. On a rim 1–3 cm high that is hard to see.

### Smooth slabs, checked against the tests

Steps by radius plus exact normals (see "Revisit 4" in drawing-at-any-size.md) were put into a scratch copy of `main`. All existing scene tests pass unchanged.

| Slab | Steps per corner | Furthest inside the true curve | Triangles |
|---|---|---|---|
| Table, 15 cm corners | 8 | 0.07 cm | 428 |
| Oval table 160 × 90 | 12 | 0.10 cm | 596 |
| Round table 120 | 14 | 0.09 cm | 668 |
| Oval rug 200 × 140 | 16 | 0.08 cm | 260 |
| Round rug 300 | 16 (the most) | 0.18 cm | 252 |

- Vertices at the same place get the same normal in all five, so no facet edges are left.
- **When the bevel equals the corner radius, the extruded shape itself is wrong.** At the top and bottom edge the corner shrinks to a point, overshoots it by a hair and folds over: 32 of 972 vertices belong to triangles that face inwards, today as well. A corner radius of 0.55 cm with a 0.5 cm bevel has none. This is why the normals went wrong there in "Revisit 4", not the formula. Draw such a slab with the bevel at 0.9 × the corner radius: tried at radii from 0.2 to 15 cm, no triangle faces inwards. Do it in the scene, since `toolkit.test.ts` expects `roundedSlab` to allow a bevel as big as the radius. No template does this today.

### Next

1. **Smooth round slabs** is filed as #311.
2. **Window light as a floor patch** (see warm-interior-lighting.md) takes the next free slot. It removes `windowLights` and its tests, so it needs the owner's approval to change tests, as #295 did. Say so in the issue.
3. Merge parts by shade and surface once #295 lands, with texture coordinates on every part.

## Check 2026-12-29: sofa styles measured, and rolled arms with rounded ends

#119 landed (sofas in modern, classic, scandi and chaise styles). Counted and timed in Node 26 on a desktop PC, and drawn in the app with software rendering. Nothing was timed on a tablet.

### The new styles make #295 worth more

Default measurements, straight 210 cm wide, the others 250. "With #295" is `main` merged with its branch, which still merges cleanly. Times are the median for all the sofa's geometry, with cm texture coordinates.

| Sofa | Parts (draw calls today) | After merging by shade and surface | Triangles | Vertices, `main` | Vertices, with #295 | Build, `main` | Build, with #295 |
|---|---|---|---|---|---|---|---|
| Modern, straight | 4 | 1 | 1 488 | 4 464 | 1 032 | 1.5 ms | 0.2 ms |
| Classic, straight | 13 | 3 | 3 540 | 9 780 | 2 904 | 3.3 ms | 0.5 ms |
| Scandi, straight | 14 | 3 | 5 112 | 14 776 | 3 760 | 4.8 ms | 0.7 ms |
| Chaise, chaise layout | 13 | 3 | 5 052 | 15 132 | 3 432 | 5.2 ms | 0.4 ms |
| Scandi, corner | 22 | 3 | 8 256 | 23 928 | 6 024 | 8.3 ms | 0.7 ms |

- One scandi corner sofa now has almost as many vertices as one of each of the 23 templates together (25 468).
- **Merging needs #295 here.** On `main` the classic style can't merge its fabric parts, because the rolls are indexed and the rounded boxes aren't. With #295 every style merges down to 1–3 meshes.
- On the merged copy, 916 scene and model tests pass and 11 fail: the same class checks in `edges.test.ts` (9) and `items.test.ts` (2) that #295 is already allowed to replace.

### Rolled arms end in a sharp disc

The roll on a classic arm is a plain cylinder, the only upholstery left with a sharp edge. From the front it looks like a sawn-off pipe. Tried with the ends rounded:

| Edge radius | Look |
|---|---|
| 0 (today) | Flat disc with a hard rim |
| 2 cm | Reads as padding, close up and across a room. **Use this** |
| 3 cm | Softer, but close to 2 cm |

| | Today | Rounded |
|---|---|---|
| Triangles | 96 | 384 |
| Vertices | 148 | 250 |
| Build, one roll with texture | 26–43 µs | 18–37 µs |
| Draw calls | 1 | 1 |

How to build it:

- `roll` in the toolkit sets `radius: 2`, capped at half its diameter and half its length. The scene rounds a lying cylinder only when it has a radius, so a washing machine's door stays a plain cylinder.
- Turn a profile around the roll's axis: the middle of the end, 3 steps of quarter circle, then the same mirrored. Work out the normals from the profile (outward by `sin`, along by `cos`) instead of using `LatheGeometry`'s averaged ones, which would tilt the flat end's rim.
- **Mind the direction.** Swapping axes to turn an X roll into a Z roll mirrors it, and every triangle faces inwards. Use `(-r·sin, r·cos, along)` for Z. A unit test should check each triangle against its normals, for both axes; the bounding box alone doesn't catch it.
- `writeSurfaceUvs` treats any part with a radius as a rounded box, so a roll needs its own branch: distance along the profile and distance around, both in cm.
- The block under the roll can stay 1 cm behind its ends, as now. Moving it back 2 cm made no visible difference.
- With rounding on for every lying cylinder, 156 of 157 scene and sofa tests passed. The one that failed expects the washing machine's door to be a `CylinderGeometry`, which the radius rule above keeps.

### Next

1. #295 first: more useful than when it was filed.
2. File "Round the ends of rolled arms" when a slot frees up. It is small, and it also suits rolled headboards and bolsters. Nothing was filed today: #155, #295 and #311 fill the cap.
3. #155 is partly done: classic, scandi and chaise already have a base with separate seat cushions. The crown is left for them; the modern sofa still needs the split too.

## Check 2027-01-02: bathroom pieces, moulded instead of chamfered

`src/scene/items.ts` hasn't changed since the last check. This round looked at what rounding hasn't reached: the bathroom. Tried in a scratch copy of the app, with software rendering on a desktop PC.

### What looks wrong today

| Piece | Today |
|---|---|
| Bathtub | Four sharp boards around a hollow, with a visible joint at every corner |
| Sink | A solid block with a cabinet's 0.4 cm chamfer: no bowl |
| Bidet | A solid drum: no bowl |
| Toilet | A hard-edged drum for the bowl and seat, and a cabinet for the tank |

Ceramic and acrylic are moulded: corners are round in plan, the rim is round, and the inside curves into the floor. A chamfer or a bigger `radius` can't give that, because neither makes a hollow.

### One new piece: `bowl`

Rings of a rounded rectangle, each one further along a profile: up the outside, over the rim, down the inside and across the floor. Without a hollow, it stops at the top and makes a solid moulded block (a tank, a seat).

| Piece | Corner | Rim | Wall | Hollow | Lean of the inside |
|---|---|---|---|---|---|
| Bathtub | 8 | 2 | 8, as today | height − 8 | 8° |
| Basin | 6 | 1.5 | 4 | 70 % of its height | 12° |
| Bidet bowl | oval | 2 | 4 | 10, at most 70 % of its height | 20° |
| Toilet bowl, seat | oval | 2, 1 | — | none (the seat is closed) | — |
| Toilet tank | 4 | 1.5 | — | none | — |

Sizes in cm. They are our choice, judged on screen: a search found no published minimum radius for ceramic. Each piece is built at its real size, so nothing stretches.

**In the pictures** the bath, basin and bidet now read as what they are at a glance, and the toilet has a lid. It is a bigger change than any rounding so far, because the shape changes and not only the edge.

### Cost

One of each at its default size. Times are medians in Node, without textures (none of these pieces has one).

| Piece | Parts (draw calls) | Triangles | Vertices | Build, µs |
|---|---|---|---|---|
| Toilet | 3 → 3 | 300 → 1 472 | 620 → 742 | 131 → 52 |
| Bidet | 2 → 2 | 204 → 1 536 | 472 → 772 | 70 → 46 |
| Sink | 2 → 2 | 204 → 864 | 472 → 534 | 65 → 35 |
| Bathtub | **5 → 1** | 60 → 768 | 120 → 386 | 19 → 26 |

It is indexed, so it merges with plain boxes and cylinders.

### How to build it

```ts
// The profile: points going from the underside, up the outside, over the rim and down the inside.
// `out` is 0 at the outer face and negative towards the middle; each point carries its exact normal.
foot arc (−90° → 0°), rim arc (0° → 90°), inner rim arc (90° → 180° − lean), floor arc (180° − lean → 90°, hollow side)

// One ring per point: the plan's rounded rectangle, moved in by `out`.
r = clamp(corner + out, at least min(corner, 4), at most half of each side)
position = (±(halfWidth − r) + r·cos a, y, ±(halfDepth − r) + r·sin a)
normal   = (nOut·cos a, nY, nOut·sin a)
// Join neighbouring rings with triangles, then close the underside and the top or floor with a flat fan.
```

Traps, all found by running it:

- **Cap every detail on small pieces:** wall at 30 % of the half width, floor curve at 20 %, and the lean so that it takes at most 30 %. Without this, small pieces come out the wrong size or fold over.
- **The rim can't be rounder than half the wall.** Otherwise the outer and inner arcs cross on the rim, and triangles face inwards.
- **Check triangles against normals**, not only the bounding box: the box was already right when the rim was still folding.
- **Don't use `ExtrudeGeometry` with a hole.** A three.js forum report says its bevel fails on shapes with holes at a high negative `bevelOffset`, and it can't lean or curve the inside anyway.
- **Keep `shape` as `'box'` or `'cylinder'`** and put the bowl's sizes in an optional field: `templates.test.ts` allows only those two shapes.

### Checked

- 245 moulded parts, from 2 % to 300 % of the default size and stretched each way: all exactly their part's size, with no triangle facing inwards.
- 917 of 918 tests in `src/model` and `src/scene` pass unchanged. The one that fails is "builds a bathtub with a hollow inside", which expects a bottom and four box sides.

**Not checked:** the e2e tests, a real GPU, or a rotated view from below.

### Also tried: a glossy finish

Roughness 0.3 instead of 1 adds a soft highlight where the bath's wall meets its floor, and little else, because there is nothing for it to reflect yet. Leave it until there is an environment map (see [warm-interior-lighting.md](warm-interior-lighting.md)).

### Next

| Work | Status |
|---|---|
| `bowl` piece, with the toilet, bidet and sink | To file when a slot frees up. Breaks no test |
| Bathtub from the `bowl` piece | To file after it. Replaces one test, so it needs the owner's approval to change tests |
| Countertop basin, freestanding bathtub | Catalog work that gets easier with this piece: an oval `bowl` each |
| Round the ends of rolled arms (last check) | Still to file |

Not filed: the `drawing` label is at its cap of 3 open issues (#155, #295, #311). The spec puts living room, dining and bedroom furniture first, so the sofa seams in [drawing-at-any-size.md](drawing-at-any-size.md) go before this.

Issue text, ready to use:

```markdown
**Research:** research/drawing/rounded-and-bevelled-boxes.md
**What:** Add a moulded `bowl` piece to the drawing toolkit, and draw the toilet, bidet and sink with it.

## Done when
- The toolkit has a `bowl` piece: corner radius in plan, rim radius, and an optional hollow with a wall thickness, a depth and a lean. All are real sizes in cm, capped on small pieces, with unit tests
- The sink and the bidet have a hollow bowl; the toilet has a rounded bowl, seat and tank
- Unit tests, from 2 % to 300 % of the default sizes: each piece is exactly its part's size, and every triangle faces the same way as its normals
- Footprints, sizes and existing tests are unchanged
- sizes: toilet 38 × 68 × 78, bidet 37 × 54 × 40, sink 60 × 45 × 85 (the defaults)
- The PR has a screenshot of the three pieces
```

## Sources

- [RoundedBoxGeometry docs, threejs.org](https://threejs.org/docs/pages/RoundedBoxGeometry.html)
- [ExtrudeGeometry docs, threejs.org](https://threejs.org/docs/pages/ExtrudeGeometry.html)
- [Round-edged box, three.js forum](https://discourse.threejs.org/t/round-edged-box/1402)
- [Cheap round-edged box (vertex shader), three.js forum](https://discourse.threejs.org/t/cheap-round-edged-box-vertex-shader/8066)
- [RoundedBoxGeometry regression in r178, three.js forum](https://discourse.threejs.org/t/problem-with-addon-roundedboxgeometry-in-version-r178/84730)
- [Round-edged box flat, three.js forum](https://discourse.threejs.org/t/round-edged-box-flat/30012)
- [RoundedBoxGeometry source, three.js on GitHub](https://github.com/mrdoob/three.js/blob/dev/examples/jsm/geometries/RoundedBoxGeometry.js)
- [RoundedBoxGeometry commit history, three.js on GitHub](https://github.com/mrdoob/three.js/commits/dev/examples/jsm/geometries/RoundedBoxGeometry.js)
- [Rounded boxes from a table, three.js forum](https://discourse.threejs.org/t/building-a-city-of-rounded-boxes-from-a-table-instead-of-the-generator-11x-faster/97238) (claims 11× faster than the generator; gives no method or hardware)
- [Smooth edges with weighted normals, runevision](https://blog.runevision.com/2017/01/the-quest-for-automatic-smooth-edges.html)
- [Performance pass, hugoogb/personal-portfolio on GitHub](https://github.com/hugoogb/personal-portfolio/pull/82) (another project that replaced the addon with an indexed copy; same vertex counts as ours, read as a search summary)
- [Extrude bevel fails with a high negative offset on a shape with a hole, three.js forum](https://discourse.threejs.org/t/extrudegeometry-bevel-fails-with-high-negative-beveloffset-shape-with-a-hole/26904), read as a search summary
