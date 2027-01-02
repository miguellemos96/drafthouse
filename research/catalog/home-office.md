# Home office

Researched 2026-12-19; second pass 2026-12-20 (wall-mounted folding desks, desks with a shelf unit); third pass 2026-12-21 (wall shelves, desk lamps, ladder shelves, office cabinets with doors, secretary desks); fourth pass 2026-12-23 (monitors, double desks, printers and stands, PC towers, boards, chair mats); fifth pass 2026-12-25 (office chair proportions, chairs without arms, desks with drawers, laptop stands, folding screens, rail shelving, monitor arms); sixth pass 2026-12-28 (drawer unit and wall shelf ready to file, office chair arms); seventh pass 2027-01-02 (corner desk and desk styles ready to file). Sizes are width × depth × height in cm, from product pages of IKEA, Leroy Merlin, El Corte Inglés, Carrefour, MediaMarkt and PcComponentes (see Sources). Typical market ranges, not a standard.

## What the app has

From `src/model/templates.ts`:

- `desk` (120 × 60 × 75): top on two full-depth side panels.
- `chair` (45 × 50 × 85): a dining chair, four legs.
- `shelf` (80 × 30 × 140): open shelving.

Chair and table styles are in #120; shelf and storage styles in #121. Neither covers desks, although passes two to five say #120 does (see the seventh pass). Nothing yet for an office chair, a drawer unit, an L-shaped desk or a cube shelf.

## Kinds, sizes and parts

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Desk, straight | top on four legs or two A-frame trestles (scandi), on two side panels, top on a drawer unit and two legs, with a small shelf top | 100–160 × 50–80 × 72–76 | 120 × 60 × 75 | top, legs or panels, optional drawer or shelf |
| Sit-stand desk | top on two T-shaped columns with feet front to back; height changes, footprint doesn't | 120–180 × 60–80 × 62–126 | 140 × 70 × 75 | top, two columns, two feet, crossbar |
| L-shaped corner desk | two tops at right angles on panels or legs; sold to go left or right | 120–140 × 100–140 × 75; each wing 50–60 deep | 140 × 120 × 75 | two tops, legs or panels |
| Office chair | swivel seat on a gas column and five-star base with castors; mesh or padded back, armrests, optional headrest | 60–66 × 54–66 × 99–128; seat 46–55 high; base Ø 65–70 | 62 × 60 × 110 | five-star base, column, seat, back, two arms |
| Gaming chair | as the office chair with a tall racing-style back with side wings | 60–70 × 55–70 × 118–142 | 65 × 65 × 130 | as the office chair, taller back with wings |
| Drawer unit on castors | 3–5 drawers, slides under the desk | 36–42 × 48–58 × 58–76 | 40 × 50 × 60 | carcass, drawer fronts, four castors |
| Cube shelf | grid of open cubes (about 33 inside), 1×4, 2×2, 2×4, 4×4; also laid on its side | 42–147 × 39 × 42–147 | 77 × 39 × 147 | frame, grid of dividers |
| Bookcase | tall, narrow, adjustable shelves; optional doors on the lower half | 40–80 × 28–35 × 106–202 | 80 × 28 × 202 | sides, shelves, back, plinth |
| Filing cabinet | metal box with 2–4 drawers that hold hanging files | 40–50 × 45–62 × 67–136 | 46 × 60 × 70 | carcass, drawer fronts, handles |

Rules of thumb that matter for the plan:

- Leave 90–100 behind the desk for the chair to roll back.
- A drawer unit is 58–68 high so it fits under a 72–76 desk.
- A sit-stand desk at its lowest is about 62; the plan only needs its sitting height (72–76).

## Second pass (2026-12-20)

Templates are unchanged since the first pass; #120 and #121 are still open.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Wall-mounted folding desk | a shallow wall cabinet whose front drops down into a worktop, or a bare top on folding brackets; often with small shelves inside | 60–115 × 15–25 closed, 40–60 open × 50–90 (cabinet height); worktop at about 75 | 80 × 20 × 60 (closed), worktop 80 × 50 | wall cabinet, drop-down front, brackets, inner shelves |
| Desk with a shelf unit (hutch) | straight desk with an open shelf tower at one end or a shelf row above the top; corner versions too | 100–120 × 50–60 × 135–145 | 110 × 52 × 140 | top, legs or panels, shelf tower or upper shelf |

Notes for the plan:

- A wall-mounted desk hangs on the wall: its height above the floor matters, like the wall-hung TV unit in #150. Closed it is a 20-deep cabinet; open it needs the desk's 90–100 behind it for the chair.
- The wall desk is the same open/closed problem as the folding dining table in [dining.md](dining.md) and the wall bed in [bedroom.md](bedroom.md): one rule for all three.
- A desk with a hutch is taller than a window sill (about 90–100), so it clashes with windows a plain desk fits under.

## Gaps and what was filed

