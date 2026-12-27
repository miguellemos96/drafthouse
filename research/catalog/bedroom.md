# Bedroom

Researched 2026-12-19; second pass 2026-12-20 (floor mirrors, wall beds, beds with drawers); third pass 2026-12-21 (clothes rails, ceiling fans, rug sizes); fourth pass 2026-12-23 (Portuguese bed sizes, day beds, open wardrobes, wall-hung bedside tables, chests); fifth pass 2026-12-25 (corner wardrobes, headboards with bedside tables or shelves, folding guest beds, bedding, how today's bed and wardrobe resize); sixth pass 2026-12-27 (drawer, leg and shelf proportions for bedside tables and chests of drawers). Sizes are width × depth × height in cm, from product pages of IKEA, Leroy Merlin, El Corte Inglés, Carrefour, Sklum and MediaMarkt (see Sources). Typical market ranges, not a standard.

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

## Sources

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
