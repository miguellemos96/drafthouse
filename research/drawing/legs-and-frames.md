# Legs and frames

Researched 2026-12-19, revisited 2026-12-20, 2026-12-21, 2026-12-23, 2026-12-25, 2026-12-26, 2027-01-01 and 2027-01-02. Builds on [rounded-and-bevelled-boxes.md](rounded-and-bevelled-boxes.md) and [soft-cushions-and-upholstery.md](soft-cushions-and-upholstery.md).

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

### Revisit, 2026-12-25: after #273, what the next pieces need

#273 landed: `legs` takes `inset`, `taper` and `splay`, and chairs and tables use them. This round ran today's `legs` at the sizes of the open catalog issues. Numbers only; nothing was rendered.

| Piece (issue) | Asked for: thickness, inset, splay | Splay drawn, per axis | Verdict |
|---|---|---|---|
| Sideboard 160 × 45, legs 15 tall (#149) | 4, 5, 3 | 2.1 cm (8°) | works as it is |
| TV unit 160 × 40, legs 15 tall (#150) | 4, 5, 3 | 2.1 cm (8°) | works |
| TV unit 160 × 30, legs 15 tall (#150) | 4, 5, 3 | 1.1 cm (4°) | works, straighter |
| Sofa 210 × 95 or armchair 80 × 85, legs 12 tall | 5, 6, 2 | 1.95 cm (9°) | works |
| Side table 45 × 45, square legs (#147) | 3, 2, upright | 0.45 cm | works |
| **Round stool Ø 40, legs 71 tall (#153)** | 3.5, 5, 6 | 3.8 cm (3°) | **leg tops stick out 0.5 cm past the round seat** |

#### Stool legs under a round seat

`legs` works on a rectangle, so a leg near the corner is outside a round seat. Seat Ø 40 in a 40 × 40 footprint:

| Inset | Splay per axis | Lean along the diagonal | Leg top past the seat's rim |
|---|---|---|---|
| 3 | 3.5 | 4.0° | 3.3 outside |
| 4 | 4.5 | 5.2° | 1.9 outside |
| 5 | 3.8 | 4.3° | 0.5 outside |
| **6** | 2.8 | 3.2° | **0.9 inside** |
| 7 | 1.8 | 2.0° | 2.3 inside |

- Use an inset of 6 for a Ø 40 seat. It leaves a small lean of about 3°, although the feet still have 3.75 cm of room to the edge of the footprint.
- More inset always means less splay, because `legs` lets inset and splay share the room to the middle. A stool that should look clearly splayed needs that rule loosened for tall legs. Don't change it for chairs and tables.
- A seat smaller than the footprint makes this worse: at Ø 34 the tops are only covered from an inset of 8, with under 1° of lean.
- Test for #153: every leg top lies inside the seat's circle.

**Footrest bars** must follow the lean. At height `y`, with `t = y / legHeight`, a leg's centre is `center + splay · (0.5 − t)` and its thickness is `size · (taper + (1 − taper) · t)`. For the stool above, at 32 cm: 13.8 cm from the middle on each axis, 2.9 thick. Run four bars between those points, ending at the leg centres.

**Footrest height:** #153 says about 30 below the seat. Most sources found here say 40–45 (one says 20–25). On a 75 stool, 40–45 puts the bar 30–35 off the floor. The issue's number stands unless a human changes it.

#### Long units need a middle leg

IKEA sells a separate, hidden 10 cm support leg for wide BESTÅ units. A set-back middle leg is optional detail for a 160–200 cm unit: it should stand well back from the front, so it stays out of sight.

#### Lathe: checked on our three.js

Corrects the 2026-12-21 section.

| Profile, 24 segments | Triangles | With zero area | Worst normal against its face |
|---|---|---|---|
| Disc foot + column, corners single | 240 | 48 | 86° (rims shade as if melted) |
| The same, corners doubled | 432 | 240 | 7.5° (same as a cylinder) |
| Two plain cylinders | 192 | 0 | 7.5° |
| Tulip, curved, 14 points | 624 | 72 | 62° at the one rim left single |

- **Doubling a corner works, but every doubled point adds 48 triangles with no area.** They draw nothing and still take up index space. Drop them from the index if it matters.
- **A disc foot plus a column is cheaper as two `cylinder` parts**, which the toolkit already has. #147's pedestal and #153's swivel base need no new piece. Keep `turned` for curves: tulip bases, flared basins and turned legs.
- **List the profile from the floor up.** From the top down, the solid is inside out (its volume comes out negative) and its faces are culled.
- **Double every sharp corner**, including where a foot's rim meets the curve.
- **Large tops and feet:** 24 segments sit 0.21 cm inside a true circle at Ø 50, and 48 segments 0.05 cm.

#### Order now

1. Rounded boxes from a table (#295, filed this round): it covers square legs too, and speeds up every template. Its normals must be copied, because `taperLeg` changes them.
2. Sofas and armchairs on legs, after #155.
3. Merge by shade. A splayed leg's shear is in its mesh's matrix, not its geometry, so apply `mesh.matrix` when merging, not just the position.
4. Contact patches that follow the feet; then `turned`, and the tube and edge frames.

### Revisit, 2026-12-26: tube and edge frames, tried in the app

The legs code hasn't changed since the last visit. This round covers the frames nobody had measured: a sled chair, a cantilever chair, a hairpin coffee table and a box-section console, drawn in a scratch copy of the app and looked at in screenshots.

#### Bent tubes: an own sweep, not `TubeGeometry`

`TubeGeometry` spaces its rings evenly along the path. It spends them on straight runs and cuts the bends. An own sweep puts rings only where the tube bends. Sled side 42 × 40, tube Ø 2.5, bend radius 5, 8 sides:

| Built with | Triangles | Vertices | Furthest off the true tube |
|---|---|---|---|
| **Own sweep, 4 steps per 90° bend** | **320** | **189** | **0.20 cm** |
| Own sweep, 2 steps | 192 | 117 | 0.50 |
| `TubeGeometry`, 24 rings | 384 | 225 | 1.24 (bends look cut off) |
| `TubeGeometry`, 64 rings | 1 024 | 585 | 0.26 |
| `TubeGeometry`, 128 rings | 2 048 | 1 161 | 0.14 |

- Building takes 0.03 ms with the sweep, against 0.26 ms for `TubeGeometry` with 128 rings (desktop, Node).
- The sweep is indexed, so it can merge with the table-built boxes of #295.
- **Sides:** use 8. In the screenshots 6 and 8 look the same, but a 6-sided tube can sit up to 13 % of its radius off the floor (0.17 cm here), depending on how it is turned.
- **Bend radius:** must be larger than the tube's radius. When it is smaller, the inside of the bend turns inside out. Twice the tube's radius is a safe minimum, and 4–6 cm looks right on chairs.
- **Open ends** need a flat cap, unless they end inside a seat or a top.

#### A hairpin's foot is a small U, not a point

Rounding a corner pulls the tube away from it, and the sharper the corner, the further. With a point at the floor, a 40 cm hairpin with a 1.3 bend ends **7.3 cm above the floor**. Give the foot two points 2.4 cm apart at rod height: it then touches the floor exactly.

General test: every frame's lowest point is on the floor. Check the rounded path, not the points it was given.

#### In the toolkit

One new piece, `tube(points, bend, thickness, { closed })`, gives one `Part` of a new shape, `tube`:

- **Model:** points in cm in item space, worked out from the item's size. Thickness and bend radius stay the same at any size, so nothing stretches. The bend is capped at half of each neighbouring straight run.
- **Bounds:** the box around the points, plus half the thickness on each side. Contact, clash and footprint checks need the part's real `size` and `center`, so the builder must fill them in.
- **Scene:** at each corner, an arc of `ceil(4 × turn / 90°)` steps. Carry the ring's direction along by the smallest turn from one ring to the next, so it doesn't twist.
- **Closed loops:** the flat loops tried here (a sled side) meet with no twist. A loop that bends in 3D may not, so test for it.

| Piece | Tubes | Parts in all | Points (one side) |
|---|---|---|---|
| Sled chair | 2 closed loops + 2 back posts | 6 | the loop's 4 corners |
| Cantilever chair | 1 | 3 | 10, from one back post down, around the floor and up the other |
| Hairpin table | 4, one per leg (2 rods each) | 5 | 4: top, two at the foot, top |

The cantilever frame is the best value: a whole chair in 3 draw calls, against 6 for today's four-legged one.

#### Box-section frames: plain `box` parts

- Uprights run the full height, and rails fit between them, as in the toolkit's `frame`. No faces overlap, so nothing should flicker (only still screenshots were checked). Keep the edges sharp: a chamfer would show a seam at each joint.
- A console with a top, a shelf and two rings of rails is 14 parts, 12 of them bars, so it is 14 draw calls. This is the piece that gains most from merging by shade: it would drop to 2.
- 2.5 cm bars look right on an 80 cm console.

#### The dark mat spoils open frames

In every screenshot the worst fault is not the frame but the contact patch: a solid dark rectangle under a piece that only touches the floor along thin lines. The feet rule in [soft-shadows-and-ambient-occlusion.md](soft-shadows-and-ambient-occlusion.md) fixes it, but it looks for small parts that touch the floor. A sled or cantilever tube is one large part, so the rule needs the tube's **runs along the floor** (pairs of path points at floor height), not its box.

The rods' own sun shadows are too thin to notice, on both quality levels. No fix is needed.

#### Sizes

| Part | Size | Source |
|---|---|---|
| Sled or cantilever tube | Ø 2.5 (default); 2.2 also looks right | one 1-inch listing, from a search summary; the rest judged in the app |
| Box-section bar | 2.5 on consoles and shelves, 4–5 on tables and desks | 4 and 5 cm are stock steel sizes; 2.5 judged in the app |
| Bend radius | 5–6 on chairs, 1.3 at a hairpin's foot | no source found; judged in the app |

#### Order now

1. Contact patches that follow the feet, including tube runs.
2. Merge each item's parts by shade.
3. Sofas on legs, after #155.
4. `tube`, filed with the first piece that needs it (a sled or cantilever chair for #120, or a hairpin coffee table). Box-section frames need nothing new, so any catalog issue can use them today.

### Revisit, 2027-01-01: leg colour, rails and middle feet, tried in the app

#119 landed, so classic and scandi sofas now stand on feet. That settles "sofas on legs" for them. The modern sofa and the armchair still stand on the floor. Three changes were drawn in a scratch copy of the app and compared in before and after screenshots.

| Change | Looks | Extra parts | Existing tests | Verdict |
|---|---|---|---|---|
| **Wooden feet keep their own wood colour** | the biggest gain on sofas | 0 | all 905 model and scene tests pass | file first |
| **Rails (aprons) under tables and chairs** | tables and chairs stop looking like a board on sticks | 4 per piece | break: they count a table's or chair's parts | make it a style, in #120 |
| **Middle feet under long sofas** | a 280 sofa no longer spans its whole width in the air | 2 | break: they count a sofa's feet | small; do it with other sofa work |

#### A sofa's wooden feet are the colour of its fabric

`partMaterial` only shades the item's colour, so a green sofa stands on dark green "wooden" legs. It shows on any sofa that isn't brown.

- Add an optional `colour` to `Part`, and draw `shadeColour(part.colour ?? item.colour, part.shade)`. That is one line in `src/scene/items.ts`.
- Tried: `#b58a5c` (light oak) on scandi legs, `#6b4a32` (dark walnut) on classic bun feet, no shade on either. Keep the two colours as named constants in the model.
- The red clash tint starts from the colour stored on each mesh, so it should need no change (read in the code, not tried).
- Merging by shade must then group by colour and shade, not by shade alone.
- Only for legs under upholstery. Wooden tables and chairs keep taking the item's colour.
- The same field would let a bed's mattress stay pale while its frame takes the colour. Not tried.

#### Rails

A board between each pair of legs, right under the top or the seat.

| | Table | Chair |
|---|---|---|
| Height, at most 15 % of the leg | 8 | 5 |
| Thickness, at most 60 % of the leg | 2 | 2 |
| Set back from the legs' outer faces | 0.5 | 0.4 (10 % of the leg) |
| Clear height left under it | 63 | 36 |

- **Run each board to the legs' centres, not to their inner faces.** Legs taper from the very top, so a board cut to the gap at the top leaves an opening at its lower edge: 0.2 cm on a table, 0.3 on a chair.
- **Place it on the legs where they are at the rail's height**, using the centre formula from the 2026-12-25 revisit, so it follows a splay.
- Sharp-edged boxes, 12 triangles each. The ends are hidden in the legs.
- Checked on 2 268 combinations of size, outline and template, from 10 to 400 cm: every rail stays inside the item.
- Round and oval tops work unchanged, because the rails join the legs. On an Ø 110 table the rails sit 23 cm in from the rim and are hardly seen from above.
- 8 tall suits the usual 7.5–11.5 range. The 63 left under a 75 table is in the 61–66 range one guide gives for knees, but under the 68.5 of accessible tables.
- **They cost 4 draw calls per piece**: a table goes from 5 to 9 and a chair from 6 to 10. Merge by shade first if many chairs get them.
- **Where:** classic, farmhouse and scandi styles in #120. Modern metal-legged tables have none.
- The same piece, lower down, is a stretcher or a stool's footrest (#153).

#### Middle feet

Today every styled sofa has four feet in its main rectangle, whatever its width. Between foot centres that leaves 196–198 cm on a 210 sofa and 266–268 on a 280.

- Shop and repair guides say a sofa over about 180 needs a middle support.
- Rule tried: split the width into bays of at most 180 and put a front and a back foot at each joint. That gives one extra pair from 181 to 360 wide.
- Middle feet stand upright, in line with the **tops** of the outer feet.
- On a chaise or corner sofa the main rectangle still gets its pair. The side's own feet are unchanged.

#### Issue text, ready to file when a slot frees up

> **Title:** Wooden sofa feet keep a wood colour
>
> **What:** a sofa's wooden feet are drawn in wood, not in a darker shade of its fabric.
>
> **Done when**
> - A toolkit part can carry its own colour; a part without one takes the item's colour, as today.
> - Scandi sofa legs are light oak and classic bun feet dark walnut, whatever the sofa's colour.
> - A clashing sofa still turns red, feet included, and goes back to its own colours.
> - Unit tests: the feet's colour doesn't change with the item's colour; every other part's does.

#### Order now

1. Wooden feet in their own colour (text above).
2. Merge each item's parts, by colour and shade.
3. Contact patches that follow the feet.
4. Rails, as part of the styles in #120. Middle feet with the next sofa change.

### Revisit, 2027-01-02: a wooden bed on legs, tried in the app

[bedroom.md](../catalog/bedroom.md) lists a scandi bed: thin side rails, tapered legs, a slatted or plain headboard. Today's bed is a solid box down to the floor. The new one was drawn in a scratch copy of the app (`47a1d10`), 160 and 90 cm wide, with a plain and a slatted headboard, bare and with the bedding from [soft-cushions-and-upholstery.md](soft-cushions-and-upholstery.md). Judged from screenshots on a desktop PC with software rendering.

**It needs no new toolkit piece.** Both headboards read well. The floor showing under the bed is what makes the room feel lighter.

#### Parts, from today's pieces

| Part | Rule (cm) |
|---|---|
| Side rails and foot rail | 3 thick, 14 tall (at most half the rail's top). Top at 30, or 30 % of the height. The foot rail fits between the side rails |
| Board under the mattress | 2 thick, between the rails, right under the mattress. Without it you could see up into the bed |
| Front legs | the two front legs of `legs(size, 6, rail bottom, 'box', { inset: 2, taper: 0.6, splay: 3 })` |
| Headboard posts | 5 × 5, from the floor to the full height. They are the back legs, so don't draw back legs as well |
| Plain headboard | 2.5 thick, between the posts, from the rails' bottom to 2 below the posts' top |
| Slatted headboard | level boards, 10 tall and 2 thick, one per 16 of height: `floor((height − rail bottom − 2) / 16)` |
| Mattress | sunk 4 into the rails, 1 clear of them all round. Its top stays at half the height, as today |
| Bedding | as wide as the space between the rails, with its hem just inside them. Here the duvet must not hang over the outside |

- All the wood uses one shade, except the board underneath.
- Small beds: fall back to today's bed under 60 wide, 120 deep or 30 high, as for bedding.
- **Checked in Node:** 76 125 sizes from 60 × 120 × 30 to 400 × 400 × 400, for each version. Every part has a positive size and stays inside the bed's box. For the splayed legs the check allowed 1.2 cm, since it measures the leg's box and not its narrower foot.
- **Middle leg:** IKEA says beds from 140 wide need a middle beam. It can't be seen from normal views, so don't draw it.

#### Cost

| Bed | Parts at 160 × 205 × 90 | Triangles | Vertices |
|---|---|---|---|
| Today | 3 | 996 | 2 988 |
| On legs, plain headboard | 10 | 1 560 | 4 680 |
| On legs, slatted headboard | 13 | 1 884 | 5 652 |
| Slatted, with bedding | 17 | 3 860 | 9 584 |

The cost is draw calls, not triangles. Merged by surface and shade, the 17 parts would become 5. A taller slatted headboard adds a part every 16 cm.

#### What still looks wrong

The whole floor under the bed is a flat dark mat, the same problem as under open frames. It is more noticeable here, because a bed covers so much floor. The contact patch rule in [soft-shadows-and-ambient-occlusion.md](soft-shadows-and-ambient-occlusion.md) should fix it; it wasn't tried on this bed.

#### Tests

With this bed as the default, 5 of 918 model and scene tests fail. They pin today's bed: its part count and order, its surfaces, its edges and its 20 cm mattress. So add it as a second style, with today's first. Bed styles belong to #121, which is waiting on `needs-info`.

Not tried: a real tablet, frame times, low quality, upright slats, and a metal frame.

#### Issues

None filed: the `drawing` label is at its cap (#155, #295, #311). Issue text, for when a slot frees up:

> **Title:** Draw a wooden bed on legs, with a plain or slatted headboard
>
> **Research:** research/drawing/legs-and-frames.md
> **What:** Two bed styles with rails, tapered front legs and a headboard on posts.
>
> - The bed has two new styles, one per headboard. Today's bed stays the default.
> - The mattress top is at the same height as in today's bed.
> - The slats keep their size, and a taller headboard gets more of them (unit tests at 80, 100 and 120 high).
> - Every part stays inside the bed's size from 10 to 400 cm. Under 60 wide, 120 deep or 30 high, the styles draw today's bed.
> - sizes: 90–180 wide, 190–210 deep, 80–120 high; default 160 × 205 × 90.
> - The styles show in the catalog and the gallery, and the PR has the e2e screenshot.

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

(Superseded: see the 2026-12-26 revisit. Use an own sweep instead of `TubeGeometry`, and plain boxes for edge frames.)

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

- [Slatted bases and middle beams, IKEA](https://www.ikea.com/nl/en/customer-service/knowledge/articles/27d69g5b-c31f-4e05-8965-35bc71f22534.html) and [Why are slatted bases sold separately, IKEA](https://www.ikea.com/fi/en/customer-service/knowledge/articles/18f37d0f-9e18-4b20-b5ef-fge28e744ef7.html): a middle beam from 140 cm wide (read as search summaries)
- Rail heights and knee room, from search summaries, not read in full: [Refined Space](https://refinedspace.net/furniture/dining-table-dimensions/), [Richard F. Gentry](https://www.richardfgentry.com/post/how-do-you-place-dining-table-legs-for-stability), [SizeMarker, accessible tables](https://www.sizemarker.com/blog/ada-clearance-dimensions-furniture)
- Middle feet under long sofas, from search summaries, not read in full: [Sofa Reality](https://sofareality.world/problems/sagging-in-middle), [Kuki, sectional sofa legs](https://www.gdkuki.com/Metal-Furniture-Legs-for-Sectional-Sofas-End-Legs-Corner-Supports-and-Center-Feet-id08271235.html)
- [TubeGeometry](https://github.com/mrdoob/three.js/blob/dev/src/geometries/TubeGeometry.js) and [CurvePath](https://github.com/mrdoob/three.js/blob/dev/src/extras/core/CurvePath.js) source, three.js: rings evenly spaced along the path (read in our installed copy)
- Tube and bar sizes, from search summaries, not read in full: a 1-inch sled base (the summary did not say which page), [square tube sizes, MacSteel](https://shop.macsteel.co.za/specsheets/ts_chpp_0002.pdf)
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
- Lathe corners, from search summaries: [doubling profile points, three.js forum](https://discourse.threejs.org/t/lathebuffergeometry-face-normals-seam-issues/32065), checked here by running it
- Footrest heights, from search summaries: [By-Crea](https://by-crea.com/pages/footrest-height-importance), [Megafurniture](https://megafurniture.sg/apps/aeo/ai/md/default/articles/743051100275.md)
- Middle legs, from search summaries: [BESTÅ supporting leg, IKEA](https://www.ikea.com/de/en/p/besta-supporting-leg-grey-50293604/)
- Pedestal foot sizes, from search summaries, not read in full: [Homestyler](https://www.homestyler.com/article/the-ultimate-guide-to-designing-stable-and-ergonomic-pedesta), [Povison](https://www.povison.com/blog/buying-guide/pedestal-dining-table-guide-small-dining-rooms.html), [Fine Woodworking forum](https://finewoodworking.com/forum/pedestal-table-minimum-base-size)
- Legs under round and oval tops, from search summaries: [tablelegs.com](https://tablelegs.com/resources-how-tos/dining-table-design-basics) (about 10 cm overhang), [Fine Woodworking forum](https://finewoodworking.com/forum/placement-of-legs-on-an-eliptical-table)
