# Legs and frames

Researched 2026-12-19, revisited 2026-12-20. Builds on [rounded-and-bevelled-boxes.md](rounded-and-bevelled-boxes.md) and [soft-cushions-and-upholstery.md](soft-cushions-and-upholstery.md).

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

- A tapered leg is one `CylinderGeometry(top / 2, top · taper / 2, length)` (round) or the same with 4 segments turned 45° (square). For splay, set its length to the distance from top to foot and turn it with `quaternion.setFromUnitVectors(up, footToTop)`.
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

## Suggested issues (not filed: the drawing issue cap of 3 is full)

1. **Tapered, inset and splayed legs in the toolkit**: a `leg` piece with taper, inset and splay as real sizes; chairs, tables and coffee tables use it; feet stay in the footprint. Improves every legged piece at once.
2. **Sofas and armchairs on legs**: a raised base on 4–15 cm legs, with a plinth option; seat height unchanged.
3. **Merge each item's parts by shade**: one geometry and material per shade per item, so a chair is 2 draw calls, not 6.
4. **Tube and edge frames**: `tubeFrame` (bends at a fixed radius) and `edgeFrame`, for hairpin, sled and industrial pieces.

## Sources

- [CylinderGeometry, threejs.org](https://threejs.org/docs/pages/CylinderGeometry.html): separate top and bottom radii
- [TubeGeometry, threejs.org](https://threejs.org/docs/pages/TubeGeometry.html) and [CatmullRomCurve3, threejs.org](https://threejs.org/docs/pages/CatmullRomCurve3.html): tubes along curves
- [Tubes for railings, three.js forum](https://discourse.threejs.org/t/how-can-i-make-good-tube-with-three-js-for-example-railings/79506): the path must be a curve, not an array
- [Merging or instancing geometries?, three.js forum](https://discourse.threejs.org/t/merging-or-instancing-geometries/28713) and [InstancedMesh vs BatchedMesh, three.js forum](https://discourse.threejs.org/t/how-to-choose-between-instancedmesh-and-batchedmesh/81221): when each cuts draw calls
- [Splay angle on mid-century tapered legs, Fine Woodworking forum](https://finewoodworking.com/forum/splay-angle-on-mid-century-tapered-round-legs): 5–10° in practice
- [Tapered leg styles, Living Spaces](https://livingspaces.com/inspiration/ideas-advice/styles/all-about-tapered-legs): short, round and angled reads as mid-century
- [VIMLE leg heights, IKEA](https://www.ikea.com/se/en/customer-service/knowledge/articles/153g08f2-d39d-47e5-8c06-fb9321dd6578.html): sofa legs of 4 and 6.5 cm
- [Furniture leg height guide, Hammersmith](https://hammersmith.com.au/blogs/news/furniture-leg-height-guide): choosing leg heights
- [DIY hairpin leg table, Dwell](https://www.dwell.com/article/diy-hairpin-leg-table-e9b9d4b8) and [28 inch hairpin leg, Lee Valley](https://www.leevalley.com/en-us/shop/hardware/table-hardware/legs/legs/111126-28-inch-steel-hairpin-leg): rod sizes and heights
