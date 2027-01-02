# Hallway and storage

Researched 2026-12-20 (two passes); third pass 2026-12-23 (benches, hall sets, laundry baskets); fourth pass 2026-12-23 (radiator covers, corner and floating shelves, ironing boards); fifth pass 2026-12-26 (drawing rules for the shoe cabinet and cube shelving); sixth pass 2027-01-01 (drawing rules for the hall console and the coat rack with bench); seventh pass 2027-01-02 (drawing rules for cube shelving and the tall utility cabinet). Sizes are width × depth × height in cm, from product pages of IKEA, Leroy Merlin (Spain and Portugal), El Corte Inglés, Carrefour, MediaMarkt and Sklum (see Sources). Typical market ranges, not a standard.

## What the app has

From `src/model/templates.ts`:

- `shelf` (80 × 30 × 140): two side panels and evenly spaced boards. No back, no top/bottom plinth, no vertical dividers.
- `wardrobe` (100 × 60 × 200): carcass and hinged doors, one per 50 of width (two at the default size).
- `wall-panel` (60 × 3 × 80, wall-mounted): a flat box, used for a mirror.

Nothing for shoe cabinets, hall consoles, coat racks, cube shelving or tall utility cabinets. No open or closed issues cover them.

## Kinds, sizes and parts

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Shoe cabinet, tilt-out (zapatero abatible) | very shallow box; 2–4 stacked flaps that tip forward; on a plinth or wall-fixed; plain modern or wood-look | 50–110 × 17–30 × 90–150 | 60 × 24 × 113 | carcass, 2–4 tilt flaps, top, plinth |
| Shoe cabinet, doors/shelves | deeper box with 2 hinged doors and shelves, or open stackable racks | 60–90 × 30–36 × 55–120 | 60 × 35 × 90 | carcass, doors or open shelves |
| Hall console (consola, recibidor) | narrow table: four thin legs and one or two drawers (scandi/rustic), or a floating wall-hung shelf with a drawer | 80–120 × 25–40 × 75–90 (wall-hung: 10–20 thick) | 90 × 30 × 80 | top, legs, optional drawer, optional lower shelf |
| Hall unit with drawer (mueble recibidor) | small cabinet, one drawer on top, doors or shelf below, on a plinth or legs | 60–90 × 29–35 × 80–120 | 80 × 30 × 100 | carcass, drawer, doors, plinth or legs |
| Coat rack with bench and shoe shelf (perchero zapatero) | tall open frame: bench at 45–50, a shoe shelf below, hooks rail and hat shelf on top; metal tube (industrial) or wood (scandi) | 46–90 × 30–35 × 170–200 | 80 × 32 × 185 | side frames, bench, shoe shelf, top shelf, hook rail |
| Standing coat stand (perchero de pie) | one pole on a round base or tripod legs, hooks at the top | Ø 35–50 × 170–185 | 45 × 45 × 175 | base or legs, pole, hooks |
| Hall bench | low bench with open shoe shelf below, or a padded storage box | 60–120 × 30–40 × 45–50 | 80 × 35 × 47 | seat, legs or box, optional shelf |
| Cube shelving (KALLAX-like) | grid of 33 cm square cells, thick 4 cm frame; 1×4, 2×2, 2×4, 4×4 cells; standing or lying | 42 / 77 / 147 × 39 × 42 / 77 / 147 | 77 × 39 × 147 | outer frame, vertical and horizontal dividers, optional insert boxes |
| Bookcase (BILLY-like) | tall narrow carcass with back, top and plinth, adjustable shelves | 40 / 80 × 28 × 106 / 202 | 80 × 28 × 202 | sides, top, plinth, back, shelves |
| Tall utility cabinet (armario escobero) | 2 or 3 doors, a broom column on one side, shelves on the other; melamine (shallow) or resin (deeper, also outdoors) | 60–110 × 35–55 × 180–206 | 73 × 37 × 180 | carcass, 2–3 doors, shelves, optional top cupboard |
| Hall mirror | full-length mirror leaning or wall-hung; round mirror above a console | full: 40–60 × 2–4 × 150–180; round: Ø 50–80 | 50 × 3 × 160 | frame, glass panel (the `wall-panel` covers a flat one) |

Rules of thumb that matter for the plan:

- Hallway pieces are shallow: shoe cabinets 17–35, consoles 25–40. A walkway needs about 90 clear in front.
- A tilt-out shoe cabinet needs only about 20 extra in front when a flap opens; a hinged-door one needs its door width.
- Cube shelving cells are fixed (about 33 inner, 39 deep): its sizes come in steps, not freely.
- Tall pieces in a hallway are usually fixed to the wall; the bookcase and utility cabinet stay under the usual 2 m ceiling margin.

## Second pass: storage room and small wall pieces

Checked 2026-12-20. `templates.ts` still has no hallway piece beyond `shelf`, `wardrobe` and `wall-panel` (a `tv-unit` exists now, a living-room piece).

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Metal storage shelving (estantería metálica, trastero/garaje) | bolt-free steel frame: four L-section corner posts, 4–5 flat boards (steel or MDF); grey, black, white, or galvanised | 80–150 × 40–60 × 180–200; standard 90 × 40 × 180 | 90 × 40 × 180 | 4 corner posts, 4–5 boards, no sides or back |
| Wall coat rack with shelf (perchero de pared) | a board or wire shelf on top, a rail or 3–5 hooks under it; wood, black metal | 45–80 × 23–32 × 24–25 | 80 × 32 × 25 | shelf, brackets, rail or hooks |
| Wall hook strip | a plain board with 4–5 hooks, no shelf | 50–70 × 5–10 × 10–15 | 60 × 8 × 12 | board, hooks |
| Wall shoe cabinet module (TRONES-like) | small shallow box with a tilt-down front, hung in rows or stacked | 52 × 18 × 39 per module | 52 × 18 × 39 | box, tilt front |
| Umbrella stand (paragüero) | a tube or open frame with a drip tray; round or square | Ø 20–30 × 45–76 high | 25 × 25 × 60 | tube or frame, base tray |

Rules of thumb:

- Metal shelving is the default storage-room piece: always open, no back, boards at equal steps. A heavy-duty style is deeper (45–60) and wider (120–180) with only 4 boards.
- The shallow wall pieces (coat rack 32, shoe module 18) are mounted, like `wall-panel`: they sit on a wall at a height, coat racks at about 170–180 to the top.
- The open shelving draws with the same post-and-board parts as the coat rack and cube shelving, so one "open frame" set of parts serves all three.

## Third pass (2026-12-23): benches, hall sets, mirrored shoe cabinets, laundry baskets

