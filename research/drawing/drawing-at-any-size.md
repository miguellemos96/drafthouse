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

## Sources

- [Which?, how to buy a sofa](https://www.which.co.uk/reviews/sofas/article/choosing-a-sofa/how-to-buy-a-sofa): 2-seater 140–180 cm, 3-seater 180–220 cm.
- [Castlery, sofa sizes and dimensions](https://www.castlery.com/us/blog/sofa-sizes-and-dimensions): overall lengths and seat depths.
- [Houzz, seat depth and cushions](https://www.houzz.com/magazine/sofa-secrets-how-to-choose-the-right-seat-depth-and-cushions-stsetivw-vs~76263363): two or three seat cushions on a three-seater.
- [IKEA, PAX sizes](https://www.ikea.com/ie/en/customer-service/knowledge/articles/5042fe04-6609-4fdf-96fb-bd2f5e0d385e.html): 25 and 50 cm doors on 50, 75 and 100 cm frames.
- [9-slice scaling (Wikipedia)](https://en.wikipedia.org/wiki/9-slice_scaling): fixed corners, stretched middle; the 27-part 3D version.
- [three.js forum: scaling without stretching](https://discourse.threejs.org/t/how-is-this-3d-model-able-to-scale-projection-and-height-without-stretching/62686): moving vertices to keep fixed distances to the edges.