Nothing filed this round: catalog issues are at the cap of 5 (#147, #148, #149, #150, #153).

| Gap | Why it matters | Next |
|---|---|---|
| Office chair | in every home office; a dining chair at a desk reads wrong, and the five-star base is a new shape | file first when a slot opens; may also fit #120 |
| Drawer unit on castors | small, common, often bought with the desk | file second |
| Cube shelf | one of the most sold storage pieces; a grid of dividers is different from shelves | a shelf style in #121 |
| L-shaped desk | a non-rectangular footprint: needs a decision on how the plan treats an L | later, after checking how items' footprints work in `docs/spec.md` |
| Sit-stand desk, bookcase, filing cabinet | styles of desk and shelf, or uncommon at home | desk styles in #120, bookcase in #121; filing cabinet later |
| Desk with a shelf unit | common in kids' and study rooms | a desk style in #120 |
| Wall-mounted folding desk | small flats; open and closed footprints, mounted on a wall | later, with the folding table and wall bed |

Second pass (2026-12-20): still at the cap of 5 (#147, #148, #149, #150, #153), nothing filed.

## Third pass (2026-12-21)

Templates still have no office chair, drawer unit, wall shelf or desk lamp; `lamp` is the only light. #120 and #121 are still open.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Wall shelf (single board) | a thick board with hidden brackets (floating look), or a thin board on visible metal brackets | 30–190 × 20–30 × 2–5 | 110 × 26 × 5 | board, optional two brackets |
| Narrow wall shelf unit | tall open frame fixed to the wall, 4–5 shelves | 30 × 28 × 190 | 30 × 28 × 190 | two sides, shelves |
| Ladder shelf | leaning A-frame or wall ladder, shelves getting deeper towards the floor; also a ladder desk with a top at about 75 | 60–110 × 29–45 × 110–180 | 65 × 35 × 180 | two slanted sides, shelves, optional top |
| Office cabinet with doors | low (to desk height) or tall melamine cabinet, two hinged doors, adjustable shelves; metal versions too | 75–80 × 32–45 × 106–120 low, 175–180 tall | 80 × 40 × 120 | carcass, two doors, shelves, handles, plinth |
| Secretary desk | cabinet whose front drops down into a writing surface, upper part on a base or legs (mid-century) | 80–130 × 45–70 × 73–137 | 80 × 45 × 110 | carcass, drop-down front, legs or plinth, optional drawers |
| Desk lamp | round or square base, one or two arms (task lamp) or a short stem with a cone or cylinder shade | base Ø 14–21; height 37–67; shade Ø 7–19 | Ø 17 base, 45 high | base, stem or two arms, shade |

Notes for the plan:

- A wall shelf hangs on the wall: its height above the floor matters, like the wall-hung TV unit in #150 and the wall desk above. Over a desk it sits at about 110–130 from the floor.
- A desk lamp sits on a desk, not the floor: the same "on top of another item" question as a TV on a TV unit. The existing `lamp` template is a floor lamp.
- A ladder shelf is deeper at the bottom than the top: its footprint is the bottom depth.
- A low office cabinet (about 120) clears a window sill only if the sill is higher; a tall one (180) never does.

Still at the cap of 5 (#147, #148, #149, #150, #153), nothing filed. When slots open, the order for this room stays: office chair, drawer unit on castors, then wall shelf (it also serves living room, bedroom and kitchen).

## Fourth pass (2026-12-23)

Still no office chair, drawer unit, wall shelf or anything that sits on a desk. `desk` is still a square top on two panels; only `table` and `rug` have rounded and oval outlines. #120 and #121 are still open; #273 (inset, tapered and splayed legs) covers chairs and tables, so a four-leg desk style can use the same legs.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Monitor | thin panel on a stem and flat foot; 24" and 27" are flat 16:9, ultrawides are wider, some curved | 24": 54 × 19–20 × 37–45; 27": 61 × 17–24 × 45–57; 34" ultrawide: 83 × 28 (height not found) | 61 × 20 × 46 | panel, stem, foot |
| Double desk | one long top with two places side by side, often with a raised monitor shelf | about 200 × 53 × 76 top, 100 with the raised shelf | 200 × 55 × 76 | top, legs or panels, optional raised shelf |
| Printer stand | low open trolley, 2–3 shelves, or cubbies above open shelves; castors | 40–70 × 35–50 × 38–67 | 60 × 40 × 60 | top, sides, shelves, four castors |
| Printer (all-in-one) | low box with a flat scanner lid, closed for the plan | 37–43 × 32–50 × 18–26 | 40 × 38 × 18 | body, lid |
| PC tower | plain upright box, narrow side to the front; gaming ones have a glass side | 18–24 × 31–48 × 36–45 | 20 × 42 × 42 | body, front panel |
| Kneeling chair | sloped seat and lower knee pad on a wooden rocking or metal frame; with or without a back | about 55 × 85 × 55; seat 49–58 high | 55 × 85 × 55 | seat, knee pad, two side runners |
| Chair mat | thin flat mat under the desk chair | 90–120 × 90–120, under 1 thick | 120 × 90 | one flat slab |
| Pegboard | perforated board for hooks and trays above the desk | 36–76 × 2–4 × 56 | 56 × 2 × 56 | board, optional trays |
| Whiteboard or cork board | flat board with a thin wood or aluminium frame | 60–120 × 2 × 45–90 | 90 × 2 × 60 | board, frame |

Checked again: L-shaped desks go larger than noted in the first pass. IKEA Portugal lists 120 × 160, and corner desks with a shelf tower reach 140 × 125 × 149. Use 120–160 for either wing.

What needs a template and what doesn't:

- **Chair mat:** the `rug` template already draws it.
- **Pegboard, whiteboard, cork board:** the `wall-panel` template already draws the shape; a frame and a dotted board could be styles.
- **PC tower, printer:** `box` is close enough for the plan.
- **Double desk:** the straight desk stretched to 200, if a wide top gets middle legs. A desk style in #120.
- **Monitor:** needs its own template. It makes a desk read as a workplace, and shares its panel, stem and foot with the TV that [living-room.md](living-room.md) puts first. One template could cover both; it uses the `on-item` mount the hob already has.
- **Printer stand:** a drawer unit's castors on a small open shelf, so it comes after the drawer unit.
- **Kneeling chair:** uncommon; skip.

Notes for the plan:

- A 27" monitor is about 20 deep on its foot, so a 50-deep desk leaves about 30 in front of it: enough for a keyboard, not for papers.
- Two monitors of 27" side by side take about 122, wider than the default 120 desk.

Still at the cap of 5 (#147, #148, #149, #150, #153), nothing filed. Order when slots open: office chair, drawer unit on castors, monitor (with the TV), then wall shelf.

## Fifth pass (2026-12-25)

Still no office chair, drawer unit, monitor or wall shelf; #120 and #121 are still open.

### Office chair, ready to file

It is first in line for this room, so this pass collected the proportions its drawing needs.

| Style | W × D × H | Seat W × D | Seat height | What sets it apart |
|---|---|---|---|---|
| Low back | 68 × 68 × 92 | 53 × 41 | 43–53 | back ends below the shoulders; with or without arms |
| High back | 65–71 × 66–71 × 113–123 | 48–52 × about 49 | 44–56 | tall back, arms, sometimes a headrest |
| Small, no arms | 52–58 × 53–58 × 71–83 | about 39 × 34 | 36–53 | children's and small desks; low back |

- **Footprint:** width and depth are nearly equal, because the round five-star base sets both. The seat is about 15 narrower than the footprint.
- **Suggested default:** 66 × 66 × 115 with the seat at 48. This replaces the 62 × 60 × 110 of the first pass.
- **Resizing:** keep the seat at 45–50 and let the extra height go to the back, as `chair` does today. The column fills the gap between base and seat.
- **Not found:** armrest height and back height on their own. Shops rarely list them.

### Kinds

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Desk with drawers built in | a drawer pedestal on one side and a panel or legs on the other; or shallow drawers right under the top | 73–142 × 48–50 × 75–76; about 62 clear under the top | 105 × 50 × 75 | top, drawer fronts, side panel or legs |
| Laptop stand on castors | small top on one side column, foot slides under a sofa or bed | 60–68 × 36–40 × 60–103 (adjustable) | 60 × 40 × 75 | top, column, foot, castors |
| Folding screen (biombo) | 3 or 4 hinged panels standing in a zigzag; fabric, slatted wood or woven | 3 panels 120, 4 panels 160 when flat × 170–180 high; 17 deep in one listing | 160 × 17 × 170 | panels |
| Rail shelving | uprights fixed to the wall with shelves, drawers and rails hung from them | one full wall set 250 × 62 × 201; narrower sets not found | 120 × 40 × 200 (our estimate) | uprights, shelves, optional drawers |
| Monitor arm | clamp at the back edge of the desk, jointed arm, no foot | reaches 40–60, post 31–44 high | none | clamp, post, arm |

What needs a template and what doesn't:

- **Desk with drawers:** a desk style in #120. It can share drawer fronts with the drawer unit.
- **Laptop stand:** the C-shaped side table in another size, so it can be a side table style (#147) later.
- **Folding screen:** its own small template: repeated panels at alternating angles. It also suits bedrooms and living rooms. Low priority.
- **Rail shelving:** a wall-mounted style of `shelf` with thin uprights instead of sides (#121).
- **Monitor arm:** an option of the monitor (stand or arm), not a template.

Notes for the plan:

- A desk 48–50 deep with a drawer pedestal leaves only one place for the chair: the pedestal is about 36 wide, so a 105 desk has about 65 for the knees.
- An office chair 66–71 wide with arms needs a clear width of about 70 under the desk to push in; it doesn't fit beside a pedestal in a 105 desk.

Still at the cap of 5 (#147, #148, #149, #150, #153), nothing filed. Order when slots open: office chair, drawer unit on castors, monitor (with the TV), then wall shelf.

## Sixth pass (2026-12-28)

Still no office chair, drawer unit, monitor or wall shelf; #120 and #121 are still open. This pass got the next two pieces after the office chair ready to file.

### Drawer unit on castors, ready to file

| Style | W × D × H | Drawers | What sets it apart |
|---|---|---|---|
| Wood or melamine | 33–45 × 45–60 × 50–61 | 2–3 | flat fronts, small castors mostly hidden |
| Metal | 39–40 × 40–52 × 55–62 | 3, the lowest often deep for hanging files | thin steel box with a lock |
| Tall | 36 × 58 × 76 | count not checked | as high as the desk, so it stands beside it, not under it |

- **Suggested default:** 40 × 50 × 60, unchanged from the first pass. The clear height under the app's 75 desk is 72, so it fits.
- **Parts:** carcass, drawer fronts, handles, four castors. `modules()` can split the height into fronts as it splits a wardrobe's width into doors: aim for about 18 per front, 2 to 6 fronts. The deep file drawer is a style with uneven fronts.
- **Castors:** short upright cylinders about 5 high are enough (our estimate; shops rarely list the size). They keep that height when the unit is resized.
- **Shared work:** the same fronts serve the sideboard (#149), the bedside table and chest of drawers in [bedroom.md](bedroom.md), and the desk with drawers from the fifth pass.

### Wall shelf, ready to file

| Style | W × D × thickness | What sets it apart |
|---|---|---|
| Floating board | 60–80 × 23–24 × 3.8; up to 110 × 26 × 5 | thick board, no visible fixing |
| Board on brackets | 60–120 × 20–30 × 2–2.5 | thin board, two brackets, three on a 120 one |

- **Suggested default:** 80 × 24 × 4, floating, mounted on the wall.
- **Resizing:** `shelf` can't draw this: it always adds two side boards. A board alone needs its own small recipe.
- **Bracket count:** one for every 60 or so of width plus one, at least two (our estimate from the 120 board with three).
- **Things on it:** stacking already lets items stand on a wall-mounted item, as long as they fit within its 24 depth.
- **Height:** `newItem` gives every new item elevation 0. A wall shelf should start at about 120, the height `WALL_MOUNT_ELEVATION` already uses when an item is moved onto a wall. Its issue should list this as an outcome.

### Office chair, one gap closed

- **Armrests:** about 19–25 above the seat, so 67–73 from the floor with the seat at 48. The highest don't clear the 72 under the app's desk.
- **Back:** 67–71 tall on high-back chairs.
- **Base diameter:** still not listed by shops; keep it equal to the footprint.

Notes for the plan:

- **Under a desk still counts as a clash.** `itemsClash` compares full heights, so a drawer unit or chair pushed under a desk turns both red. [dining.md](dining.md) found the same for chairs under a table. For the drawer unit it matters more, because under the desk is its normal place. It's a rule change in the model, not catalog work, so it's noted here for the owner and not filed.

Still at the cap of 5 (#147, #148, #149, #150, #153), nothing filed. Order when slots open: office chair, drawer unit on castors, monitor (with the TV), then wall shelf.

## Seventh pass (2027-01-02)

Still no office chair, drawer unit, monitor or wall shelf; #120 and #121 are still open.

**Correction: no issue covers desks.** #120 lists armchairs, chairs, dining tables and coffee tables; #121 lists beds, wardrobes, shelves and storage, rugs and lamps. Earlier passes left the desk styles to #120. They need their own issue.

**What changed in the app.** The corner sofa settled how the plan treats an L: a measured template gives two footprint rectangles, and clashes, snapping, distances and stacking follow them (`src/model/sofas.ts`, "Measured furniture" in `docs/spec.md`). The corner desk no longer waits for a decision.

### Desk styles, ready to file

| Style | Typical W × D × H | What sets it apart | Parts |
|---|---|---|---|
| Panels (today's look) | 100–160 × 50–80 × 72–76 | top on two full-depth side panels | top, two panels |
| Legs | 120–140 × 60 × 73 | thin top on four slim straight or slightly splayed legs | top, `legs()` |
| Sit-stand | 140 × 70 × 70–76 sitting, up to 116–126 standing | two columns set well in from the ends, each on a flat foot running front to back | top, two columns, two feet, crossbar |
| With drawers | 105–142 × 50 × 75 | drawer pedestal about 36 wide on one side | top, pedestal, fronts, one panel |

- **Default:** keep 120 × 60 × 75 on panels, so saved desks look the same. The sit-stand style would suit 140 × 70 × 75, but `Style.start` needs a layout, so a style can only set its own size once the desk is measured (the corner desk below).
- **Sit-stand proportions:** one 140 desk has 102.5 between its columns, so each sits about 15–19 in from the end. One frame is 46 deep, for tops of 60–70: draw the foot at about 70% of the depth (our estimate).
- **Resizing:** columns, feet and legs keep their thickness; the distance from the ends stays fixed and shrinks only on a narrow desk.
- **Blocked by:** nothing. `legs`, `panel` and `modules` cover every part.

### Corner desk, ready to file

| Measurement | Range seen | Suggested default |
|---|---|---|
| Width (main side) | 110–160 | 140 |
| Second side length | 80–150 | 120 |
| Main side depth | 48–60 | 60 |
| Second side depth | 48–55 | 50 |
| Height | 73–76 | 75 |

- **Layouts:** make `desk` a measured template with `straight`, `corner-left` and `corner-right`. The sofa already has these names in all three languages, and `cornerLength` has a label. The second side's depth needs a new one, because the sofa reuses its main depth there.
- **Old desks:** an item without a layout is drawn from its size, so saved desks don't change.
- **Footprint:** two rectangles, as the corner sofa. An office chair in the open corner then doesn't clash, which a box-shaped desk would report.
- **Parts on legs:** two tops and six legs: four under the main side, two under the far end of the second. The sofa's `feet` does the same.
- **Parts on panels:** two tops, an end panel on each side, and a back panel near the corner.
- **Tops:** the second top starts where the main one ends, so the two never share a face.
- **Things on it:** stacking keeps an item within one of the two rectangles, so a monitor can stand on either side but not across the joint.
- **Left or right:** many are sold to go either way, so both layouts should be one click apart, as on the sofa.
- **Blocked by:** nothing, but it's easier after the desk styles.

Sizes that don't suit this shape: corner desks with a wide diagonal middle (up to about 100 deep at the corner) would need a cut-off corner piece. Skip them.

Nothing filed: still at the cap of 5 (#147, #148, #149, #150, #153). Order when slots open: office chair, desk styles, drawer unit on castors, corner desk, monitor (with the TV), then wall shelf. Desk styles move up because every home office has a desk and no issue covers it.

## Sources

- Seventh pass: only the IKEA KJELLARNE page was opened; the rest are sizes from search summaries of the listings.
- Seventh pass, corner desks: [IKEA KJELLARNE 138 × 130 × 76](https://www.ikea.com/es/gl/p/kjellarne-escritorio-esquina-branco-40613677), [vidaXL 120 × 140 × 75](https://www.pccomponentes.com/vidaxl-escritorio-forma-de-l-madera-contrachapada-blanco-120x140x75-cm), [Leroy Merlin Tribesigns 150 × 110 × 75](https://www.leroymerlin.es/productos/tribesigns-escritorio-esquinero-reversible-en-l-con-4-cajones-y-2-estantes-para-oficina-salon-150x-110-x-75-cm-nogal-y-blanco-94125457.html), [HOMCOM 112.5 × 152 × 74, main side 48.5 deep](https://www.pccomponentes.pt/homcom-mesa-de-escritorio-em-forma-l-1125x152x74-cm-preta), [HOMCOM 150 × 150 × 76, a top 55 deep](https://www.pccomponentes.com/homcom-escritorio-en-forma-de-l-con-marco-de-acero-150x150x76-cm-roble), [HOMCOM 128 × 128, 48 deep](https://www.pccomponentes.com/homcom-escritorio-esquinero-con-enchufes-y-soporte-para-monitor-128x128-cm-negro), [VASAGLE 110 × 80 × 76](https://lacasasibarita.es/?p=64171), [Welltin 118 × 118 × 74.5](https://www.pccomponentes.pt/secretaria-welltin-w5289p461029-em-l-118x118-cm-moderna-e-robusta), [Leroy Merlin Portugal 140 × 140](https://www.leroymerlin.pt/produtos/mesa-de-canto-multifuncional-tbfit-luz-led-60-000-cores-alimentacao-integrada-design-evolutivo-para-gaming-trabalho-96193317.html), [UnicView, diagonal middle](https://www.pccomponentes.com/unicview-mesa-gaming-esquinera-con-led-rgb-140cm)
- Seventh pass, desks: [Vinsetto sit-stand 140 × 70 × 72–116](https://www.mediamarkt.es/es/product/_mesa-escritorio-regulable-vinsetto-920-071v90bk-metal-melamina-de-madera-7000-cm-x-14000-cm-negro-173658811.html), [Carrefour sit-stand 140 × 70 × 76–126](https://www.carrefour.es/mesa-estudio-elevable-motorizada-para-despacho-y-oficina/8445113817015/p), [SENSE7 frame, 46 deep](https://www.pccomponentes.com/estructura-de-escritorio-elevable-electrica-sense7-nojo-light-negro), [IKEA LAGKAPTEN / SPÄND 120 × 60 × 73](https://www.ikea.com/co/es/p/lagkapten-spaend-escritorio-s09563608), [IKEA LAGKAPTEN / KRILLE 140 × 60 × 73](https://www.ikea.com/co/es/p/lagkapten-krille-escritorio-s29417263)

- Sixth pass sizes come from search summaries of these listings; the pages were not opened.
- Sixth pass, drawer units: [IKEA GALANT 45 × 60 × 55](https://www.ikea.com/es/es/p/galant-cajonera-con-ruedas-chapa-fresno-c-tinte-negro-60365153/), [IKEA IDÅSEN 42 × 47 × 61](https://www.ikea.com/es/es/p/idasen-cajonera-con-ruedas-gris-oscuro-30360982/), [IKEA ALEX 36 × 58 × 76](https://www.ikea.com/es/es/p/alex-cajonera-con-ruedas-blanco-negro-s59422220/), [IKEA ALEX 36 × 45 × 50](https://www.ikea.com/es/es/p/alex-cajonera-con-ruedas-blanco-negro-s59582666/), [IKEA TROTTEN 40 × 47 × 56](https://www.islas.ikea.es/menorca/es/pd/trotten-cajonera-c-3-cajones-y-ruedas-blanco-art-80485098), [Leroy Merlin Kubo 33 × 45 × 55](https://www.leroymerlin.es/productos/cajonera-montada-marron-claro-de-3-cajones-33x55x45-cm-ancho-x-alto-x-fondo-serie-kubo-85314554.html), [Leroy Merlin Rolly 39 × 52 × 60](https://www.leroymerlin.es/productos/cajonera-oficina-mueble-archivador-para-escritorio-blanco-con-ruedas-y-cerradura-rolly-92093465.html), [Leroy Merlin steel 39 × 45 × 55](https://www.leroymerlin.es/productos/archivador-de-acero-con-ruedas-y-cierre-3-cajones-para-documentos-de-oficina-39x45x55-cm-premontado-blanco-88012395.html), [Worten Portugal 40 × 40 × 61.5](https://www.worten.pt/produtos/bloco-de-gavetas-com-3-gavetas-bloco-de-gavetas-de-escritorio-com-rodas-fechadura-2-chaves-arquivado-40x40x61-5-cm-cinzento-mrkean-6974352373058)
- Sixth pass, wall shelves: [Leroy Merlin Spaceo 60 × 23.5 × 3.8](https://www.leroymerlin.es/productos/estante-spaceo-white-color-blanco-de-60x23x3-8cm-82877531.html), [ManoMano vidaXL 80 × 23.5 × 3.8](https://www.manomano.es/p/estante-flotante-de-pared-color-roble-mdf-80x235x38-cm-27751670?model_id=27714276), [IKEA BERGSHULT / RAMSHULT 120 × 20](https://www.islas.ikea.es/menorca/es/pd/ramshult-bergshult-estante-blanco-spr-99325477), [IKEA KUNGSFORS 60 × 30 × 2](https://www.islas.ikea.es/lagomera/es/pd/kungsfors-balda-art-90371223)
- Sixth pass, office chair arms and backs: [MediaMarkt HOMCOM 921-971](https://www.mediamarkt.es/es/product/_silla-de-oficina-homcom-921-971v00bk-negro-180143169.html), [MediaMarkt HOMCOM 921-856](https://www.mediamarkt.es/es/product/_silla-de-oficina-homcom-921-856v00lg-gris-claro-179547072.html), [PcComponentes Vinsetto](https://www.pccomponentes.com/vinsetto-silla-de-oficina-con-reposacabezas-blanca)
- Fifth pass, office chairs: [IKEA LÅNGFJÄLL](https://www.islas.ikea.es/elhierro/es/pd/langfjall-silla-de-trabajo-blanco-gris-oscuro-spr-49252384), [IKEA GRÖNFJÄLL](https://www.islas.ikea.es/lagomera/es/pd/gronfjall-silla-de-trabajo-con-reposabrazos-gris-negro-art-00503440), [IKEA SMÖRKULL](https://www.islas.ikea.es/lagomera/es/pd/smorkull-silla-de-trabajo-con-reposabrazos-gris-oscuro-art-80503436), [IKEA ÖRFJÄLL](https://www.islas.ikea.es/elhierro/es/pd/orfjall-silla-escritorio-nino-gris-claro-blanco-art-10501884), [Carrefour swivel chair](https://www.carrefour.es/silla-despacho-giratoria-elevable-comoda-y-funcional/8445113799366/p), [Leroy Merlin Nala](https://www.leroymerlin.es/productos/silla-escritorio-juvenil-nala-giratoria-y-altura-regulable-patas-metalicas-en-gris-89450422.html)
- Desks with drawers: [IKEA MICKE](https://www.ikea.com/co/es/p/micke-escritorio-blanco-s09903014), [IKEA ALEX desk](https://www.islas.ikea.es/elhierro/es/pd/alex-escritorio-negro-marron-art-50473563)
- Laptop stands: [IKEA BOLLSIDAN](https://www.ikea.com/es/gl/p/bollsidan-soporte-portatil-branco-30574370), [Chollometro C-shaped table](https://www.chollometro.com/ofertas/mesa-auxiliar-forma-de-c-altura-regulable-48-84cm-con-ruedas-1997600), [Ofertitas side table](https://www.ofertitas.es/mesa-auxiliar-con-ruedas-acomoda/1032371/)
- Folding screens: [Carrefour screens](https://www.carrefour.es/hogar-biombos-dormitorio/F-1027Z1wpsZ1083/c), [ManoMano 160 × 17 × 170](https://www.manomano.es/p/homcom-biombo-de-4-paneles-separador-de-ambientes-plegable-160x17x170-cm-divisor-de-habitacion-con-patrones-geometricos-para-oficina-dormitorio-81197119)
- Rail shelving: [IKEA BOAXEL 250 × 62 × 201](https://www.ikea.com/cl/es/p/boaxel-lagkapten-estanteria-blanco-s69440643)
- Monitor arms: [StarTech ARMDUAL2](https://media.startech.com/cms/pdfs/armdual2_datasheet-co.pdf), [StarTech ARMDUALPIVOT](https://media.startech.com/cms/pdfs/armdualpivot_datasheet-es.pdf), [Digitus single arm](https://www.pccomponentes.com/digitus-soporte-de-monitor-universal-sencillo-con-fijacion-a-presion)
- Fourth pass, desks: [ManoMano double desk 200 × 53 × 100](https://www.manomano.es/p/escritorio-doble-de-estilo-industrial-con-estantes-y-soporte-para-monitor-escritorio-estanteria-de-oficina-que-ahorra-espacio-estacion-de-trabajo-fabricado-en-metal-y-mdf-200-x-53-x-100-cm-negro-224172676), [IKEA Portugal desks](https://www.ikea.com/pt/pt/cat/secretarias-e-mesas-para-portatil-20649/), [PcComponentes Portugal corner desk 140 × 125 × 149](https://www.pccomponentes.pt/homcom-secretaria-com-estantes-para-escritorio-140x125x149-cm-madeira-branca)
- Monitors: [LG 24MS500](https://www.lg.com/es/monitores/full-hd-qhd/24ms500-b), [LG 24MP450](https://www.lg.com/co/monitores/fhd-qhd/24mp450-b/), [Lenovo L27e-30](https://www.pccomponentes.com/lenovo-l27e-30-27-led-fullhd-freesync), [AOC 27B2H](https://www.pccomponentes.com/aoc-27b2h-27-led-ips-fullhd-75hz), [LG 34UM69G](https://www.pccomponentes.com/lg-34um69g-b-34-led-ips-wfullhd-freesync)
- Printers and stands: [PcComponentes stand 70 × 36 × 60](https://www.pccomponentes.com/homcom-mueble-para-impresora-con-ruedas-compartimentos-70x36x60-cm-blanco), [ManoMano stand 40 × 35 × 55.5](https://www.manomano.es/p/soporte-para-impresora-con-ruedas-y-2-estantes-abiertos-de-madera-40-x-35-x-55-5-cm-blanco-224175028), [ManoMano stand 49 × 40 × 38](https://www.manomano.es/p/costway-soporte-para-impresora-con-ruedas-2-nivles-mueble-impresora-de-metal-con-almacenamiento-carrito-de-almacenamiento-cocina-oficina-49-x-40-x-38-cm-negro-79039387), [Vetonek stand 60 × 50 × 67](https://vetonek.com/en/products/soporte-para-impresora-con-ruedas-roble-sonoma-60x50x67-cm), [OCU Epson ET-2865](https://www.ocu.org/tecnologia/impresora/comparador/epson-ecotank-et-2865/16/105072), [OCU HP DeskJet 2823e](https://www.ocu.org/tecnologia/impresora/comparador/hp-deskjet-2823e/28432_106428), [Buscapé small printers](https://www.buscape.com.br/impressora-e-multifuncional/conteudo/impressora-pequena)
- PC towers: [Inter-Tech TM-515](https://www.pccomponentes.com/torre-pc-caja-pc-inter-tech-tm-515-micro-torre-negro-micro-atx-metal), [Mars Gaming MC-3000](https://www.pccomponentes.com/torre-pc-mars-gaming-mc-3000-semi-tower-atx-cristal-templado-usb-3-0-negra), [Coolbox MPC-45](https://www.pccomponentes.com/torre-pc-coolbox-mpc-45-1-mid-tower-matx-usb-3-0-negra-plus-fuente-500w), [Montech Heritage Pro](https://www.pccomponentes.com/torre-pc-torre-montech-heritage-pro-black-micro-atx-ventana-usb-c-4x120mm-cpu-170mm-gpu-400mm)
- Kneeling chairs, mats and boards: [PcComponentes kneeling chair 55 × 85 × 55](https://www.pccomponentes.com/homcom-silla-ergonomica-de-rodillas-de-madera-55x85x55-cm-crema), [Vinsetto kneeling chair](https://lacasasibarita.es/?p=64509), [IKEA KOLON](https://www.ikea.com/be/en/p/kolon-floor-protector-44881100/), [IKEA LÅNESPELARE](https://www.islas.ikea.es/tenerife/es/pd/lanespelare-protector-de-suelo-art-80507793), [PcComponentes mat 90 × 120](https://www.pccomponentes.com/homcom-alfombrilla-protectora-para-suelos-90x120-cm-para-oficinas-negro), [IKEA SKÅDIS](https://www.islas.ikea.es/tenerife/es/pd/skadis-tablero-perforado-blanco-art-00320803), [MediaMarkt whiteboard 90 × 60](https://www.mediamarkt.es/es/product/_pizarra-magnetica-blanca-homcom-911-016v01wt-157090653.html), [CS Papelería boards](https://www.cspapeleria.com/sites/default/files/12_presentacion25.pdf)
- Desks: [IKEA MITTZON sit-stand](https://www.islas.ikea.es/mallorca/es/pd/mittzon-escritorio-elevable-blanco-spr-89528239), [IKEA UPPSPEL](https://www.ikea.com/co/es/p/uppspel-base-escritorio-ajustable-negro-70511352), [Leroy Merlin Rivoli](https://www.leroymerlin.es/productos/mesa-escritorio-rivoli-roble-155x68x76-cm-88264353.html), [Leroy Merlin Iain (straight or L)](https://www.leroymerlin.es/productos/mesa-de-escritorio-iain-blanco-139x92x75-cm-82711006.html), [Leroy Merlin Adapta](https://www.leroymerlin.es/productos/mesa-escritorio-adapta-plus-blanco-artik-y-cemento-136x66x74-cm-90128856.html), [PcComponentes L desk](https://www.pccomponentes.com/vidaxl-escritorio-forma-de-l-madera-contrachapada-blanco-120x140x75-cm)
- Chairs: [PcComponentes Euromof Sidney](https://www.pccomponentes.com/euromof-sidney-silla-de-oficina-blanca-negra), [PcComponentes Euromof Viena](https://www.pccomponentes.com/euromof-viena-silla-de-oficina-ergonomica-negra), [El Corte Inglés Sayl](https://www.elcorteingles.es/hogar/A40025733-silla-de-escritorio-ergonomica-sayl-herman-miller), [Carrefour Magno](https://www.carrefour.es/silla-de-escritorio-ergonomica-magno-negra/VC4A-34187912/p), [PcComponentes Vinsetto gaming](https://www.pccomponentes.com/vinsetto-silla-gaming-racing-giratoria-cuero-pu-con-altura-ajustable-blanca-negra), [PcComponentes ThunderX3 BC5](https://www.pccomponentes.com/thunderx3-bc5-silla-gaming-negra)
- Wall-mounted desks: [IKEA NORBERG](https://www.ikea.com/cl/es/p/norberg-mesa-mural-abatible-con-almacenaje-blanco-20497928), [ManoMano wall table 100 × 60](https://www.manomano.es/p/mesa-montada-en-la-pared-abatible-plegable-mesa-de-cocina-escritorio-100-x-60-x-58-cm-color-efecto-de-madera-de-haya-11608976), [Chollometro VCM Teala 115 × 20 × 60](https://www.chollometro.com/ofertas/escritorio-de-madera-escritorio-de-pared-teala-60x115x20-vcm-1997067)
- Desks with shelves: [Leroy Merlin Double 110 × 52 × 136](https://www.leroymerlin.es/productos/mesa-de-estudio-con-estanteria-double-color-blanco-y-roble-de-110x136x52cm-85238851.html), [Leroy Merlin Double 110 × 50 × 136](https://www.leroymerlin.es/productos/mesa-de-escritorio-con-estante-double-color-blanco-de-110x136x50cm-85201646.html), [IKEA MICKE with shelf](https://www.ikea.com/mx/es/p/micke-escritorio-negro-cafe-s49926749)
- Wall shelves: [IKEA LACK shelf 110 × 26](https://www.islas.ikea.es/lagomera/es/pd/lack-estante-de-pared-art-60383519), [IKEA LACK wall shelf unit 30 × 28 × 190](https://www.islas.ikea.es/mallorca/es/pd/lack-estanteria-de-pared-blanco-art-60282186), [Hogare wall desk with shelf 120 × 25 × 60](https://www.liverpool.com.mx/tienda/pdp/escritorio-armable/1193781841)
- Ladder shelves and desks: [Leroy Merlin 10-cube ladder shelf 110 × 29 × 110](https://www.leroymerlin.es/productos/estanteria-libreria-decoracion-10-cubos-en-forma-de-escalera-110-x-110-x-29-cm-roble-dormidan-95360013.html), [Madesa desk with ladder shelf](https://www.homedepot.com.mx/p/madesa-escritorio-alaska-estante-negro-madesa-mdfc0200168n-222573), [IKEA KALLAX desk 111 × 39 × 77](https://www.islas.ikea.es/lanzarote/es/pd/kallax-escritorio-tinte-blanco-art-90585101)
- Office cabinets: [IKEA GALANT 80 × 45 × 120](https://www.islas.ikea.es/ibiza/es/pd/galant-armario-con-puertas-art-50365139), [MediaMarkt HOMCOM office cabinet](https://www.mediamarkt.es/es/product/_armario-de-oficina-924-012wt-homcom-blanco-175132945.html), [ManoMano Veltis 79 × 40 × 106](https://www.manomano.es/p/armario-archivador-armario-de-oficina-medio-veltis-2-cajones-melamina-roble-japones-y-blanco-mate-79x106x40-cm-90975256), [Leroy Merlin tall cabinet 180 × 79 × 42](https://www.leroymerlin.es/productos/armario-escobero-de-madera-con-2-puertas-y-3-baldas-en-blanco-180x79x42cm-16279795.html)
- Secretary desks: [1stdibs mid-century secretaire listings](https://www.1stdibs.com/es/muebles/c%C3%B3modas-y-armarios/secretaires/escritorio-secreter-de-mediados-de-siglo-dise%C3%B1o-dan%C3%A9s-a%C3%B1os-60/id-f_28515862), [1stdibs drop-front secretary](https://www.1stdibs.com/es/muebles/c%C3%B3modas-y-armarios/secretaires/secretario-alto-de-mediados-de-siglo-con-frente-abatible/id-f_7610153)
- Desk lamps: [IKEA SJÖMAKT](https://www.islas.ikea.es/tenerife/es/pd/sjomakt-lampara-de-escritorio-beige-art-90595666), [IKEA NYMÅNE](https://www.islas.ikea.es/tenerife/es/pd/nymane-flexo-carga-blanco-art-10448603), [IKEA RANARP](https://www.islas.ikea.es/lagomera/es/pd/ranarp-lampara-flexo-de-trabajo-hueso-art-30231315), [IKEA ISNÅLEN](https://www.islas.ikea.es/lagomera/es/pd/isnalen-lampara-trabajo-blanco-color-bronce-art-60501264)
- Storage: [IKEA ALEX drawer unit](https://www.islas.ikea.es/menorca/es/pd/alex-cajonera-con-ruedas-blanco-art-80485423), [IKEA KALLAX](https://www.islas.ikea.es/elhierro/es/pd/kallax-estanteria-blanco-art-00275848), [IKEA BILLY](https://www.islas.ikea.es/elhierro/es/pd/billy-libreria-blanco-art-90522043), [Carrefour metal drawer unit](https://www.carrefour.es/cajonera-metalica/5020073708455/p), [ManoMano filing cabinet](https://www.manomano.es/p/nunca-usado-archivador-colgante-hhg-042-archivador-de-oficina-armario-de-acero-a4-con-cerradura-132x76x46cm-gris-gris-oscuro-76975285)
