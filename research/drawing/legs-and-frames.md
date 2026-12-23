# Legs and frames

Researched 2026-12-19, revisited 2026-12-20, 2026-12-21 and 2026-12-23. Builds on [rounded-and-bevelled-boxes.md](rounded-and-bevelled-boxes.md) and [soft-cushions-and-upholstery.md](soft-cushions-and-upholstery.md).

## How the app draws today

- `src/model/templates.ts`: `fourLegs` puts four straight legs in the footprint's corners, flush with the edges. Chairs get round legs (`cylinder`), tables square ones (`box`). Thickness is a fixed size in cm, capped by a share of the size (4 cm for chairs, 6 cm for tables).
- Sofas and armchairs (`upholstered`) have no legs: the seat block stands on the floor. Desks stand on two full-depth side boards. The bed has a solid base.
- `src/scene/items.ts`: every part is its own mesh with its own `MeshStandardMaterial`, so every leg is one draw call. A dining set of a table and six chairs is 28 leg draw calls.
- The toolkit draft (#116, branch `factory/116-drawing-toolkit`) moves this into `src/model/toolkit.ts` as `legs(size, thickness, height, shape)`, `sidePanels` and `frame`. Same shapes: straight, in the corners, no inset, no taper.

### Revisit, 2026-12-20

The toolkit (#116) has landed on `main`. What it does with legs and frames now:

| Now | Where | What it means |
|---|---|---|
| `legs(size, thickness, height, shape)` puts four straight legs flush in the footprint's corners: no inset, taper or splay | `src/model/toolkit.ts` | a `leg` piece can be added beside it, keeping `legs` as the "inset 0, taper 1" case, so existing tests stay |
| Chairs: round legs `min(4, 15 % of width or depth)`; tables: square legs `min(6, 10 %)`; desk: two side boards | `src/model/templates.ts` | the share caps stay; inset should shrink before the leg does on small sizes |
| Sofas and armchairs still stand on the floor (no legs) | `src/model/sofas.ts` | raising them needs the base/cushion split from #155 first: legs lift the base, the seat height stays |
| Every cylinder is a unit `CylinderGeometry(0.5, 0.5, 1, 24)` scaled to its diameters and height | `src/scene/items.ts` | a taper is a ratio of radii, so `CylinderGeometry(0.5, 0.5 · taper, 1, …)` scaled the same way keeps it: scaling does not stretch a taper. (The earlier note above was too strict.) 24 segments ≈ 96 triangles per leg; 12 are enough for legs under 6 cm |
| One mesh and one material per part | `src/scene/items.ts` | a dining set (table + 6 chairs) is still 28 leg draw calls; merging by shade is still unfiled |

Open catalog issues that would use a `leg` piece and a plinth: #147 (side table), #149 (sideboard on legs or plinth), #150 (TV units on legs or plinth), #153 (bar stool). If they land first, each will invent its own inset legs, so the `leg` piece is worth filing as soon as a drawing slot frees up, and ahead of new catalog work that needs legs.

Order for the suggested issues below, once slots are free: 1 (leg piece), then 3 (merge by shade), then 2 (sofas on legs, after #155), then 4 (tube and edge frames).

### Revisit, 2026-12-21: round bases and turned legs

No change to the legs code since the last revisit (`legs` in `src/model/toolkit.ts` is still flush and straight). The drawing slots are still full (#145, #146, #155), and #147, #149, #150 and #153 are still open. This round covers a gap: pieces that stand on a **round base** rather than four legs. The catalog notes ask for them in several places:

| Need | Catalog note | Base |
|---|---|---|
| Round side table, round coffee table (#147) | living-room.md | disc foot + column |
| Round dining table | dining.md | column + wide foot |
| Swivel bar stool (#153) | — | disc foot + column, footrest ring |
| Office chair | home-office.md | five-star base with castors + gas column |
| Pedestal basin | bathroom.md, kitchen.md | flared column |
| Classic pieces | living-room.md ("turned legs") | turned legs |

#### One tool for all of them: `LatheGeometry`

Read from the three.js source ([LatheGeometry.js](https://github.com/mrdoob/three.js/blob/dev/src/geometries/LatheGeometry.js)):

| Fact | What it means |
|---|---|
| Spins a 2D profile (x = radius, y = height) around +Y | a profile in cm is a real-size shape: a foot, a column, a turned leg, a tulip base |
| Indexed output | merges cleanly with indexed parts (see the indexed generator in [soft-cushions-and-upholstery.md](soft-cushions-and-upholstery.md)) |
| No end caps; a profile point at x = 0 closes the end to a point | start and end the profile on the axis (x = 0) for a closed solid; the closing triangles have zero area at the tip, which is harmless |
| Normals averaged across profile corners (smooth) | a sharp rim (the edge of a disc foot) needs the corner point **twice**: the zero-length segment between them gives no normal, so each copy takes only its own side's normal and the edge stays crisp |
| (S + 1) × P vertices, 2 × S × (P − 1) triangles | P profile points, S segments around |

| Piece | Profile points | Segments | Triangles | Note |
|---|---|---|---|---|
| Disc foot + column (side table) | 8 (with doubled rims) | 24 | ≈ 340 | one part; foot Ø 35–45, 2–3 thick; column Ø 5–8 |
| Tulip / flared pedestal (dining table, basin) | 10–14 | 24 | ≈ 430–620 | a curve: sample a quadratic from column to foot, 6–8 points |
| Turned leg (classic) | 10–16 | 12 | ≈ 220–360 | beads and coves as a few points each; 12 segments is plenty under 6 cm |
| Five-star base (office chair) | — | — | ≈ 200 | not a lathe: 5 tapered boxes turned 72° apart + a lathe hub + 5 small spheres (castors Ø 5–6) |

Compared with four straight legs at 24 segments (≈ 4 × 96 = 384 triangles, 4 draw calls today), a pedestal is about the same triangle count in **one** part.

#### Fits the toolkit as

- A model piece `turned(profile: [radius, height][], shade)`: the profile is real size in cm, so nothing stretches. Pure helpers build the common profiles: `pedestalProfile(footRadius, footThickness, columnRadius, height)`, `tulipProfile(...)`, `turnedLegProfile(thickness, height)`. Unit tests: radii never exceed the footprint's half width; the profile starts and ends at x = 0; height matches.
- `Part.shape` gains `'lathe'` with the profile on the part; the scene builds `new LatheGeometry(points, segments)` and caches it by the rounded profile. No scaling, so no stretching.
- Footprint and clashes: the base's footprint is the foot's circle (or the top's, whichever is larger); the model already knows both.
- Segments: 24 for bases over 20 cm across, 12 for legs (same rule as cylinders in the note above).

Order once a slot frees: this lands well after the `leg` piece (1 above), but before #147's round styles; if #147 is picked up first, it can draw a pedestal as two cylinders (foot + column) and switch to `turned` later.

### Revisit, 2026-12-23: oval tops, contact shadows and splay

`legs` itself is unchanged, and #145, #155 and #247 fill the three drawing slots. Since the last visit, tables can be rounded or oval (#146, #240) and floor items have contact patches (#117). Both affect legs.

#### Legs under rounded and oval tops

`tableParts` puts each leg's outer corner exactly on the rim of the top's underside. Run on today's code (75 cm tall, legs 6 cm):

| Table | Leg inset from the box, each side | Clear between legs, width × depth | Overhang past the rim |
|---|---|---|---|
| 160 × 90 square | 0 | 148 × 78 | 0 |
| 160 × 90 rounded | 1.8 | 144 × 74 | 0 |
| 160 × 90 oval | 13.5 | 121 × 51 | 0 |
| Ø 110 | 16.5 | 65 × 65 | 0 |
| Ø 60 | 9.1 | 30 × 30 | 0 |

- The legs never stick out, but there is no overhang, so round tables have the same flush look as square ones. The `leg` piece's inset should be **added to** the outline's inset.
- On small round tops an inset eats the space between the legs fast. Below about Ø 80, a pedestal (`turned`, above) suits better than four legs.
- Pedestal foot: guides disagree, from 40 to 70 % of the top's diameter. Suggested default 60 %, with the foot always inside the top. This is a rule of thumb for looks, not a stability figure.

#### Contact patches ignore the outline and the legs

`contactShadows` (`src/model/lighting.ts`) darkens the item's whole footprint rectangle at opacity 0.4, plus a 3–15 cm fade. That suits a sofa or a wardrobe, which stand on their whole base. It doesn't suit these:

| Item | What the patch does | Measured |
|---|---|---|
| Oval or round table or rug | full-strength dark corners outside the top's outline | 12 % of the patch's core for a 160 × 90 oval, 21 % for a circle; reaches 19–23 cm past the rim at the corners (160 × 90 oval, Ø 110) |
| Table on legs | as dark in the open middle as at the feet | the feet cover about 1 % of the core (160 × 90) |

This is worked out from the numbers, not judged on a screenshot. Clashes, snapping and the selection outline use the rectangle on purpose (#240); the patch is only a look, so it can follow the outline without touching them.

Fix, all in the model, still one mesh and one draw call:

- Each patch becomes a convex polygon (`inner`, `outer`) of any length instead of always 4 points. `contactGeometry` then needs a fan plus a ring of n quads: 3n − 2 triangles, so 10 for a rectangle (as today) and 70 for a 24-point oval.
- Outline: take the points from the item's outline and corner radius. The outer polygon uses the same arc centres with the radius plus the margin.
- Legged items: a faint patch under the whole top (about 0.1–0.15), plus one per foot at 0.4 with a 2–3 cm margin. Find the feet from the parts, as in [soft-shadows-and-ambient-occlusion.md](soft-shadows-and-ambient-occlusion.md): parts that touch the floor and are under about 15 cm across. The sun's shadow map already draws the shadow of the top. The opacities are starting guesses for a human to judge.
- Tests: no point of an oval's inner patch lies outside the top's outline; a table gives five patches; a sofa and a wardrobe give the same patches as today.

#### Splay by shear, not rotation

This replaces the `setFromUnitVectors` rotation in the sketch below. A rotated leg tilts its end faces too, so its foot half digs in and half lifts off. A **shear** slides each level sideways and keeps the ends level.

Tested with our three.js on a chair leg (3.5 cm, taper 0.65, 41 cm tall, 12 segments, foot moved 4 cm out in x and z):

| | Foot's lowest and highest point | Top end | Shading error |
|---|---|---|---|
| Rotated | 0.15 cm below the floor to 0.15 cm above | ± 0.23 cm | — |
| Sheared | exactly on the floor | exactly level | 5.2° at worst, against 5.1° for a straight leg |

- `BufferGeometry.applyMatrix4` transforms normals with the normal matrix, so no `computeVertexNormals` is needed.
- The part needs only `splay: { x, z }`, how far the foot moves in cm. Height stays the part's height, so "stands on the floor" and the footprint check stay simple sums.
- Works the same on square legs, where a rotation would also twist the faces.

```ts
// Centred on the origin: the top moves half the splay in, the foot half out.
const kx = -splay.x / height
const kz = -splay.z / height
geometry.applyMatrix4(new THREE.Matrix4().set(1, kx, 0, 0, 0, 1, 0, 0, 0, kz, 1, 0, 0, 0, 0, 1))
```

The part's centre is then halfway between top and foot in x and z. Its box in plan is the leg plus the splay.

**Order once slots free up:** the `leg` piece (issue 1 below, now with shear and with inset added to the outline's), then contact patches that follow the outline and the feet (issue 5), then merging by shade.

### Revisit, 2026-12-23 evening: one transform for every wooden leg

`legs` is still flush and straight, now chamfered (#145) and wood-grained (#118). A drawing slot is free, so the leg piece is filed as the issue below. Everything here was run on `main`'s own `legs`, `partGeometry` and `writeSurfaceUvs`.

**Real square legs taper on the two inside faces only.** The outer faces stay plumb, and the taper starts just below the apron. Tapering all four faces reads as spindly. This needs no second shape: it is an even taper whose foot is moved out by half the thickness it loses.

| Leg | `taper` | Foot moved out, in x and z |
|---|---|---|
| Straight (today) | 1 | 0 |
| Even taper (round legs) | 0.6–0.8 | 0 |
| Inside faces only (square legs) | 0.6–0.8 | `top · (1 − taper) / 2` |
| Splayed | 0.6–0.8 | more than that |

**Build it by moving the vertices of today's leg**, chamfered box or cylinder alike. With `d` running from 0 at the top to 1 at the foot and `s = 1 − (1 − taper) · d`: `x → x · s + splay.x · d`, the same for z, y unchanged. This replaces both the tapered `CylinderGeometry` and the separate shear matrix above.

| Measured | Triangles, vertices | Foot | Worst angle between normal and face |
|---|---|---|---|
| Square 6 cm, straight | 108, 324 | flush | 32° (the chamfer's own corners) |
| Square 6 cm, taper 0.6, inside faces only | the same | outer face still at 3.0 cm, plumb | 44° (same corners) |
| Round 3.5 cm, straight | 96, 148 | flush | 7.5° |
| Round 3.5 cm, taper 0.65, foot 4 cm out | the same | level, 3.4 cm past the leg's top edge | 7.6° |

- **Normals:** the taper is not one matrix, so correct each normal by hand; `computeVertexNormals` would facet the un-indexed chamfered box. With `a = x · (1 − taper) / H − splay.x / H` (x before moving, `b` the same in z): `nx' = nx / s`, `nz' = nz / s`, `ny' = ny − a · nx' − b · nz'`, then normalise.
- **Order:** write the texture coordinates on the straight leg, then move the vertices. The grain then follows the leg and narrows with it, up to 1 / taper (1.7 times at 0.6).
- **Staying in the footprint:** the foot reaches `splay − top · (1 − taper) / 2` past the leg's top edge, so the inset must be at least that. On small items cut the splay first, then the inset, never the thickness.

**Round wooden legs smear their grain today.** `writeSurfaceUvs` picks x or z per vertex, so on two of the four diagonals a face mixes the two. On a 24-segment chair leg, 2 of the 24 side faces squeeze the pattern up to 4.6 times. Give an upright cylinder's side `u = height`, `v = angle × radius`, with the angle taken from the seam (the last column of vertices is a full turn, not 0). It is a thin strip on a 4 cm leg, so low priority alone, but worth doing with this piece.

**Segments:** 16 are enough for legs under 6 cm (64 triangles instead of 96; 0.03 cm off a true circle).

## What makes legs and frames read right

| Cue | What it is | Why it matters |
|---|---|---|
| Inset | legs sit 2–8 cm in from the edges, under the top or the seat | flush corner legs read as a crate; real tables and sofas overhang their legs |
| Taper | the leg is thinner at the foot than at the top | the main sign of scandi and mid-century pieces |
| Splay | the leg leans outward | mid-century chairs, tables and sofas; small angles (about 5–15°) |
| Short legs under upholstery | 4–15 cm legs lift a sofa off the floor | a sofa on the floor looks like a block; a gap shows it is a piece of furniture |
| Apron / rails | a band of board under a table top or a seat, joining the legs | classic and farmhouse tables, dining chairs |
| Thin metal | 1–3 cm tubes or rods, often as a sled, a hairpin or an open box frame | industrial and modern pieces |
| Plinth | a solid, set-back base instead of legs | beds, cabinets, kitchen units, platform sofas |

## Techniques

| Technique | What it does | Cost | Notes |
|---|---|---|---|
| Tapered cylinder | `CylinderGeometry(radiusTop, radiusBottom, height, 12–16)` | 24–32 triangles plus caps; 1 draw call per leg as drawn today | the cheapest big win. A part needs a `taper` (foot size ÷ top size, 0.5–1). The app's scaled unit cylinder keeps a taper ratio at any size (see the revisit) |
| Tapered square leg | a box whose bottom four vertices are pulled in | 12 triangles | build it from a `BoxGeometry` by moving the vertices with `y < 0`, or a 4-sided `CylinderGeometry` rotated 45° (flat shading) |
| Splay | rotate a leg about its top end, outward along the diagonal (or along X only for a bench) | free | the model should give the foot's position, not an angle alone, so the footprint and clash checks know where the feet land. The foot must stay inside the item's box: work the angle back from a foot inset |
| Hairpin / bent rod | `TubeGeometry` along a `CatmullRomCurve3` or a `CurvePath` of lines and arcs, 6–8 radial segments | ≈ 200–600 triangles per leg | the path must be a curve object, not an array of points. Single radius only: fine for rods |
| Sled / loop frame | one `TubeGeometry` along a rounded-rectangle path (as for cushion piping) | ≈ 400–1 000 triangles per side | covers sled chairs, cantilever chairs, metal coffee-table frames |
| Box-section metal frame | thin boxes along the 12 edges of a box (or a subset) | 12 boxes, 144 triangles | industrial shelves, desks, side tables. The toolkit `frame` is close; it needs an "edges only" variant |
| Apron | four thin boards under the top, set in by the leg inset | 4 boxes | same as the toolkit `frame`, placed under the top |
| Plinth | one box set back 3–8 cm from the front and sides, 5–12 cm tall | 1 box | kitchen units, beds, platform sofas |
| Merge by item | merge every part of one item that shares a shade into one geometry (`mergeGeometries`) and one material | cuts a chair from 6 draw calls to 2 | the biggest performance gain for legs. Rebuild only when the item changes. Picking and clash tint work on the group, so they keep working |
| `InstancedMesh` | one draw call for many copies of one leg geometry | 1 draw call per distinct leg | only pays off for many identical legs across the home (chairs around a table). Merging per item is simpler and nearly as good at this scale. Leave it for "Performance on tablets" |

### Leg part: sketch

In the model (pure, tested):

- A `leg` toolkit piece: `shape` (`round` | `square`), `top` (thickness at the top, cm), `taper` (0.5–1, 1 = straight), `splay` (cm the foot moves outward), `inset` (cm from the footprint edge to the leg's outer face).
- A pure `legPositions(footprint, inset, thickness)` gives the four top centres. A pure `footOf(top, splay)` gives each foot's centre. Unit tests: the feet stay inside the footprint; with `splay` 0 the foot is under the top; a smaller footprint shrinks the inset first, never the leg.
- The leg's thickness, taper and inset stay real sizes in cm when the item is resized. Only their positions move.

In the scene:

- A tapered leg is one `CylinderGeometry(top / 2, top · taper / 2, length)` (round) or the same with 4 segments turned 45° (square). For splay, set its length to the distance from top to foot and turn it with `quaternion.setFromUnitVectors(up, footToTop)`. (Superseded: move the vertices instead, see the 2026-12-23 evening revisit.)
- Cache geometry by `(shape, top, taper, length)`, rounded to the millimetre, as for rounded boxes.

### Frame part: sketch

- `tubeFrame(path, radius)`: a path is a list of points with a corner radius in cm; the scene turns it into straight lines plus quarter arcs (a `CurvePath`) and runs a `TubeGeometry` along it. The corner radius stays the same at any size, so a longer frame never stretches its bends.
- `edgeFrame(size, bar, edges)`: thin boxes along chosen edges of a box (all 12 for an open cube, the 4 uprights and the top ring for a shelf).

## Typical sizes

Estimates from shop listings and furniture guides. All in cm. Sizes stay the same when the item is resized.

| Piece | Thickness at the top | Taper (foot ÷ top) | Height | Inset from the edge | Splay |
|---|---|---|---|---|---|
| Dining chair leg | 3–4 (default 3.5) | 0.7–1 | seat height minus the seat | 1–3 | 0–3 cm at the foot |
| Dining table leg (wood) | 5–8 (default 6) | 0.6–1 | table height minus the top | 5–10 (default 6) | 0–5 cm (mid-century) |
| Coffee table leg | 3–5 | 0.6–1 | 30–45 total table height | 3–8 | 0–4 cm |
| Sofa / armchair leg | 3–6 | 0.6–1 (scandi tapered); bun foot is a short, wide cylinder | 4–15 (default 10) | 3–8 | 0–3 cm |
| Bed leg | 4–8 | 1 | 10–25 | 5–15 | none |
| Hairpin rod | 1–1.3 rod | 1 | 15–40 coffee table, about 71 dining | 2–5 | the rods splay by design |
| Metal tube / box bar | 1.5–4 | 1 | | 0 | none |
| Apron board | 2 thick, 6–10 tall | | | set in by the leg inset | |
| Plinth | | | 5–12 (kitchen about 10) | set back 3–8 front and sides | |

A sofa's seat height stays its `seatHeight`: raising it on legs shortens the base, not the seat.

## Styles (what to vary per style)

| Style | Legs and frame |
|---|---|
| Modern | thin straight metal legs or a plinth, little inset; sled or box-section frames |
| Scandi | round, tapered (0.6–0.7), light wood, small splay; sofas on 10–15 cm legs |
| Mid-century | tapered and splayed (feet 3–5 cm out), sofas and tables raised high |
| Industrial | box-section or tube steel frames, hairpin legs, thick wood tops |
| Classic / farmhouse | thick square or turned legs with aprons and stretchers, no splay |
| Platform / minimal | plinth set back so the piece seems to float |

## Suggested issues (1 is filed as #273)

1. **Tapered, inset and splayed legs in the toolkit**: a `leg` piece with taper, inset and splay as real sizes; chairs, tables and coffee tables use it; feet stay in the footprint. Improves every legged piece at once.
2. **Sofas and armchairs on legs**: a raised base on 4–15 cm legs, with a plinth option; seat height unchanged.
3. **Merge each item's parts by shade**: one geometry and material per shade per item, so a chair is 2 draw calls, not 6.
4. **Tube and edge frames**: `tubeFrame` (bends at a fixed radius) and `edgeFrame`, for hairpin, sled and industrial pieces.
5. **Contact patches that follow the outline and the feet**: no dark corners outside round and oval tables and rugs, and darkness at a table's feet rather than its open middle.

## Sources

- [CylinderGeometry, threejs.org](https://threejs.org/docs/pages/CylinderGeometry.html): separate top and bottom radii
- [LatheGeometry, threejs.org](https://threejs.org/docs/pages/LatheGeometry.html) and [its source](https://github.com/mrdoob/three.js/blob/dev/src/geometries/LatheGeometry.js): profile spun around Y, indexed, no caps, averaged normals, vertex and triangle counts
- [TubeGeometry, threejs.org](https://threejs.org/docs/pages/TubeGeometry.html) and [CatmullRomCurve3, threejs.org](https://threejs.org/docs/pages/CatmullRomCurve3.html): tubes along curves
- [Tubes for railings, three.js forum](https://discourse.threejs.org/t/how-can-i-make-good-tube-with-three-js-for-example-railings/79506): the path must be a curve, not an array
- [Merging or instancing geometries?, three.js forum](https://discourse.threejs.org/t/merging-or-instancing-geometries/28713) and [InstancedMesh vs BatchedMesh, three.js forum](https://discourse.threejs.org/t/how-to-choose-between-instancedmesh-and-batchedmesh/81221): when each cuts draw calls
- [Splay angle on mid-century tapered legs, Fine Woodworking forum](https://finewoodworking.com/forum/splay-angle-on-mid-century-tapered-round-legs): 5–10° in practice
- [Tapered leg styles, Living Spaces](https://livingspaces.com/inspiration/ideas-advice/styles/all-about-tapered-legs): short, round and angled reads as mid-century
- [VIMLE leg heights, IKEA](https://www.ikea.com/se/en/customer-service/knowledge/articles/153g08f2-d39d-47e5-8c06-fb9321dd6578.html): sofa legs of 4 and 6.5 cm
- [Furniture leg height guide, Hammersmith](https://hammersmith.com.au/blogs/news/furniture-leg-height-guide): choosing leg heights
- [DIY hairpin leg table, Dwell](https://www.dwell.com/article/diy-hairpin-leg-table-e9b9d4b8) and [28 inch hairpin leg, Lee Valley](https://www.leevalley.com/en-us/shop/hardware/table-hardware/legs/legs/111126-28-inch-steel-hairpin-leg): rod sizes and heights
- [BufferGeometry source, three.js](https://github.com/mrdoob/three.js/blob/dev/src/core/BufferGeometry.js): `applyMatrix4` and normals (read in our installed copy)
- Inside-face tapers, from search summaries, not read in full: [Fine Woodworking forum](https://www.finewoodworking.com/forum/tapering-table-legs-on-inside-outside-or-all-around), [Woodworkers Institute](https://woodworkersinstitute.com/making-an-end-table-part-2/), [Canadian Woodworking](https://canadianwoodworking.com/project/build-a-gorgeous-hall-table/)
- Pedestal foot sizes, from search summaries, not read in full: [Homestyler](https://www.homestyler.com/article/the-ultimate-guide-to-designing-stable-and-ergonomic-pedesta), [Povison](https://www.povison.com/blog/buying-guide/pedestal-dining-table-guide-small-dining-rooms.html), [Fine Woodworking forum](https://finewoodworking.com/forum/pedestal-table-minimum-base-size)
- Legs under round and oval tops, from search summaries: [tablelegs.com](https://tablelegs.com/resources-how-tos/dining-table-design-basics) (about 10 cm overhang), [Fine Woodworking forum](https://finewoodworking.com/forum/placement-of-legs-on-an-eliptical-table)