`templates.ts` still has no hallway piece beyond `shelf`, `wardrobe` and `wall-panel`. Sizes come from search listings of the product pages, not from opening each page; check one before filing.

| Kind | Common styles and what sets them apart | Seen W × D × H | Default | Parts |
|---|---|---|---|---|
| Shoe bench | open frame with 1–2 shoe shelves, or a closed box with cubbies or drawers; thin cushion on top | 79–100 × 30–41 × 40–52 | 90 × 35 × 45 | seat, cushion, sides or legs, shelves or box |
| Upholstered storage bench | padded box with a lift-up lid; some on short legs, some with low arms | 80–130 × 38–46 × 43–51 (with arms up to 66 high) | 110 × 44 × 48 | padded box, lid, optional legs and arms |
| Shoe cabinet with mirror fronts | the tilt-out cabinet with mirrors on the flaps; very shallow | 63 × 17 × 146 (one listing) | as the tilt-out cabinet | carcass, flaps with mirror panels |
| Tall shoe cupboard | two hinged doors, shelves inside; reads as a narrow wardrobe | 59 × 37 × 180 (one listing) | 60 × 37 × 180 | carcass, 2 doors |
| Hall set | low shoe cabinet with a hook panel and a mirror on the wall above | 90–135 × 24–25 × 116–180 overall; cabinet part 90 × 24 × 75, wall panel 10 deep | 90 × 24 × 180 | cabinet, wall panel, hooks, mirror |
| Laundry basket | bamboo or plastic box or drum with a lid; a wide style with fabric bags in a frame | 40–53 × 22–40 × 51–70 | 40 × 30 × 60 | body, lid; frame and bags for the wide style |

What this changes for the plan:

