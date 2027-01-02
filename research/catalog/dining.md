# Dining

Researched 2026-12-19; second pass 2026-12-20 (folding and wall tables, high bar tables, bench sizes from Spain); third pass 2026-12-21 (pendants, rugs and carts around the table); fourth pass 2026-12-23 (round and oval tables, chairs with arms, high chairs, taller display cabinets, bar cabinets); fifth pass 2026-12-23 (square and narrow kitchen tables, extendable consoles, pedestal foot, arm height, folding chairs); sixth pass 2026-12-25 (corner benches, padded high chairs, metal-legged tables, tabletop thickness); seventh pass 2026-12-27 (benches with a back, corner bench proportions, cantilever chairs); eighth pass 2027-01-01 (high chair and wall-mounted folding table, tried in the app's code); ninth pass 2027-01-02 (high bar table and serving cart, tried in the app's code). Sizes are width × depth × height in cm, from product pages of IKEA, El Corte Inglés, Carrefour and Sklum (see Sources). Typical market ranges, not a standard.

## What the app has

From `src/model/templates.ts`: `table` (160 × 90 × 75, top and four tapered legs set in from the edge, since #273; since #146 and #240 the top can be square, rounded or oval) and `chair` (45 × 50 × 85, seat, back, four round legs, slightly splayed). Styles for chairs and dining tables come with #120, which waits for #119, which waits for the owner; a sideboard is filed as #149 (living room round).

## Kinds, sizes and parts

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Dining table, rectangular | four legs at the corners (scandi: tapered, rounded edges), trestle or two side panels, central legs | 120–180 × 80–95 × 74–76 | 160 × 90 × 75 | top, legs or panels, apron |
| Extendable table | same shapes; closed length is what sits in the plan, an extra leaf adds 50–70 | closed 120–152 × 80–95 × 75; open 170–223 | 140 × 85 × 75 | as above, a leaf seam across the top |
| Round dining table | pedestal (one column, wide foot), four legs | Ø 90–120 × 75 | Ø 110 × 75 | round top, column and foot, or legs |
| Dining chair | wooden scandi (spindle or curved back), upholstered (padded seat and back), metal or moulded plastic shell on wooden legs | 42–54 × 42–59 × 78–95; seat 43–48 | 45 × 52 × 85 | seat, back, four legs, optional arms (+10 width) |
| Bar stool | backless round seat on four splayed legs with a footrest ring, with a low back, swivel on a single column and disc base | seat Ø 35–45; seat height 63–68 (kitchen counter 90) or 75–80 (bar 100–110) | 40 × 40 × 75 | seat, legs or column and base, footrest ring or bar, optional back |
| Dining bench | plain wooden board on legs, upholstered top, with a low back, with storage under the seat | 107–210 × 35–46 × 43–50 | 120 × 38 × 46 | seat board, legs or panels, optional back, optional box or shelf under the seat |
| Sideboard | see living room and #149 | 90–200 × 40–45 × 65–100 | 160 × 45 × 78 | carcass, doors, drawers, legs or plinth |
| Display cabinet | tall with glass doors, low with glass top section | tall 70–134 × 31–48 × 140–200 (widest 180 × 37 × 197); low 100–120 × 34–40 × 83–86 | 80 × 40 × 180 | carcass, glass doors, shelves, legs or plinth |

### Second pass: kinds the first pass skipped

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Wall-mounted folding table | a flap hinged to a wall rail that drops flat when closed; some have a shallow shelf box above | 64–90 wide; depth 10–15 closed, 60 open; top at 74 (table) or 95–106 (bar) | 80 × 60 × 75 (open) | top, hinge rail, fold-out bracket or leg; optional shelf box |
| Drop-leaf (gateleg) table | narrow centre with two leaves that hang down; gate legs swing out to hold a leaf | closed 26–40 deep, open up to 152 long, × 80 × 74 | 90 × 80 × 74 (one leaf up) | centre top, two leaves, gate legs; sits on the plan closed or open |
| Book table (mesa libro) | small kitchen table whose top folds out to double its depth | 80 × 40 → 80 × 80 × 75 | 80 × 40 × 75 (closed) | top in two halves, legs or a central base |
| High bar table | four legs, a central column on a disc or cross base, or a wall-backed bar shelf | 60–140 × 40–110 × 100–110 | 120 × 60 × 105 | top, legs or column and base, optional footrest bar |
| Kitchen corner bench (rinconera) | L-shaped bench with a back, often with storage under the seats | no clear market data found; build from two benches | — | two seat boards at a right angle, backs, legs or plinth |

### Third pass: what goes around the table (2026-12-21)

The app already has `lamp` (a ceiling mount hangs as a pendant) and `rug`. These are sizes and placement rules for using them in a dining area, plus one kind that is missing.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Pendant over the table | one dome or globe shade; for long tables two or three in a row, or a linear bar | shade Ø 1/3 to 1/2 of the table width, never over 2/3; bottom of the shade 55–80 above the tabletop | Ø 40, shade bottom 70 above the table (about 145 off the floor) | canopy, cord, shade (as the current ceiling lamp) |
| Dining rug | flat-weave or short pile, rectangle under a rectangular table, round under a round one | table + 60 per side at least (+100 keeps pulled-out chairs on it); 160 × 230 for 4 diners, 200 × 290 and up for 6–8 | 200 × 290 | rug (as the current template) |
| Serving cart (camarera) | metal trolley with 2–3 trays on castors; wooden cart with a top and a shelf | 28–35 × 38–45 × 61–78 | 35 × 45 × 77 | 2–3 trays or shelves, four posts, four castors |

Rules of thumb that matter for the plan:

- Long tables: several pendants about 80 apart rather than one big one.
- A rug under the table needs to reach past the chairs: check it against the table footprint + 60 per side.

Folding pieces have two footprints: the plan needs the open one for clashes and the closed one for clear floor. The sofa bed in [living-room.md](living-room.md) has the same problem.

Rules of thumb that matter for the plan:

- Allow 55–60 cm of table length per diner.
- Leg room above a seat is 25–30 cm: a table at 75 needs a 45–48 seat; a counter at 90 a 63–65 stool; a bar at 105 a 75–80 stool.

### Fourth pass: round and oval tables, arms, high chairs (2026-12-23)

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Round dining table | wooden top on four legs, usually set in from the edge; central pedestal in one stone-look or wood finish | Ø 100–120 × 75 (100, 105, 110, 115 and 120 all on sale) | Ø 110 × 75 | round top; legs, or column and foot |
| Oval dining table | round ends with straight sides, or a softer organic outline; legs set in, or a central plinth | 180–200 × 90–105 × 75–76 | 180 × 100 × 75 | oval top; legs or plinth |
| Small table with flaps | two hinged leaves, each folds on its own | 80 × 100, open 163, × 76 | 100 × 80 × 76 (closed) | top, two leaves, legs |
| Large extendable table | extra leaves add 40 each | 200 × 100 × 75, open 240 or 280 | 200 × 100 × 75 (closed) | top, leaves, legs |
| Dining chair with arms | open wooden or metal arms; woven rattan; upholstered shell where back and arms are one curve | 55–59 × 49–58 × 78–84; seat 38–48 wide, 44–46 high | 57 × 54 × 82, seat 45 | seat, back, four legs, two arms or a wrap-round shell |
| High chair, plastic | small moulded seat on four thin splayed legs, optional tray | 56 × 60–62 × 90; seat at 54 | 56 × 60 × 90 | seat shell, four legs, tray |
| High chair, wooden | two slanted side rails with an adjustable seat and foot plate, pulled up to the table without a tray | 46 × 49 × 79 | 46 × 49 × 79 | two side rails, two floor runners, seat, foot plate, back |
| Bar cabinet | closed doors over bottle cubbies, or an open bottle grid | about 65–100 × 36–53 × 115–180 (weak data: few labelled sizes, some from outside Spain) | 80 × 40 × 120 | carcass, doors, shelves, bottle grid |

What this means for the app:

- **Round and oval tops already work.** `table` with the oval outline is a circle when width equals depth, and its legs move in under the top. The missing part is the **base**: a pedestal for round tables and a plinth for long ovals. That belongs in #120.
- **Useful table presets:** round Ø 110, oval 180 × 100.
- **Arms change the plan.** A chair with arms is 10–15 wider than the current 45, so four round a table need more room. Arm height wasn't on the product pages; it has to pass under a tabletop at 75 (underside about 71).
- **Room around a round table:** a Ø 120 table wants a clear circle of about 260–280, so 70–80 on every side.
- **High chairs are missing**, and resizing `chair` puts the seat at the wrong height. They fit the kids' room list too, but stand in the dining area.
- **Corner benches:** a second search again found no ready-made L-shaped size. Straight storage benches are about 130 × 46 × 51. Two benches cover it for now (sizes found in the sixth pass).

### Fifth pass: small tables, folding chairs and missing measurements (2026-12-23)

Sizes come from shop listings as search results show them. **(few)** marks a range resting on one or two products.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Square table | four legs, or a central pedestal | 80 × 80 or 90 × 90, H 75–78 (mostly shops outside Spain) | 80 × 80 × 75 | square top; legs, or column and foot |
| Narrow kitchen table, extendable | plain top on four legs, often white with a wood-look top | closed 100–110 × 60–70, open 145–170 | 110 × 70 × 75 (closed) | top, leaf seam, legs |
| Extendable console | looks like a slim console when closed, opens into a full dining table with several leaves | closed 51 × 90, open 237 × 90 (few) | 51 × 90 × 75 (closed) | top, leaves, two side frames |
| Round table that opens to an oval | a middle leaf splits the round top | closed Ø 120, open 180 × 120, H 75 (few) | Ø 120 × 75 (closed) | two half tops, leaf, legs or pedestal |
| Pedestal foot | wide disc under one column | foot about half the top: Ø 60 under a Ø 120 top (unconfirmed: one search summary, product page not identified) | foot = half the top | column, foot |
| Folding chair | crossed legs, thin seat and back; metal with a pad, or slatted wood | open 43–49 × 45–47 × 74–80, seat 43–45; folded 88–91 × 44–50 × 8–10 | 45 × 47 × 78 | seat, back, two crossed leg frames |
| Dining chair with arms, arm height | woven seat and arms on a thin steel frame | 57 × 57 × 73, seat 49.5, arms at 66 (few) | arms at 66 | as in the fourth pass |
| High table set | table with two to six stools, wood-look top on a thin metal frame | 120 × 60 × 105, stool seat at 74 (few) | 120 × 60 × 105 | as in the second pass |

What this means for the app:

- **Arm height is no longer a guess:** arms at about 66 pass under the app's 75-high table, whose top is 4 thick (underside at 71). Leave at least 3 between them.
- **Square and narrow tables already work** by resizing `table`. They would make good presets: 80 × 80 and 110 × 70.
- **Pedestal, a starting point for #120:** a foot half as wide as the top (unconfirmed, judge it by eye), so it scales with the table and never needs stretching.
- **Folding chairs** are a chair style (crossed legs). Folded, they lean on a wall and hardly matter to the plan.
- **An extendable console** is the piece here most worth planning around: it needs almost five times its closed length. It has the same two-footprint problem as the folding tables.
- **Benches with a back** turned up no labelled sizes from Spain or Portugal again. Keep the first-pass range (total height with a back about 77, from one listing outside Spain).
- **Cantilever chairs** (one bent tube, no back legs) turned up no sizes either. Treat one as a normal chair footprint until better data appears.

### Sixth pass: corner benches, standing high chairs and tabletops (2026-12-25)

Sizes come from shop listings as search results show them. **(few)** marks a range resting on one or two products.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Corner bench (rinconera) | L-shaped bench with a straight back along both walls; storage under the seats; pine (classic) or plain board in white or dark (modern); often sold with a table | 150–210 × 120–155, H 80–94; also 180 × 180 and 210 × 210; each side 42–50 deep | 180 × 130 × 85 | two seat boxes, corner seat, two backs, lid seams, optional cushions |
| High chair, standing and padded | padded seat with a high back on a folding metal frame, tray in front, sometimes castors | open 53–55 × 59–77 × 100–111 | 55 × 75 × 105 | padded seat and back, two crossed or slanted leg frames, tray, foot rest |
| Bench without a back (more sizes) | upholstered with storage; plain wood | upholstered 103 × 46 × 47 (few); wood 210 long, seat 38 deep and 46 high (few) | 120 × 38 × 46 | as in the first pass |
| Extendable table, crossed or bent metal legs | **crossed**, **W** or **U** shaped black metal legs under a wood-look top (industrial) | closed 119–140 × 80 × 75, open 158–180; one up to 220 | 140 × 80 × 75 (closed) | top, leaf seam, two metal end frames |

What this means for the app:

- **Corner benches do have sizes**, so the fourth-pass "stop looking" note is out of date. They are common enough in shop listings to be worth a template or a bench layout.
- **One bench template covers it:** a straight layout and a corner layout, each with or without a back and storage. The sofa already works this way (`src/model/sofas.ts`), so its corner layout is the model to follow, including the L-shaped footprint that lets the table stand inside the corner.
- **Table and corner bench:** the table slides over the seat a little, so the bench needs the L footprint, not its bounding box, or every pairing shows as a clash.
- **High chair:** the padded folding one is taller and deeper than the plastic one (56 × 60 × 90). Two styles, each with its own starting size.
- **Tabletop thickness is a style cue:** 2.5 on slim modern tables, 5–5.5 on industrial and chunky ones. The app always draws 4 (`tableParts` in `src/model/templates.ts`), so the styles in #120 should set it.
- **Still without data:** benches with a back from Spain or Portugal, cantilever chairs, and the foot of a Ø 120 pedestal table. One Ø 152 table has a base of about 58, so under half the top; about 40–50% of the top is a fair range.

### Seventh pass: the dining bench ready to file, and cantilever chairs (2026-12-27)

Sizes come from shop listings as search results show them. The bench sizes come from Spanish, German, Austrian and Swiss shops; the pieces are generic and sold across Europe.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Bench with a back | upholstered seat and back in one piece on two metal end frames or four legs; tufted leatherette on an industrial frame (lower back) | 153–180 × 58–68 × 80–99, most 88–93; seat 47–51 high, 40–50 deep; back 35–56 above the seat, most 43–45 | 160 × 59 × 90, seat 48 high and 45 deep | padded seat, padded back, metal frames or legs |
| Corner bench, proportions | closed storage box under the seat, or open legs | 170 × 147 × 93 with seat 46 high, 42 deep; 200 × 140 × 90 with seat 48 high, 47 deep, each side 61 deep | 180 × 140 × 90, seat 47 high and 45 deep | as in the sixth pass |
| Cantilever chair | one bent tube: two floor runners, two front uprights, no back legs; padded seat and back, sometimes arms | 41–60 × 52–61 × 85–104 (vintage ones 71–89 high); seat 45–51 high, 41–46 wide | 48 × 56 × 90, seat 46 | padded seat and back, two runners, a rear floor bar, two front uprights |

What this means for the app:

- **Benches with a back and cantilever chairs now have sizes**, so the "still without data" notes in the fifth and sixth passes are out of date for both. The pedestal foot has not improved: the search found the same single Ø 60 under Ø 120, again without saying what kind of base.
- **The total depth is not the seat depth.** A bench with a back takes 58–68 from the wall for a 40–50 seat. The rest is the back and its slant, so 14 for the back is a fair default.
- **`sofaMeasured` can't draw it as it is:** its arm width must be above 0 and a corner sofa always ends in arms, while a bench has none. The bench needs its own recipe with the same shape (`MeasuredTemplate` in `src/model/templates.ts`) and the same two-rectangle footprint for the corner.
- **Correction to the sixth pass:** an L footprint frees the inside corner, but a table pushed over the seat still shows as a clash. `itemsClash` in `src/model/clashes.ts` compares each item's full height, not the gap under a tabletop. Chairs tucked under a table have the same problem, so it's not a reason to hold the bench.
- **Cantilever chair** is a chair style for #120. A chair's height range (85–104) is mostly back; the seat stays at 45–51.

Bench issue, ready to file when a slot opens:

- **Title:** Draw a dining bench: straight and corner layouts
- **Layouts:** straight, corner left, corner right.
- **Styles:** plain wooden board on legs (no back), upholstered with a back on metal frames, storage box to the floor.
- **Measurements:** width, depth, height, seat height, seat depth, and corner length for the corner layouts.
- **Sizes:** without a back 107–210 × 35–46 × 43–50, default 120 × 38 × 46; with a back 150–180 × 58–68 × 80–99, default 160 × 59 × 90; corner 150–210 × 120–155 × 80–94, default 180 × 140 × 90.
- **Tests:** parts and footprint for each layout and style; the corner footprint leaves the inside of the L free.
- **Blocked by:** nothing now: #119 (styles) is merged.

### Eighth pass: high chair and wall-mounted folding table ready to file (2027-01-01)

Sizes come from shop listings as search results show them. "Tried" means run through the app's own code in a throwaway script. "Worked out" and "our choice" are not from a shop.

**High chair, sizes seen**

| Style | W × D × H | Notes |
|---|---|---|
| Plastic, four thin legs | 56 × 60–62 × 90 | seat at 54, 25 wide and 22 deep; the seat shell alone is 39 × 37 × 35 |
| Wooden, slanted rails | 49 × 53 × 87; 56 × 48 × 77; 46 × 49 × 79 | adjustable seat and foot plate; some have a tray |
| Moulded, splayed legs | 66 × 56 × 83 | wider feet |
| Padded, folding | 57 × 78 × 106; 55 × 74 × 106 | height adjusts 85–106; folded 57 × 27 × 98 |

- No listing gives the tray height. Worked out: about 18 above the seat, so 72 on the plastic one.

**High chair, how to draw it**

- **Don't use the `legs` helper for the plastic style.** It limits the lean to a tenth of the leg's height. Tried: 52 tall legs asked to lean 10 lean only 2.5. This style needs about 12, from under a 39 wide shell to feet 56 apart.
- Four cylinders with their own `Part.splay` do it. The wooden style's two slanted rails work the same way, as leaning blocks.
- **Parts, plastic:** shell (low seat, back and two sides), tray, four legs. **Wooden:** two leaning rails, two floor runners, seat, foot plate, back. **Padded:** padded seat and back, two crossed leg frames, tray, foot rest.

**Wall-mounted folding table, sizes seen**

| Measurement | Seen | Use |
|---|---|---|
| Top, open | 74 × 60 (IKEA); 64 × 60 with storage; 80 × 60; 100 × 60; 140 × 80 | 74 × 60 |
| Top height | 74 (IKEA's fitting advice), 75 | 74 |
| Depth, closed | 15 with storage (IKEA Chile); 18 (Colombia); 5–6 (two Brazilian listings) | 10 |
| Top thickness | 1.5 (one listing) | 2 |

- Closed depths come from shops outside Spain and Portugal; none was found here.

**Wall-mounted folding table, how to draw it**

- **Make the item 74 high, down to the floor, though only its top part is drawn.** New wall items start on the floor, so this one is at the right height at once, with no start height to add. Tried: a wall item 74 × 60 × 74 sits flush to the wall, and a small item dropped on it lands at 74.
- Tried closed, at 10 deep: it stays flush to the wall, and a chair that clashed with the open table no longer does.
- **Open and closed are layouts, not styles.** A style keeps the item's size, while a layout of a measured template can change its depth. The same two layouts would serve the other folding tables, the extendable console and the sofa bed.
- No measured template hangs on a wall yet. Changing the layout must place the item on its wall again, or a closed table floats 25 away from it.
- **Parts, open:** wall rail, top, two folding brackets (leaning bars). **Closed:** rail, and the top hanging down in front of the wall from 74 to 14 (worked out).
- A chair pushed under the open table shows as a clash, as with every table. The rule proposed in the sixth pass of [outdoor.md](outdoor.md) would fix it.

High chair issue, ready to file when a slot opens:

- **Title:** Draw a high chair: plastic, wooden and padded styles
- **Sizes:** plastic 56 × 60 × 90; wooden 46–56 × 48–53 × 77–87, default 49 × 53 × 82; padded 53–57 × 59–78 × 100–111, default 55 × 75 × 105. Each style has its own start size.
- **Tests:** parts stay inside the box; seat at 54 in the plastic style; the feet reach the corners of the footprint; legs and tray keep their thickness at every size.
- **Blocked by:** nothing.

Wall table issue, ready to file when a slot opens:

- **Title:** Draw a wall-mounted folding table: open and closed
- **Measurements:** width, open depth, height, closed depth.
- **Sizes:** 64–140 × 60–80 × 74–75, default 74 × 60 × 74; closed 5–18 deep, default 10.
- **Tests:** the footprint is the open or the closed depth; the back stays on the wall when the layout changes; the top keeps its thickness; small items stand at 74 when it is open.
- **Blocked by:** nothing.

### Ninth pass: high bar table and serving cart ready to file (2027-01-02)

Sizes come from shop listings as search results show them. "Tried" means run through the app's own code in a throwaway script. "Our choice" is not from a shop.

**High bar table, sizes seen**

| Style | W × D × H | Notes |
|---|---|---|
| Rectangular, metal legs | 120 × 60 × 105 (four listings at this exact size) | wood-look or white top |
| With shelves at one end or under the top | 100 × 60 × 95; 110 × 50 × 103; 110 × 60 × 97; 105 × 40 × 90; 120 × 37 × 89 | top 1.5 thick on one; shelves 30 deep and about 36 apart on the same one |
| Round on a column | Ø 60 × 104–106.5 (five listings) | top about 3 thick; steel column and foot |

- Lower ones (89–97) go with stools of 54–66; the 105 ones with stools of about 75.
- No listing gives the foot size of a round one. Our choice: Ø 40 under a Ø 60 top.

**High bar table, how to draw it**

- **Resizing `table` is not enough.** Tried at 120 × 60 × 105: the top is 4 thick and the legs 6, with no footrest. Tried round at Ø 60: the four legs bunch up within 31 of each other under the middle, where a column should be.
- **Parts, rectangular:** top 3 thick, four straight legs 4 thick (the `legs` helper draws these as they are), a footrest bar near the floor on the two long sides. Bar 25 up and 3 thick: our choice.
- **Parts, with shelves:** as above, plus two shelves between the legs at one end.
- **Parts, round:** top (`roundedSlab`), column 6 thick, foot 2 high. The column and foot are the same pieces as the swivel stool's (#153), and would also give #120 its pedestal table.
- A stool pushed under the table shows as a clash, as chairs do. Not a reason to hold this.

**Serving cart, sizes seen**

| Style | W × D × H | Notes |
|---|---|---|
| Bar cart, metal and glass | 76 × 45 × 83; 70 × 47 × 76; 76 × 46 × 76; 66 × 46 × 73 | 2 levels, gold, chrome or black frame |
| Small bar cart | 40 × 40 × 66; 48 × 48 × 80 | 2 levels |
| Kitchen cart, open | 60 × 35 × 80 (bamboo); 77 × 41 × 90; 60 × 20 × 87 | 3 levels |
| Kitchen cart, closed | 67 × 37 × 87 | drawer, cupboards and shelves |
| Slim or folding | 40 × 26 × 62; 38 × 12 × 66 | 3 levels, wire or steel |

- Some listings don't say which number is the depth. We took the smaller floor number as the depth.

**Serving cart, how to draw it**

- **Resizing `shelf` is not enough.** Tried at 60 × 40 × 80: two solid side boards, only two shelves, and the lower one lies on the floor.
- **Parts:** four posts 2.5 thick, 2 or 3 trays, four castors about 6 high (our choice), and a handle bar at each end on the bar cart.
- **Posts and tray rims need lifting.** `legs` and `frame` always stand on the floor and take no starting height. Either move their parts up by the castor height or add a `y0`, as `sidePanels` has.
- **Keep the top tray at the item's full height.** Small items stand at the full height of whatever holds them (`src/model/stacking.ts`). A rim or handle above the top tray would leave a bottle floating, so rims hang down from the tray and handles stay level with it.
- **Glass trays** wait for the `glass` surface proposed in [bathroom.md](bathroom.md). Plain trays are fine until then, so it doesn't block.
- The same template covers the kitchen trolley in [kitchen.md](kitchen.md) and the trolley in [living-room.md](living-room.md). File it once.

**Start sizes:** a style's `start` must name a layout today (`Style` in `src/model/templates.ts`), and a template that isn't measured has none. Both pieces here, and the high chair, need `layout` to become optional there. It is a small change that the first of them can make.

High bar table issue, ready to file when a slot opens:

- **Title:** Draw a high bar table: footrest, shelf and round column styles
- **Sizes:** rectangular 100–120 × 40–60 × 90–105, default 120 × 60 × 105; with shelves, default 110 × 60 × 97; round Ø 60 × 104–107, default 60 × 60 × 105.
- **Tests:** parts stay inside the box; top, legs, column and footrest keep their thickness at every size; the round style has one column and no legs; the shelves stay between the legs.
- **Blocked by:** nothing; easier after #153, which draws the same column and foot.

Serving cart issue, ready to file when a slot opens:

- **Title:** Draw a serving cart: bar cart and kitchen cart styles
- **Sizes:** bar cart 40–76 × 40–47 × 66–83, default 70 × 45 × 78 with 2 trays; kitchen cart 38–77 × 20–41 × 62–90, default 60 × 35 × 80 with 3 trays.
- **Tests:** tray count per style; the top tray is at the item's height, so a small item stands on it; castors, posts and trays keep their thickness at every size; nothing but castors touches the floor.
- **Blocked by:** nothing.

## Gaps and what was filed

| Gap | Why it matters | Filed |
|---|---|---|
| Bar stool | kitchen islands and breakfast bars are common; a chair resized to 75 high has its back at the wrong height | issue (the only free slot under the cap of 5) |
| Dining bench | simple, but a table resized low looks wrong | not filed: cap reached; next round |
| Display cabinet | a wardrobe style with glass doors would do; belongs with #121 | not filed |
| Round and extendable tables | styles of the table, in #120 | not filed |
| Wall-mounted folding table | very common in small Spanish and Portuguese kitchens; needs a wall mount and an open or closed state | not filed (cap reached, 5 open) |
| High bar table | pairs with the bar stool (#153); a table resized to 105 high has legs that are too thick and no footrest | not filed (cap reached); drafted in the ninth pass |
| Drop-leaf and book tables | styles of the table with a folded state; wait for #120 | not filed |
| Serving cart | small and cheap, common in small kitchens and dining corners; a shelf resized to 35 wide has no castors or tray rims | not filed (cap reached, 5 open); drafted in the ninth pass |
| Pedestal and plinth table bases | round and oval tops exist, but always on four legs | not filed: part of #120 |
| Dining chair with arms | common, and wider in the plan | not filed: a chair style in #120 |
| High chair | common in family homes; no template has its seat height or tray | not filed (cap reached, 5 open); after the dining bench |
| Bar cabinet | less common; a wardrobe or sideboard resized is close | not filed: low priority |
| Pendant and rug placement | the existing lamp and rug cover them; a default "dining pendant" size and hang height would help | not filed; could be a lamp style in #121 |
| Square, narrow and round-to-oval tables | resizing `table` covers the closed shapes | no issue needed; presets could come with #120 |
| Folding chair | common spare seating | not filed: a chair style in #120, low priority |
| Extendable console | common in small flats; needs an open and a closed state | not filed (cap reached); with the other folding tables |
| Corner bench | common in kitchens with a dining corner; two benches side by side leave the corner wrong | not filed (cap reached, 2026-12-25); file as a layout of the dining bench |
| Cantilever chair | common in shops, and its tube frame can't be made by resizing `chair` | not filed: a chair style in #120 |
| Metal-legged tables, tabletop thickness | crossed, W and U legs, and tops from 2.5 to 5.5 | not filed: table styles in #120 |

Order to file when slots open (cap still reached on 2026-12-27: #147, #148, #149, #150, #153): dining bench (straight and corner layouts in one issue, drafted in the seventh pass), high chair, wall-mounted folding table (one open and closed state for all the folding tables), then the serving cart. Checked again on 2027-01-01: still at the cap, same order, and the first three are all drafted. Checked on 2027-01-02: still at the cap with the same five issues. The high bar table goes fourth and the serving cart fifth, both drafted. The display cabinet is drafted in [living-room.md](living-room.md).

## Sources

- Ninth pass, high tables: [Leroy Merlin 120 × 60 × 105](https://www.leroymerlin.es/productos/mesa-alta-blanco-120x60x105-cm-93226084.html), [Leroy Merlin Mitchell set](https://www.leroymerlin.es/productos/conjunto-4-taburetes-de-bar-con-respaldo-mesa-alta-cocina-120x60cm-mitchell-89990228.html), [Carrefour 120 × 60 × 105](https://www.carrefour.es/mesa-alta-de-cocina-negro-120x60x105-cm/2885158735015/p), [Leroy Merlin with two shelves](https://www.leroymerlin.es/productos/mesa-alta-de-madera-y-metal-2-estantes-2-taburetes-natural-100x60x95-cm-87104935.html), [Leroy Merlin 110 × 60 × 97](https://www.leroymerlin.es/productos/set-de-mesa-alta-de-bar-y-2-taburetes-juego-de-barra-mesa-alta-para-cocina-comedor-y-sala-de-estar-gris-y-negro-ogt43-hg-sobuy-es-89861226.html), [Carrefour Kyra with shelves](https://www.carrefour.es/mesa-alta-con-2-taburetes-110x103x50cm-barra-de-cocina-con-estantes-modelo-kyra-blanco/7438211484495/p), [Conforama 105 × 40 × 90](https://www.conforama.es/conjunto-de-bar-mdf-acero-homcom-hogar-cocina), [Carrefour 120 × 37 × 89](https://www.carrefour.es/pack-de-mesa-barra-y-2-taburetes-de-bar-de-mdf-blanco-y-natural-casaseleccion/8424345617310/p), [Sklum high tables, round Ø 60](https://www.sklum.com/es/17182-comprar-mesas-altas-de-bar), [Leroy Merlin round 60](https://www.leroymerlin.es/productos/mesa-de-bar-alta-y-redonda-60-cm-moderna-con-estructura-metalica-negro-98335571.html)
- Ninth pass, carts: [Conforama Noti](https://www.conforama.es/beliani-carrito-de-cocina-noti), [Leroy Merlin 70 × 47 × 76](https://www.leroymerlin.es/productos/camarera-metal-cristal-dorada-70x47x76-cm-97434801.html), [Leroy Merlin chrome and glass](https://www.leroymerlin.es/productos/carrito-cocina-con-ruedas-camarera-2-baldas-metal-cromado-y-cristal-76-x-76-x-46-cm-transparente-plateado-relaxdays-85213656.html), [Leroy Merlin black](https://www.leroymerlin.es/productos/carro-para-cocina-el-salon-el-comedor-moderna-camarera-negro-73x46x66cm-86234903.html), [Leroy Merlin small gold](https://www.leroymerlin.es/productos/carro-de-bar-con-ruedas-dorado-de-hierro-interior-carro-de-metal-pequeno-carrito-para-servir-bebidas-2-estantes-86748804.html), [Carrefour Shafter](https://www.carrefour.es/carro-de-cocina-marco-de-hierro-dorado-tablero-efecto-de-marmol-glamour-carrito-de-barra-con-ruedas-shafter-dorado/4251682256483/p), [Leroy Merlin bamboo](https://www.leroymerlin.es/productos/relaxdays-carrito-de-cocina-james-camarera-con-ruedas-almacenaje-de-comida-bambu-80x60x35-cm-marron-natural-91345015.html), [Leroy Merlin 77 × 41 × 90](https://www.leroymerlin.es/productos/camarera-con-ruedas-carrito-multiusos-para-cocina-con-3-niveles-de-bandejas-77-x-41-x-90-cm-svw19-n-sobuy-es-90077060.html), [Leroy Merlin narrow](https://www.leroymerlin.es/productos/carro-de-cocina-versa-con-ruedas-3-baldas-gris-90210495.html), [Conforama closed 67 × 37 × 87](https://www.conforama.es/carro-de-cocina-mdf-madera-de-caucho-homcom-hogar-cocina), [Leroy Merlin folding](https://www.leroymerlin.es/productos/camarera-de-cocina-plegable-con-3-baldas-84582317.html), [Conforama slim steel](https://www.conforama.es/carrito-de-acero-con-ruedas-negro)
- Eighth pass, high chairs: [IKEA ANTILOP](https://www.ikea.com/es/ca/p/antilop-trona-amb-cinturo-seguretat-blanc-blanc-s49597512), [IKEA ANTILOP seat shell](https://www.islas.ikea.es/mallorca/es/pd/antilop-asiento-silla-alta-art-70279942), [El Corte Inglés wooden 49 × 53 × 87](https://www.elcorteingles.es/bebes/A53357891-beige-pr-trona-de-madera-jane-noah/), [El Corte Inglés wooden 56 × 48 × 77](https://www.elcorteingles.es/bebes/A200848757-marron-pr-trona-evolutiva-hauck-alpha/), [El Corte Inglés moulded 66 × 56 × 83](https://www.elcorteingles.es/bebes/A31690499-azul-pr-trona-evolutiva-stokke-clikk/), [El Corte Inglés padded 57 × 77.5 × 106](https://www.elcorteingles.es/bebes/A200505126-azul-pr-trona-plegable-inglesina-my-time/), [Carrefour padded 55 × 74 × 106](https://www.carrefour.es/trona-de-bebe-bueno-moni/VC4A-24415058/p)
- Eighth pass, wall tables: [IKEA NORBERG](https://www.islas.ikea.es/lanzarote/es/pd/norberg-mesa-plegable-de-pared-blanco-art-30180504), [IKEA Chile NORBERG with storage](https://www.ikea.com/cl/es/p/norberg-mesa-mural-abatible-con-almacenaje-blanco-20497928), [ManoMano 100 × 60](https://www.manomano.es/p/mesa-montada-en-la-pared-abatible-plegable-mesa-de-cocina-escritorio-100-x-60-x-58-cm-color-efecto-de-madera-de-haya-11608976), [ManoMano 140 × 80](https://www.manomano.es/p/mesa-abatible-escritorio-de-pared-plegable-140x80-cm-jeremy-xl-86265336), [Homecenter Colombia 80 × 60](https://www.homecenter.com.co/homecenter-co/product/3097432/barra-plegable-de-pared-para-cocina-vatta-rta-8060179-cm-cafe/3097432/), closed depths of 5–6 from [Extra](https://www.extra.com.br/mesa-dobravel-parede-retratil-mdf-120x75cm-branco/p/1582569016) and other Brazilian listings in the same search
- IKEA extendable tables: [NÄSINGE](https://www.islas.ikea.es/ibiza/es/pd/nasinge-mesa-extensible-blanco-art-00587492), [TONSTAD](https://www.islas.ikea.es/lanzarote/es/pd/tonstad-mesa-extensible-hueso-art-40600731), [ÅLHULT](https://www.islas.ikea.es/mallorca/es/pd/alhult-mesa-extensible-negro-marron-art-20600789), [NORDVIKEN](https://www.islas.ikea.es/elhierro/es/pd/nordviken-nordviken-mesa-extensible-con-4-sillas-maxima-extension-223cm-blanco-blanco-spr-49305165)
- Chairs: [El Corte Inglés oak chair](https://www.elcorteingles.es/hogar/A20596629-silla-de-comedor-de-madera-de-roble-aspa-el-corte-ingles), [Carrefour nordic chair](https://www.carrefour.es/silla-de-comedor-nordica-negro/8472302793157/p), [hola.com guide](https://www.hola.com/decoracion/20190729750218/elegir-silla-de-comedor-ideal/)
- Stools: [Sklum Nordic](https://www.sklum.com/es/comprar-taburetes-altos/4431-taburete-nordic.html), [Sklum with back](https://www.sklum.com/es/comprar-taburetes-altos/211744-taburete-alto-con-respaldo-en-acero-renee.html), [Carrefour adjustable](https://www.carrefour.es/taburete-elevable-spazio-con-asiento-tapizado-comodo/8445113803612/p), [stool height guide](https://www.mercadolibre.cl/blog/encontrar-el-taburete-ideal-para-tu-cocina)
- Benches: [Liverpool Tremont](https://www.liverpool.com.mx/tienda/pdp/banca-tremont-diper/1173619711), [Liverpool Góndola](https://www.liverpool.com.mx/tienda/pdp/banca-gondola-de-madera/99963034896), [IKEA BERGSHYTTAN](https://www.islas.ikea.es/tenerife/es/pd/bergshyttan-banco-art-30601651), [IKEA STOCKHOLM 2025](https://www.ikea.com/es/gl/p/stockholm-2025-banco-pineiro-natural-20594769), [IKEA SKOGSTA with storage](https://www.ikea.com/es/gl/p/skogsta-banco-con-almacenaxe-acacia-negro-10593807), [Sklum Aderyn](https://www.sklum.com/es/comprar-bancos/153530-banco-en-madera-de-eucalipto-aderyn.html)
- Folding tables: [IKEA NORBERG](https://www.islas.ikea.es/tenerife/es/pd/norberg-mesa-plegable-de-pared-blanco-art-30180504), [IKEA NORBERG with storage](https://www.ikea.com/es/ca/p/norberg-taula-abatible-paret-amb-emmagat-blanc-20497928), [IKEA NORDEN drop-leaf](https://www.islas.ikea.es/lapalma/es/pd/norden-mesa-alas-abatibles-longitud-maxima-152cm-blanco-art-10423886), [Leroy Merlin NOLA wall table](https://www.leroymerlin.es/productos/mesa-de-cocina-pared-nola-90x60-cm-color-roble-88918470.html), [Leroy Merlin book table](https://www.leroymerlin.es/productos/mesa-de-cocina-libro-ara-80-80-x40-cm-color-blanco-gris-88918482.html)
- High bar tables: [Carrefour 110 × 110 × 105](https://www.carrefour.es/mesa-de-barra-de-pie-madera-de-ingenieria/6441381228586/p), [Sklum high tables](https://www.sklum.com/es/540-comprar-mesas-altas)
- Pendants: [Louis Poulsen, lighting above the dining table](https://www.louispoulsen.com/es-es/reflections/lighting-above-your-dining-table), [Idealista, lamp heights](https://www.idealista.com/news/node/883415), [BORA dining lighting](https://www.bora.com/es-es/guia/iluminacion-del-comedor-ideas-para-un-ambiente-agradable), [Indomio](https://www.indomio.es/news/?p=41377)
- Rugs: [IKEA rug guide (PDF, not downloaded)](https://www.ikea.com/cl/es/files/pdf/76/cc/76cc26b2/rugs_home_furnishing_guide_a4_spanish.pdf), [Falabella rug sizes](https://www.falabella.com/falabella-cl/page/blog/medidas-de-alfombras), [Sodimac choosing rugs](https://www.sodimac.cl/sodimac-cl/content/como-elegir-alfombras)
- Carts: [IKEA RÅSKOG](https://www.islas.ikea.es/menorca/es/pd/raskog-carrito-blanco-art-00586789), [IKEA RÅSKOG small](https://www.islas.ikea.es/lapalma/es/pd/raskog-carrito-blanco-art-30586783)
- Round and oval tables: JYSK [JEGIND Ø105](https://jysk.es/comedor/mesas-de-comedor/mesa-de-comedor-jegind-o105-blanco-natural), [HANSTED Ø100](https://jysk.es/comedor/mesas-de-comedor/mesa-de-comedor-hansted-o100-gris-calido), [KRONDAL Ø110](https://jysk.es/comedor/mesas-de-comedor/mesa-de-comedor-krondal-o110-color-travertino), [GRIBSKOV Ø120](https://jysk.es/comedor/mesas-de-comedor/mesa-de-comedor-gribskov-o120-roble-natural), [VORDINGBORG oval](https://jysk.es/comedor/mesas-de-comedor/mesa-de-comedor-vordingborg-98x198-beis); [IKEA STOCKHOLM 2025 Ø115](https://www.ikea.com/mx/es/p/stockholm-2025-mesa-chapa-roble-chapa-roble-s49579985); [Sklum Milford oval](https://www.sklum.com/es/comprar-mesas-comedor/215719-mesa-de-comedor-ovalada-200x105-cm-en-mdf-milford.html); [Carrefour oval 180 × 90](https://www.carrefour.es/mesa-de-comedor-olova-negra-180x90x76cm/3560233538475/p); [Sklum, space around a Ø120 table](https://www.sklum.com/es/27075-comprar-mesas-redondas-120-cm)
- More extendable tables: JYSK [ALLING with flaps](https://jysk.es/comedor/mesas-de-comedor/mesa-de-comedor-alling-80x100-163-color-roble-calido), [MARSTRAND 200/280](https://jysk.es/comedor/mesas-de-comedor/mesa-de-comedor-marstrand-100x200-280-blanco-natural)
- Chairs with arms: IKEA [GRÖNSTA](https://www.ikea.com/es/es/p/gronsta-silla-con-reposabrazos-blanco-90557886/), [SALNÖ](https://www.ikea.com/es/es/p/salno-silla-con-reposabrazos-ratan-50551202/), [YPPERLIG](https://www.ikea.com/mx/es/p/ypperlig-silla-con-reposabrazos-int-ext-verde-40346580/)
- High chairs: [IKEA ANTILOP](https://www.ikea.com/es/ca/p/antilop-trona-amb-cinturo-seguretat-blanc-blanc-s49597512), [Stokke Tripp Trapp at El Corte Inglés](https://www.elcorteingles.es/bebes/A54721902-tripp-trapp-pack-de-trona--stokke-bandeja), [Stokke sizes](https://www.stokke.com/es-cr/customer-service/faq.html)
- Bar cabinets: [Sklum Tombol](https://www.sklum.com/es/comprar-vitrinas/67380-mueble-bar-en-madera-tombol.html?id_c=324536) (sizes unlabelled on the page), [Homecenter 65 × 36 × 118](https://www.homecenter.com.co/homecenter-co/product/3110839/mueble-bar-ibiza-2-puertas-y-6-botellas-648x118x36-blanco-miel/3110839/)
- Storage bench: [El Corte Inglés Byron](https://www.elcorteingles.es/hogar/A200387222-banco-tapizado-con-almacenaje-byron/)
- Display cabinets, fourth pass: [JYSK SANDBY](https://jysk.es/comedor/vitrinas/vitrina-sandby-2-puertas-roble-natural-negro), [El Corte Inglés Limoux](https://www.elcorteingles.es/hogar/A44432892-vitrina-con-2-cajones-limoux-el-corte-ingles), [Leroy Merlin 80 × 36 × 164](https://www.leroymerlin.es/productos/vitrina-de-exposicion-de-vidrio-mueble-de-almacenamiento-con-4-estantes-y-2-puertas-164-3-x-80-5-x-36-3-cm-salon-despacho-blanco-99320815.html)
- Display cabinets: [IKEA HEMNES](https://www.ikea.com/cl/es/p/hemnes-vitrina-menta-grisaceo-cafe-s19602341), [IKEA MALSJÖ](https://www.ikea.com/mx/es/p/malsjoe-vitrina-tinte-negro-60303481)
- Fifth pass, small and extendable tables: [Paris 80 × 80 × 75](https://www.paris.cl/mesa-eames-cuadrada-80x80x75cm-MKO9R9LZDI.html), [Sodimac 90 × 90 × 75](https://www.sodimac.com.pe/sodimac-pe/articulo/113090109/Mesa-Comedor-Madera90X90X75Cm/113090128), [Leroy Merlin Phyna 100–145 × 60](https://www.leroymerlin.es/productos/mesa-de-cocina-extensible-phyna-100-145-x60-cm-color-blanco-gris-88918479.html), [Leroy Merlin PT Hera 110–170 × 70](https://www.leroymerlin.pt/produtos/mesa-de-cozinha-portus-hera-110-170-x70-cm-82332290.html), [Leroy Merlin 51–237 × 90](https://www.leroymerlin.es/productos/mesa-de-comedor-extensible-madera-51-237x90-cm-marron-89199950.html), [Continente Ø 120 to 180](https://www.continente.pt/produto/mesa-de-jantar-extensivel-mocha-rodes-kasa-8818251.html)
- Fifth pass, chairs: [IKEA VIHALS folding](https://www.islas.ikea.es/lagomera/es/pd/vihals-silla-plegable-blanco-art-30569104), [Leroy Merlin metal folding](https://www.leroymerlin.es/productos/10-0006218-70424027.html), [Decathlon Homcom folding](https://www.decathlon.es/es/p/mp/sillas-plegables-homcom-48-5x47x75-cm-negro/bedd3825-1ffc-4646-bf99-c27e5e9d5e59/c1), [Action folding](https://www.action.com/es-es/p/3015769/silla-plegable/), [Chollometro, Sklum New Tulua with arms](https://www.chollometro.com/ofertas/silla-de-comedor-con-reposabrazos-en-ratan-sintetico-y-acero-new-tulua-1925816)
- Fifth pass, high table set: [Vetonek 120 × 60 × 105](https://vetonek.com/en/products/mesa-alta-y-taburetes-de-bar-3-piezas-negro-1)
- Sixth pass, corner benches: [Galaxus VCM 153 × 153 × 80](https://www.galaxus.ch/en/s14/product/vcm-corner-bench-group-153-x-153-x-80-cm-dining-table-21917672), [Galaxus VCM 153 × 123 × 80](https://www.galaxus.ch/en/s14/product/vcm-corner-bench-seating-group-esal-mini-153-x-123-x-80-cm-dining-table-21917669), [Carrefour sets, 180 × 120 to 210 × 210](https://carrefour.es/hogar/muebles/mesas-7-plazas/F-10yiZ1xox2/c), [Muebles Toro Monzón pine bench](https://mueblestoromonzon.es/articulos-catalogo/banco-rinconera-cocina/), [Mobi24 corner benches](https://www.mobi24.es/muebles/bancos/bancos-esquineros), [Lionshome corner benches](https://www.lionshome.es/accesorios-bancos-esquineros/)
- Sixth pass, high chairs: [Carrefour Asalvo Quick Baby](https://www.carrefour.es/trona-quick-baby-asalvo/VC4A-3003036/p), [Carrefour Moni Bueno](https://www.carrefour.es/trona-de-bebe-bueno-moni/VC4A-24415058/p), [Carrefour Olmitos 5 in 1](https://www.carrefour.es/trona-5-en-1-olmitos/VC4A-28163584/p)
- Sixth pass, benches and tables: [IKEA VALTORP](https://www.islas.ikea.es/lagomera/es/pd/valtorp-banco-beige-marron-art-00562340), [IKEA BERGSHYTTAN](https://www.islas.ikea.es/grancanaria/es/pd/bergshyttan-banco-art-30601651), [Leroy Merlin crossed legs](https://www.leroymerlin.es/productos/mesa-de-comedor-extensible-para-4-a-6-personas-119-158-5-x-80-x-75-cm-madera-mdf-para-cocina-y-salon-patas-cruzadas-natural-94683385.html), [Leroy Merlin W legs](https://www.leroymerlin.es/productos/mesa-de-comedor-extensible-con-almacenamiento-integrado-y-patas-en-w-estilo-moderno-en-mdf-natural-y-negro-70578348.html), [Leroy Merlin Jack, U legs](https://www.leroymerlin.es/productos/mesa-comedor-extensible-jack-estilo-industrial-de-140-hasta-220-cm-ancho-patas-metalicas-en-negro-roble-nordish-86331234.html), [Carrefour Kristin](https://www.carrefour.es/mesa-de-comedor-rectangular-extensible-kristin-madera-natural/8436631602177/p)
- Seventh pass, benches with a back: [Leroy Merlin HWC-H70, 180](https://www.leroymerlin.es/productos/banco-hwc-h70-banco-de-comedor-banco-tapizado-respaldo-tela-textil-boucle-acero-inoxidable-cepillado-180cm-verde-92774399.html), [Leroy Merlin HWC-H10, 153](https://www.leroymerlin.es/productos/banco-3-plazas-hwc-h10-banco-armario-banco-comedor-polipiel-chesterfield-gastronomia-industrial-negro-gris-84288019.html), [Conforama 160](https://www.conforama.es/banco-de-comedor-banco-tapizado-con-respaldo-en-tejido), [Pfister Racine](https://www.pfister.ch/de/produkt/m0102656/bank-racine), [Pfister Ithaca](https://www.pfister.ch/de/produkt/m0062946/bank-ithaca), [OBI MCW set](https://www.obi.de/p/2191119275637/mcw-esszimmer-set-g55-bank-kuechenstuhl-stuhl-grau-braun-bank-160cm)
- Seventh pass, corner benches: [Höffner Bendix](https://www.hoeffner.de/artikel/15302119), [Kaufland Melanie](https://www.kaufland.at/product/521720779/)
- Seventh pass, cantilever chairs: [Carrefour CFW791526](https://www.carrefour.es/pack-4-uds-sillas-voladizas-de-comedor-silla-de-cocina-mueble-de-comedor-cuero-sintetico-blanco-cfw791526/6254555511571/p), [Carrefour Rovard](https://www.carrefour.es/juego-de-sillas-tapizadas-en-voladizo-de-cuero-sintetico-blanco-comedor-retro-sala-de-conferencias-rovard-blanco/4251682255981/p), [Leroy Merlin set of 4](https://www.leroymerlin.es/productos/sillas-de-comedor-voladizas-4-unidades-de-tela-blanca-94821640.html), [Leroy Merlin with arms](https://www.leroymerlin.es/productos/10-0008592-74585833.html), [1stdibs, FF Cantilever](https://www.1stdibs.com/es/muebles/asientos/sillas/silla-contempor%C3%A1nea-ff-cantilever-piel-dakar-negra-patas-cromadas/id-f_25968752)
