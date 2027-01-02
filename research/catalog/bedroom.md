# Bedroom

Researched 2026-12-19; second pass 2026-12-20 (floor mirrors, wall beds, beds with drawers); third pass 2026-12-21 (clothes rails, ceiling fans, rug sizes); fourth pass 2026-12-23 (Portuguese bed sizes, day beds, open wardrobes, wall-hung bedside tables, chests); fifth pass 2026-12-25 (corner wardrobes, headboards with bedside tables or shelves, folding guest beds, bedding, how today's bed and wardrobe resize); sixth pass 2026-12-27 (drawer, leg and shelf proportions for bedside tables and chests of drawers); seventh pass 2027-01-01 (drawing rules for the floor mirror and the dressing table, end-of-bed bench sizes); eighth pass 2027-01-02 (clothes rail and ceiling fan). Sizes are width × depth × height in cm, from product pages of IKEA, Leroy Merlin, El Corte Inglés, Carrefour, Sklum and MediaMarkt (see Sources). Typical market ranges, not a standard.

## What the app has

From `src/model/templates.ts`:

- `bed` (160 × 210 × 100): frame box, mattress box on top, headboard slab at the back.
- `wardrobe` (100 × 60 × 200): carcass and hinged doors, one per 50 or so of width (since #272).

Styles for beds and wardrobes are part of #121 (blocked by the drawing toolkit). Nothing yet for bedside tables, chests of drawers, dressing tables or a bench at the foot of the bed.

## Bed sizes in Spain and Portugal

Beds are sold by mattress size; the frame adds 4–10 to the width and 5–15 to the length.

| Mattress | Name in shops | Bed footprint with frame |
|---|---|---|
| 90 × 190 | individual | 95–100 × 195–205 |
| 105 × 190 | individual grande | 110–115 × 195–205 |
| 135 × 190 | matrimonio | 140–145 × 195–205 |
| 150 × 190 | matrimonio (the most common double) | 155–160 × 195–205 |
| 160 × 200 | queen | 165–170 × 205–215 |
| 180 × 200 | king | 185–190 × 205–215 |

Mattress 20–30 thick. Top of the mattress sits at 50–60 from the floor.

## Kinds, sizes and parts

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Storage bed (canapé abatible) | box base right down to the floor, lid lifts; no headboard of its own, often paired with a wall-hung one | base 28–32 high; with mattress 55–62; footprint = mattress size | 150 × 190 × 58 | box base, mattress |
| Upholstered bed | padded frame on short hidden feet, tall padded headboard, rounded edges | mattress + 10–15 width; headboard 100–140 high | 160 × 210 × 120 | frame, mattress, headboard, feet |
| Wooden bed on legs (scandi) | thin side rails, visible tapered legs, low slatted or plain headboard | mattress + 5–10 width; headboard 80–100 high | 160 × 205 × 90 | side rails, legs, mattress, headboard |
| Headboard on its own | wall-hung panel or on two floor feet; padded (plain, buttoned, vertical channels) or wooden | bed width + 10; 100–140 high for doubles, 70–100 for singles; 5–12 thick | 160 × 8 × 120 | panel, optional two feet |
| Bedside table | box with one or two drawers on a plinth (MALM-like); on four thin legs with one drawer and an open shelf (scandi) | 40–50 × 35–48 × 50–70 | 45 × 40 × 55 | carcass, drawers, legs or plinth, optional open shelf |
| Chest of drawers (cómoda) | low and wide, 3–6 drawers, on a plinth or short legs | 80–120 × 40–50 × 75–100 | 100 × 45 × 80 | carcass, drawer fronts, plinth or legs, top |
| Tall chest (sinfonier) | narrow, 5–6 drawers stacked | 40–60 × 38–48 × 110–135 | 50 × 40 × 120 | as the chest of drawers |
| Wardrobe, hinged doors | 2 doors (80–100 wide), 3 doors (135–150); on a plinth or on legs | 80–150 × 55–60 × 180–236 | 100 × 60 × 200 | carcass, doors, plinth or legs, handles |
| Wardrobe, sliding doors | two overlapping doors on tracks, no swing space in front; plain, mirror or glass panels | 120–200 × 60–66 × 200–236 | 150 × 62 × 200 | carcass, two sliding doors, top and bottom rails |
| Dressing table | narrow desk with one drawer, optional mirror above | 60–90 × 40–42 × 75–78 | 80 × 40 × 76 | top, legs or side panels, drawer, optional mirror |
| Bench at the foot of the bed | padded seat on four metal or wooden legs, or a storage ottoman | 100–140 × 35–45 × 45–50 | 120 × 40 × 47 | seat, legs or box base |

Rules of thumb that matter for the plan:

- Leave 60–70 around the sides and foot of a bed for walking, 90 in front of a hinged wardrobe so its doors open; a sliding wardrobe needs only walking space.
- The bedside table top sits near the mattress top (50–60).
- Wardrobes come in two heights: about 200 and about 236 (IKEA PAX: 201 and 236).

## Second pass (2026-12-20)

Templates are unchanged since the first pass, and #121 is still open.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Floor mirror (espejo de pie) | tall rectangle or arched top, thin metal or solid wood frame; leans on the wall or stands on a fold-out back leg; most can also hang | 40–80 × 2–35 × 150–180 (depth 1.5–3 leaning, about 35 with the back leg out) | 50 × 3 × 160 | frame, glass panel, optional back leg |
| Bed frame with drawers (MALM-like) | plain panel frame, low footboard, two or four wide drawers under the side rails | mattress + 15–20 width, + 9 length; footboard about 38, headboard about 100 | 176 × 209 × 100 | frame, mattress, headboard, footboard, drawer fronts |
| Wall bed (cama abatible vertical) | a tall cabinet whose front folds down into a bed; closed it is a wardrobe-like box | single: 100–105 × 36–45 × 215–220; double: 150–165 × 45–55 × 215–220 | 155 × 50 × 220 (closed) | cabinet, front panel, mattress, fold-down legs |

Notes for the plan:

- A wall bed has two footprints: closed (a cabinet about 50 deep) and open (the full bed length). Like the folding dining tables in [dining.md](dining.md), it needs an open and a closed state.
- Drawers under a bed need about 60 clear beside the bed to pull out (drawer depth about 59).
- Floor mirrors lean, so their footprint is shallow but they need a wall behind them.

## Gaps and what was filed

Nothing filed this round: catalog issues are at the cap of 5 (#147, #148, #149, #150, #153).

| Gap | Why it matters | Next |
|---|---|---|
| Bedside table | in almost every bedroom, beside every bed; a resized table or wardrobe looks wrong | file first when a slot opens |
| Chest of drawers (with tall chest as a style) | the second most common bedroom piece after the wardrobe; drawers are a new part shape | file second |
| Sliding-door wardrobe | common in Spanish flats, changes the clearance in front | as a wardrobe style in #121, or its own issue if #121 stays generic |
| Storage bed and bed on legs | the two most sold bed types; today's bed is one fixed shape | bed styles in #121 |
| Dressing table, end-of-bed bench | less common | later; the bench could share parts with the dining bench |
| Bed with drawers | a common IKEA bed; drawers change the clearance beside the bed | bed style in #121 |
| Floor mirror | cheap, very common, a simple shape | file after the bedside table and chest of drawers |
| Wall bed | small flats and guest rooms; needs open and closed footprints | later, with the folding tables |

Second pass (2026-12-20): still at the cap of 5 (#147, #148, #149, #150, #153), nothing filed.

## Third pass (2026-12-21)

Templates still have `bed`, `wardrobe`, `rug` and `lamp` but no bedroom-specific storage; #121 is still open. This pass covers clothes rails, ceiling fans and rug sizes around a bed.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Clothes rail (burro) | open metal frame, one hanging bar on two uprights and a floor shelf; often on castors, some height-adjustable; kids' versions are low | 60–111 × 30–51 × 114–175 | 100 × 46 × 152 | two uprights, top bar, feet or castors, optional bottom shelf |
| Standing coat rack (perchero de pie) | single pole with hooks on a round or tripod base | 40–50 × 40–50 × 170–180 | 45 × 45 × 175 | pole, hooks, base |
| Ceiling fan with light | 3–5 blades around a central motor and light; compact (blades close to the ceiling) or on a down-rod; some with retractable blades | blade span 107 (rooms up to about 20 m²) or 132 (13–18 m²); body 29–42 below the ceiling, plus a 10–25 rod | 132 × 132 × 35 | motor body, blades, light dish, optional rod |
| Bedroom rug | one large rug under the lower two-thirds of the bed, or two runners beside it | under a 150–160 bed: 200 × 300 (160 × 230 is tighter); single bed: 120 × 170; side runners 60 × 120 | 200 × 300 | flat slab (the existing `rug`) |

Notes for the plan:

- A ceiling fan hangs from the ceiling, like a pendant: it needs a ceiling mount, and its blade span is a disc that other ceiling items should not clash with.
- A clothes rail is an open frame: the clothes are not drawn, so it reads as two uprights and a bar.
- Bedroom rugs need no new template: the existing `rug` covers them; only the size presets above matter.

Third pass (2026-12-21): still at the cap of 5 (#147, #148, #149, #150, #153), nothing filed. Bedside table and chest of drawers stay first when a slot opens; clothes rail and ceiling fan after the floor mirror.

## Fourth pass (2026-12-23)

**Beds in Portugal.** There is no single standard. A double (casal) is usually 140 wide, sold as 140 × 190 or 140 × 200, where Spain sells 135 and 150. Singles are mostly 90 × 190 or 90 × 200, and king is 180 × 200. Size presets for beds should include 140 as well as 135 and 150.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Day bed (diván) | a single bed with a back along the long side and two ends, drawers below; pulls out to a double | 205–207 × 86–88 × 57–86; open depth about 160 | 206 × 87 × 80 (closed) | base, two or three drawer fronts, long back, two ends, mattress (two stacked) |
| Open wardrobe (vestidor abierto) | wardrobe without doors: uprights, shelves, one or two rails, some drawers; with a back panel, or a bare frame | 98–218 × 40–45 × 167–205 | 120 × 45 × 205 | uprights, shelves, rails, drawer fronts, optional back |
| Wall-hung bedside table | a shallow drawer box, or a drawer with an open shelf, fixed to the wall | 40–60 × 20–35 × 15–30 | 45 × 30 × 20, top at 55 from the floor | box, drawer front, optional shelf |
| Chest at the foot of the bed (baúl) | wooden box with a hinged lid, or a padded lid that doubles as a seat | about 70–120 × 40–48 × 40–50 (weak data: few labelled sizes) | 100 × 42 × 45 | box, lid, optional cushion |

Notes for the plan:

- An open wardrobe is shallower than one with doors (40–45, not 60) and needs no door swing. Leave about 100 in front, 60 at least.
- A day bed has two footprints, closed and open, like the wall bed and the folding tables.
- A wall-hung bedside table needs a wall mount and an elevation. It should be a style of the bedside table, not its own template.
- Four-poster beds: no sizes found in Spanish shops, so not worth a template.

| Gap | Next |
|---|---|
| Open wardrobe | a wardrobe style in #121: same carcass, no doors |
| Day bed | later, with the wall bed: both need open and closed footprints |
| Wall-hung bedside table | include it as a style when the bedside table is filed |
| Chest at the foot of the bed | later; it shares parts with a storage bench |

Fourth pass (2026-12-23): still at the cap of 5 (#147, #148, #149, #150, #153), nothing filed. Bedside table first, then chest of drawers, then floor mirror.

## Fifth pass (2026-12-25)

`bed` and `wardrobe` still have one shape each, and #121 is still open.

### How today's templates resize

Worked out from `src/model/templates.ts`, for whoever takes #121:

| Template | What happens | What real ones do |
|---|---|---|
| `bed`, low (58 high, no headboard to speak of) | base and mattress are shares of the total height, so the mattress top drops to about 29 | a storage bed 58 high has its mattress top at 58 |
| `bed`, tall headboard (120) | base stops at 30 and mattress at 20, so the mattress top stays at 50 | right |
| `wardrobe`, 150 wide | always two doors, so each is about 75 wide | three doors of about 50 |
| `wardrobe`, 50 wide | two doors of about 25 | one door |

So a bed style without a headboard needs the mattress top at the item's full height, and hinged wardrobes need a door count that follows the width (one door per 40–50).

### Kinds

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Corner wardrobe, square | one unit that fills the corner, two hinged doors | 90–97 × 92–95 × 184–204 | 95 × 95 × 200 | carcass, two doors |
| Corner wardrobe, L-shaped | two wardrobe runs meeting in the corner, hinged doors on both | sides 160–213 each; 201 or 236 high; runs about 58–60 deep (depth not confirmed) | 210 × 160 × 201 | two carcasses, doors on both runs |
| Headboard with bedside tables | one wide panel behind bed and tables, the tables hung from it; plain or slatted | 214–277 wide, 60–70 high as a panel; panel about 3 thick, tables 40–50 wide | 247 × 3 × 70, tables 45 wide | panel, two drawer boxes |
| Headboard with shelves | a shallow box behind the mattress with open compartments | bed width × 16–17 × 80–114 | 160 × 17 × 102 | box, shelves |
| Folding guest bed on castors | metal frame and thin mattress that fold in half and stand upright | folded about 90 × 30 × 100 (weak: one buying guide); a 150 double 164 × 52 × 120 | 90 × 30 × 100 (folded) | two frame halves, mattress, castors |
| Bedroom chair | a small armchair without bulky arms; the old "descalzadora" is lower | 57–70 × 59–72 × 75–82; descalzadora about 40 × 40 × 60 (one listing) | 60 × 60 × 79 | seat, back, legs |

### Bedding

For a bed style that shows a duvet and pillows:

| Bed | Duvet cover (W × L) | Pillows |
|---|---|---|
| 135 / 140 | 220 × 220 | two of 45 × 75 |
| 150 / 160 | 240 × 220 | two of 45 × 90 in one set; others keep 45 × 75 |
| 180 | 260 × 240 | two of 45 × 90, or longer |

A duvet overhangs a double by about 40 on each side, so it covers the mattress sides. Pillow sizes are cover sizes: the drawn pillow is a little smaller, and two must fit across the mattress (75 on a 150 bed, about 67 on a 135).

### Notes for the plan

- An L-shaped corner wardrobe has an L footprint, like the corner sofa: it needs a length for each side, not a resized box.
- A headboard with bedside tables is wider than its bed: a 160 bed needs about 240–277 of wall. It can be a headboard style once bedside tables exist.
- Two hinged runs in a corner block each other's doors if both doors open at once.
- The bedroom chair already works as the `armchair` resized; only a style without arms is missing.
- Bridge units over a bed (wardrobes each side, cupboards above) are sold mostly for single beds in kids' rooms: 256–303 wide, 203–240 high. No double found, so not worth a template here.
- Wall reading lights: shops give no mounting height, and sizes were patchy. The `lamp` template has no wall shape. Needs its own search before filing.

| Gap | Next |
|---|---|
| Door count by width; bed without a headboard | in #121, before adding more styles |
| Pillows and duvet | in #121: they make a bed read as a bed at a glance |
| Corner wardrobe | later; the square one is a wardrobe style, the L-shaped one needs two side lengths |
| Headboards with tables or shelves | headboard styles, after the bedside table |
| Folding guest bed | later, with the wall bed and day bed |

Fifth pass (2026-12-25): still at the cap of 5 (#147, #148, #149, #150, #153), nothing filed. Bedside table first, then chest of drawers, then floor mirror.

## Sixth pass (2026-12-27)

Proportions for the first two pieces to file. Since #272 a wardrobe counts its doors from its width (about 50 each, one to six), so the wardrobe rows and the door-count gap in the fifth pass are done. The bed rows still hold, and #121 is still open.

### Bedside table and chest of drawers, measured

Sizes come from shop listings as search results show them. **(few)** marks a figure resting on one or two products.

| Kind | Styles on sale | W × D × H | Proportions |
|---|---|---|---|
| Bedside table on legs | one drawer over an open shelf; one drawer on its own; two drawers | 40–48 × 30–40 × 50–65 | legs 12–18, most 13–15; open shelf at about 26 on a 60-high table (few); drawer front 19 high on a two-drawer, 60-high table (few) |
| Bedside table, plinth | two drawers flat to the floor | 40 × 30–48 × 53–55 | fronts fill the face: about 24 each on a 55-high table (worked out, not measured) |
| Bedside table, round | drum with one drawer; metal or cement-look pedestal without a drawer | Ø 35–50 × 46–55 | default Ø 45 × 52 |
| Chest of drawers, low and wide | two columns of three drawers, on legs or a frame | 100–120 × 34–40 × 73–76 | legs 13–20; about 19 per row on a 76-high one with 13 legs (worked out) |
| Chest of drawers, long and low | two or three columns of two drawers | 120–160 × 47 × 54 | almost no legs (not confirmed) |
| Chest of drawers, tall | one column, sometimes two small drawers side by side on top | 82–108 × 50 × 126–135 | gap under it 11–16 |

What this means for the app:

- **Drawer rows follow the height, columns follow the width.** About 20 per row and 50–60 per column gives the counts on sale: two rows on a bedside table, three on a 76-high chest, six on a 130-high one. `modules` in `src/model/toolkit.ts` already splits a run this way, and works for heights as well as widths.
- **Legs stay about 14 high** whatever the size. Taller pieces get more drawers, not longer legs.
- **The sideboard (#149) needs the same drawer fronts.** Whichever is built first should leave a shared drawer-grid piece in the toolkit.
- **No handles are needed to read as drawers:** the gaps between fronts do it. A small round knob or a slim bar can come with styles.

### Bedside table issue, ready to file when a slot opens

- **Title:** Draw a bedside table: drawers, open shelf and round styles
- **Styles:** drawers on a plinth; one drawer over an open shelf on legs; round drum with one drawer. The wall-hung one (fourth pass) can follow, because it needs a wall mount.
- **Sizes:** 40–48 × 30–40 × 50–65, default 45 × 40 × 55; round Ø 35–50 × 46–55, default Ø 45 × 52.
- **Tests:** parts and footprint for each style; the drawer count at 40, 55 and 65 high; legs keep their height when the table grows.
- **Blocked by:** #119 (styles).

### Chest of drawers issue, ready to file after it

- **Title:** Draw a chest of drawers: wide and tall styles
- **Styles:** wide on legs; tall on a plinth. The narrow `sinfonier` is the tall one at 50 wide.
- **Sizes:** wide 80–160 × 34–50 × 54–100, default 100 × 45 × 80; tall 40–108 × 38–50 × 110–135, default 50 × 40 × 120.
- **Tests:** parts and footprint for each style; rows and columns at several sizes.
- **Blocked by:** #119 (styles).

Sixth pass (2026-12-27): still at the cap of 5 (#147, #148, #149, #150, #153), nothing filed. Bedside table first, then chest of drawers, then floor mirror.

## Seventh pass (2027-01-01)

Floor mirror and dressing table, ready to file, and the end-of-bed bench. Sizes come from search summaries; two IKEA pages were opened and confirmed only width and depth. "Worked out" and "our choice" are not from a shop, and nothing here was run in the app.

Sofa styles (#119) are merged, so **nothing blocks the bedside table and chest of drawers** drafted in the sixth pass. #121 is still open.

### Floor mirror

| Kind | W × D × H seen | Notes |
|---|---|---|
| Rectangular, metal or aluminium frame | 50 × 1.5 × 170; 52 × 161; 53 × 162; 80 × 180 | depth is the frame alone |
| Arched top | 50 × 160 (wood, the most listed); 54 × 164 (metal) | no depth given |
| Solid wood frame | 60 × 3.5 × 170 | comes with a foot |
| With LED light | 40 × 160, on a stand | |

With the stand out, a mirror takes about 35–40 of floor depth (few).

How to draw it (worked out from `src/scene/items.ts`):

- **The lean works today.** `Part.splay` shears any block, so an upright panel becomes a leaning one, as for the sun lounger in [outdoor.md](outdoor.md). For a 160 high mirror leaning on a wall, move the foot 25 in front of the top: about 9°, and 28 deep with a 3 thick frame.
- **Frame and pane:** one panel at full size in the item's colour, and a pane 3 smaller on every side, 0.3 in front. Give the pane `splay × pane height ÷ panel height`, so both lean at the same angle.
- **Arched top:** `roundedSlab` only rounds corners seen from above. Use a `disc` as wide as the mirror with its centre half a width below the top, over a panel that stops at that centre. It leans too, with its splay scaled by its own diameter.
- **Back leg:** one thin bar from near the top, leaning the other way, with its foot at the back of the footprint.
- **Mirror surface:** a part can only be wood, fabric or plain, and a plain part takes the item's colour. So the pane needs a new `mirror` surface: a fixed pale grey-blue, smooth, not see-through, with no real reflection. It is not the `glass` surface proposed in [bathroom.md](bathroom.md), which is see-through. Mirrored wardrobe and shoe cabinet doors would use it too.

**Ready to file: floor mirror**

- **Title:** Draw a floor mirror: rectangular and arched styles
- **Styles:** rectangular leaning; arched leaning; rectangular with a back leg. Wall-hung mirrors stay with `wall-panel`.
- **Sizes:** 40–80 × 20–40 × 150–180. Default 50 × 28 × 160 leaning, 50 × 38 × 160 with the back leg.
- **Tests:** every part stays inside the item's box; frame and pane lean at the same angle at any size; the frame keeps its thickness; the arch stays a half circle when the width changes; the pane ignores the item's colour.
- **Blocked by:** nothing.

### Dressing table

| Kind | W × D × H seen | Notes |
|---|---|---|
| Plain, one wide drawer | 120 × 41 × 78 (IKEA) | side panels, glass top |
| Flip-up mirror in the lid | 70 × 42 × 77 (IKEA) | closed, it looks like a small desk |
| Mirror standing on top | 75 × 38 × 135; 80 × 40 × 122–123; 86.5 × 35 × 136; 110 × 40 × 145 | the height includes the mirror; on one 80 wide table it is round, Ø 40 |
| Low mirror on top | 78 × 40 × 100 | two drawers, comes with a stool |

- No listing gives the tabletop height of a table with a mirror. Use 76, from the plain ones (77–78); the mirror gets the rest (46 on a 122 high one, which fits the Ø 40).
- **Top:** keep it at 76 when the item gets taller, so only the mirror grows. Without a mirror, the top is the item's height.
- **Drawers:** one row under the top, fronts 12 high (our choice), which leaves about 62 for the knees. One front per 50 or so of width, with `modules`, as on the hall console in [hallway-and-storage.md](hallway-and-storage.md).
- **Mirror:** a round one is a `disc` at the back edge, a square one a panel. Same `mirror` surface as above.
- The stool is a separate item: the pouf (#148) covers it.

**Ready to file: dressing table**

- **Title:** Draw a dressing table: plain, round mirror and square mirror styles
- **Styles:** plain on side panels; on legs with a round mirror; on legs with a square mirror.
- **Sizes:** plain 70–120 × 40–48 × 75–78, default 100 × 41 × 77; with a mirror 75–110 × 35–40 × 120–145, default 80 × 40 × 123.
- **Tests:** parts and footprint for each style; the top stays at 76 as a mirrored one gets taller; a round mirror stays round; drawer count at 70, 100 and 120 wide.
- **Blocked by:** the floor mirror, for the `mirror` surface.

### Bench at the foot of the bed

| Kind | W × D × H seen |
|---|---|
| Padded storage bench | 120 × 40 × 42; 120 × 46 × 42 (rounded, wooden legs); 120 wide × 50 high |
| Wooden-framed bench | 110 × 46.5 × 40 |
| Padded seat on legs | 43 high with 18 high legs (one listing) |

It needs no template of its own. It is the dining bench drafted in [dining.md](dining.md) at 120 × 42 × 45, if that issue gains one more style: **a padded seat without a back, on legs**. Its storage box style covers the ottoman.

Seventh pass (2027-01-01): still at the cap of 5 (#147, #148, #149, #150, #153), nothing filed. Order: bedside table, chest of drawers, floor mirror, dressing table.

## Eighth pass (2027-01-02)

Clothes rail and ceiling fan, both ready to file. Sizes come from shop listings as search results show them. "Tried" means run through the app's own code, "worked out" means read from it, and "our choice" is not from a shop.

### Clothes rail

| Kind | W × D × H seen | Notes |
|---|---|---|
| One bar, metal, castors, shoe shelf | 80 × 44 × 165 (three colours); 68 × 43 × 171; 120 × 43 × 171; 150 × 60 × 170 | shelf 5 off the floor on the 68 one; bar at 133 on the 120 one |
| Height-adjustable | 80 × 43 × 94–162; 75 × 42 × 92–155 | |
| Two bars | 96 × 46 × 164 (wood and metal, two shelves); 110 × 43 × 162; 75 × 40 × 157 | |
| Wood | 62 × 45 × 153 (pine); 64 × 40 × 150 (wood and steel, two shelves) | no castors listed |

How to draw it:

- **Resizing `shelf` is not enough.** Tried at 100 × 45 × 160: two solid sides and five shelves.
- **Parts:** two end frames (two uprights and a foot bar each), a hanging bar, a low shelf, four castors. The bar is a cylinder with `axis: 'x'`, so it needs no new piece.
- **Real sizes that stay fixed (our choice):** tubes 2.5 thick, castors 5 high, shelf 2 thick, its top about 10 off the floor.
- **Keep the hanging bar at the item's full height.** Small items stand at the full height of what holds them (`src/model/stacking.ts`), and a taller end frame gains nothing.
- **No clothes drawn.** An empty rail reads well enough, and clothes would need new soft shapes.
- The coat rack with a bench in [hallway-and-storage.md](hallway-and-storage.md) is a different piece: it has hooks and a seat.

**Ready to file: clothes rail**

- **Title:** Draw a clothes rail: metal, two-bar and wooden styles
- **Sizes:** 62–150 × 40–60 × 150–171, default 80 × 44 × 165; two bars, default 110 × 43 × 162; wooden, default 62 × 45 × 153.
- **Tests:** parts stay inside the box; tubes, shelf and castors keep their thickness at every size; one or two bars per style; nothing but castors or feet touches the floor.
- **Blocked by:** nothing. Styles with their own start size need the small `start` change described in the ninth pass of [dining.md](dining.md).

### Ceiling fan

| Measurement | Seen | Use |
|---|---|---|
| Blade span | 132 on ten listings; 107 in the third pass | 132 |
| Total height, short or no rod | 21.6; 23; 30.5 | 23 |
| Total height, with a rod | 37; 39; 42; 43; 46 | 40 |
| Rod | 12.5–15 short, 25 long, 60 for high ceilings | 15 |
| Blades | mostly 3, some 5; 4 is less common | 3 |

Fitting advice: blades at least 230 off the floor (Leroy Merlin, Repsol), best at 240–270, and about 50 from any wall.

What this means for the app:

- **A ceiling lamp can't stand in for it.** Tried at 132 × 132 × 39: the `lamp` template draws a shade 132 across.
- **Blades need one new thing: a turn.** A part can lean and narrow, but it can't be turned around the upright axis (`Part` in `src/model/toolkit.ts`). Without that only four blades in a cross are possible. Three and five blades need a `turn` in degrees on a part, applied in `placePart` in `src/scene/items.ts`. The office chair's five-star base in [home-office.md](home-office.md) needs the same thing, so it is worth adding once for both.
- **Hanging already works.** A ceiling item's top goes to the room's height (worked out from `src/model/mounts.ts`), and resizing it keeps it there.
- **A 250 ceiling is tight.** A 40 high fan ends at 210 and a 23 high one at 227, a little under the 230 advised (worked out). So make the low one the default. Don't add a warning for it: that would be a new rule for the owner to decide.
- **Its footprint is a square.** Tried: a 236 high wardrobe outside the blades' circle but inside the square's corner shows as a clash. A 200 high one under the fan doesn't. Good enough to start with.
- **Parts:** canopy, rod (none on the low style), motor body, blades, light dish. Body Ø 25, blades 12 wide and 1 thick: our choice.

**Ready to file: ceiling fan**

- **Title:** Draw a ceiling fan: low and rod styles
- **Sizes:** 107–132 across × 22–46 high; default 132 × 132 × 23 low, 132 × 132 × 40 with a rod. Ceiling mount.
- **Tests:** three blades evenly spaced, each inside the footprint's circle; the blades keep their width and thickness when the span changes; the top is at the ceiling; the low style has no rod; a turned part is drawn turned.
- **Blocked by:** nothing; it brings the `turn` with it, unless the office chair does first.

Eighth pass (2027-01-02): still at the cap of 5 (#147, #148, #149, #150, #153), nothing filed. Order: bedside table, chest of drawers, floor mirror, dressing table, clothes rail, ceiling fan.

## Sources

- Eighth pass, clothes rails: [Leroy Merlin 80 × 44 × 165](https://www.leroymerlin.es/productos/burro-para-ropa-con-ruedas-165-x-80-x-44-cm-metal-con-estante-perchero-movil-colgador-rodante-blanco-relaxdays-90688348.html), [Conforama 68 × 43 × 171](https://www.conforama.es/para-ropa-metal-homcom-oficina-muebles-de-oficina-mkp1630579), [Carrefour 120 × 43 × 171](https://www.carrefour.es/burro-para-ropa-de-metal-homcom-120x43x171-cm-blanco/8435794971120/p), [Conforama 150 × 60 × 170](https://www.conforama.es/perchero-colgador-rueda-homcom-03-0006), [Carrefour adjustable](https://www.carrefour.es/perchero-burro-ajustable-de-metal-con-ruedas-para-ropa/8402101991843/p), [Leroy Merlin adjustable 75](https://www.leroymerlin.es/productos/ferreteria-y-seguridad/colgadores-percheros-ganchos-y-soportes/burros-de-ropa-y-percheros-con-ruedas/perchero-burro-basic-metalico-con-ruedas-nyana-home-92x75x42-cm-extensible-a-155-cm-89506766.html), [Conforama two bars 96](https://www.conforama.es/burro-de-ropa-doble-con-2-estantes-y-2-barras), [Leroy Merlin two bars 110](https://www.leroymerlin.es/productos/relaxdays-burro-de-ropa-metal-y-tela-2-barras-para-perchas-con-balda-colgador-ropa-doble-162x110x43cm-aprox-negro-90744674.html), [Conforama two bars 75](https://www.conforama.es/max-home-burro-ropa-doble-altura-con-zapatero-y-ruedas-mkpv231275), [Leroy Merlin pine](https://www.leroymerlin.es/productos/burro-de-ropa-con-zapatero-colgador-de-ropa-autonomo-guardarropa-153x62x45-cm-aprox-madera-natural-relaxdays-85213523.html), [Conforama wood and steel](https://www.conforama.es/max-home-burro-ropa-madera-y-acero-2-estantes)
- Eighth pass, ceiling fans: Leroy Merlin [Parrot Uncle](https://www.leroymerlin.es/productos/ventilador-de-techo-con-luz-led-silencioso-dc-con-mando-parrot-uncle-blanco-132-cm-invierno-verano-6-velocidades-97579318.html), [Parrot Uncle with two rods](https://www.leroymerlin.es/productos/ventilador-de-techo-con-luz-led-132-cm-dc-silencioso-mando-parrot-uncle-blanco-mate-invierno-verano-regulable-78059914.html), [Samal](https://www.leroymerlin.es/productos/ventilador-de-techo-con-luz-led-samal-blanco-132-cm-motor-ac-17082443.html), [Kamsin, 5 blades](https://www.leroymerlin.es/fp/82003831/ventilador-de-techo-con-luz-led-inspire-kamsin-132-cm-marron-dc), and others in the same search
- Eighth pass, fan heights: [Leroy Merlin fitting guide](https://www.leroymerlin.es/ideas-y-consejos/paso-a-paso/como-instalar-un-ventilador-de-techo.html), [Repsol](https://www.repsol.es/particulares/asesoramiento-consumo/mejores-ventiladores-de-techo/), [Xataka Home](https://www.xatakahome.com/hogar/ventilador-no-refresca-como-esperabas-puede-que-problema-no-sea-potencia-sino-altura-a-que-esta-colocado), [Consumer.es](https://www.consumer.es/bricolaje/instalar-un-ventilador-en-el-techo.html)
- Seventh pass, floor mirrors: [Leroy Merlin 161 × 52](https://www.leroymerlin.es/productos/espejo-de-pie-de-cuerpo-entero-161-x-52-cm-moldura-de-aluminio-ancha-plateada-de-suelo-de-pared-apoyado-75649433.html), [Leroy Merlin 162 × 53](https://www.leroymerlin.es/productos/espejo-de-pie-rectangular-162-x-53-cm-marco-de-metal-espejo-hd-grande-dorado-98421171.html), [Leroy Merlin arched wood 160 × 50](https://www.leroymerlin.es/productos/espejo-de-pie-160-50cm-arqueado-en-madera-maciza-espejo-de-cuerpo-entero-hd-anti-deformacion-para-dormitorio-y-salon-98290440.html), [El Corte Inglés Nantes 60 × 170](https://www.elcorteingles.es/hogar/A39137607-espejo-de-pie-de-madera-de-samba-nantes-el-corte-ingles), [PcComponentes with LED 160 × 40](https://www.pccomponentes.com/homcom-espejo-de-cuerpo-entero-con-luz-led-160x40-cm-con-soporte-blanco); the others are in the second-pass list below
- Seventh pass, dressing tables: [IKEA MALM](https://www.ikea.com/es/es/p/malm-tocador-blanco-10203610/) (opened), [IKEA BRIMNES](https://www.ikea.com/es/es/p/brimnes-tocador-blanco-70290459/) (opened), [Carrefour 80 × 40 × 122](https://www.carrefour.es/tocador-mrdt08-w/8596406037082/p), [Carrefour HOMCOM dressing tables](https://www.carrefour.es/hogar-homcom-tocadores/F-1027Z1xltZo903/c), [ManoMano 78 × 40 × 100](https://www.manomano.es/p/rattantree-tocador-con-espejo-led-ajustable-78-x-40-x-100-cm-mesa-de-maquillaje-con-silla-2-cajones-de-almacenamiento-incluye-taburete-estilo-moderno-blanco-217514285), [Leroy Merlin Portugal 110 × 40 × 145](https://www.leroymerlin.pt/produtos/penteadeira-branca-110-40-145-cm-com-espelho-led-10-luzes-usb-banco-e-suporte-para-secador-76763767.html)
- Seventh pass, benches: [Natyal Elda](https://natyal.com/en/products/elda-storage-bench), [ManoMano 120 × 46 × 42](https://www.manomano.es/p/banco-de-almacenamiento-arcon-semicircular-capitone-para-el-pie-de-la-cama-con-tapiceria-de-terciopelo-patas-de-madera-de-caucho-para-salon-dormitorio-recibidor-120-x-46-x-42-cm-gris-218522640), [El Corte Inglés Lumpur](https://www.elcorteingles.es/hogar/A51770899-banco-de-pie-de-cama-lumpur-el-corte-ingles), [Liverpool Bolzano 120](https://www.liverpool.com.mx/tienda/pdp/baul-bolzano-120/999683640568)
- Sixth pass, bedside tables: [Leroy Merlin HOMCOM 45 × 40 × 60](https://www.leroymerlin.es/productos/mesita-de-noche-con-1-cajon-y-estante-homcom-45x40x60-cm-blanco-86363739.html), [Leroy Merlin 40 × 38 × 53](https://www.leroymerlin.es/productos/mesita-de-noche-moderna-para-dormitorio-mesita-de-noche-con-1-cajon-y-pies-40x38h53-cm-color-blanco-y-roble-84802479.html), [JYSK NORDBY](https://jysk.es/dormitorio/mesitas-de-noche/mesita-de-noche-nordby-1-cajon-1-estante-blanco), [Conforama Nieve](https://www.conforama.es/mesita-de-noche-nieve-1-cajon-45), [Conforama HOMCOM two drawers](https://www.conforama.es/mesitas-de-noche-melamina-de-madera-metal-homcom), [Leroy Merlin Telmo](https://www.leroymerlin.es/productos/mesita-de-noche-telmo-2-cajones-color-roble-95466308.html)
- Sixth pass, round bedside tables: [Leroy Merlin Ø 35](https://www.leroymerlin.es/productos/mesita-de-noche-redonda-de-madera-color-blanco-con-un-cajon-de-46-5x35x35cm-83854553.html), [Maisons du Monde Ø 48](https://www.maisonsdumonde.com/ES/es/p/mesita-noche-redonda-blanca-M20028467.htm), [Sklum Layana Ø 45](https://www.sklum.com/es/comprar-mesitas-de-noche/161436-mesita-de-noche-redonda-en-cemento-o45-cm-layana.html), [Sklum Truax Ø 40 and Ø 50](https://www.sklum.com/es/comprar-mesitas-de-noche/206753-mesita-de-noche-redonda-en-hierro-durne.html)
- Sixth pass, chests of drawers: [Leroy Merlin HOMCOM 120 × 40 × 76](https://www.leroymerlin.es/productos/comoda-con-6-cajones-patas-elevadas-homcom-120x40x76-cm-natural-blanco-86722734.html), [Conforama wood and metal](https://www.conforama.es/comoda-de-madera-y-metal-con-6-cajones), [IKEA HEMNES 108 × 130](https://www.ikea.com/es/es/p/hemnes-comoda-6-cajones-tinte-blanco-60239273/), [IKEA IDANÄS 84 × 135](https://www.ikea.com/es/es/p/idanas-comoda-6-cajones-blanco-20458700/), [IKEA SONGESAND 82 × 126](https://www.ikea.com/es/es/p/songesand-comoda-6-cajones-blanco-90366783/), [IKEA NORDLI 120 × 54](https://www.ikea.com/es/es/p/nordli-comoda-6-cajones-blanco-s29239497/), [IKEA NORDLI 160 × 54](https://www.ikea.com/es/es/p/nordli-comoda-6-cajones-blanco-s49276629/)
- Corner wardrobes: [Livan Essen 90.5](https://www.livanhome.com/products/armario-rinconero-essen-blanco-altura-184-cm-ancho-90-5-cm), [Livan Emax 96.9](https://www.livanhome.com/products/armario-rinconero-emax-blanco-altura-203-5-cm-ancho-96-9-cm), [IKEA PAX corner](https://www.islas.ikea.es/elhierro/es/pd/pax-armario-esquinero-spr-49502986), [IKEA PAX corner, second size](https://www.islas.ikea.es/ibiza/es/pd/pax-armario-esquinero-spr-99503139)
- Three-door wardrobe: [Leroy Merlin Portugal 151 × 52 × 206](https://www.leroymerlin.pt/produtos/roupeiro-classic-3-portas-151x52x206cm-branco-91719288.html)
- Headboards with tables or shelves: [Leroy Merlin 214 × 70 × 3](https://www.leroymerlin.es/productos/amueblate-online-cabecero-con-mesitas-listones-decorativos-214x70x3-cm-cama-de-135-140-150-160-cm-con-almacenamiento-blanco-95091217.html), [Leroy Merlin Sweet](https://www.leroymerlin.es/productos/cabecero-de-cama-mesillas-sweet-blanco-160x60x2-5-cm-anchoxaltoxfondo-90126584.html), [Duehome Akari 247](https://www.mediamarkt.es/es/product/_cabecero-duehome-akari-247-cm-x-3-cm-melamina-gris-grafito-182570122.html), [Woodendot Stoa](https://woodendot.com/es/products/stoa-cabecero-con-mesitas-roble-decor-160cm), [Carrefour 160 × 17 × 102](https://www.carrefour.es/cabecero-de-cama-con-led-blanco-160x17x102-cm/2326842043141/p), [IKEA NORDLI with headboard](https://www.islas.ikea.es/lagomera/es/pd/nordli-cama-160-estructura-con-almacenaje-y-cabecero-blanco-spr-69241422)
- Folding guest beds: [Carrefour 150 × 200](https://www.carrefour.es/cama-plegable-blanco-150x200cm/8437025528639/p), [acciyo guide](https://www.acciyo.com/es/cama-plegable-de-90/)
- Bedding: [Zara Home duvet cover](https://www.zarahome.com/es/funda-nordica-saten-1000-hilos-l41100088), [El Corte Inglés Birds set](https://www.elcorteingles.es/hogar/A55186058-juego-de-funda-nordica-algodon-birds/), [Leroy Merlin set for 150](https://www.leroymerlin.es/productos/juego-funda-nordica-gris-para-cama-150-cm-92564256.html)
- Bedroom chairs: [El Corte Inglés Ofra](https://www.elcorteingles.es/hogar/A50141788-2401903340237-pr-butaca-tapizada-ofra-beige/), [El Corte Inglés Mahon](https://www.elcorteingles.es/hogar/A55508613-butaca-boucle-mahon/), [Wallapop descalzadora](https://es.wallapop.com/item/butaca-terciopelo-1044433122)
- Bridge units: [Livan Kwai](https://www.livanhome.com/products/dormitorio-puente-juevenil-kwai-blanco-y-madera-natural-altura-203-cm-ancho-303-cm), [Wallapop Win](https://es.wallapop.com/item/dormitorio-puente-juvenil-win-1286369977)
- Portuguese bed sizes: [Idealista.pt](https://www.idealista.pt/news/node/59033), [Imovirtual](https://www.imovirtual.com/noticias/?p=1313), [Continente 140 × 190 mattress](https://www.continente.pt/produto/colchao-molas-ensacadas-casal-140x190cm-touch-lusocolchao-lusocolchao-7772725.html)
- Day beds: [IKEA BRIMNES](https://www.islas.ikea.es/mallorca/es/pd/brimnes-estructura-divan-con-2-cajones-blanco-art-00228705), [IKEA FLEKKE](https://www.islas.ikea.es/elhierro/es/pd/flekke-estructura-divan-con-2-cajones-blanco-art-00320134)
- Open wardrobes: [Livan Suit 119.5](https://www.livanhome.com/products/modulo-vestidor-suit-blanco-y-madera-natural-con-trasera-reversible-altura-205-cm-ancho-119-5-cm), [Livan Trok 120](https://www.livanhome.com/products/armario-vestidor-trok-negro-y-madera-natural-altura-167-cm-ancho-120-cm), [Carrefour Tissa](https://www.carrefour.es/vestidor-con-barra-y-6-cajones-tissa/3560232779107/p), [Habitissimo guide](https://www.habitissimo.es/presupuestos/hacer-vestidor)
- Wall-hung bedside tables: [Sklum 45 × 30](https://www.sklum.com/es/comprar-mesitas-de-noche/192899-mesita-de-noche-flotante-45x30-cm-en-madera-de-acacia-narbona.html), [Sklum 40 × 20](https://www.sklum.com/es/comprar-mesitas-de-noche/223768-mesita-de-noche-rectangular-flotante-40x20-cm-en-madera-carmen.html), [Leroy Merlin Auri](https://www.leroymerlin.es/productos/mesita-de-noche-flotante-auri-1-cajon-color-blanco-99271253.html)
- Chests: [Leroy Merlin Astigarraga](https://www.leroymerlin.es/productos/banco-baul-de-madera-pino-para-interior-astigarraga-70-x-48-x-40-cm-y-capacidad-de-85-l-36302504.html)

- Bed sizes: [Consumer.es on Spanish bed sizes](https://www.consumer.es/?p=27272), [acciyo bed sizes](https://www.acciyo.com/es/medidas-camas/)
- Storage beds: [Leroy Merlin canapé 150x190](https://www.leroymerlin.es/productos/decor-natur-canape-abatible-guadiana-150x190-cambria-con-subida-a-domicilio-73711054.html), [Leroy Merlin canapé 31 cm](https://www.leroymerlin.es/productos/canape-abatible-31cm-150x190-envio-montaje-y-recogida-incluido-royal-sleep-blanco-87547923.html), [El Corte Inglés Flex 25](https://www.elcorteingles.es/hogar/A46588013-canape-abatible-de-madera-con-2-tapas-25-flex/), [Sklum upholstered storage bed](https://www.sklum.com/es/comprar-camas/183493-cama-tapizada-con-canape-abatible-abiel.html)
- Headboards: [Carrefour headboard 160](https://www.carrefour.es/cabecero-cala-polipiel-beige-160/8434196095915/p), [Leroy Merlin headboard 150 × 60](https://www.leroymerlin.es/productos/cabecero-aura-tapizado-en-tela-gris-claro-150x60-cm-88909533.html), [hola.com headboard guide](https://www.hola.com/decoracion/20250930855853/cabeceros-tapizados-tendencia-dormitorios-comodidad-asilamiento-estilo-am/)
- Bedside tables and chests: [IKEA MALM 2 drawers](https://www.islas.ikea.es/mallorca/en/pd/malm-2-drawer-chest-art-90625319), [IKEA HEMNES bedside table](https://www.ikea.com/es/en/p/hemnes-bedside-table-white-stain-20200456), [IKEA HEMNES 6 drawers](https://www.islas.ikea.es/elhierro/es/pd/hemnes-comoda-vertical-de-6-cajones-108x50x131cm-art-60239273), [IKEA IDANÄS 6 drawers](https://www.islas.ikea.es/elhierro/es/pd/idanas-comoda-de-6-cajones-blanco-art-20458700), [Leroy Merlin Watson chest](https://www.leroymerlin.es/productos/comoda-watson-5-cajones-107x43cm-roble-91967397.html), [Leroy Merlin tall chest](https://www.leroymerlin.es/productos/meyvaser-sinfonier-con-5-cajones-y-con-patas-comoda-cajonera-dormitorio-color-mauvella-rayas-60cm-ancho-x-118-5cm-alto-x-37-8cm-fondo-95465578.html)
- Wardrobes: [Leroy Merlin sliding 150 × 200 × 60](https://www.leroymerlin.es/productos/armario-puerta-corredera-one-150x200x60cm-con-2-puertas-color-roble-82142683.html), [Leroy Merlin Garona 140](https://www.leroymerlin.es/productos/armario-puerta-corredera-garona-140x200x60cm-2-puertas-color-blanco-y-4-cajones-94944670.html), [IKEA PAX sliding](https://www.ikea.com/us/es/p/pax-grimo-armario-puertas-corredizas-blanco-vidrio-transparente-blanco-s99560832)
- Floor mirrors: [Leroy Merlin arched 164 × 54](https://www.leroymerlin.es/productos/espejo-de-pie-arqueado-164x54-cm-espejo-de-suelo-y-pared-con-marco-metalico-para-dormitorio-vestidor-y-salon-negro-99214347.html), [Leroy Merlin 50 × 170 with back leg](https://www.leroymerlin.es/productos/espejo-cuerpo-entero-homcom-aleacion-de-aluminio-vidrio-templado-oro-50x1-5x170-cm-92653370.html), [Leroy Merlin 180 × 80](https://www.leroymerlin.es/productos/espejo-de-cuerpo-entero-180-x-80-cm-espejo-de-pie-espejo-de-pie-con-marco-de-aleacion-de-aluminio-espejo-de-pared-de-marco-fino-94611626.html)
- Beds with drawers: [IKEA MALM 140 with drawers](https://www.islas.ikea.es/ibiza/es/pd/malm-cama-140-estructura-con-dos-cajones-y-somier-de-laminas-luroy-blanco-spr-19175976), [IKEA MALM 160 with drawers](https://www.islas.ikea.es/lanzarote/es/pd/malm-cama-160-estructura-con-dos-cajones-y-somier-de-laminas-luroy-blanco-spr-79175983)
- Wall beds: [El Corte Inglés Noel double](https://www.elcorteingles.es/hogar/A48722655-cama-doble-abatible-vertical-noel-el-corte-ingles/), [Leroy Merlin 150 × 200](https://www.leroymerlin.es/productos/muemue-cama-abatible-vertical-blanco-150x200cm-95038040.html), [MediaMarkt 90 × 190](https://www.mediamarkt.es/es/product/_canape-miroytengo-plegable-juvenil-invitados-abatible-vertical-mate-90x190-cm-103-cm-melamina-blanco-174078511.html)
- Clothes rails and coat racks: [IKEA MULIG](https://www.islas.ikea.es/lapalma/es/pd/mulig-burro-para-ropa-blanco-art-60179434), [IKEA RIGGA](https://www.islas.ikea.es/lanzarote/es/pd/rigga-burro-para-ropa-111x51cm-blanco-art-50231630), [Carrefour kids' rail](https://www.carrefour.es/perchero-petit-blanco/3560237548944/p), [El Corte Inglés standing rack](https://www.elcorteingles.es/hogar/A56469351-2102666331363-pr-perchero-de-pie-iron-negro/)
- Ceiling fans: [Leroy Merlin 107 cm retractable](https://www.leroymerlin.es/productos/ventilador-de-techo-con-luz-led-regulable-60-w-107-cm-aspas-retractiles-motor-dc-silencioso-6-velocidades-mando-y-memoria-blanco-77182157.html), [Leroy Merlin Nerea 107 cm](https://www.leroymerlin.es/productos/ventilador-de-techo-con-luz-retractil-silencioso-dc-arte-confort-nerea-blanco-107-cm-86536531.html), [Orbegozo CP 174132](https://www.mediamarkt.es/es/product/_ventilador-de-techo-orbegozo-cp-174132-6-velocidades-blanco-175813062.html), [Orbegozo CP 82132](https://www.pccomponentes.com/orbegozo-cp-82132-ventilador-de-techo-con-luz-60w)
- Bedroom rugs: [Sklum bedroom rugs](https://www.sklum.com/es/16951-comprar-alfombras-dormitorio), [Trendencias bedroom rugs](https://www.trendencias.com/shopping/mejores-alfombras-dormitorio-cual-escoger-consejos-recomendaciones), [Falabella rug sizes](https://www.falabella.com/falabella-cl/page/blog/medidas-de-alfombras)
- Dressing tables and benches: [IKEA BRIMNES dressing table](https://www.ikea.com/cl/es/p/brimnes-tocador-blanco-70290459), [Carrefour dressing table](https://www.carrefour.es/tocador-blanco-865-x-35-x-136-cm/8690004246744/p), [ManoMano end-of-bed bench](https://www.manomano.es/p/homcom-banco-pie-de-cama-taburete-pie-de-cama-tapizado-en-lino-sintetico-con-patas-de-acero-y-asiento-acolchado-estilo-moderno-gris-claro-210604766)