- **Tilt-out shoe cabinet:** the added listings (50–110 × 17–25 × 76–120, plus the mirrored one at 146 high) fit the first table except for low two-flap ones at 76–92; allow heights from 75. The 60 × 24 × 113 default holds.
- **Mirror fronts** are a finish on the flaps, not a new shape: an option on the shoe cabinet.
- **Hall bench** (first table) splits in two: an open shoe bench, and a padded box. The padded box can share the cushion parts of the pouf (#148).
- **Hall set** needs no template of its own: a shoe cabinet, a wall coat rack and a `wall-panel` mirror placed together give the same result.
- **Tall shoe cupboard** is a `wardrobe` at a smaller size; check that two doors still draw well at 60 wide.
- **Sliding-door wardrobes** also turn up in hallways; see [bedroom.md](bedroom.md).

## Fourth pass (2026-12-23): radiator covers, corner shelves, floating shelves, ironing boards, under-stairs units

`templates.ts` still has no hallway piece beyond `shelf`, `wardrobe` and `wall-panel`. Sizes come from search summaries of the product pages, not from opening each page; check one before filing.

| Kind | Common styles and what sets them apart | Seen W × D × H | Default | Parts |
|---|---|---|---|---|
| Radiator cover (cubreradiador) | shallow box with a slatted or cut-out front and a flat top used as a shelf; usually white | 60–172 × 18–20 × 81–87 | 90 × 19 × 84 | top, two sides, front frame, slats |
| Corner shelf, light | small open shelves for a corner; triangular or rounded boards on thin posts | 23–37 × 23–30 × 62–159 | 35 × 25 × 140 | corner boards, posts |
| Corner shelf, storage room | the bolt-free metal shelving, shaped for a corner | 90 × 45 × 180 | 90 × 45 × 180 | posts, 5 boards |
| Floating shelf (balda flotante) | one thick board, no visible brackets | 80 × 23–24 × 3–4 | 80 × 23 × 4 | one board |
| Stepped cube shelf | cube shelving with a staircase outline, 29–30 deep | 107–130 × 29 × 108–130 | 130 × 29 × 130 | cube frames in columns of falling height |
| Ironing board, open | padded board with one pointed end on crossed legs | 123–178 × 48–50 × 86–99 overall; board 101–124 × 30–49 | 140 × 48 × 95 | board, crossed legs, iron rest |
| Under-stairs unit | doors or drawers under a sloping top; made to measure, so no market size | one price guide uses 200 × 80 deep, another 80 deep × 220 high | none | carcass with a sloping top, fronts cut to the slope |

What this changes for the plan:

- **Radiator cover:** new, and simple: a box with a slatted front. It pairs with the radiator in [living-room.md](living-room.md); file it with or after that one, and let its default clear the radiator's size.
- **Floating shelf:** a `wall-panel` resized to 80 × 23 × 4 already draws one. A `shelf` that low does not: it keeps its side panels. Only a catalog entry is missing.
- **Corner shelves** need boards that are not rectangles, so they wait for a corner outline. The quadrant shower tray in the bathroom needs the same shape.
- **Stepped cube shelf:** an option of cube shelving (columns with their own height), not a template.
- **Ladder shelves** and **clothes rails** came up again; they are already in [home-office.md](home-office.md) and [bedroom.md](bedroom.md).
- **Ironing board:** usually put away, so low value in a plan; useful only to check that there is room to iron.
- **Under-stairs unit:** the app has no stairs, so skip it.
- **Order when slots open:** unchanged: shoe cabinet, hall console, cube shelving; the radiator cover goes after the coat rack with bench.

## Fifth pass (2026-12-26): drawing rules for the shoe cabinet and cube shelving

The kinds are covered; this pass works out how the first pieces in the queue split into parts. The BISSA and STÄLL 3 pages were opened; other sizes come from search summaries. No page gives a flap's height, so the rules marked "worked out" are ours, from the overall sizes.

**Tilt-out shoe cabinet: flaps by height**

| Seen W × D × H | Flaps or compartments, stacked | Height ÷ count |
|---|---|---|
| 75 × 22 × 76 | 2 | 38 |
| 73.5 × 23.5 × 81 | 2 | 41 |
| 49 × 28 × 93 | 2 | 47 |
| 60 × 24 × 113 | 3 | 38 |
| 49 × 28 × 135 | 3 | 45 |
| 79 × 29 × 148, on front legs | 3 | 49 with the legs |
| 80 × 24 × 110 and 60 × 24 × 110 | 2 | 55; not checked whether something else fills the height |

- Worked out: one flap per about 40 of front height, after taking off the plinth or legs; 1 to 5 flaps.
- Worked out: one column up to about 85 wide, two from 90 (`modules` with a target of 60).
- Handles: a cut-out in the top edge of the flap, or a small metal pull. A dark strip at the top of each flap can stand for the cut-out.
- Legs: some cabinets have legs at the front only, because the back is fixed to the wall. Both IKEA pages say it must be fixed.

**Cube shelving: cells by size**

| Cells across | IKEA width or height | Spaceo Kub width or height |
|---|---|---|
| 1 | 42 | 36 |
| 2 | 76.5 | 70.4 |
| 3 | 111.5 | – |
| 4 | 146.5 | 139.3 |
| 5 | 182 | – |

- Worked out: both ranges grow by about 35 per cell. With 33 cells (the insert size), IKEA's dividers come to about 2 and its outer frame to about 4; Kub has thin boards all round.
- Two styles: thick frame (39 deep) and thin frame (about 32 deep).
- Cell count: `(size − 2 × frame) ÷ 35`, rounded, at least 1, in each direction. At other sizes the cells grow or shrink a little and the boards keep their thickness.

**Hall console**

- More sizes: 82 × 29 × 74 (console), 100 × 29 × 80 (two drawers and two doors, on black legs). Both fit the first table; the 90 × 30 × 80 default holds.
- No page gave a console's drawer height. The sixth pass below has one.

**What the app has now**

| Piece | Today | For hallway pieces |
|---|---|---|
| `modules` in `src/model/toolkit.ts` | splits a width into equal fronts with a gap | does flaps, columns and cube cells; no new toolkit piece needed |
| `legs` | tapered, inset, splayed | does console legs; front-only legs need two of the four |
| `wardrobe` | one door per 50 of width | a 60 or 73 wide utility cabinet gets one door and a 109 wide one gets two; shops sell them with two and three |

So a tall utility cabinet or shoe cupboard needs its own style with a door target of about 40 (this said 35 until the seventh pass), for #121 or its own issue. This corrects the third pass, which treated the tall shoe cupboard as a small `wardrobe`.

**Ready to file: shoe cabinet**

- Title: "Draw a shoe cabinet: tilt-out and door styles".
- Styles: tilt-out (flaps by height, plinth or front legs, cut-out handles) and doors (one or two hinged doors, plinth).
- Sizes: tilt-out 50–110 × 17–30 × 75–150, default 60 × 24 × 113 (three flaps); doors 60–90 × 30–37 × 55–180, default 60 × 35 × 90.
- Tests: three flaps at 113 high, two at 76, four at 160; two columns at 105 wide; plinth, gaps and handles keep their size.
- Option: mirror fronts, once a mirror surface exists.

## Sixth pass (2027-01-01): drawing rules for the hall console and the coat rack with bench

The app has no new hallway piece since the fifth pass. The Sklum and IKEA NIPÅSEN pages were opened. ManoMano and Leroy Merlin refused the fetch, so their sizes come from search summaries. Rules marked "worked out" are ours.

**Hall console: sizes seen**

| Seen W × D × H | Drawers | Other sizes | Page opened |
|---|---|---|---|
| 100 × 30 × 75 | 2 | drawer inside 42.5 × 23.8 × 6.5 | no |
| 120 × 40 × 80 | 2, with knobs | one lower shelf, legs 13 | yes |
| 120 × 30 × 82 | 2, no visible handles | hollow base, legs 3 | yes |
| 105 × 36 × 80 | 2 | – | no |
| 90 × 20 × 10, wall-hung | 1 | also sold 60 wide | yes |
| 90 × 40 × 15, wall-hung | 1 | – | yes |
| 80 × 15 × 12.5, wall-hung | 2 | drawer front 38.5 × 11 | no |

- **Drawer height:** the one inner height seen is 6.5, the one front seen is 11, and a decorating guide suggests drawers 8–10 high. Worked out: a front 11 high, capped at a share of the height on very low pieces.
- **Drawer count:** worked out as one front per 50 of width, 1 to 3 (`modules`). It gives two at 80, 90, 100 and 120, as most pages show; a 90 wide wall-hung one is sold with a single drawer, a difference we can accept.
- **Lower shelf:** the 120 × 40 × 80 one lists legs of 13. Worked out: its shelf sits about 13 from the floor, if "legs" there means the part below the shelf.
- **Legs:** no page gives a thickness. `TABLE_LEG` in `templates.ts` caps a leg at a tenth of the depth, so a 30 deep console gets legs 3 thick, which looks right for this piece.
- **Wall-hung height:** no page gives one. Worked out: top at about 80, like the standing ones, so a 15 high console hangs with its bottom at 65.

**Coat rack with bench: sizes seen**

| Seen W × D × H | Hooks | Other sizes | Page opened |
|---|---|---|---|
| 79 × 35 × 190 | at two heights | 24 clear underneath; must be fixed to the wall | yes |
| 80 × 32 × 180 | 8 | – | no |
| 80.5 × 30 × 170 | – | shelf 80 × 28.5 | no |
| 72 × 33.7 × 183 | 9 | hanging rod, shoe shelf | no |
| 100 × 41.5 × 182 | 9 | – | no |

- These fit the first table, except the 100 wide one: allow widths up to 100 and depths up to 42. The 80 × 32 × 185 default holds.
- No page gives the seat height. Worked out: seat top at 46, from the hall benches above (40–52 high); one shoe shelf halfway below it.
- Worked out: hook rail about 20 below the top shelf; one hook per 10 or so of width, which gives 8 at 80 wide.
- Parts: four posts about 2.5 square (not stated on any page), seat board, shoe shelf, top shelf, hook rail, hooks. `legs` with no taper or splay draws the four posts at full height, and short cylinders can stand for hooks, so no new toolkit piece is needed.

**What the app needs first**

| Limit today | Where | What it blocks |
|---|---|---|
| a style's `start` must name a layout, which only measured templates have | `Style` in `src/model/templates.ts` | a style with its own default size on a plain template, such as the wall-hung console or the door shoe cabinet |
| the mount belongs to the template, not the style | `defaultMount`, read by `newItem` | a wall-hung style of a standing piece |
| a new item from the Add item form starts at elevation 0, wall items included (dragged from the catalog it starts at 120, see the seventh pass) | `newItem` in `src/model/newItem.ts` | the wall-hung console, as for the kitchen wall unit ([kitchen.md](kitchen.md)) |

The wall-hung TV unit (#150) asks for a wall mount by default, so it meets the second limit, and the third for its gap underneath. Whichever issue comes first should let a style's `start` hold an optional layout, mount and elevation; the later ones then reuse it.

**Ready to file: hall console**

- Title: "Draw a hall console: on legs, with a lower shelf, and wall-hung styles".
- Styles: on legs (thin legs, a row of drawers under the top); lower shelf (the same, plus a shelf near the floor); wall-hung (a shallow box of drawers, no legs).
- Sizes: standing 80–120 × 25–40 × 75–90, default 90 × 30 × 80; wall-hung 60–100 × 15–40 × 10–20, default 90 × 30 × 15 with its bottom at 65.
- Tests: one drawer at 60 wide, two at 90 and 120, three at 150; drawer fronts stay 11 high and legs keep their thickness when the height changes; the wall-hung style has no legs.

**Ready to file after it: coat rack with bench**

- Title: "Draw a coat rack with bench: metal frame and wood styles".
- Styles: metal frame (dark thin posts, wood boards) and wood (thicker posts, all wood).
- Sizes: 46–100 × 30–42 × 170–200, default 80 × 32 × 185.
- Tests: seat stays at 46 at any height in the range; eight hooks at 80 wide; the hook rail follows the top shelf; posts keep their thickness.
- A `part` can only be tinted from the item's one colour (`shade`), so the metal frame is a darker shade of it, not black.

## Seventh pass (2027-01-02): drawing rules for cube shelving and the tall utility cabinet

The app has no new hallway piece since the sixth pass. One page was opened (an IKEA KALLAX TV unit). Leroy Merlin refused the fetch, ManoMano is not on the allowed list and the islas.ikea.es page timed out, so the other sizes come from search summaries. Rules marked "worked out" are ours.

**Cube shelving: one rule per style**

| Style | Sizes seen, with cells across | Board | Rule (worked out) |
|---|---|---|---|
| Thick frame, 39 deep | 42 (1), 76.5 (2), 111.5 (3), 146.5 (4), 182 (5) | frame 4, dividers 2 | `modules(size − 8, 35, …, 2)`: cells of 33–34 at all five sizes |
| Thin boards, 28–32 deep | 36 (1), 60–62 and 70.4 (2), 89, 91, 94.5 and 104.9 (3), 118 and 139.3 (4), 173.7 (5) | 1.2 on the one page that says; draw 1.5 | `modules(size − 3, 32.5, …, 1.5)`: right count at all of these |

- Thin-board units come in two steps: about 30 per cell (the 60, 90 and 118 ones) and about 35 (Spaceo Kub). A target of 32.5 counts both correctly; a target of 35 draws the 118 one with three cells instead of four.
- The same rule runs across and up. Both styles can share the 77 × 39 × 147 default: two by four cells in each.
- Base: one TV version stands on a separate steel base, 146 × 39 × 18 (page opened). Other units are drawn flat on the floor.
- No page says whether there is a back. Draw it open, so the wall shows through the cells.

**How to build the grid**

- Full-height uprights and full-width shelves, crossing: `columns + rows` boards or so, not one per cell. Set the shelves back about 0.5 from the uprights' front and back, so crossing faces never share a plane and flicker.
- `sidePanels` is darker than the boards by default; pass it no shade, because these units are one colour.
- Cap the cells each way at 30, as `MAX_SHELVES` does for the shelf (#186).
- An item can't stand inside a cell: stacking only uses an item's top (`src/model/stacking.ts`). Filled cells therefore have to be drawn by the style, for example closed fronts in the bottom row.

**Tall utility cabinet: doors by width**

| Width seen | Doors | × D × H |
|---|---|---|
| 35, 40 | 1 | 35–42 × 175–180 |
| 65, 68.5, 73, 75, 79, 80, 81 | 2 | 36–52 × 175–180 |
| 89, 99 (resin; the 99 is a low one) | 2 | 54 × 182 and 89 |
| 109, 120 | 3 | 37–40 × 180 |
| 41, 60 and 80, door count not seen | – | 40 × 206 |

- **Door target 40, not 35.** Worked out: one door per 40 of width matches every width with a known count. The fifth pass said about 35, which puts three doors on the 89 and 99 wide ones. The `wardrobe`'s 50 puts one door on 65–73 and two on 109–120.
- **Top cupboard:** one cabinet (75 × 35.6 × 180) has a small cupboard above the main doors. No page gives its height; worked out as 40.
- **Inside:** shelves on one side and a tall broom space on the other. With closed doors none of it shows, so don't draw it.
- **Base:** one 65 wide cabinet stands on legs; the other pages don't say. Draw a plinth about 6 high, set back 2 (a drawing choice).

**One template for two rooms**

The tall bathroom cabinet ([bathroom.md](bathroom.md)) is the same piece, narrower: fronts split by width, sometimes one above the other. At a target of 40 its 35 wide default gets one door, as drafted there. One `tall-cabinet` template covers both, with the styles full doors, top cupboard, two doors stacked and open niche. File it once, and keep one default size, since a style can't set its own yet.

**What changed in the app: the catalog drawer (#105)**

- A wall item dragged from the catalog lands at 120 up, or centred on the pointer when dropped on a wall's face (`src/model/placeNew.ts`). The sixth pass said every new item starts at elevation 0; that is now only true of the Add item form. The wall-hung console no longer needs a start height to be usable, though 65 is still a better start than 120.
- A floor item dropped on a wall's face stands with its back against it. That suits hallway pieces, which are all shallow and go against a wall.
- Every new template needs a category in `src/model/catalog.ts`; all the pieces here go under `storage`, apart from the hall console (`tables`) and mirrors (`decor`).

**Ready to file: cube shelving**

- Title: "Draw cube shelving: thick frame and thin board styles".
- Template: its own, because its default size differs from the shelf's. It doesn't overlap the shelf styles in #121.
- Styles: thick frame (4 frame, 2 dividers) and thin boards (1.5 all round). Optional third: thick frame with closed fronts in the bottom row.
- Sizes: 36–182 × 28–39 × 36–182, default 77 × 39 × 147.
- Tests: cell counts at every size in the table above; boards keep their thickness at any size; cells within one unit are equal; no two boards share a front plane where they cross; at most 30 cells each way at 1000.

**Ready to file: tall cabinet (utility and bathroom)**

- Title: "Draw a tall cabinet: full doors, top cupboard, stacked doors and open niche styles".
- Sizes: 30–120 × 25–55 × 110–206, default 73 × 37 × 180.
- Parts: carcass, plinth, fronts, and the niche's sides, back and shelf. Fixed: front thickness, gaps, plinth, top cupboard and niche height.
- Tests: one door at 35 and 40 wide, two at 65, 73, 89 and 99, three at 109 and 120; fronts, gaps, plinth and niche add up to the height; every part stays inside the size at 30 × 25 × 110.

## Gaps and what was filed

Nothing filed this round: catalog issues are at the cap of 5 (#147, #148, #149, #150, #153).

| Gap | Why it matters | Next |
|---|---|---|
| Shoe cabinet (tilt-out and door styles) | in almost every Spanish and Portuguese hallway; the shallow depth is its defining trait | file first when a slot opens |
| Hall console (on legs and wall-hung) | the other standard entrance piece; shares legs and drawers with the side table and sideboard work | file second |
| Cube shelving | very common in hallways, living rooms and kids' rooms; today's `shelf` has no dividers or back | file third, as its own template |
| Coat rack with bench | common in small flats; an open frame unlike any current template | after the above |
| Tall utility cabinet | where the broom and cleaning things go; close to a narrow wardrobe | file fourth, as one template with the tall bathroom cabinet |
| Bookcase with back and plinth | today's `shelf` is close; a back and plinth make it read right | as a shelf style |
| Metal storage shelving | the standard storage-room and garage piece; corner posts instead of side panels | as a shelf style, after cube shelving |
| Wall coat rack with shelf, wall shoe module | small mounted pieces, very common in narrow hallways | with the coat rack issue |
| Shoe bench and storage bench | common entrance seat; also used at the foot of a bed | after the coat rack, once the pouf (#148) is in |
| Laundry basket | small, a box with a lid; useful in bathrooms and laundry corners | low priority |
| Umbrella stand | small, a simple cylinder | low priority |

Second pass: nothing filed, still at the cap of 5 (#147, #148, #149, #150, #153). Order when slots open: shoe cabinet, hall console, cube shelving.

Third pass (2026-12-23): nothing filed, same five issues still open. Order unchanged; the shoe cabinet issue should include the low two-flap height and the mirror-front option.

Fourth pass (2026-12-23): nothing filed, same five issues still open.

Fifth pass (2026-12-26): nothing filed, same five issues still open. The shoe cabinet is ready to file as written above; cube shelving is close behind.

Sixth pass (2027-01-01): nothing filed, same five issues still open. Order unchanged; the hall console and the coat rack with bench are now ready to file too.

Seventh pass (2027-01-02): nothing filed, same five issues still open. Cube shelving and the tall cabinet are now ready to file. Order when slots open: shoe cabinet, hall console, cube shelving, tall cabinet, coat rack with bench. The tall cabinet moves ahead of the coat rack because it serves the hallway, utility room and bathroom.

## Sources

- Seventh pass, cube shelving: [IKEA KALLAX TV unit on a base 147 × 39 × 78](https://www.ikea.com/mx/es/p/kallax-mueble-tv-con-estructura-inferior-blanco-s69569438) (opened), [KALLAX 146.5 × 39 × 111.5](https://www.islas.ikea.es/lagomera/es/pd/kallax-estanteria-con-accesorios-spr-49278256), [Spaceo Kub 36 × 31.7 × 104.9](https://www.leroymerlin.pt/produtos/estante-de-parede-3-cubos-branco-36-x-31-7-x-104-9-cm-spaceo-kub-82010807.html), [Spaceo Kub 70.4 × 31.7 × 173.7](https://www.leroymerlin.pt/produtos/estante-de-parede-10-cubos-branco-70-4-x-31-7-x-173-7-cm-spaceo-kub-82010833.html), [Leroy Merlin 62 × 60 × 30](https://www.leroymerlin.es/productos/estanteria-cubo-con-4-huecos-de-laminado-blanco-y-roble-claro-de-62x60x30cm-casaseleccion-86415095.html), [ManoMano 89 × 89 × 28](https://www.manomano.es/p/estanteria-9-cubos-abril-libreria-cuadrada-5-cajones-tela-sala-de-estar-roble-sonoma-y-beige-89x89x28-cm-95508125), [ManoMano 94.5 × 94.5 × 31.5](https://www.manomano.es/p/newlux-estanteria-modular-titan-c9-metalica-9-cubos-945x945x315cm-88855207), [Liverpool 91 × 91 × 29.5, boards 1.2](https://www.liverpool.com.mx/tienda/pdp/librero-armable-madik/999680388676); the 118 × 30 × 60 one is from a Mercado Libre listing seen in a search summary
- Seventh pass, utility cabinets: [1 door 35 × 35 × 175](https://www.leroymerlin.es/productos/armario-escobero-de-tablero-de-particulas-aglomeradas-con-1-puertas-y-2-baldas-en-blanco-35x175x35cm-87027570.html), [1 door 40 × 42 × 180](https://www.leroymerlin.pt/produtos/armario-vassoureiro-1-porta-de-bater-3-prateleiras-castanho-40x42x180-cm-finsa-91290007.html), [2 doors 65 × 39 × 180, on legs](https://www.leroymerlin.es/productos/armario-alto-multiusos-spaceo-wendy-180x65x39-cm-gris-negro-89134217.html), [2 doors 68.5 × 37 × 175](https://www.leroymerlin.es/productos/armario-despensero-alto-175x68-5x37-cm-para-uso-interior-blanco-2-puertas-87027571.html), [2 doors 81 × 52 × 180](https://www.leroymerlin.pt/produtos/armario-2-portas-180x81x52-cm-carvalho-84664125.html), [2 doors, resin, 89 × 54 × 182](https://www.leroymerlin.es/productos/armario-escobero-de-resina-excellence-89x182x54-cm-color-beige-2-puertas-15164492.html), [2 doors, low, resin, 99 × 54 × 89](https://www.leroymerlin.es/productos/armario-bajo-de-resina-pro-xl-89x99x54-cm-color-negro-2-puertas-82065398.html), [3 doors 120 × 40 × 180](https://www.leroymerlin.pt/produtos/armario-vassoureiro-3-portas-de-bater-4-prateleiras-castanho-120x40x180-cm-finsa-91290010.html), [60 × 40 × 206](https://www.leroymerlin.es/productos/armario-escobero-para-lavanderia-206x60x40-blanco-artik-95568212.html), [80 × 40 × 206](https://www.leroymerlin.es/productos/armario-multiusos-206x80x40-blanco-artik-95568213.html), [with a top cupboard, 75 × 35.6 × 180](https://www.elcorteingles.es/bricor/A29452081-armario-multiusos-melamina-2p-con-escobero/)
- Sixth pass, consoles: [Sklum 120 × 40 × 80](https://www.sklum.com/es/comprar-recibidores-y-consolas/226070-consola-recibidor-120x40-cm-en-madera-de-mango-ardel.html), [Sklum 120 × 30 × 82](https://www.sklum.com/es/comprar-recibidores-y-consolas/203135-consola-rectangular-120x30-cm-en-madera-tinsley.html), [Sklum wall-hung 90 × 20 × 10](https://www.sklum.com/es/comprar-recibidores-y-consolas/223781-consola-recibidor-flotante-en-madera-carmen.html) and [90 × 40 × 15](https://www.sklum.com/es/comprar-recibidores-y-consolas/227085-consola-recibidor-de-pared-90x40-cm-en-madera-de-mango-y-piedra-natural-bytum.html) (all four opened), [ManoMano 100 × 30 × 75](https://www.manomano.es/p/consola-moderna-para-recibidor-y-salon-con-2-cajones-metalicos-100-x-30-x-75-cm-blanco-224173137), [ManoMano wall-hung 80 × 15 × 12.5](https://www.manomano.es/p/estanteria-de-pared-para-el-recibidor-juliette-con-2-cajones-efecto-listones-de-madera-color-roble-226019781), [El Corte Inglés 105 × 36 × 80](https://www.elcorteingles.es/hogar/A51430739-consola-de-madera-de-roble-helen-room-el-corte-ingles/), [Hola: console and drawer heights](https://www.hola.com/decoracion/20260601904670/consola-mueble-perfecto-recibidor-pequeno-lm/)
- Sixth pass, coat racks: [IKEA NIPÅSEN 79 × 35 × 190](https://www.ikea.com/mx/es/p/nipasen-perchero-y-banco-con-zapatero-negro-50586145) (opened), [Compradiccion 80 × 32 × 180](https://www.compradiccion.com/decoracion-y-muebles/perchero-perfecto-para-recibidor-esta-cupon-descuento-que-deja-a-precio-irresistible), [ManoMano 80.5 × 30 × 170](https://www.manomano.es/p/perchero-3-en-1-con-banco-y-zapatero-estilo-industrial-mueble-de-recibidor-vintage-en-madera-y-acero-80-5-x-30-x-170-cm-negro-224172529), [Walmart Canada 72 × 33.7 × 183](https://www.walmart.ca/en/ip/VASAGLE-Coat-Rack-Hall-Tree-with-Shoe-Bench-for-Entryway-Entryway-Bench-with-Coat-Rack-4-in-1-Rustic-Brown-and-Black/2LX1JQWABL7C), [Best Buy 100 × 41.5 × 182](https://www.bestbuy.com/product/songmics-home-3-in-1-entryway-coat-rack-and-storage-bench-pipe-style-hall-tree-with-9-hooks-multifunctional-sturdy-steel-frame-rustic-brown-and-black/JJ847WF4PG)
- Fifth pass, shoe cabinets: [IKEA BISSA 3](https://www.ikea.com/mx/es/p/bissa-zapatero-con-3-compartimentos-blanco-10530259) and [STÄLL 3](https://www.ikea.com/mx/es/p/staell-zapatero-con-3-compartimentos-blanco-50530262) (both opened), [IKEA BISSA 2](https://www.islas.ikea.es/elhierro/es/pd/bissa-zapatero-2-blanco-art-70530256), [Leroy Merlin 75 × 22 × 76](https://www.leroymerlin.es/productos/zapatero-con-2-compartimentos-para-16-pares-en-melamina-color-blanco-75x76x22-cm-84032335.html), [Leroy Merlin PT 73.5 × 23.5 × 81](https://www.leroymerlin.pt/produtos/sapateira-branca-e-carvalho-serrado-com-2-portas-basculantes-capacidade-16-20-pares-movel-para-calcado-moderno-73-5x23-5x81-cm-98269587.html), [Leroy Merlin PT 80 × 24 × 110](https://www.leroymerlin.pt/produtos/sapateira-estreita-com-2-portas-basculantes-80-x-24-x-110-cm-fsr87-sch-sobuy-pt-89810850.html), [Leroy Merlin PT 60 × 24 × 110](https://www.leroymerlin.pt/produtos/sapateira-com-2-portas-basculantes-sapateira-estreita-organizador-de-sapatos-branco-60-x-24-x-110-cm-fsr87-k-w-sobuy-pt-87693121.html)
- Fifth pass, cube shelving: [IKEA KALLAX insert 33 × 33](https://www.islas.ikea.es/tenerife/es/pd/kallax-accesorio-con-puerta-blanco-art-20278167), [KALLAX with doors 76.5](https://www.islas.ikea.es/ibiza/en/pd/kallax-shelf-unit-with-doors-spr-59197453), [Spaceo Kub 70.4 × 31.7 × 70.5](https://www.leroymerlin.pt/produtos/estante-de-parede-4-cubos-branco-70-4-x-31-7-x-70-5-cm-spaceo-kub-82010840.html), [Spaceo Kub 36 × 31.7 × 139.3](https://www.leroymerlin.pt/produtos/estante-de-parede-4-cubos-bege-36-x-31-7-x-139-3-cm-spaceo-kub-82010822.html)
- Fifth pass, consoles: [Leroy Merlin 82 × 29 × 74](https://www.leroymerlin.es/productos/consola-para-entrada-82-29-74-cm-75558218.html), [Leroy Merlin 100 × 29 × 80](https://www.leroymerlin.es/productos/aparador-aboot-roble-metal-negro-80x100x29-cm-alto-x-ancho-x-fondo-83559601.html)
- Fourth pass, radiator covers: [Leroy Merlin Greca 94 × 19 × 87](https://www.leroymerlin.es/productos/calefaccion-y-climatizacion/radiadores-electricos-y-emisores-termicos/accesorios-para-radiadores/cubre-radiador-lacado-blanco-medidas-ancho-fondo-alto-94-19-87-cms-91068359.html), [Leroy Merlin Topkit 120 wide](https://www.leroymerlin.es/productos/cubreradiador-grande-moderno-serie-cristian-3121-topkit-en-color-blanco-y-medidas-84x120x18-cm-86393562.html), [Leroy Merlin 172 × 19 × 81.5](https://www.leroymerlin.es/productos/cubre-radiador-2-uds-blanco-172x19x81-5-cm-mdf-93996458.html), [ManoMano Topkit 90 wide](https://www.manomano.es/p/cubre-radiador-cristian-3091-5237901?model_id=5237901)
- Fourth pass, corner shelves: [Leroy Merlin Relaxdays 35 × 25 × 62](https://www.leroymerlin.es/productos/estanteria-esquinera-3-estantes-para-bano-colgar-de-pie-ahorra-espacio-62-x-35-x-25-cm-mdf-gris-relaxdays-98078833.html), [ManoMano 37 × 24 × 141](https://www.manomano.es/p/estanteria-rinconera-con-4-estantes-color-blanco-alto-141-cmancho-37-cmfondo-24-cm-84153724), [Leroy Merlin five levels](https://www.leroymerlin.es/productos/estanteria-de-esquina-tipo-escalera-de-5-niveles-rinconera-de-almacenamiento-vintage-ideal-para-sala-de-estar-y-oficina-color-vintage-y-negro-87964568.html), [Leroy Merlin metal 90 × 45 × 180](https://www.leroymerlin.es/productos/estanteria-esquinera-rinconera-gris-de-acero-90-ancho-x180-alto-x45cm-profundidad-capacidad-de-peso-175kg-x-85324219.html)
- Fourth pass, floating shelves: [Leroy Merlin 80 × 23.5 × 3.8](https://www.leroymerlin.es/productos/moblekit-set-2-baldas-flotantes-blanco-80x23-5x3-8-cm-estanteria-blanca-flotante-baldas-decorativas-de-pared-repisas-de-pared-modernas-77413406.html), [Leroy Merlin oak 80 × 23 × 3](https://www.leroymerlin.es/productos/blenom-estanteria-flotante-de-madera-maciza-sostenible-de-pared-c-irregular-paima-80x23x3cm-roble-88454026.html)
- Fourth pass, stepped cube shelves: [Leroy Merlin ten cubes](https://www.leroymerlin.es/productos/estanteria-en-forma-de-escalera-con-10-cubos-estante-de-exhibicion-de-madera-ideal-para-estudio-sala-de-estar-y-dormitorio-85576748.html), [Leroy Merlin Vicco 107 × 108](https://www.leroymerlin.es/productos/vicco-estanteria-escalonada-madera-antigua-107-2-x-107-8-cm-con-4-cajones-plegables-93058891.html)
- Fourth pass, ironing boards: [El Corte Inglés Brabantia 124 × 45](https://www.elcorteingles.es/hogar/A26075338-tabla-de-planchar-124x45-cm-morning-breeze-brabantia/), [El Corte Inglés Leifheit 120 × 38](https://www.elcorteingles.es/hogar/A4190124-4006501762078-pr-tabla-de-planchar-120x38-air-board-m-solid-plus-leifheit-azul/), [El Corte Inglés Foppapedretti 101 × 49](https://www.elcorteingles.es/hogar/A4190156-8013440311065-pr-tabla-de-planchar-101x49-assai-foppapedretti-nogal/)
- Fourth pass, under-stairs units: [Habitissimo made-to-measure furniture](https://www.habitissimo.es/presupuestos/hacer-mueble-a-medida), [Habitissimo built-in wardrobes](https://www.habitissimo.es/presupuestos/armarios-empotrados)
- Third pass, benches: [IKEA NIPÅSEN bench](https://www.ikea.com/es/gl/p/nipasen-banco-zapateiro-negro-20586142), [Action hall bench 90 × 35 × 43](https://www.action.com/es-es/p/3226874/banco-de-recibidor/), [ManoMano shoe bench 90 × 41 × 40](https://www.manomano.es/p/banco-zapatero-con-cojin-acolchado-y-estante-de-almacenamiento-ideal-para-recibidor-pasillo-y-dormitorio-90x41x40-cm-gris-213816302), [ManoMano shoe bench 100 × 30 × 52](https://www.manomano.es/p/banco-para-zapatos-con-cojin-almacenamiento-cerrado-con-tapa-abatible-y-estante-giratorio-en-blanco-100x30x52-cm-211228286), [El Corte Inglés storage bench 130 × 45.5 × 51](https://www.elcorteingles.es/hogar/A56646828-banco-tapizado-con-almacenaje-byron/), [ManoMano storage bench 110 × 44 × 49](https://www.manomano.es/p/banco-arcon-tapizado-con-capitone-superficie-en-franela-gran-capacidad-poliester-110x44x49cm-color-beige-90991791), [ManoMano storage bench 79.5 × 37.5 × 43](https://www.manomano.es/p/banco-de-almacenamiento-para-dormitorio-30-l-tapizado-en-terciopelo-patas-de-acero-79-5-x-37-5-x-43-cm-color-beige-224180060), [ManoMano bench with arms 118 × 42 × 66](https://www.manomano.es/p/banco-tapizado-con-almacenamiento-para-dormitorio-y-recibidor-banco-de-terciopelo-para-el-pie-de-la-cama-con-reposabrazos-118x42x66cm-azul-208269392)
- Third pass, shoe cabinets: [Leroy Merlin 60 × 22 × 113](https://www.leroymerlin.es/productos/zapatero-con-3-compartimentos-para-18-pares-en-melamina-color-blanco-brillante-60x113x22-cm-83028667.html), [Leroy Merlin Tuc 50 × 22 × 76](https://www.leroymerlin.es/productos/zapatero-tuc-con-2-compartimentos-para-12-pares-en-melamina-color-blanco-50x76x22-cm-84606571.html), [Leroy Merlin One 70 × 25 × 120](https://www.leroymerlin.es/productos/zapatero-one-con-3-compartimentos-para-18-pares-en-melamina-color-roble-natural-70x120x25-cm-87094984.html), [Leroy Merlin Dublin 110 × 20 × 110](https://www.leroymerlin.es/productos/zapatero-dublin-con-4-compartimentos-para-8-pares-en-melamina-color-blanco-110x110x20-cm-94913979.html), [ManoMano mirrored 63 × 17 × 146](https://www.manomano.es/p/homcom-zapatero-estrecho-con-espejo-4-puertas-abatibles-zapatero-entrada-recibidor-para-12-pares-de-zapatos-para-pasillo-63x17x146-cm-blanco-91632328), [El Corte Inglés two doors 58.5 × 37 × 180](https://www.elcorteingles.es/hogar/A22380196-zapatero-multiestante-2-puertas/)
- Third pass, hall sets: [HOMCOM set, cabinet 90 × 24 × 75](https://es.wallapop.com/item/conjunto-recibidor-1285978471), [HOMCOM set 90 × 24 × 116](https://www.ofertitas.es/homcom-mueble-recibidor-espejo/1168387/), [ManoMano set 135 × 25 × 180](https://www.manomano.es/p/elvmi-conjunto-de-muebles-de-entrada-con-2-zapateros-1-espejo-1-estante-y-5-ganchos-tablero-de-particulas-blanco-220288147)
- Third pass, laundry baskets: [Leroy Merlin 40 × 40 × 58](https://www.leroymerlin.es/productos/cesto-de-ropa-sucia-con-tapa-bambu-de-bambu-marron-40-l-19437264.html), [Leroy Merlin 40 × 30 × 60](https://www.leroymerlin.es/productos/cesto-de-ropa-sucia-con-tapa-72-l-cesto-de-lavanderia-de-bambu-plegable-con-bolsa-lavable-extraible-asas-para-lavanderia-dormitorio-natural-96501579.html), [Leroy Merlin 42 × 22.5 × 70.5](https://www.leroymerlin.es/productos/cesto-de-ropa-sucia-con-tapa-65-l-delgada-forro-de-malla-extraible-asas-bambu-plegable-42-x-22-5-x-70-5-cm-blanco-97205840.html), [Leroy Merlin 53 × 34 × 51](https://www.leroymerlin.es/productos/cesto-de-colada-87lt-gris-de-bambu-y-poliester-88488262.html)

- IKEA STÄLL, HEMNES shoe cabinets: [ikea.com/mx STÄLL 3](https://www.ikea.com/mx/es/p/staell-zapatero-con-3-compartimentos-blanco-50530262), [STÄLL 4](https://www.ikea.com/mx/es/p/staell-zapatero-con-4-compartimentos-blanco-60530266), [HEMNES 2](https://www.ikea.com/es/gl/p/hemnes-zapateiro-2-negro-marron-40216908), [HEMNES 4](https://www.ikea.com/es/gl/p/hemnes-zapateiro-con-4-compartimentos-negro-marron-80156120), [GULLABERG](https://www.ikea.com/mx/es/p/gullaberg-zapatero-con-2-compartimentos-blanco-50587692)
- Leroy Merlin Portugal shoe cabinets: [3 doors 60×24×113](https://www.leroymerlin.pt/produtos/sapateira-klaus-com-3-portas-castanho-60x24x113cm-90150608.html), [2 doors 60×36×90](https://www.leroymerlin.pt/produtos/sapateira-aglomerado-2-portas-carvalho-18-pares-60x36x90cm-meka-block-home-nimes-87094982.html), [Classic 60×35×112.6](https://www.leroymerlin.pt/produtos/sapateira-classic-60x35x112-6cm-branco-92041777.html), [cube 83×32×155](https://www.leroymerlin.pt/produtos/newlux-sapateira-cube-c10-branco-83x32x155-cm-10-compartimentos-40-pares-96237921.html)
- Consoles and hall units: [Leroy Merlin console 80×30](https://www.leroymerlin.es/productos/consola-acacia-de-madera-80x30-cm-93176723.html), [Leroy Merlin hall unit 81×29×116](https://www.leroymerlin.es/productos/mueble-recibidor-roble-y-blanco-con-1-cajon-81-x-116-x-29-cm-ancho-x-alto-x-fondo-84987044.html), [Leroy Merlin PT 120×29](https://www.leroymerlin.pt/produtos/movel-de-entrada-madeira-120x60x29-cm-83851392.html), [Sklum floating console](https://www.sklum.com/es/comprar-recibidores-y-consolas/223781-consola-recibidor-flotante-en-madera-carmen.html?id_c=662535), [Hola: console depths](https://www.hola.com/decoracion/20260601904670/consola-mueble-perfecto-recibidor-pequeno-lm/)
- Coat racks: [IKEA NIPÅSEN](https://www.islas.ikea.es/tenerife/es/pd/nipasen-perchero-y-banco-con-zapatero-negro-art-50586145), [IKEA MACKAPÄR](https://www.islas.ikea.es/lanzarote/es/pd/mackapar-perchero-zapatero-blanco-art-50530988), [IKEA ÄLGANÄS](https://www.ikea.com/mx/es/p/aelganaes-perchero-zapatero-negro-10585888), [ManoMano narrow 53 wide](https://www.manomano.es/p/perchero-zapatero-mod-derek-acabado-cremanegro-180cmalto-53cmancho-317cmlargo-87927376), [Sklum coat stand](https://www.sklum.com/es/comprar-percheros-y-zapateros/55371-perchero-russ.html)
- Shelving: [IKEA BILLY 80×28×202](https://www.islas.ikea.es/elhierro/es/pd/billy-libreria-blanco-art-90522043), [BILLY 80×28×106](https://www.ikea.com/cl/es/p/billy-estante-blanco-30263844), [KALLAX 77×77](https://www.islas.ikea.es/mallorca/es/pd/kallax-estanteria-blanco-spr-69552956), [KALLAX 147 wide](https://www.ikea.com/cl/es/p/kallax-rack-de-tv-negro-10562090)
- Metal shelving: [Leroy Merlin Spaceo 180×90×40](https://www.leroymerlin.es/productos/estanteria-metalica-en-kit-gris-spaceo-de-180x90x40cm-86375591.html), [Leroy Merlin 200×90×40](https://www.leroymerlin.es/productos/estanteria-metalica-en-kit-ar-shelving-200x90x40cm-82542870.html), [Leroy Merlin garage 180×150×45](https://www.leroymerlin.es/productos/estanteria-almacenaje-metalica-180x150x45-cm-garage-4-baldas-400-kg-balda-gris-antracita-acero-de-bajas-emisiones-by-ar-shelving-96245086.html), [Leroy Merlin 180×180×60](https://www.leroymerlin.es/productos/estanteria-metalica-en-kit-spaceo-4-baldas-400kg-por-balda-180x180x60cm-86375606.html), [Leroy Merlin PT 90×40×180](https://www.leroymerlin.pt/produtos/estante-metalica-cinza-5-prateleiras-90x40x180-cm-80-kg-ar-storage-solutions-15181754.html)
- Wall pieces: [IKEA KALLSÖ](https://www.islas.ikea.es/grancanaria/es/pd/kallso-perchero-estante-gris-art-60599326), [IKEA TJUSIG](https://www.ikea.com/mx/es/p/tjusig-perchero-con-estante-negro-20152634), [Sklum wall rack](https://www.sklum.com/es/comprar-percheros-y-zapateros/138031-perchero-de-pared-con-estante-en-madera-de-mango-y-acero-jensin.html), [IKEA TRONES](https://www.ikea.com/es/en/p/trones-shoe-cabinet-storage-white-00397307), [IKEA NIPÅSEN umbrella stand](https://www.ikea.com/mx/es/p/nipasen-paragueero-negro-90586148), [Sklum umbrella stand](https://www.sklum.com/es/comprar-paragueros/213587-paraguero-en-acero-inoxidable-hayden.html)
- Utility cabinets: [Leroy Merlin 73×37×180](https://www.leroymerlin.es/productos/armario-escobero-multiusos-180x73x37-cm-con-2-puertas-84174207.html), [Leroy Merlin 79×42×180](https://www.leroymerlin.es/productos/armario-alto-despensero-verde-180x79x42-cm-con-2-puertas-91290013.html), [Leroy Merlin 3 doors 109×37×180](https://www.leroymerlin.es/productos/armario-escobero-multiusos-180x109x37-cm-3-puertas-4-estantes-regulables-84656950.html), [El Corte Inglés 75×35.6×180](https://www.elcorteingles.es/bricor/A29452081-armario-multiusos-melamina-2p-con-escobero/), [El Corte Inglés resin](https://www.elcorteingles.es/bricor/A22413965-armario-resina-escobero-wave/)
