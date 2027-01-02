# Living room

Researched 2026-12-19; second pass 2026-12-20 (TVs, recliners, display cabinets, wall shelves); third pass 2026-12-21 (decor, heating, storage); fourth pass 2026-12-23 (radiators, air conditioning, blinds, dividers, piano); fifth pass 2026-12-23 (chaise, corner and modular sofas, wall units, pictures); sixth pass 2026-12-25 (TV sizes by inch, electric and vertical radiators, curtain poles, wingbacks); seventh pass 2026-12-26 (lamp styles, open sofa beds, display cabinets, stove clearances); eighth pass 2026-12-28 (TV feet, soundbars, radiator clearances, curtain poles); ninth pass 2027-01-01 (issue drafts for the TV, heating and cooling, and a potted plant); tenth pass 2027-01-02 (curtains and roller blinds); eleventh pass 2027-01-02 (pictures, round mirrors, where dropped wall items land). Sizes are width × depth × height in cm, from product pages of IKEA, Leroy Merlin, El Corte Inglés, Carrefour and Sklum in Spain (see Sources). They are typical market ranges, not a standard.

## What the app has

From `src/model/templates.ts`. Sofas have styles (#119, merged); the rest arrive with #120 (armchairs, chairs, dining and coffee tables) and #121 (beds, wardrobes, shelves, rugs, lamps). The drawing toolkit (#116) is in, and tables and rugs can already be square, rounded or oval.

| Template | Default size | Drawn today as |
|---|---|---|
| sofa (measured) | 210 × 95 × 83 | upholstered block: seat, back, arms; straight, chaise and corner layouts |
| armchair | 80 × 85 × 80 | same upholstered recipe as the sofa |
| table | 160 × 90 × 75 | top and four tapered legs set in from the edge; used for coffee tables by resizing |
| shelf | 80 × 30 × 140 | sides and shelves |
| tv-unit | 160 × 40 × 50 | a plain box |
| rug | 200 × 140 × 1 | a flat box |
| lamp | 40 × 40 × 160 | floor, table or ceiling |

## Kinds, sizes and parts

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| 2-seat sofa | see #119 | 140–180 × 80–100 × 80–90 | 160 × 90 × 85 | seat cushions, back cushions, arms, legs or plinth |
| 3-seat sofa | see #119 | 180–245 × 85–100 × 80–92 | 210 × 95 × 83 | as above; seat height 41–48 |
| Sofa bed (closed) | click-clack (no arms, back folds flat), pull-out with arms | closed 140–245 × 80–100 × 80–92; bed 120–140 × 190–200 | — | a sofa when closed; the footprint the plan needs is the closed one |
| Armchair | see #120; wingback, lounge with wooden frame, tub | 60–90 × 65–90 × 70–100; seat 40–45 | 80 × 85 × 80 | seat, back, arms, legs |
| Coffee table | rectangular on four legs, round on a pedestal or three legs, two-tier with a lower shelf | rect 90–180 × 55–80 × 38–45; round Ø 60–90 × 38–45 | 118 × 78 × 45 | top, legs or pedestal, optional lower shelf |
| Side table | round pedestal (disc foot, one column), small square on four thin legs, metal frame with removable tray top | Ø or side 38–60, H 40–60 | Ø 45 × 50 | top, column and foot, or legs, optional lower shelf or tray rim |
| Pouf / footstool | round soft pouf (no legs, cylinder), square upholstered footstool on short legs, storage cube with lid, large rectangular ottoman | small 38–45 × 38–45 × 38–45; large up to 90 × 70 × 40 | 45 × 45 × 42 | soft body, or upholstered top on short legs; lid seam for storage |
| TV unit | low on legs (mid-century: tapered legs, slim doors), on a plinth (flat to the floor, drawers or flaps), wall-hung (floating, gap under it) | 120–200 × 30–45 × 35–55 | 160 × 40 × 50 | carcass, doors or drawers or open shelf, legs or plinth |
| Sideboard | low on legs with 2–4 doors, on a plinth with doors and drawers, tall (highboard) | 90–200 × 40–45 × 65–100 | 160 × 45 × 78 | carcass, doors, drawers, top, legs or plinth |
| Bookcase | see #121 (shelf) | 40–80 × 28–40 × 100–202 | 80 × 28 × 202 | sides, shelves, back |
| Rug | rectangular, round, runner; see #121 | 160 × 230, 200 × 290/300, 240 × 340; round Ø 120–200 | 200 × 290 | flat slab; edge thickness 1–2 |
| Floor lamp | see #121 | base Ø 25–40, H 150–180 | 40 × 40 × 160 | base, pole, shade |

### Second pass: kinds the first pass skipped

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| TV (flat screen) | on a stand (central foot or two side feet), wall-mounted (thin slab a few cm off the wall) | 16:9 panel: 43" ≈ 97 × 56, 55" ≈ 122–124 × 69–73, 65" ≈ 144 × 83; depth 3–8 bare, 18–26 with stand; height with stand 55" ≈ 77 | 124 × 25 × 77 (55" on stand) | thin dark panel with a narrow bezel, stand (foot or two feet); wall-mounted: panel only |
| Recliner armchair | manual lever, electric (often with a lift-up function), "relax" with a pop-up footrest | sitting 71–85 × 86–95 × 96–110; reclined depth 136–145, height drops to 78–86 | 78 × 92 × 100 | thick padded back, wide padded arms, seat, footrest folded under the seat (front panel); no visible legs or short hidden feet |
| Display cabinet (vitrina) | tall glass-door cabinet on a plinth, often with drawers below; classic (panelled, crown top), modern (thin frame, metal or white) | 80–90 × 36–40 × 160–200; wide combinations 180–270 | 90 × 37 × 197 | carcass, glass doors (frame + pane), glass shelves, drawers below, plinth or short legs |
| Wall shelf (floating) | floating plank with hidden brackets, plank on visible metal brackets, U-shaped shelf, wall cube units | 30–120 × 10–25 × 2.5–5 (plank); cube units ≈ 36–70 × 32 × 139 | 60 × 20 × 4 | plank, optional brackets; mounted on a wall at any height |

Sitting and reclined depths matter for the plan: a recliner needs 50 cm or so free behind or in front, which the clash check could later show as a swing area, like a door's.

### Third pass (2026-12-21): decor, heating and storage the earlier passes skipped

`src/model/templates.ts` has no mirror, plant, curtain, console, stove or cube shelf, and no open or closed issue names one.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Curtains (cortinas) | eyelet (ojales, big even folds on a pole), pencil-pleat tape on a rail; sheer (visillo) or blackout; usually a pair | each panel 140 wide (also 200, 300) × 260–280 drop; fabric 2–3 × window width | pair of 140 × 270, hung from a pole about 10–15 above the window and 15 past each side | pole or rail, two folded fabric panels (wavy front), open or drawn |
| Console table | slim table on four legs with 1–2 drawers; metal frame with open shelves below; set against a wall behind a sofa or in a hall | 80–120 × 30–40 × 75–80 | 100 × 35 × 80 | top, legs or frame, optional drawers, optional lower shelf |
| Cube shelving | open grid of square cubes, thick even frame; free-standing or on its side as a low bench; boxes or doors in some cubes | cube 33 × 33 inside, about 39 deep; grids 1 × 4 (42 × 147), 2 × 2 (77 × 77), 2 × 4 (77 × 147), 4 × 4 (147 × 147) | 77 × 39 × 147 (2 × 4) | outer frame, grid dividers, optional box inserts or doors |
| Large potted plant | tall floor plant in a round or square pot: palm, monstera, ficus, olive, bamboo; real or artificial | pot Ø 18–30, plant H 120–180, spread 50–90 | pot Ø 25, H 150, spread 70 | pot, soil disc, trunk or stems, leafy crown (a rough ball or a cluster of flat leaves) |
| Wood stove (estufa de leña) | cast-iron or steel box with a glass door on legs or a plinth, flue pipe up to the ceiling; some with an oven above or a log store below | 47–70 × 40–50 × 80–130 (body); flue Ø 12–15 | 56 × 45 × 100 | body, glass door, legs or plinth, flue pipe, optional log store |
| Wall mirror | round (thin metal, wood or rattan frame), arched, tall rectangular (full length, can lean on the wall) | round Ø 40–80; rectangular 50 × 150 to 70 × 180; frame 1–4 thick | Ø 60 | glass disc or panel, frame ring; wall-mounted |

Rules of thumb:

- Curtains change how a window looks in 3D the most of anything listed here: they are the easiest win for a room that looks lived-in. They belong to a window (an opening), not the floor.
- A wood stove needs clearance of about 40–80 from walls and furniture (check the maker's figures) and a flue: draw the flue to the ceiling so it reads as a stove, not a cabinet.
- Cube shelving is the same piece as the `shelf` template with a grid instead of shelves: likely a style, not a new template.

### Fourth pass (2026-12-23): fixed equipment, blinds, dividers and hobby pieces

None of these is in `src/model/templates.ts`, and no open or closed issue names one. Sizes come from shop listings as search results show them. **(few)** marks a range resting on one or two products.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Water radiator | row of identical flat vertical aluminium sections, white, a small gap under it; usually below a window | 8 per section, so 10 sections = 80; about 10 deep; H 42–66 | 80 × 10 × 56, 10–15 off the floor | repeated sections, valve; wall-mounted |
| Air conditioner, indoor unit (split) | long white rounded box high on the wall, one flap along the bottom | 84–90 × 19 × 28–31 (few) | 85 × 19 × 30, top near the ceiling | body, flap; wall-mounted |
| Roller blind (estor enrollable) | plain or screen fabric on a tube; **day-and-night** has alternating sheer and solid bands; side chain | 45–200 wide × 180–250 drop; widths 90, 120, 135, 150, 160 most listed | the window's width + 10 | tube, fabric panel, bottom bar, chain |
| Electric fireplace | **mantel**: a surround with a shelf on top, free-standing; **wall panel**: wide, thin black glass; **stove look**: small box on legs | mantel 102 × 30 × 95 (few); panel 128–152 × 11–13 × 50–56; stove 51 × 34 × 60 (few) | mantel 102 × 30 × 95 | surround and shelf, dark opening, flame glow; or a thin panel |
| Pellet stove | tall narrow steel cabinet with a small glass door in the upper half; flat top; thin flue at the back | 44–52 × 46–50 × 85–103 | 50 × 49 × 100 | body, glass door, top, flue about Ø8 |
| Folding screen (biombo) | 3–6 hinged panels standing in a zigzag; bamboo, fabric or woven paper cord in a thin wooden frame | flat 120–240 wide, 40 a panel, H 170–180; wide fabric ones 250–260 × 180–200 | 4 panels, 160 × 180 | panels, frames; folded angle sets the depth |
| Nesting tables | two tables, the smaller sliding under the larger; square, rectangular or round; thin legs | large 50–72 × 47–55 × 36–45, small 35–40 across × 35–40 high; glass-and-metal set 90 × 50 × 50 | 55 × 55 × 45 with 35 × 35 × 35 | two tops, two sets of legs |
| Rocking chair | armchair on two curved runners; bent-wood frame, or a padded shell on wooden runners | 65–72 × 80–94 × 79–98; seat 38–53 high | 68 × 94 × 95 | seat, back, arms, 2 curved runners |
| Upright piano | tall flat cabinet, keyboard shelf sticking out at the front, two front legs, pedals; a digital one is lower and slimmer | 149–156 × about 62 × 101–131; digital about 142 wide | 153 × 62 × 121 | cabinet, key shelf, white and black keys, lid, legs, pedals |
| Cat tree | posts wrapped in sisal, platforms and a box at different heights on a square base | base 36–60 × 37–48; H 80–150, floor-to-ceiling 225–285 | 48 × 48 × 120 | base, posts, platforms, box |

What this means for the templates:

- **Wall-mounted equipment is what a remodel plan is missing most here.** Radiators and split units decide where a sofa, a curtain or a tall cabinet can go. Both are simple boxes and use the existing `wall` mount, so they are cheap to draw.
- **Radiators** should add or drop sections as the width changes, never stretch them. The bathroom towel radiator in [bathroom.md](bathroom.md) is a different shape.
- **Blinds and curtains** share the same need: they belong to a window opening. Design that attachment once, for both. The kitchen note's "blind" is a corner cabinet, not this.
- **Nesting tables** can be two side tables (#147) placed together; no template needed.
- **Rocking chair** is an armchair style with runners in place of legs.
- **Pellet stove** is a style of the wood stove from the third pass.

### Fifth pass (2026-12-23): L-shaped sofas, wall units and what hangs on the wall

Earlier passes gave no sizes for chaise and corner sofas, although the app already draws both layouts. Sizes come from shop listings as search results show them. **(few)** marks a range resting on one or two products.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Chaise sofa, 3 seats | one end seat runs forward as a long cushion, left or right; the same shape is sold as a sofa bed | 206–293 wide, chaise 135–167 deep, H 83–90; main seat about 98 deep; chaise about 81 wide (few) | 250 × 160 × 85 | the sofa's parts, one long seat cushion |
| Corner sofa, 4 seats | equal sides, an arm at each end; or one side longer with an **open end** (no arm) | equal sides 249–264; open-ended 291 × 192; each side 95–99 deep; H 83–91 | 250 × 250 × 83 | two seats, corner seat, two backs, 0–2 arms |
| Corner sofa with a footstool | compact L, often sold as 5 seats | 220 × 194 × 85 (few) | — | corner sofa plus a pouf (#148) |
| Modular sofa | separate seat blocks pushed together: single, double, triple, corner, chaise; arms are optional | one series: single 71, double 141, triple 211, all 98 × 83; chaise 81 × 164 × 83; another's corner 99 × 99 × 83 | — | seat and back per block, no gap between blocks |
| Click-clack sofa bed | no chaise; the back folds flat, so the bed is as wide as the sofa | closed 179–200 × 89–93 × 70–77; open 200 × 100 × 32 (few) | 190 × 90 × 77 | seat, back, short legs |
| Living-room wall unit (mueble de salón modular) | a low TV unit, a tall glass cabinet, and wall boxes or shelves, all in one finish | 220–341 wide × 36–50 × 145–215 | 260 × 42 × 185 | TV unit, display cabinet, wall boxes, shelf |
| Picture or canvas | thin frame with a white mount, or a canvas with no frame | 50 × 70, 61 × 91, 120 × 80, 100 × 120; canvas about 3 thick (few) | 50 × 70 × 3 | frame, picture; wall-mounted |
| Soundbar | long low dark bar in front of the TV or under it | 73–94 × 6–12 × 6–8 | 90 × 9 × 7 | one rounded box |
| Air conditioner, indoor unit (more sizes) | as in the fourth pass | 77–81 × 20–23 × 29–31, so the full range is 77–90 wide | 80 × 21 × 30 | body, flap; wall-mounted |

Compared with the app (`src/model/sofas.ts`):

- **Chaise:** the default chaise depth of 160 is right. The default sofa width of 210 is at the narrow end; 250 is more typical.
- **Corner:** the default `cornerLength` is 200 and the width comes from the sofa's 210, so a new corner sofa starts at 210 × 200. Four-seat ones have equal sides of about 250. Different starting sizes per layout would fix it; nothing needs redrawing.
- **Open end:** every layout draws an arm at both ends, so an open-ended corner sofa can't be drawn. An option to leave out an arm would cover it, and most modular sofas and armless click-clacks too.
- **Modular sofas** then need no template: they are a straight, chaise or corner sofa with a seat cushion per block.

And for the rest:

- **Wall units** need no template either: they are a TV unit (#150), a display cabinet and wall boxes placed together. That makes the display cabinet more useful than it looked.
- **Pictures** already work as a plain `wall-panel` at 50 × 70 × 3. A frame-and-mount style would make them read as pictures, and could share its frame with the wall mirror.
- **Soundbar:** a `box` item does the job. Not worth an issue.
- **Ceiling fans** are in living rooms as often as bedrooms; the sizes are in [bedroom.md](bedroom.md).

### Sixth pass (2026-12-25): the next pieces, ready to file

Fills in what the first three issues in line still lacked (TV, radiator with air conditioner, curtains), plus three seats and trolleys not covered before. Sizes come from maker and shop pages as search results show them. **(few)** marks a range resting on one or two products.

**TV.** Width and height follow the screen size, so the size in inches is the useful option; depth depends on the stand.

| Screen | Panel W × H | Height on stand | Depth bare / on stand | Feet spread |
|---|---|---|---|---|
| 32" | 73–74 × 43–45 | 46–49 | 6–9 / 15–21 | — |
| 43" | 97 × 56–57 | 62 | 6–9 / 19–22 | 76–85 |
| 55" (second pass) | 122–124 × 69–73 | 77 | 3–8 / 18–26 | — |
| 65" | 144–146 × 83–84 | 88–91 | 3–8 / 22–39 | 120–125 |
| 75" | 167–169 × 93–98 | 103–105 | 9 / 35 (few) | — |

- The bezel is under 1 at the sides, so draw the front as nearly all screen. The panel's lower edge sits 3–7 above the furniture.
- Two side feet stand near the ends (about 80–85% of the width), so a 65" needs a TV unit at least 125 wide, and up to 40 deep. The 160 × 40 default fits.
- Parts: thin panel, dark screen face, two feet or a central foot. Wall-mounted: no feet. It needs the `on-item` and `wall` mounts, which exist.

**Radiators and air conditioning.**

| Kind | What sets it apart | Typical W × D × H | Default |
|---|---|---|---|
| Water radiator | see the fourth pass: 8 per section | 80 × 10 × 56 for 10 sections | 80 × 10 × 56 |
| Electric radiator (emisor térmico) | looks like a water radiator but has no pipes or valve, and a small control panel at one end; width follows the power | 500 W about 36 wide (few); 1000 W 50–60; 1500 W 82–84; H 45–59; D 6–10 | 60 × 10 × 58 |
| Vertical radiator | tall and narrow, flat panel or upright tubes; used where there is no wall under a window | 30–50 × 11 (few) × 160–189 | 50 × 11 × 180 |
| Air conditioner, indoor unit | see the fifth pass | 77–90 × 19–23 × 28–31 | 80 × 21 × 30, top 15 below the ceiling (makers ask for 12–20) |

- One radiator template covers all three: horizontal and vertical styles, with sections added as the width grows. Electric is the horizontal style without the valve.
- **Starting height:** `src/model/newItem.ts` starts every item at elevation 0, and an item moved from the floor to a wall goes to 120 (`WALL_MOUNT_ELEVATION` in `src/model/mounts.ts`). A radiator belongs at 10–15 and an air conditioner near the ceiling, so the issue should ask for a starting elevation per template. Wall shelves, mirrors and TVs would use it too.

**Curtains.**

| Part | Size |
|---|---|
| Pole | Ø 1.9 or 2.8 |
| Gap between pole and wall | at least 4–5, usually 10–15 |
| Height above the window | about 15 |
| Past each side of the window | 15–20 |
| Brackets | 2 up to 140 wide, a third in the middle past 200 |

With the panel sizes from the third pass, a 140-wide window gets a pole of 170–180.

**Seats and trolleys not covered before.**

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Stand-alone chaise longue | one long seat with a back at one end, no arms or one low arm | 90–111 × 151–164 × 83–85; seat 40–45 high | 90 × 160 × 83 | long seat cushion, back, back cushion, base or short legs |
| Wingback armchair (orejero) | tall back with side wings that meet the arms, short wooden legs | 73–82 × 77–96 × 101–103; seat 45–48; legs about 13 | 78 × 88 × 102 | seat, tall back, 2 wings, 2 arms, 4 legs |
| Serving trolley (camarera) | metal frame on four castors, 2–3 open trays, sometimes folding | 40–80 × 30–45 × 62–90, mostly kitchen models | 70 × 40 × 80 | frame, trays, 4 castors |

- **Chaise longue:** a `sofa` without arms and with a deep seat. The option to leave out an arm (fifth pass) covers it, so no template.
- **Wingback:** an armchair style. Its height of about 102 is well above the armchair's default of 80, so the style needs its own starting size, as the corner sofa does.
- **Trolley:** the same piece serves the kitchen; low priority.

### Seventh pass (2026-12-26): lamps, open sofa beds, display cabinets

Lamps come first because #121 asks for lamp styles and is already open. Sizes come from shop listings as search results show them. **(few)** marks a range resting on one or two products.

**Lamps.**

| Style | What sets it apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Floor, straight | the one the app draws: disc base, thin pole, shade on top | 30–40 × 30–40 × 150–180 | 40 × 40 × 160 | base, pole, shade |
| Floor, tripod | three splayed wooden legs meeting under a fabric drum shade | 45–57 × 45–57 × 150–155; shade Ø 45–50 | 48 × 48 × 153 | 3 legs, hub, shade |
| Floor, arc | heavy disc base at one end, a long curved arm, shade hanging from the far end over a sofa or table | reach 190–220, H 180–240; shade Ø 45–50 × 22–28; marble base Ø 38 × 3 (few) | 200 × 50 × 200 | base, arm, shade |
| Table | round ceramic body, fabric shade nearly half the height | 33–40 × 33–40 × 48–67; small 16 × 16 × 30 (few) | 33 × 33 × 51 | body, short neck, shade |
| Pendant | see [dining.md](dining.md) for hang heights | shade Ø 27–54 | Ø 40 | canopy, cord, shade |
| Ceiling light (plafón) | flat disc right against the ceiling, no cord | Ø 30–50 × 5–7 | 40 × 40 × 7 | one disc, thin rim |

Compared with `lampParts` in `src/model/templates.ts`:

- **Ceiling light:** can't be drawn today. At 40 × 40 × 7 on the ceiling, the lamp still gets a canopy and a cord, and a shade only 2 high. It needs its own style, and it is the cheapest one to add.
- **Table lamp:** the shade is always 30% of the height (15 of 51). Real ones are nearer half (23 of 48), with a wide body in place of the thin pole.
- **Pendant:** an item keeps its size when its mount changes, so a 160-high floor lamp moved to the ceiling of a 250 room ends 90 off the floor. A pendant style should start shorter, about 80–100.
- **Tripod:** `legs` always makes four. Three legs need a leg count, or three parts placed by the template with `splay`.
- **Arc:** nothing in the toolkit bends. Three or four short straight pieces would do, but only if parts can tilt. The box around it is mostly empty, so a sofa under the arm would count as a clash. Leave it for last.

**Sofa beds, open.** The first pass gave only closed sizes.

| Mechanism | Closed W × D | Bed | Depth needed when open |
|---|---|---|---|
| Pull-out with a folding mattress (apertura italiana) | 207 × 93 for a 140 bed; 227 × 93 for a 160 bed | 140 or 160 × 190 | about 210–215 from the wall (few) |
| Sofa bed with wide arms | 225–244 × 96–105 × 83–91 | 140–144 wide | not given reliably |
| Modular, no arms | 214 × 99 × 69 (few) | 156 wide | 178 (few) |

- Arms and frame add about 67 to the bed's width on the pull-out type.
- The plan needs roughly 120 clear in front of a pull-out sofa bed. A sofa that knows its open depth could show it like a door's swing.

**Display cabinets, ready to file.**

| Style | W × D × H | Default | Drawing |
|---|---|---|---|
| Narrow, one door | 40 × 30–36 × 158–180 | 40 × 35 × 180 | one full-height glass door, 4–5 shelves |
| Two doors | 80–90 × 36–40 × 160–200 | 80 × 37 × 180 | two glass doors, 4 shelves |
| Wide, with drawers | 134 × 32 × 200 (few) | 134 × 32 × 200 | glass doors above, 2 drawers below |

- Door count can come from `modules` with a target of about 40.
- **Glass:** a `Part` has no see-through option, and `src/scene/` only has glass for window panes. The shower screen in [bathroom.md](bathroom.md) needs the same thing. One small toolkit issue (a `glass` surface) should come before both.

**Pellet stoves.** Another body size, 43.5 × 49 × 91, just widens the fourth pass's range. One maker's manual gives two sets of clearances: 50 at the sides and 30 behind, or 20 and 20. Treat them as model-specific, never as a rule in the app.

**Not found:** roller-blind tube sizes, and how far blinds stand off the wall. Widths follow the window plus 10 a side, or minus 1 when fitted inside the recess.

### Eighth pass (2026-12-28): small corrections to the pieces ready to file

Templates are unchanged since the seventh pass. The first three issues in line stay the same; these details belong in them. Sizes come from search summaries of the listings; the pages were not opened.

**TV.**

- **Feet spread, 43":** 84–89 on two more models, so the range is 76–89 (was 76–85). Two side feet can stand at about 90% of the width.
- **Feet spread, 65":** some models have two foot positions, about 105 or 120 apart. The 120–125 from the sixth pass is the wide position. Draw the wide one: it is the one that decides whether the TV fits its unit.

**Soundbar.** Still no template: a `box` does it. Sizes, for anyone placing one:

| Piece | W × D × H |
|---|---|
| Bar | 65–88 × 5–10 × 3.5–6 |
| Wireless subwoofer | 12–35 × 12–39 × 30–41 |

A TV's lower edge sits only 3–7 above the furniture, so a bar in front of it can cover a little of the screen.

**Radiators.**

- **Clearances:** about 3 behind and 10–12 under. A 10-deep radiator therefore reaches about 13 from the wall.
- **In the app:** `flushToWall` puts a wall item's back right on the wall. The template should include the 3 gap in its depth (80 × 13 × 56, with the sections in the front 10), so the plan shows the real reach.
- **Starting height:** 10–12 off the floor, inside the 10–15 noted before.

**Curtains.** Past each side of the window: 15–25 (was 15–20), so the drawn-back fabric clears the glass. Fabric width is at least 1.5 × the window, 2 × for full folds. The pole stays about 15 above.

Nothing filed: still at the cap of 5 (#147, #148, #149, #150, #153). The order below is unchanged.

### Ninth pass (2027-01-01): issue drafts for the TV, heating and cooling, and a plant

Writes the first two pieces in line as issues, and works out how to draw a plant. Plant sizes come from search summaries; no page was opened. "Worked out" comes from reading the code, not from running it. "Our choice" is not from a shop.

**What changed in the app.** A style can now set its own starting size and layout (`Style.start` in `src/model/templates.ts`). The chaise sofa style starts at 250 × 95 × 85, so its starting size is done. The corner layout still starts at 210 × 200. A style can't set a mount or a starting height yet, and `newItem` still puts every new item at elevation 0.

**Ready to file: TV**

- **Title:** Draw a TV: on feet and wall-mounted styles
- **Styles:** two side feet; central foot; wall-mounted (panel only, 8 deep).
- **Sizes:** 73–169 × 15–39 × 46–105 on a stand. Default 124 × 25 × 77 (55"). The panel keeps its own thickness, about 6, whatever the item's depth.
- **Parts:** thin panel with a near-black screen face (a strong negative `shade` is enough), bezel under 1, feet at 85% of the width, panel edge 5 above the furniture.
- **Tests:** parts and footprint for each style; feet stay inside the width; panel thickness doesn't follow the depth; the default stands on a 160 × 40 TV unit.
- **Mounts:** `on-item` by default. The wall-mounted style is switched to `wall` by hand until a style can set its mount.
- **Blocked by:** nothing.

**Ready to file: radiator and air conditioner**

- **Title:** Draw a radiator and an air conditioner, each at its own starting height
- **Templates:** `radiator` (sections, and a tall vertical style) and `air-conditioner`, both on the wall.
- **Sizes:** radiator 36–160 × 9–13 × 42–66, default 80 × 13 × 56 with the sections in the front 10; vertical 30–50 × 11–14 × 160–189, default 50 × 14 × 180; air conditioner 77–90 × 19–23 × 28–31, default 80 × 21 × 30. The 160 is our choice, for 20 sections.
- **Starting height:** a template can set one: 12 for radiators, and the top 15 below the ceiling for the air conditioner.
- **Tests:** one section per 8 of width, and sections never stretch; a new radiator starts at 12 and a new air conditioner 15 below the ceiling, also in a low room; other templates start as today.
- **Blocked by:** nothing. Hall, kitchen and bathroom wall pieces need the same starting height.

**Potted plant**

| Plant | H seen | Pot | What sets it apart |
|---|---|---|---|
| Monstera | 90; 150 | Ø 19–20 | wide split leaves on short stems |
| Fiddle-leaf fig (ficus lira) | 145 | Ø 19 | one thin trunk, a leafy top |
| Bird of paradise (strelitzia) | 110–180 | Ø 18–24 | long upright leaves from the base |
| Olive | 150–240 | not given | thin trunk, small airy crown |
| Snake plant (sansevieria) | 45; 80 | not given | stiff upright blades, no trunk |

- Spread is rarely listed: 60 and 90 on two 150 high plants. Keep the 70 from the third pass.
- The pots sold with plants are small nursery pots (Ø 18–24). Draw the decorative pot around it: Ø 32–36 × 30–38, from three planters on sale (few).

How to draw it (worked out):

- **Pot:** an upright `cylinder` with `taper` 0.7, so it narrows towards the floor, and a dark disc just below the rim for the soil.
- **Crown:** `roundedBox` with a radius of half its side is a ball. Three to five overlapping balls of different sizes make a tree crown on a thin trunk.
- **Blades:** thin upright boxes with `splay`, fanned around the middle, make the bird of paradise and the snake plant.
- **Growth:** the pot keeps its size when the plant gets taller; the trunk or the blades grow.
- **Colour is the open question.** An item has one colour and `shade` only makes it lighter or darker, so a green plant gets a green pot. A part needs a way to keep a fixed colour. The mirror pane in [bedroom.md](bedroom.md) and the `glass` surface in [bathroom.md](bathroom.md) need the same thing, so one small toolkit change could serve all three.

**Ready to file after the glass surface: potted plant**

- **Title:** Draw a potted plant: tree and upright-leaf styles
- **Sizes:** 40–90 across × 80–200 high. Default 70 × 70 × 150, pot Ø 32 × 32.
- **Tests:** every part stays inside the item's box; the pot keeps its size as the plant grows; the pot doesn't turn green with the leaves; the same size always gives the same plant (no randomness).
- **Blocked by:** fixed colours for parts, as above.

Nothing filed: still at the cap of 5 (#147, #148, #149, #150, #153).

### Tenth pass (2027-01-02): curtains and roller blinds, ready to file

Fills in the sizes the seventh pass couldn't find, and tries a curtain in the app as a plain wall item. Sizes come from search summaries; no page was opened. "Our choice" is not from a shop.

| Part | Size |
|---|---|
| Pole bracket, single | fixed 9; extendable 11–16 from the wall |
| Pole bracket, double (sheer behind curtain) | 13.5–27 from the wall, the two poles 7 apart |
| Roller-blind tube | Ø 2.5 on small blinds, 3.8 on sturdier ones |
| Curtain drawn back | about 38 of fabric per 100 of rail (one maker, wave heading) |
| Pole past each side of the window | one shop says 30; keep 20 as the default |

**Still not found:** how far a roller blind stands off the wall. Use 6 deep (our choice).

**In the app** (run with `findClashes` and `placeOnMount`, with plain boxes, 120 × 120 window, 250 high room):

| Case | Result |
|---|---|
| Floor-length curtain, 160 × 12 × 225, over a window | no clash |
| The same over a radiator (80 × 13 × 56 at 12) | clash, and rightly: the curtain covers the radiator |
| Two drawn-back panels, 25 wide, beside that radiator | no clash |
| Sill-length curtain (bottom at 85), or a blind, above the radiator | no clash |
| Floor-length curtain behind a sofa against the wall | clash; none with the sofa 12 off the wall |
| Curtain across a door that opens inward | clash; none when drawn back, or when the door opens outward |

What this changes:

- **No attachment to the window is needed to start.** A wall item over the window already works, and the clashes it reports are useful ones. Following a moved window can come later. This replaces the idea of designing the attachment first.
- **Starting heights:** corrected in the eleventh pass. A floor-length curtain needs one (0); a roller blind can be dropped in place without one.
- **Drawn back must free the middle.** One item's footprint is its whole width, so an open curtain would still clash with the radiator. Only measured templates have a footprint in several rectangles. Make the curtain one, with `drawn` and `open` as layouts.

**Ready to file: curtains**

- **Title:** Draw curtains: drawn and open, on a pole
- **Sizes:** 100–400 × 12–25 × 140–280, on the wall. Default 160 × 14 × 225: a 120 window plus 20 a side, pole 15 above its top.
- **Parts:** a pole Ø 2.8 with two ends and brackets (a third one past 200); fabric as a row of upright `cylinder` folds in the `fabric` surface, about 8 across and overlapping, hanging from the pole to the bottom.
- **Folds:** the count follows the width; folds never stretch. Cap the count, as `shelfCount` does.
- **Layouts:** drawn (folds across the whole width); open (a bunch at each end, 0.38 of its half of the pole).
- **Tests:** parts stay inside the size; fold width is about the same at 100 and at 400; the open footprint is two rectangles; an open curtain doesn't clash with a radiator between its bunches, a drawn one does.
- **Starting height:** 0, also from the catalog drawer, which would put it at 25 in a 250 room (eleventh pass).
- **Blocked by:** nothing.

**Ready to file: roller blind**

- **Title:** Draw a roller blind
- **Sizes:** 45–200 × 6 × 100–250. Default 140 × 6 × 150, bottom at 75, so its top is 15 above the window.
- **Parts:** tube Ø 3.8 with the fabric round it, a flat fabric panel 0.3 thick, a bottom bar, a side chain. Day-and-night is a second style: bands in two shades.
- **Tests:** tube and bar keep their thickness; a new one starts at 75.
- **Blocked by:** nothing, since the eleventh pass. A start at 75 needs the starting height per template (the radiator issue); until then it is dropped in place.

Nothing filed: still at the cap of 5 (#147, #148, #149, #150, #153).

### Eleventh pass (2027-01-02): pictures, round mirrors, and where a dropped wall item lands

Drafts the picture and the wall mirror, and corrects what earlier passes said about starting heights now that the catalog drawer (#105) is in. Sizes come from search summaries; no page was opened. "Tried" means run through the app's model code in a throwaway script, with plain boxes in a 500 × 400 room; nothing was rendered. "Our choice" is not from a shop.

**What the catalog drawer changed.** A card goes through `placeNew`, not only `newItem`:

| Where it is dropped | Bottom of the item |
|---|---|
| On a wall's face | centred on the pointer, kept between the floor and the ceiling |
| Anywhere else, or the card is clicked | 120, lowered if the item would pass the ceiling |
| Added with the Add item form | 0, as before |

Tried in a room 250 high:

| Piece | Should hang at | Dropped off a wall, or clicked | Dropped on the wall, pointer at 40 / 155 / 230 |
|---|---|---|---|
| Radiator, 56 high | 12 | 120 | 12 / 127 / 194 |
| Air conditioner, 30 high | 205 | 120 | 25 / 140 / 215 |
| Curtain, 225 high | 0 | **25** | 0 / 25 / 25 |
| Roller blind, 150 high | 75 | 100 | 0 / 80 / 100 |
| Picture, 72 high | about 114 | 120 | 4 / 119 / 178 |
| Wall shelf, 4 high | 120 | 120 | 38 / 153 / 228 |

What this means:

- **The starting height is a convenience now, not a blocker.** Any wall piece can be dropped where it belongs. The roller blind no longer has to wait for the radiator issue.
- **Floor-length curtains do need one.** The tenth pass said they start at 0. That only holds for the Add item form: from the drawer they end up 25 off the floor. The curtain issue should ask for a start at 0.
- **The rule to ask for:** a template's own starting height replaces the 120 in `placeNew` and the 0 in `newItem`. A drop on a wall's face still follows the pointer. An air conditioner needs its height measured from the ceiling.
- Pictures and wall shelves are fine with 120.

**Pictures, sizes seen**

| Kind | W × D × H | Notes |
|---|---|---|
| Frame for 40 × 50 | 42 × 2 × 52 | |
| Frame for 50 × 70 | 52 × 2–3 × 72 | mount opening 39 × 49 |
| Frame for 61 × 91 | 61.5 × 2 × 91.5 | |
| Canvas, no frame | 80 × 3 × 120; 100 × 3 × 70; 90 × 3 × 90; 60 × 3 × 150 | every one 3 thick |

- Other common print sizes: 21 × 30 and 30 × 40. The frame adds 1 to 2 in all, so its rim shows about 1 wide.
- Most hang upright or lying. That is just width and height swapped; no style needed.
- **Height:** decorating guides put the middle at 145–150, and the bottom 15–25 above a sofa (one says 30–50).
- Tried: a 52 × 72 picture with its middle at 150, over an 83 high sofa, clears it by 31 and doesn't clash.

**Pictures, how to draw them** (tried at 21 × 30 to 100 × 70 and at the 1 and 1000 limits: every part stays inside the box)

- **Framed:** four bars 1.5 wide, the full depth; a pale mount (`shade: 0.9`) half as deep; a darker print (`shade: -0.4`) a little in front of it, with a 6 wide border. 6 parts. All are real sizes, capped on small items.
- **Canvas:** one block with the `carcass` edge, which `wall-panel` already draws.
- No image on it: the print is a plain area. That follows the no-assets rule.
- `shade` is enough here, so it has no blocker. Fixed colours would later allow a white mount in a black frame: today a black frame gets a grey mount.

**Round wall mirrors, sizes seen:** Ø 51, 60, 70 and 81, 2.8 deep, frame 0.8 wide on one.

- **How to draw it:** two `disc`s, the frame and a slightly smaller pane that stands just in front. 2 parts. In a box that isn't square, use the shorter side so that it stays round.
- It needs the `mirror` surface from [bedroom.md](bedroom.md). Without it, it reads as a plate.

**Ready to file: picture**

- **Title:** Draw a framed picture and a canvas
- **Template:** `picture`, on the wall, category `decor`. Styles: framed, canvas.
- **Sizes:** 22–120 × 2–3 × 22–150. Default 52 × 3 × 72.
- **Tests:** parts stay inside the size; the frame's width doesn't follow the size; the mount shows on all four sides at every size in the range; the canvas is one part.
- **Blocked by:** nothing.

**Ready to file after the floor mirror: round wall mirror**

- **Title:** Draw a wall mirror: round and rectangular styles
- **Sizes:** round Ø 50–80 × 3, default 60 × 3 × 60; rectangular 60–120 × 3 × 60–100, default 80 × 3 × 70 (sizes from [bathroom.md](bathroom.md)).
- **Tests:** a round one stays round in a box that isn't square; the frame keeps its width.
- **Blocked by:** the floor mirror in [bedroom.md](bedroom.md), for the `mirror` surface.

The wall shelf is already drafted in [home-office.md](home-office.md). Tried: a vase dropped over an 80 × 20 wall shelf stands on it, without a clash.

Nothing filed: still at the cap of 5 (#147, #148, #149, #150, #153).

## Style cues (to make a style recognisable)

- **Scandi / mid-century:** thin tapered wooden legs splayed slightly, rounded edges, light wood.
- **Modern / minimal:** plinth or hidden base, sharp edges, flush handle-less fronts.
- **Industrial:** thin black metal frame, wood or tray top.
- **Classic:** turned legs, panelled doors, rolled arms on upholstery.

## Gaps and what was filed

| Gap | Why it matters | Filed |
|---|---|---|
| Side table | in almost every living room, next to the sofa; the table template at 45 × 45 × 50 looks like a stool | issue |
| Pouf / footstool | very common cheap add-on; nothing soft without legs exists | issue |
| Sideboard | common in living and dining rooms; a wardrobe at 78 cm high looks wrong | issue |
| TV unit styles | the TV unit is a plain box; legs, plinth or wall-hung change the look the most | issue |
| Sofa bed | closed it's a sofa; a style or a "sofa bed" flag can wait for #119 | not filed |
| Round coffee table, round rug | handled as styles in #120 and #121 | not filed |
| TV (screen) | on nearly every TV unit; a box looks like a cabinet, not a screen | not filed (cap reached, 5 open); file first when a slot frees |
| Display cabinet | common in Spanish and Portuguese living and dining rooms; also listed in dining.md | not filed (cap reached) |
| Recliner armchair | very common "sillón relax"; could be an armchair style once #120 lands | not filed (cap reached) |
| Wall shelf | needs a wall mount like the lamp's; check how mounts work before filing | not filed (cap reached) |
| Curtains | on almost every living-room window; a wall item over the window is enough to start | not filed (cap reached, 2026-12-21); drafted 2027-01-02; file after the TV |
| Large potted plant | very common; cheap to draw as a pot and a rough crown | not filed (cap reached) |
| Console table | behind sofas and in halls; also fits hallway-and-storage.md | not filed (cap reached) |
| Cube shelving | very common open storage; a grid style of `shelf` | not filed (cap reached); best as a style once #121 lands |
| Wood stove | common in Spanish and Portuguese houses outside cities; flue and clearance matter for planning | not filed (cap reached) |
| Wall mirror | common decor; same wall mount as the wall shelf | not filed (cap reached); drafted 2027-01-02; after the floor mirror |
| Radiator | in most heated homes; blocks the wall under a window | not filed (cap reached, 2026-12-23); file after the TV, before curtains |
| Air conditioner, indoor unit | very common in Spain and Portugal; needs free wall above furniture | not filed (cap reached); same issue as the radiator or right after |
| Roller blind | as common as curtains; also a wall item | not filed (cap reached); drafted 2027-01-02; with or right after the curtains |
| Pellet stove, electric fireplace | heating pieces; pellet as a wood stove style | not filed (cap reached); with the wood stove |
| Folding screen, rocking chair, piano, cat tree | less common; the piano has the largest footprint | not filed (cap reached); low priority |
| Corner and chaise starting sizes | the L layouts exist but start smaller than what shops sell | chaise done with #119; the corner layout still starts at 210 × 200: not filed (cap reached), small change |
| Sofa without an arm at one end | open-ended corner sofas, modular sofas, click-clacks | not filed (cap reached); after #119 |
| Picture frame | on most walls; a plain wall panel stands in for now | not filed (cap reached); drafted 2027-01-02, no blocker; after the curtains |
| Wall unit, soundbar | built from other pieces or a plain box | no issue needed |
| Starting elevation per template | radiators, air conditioners, shelves and mirrors each hang at their own height | not filed (cap reached, 2026-12-25); part of the radiator issue |
| Wingback armchair | common; an armchair style with its own starting size | not filed (cap reached); after #120 |
| Lamp styles: ceiling light, table, tripod | #121 asks for at least two lamp styles; these are the most common after the straight floor lamp | no issue needed: use the sizes above in #121 |
| Glass for furniture parts | display cabinet, shower screen, wine cooler | not filed (cap reached, 2026-12-26); before the display cabinet |
| Arc lamp | needs tilted parts and a footprint that lets a sofa under it | not filed; low priority |
| Sofa bed, open depth | the floor it needs when open | not filed (cap reached); after #119 |
| Chaise longue, serving trolley | the first is an armless sofa; the second is less common | not filed; low priority |

Order to file when slots open: TV, radiator (with the air conditioner), curtains with blinds, picture, glass and fixed colours for furniture parts, display cabinet, potted plant, then the sofa options above.

## Sources

- Eleventh pass, pictures: [IKEA RÖDALM 50 × 70](https://www.islas.ikea.es/fuerteventura/es/pd/rodalm-marco-blanco-art-90548929), [IKEA KNOPPÄNG 40 × 50](https://www.islas.ikea.es/elhierro/es/pd/knoppang-marco-40x50cm-blanco-art-40427294), [IKEA KNOPPÄNG 50 × 70](https://www.ikea.com/mx/en/p/knoppaeng-frame-white-80427305), [IKEA LOMVIKEN 61 × 91](https://www.islas.ikea.es/grancanaria/es/pd/lomviken-marco-negro-art-30286770), [Leroy Merlin canvas 80 × 120](https://www.leroymerlin.es/productos/canva-decorativa-flores-tulipan-1767-80x120-cm-75618199.html), [Leroy Merlin canvas 70 × 100](https://www.leroymerlin.es/productos/canva-decorativa-palmeras-70x100-cm-multicolor-92288111.html), [Leroy Merlin canvas 90 × 90](https://www.leroymerlin.es/productos/canva-decorativa-casas-blancas-90x90-cm-88911051.html), [Leroy Merlin 60 × 150](https://www.leroymerlin.es/productos/cuadro-decorativo-andromeda-60x150-cm-95933068.html)
- Eleventh pass, hanging heights: [idealista](https://www.idealista.com/news/etiquetas/colgar-cuadros), [Extra](https://www.extra.ec/noticia/buena-vida/altura-colgar-cuadro-guia-transformar-espacio-fallar-161218.html), [Hola](https://www.hola.com/decoracion/20260510895345/si-las-paredes-hablaran-el-arte-de-colgar-cuadros/)
- Eleventh pass, round mirrors: [Leroy Merlin Ø 51](https://www.leroymerlin.es/productos/espejo-enmarcado-de-pared-redondo-circle-metal-negro-mate-inspire-de-51-cm-de-diametro-87762965.html), [Leroy Merlin Ø 60](https://www.leroymerlin.es/productos/espejo-de-pared-redondo-con-marco-de-aluminio-negro-de-60-cm-lolahome-94167633.html), [Leroy Merlin Ø 70](https://www.leroymerlin.es/productos/espejo-redondo-de-pared-70-cm-con-marco-fino-de-aluminio-negro-trasera-mdf-y-colgador-montado-75649466.html), [Leroy Merlin Ø 81](https://www.leroymerlin.es/productos/espejo-enmarcado-de-pared-redondo-focale-metal-negro-mate-inspire-de-81-cm-de-diametro-84466759.html)
- Tenth pass, curtain brackets: [Leroy Merlin fixed 9.2](https://www.leroymerlin.es/productos/1-soporte-a-pared-para-barra-diametro-28-mm-design-inspire-aluminio-cromo-mate-niquelado-fijo-9-2-cm-82549732.html), [Leroy Merlin extendable 11.5–16](https://www.leroymerlin.es/productos/1-soporte-a-pared-para-barra-diametro-28-mm-design-inspire-aluminio-cromo-mate-niquelado-extensible-11-5-16-cm-82549634.html), [Leroy Merlin double 13.5–27](https://www.leroymerlin.es/productos/decoracion/barras-de-cortina-rieles-y-portavisillos/soporte-de-barra/soporte-doble-extensible-135-270-d28-cromo-mate-inspire-82550641.html), [Leroy Merlin double for two 2 cm poles](https://www.leroymerlin.es/productos/soporte-doble-para-barra-20-mm-blanco-17900043.html)
- Tenth pass, drawn-back width: [Pentagrama wave curtain sheet](https://institucional.persianaspentagrama.com/wp-content/uploads/2023/08/ficha-cortina-zig-zag.pdf)
- Tenth pass, blind tubes: [Leroy Merlin Blindecor, 3.8 tube](https://www.leroymerlin.es/productos/blindecor-estor-enrollable-translucido-liso-blanco-roto-135-x-165-cm-ancho-x-alto-corte-a-medida-tubo-de-38-mm-90784150.html), [Leroy Merlin Shantung 135 × 190](https://www.leroymerlin.es/productos/estor-enrollable-shantung-blanco-de-135x190cm-93390288.html)
- Ninth pass, plants: [Leroy Merlin monstera 150](https://www.leroymerlin.es/productos/planta-artificial-monstera-de-150-cm-de-altura-en-maceta-de-20-cm-85384835.html), [Leroy Merlin 150 × 60](https://www.leroymerlin.es/productos/planta-artificial-en-maceta-de-plastico-de-150x60cm-96328215.html), [Leroy Merlin bird of paradise 150](https://www.leroymerlin.es/productos/arbol-artificial-ave-paraiso-de-150-cm-de-altura-en-maceta-de-18-cm-84257389.html), [Leroy Merlin strelitzia 110–120](https://www.leroymerlin.es/productos/planta-verde-strelitzia-nicolai-110-120-cm-en-maceta-de-24-cm-86326558.html), [Leroy Merlin olive 183](https://www.leroymerlin.es/productos/planta-artificial-olivo-oriental-verde-183-cm-93107137.html), [IKEA FEJKA ficus lira](https://www.ikea.com/mx/es/p/fejka-planta-artificial-int-ext-ficus-lira-80568890), [IKEA FEJKA monstera](https://www.ikea.com/cl/es/p/fejka-planta-artificial-interior-exterior-monstera-40395288), [El Corte Inglés sansevieria](https://www.elcorteingles.es/hogar/A49617741-planta-artificial-de-sansieveria-con-maceta-el-corte-ingles/), [Paris.cl palm 150 × 90](https://www.paris.cl/planta-artificial-palmera-150-cm-verde-MKYROYNNNZ.html)
- Ninth pass, pots: [El Corte Inglés Laos 35.5 × 38.5](https://www.elcorteingles.es/hogar/A39591465-macetero-de-bambu-con-patas-laos-el-corte-ingles/), [Cofan Ø 33](https://www.cofan.es/images/content/FichasTecnicas/ftpFichaTecnica14358.pdf), [Liverpool Ø 32](https://www.liverpool.com.mx/tienda/pdp/maceta-con-base-de-madera/1192734912)
- Eighth pass, TVs: [ielectro 43" with feet spread](https://www.ielectro.es/blog/cuanto-mide-un-televisor-de-43-pulgadas-en-centimetros), [PcComponentes Xiaomi 65"](https://www.pccomponentes.com/xiaomi-a-pro-2025-65-qled-ultrahd-4k-dolby-atmos-google-tv)
- Eighth pass, soundbars: [Philips TAB6405](https://www.documents.philips.com/assets/20250630/0c0226c59424441ca5ecb30c00db51a8.pdf), [TCL A65K](https://www.powerplanetonline.com/es/tcl-3-1-2-canales-a65k-titanio), [LG SQC4R](https://www.lg.com/es/altavoces/barras-de-sonido/sqc4r/), [Panasonic SC-HTB600](https://www.panasonic.com/es/consumer/audio-y-video/barras-de-sonido/sc-htb600.html)
- Eighth pass, radiators and curtains: [Autosolar 10 sections](https://autosolar.es/radiadores-de-agua/radiador-10-elementos-de-aluminio-910w), [Autosolar vertical radiator sheet](https://cdn.autosolar.es/pdf/fichas-tecnicas/ficha-tecnica-radiador-vertical-aluminio-210w-blanco-1-elemento.pdf), [Omni curtain size calculator](https://www.omnicalculator.com/es/vida-cotidiana/calculadora-de-tamano-de-cortinas), [Hacé Cuentas curtain calculator](https://hacecuentas.com/calculadora-cortina-medida-ventana-tamano)

- IKEA coffee tables: [LACK](https://www.islas.ikea.es/mallorca/es/pd/lack-mesa-de-centro-blanco-art-80449901), [VITTSJÖ](https://www.islas.ikea.es/lagomera/es/pd/vittsjo-mesa-de-centro-beige-claro-art-30604348), [STOCKHOLM](https://www.islas.ikea.es/lagomera/es/pd/stockholm-mesa-de-centro-art-70239710)
- Leroy Merlin TV units: [160 × 55 × 40](https://www.leroymerlin.es/productos/mueble-de-tv-oslo-color-roble-gold-de-160x55x40-cm-85174089.html), [200 wide](https://www.leroymerlin.es/productos/mueble-de-salon-tv-belus-blanco-brillo-roble-46x200x41-cm-altox-anchoxfondo-83403731.html), [130 wide](https://www.leroymerlin.es/productos/mueble-de-television-con-2-puertas-madera-y-blanco-36x130x40-cm-83960363.html), [layout ideas](https://www.leroymerlin.es/ideas-y-consejos/estancias/inspiracion-para-salon/ordena-tu-salon-a-tu-gusto.html)
- Sideboards: [Carrefour 180 × 40 × 78](https://www.carrefour.es/aparador-nogal-angel-cerda-3293-180x40x78/8435631044895/p), [Sklum 160 × 45](https://www.sklum.com/es/comprar-aparadores/182805-aparador-160x45-cm-en-mdf-alazne.html), [El Corte Inglés 90](https://www.elcorteingles.es/hogar/A35164289-aparador-90-cm-home-el-corte-ingles)
- Poufs: [Leroy Merlin 38 cm cube](https://www.leroymerlin.es/productos/puff-decorativo-poliester-cuadrado-terciopelo-beige-38x38x38cm-83431164.html), [Sklum round storage Ø 70](https://www.sklum.com/es/comprar-puffs/195221-puff-redondo-con-almacenaje-tapizado-o70-cm-cleo.html), [Carrefour footstool](https://www.carrefour.es/producto-hogar-lsf14gyz/6955880324422/p)
- Side tables: [Carrefour 38 × 38 × 42](https://www.carrefour.es/mesa-auxiliar-beige-latte-38x38x42cm/3560231135355/p), [Sklum Ø 45](https://www.sklum.com/es/comprar-mesas-bajas-y-auxiliares/174282-mesa-auxiliar-redonda-en-hierro-y-mimbre-sintetico-o45-cm-acapulco.html)
- Sofas and sofa beds: [Sklum sofa size guide](https://www.sklum.com/blog/como-elegir-un-sofa/), [El Corte Inglés 2-seat](https://www.elcorteingles.es/hogar/A30353587-sofa-de-2-plazas-arlington-room-el-corte-ingles), [IKEA VRETSTORP](https://www.islas.ikea.es/ibiza/es/pd/vretstorp-sofa-cama-3-plazas-beige-claro-spr-79491236), [IKEA LYCKSELE](https://www.islas.ikea.es/elhierro/es/pd/lycksele-murbo-sofa-cama-de-2-plazas-natural-spr-49387019)
- TVs: [LG 55" spec sheet](https://www.lg.com/cl/televisores/lg-55LF5950), [PcComponentes size guide](https://www.pccomponentes.com/medidas-televisores-pulgadas-y-centimetros), [LG how to measure](https://www.lg.com/mx/lg-experience/how-to-measure-and-read-tv-sizes/)
- Recliners: [Carrefour brown fabric](https://www.carrefour.es/sillon-reclinable-de-tela-marron/2008761748108/p), [Carrefour cream fabric](https://www.carrefour.es/sillon-reclinable-de-tela-crema/2163001805093/p), [Carrefour electric](https://www.carrefour.es/sillon-reclinable-electrico-de-tela-gris-oscuro/2221117665991/p), [El Corte Inglés Bonnie](https://www.elcorteingles.es/hogar/A54921357-sillon-relax-manual-bonnie/), [IKEA MUREN](https://www.ikea.com/mx/es/p/muren-sillon-reclinable-remmarn-gris-oscuro-80438554)
- Display cabinets: [IKEA HEMNES with drawers](https://www.islas.ikea.es/menorca/es/pd/hemnes-vitrina-con-cajones-marron-claro-art-50413507), [IKEA HEMNES 270](https://www.islas.ikea.es/lagomera/es/pd/hemnes-mueble-salon-blanco-tinte-marron-claro-spr-79649982), [IKEA BRIMNES](https://www.ikea.com/es/gl/p/brimnes-vitrina-branco-90409872), [Leroy Merlin glass cabinet](https://www.leroymerlin.es/productos/vitrina-de-exposicion-de-vidrio-mueble-de-almacenamiento-con-4-estantes-y-2-puertas-164-3-x-80-5-x-36-3-cm-salon-despacho-blanco-99320815.html), [Sklum PT](https://www.sklum.com/pt/comprar-vitrines/226093-vitrine-em-mdf-e-vidro-temperado-walia.html)
- Wall shelves: [Leroy Merlin acacia 40 × 20](https://www.leroymerlin.es/productos/estante-pared-estanteria-pared-estante-flotante-rectangular-madera-acacia-borde-vivo-40x20x2-5-cm-cfw36625-93135487.html), [Spaceo U shelf 60](https://www.leroymerlin.es/productos/estante-mural-en-u-spaceo-en-color-roble-de-60x10x4-5-cm-y-carga-max-de-5-kg-91271641.html), [Leroy Merlin PT cube unit](https://www.leroymerlin.pt/produtos/estante-de-parede-4-cubos-bege-36-x-31-7-x-139-3-cm-spaceo-kub-82010822.html)
- Third pass, curtains: [Leroy Merlin eyelet 140 × 270](https://www.leroymerlin.es/productos/cortina-ollaos-rene-poliester-jacquard-de-140x270cm-liso-beig-84266115.html), [IKEA curtain advice](https://www.islas.ikea.es/informacion/consejos-de-compra-online/controla-la-luz-y-decora-tu-espacio-con-cortinas), [Omni curtain size calculator](https://www.omnicalculator.com/es/vida-cotidiana/calculadora-de-tamano-de-cortinas)
- Third pass, consoles: [Carrefour 110 × 30 × 75](https://www.carrefour.es/mesa-consola-madera-maciza-reciclada-110x30x75-cm/2352781352785/p), [Sklum 120 × 35](https://www.sklum.com/es/comprar-recibidores-y-consolas/222248-consola-recibidor-120x35-cm-en-madera-de-acacia-y-acero-inoxidable-altrex.html?id_c=790962), [Leroy Merlin acacia 80 × 30](https://www.leroymerlin.es/productos/consola-acacia-de-madera-80x30-cm-93176723.html)
- Third pass, cube shelving: [IKEA KALLAX 77 × 147](https://www.islas.ikea.es/lagomera/es/pd/kallax-estanteria-blanco-art-80275887), [IKEA KALLAX 147 × 147](https://www.islas.ikea.es/elhierro/es/pd/kallax-estanteria-art-00324518)
- Third pass, plants: [IKEA Pachira 150, pot Ø 27](https://www.ikea.com/es/gl/p/pachira-aquatica-planta-pachira-00118523), [IKEA coconut palm 150, pot Ø 19](https://www.ikea.com/es/ca/p/cocos-nucifera-planta-cocoter-20167485), [Leroy Merlin monstera 150](https://www.leroymerlin.es/productos/planta-artificial-monstera-de-150-cm-de-altura-en-maceta-de-20-cm-85384835.html), [Carrefour ficus 150](https://www.carrefour.es/ficus-artificial-150-cm/8435240996493/p)
- Third pass, wood stoves: [Leroy Merlin Panadero Onix](https://www.leroymerlin.es/productos/estufa-de-lena-panadero-onix-7-1kw-81973212.html), [Leroy Merlin Joyma Jaén with oven](https://www.leroymerlin.es/productos/estufa-de-lena-con-horno-joyma-jaen-16631076.html), [Leroy Merlin Supra Chloe](https://www.leroymerlin.es/productos/estufa-de-lena-supra-chloe-piedra-6kw-71434825.html), [Leroy Merlin Tigre](https://www.leroymerlin.es/productos/estufa-de-lena-tigre-ecodesign-de-7-47kw-84988228.html)
- Third pass, wall mirrors: [Leroy Merlin round 60](https://www.leroymerlin.es/productos/espejo-enmarcado-de-pared-redondo-trento-mdf-marron-satinado-de-60-cm-de-diametro-apto-para-banos-90892079.html), [Leroy Merlin round 80](https://www.leroymerlin.es/productos/espejo-de-pared-redondo-con-marco-de-aluminio-negro-de-80-cm-lolahome-94167631.html), [Leroy Merlin rectangular 52 × 152](https://www.leroymerlin.es/productos/espejo-enmarcado-de-pared-rectangular-pierre-mdf-roble-mate-de-52-x-152-cm-81926166.html)
- Rugs: [Leroy Merlin 160 × 230](https://www.leroymerlin.es/productos/vounot-alfombra-moderna-para-salon-160x230-cm-crema-96512095.html), [Leroy Merlin 200 × 290](https://www.leroymerlin.es/productos/rugura-alfombra-salon-moderna-unicolor-lavable-antideslizante-pelo-corto-y-suave-200x290cm-beige-94310273.html)
- Fourth pass, radiators and air conditioning: [Leroy Merlin 10 sections 80 × 55.6 × 9.7](https://www.leroymerlin.es/productos/radiador-de-agua-equation-50-10-elementos-82313241.html), [Leroy Merlin 65.6 high](https://www.leroymerlin.es/productos/radiador-de-agua-equation-equation-60-10-elementos-82313247.html), [Leroy Merlin 42 high](https://www.leroymerlin.es/productos/radiador-de-agua-baxi-dubal-45-10-elementos-82424842.html), [LG indoor unit 83.7 × 30.8 × 18.9](https://www.lg.com/mx/aire-acondicionado/multisplit/a3uq34gfab/)
- Fourth pass, roller blinds: [Leroy Merlin 135 × 190](https://www.leroymerlin.es/productos/estor-enrollable-noche-dia-blanco-de-135x190cm-93390272.html), [Leroy Merlin 160 × 180](https://www.leroymerlin.es/productos/estores-noche-y-dia-estor-enrollable-con-doble-tejido-lino-160-x-180-cm-88672500.html), [Leroy Merlin 200 × 250](https://www.leroymerlin.es/productos/estor-enrollable-noche-dia-bolero-de-200x250-poliester-liso-blanco-inspire-con-cadena-84763494.html), [Leroy Merlin 45 × 190](https://www.leroymerlin.es/productos/estor-enrollable-noche-dia-bolero-de-45x190-poliester-liso-blanco-inspire-con-cadena-instalacion-sin-taladrar-84763434.html)
- Fourth pass, fireplaces and pellet stoves: [Leroy Merlin mantel 102 × 30 × 95](https://www.leroymerlin.es/productos/chimenea-electrica-homcom-blanco-102x30x95-cm-metal-85577469.html), [Leroy Merlin wall panel 128 × 55 × 13](https://www.leroymerlin.es/productos/chimenea-electrica-mural-de-suelo-che-515-de-1600w-84843539.html), [Leroy Merlin wall panel 140 × 56 × 11](https://www.leroymerlin.es/productos/chimenea-electrica-purline-che-500-2000-w-negro-19123510.html), [Leroy Merlin wall panel 152 wide](https://www.leroymerlin.es/productos/chimenea-electrica-dimplex-sierra-60-de-49-5x152-4x13-2-cm-84722709.html), [Leroy Merlin stove look](https://www.leroymerlin.es/productos/chimenea-electrica-dimplex-lucia-negra-82235000.html), [Xataka Home pellet stove](https://www.xatakahome.com/seleccion/esta-estufa-pellet-leroy-merlin-calienta-tu-casa-rapidez-ayuda-a-reducir-tu-factura-mejor-150-euros-descuento), [Chollometro pellet stove 43.5 wide](https://www.chollometro.com/ofertas/estufa-de-pellets-watt-con-9-kw-de-potencia-fabricada-en-acero-vendido-y-enviado-por-leroy-merlin-2033428)
- Fourth pass, folding screens: [Carrefour bamboo screens](https://www.carrefour.es/hogar-bambu-biombos-gres-metalalgodon/F-1027Z17mlZ1wpsZpsvaZq28f/c), [ManoMano 6 panels 240 × 170](https://www.manomano.es/p/homcom-biombo-separador-de-ambientes-de-6-paneles-240x170-cm-divisor-de-habitacion-plegable-de-cuerda-de-papel-y-marco-de-madera-decoracion-blanco-229360327), [Leroy Merlin FR 260 × 180](https://www.leroymerlin.fr/produits/paravent-cloison-de-separation-separateur-3-panneaux-anthracite-260x180-cm515839-90583543.html), [Leroy Merlin FR 250 × 200](https://www.leroymerlin.fr/produits/cloison-de-separation-5-panneaux-blanc-250x200-cm-tissu-88917838.html)
- Fourth pass, nesting tables and rocking chairs: [IKEA LACK set](https://www.islas.ikea.es/elhierro/es/pd/lack-mesa-nido-j2-blanco-spr-59442727), [IKEA STOCKHOLM set](https://www.islas.ikea.es/lagomera/es/pd/stockholm-mesa-nido-j2-art-10239713), [IKEA VITTSJÖ set](https://www.islas.ikea.es/lagomera/es/pd/vittsjo-mesa-nido-j2-negro-marron-art-80215332), [JYSK round set Ø50 and Ø40](https://jysk.es/salon/mesas-de-centro/auxiliares/mesas-nido-falsled-o50/40-cristal/roble-juego-de-2), [IKEA POÄNG rocker](https://www.islas.ikea.es/elhierro/es/pd/poang-mecedora-beige-claro-spr-19429266), [Carrefour rocker](https://www.carrefour.es/silla-mecedora-de-tejido-boucle-gris-kaira/3701227207490/p), [ManoMano rocker](https://www.manomano.es/p/silla-mecedora-de-diseo-en-madera-lorens-rocking-44167052)
- Fourth pass, pianos and cat trees: [Yamaha U series](https://mx.yamaha.com/es/musical-instruments/pianos/products/upright-pianos/u-series/specs.html), [Yamaha M series](https://mx.yamaha.com/es/musical-instruments/pianos/products/upright-pianos/m-series/specs.html), [Yamaha U1 TransAcoustic](https://mx.yamaha.com/es/products/musical_instruments/pianos/transacoustic/u1shta/specs.html), [Yamaha digital CVP-905](https://mx.yamaha.com/es/musical-instruments/pianos/products/clavinova/cvp-905/specs.html), [MediaMarkt cat tree](https://www.mediamarkt.es/es/product/_arbol-rascador-gatos-d30-663v00gy-pawhut-gris-150460407.html), [MediaMarkt cat tree, second model](https://www.mediamarkt.es/es/product/_arbol-rascador-para-gatos-pawhut-d30-951v00bg-para-gato-beige-173693174.html)
- Fifth pass, chaise sofas: [IKEA ISTABY](https://www.ikea.com/es/gl/p/istaby-sofa-3-prazas-con-chaiselongue-esq-tibbleby-beixe-gris-s29509960), [IKEA BOLLSTANÄS](https://www.ikea.com/es/gl/p/bollstanas-sofa-3-prazas-chaiselongue-skiftebo-gris-escuro-00472962), [IKEA BÅRSLÖV sofa bed](https://www.islas.ikea.es/elhierro/es/pd/barslov-sofa-cama-3-chaiselongue-beis-gris-art-80541594), [Leroy Merlin PT Pau sofa bed](https://www.leroymerlin.pt/produtos/sofa-cama-chaise-longue-pau-215cm-cinza-91305014.html), [Sklum PT size guide](https://www.sklum.com/blog/pt/guia-medidas-de-sofa-2-3-4-e-5-lugares/)
- Fifth pass, corner and modular sofas: [IKEA VIMLE corner](https://www.ikea.com/es/es/p/vimle-sofa-rinconera-4-plazas-s39434361/), [IKEA SÖDERHAMN open end](https://www.ikea.com/es/es/p/soderhamn-sofa-rinconera-4-plazas-s29430622/), [IKEA HYLTARP corner](https://www.ikea.com/es/es/p/hyltarp-sofa-rinconera-4-plazas-tallmyra-blanco-negro-s29514853/), [IKEA KIVIK corner](https://www.ikea.com/es/es/p/kivik-sofa-esquinero-4-plazas-gunnared-marron-rosa-claro-s39484737/), [Carrefour sofas](https://www.carrefour.es/hogar-algodon-sofas-sillones-y-divanes/F-1027Z18b2Z12o1/c), [IKEA VIMLE module guide](https://www.ikea.com/cl/es/files/pdf/44/4a/444afe5a/vimle_spanish.pdf), [IKEA SÖDERHAMN corner module](https://www.ikea.com/cl/es/p/soederhamn-estructura-modulo-sofa-esquinero-50223885)
- Fifth pass, click-clack sofa beds: [Carrefour cream](https://www.carrefour.es/sofa-cama-de-tela-color-crema/2177784665584/p), [Carrefour 2 seats, grey](https://www.carrefour.es/sofa-cama-de-2-plazas-tela-gris-claro/2404732869016/p)
- Fifth pass, wall units: [IKEA BESTÅ and LACK 240](https://www.ikea.com/cl/es/p/besta-lack-rack-de-tv-blanco-s99398685), [MediaMarkt Vinter 260](https://www.mediamarkt.es/es/product/_mueble-de-tv-vinter-duehome-blanco-roble-170635167.html), [El Corte Inglés Qubic 303](https://www.elcorteingles.es/hogar/A40163183-mueble-de-salon-qubic-20-4-el-corte-ingles), [El Corte Inglés Time 341](https://www.elcorteingles.es/hogar/A34840130-mueble-de-salon-con-vitrina-341-cm-time-el-corte-ingles), [Livanhome Luka 220](https://www.livanhome.com/products/mueble-salon-luka-blanco-y-nordic-ancho-220-cm)
- Fifth pass, pictures, soundbars and air conditioning: [IKEA RIBBA](https://www.ikea.com/my/en/p/ribba-frame-white-50301623), [Leroy Merlin canvas 120 × 80](https://www.leroymerlin.es/productos/impresion-en-lienzo-abstracto-estilo-loft-beige-moderno-120-x-80-cm-xxl-decoracion-de-pared-93997138.html), [Sklum canvas 100 × 120](https://www.sklum.com/es/comprar-cuadros-decorativos/182674-cuadro-decorativo-100x120-cm-pintado-a-mano-sobre-lienzo-mivex.html?id_c=456334), [LG soundbar SP7](https://www.lg.com/cl/audio/soundbars/sp7), [Marshall Heston 60](https://www.marshall.com/us/es/product/heston-60), [PcComponentes Nilait soundbar](https://www.pccomponentes.com/nilait-harmony-sound-bar-barra-de-sonido-con-subwoofer-200w-dolby-atmos-521), [Daitsu split](https://www.pccomponentes.com/aire-acondicionado-split-1x1-daitsu-ds-12kz-3027-frigorias-a-bomba-de-calor-mando-a-distancia), [Daikin split](https://autosolar.es/aire-acondicionado-split/aire-acondicionado-split-35kw-daikin), [Obramat Mitsubishi split](https://www.obramat.es/aire-acondicionado-wifi-split-4300-frigorias-mitsubishi-global-25055302.html)
- Sixth pass, TVs: [Samsung 32"](https://www.samsung.com/es/tvs/full-hd-tv/m5525-32-inch-full-hd-smart-tv-ue32m5525akxxc), [LG 32"](https://www.lg.com/cl/televisores/lg-32LK500BPSA), [LG 43"](https://www.lg.com/cl/business/commercial-tv/43ut640s0sa), [LG 43", feet](https://www.lg.com/mx/televisores/lg-43un7100pua), [Samsung 65"](https://www.milar.es/televisor-samsung-tu65m72hauxxc.html), [LG 65"](https://www.lg.com/co/tv-y-barras-de-sonido/smart-tv/65uq8050psb/), [Xiaomi 65"](https://www.mi.com/cl/product/xiaomi-tv-a-65-2026/specs/), [LG 75"](https://www.lg.com/cl/tvs-y-soundbars/smart-tvs/75um7100psa/), [Panasonic 75"](https://www.panasonic.com/es/consumer/televisores/tv-led/tv-75w95beg.html)
- Sixth pass, radiators and air conditioning: [Obramat 500 W](https://www.obramat.es/productos/emisor-termico-fluido-500w-hjm-ecd2-10801063.html), [MediaMarkt Haverland 1000 W](https://www.mediamarkt.es/es/product/_emisor-termico-medusa-10-haverland-blanco-120532727.html), [Obramat Inerzia 1500 W](https://www.obramat.es/productos/emisor-termico-fluido-1500w-inerzia-ion-25137903.html), [Obramat HJM 1500 W](https://www.obramat.es/productos/emisor-termico-fluido-1500w-hjm-ecd2-10801105.html), [Leroy Merlin PT vertical 180 × 50](https://www.leroymerlin.pt/produtos/radiador-cicsa-diva-vertical-1800-500-cinzento-antracite-82278846.html), [Leroy Merlin vertical 180 × 30](https://www.leroymerlin.es/productos/emke-radiador-de-agua-caliente-de-acero-180-x-30-cm-627-w-radiador-de-panel-simple-conexion-central-blanco-89508689.html), [Leroy Merlin vertical, 5 sections](https://www.leroymerlin.es/productos/radiador-de-agua-vertical-prodige-1800-superior-5-elementos-para-7-9-m2-35964180.html), [LG installation](https://www.lg.com/mx/soporte/instala-tu-producto/aire-acondicionado/), [Midea installation](https://www.midea.com/pe/blog/ver-todas/tips/instalacion-de-aire-acondicionado)
- Sixth pass, curtain poles: [IKEA pole guide](https://www.ikea.com/es/en/files/pdf/e6/d8/e6d8d526/betydlig_racka_hugad_buying_guide_a4_editado-es.pdf), [Leroy Merlin how to fit a pole](https://www.leroymerlin.es/ideas-y-consejos/paso-a-paso/como-instalar-una-barra-de-cortina.html)
- Sixth pass, seats and trolleys: [IKEA KIVIK chaise](https://www.islas.ikea.es/lapalma/es/pd/kivik-chaiselongue-spr-09482886), [IKEA SÖDERHAMN chaise](https://www.islas.ikea.es/menorca/es/pd/soderhamn-chaiselongue-azul-grisaceo-oscuro-spr-79621695), [IKEA VIMLE chaise](https://www.islas.ikea.es/menorca/es/pd/vimle-chaiselongue-gris-spr-99399897), [IKEA STRANDMON](https://www.ikea.com/mx/es/p/strandmon-sillon-orejero-grann-bomstad-cafe-oscuro-20494637), [Carrefour wingback](https://www.carrefour.es/sillon-butaca-orejero-lisboa-turquesa/8435660002040/p), [Carrefour trolleys](https://www.carrefour.es/hogar--carritos-camarera/F-1027Z10bwZ1jof/c), [Leroy Merlin folding trolley](https://www.leroymerlin.es/productos/carrito-de-cocina-plegable-con-ruedas-wenko-nogal-16341122.html)
- Seventh pass, floor lamps: [Sklum Lomira arc](https://www.sklum.com/es/comprar-lamparas-de-pie/192106-lampara-de-pie-en-hierro-lomira.html), [ManoMano HOMCOM arc](https://www.manomano.es/p/homcom-lampara-de-pie-arco-moderna-40-w-para-bombilla-e27-con-altura-y-longitud-ajustable-interruptor-de-pie-para-salon-dormitorio-dorado-89028273), [La Redoute arc](https://www.laredoute.es/ppdp/prod-350271087.aspx), [El Corte Inglés tripod](https://www.elcorteingles.es/hogar/A33343190-lampara-de-pie-de-madera-jacob-el-corte-ingles/), [Kave Home tripod](https://kavehome.com/at/en/p/iguazu-floor-lamp-in-solid-pine-wood), [MediaMarkt tripod](https://www.mediamarkt.es/es/product/_lampara-de-pie-inteligente-homcom-b31-095v90gy-no-156983128.html)
- Seventh pass, table and ceiling lamps: [El Corte Inglés Cynara](https://www.elcorteingles.es/hogar/A44509466-lampara-de-mesa-cynara-el-corte-ingles), [El Corte Inglés Yuca](https://www.elcorteingles.es/hogar/A46344732-lampara-de-mesa-de-ceramica-yuca-el-corte-ingles), [El Corte Inglés Sandalo](https://www.elcorteingles.es/hogar/A46171109-lampara-de-mesa-sandalo-el-corte-ingles), [Liverpool, shade proportions](https://www.liverpool.com.mx/tienda/pdp/l%C3%A1mpara-de-mesa-incandescente-y-led-cersei/1174476144), [IKEA pendant](https://www.islas.ikea.es/grancanaria/es/pd/stockholm-2025-lampara-de-techo-art-90585950), [Carrefour pendant Ø 27.5](https://www.carrefour.es/lampara-colgante-savio-beige-d275cm/3560233559692/p), [Leroy Merlin ceiling light Ø 50](https://www.leroymerlin.es/productos/plafon-led-de-techo-redondo-49-5-cm-blanco-zero-mantra-color-luz-5000k-3800-lm-81866733.html), [Leroy Merlin ceiling light Ø 31.5](https://www.leroymerlin.es/productos/plafon-led-redondo-blanco-forlight-2530-lm-color-de-luz-de-calida-a-fria-cct-3000k-6500k-31-5-cm-ip20-88539961.html), [Leroy Merlin ceiling light Ø 38](https://www.leroymerlin.es/productos/plafon-led-redondo-blanco-eros-pantalla-bronce-2450-lm-blanco-neutro-4000k-38-cm-ip20-82393252.html)
- Seventh pass, sofa beds: [Si-divani Vedra](https://www.si-divani.com/products/sofa-cama-apertura-italiana-modelo-vedra), [Colchón Exprés Kata](https://www.colchonexpres.com/sofa-cama-moderno-kata-apertura-italiana.html), [Wallapop listing, open depth](https://es.wallapop.com/item/sofa-cama-italiano-simon-1278290167), [IKEA FRIHETEN](https://www.islas.ikea.es/fuerteventura/es/pd/friheten-sofa-cama-3-plazas-gris-claro-art-60551225), [IKEA VRETSTORP](https://www.islas.ikea.es/lapalma/es/pd/vretstorp-sofa-cama-3-plazas-gris-oscuro-spr-29491248), [IKEA SÖDERHAMN sofa bed module](https://www.islas.ikea.es/menorca/es/pd/soderhamn-modulo-de-sofa-cama-de-3-plazas-beige-claro-spr-49634152)
- Seventh pass, display cabinets, stoves and blinds: [ManoMano Dmora 40 × 30 × 180](https://www.manomano.es/p/dmora-vitrina-vladimiro-aparador-1-puerta-con-baldas-de-cristal-mueble-de-salon-polivalente-100-made-in-italy-cm-40x30h180-antracita-73325563), [Sodimac one door](https://www.sodimac.cl/sodimac-cl/articulo/110590481/vitrina-1-puerta-amber-cafe-negro/110590482), [El Corte Inglés Limoux](https://www.elcorteingles.es/hogar/A44432892-vitrina-con-2-cajones-limoux-el-corte-ingles), [Leroy Merlin pellet stove manual](https://assets.leroymerlin.es/is/content/lmes/82836031-0200m-es/estufa-pellet-orphee-6-blanc.pdf), [Merca2, measuring blinds](https://www.merca2.es/2022/12/27/como-medir-estores-1184235/)
