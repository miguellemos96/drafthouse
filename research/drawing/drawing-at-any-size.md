# Drawing at any size without stretching

How a template stays right when the owner types any width, depth or height: arms, legs, cushions, doors and edges keep their real sizes (spec, "Furniture", Styles). Researched 2026-12-20.

## Four rules

| Rule | What it means | Example |
|---|---|---|
| **1. Build at real size** | Every geometry is built from its part's size in cm. Never scale a unit shape. | A rounded box built 200 × 40 × 90 keeps a 5 cm radius. Scaling a 1 × 1 × 1 rounded box to that size turns its corners into ovals. |
| **2. Fixed details, capped** | A detail has a real size in cm, shrunk only when the item is too small for it: `min(cm, share × size)` | A tabletop is 4 cm thick, but never more than 10 % of the height. Today's templates already use this pattern everywhere. |
| **3. Repeat, don't stretch** | Repeated pieces are counted from the length: `count = clamp(round(length / module), min, max)`, and each piece gets `length / count`. | A 300 cm sofa gets 4 seat cushions of ~67 cm each, not one 260 cm cushion. A 250 cm wardrobe gets 5 doors of 50 cm, not 2 doors of 125 cm. |
| **4. Patterns in cm** | UVs come from positions in cm, so a texture repeats instead of stretching. | Covered in code-made-textures.md (`boxUv`). |

## How the app does today

| Piece | Today | Stretches? |
|---|---|---|
| Rounded boxes (`roundedBox`, `cushion`) | Built at real size, radius capped at half the smallest side | No (rule 1 ✓) |
| Fixed details in templates | `Math.min(4, height * 0.1)` and the like in almost every template | No (rule 2 ✓) |
| Shelves (`shelfCount`) | Count from height ÷ shelf spacing | No (rule 3 ✓): the one repeated piece done right |
| Sofa seat and back (`sofas.ts`) | One seat cushion and one back cushion across the full inner width | **Yes.** A 3-seater reads as a bench; a 2-seater and a 4-seater look the same |
| Wardrobe doors | Always 2 doors, each half the width | **Yes.** At 250 cm wide, each door is 125 cm |
| Cylinders (`items.ts`) | A unit cylinder scaled to the part's diameters | Not yet: a plain cylinder has nothing to stretch. A tapered leg or a cylinder with a rounded edge would (see legs-and-frames.md) |
| Item scaling | Items are rebuilt from parts at each size, never `group.scale` | No ✓. Only imported `.glb` models stretch, and the spec allows that |

## Module sizes

| Repeated piece | Module (cm) | Count range | Source / note |
|---|---|---|---|
| Sofa seat cushion | 55–75, aim ~65 | 1–4 per straight run | Seat widths: 2-seater 140–180 cm, 3-seater 180–230 cm overall; ~60 cm per seat ([Which?](https://www.which.co.uk/reviews/sofas/article/choosing-a-sofa/how-to-buy-a-sofa), [Castlery](https://www.castlery.com/us/blog/sofa-sizes-and-dimensions)). Many 3-seaters use 2 wide cushions, so a style can choose its module |
| Sofa back cushion | same count as the seat | — | Back cushions line up with the seat cushions |
| Wardrobe hinged door | 40–60, aim 50 | 1 per ≤ 60 cm, then by module | IKEA PAX doors are 25 or 50 cm on 50/75/100 cm frames ([IKEA](https://www.ikea.com/ie/en/customer-service/knowledge/articles/5042fe04-6609-4fdf-96fb-bd2f5e0d385e.html)) |
| Sliding wardrobe door | 75–100 | 2–3 | Fewer, wider panels |
| Drawer front (chest, dresser) | 40–90 wide; 15–25 tall | by height | Columns by width, rows by height |
| Bed or headboard slat, tufting button | 8–15 spacing | by width | Decorative; a style option |
| Shelf | existing `SHELF_SPACING` | by height | Already done |

## Techniques

| Technique | What it does | Cost | Fits the toolkit |
|---|---|---|---|
| `modules(length, target, min, max)` | Pure model helper: returns the piece widths for a run, all equal, with an optional gap in cm | None: a few numbers | `src/model/toolkit.ts`. Unit tests: 300 cm at 65 rounds to 5, capped to 4 by `max`; widths sum to the length minus the gaps; never fewer than `min` |
| Gaps in cm | Space between repeated pieces (door gap 0.3–0.5 cm, cushion gap 0) stays fixed in cm | None | The same helper takes the gap |
| Ends fixed, middle stretched (9-slice / 27-slice) | Split a shape into corners, edges and middle; only the middle grows | Moves vertices once per build | What a real-size rounded box already does in effect. A general 27-slice only matters for imported meshes, which the spec lets stretch. Skip |
| Shrinking order | When the item is smaller than its details, decide what gives way: legs and arms keep a minimum, the seat shrinks first, and measurements that can't fit are flagged | None | `sofaProblems` already flags impossible measurements. New styles need the same limits |
| Instancing without scale | `InstancedMesh` only for copies of the same size | — | A scaled instance stretches its rounded edges. Instance only identical pieces (legs of one size) |
| Gallery at three sizes | The gallery draws each style at its minimum, default and maximum size | A few extra renders on the gallery page | The owner sees any stretch at a glance; a cheap check for every new style |

## Sketch (own words)

```ts
/** Splits a run of `length` cm into equal pieces close to `target` cm, `gap` cm apart. */
export function modules(length: number, target: number, min = 1, max = Infinity, gap = 0): number[] {
  const count = Math.max(min, Math.min(max, Math.round(length / target) || 1))
  const each = (length - gap * (count - 1)) / count
  return Array.from({ length: count }, () => each)
}

// sofa: one seat and one back cushion per module across the inner width
const widths = modules(innerWidth, style.cushionModule, 1, 4)
let x = left + arm
for (const w of widths) {
  parts.push(...cushion(x, x + w, 0, seat, rear, rear + d), ...cushion(x, x + w, seat, h, rear, rear + back))
  x += w
}
```

Cushions then meet at the seams with their own rounded edges, which is also what makes a sofa read as soft at room scale (see soft-cushions-and-upholstery.md).

## Order of work

1. `modules` helper in the toolkit, with unit tests.
2. Sofa seat and back cushions split by module (straight runs, then chaise and corner).
3. Wardrobe doors by module; drawers by column and row.
4. Gallery shows each style at minimum, default and maximum size.

## Revisit (2026-12-20, evening)

No changes to `src/model/` since the first round, so the "How the app does today" table still holds. What is new is the open work around it.

| Finding | Detail | What it means |
|---|---|---|
| Sofa cushions per seat are already filed | #155 (crowned cushions, blocked by #145) asks for "a base plus one seat cushion per seat (55–75 cm wide each, 0.5–1 cm gaps)" and matching back cushions | The `modules` helper should land with #155, as its first unit-tested piece. A separate cushion-count issue would duplicate it. |
| Split after the base, not before | `sofaParts` draws each seat as one `cushion` block from the floor (`y0 = 0`) up to `seatHeight`, running under the back | Splitting today's block by module would cut seams through the whole seat down to the floor. Split only the cushion layer that #155 puts on a firm base. The base and the arms stay whole. |
| Chaise and corner runs | The chaise and the corner's second side are their own `cushion` calls (`sofas.ts`) | Count modules per straight run. The chaise seat is one cushion along its length (a chaise is one long cushion, ~130–170 cm). On a corner sofa, the corner square is its own cushion and each arm of the L is counted separately. |
| Wardrobe doors still 2 at any width | `templates.ts` `wardrobe`: `doorWidth = (width - gap) / 2`. At the 100 cm default this is right; at 200–250 cm each door is 100–125 cm | Not filed, and not covered by #145, #146 or #155. File it once a `drawing` slot frees up (the label is at its cap of 3): wardrobe doors by `modules(width, 50, 1, 6, gap)`, at least 1 door at ≤ 60 cm. |
| No other repeated pieces yet | The catalog has no chest of drawers, dresser or headboard with slats. The kitchen pieces (`oven`, `fridge`, `washer`) are single appliances | Drawer rows and columns wait until the catalog lane's dresser or chest template lands. |
| The gallery doesn't exist yet | The spec describes it (Help, then Gallery), but there's no code for it in `src/` | "Gallery at three sizes" becomes a line in the gallery's own issue, not an issue of its own. |
| Count changes at the boundaries | `round(length / target)` flips the count at 1.5 × target (≈ 97 cm for 65 cm cushions) | Fine: sizes are typed, not dragged, so the count doesn't flicker. Unit-test both sides of a boundary so the jump is deliberate. |

Updated order of work: (1) `modules` helper, with #155's seat and back cushions; (2) wardrobe doors by module (to file); (3) drawers when a chest template exists; (4) min, default and max sizes on the gallery.

No new issues this round: the `drawing` label is at its cap of 3 open issues (#145, #146, #155).

## Revisit 2 (2026-12-21)

New since the last round: #146 (round-cornered and oval tabletops and rugs) landed, with a new `roundedSlab` part drawn as an `ExtrudeGeometry` (`src/scene/items.ts`). Sofas and wardrobes are unchanged, `modules` doesn't exist yet, and #155 is still open (blocked by #145).

| Finding | Detail | What it means |
|---|---|---|
| Slabs follow rule 1 | `roundedSlab` builds the outline at real size; the corner radius stays fixed in cm and is capped at half the shorter side; `oval` is a stadium with round ends half the depth across | ✓ No stretch. A 200 × 100 oval keeps 50 cm round ends and grows a straight middle, which is how racetrack tables look |
| Slab UVs are already in cm | three's default extrude UV generator uses the vertex x and y for the caps and the side walls (`ExtrudeGeometry.js`, `WorldUVGenerator`) | ✓ Rule 4 holds for slabs without extra work. Only the rotation matters: after `rotateX`, cap UVs run along X and Z, so wood grain on a tabletop follows the width |
| Corner segments are fixed | `curveSegments: CORNER_SEGMENTS / 2` = 3, and three doubles that for an arc (`CurvePath.getPoints`): 6 steps per quarter, 15° each, at any radius | The chord's sag is `r × (1 − cos 7.5°)` ≈ 0.009 r: 0.04 cm at a 5 cm corner, **0.4 cm on a 90 cm deep oval table**, 0.6 cm on a 140 cm oval rug. Small corners waste nothing; big ovals show a polygon outline |
| Slab sides are faceted | `ExtrudeGeometry` is non-indexed and calls `computeVertexNormals()`, so every side-wall face keeps its own flat normal | A 15° jump in shading between facets: an oval tabletop's edge shows ~24 visible bands per end. This is the worse of the two problems, and it grows with the radius |
| Unit-cylinder scaling | `partGeometry` still scales a unit cylinder to the part's diameters | Still fine for straight cylinders. Tapered or rounded-edge cylinders (legs-and-frames.md) must be built at real size, as before |

### Technique: segments by sag, creased normals

| Technique | What it does | Cost |
|---|---|---|
| Segments from the radius | Steps per quarter = `clamp(ceil((π/2) / (2·acos(1 − tol/r))), 3, 16)` with `tol` = 0.1 cm. Gives 4 at r = 5 cm, 7 at r = 15 cm, 12 at r = 45 cm | Pure function, unit-testable in the model. A 45 cm oval about doubles its triangles, to a few hundred; tiny next to a sofa |
| Creased normals | `toCreasedNormals(geometry, creaseAngle)` from three's `BufferGeometryUtils` (present in our r187) averages normals between faces less than `creaseAngle` apart and keeps sharper edges crisp | One pass per build. With a 50° crease the 15° (or smaller) corner facets and the 45° bevel steps blend, while the 90° edge between top and side stays sharp when there's no bevel |
| Cache by size | Geometry already rebuilds per item; caching by (width, depth, height, radius, bevel) avoids redoing the creasing on every drag (see performance-on-tablets.md) | Optional; the same cache key as rounded boxes |

Sketch (own words):

```ts
// model: how many steps a quarter circle of radius r needs so no chord sags more than tol cm
export const arcSteps = (r: number, tol = 0.1, min = 3, max = 16) =>
  r <= tol ? min : Math.min(max, Math.max(min, Math.ceil(Math.PI / 2 / (2 * Math.acos(1 - tol / r)))))

// scene: build the slab with that count, then smooth the curved sides
const steps = arcSteps(part.cornerRadius ?? 0)
const g = new THREE.ExtrudeGeometry(shape, { curveSegments: Math.ceil(steps / 2), /* bevel as today */ })
return toCreasedNormals(g, THREE.MathUtils.degToRad(50))
```

`curveSegments` is doubled for arcs, so pass half the steps, rounded up.

### What to file

| Work | Status |
|---|---|
| Wardrobe doors by module (rule 3) | **Filed this round as #247** (one `drawing` slot was free) |
| Slab segments by radius and creased normals | To file at the next free slot; small, and it fixes every oval and round-cornered table and rug at once |
| Sofa cushions by module | Still part of #155 |
| Drawers by column and row | Waits for a chest or dresser template |

## Sources

- [Which?, how to buy a sofa](https://www.which.co.uk/reviews/sofas/article/choosing-a-sofa/how-to-buy-a-sofa): 2-seater 140–180 cm, 3-seater 180–220 cm.
- [Castlery, sofa sizes and dimensions](https://www.castlery.com/us/blog/sofa-sizes-and-dimensions): overall lengths and seat depths.
- [Houzz, seat depth and cushions](https://www.houzz.com/magazine/sofa-secrets-how-to-choose-the-right-seat-depth-and-cushions-stsetivw-vs~76263363): two or three seat cushions on a three-seater.
- [IKEA, PAX sizes](https://www.ikea.com/ie/en/customer-service/knowledge/articles/5042fe04-6609-4fdf-96fb-bd2f5e0d385e.html): 25 and 50 cm doors on 50, 75 and 100 cm frames.
- [9-slice scaling (Wikipedia)](https://en.wikipedia.org/wiki/9-slice_scaling): fixed corners, stretched middle; the 27-part 3D version.
- [three.js forum: scaling without stretching](https://discourse.threejs.org/t/how-is-this-3d-model-able-to-scale-projection-and-height-without-stretching/62686): moving vertices to keep fixed distances to the edges.

## Revisit 3 (2026-12-23)

New since the last round: wood and fabric textures (#118). This round ran every template at its default size and with each dimension doubled, and compared the parts.

### Wood grain turns when an item is resized

`grainAxis` (`src/model/surfaces.ts`) runs the grain along each part's longest side. That's right for legs, boards and most tops, but a near-square part flips when one side passes the other. Output of the real templates (x = across the width, y = upright, z = front to back):

| Piece | Size (cm) | Grain today | What looks wrong |
|---|---|---|---|
| Wardrobe body | 100 × 60 × 200 | body y, doors y | Fine |
| Wardrobe body | 200 × 60 × 200, 250 × 60 × 236 | **body x**, doors y | The sides, seen next to the doors, no longer run upright like them |
| Bed headboard | 160 × 210 × 100 | x | Fine |
| Bed headboard | 90 × 200 × 100 (a single bed) | **y** | A single and a double of the same bed don't match |
| Desk sides | 120 × 60 × 75 | y | Fine |
| Desk sides | 160 × 80 × 75 | **z** | The sides change from upright to front-to-back between a 70 and an 80 cm deep desk |
| Chair back | 45 × 50 × 85 / 45 × 50 × 100 | x / **y** | Two sizes of one chair differ |
| Chair seat | 45 × 50 / 50 × 50 | z / **x** | Same |

**Rule 5, to add to the four above: grain belongs to the piece's job, not its proportions.** Let the template say it, and keep the longest side as the fallback:

| Part | Grain |
|---|---|
| Legs, uprights, wardrobe and desk sides, tall doors | upright (y) |
| Headboard, shelves, drawer fronts, TV unit and sideboard fronts | across (x) |
| Chair seat | front to back (z) |
| Chair back | across (x) for a plain board, upright for slats |
| Tabletop | longest side, as today: a table can be placed either way round |

Upright doors and level drawer fronts match what the woodworking sources describe. They say nothing on headboards or chair seats: those rows are our choice, made to match the default sizes today.

```ts
// Part gets an optional field; writeSurfaceUvs reads it first.
grain?: Axis // missing: the part's longest side
const grain = part.grain ?? grainAxis(part.size)
// toolkit: sidePanels() and legs() set 'y' themselves, so most templates change nothing
```

Cost: none at run time. Tests: for each wood template, the grain of every part is the same at its smallest, default and largest size (tabletops excepted).

### What still stretches

| Piece | Doubled | Result | What to do |
|---|---|---|---|
| Shelf boards | width 80 → 160 | One 156 cm board with nothing under its middle | Add uprights: bays of `modules(width, 80, 1, 6)`. Guides put the limit for an 18 mm loaded shelf at about 60–90 cm, so a longer span looks wrong as well as weak |
| Fridge doors | width 60 → 120 | Two 120 cm wide doors, one above the other | Above ~80 cm, two doors side by side. A style for the catalog lane, not a size rule |
| Sofa and armchair seat and back | width | One cushion | #155 |
| Wardrobe doors | width | Two doors of 100 cm | #247 |
| Hob burners | width 60 → 120 | Still 4, 16–20 cm across, spread out | Fine up to ~80 cm |
| Bed | width 160 → 320 | One mattress | Fine: 200 cm is the widest common bed |
| Tables, desks, TV units, baths, basins | any | Fixed details keep their size | Fine |

The rest pass: legs, tops, sides, tanks, rims and door thicknesses all keep their size in cm or stop at their cap.

`modules` comes with #247 or #155, whichever lands first. Shelf bays should wait for it.

### What to file, in this order

| Work | Status |
|---|---|
| `grain` on `Part`, set by the toolkit's legs and side panels and by the bed, wardrobe and chair | New. Small, model-only, and fixes every wood piece |
| Shelf bays by width | New. Needs `modules` |
| Slab segments by radius and creased normals | Still to file |

Not filed: the `drawing` label is at its cap of 3 open issues (#145, #155, #247).

Sources for this revisit:
- [Composing with grain (Woodcraft)](https://www.woodcraft.com/blogs/wood/composing-with-grain)
- [Using grain pattern to choose lumber (Popular Woodworking)](https://popularwoodworking.com/design-matters/using-grain-pattern-to-choose-lumber)
- [Harmonious grain (Canadian Woodworking)](https://canadianwoodworking.com/?p=54641)
- [Shelf design guidelines (WoodBin)](https://woodbin.com/?p=1129): practical shelf spans.

## Revisit 4 (2026-12-23, evening): smooth round slabs, tried in the app

Tried on the real `roundedSlab` parts in a scratch copy of `src/scene/items.ts`, with screenshots of an oval and a rounded table.

**Correction: don't use `toCreasedNormals` on bevelled slabs** (our advice in Revisit 2). The first bevel step meets the flat top at a small angle, so any useful crease angle blends the two: the top's own normals tilt by up to **17°** at the rim, at both 30° and 50°. The top is a few long triangles, so that tilt spreads across it as uneven shading. Rugs have no bevel and are not affected.

**Use exact normals instead.** The slab's shape is known, so each side normal can be worked out: outward from the nearest corner's centre, tipped up along the round bevel. The flat top and underside stay untouched (0° moved).

| Slab | Today: steps, sag, triangles | Steps by radius: steps, sag, triangles |
|---|---|---|
| Table 160 × 90, 15 cm corners | 6, 0.13 cm, 332 | 8, 0.07 cm, 428 |
| Oval table 160 × 90 | 6, 0.38 cm, 308 | 12, 0.10 cm, 596 |
| Round table 120 | 6, 0.51 cm, 284 | 14, 0.09 cm, 668 |
| Oval rug 200 × 140 | 6, 0.60 cm, 100 | 16, 0.08 cm, 260 |
| Round rug 300 | 6, **1.28 cm**, 92 | 16 (the cap), 0.18 cm, 252 |

Steps are per quarter circle. On screen, today's oval table has a visibly many-sided rim; with both changes it is a clean curve. Building stays under 1 ms per slab, with no extra draw calls.

```ts
// after the texture coordinates are written; cx, cz = half the size less the corner radius
for each vertex whose normal isn't straight up or down:
  out = (x, z) − (clamp(x, −cx, cx), clamp(z, −cz, cz)), made 1 long
  up  = bevel ? clamp((|y| − (height / 2 − bevel)) / bevel, 0, 1) : 0
  normal = (out.x · √(1 − up²), sign(y) · up, out.z · √(1 − up²))
```

Three traps:
- **Order:** smooth the normals after `writeSurfaceUvs`. It picks each vertex's texture face from its normal, so with smooth normals one triangle could mix two faces and smear.
- **Fewest steps is 6, not 3:** `items.test.ts` expects `CORNER_SEGMENTS` to be 6. Use `arcSteps(r, 0.1, 6, 16)`, so small corners stay as they are.
- **Bevel equal to the corner radius:** the vertices on the top's edge then sit on the corner's centre and have no outward direction (the prototype's normals went wrong there). No template does this today (table corners are at least 3 cm, bevels at most 1 cm), but `roundedSlab` allows it: keep the old normal in that case and test it.

### Grain by size, checked again after the new legs (#273)

The grain still follows the longest side, so it still turns between common sizes:

| Piece | Turns between |
|---|---|
| Chair seat | 45 × 50 (front to back) and 50 × 50 (across) |
| Chair back | 85 and 100 cm tall |
| Desk sides | 60 and 80 cm deep |
| Bed headboard | 90 and 160 cm wide |
| Wardrobe body | 100 and 200 cm wide |

Table legs and chair legs stay upright at every size tried. Shelf boards also turn when the shelf is as deep as it is wide (30 × 30), which looks fine.

### What to file, in this order

| Work | Status |
|---|---|
| Round slabs: steps by radius and exact normals | To file next: small, visible, and fixes every oval and rounded table and rug |
| `grain` on `Part` (Revisit 3) | To file |
| Shelf bays by width | Needs `modules` (#247 or #155) |

Not filed: the `drawing` label is at its cap of 3 open issues (#155, #247, #284).

Sources for this revisit:
- [Can an ExtrudeGeometry's normals "remember" the shape it was made from? (three.js forum)](https://discourse.threejs.org/t/can-an-extrudegeometrys-normals-remember-the-shape-it-was-made-from/74029), read as a search summary: the usual answer is `toCreasedNormals` or your own normals.

## Revisit 5 (2026-12-26): steady wood grain and shelf bays, tried in the app

New since the last round: `modules` landed with the wardrobe doors (#247), so wide wardrobes now get more doors. Both remaining rules were tried in a scratch copy of `src/`: all 1 319 unit tests and 88 e2e tests pass with them, unchanged. The before and after pictures match except for the grain and the new uprights.

### `grain` on `Part`

An optional `grain?: Axis`, read as `part.grain ?? grainAxis(part.size)` in `writeSurfaceUvs`, plus a one-line helper that sets it on a list of parts, like `made` does for the surface.

| Piece | Grain set | Fixes |
|---|---|---|
| `sidePanels` (desk, shelf) | y | Sides of a desk 80 cm deep |
| Wardrobe body and doors | y | Bodies from 200 cm wide, beside upright doors |
| Bed headboard | x | A 90 cm single bed |
| Chair seat / chair back | z / x | 50 × 50 seats; chairs 100 cm tall |
| Shelf boards | x | Shelves deeper than they are wide |

Legs, tabletops and the bed base keep the longest side. With this, every wood part of these five templates keeps its grain at all sizes tried. No cost: same parts, triangles and draw calls.

### Shelf bays

| Width (cm) | Today | Bays with the rule below |
|---|---|---|
| 80, 90 | 1 board | 1 (76, 86) |
| 100, 120 | 1 board of 96, 116 | 2 (47, 57) |
| 160 | 1 board of 156 | 2 (77) |
| 200, 240 | 1 board of 196, 236 | 3 (64, 77) |
| 1000 (the most an item can be) | 1 board | 12 (81) |

- **Set the widest bay (90 cm), not a target width** (corrects our `modules(width, 80, 1, 6)`). A target of 80 rounds a 120 cm shelf to one 116 cm bay, and 6 bays leave 166 cm each at 1000 cm. Counting up from the limit also splits a 160 cm shelf into two 77 cm bays, like two 80 cm bookcases side by side.
- **Keep the boards full width and add uprights behind their front edge.** One more part per extra bay (160 × 140: 7 parts instead of 6), where boards cut per bay would add one part per board. Set the uprights 0.5 cm back so the two front faces don't flicker, and stop them under the top board.
- **Give them the `carcass` edge.** `edges.test.ts` expects every block of a shelf to have one.

```ts
const inner = width - 2 * side
const bays = modules(inner, 90, Math.min(16, Math.ceil(inner / 90)), 16, side)
const uprights = bays.slice(1).map((bay) => edged('carcass',
  panel(bay.center - (bay.length + side) / 2, 0, -recess / 2, side, height - board, depth - recess, LEG_SHADE)))
```

Guides disagree on how far an 18 mm shelf can span: about 60 cm for chipboard and 75 cm for plywood under books, up to 90 cm for light loads. 90 is our choice, so the common 80 cm bookcase stays one bay.

### What to file, in this order

| Work | Status |
|---|---|
| Round slabs: steps by radius and exact normals (Revisit 4) | To file next |
| `grain` on `Part` and shelf bays | To file as one issue: both are small, in the model, and need tests at several sizes |
| Sofa cushions by module | Part of #155 |

Not filed: the `drawing` label is at its cap of 3 open issues (#155, #295, #302). #121 (styles for shelves and storage) should use the bay rule too.

Not checked: a real GPU, or shelves with their own styles.

Sources for this revisit, read as search summaries:
- [Shelf design guidelines (WoodBin)](https://woodbin.com/?p=1129)
- [Span limits for plywood shelving (WoodWeb)](https://woodweb.com/knowledge_base/Span_Limits_for_Plywood_Shelving.html)
- [18 mm plywood shelf guide (Lazada)](https://home.lazada.com.ph/is-18mm-plywood-thick-enough-for-bookshelf-shelves-a-structural-guide-ph/)

Update 2026-12-26, 18:04: the round slabs are filed as #311. The trap "bevel equal to the corner radius" comes from the extruded shape, not from the normals: see the last check in [rounded-and-bevelled-boxes.md](rounded-and-bevelled-boxes.md).

## Revisit 6 (2026-12-28): short items, tried in the app

Earlier rounds doubled sizes. This one ran the templates at real shop heights below (and a few above) their defaults, from the catalog lane's notes. No template has changed since Revisit 5.

**Rule 6, to add to the five above: drop a piece before squashing every piece.** Templates cap each piece at a share of the height, so a short item keeps all its pieces and each one gets too thin. Real short furniture has fewer pieces.

| Item (cm) | Today | Rule tried |
|---|---|---|
| Bed without a headboard, 90 × 200 × 35 | mattress 7 thick, top at 17.5, headboard to 35 | below 65 high: no headboard, mattress 14 thick, top at 35 |
| Low-headboard bed, 160 × 205 × 80 | mattress 16 thick, top at 40 | mattress 20, top at 50, as at 100 high |
| Chair 75 high | seat at 41 | seat at 45: `min(45, max(0.55 h, h − 30))` |
| Wall basin 60 × 45 × 15 | 4.5 basin on a 10.5 pedestal stub | below 40 high: basin only |
| Wall-hung toilet 36 × 52 × 35 | seat at 19, with a tank | below 50 high: bowl and seat at full height, no tank |
| Hood 60 × 50 × 15 | 4.5 canopy, 10.5 chimney | below 30 high: canopy only |
| Under-counter fridge 60 × 60 × 85 | two doors, 30 and 55 | up to 100 high: one door |
| American fridge 91 × 72 × 178 | two 91 wide doors, one above the other | from 80 wide: two doors side by side |
| Oven 45 high | control strip 9 | strip `min(12, 0.2 h)`: still 9 at 45, but 12 instead of 17 at 85 |
| Shelf 80 × 30 × 40 | a bottom board and no top | at least 2 boards |

The bed's height is its headboard's, so the bed below it should not follow it:

```ts
const top = Math.min(50, height)
const mattress = Math.min(20, top * 0.4)
const base = top - mattress
const head = height < 65 ? 0 : Math.min(8, depth * 0.1) // 65: just above the tallest beds without one
```

The default sizes don't change, and no item gains more than one part (the low shelf's top); five of the ten above lose one.

**Checked:** before and after screenshots of eleven items in one room; the after picture reads right for each. The oven is mostly hidden in them, so its strip was not judged by eye. All 229 tests in `templates.test.ts` and `toolkit.test.ts` pass unchanged, including "fits inside the box from 10 to 400 cm". In the full unit run, 5 tests hit their time limits while the screenshots were rendering. Run again, only two server speed tests still failed, and they fail the same way on unchanged `main` on this PC.

**Not checked:** the e2e tests, or a real GPU.

### Limits of the rule

- **The cut-off heights are our choice.** They sit between the common sizes of the two forms (a toilet bowl is 30–40 high, one with a tank about 78), so a size close to a cut-off can look like the wrong form. Sizes are typed, so nothing flickers.
- **Stools:** a backless stool 45 high still gets a tiny chair back. Bar stools are #153.
- **Chairs over 95 high** are ambiguous: a high-backed dining chair or a bar chair. Keep the seat at 45 and leave bar chairs to #153.
- **Low sofas** (65–75 high) have their seat at 32–37. Leave it: the owner can type the seat height.
- **Styles win.** When #121 adds bed and storage styles, a style chooses its pieces; this rule is for items without one.

### What to file, in this order

| Work | Status |
|---|---|
| Round slabs | Filed as #311 |
| Drop pieces on short items (this round) | To file next: small, model only, and fixes eight templates |
| `grain` on `Part` and shelf bays (Revisit 5) | To file after it |

Not filed: the `drawing` label is at its cap of 3 open issues (#155, #295, #311).

Sources for this revisit, read as search summaries:
- [Dreams, bed height guide](https://dreams.co.uk/bed-mattress-guide/bed-height-guide) and [Maxi Home, bed frame heights](https://www.maxihome.com.sg/blogs/news/bed-frame-heights-low-standard-tall-compared): most beds have the mattress top at roughly 45–65 cm.
- [Wayfair, dining table height](https://www.wayfair.com/sca/ideas-and-advice/guides/how-to-find-the-perfect-dining-table-height-T43): seats at about 46 cm.
- Short item sizes: [bathroom](../catalog/bathroom.md), [kitchen](../catalog/kitchen.md) and [bedroom](../catalog/bedroom.md) notes. The basin and hood heights (15) are our own test sizes.

## Revisit 7 (2027-01-02): sofa styles at every size, tried in the app

New since the last round: sofas in classic, scandi and chaise styles (#119). This round ran them at shop sizes, straight, with a chaise and as a corner. Straight sofas and arms, feet, plinths and cushion thickness all keep their sizes. Two things go wrong.

| Finding | Today | Fix tried |
|---|---|---|
| **Corner sofas: back seams miss the seat seams** | Seats are split from the corner cushion outward, backs from the corner of the room, so the two are counted over different lengths | Split the backs where the seats split: one back cushion per side for the corner seat, then the same run as the seats |
| **Chaise style: one cushion up to 115 cm wide** | It aims for 80 cm, so 100–119 cm of seat rounds to one cushion. A 140 cm two-seater looks like an armchair | A widest cushion of 95 cm: pass `Math.ceil(length / 95)` as the least count |

**Rule 7, to add to the six above: pieces that face each other share one split.** Work the split out once and use it for both, instead of counting each run on its own.

### Where the seams fall

Distance in cm from the left end, along the main side of a left corner sofa (95 deep, 20 cm arms). The corner seat ends at 95.

| Sofa | Seat seams | Back seams today | With the fix |
|---|---|---|---|
| Scandi 210 × 200 (the app's starting size) | 95 | 77, 134 | 95 |
| Scandi 230 × 200 | 95, 153 | 84, 147 | 95, 153 |
| Scandi 250 × 250 | 95, 163 | 90, 161 | 95, 163 |
| Chaise style 210 × 200 | 95 | 105 | 95 |
| Chaise style 230 × 200 | 95 (then one 115 cm cushion) | 115 | 95, 153 |

Over 483 corner sizes (200–300 × 190–300 cm, every 5 cm), the worst seam on each sofa is more than 10 cm off on 384 scandi and 288 chaise-style sofas. With the fix it is 0 on all of them. Classic has one upholstered back, so it has no back seams.

### Sketch

```ts
// sofaPlan, corner: replaces the two long back runs
{ x0: sideBack, x1: corner, z0: rear + board, z1: seatBack },           // behind the corner seat
{ x0: corner, x1: inner, z0: rear + board, z1: seatBack, along: 'x' },  // same run as the main seats
{ x0: left + board, x1: sideBack, z0: seatBack, z1: lip },              // beside the corner seat
{ x0: left + board, x1: sideBack, z0: lip, z1: sideEnd, along: 'z' },   // same run as the second side's seats

// cushions(): never wider than 95 cm
modules(to - from, module, Math.ceil((to - from) / 95), Infinity, CUSHION_GAP)
```

Cost: none to speak of. Corner sofas average 24.2 parts instead of 24.6 (scandi) and 19.3 instead of 18.5 (chaise style).

### Checked

- Before and after screenshots of three corner sofas and a 140 cm chaise-style sofa: the back reads as one cushion per seat, and the two-seater reads as one.
- All 918 tests in `src/model` and `src/scene` pass unchanged with the fix.
- 31 500 sofas (3 styles, 5 layouts, 60–400 cm wide): no empty part, and none outside the sofa's box.

**Not checked:** the e2e tests, a real GPU, or the fix together with #155's crowns.

### Limits

- **95 is our choice.** It is the widest cushion the 65 cm styles already make at these sizes, and it leaves the chaise style's wide look alone up to there. Shop guides give no limit; they suggest seats of roughly 50–70 cm.
- **The cap changes the count in a jump:** 95 cm is one cushion, 96 cm is two of 48. Sizes are typed, so nothing flickers.
- **Real corner sofas don't always line up** (one buyer's review says so). Ours should: a near miss looks like a drawing mistake.
- **Short second sides** still get a short seat: 45 cm when the corner length is 160. Corner sofas in the catalog notes start at 192, which gives 77 cm, so leave it.

### What to file, in this order

| Work | Status |
|---|---|
| Sofa seams and widest cushion (this round) | To file first: a few lines in `src/model/sofas.ts`, and a corner sofa shows it at the starting size. If #155 is still open when a builder reads this, it can go in with it |
| Drop pieces on short items (Revisit 6) | To file next |
| `grain` on `Part` and shelf bays (Revisit 5) | To file after it |

Not filed: the `drawing` label is at its cap of 3 open issues (#155, #295, #311).

Issue text, ready to use:

```markdown
**Research:** research/drawing/drawing-at-any-size.md
**What:** Line up the back cushions of corner sofas with their seat cushions, and never draw a sofa cushion wider than 95 cm.

## Done when
- On scandi and chaise-style corner sofas, left and right, every seam between back cushions continues a seam between seat cushions, on both sides of the corner (unit test over widths 200–300 and corner lengths 190–300)
- No seat or back cushion counted from the width is wider than 95 cm, in any style or layout (unit test over widths 140–320); a 140 cm chaise-style sofa has two seat cushions
- Straight classic and scandi sofas keep the cushions they have today
- Every part stays inside the sofa's box, the footprint is unchanged, and the existing sofa and style tests pass unchanged
- sizes: 200–300 × 190–300 corner sofas, default 210 × 200
```

Sources for this revisit, read as search summaries:
- [Hunker, sofa cushion sizes](https://www.hunker.com/12579034/sofa-cushion-sizes/) and [Seatup, sofa dimensions](https://seatup.com/blog/?p=24084): cushion and seat widths.
- [Wayfair, loveseat dimensions](https://www.wayfair.com/sca/ideas-and-advice/guides/how-wide-is-a-loveseat-T22819): two-seater widths.
- [Birch Lane corner sofa](https://www.birchlane.com/furniture/pdp/birch-lane-cayden-l-sectional-vraa1783.html) or a similar listing there: the review about cushions that don't line up.
