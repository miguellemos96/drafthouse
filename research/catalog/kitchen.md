# Kitchen

Researched 2026-12-19; second pass 2026-12-20; third pass 2026-12-21 (under-counter fridges, wine coolers, chest freezers, pantry cabinets); fourth pass 2026-12-23 (boilers, water heaters, hood types, taps, bins, worktop appliances); fifth pass 2026-12-26 (front heights, drawer stacks, handles, hob sizes, breakfast bars, mini kitchens); sixth pass 2026-12-29 (worktop as part of the base unit, wall units, inset sinks); seventh pass 2027-01-02 (corner units, tall units and dishwasher ready to file). Sizes are width × depth × height in cm, from product pages and spec sheets of IKEA, Leroy Merlin, Obramat, El Corte Inglés, MediaMarkt and appliance makers (see Sources). Typical market ranges, not a standard.

## What the app has

From `src/model/templates.ts` and "Items" in `docs/spec.md`:

- `hob` (60 × 52 × 5, on an item): slab with four burner discs.
- `oven` (60 × 57 × 60): body with a dark door.
- `cooker-hood` (60 × 50 × 90, wall): canopy and chimney.
- `fridge` (60 × 65 × 185): body with two doors.
- `washer` (60 × 60 × 85): body with a round door.
- `sink` (60 × 45 × 85): a bathroom basin on a pedestal.
- `box`: the only thing a hob can stand on today.

**The biggest gap: no kitchen units.** There is no base unit, worktop, wall unit or tall unit, so a user can't lay out a kitchen run; the hob and oven have nothing to sit in. Also missing: a kitchen sink, a dishwasher, a microwave, a freestanding cooker and an island. No open or closed issue covers any of these (#29 added the appliances above).

## Kinds, sizes and parts

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Base unit | doors (1 or 2) or a stack of 2–4 drawers; carcass on a recessed plinth (kick board); flat slab, shaker (framed) or handleless (finger groove at the top) fronts | 15–120 × 58–62 × 80 carcass + 8–15 plinth; standard widths 30, 40, 45, 60, 80, 90 | 60 × 60 × 88 (no worktop) | carcass, plinth set back 5–7, door or drawer fronts, handles |
| Worktop | one slab on top of base units; overhangs the fronts by 2–4 | any length × 60–65 × 2.8–4 thick; top at 88–92 | 120 × 62 × 3.8 | slab |
| Wall unit | doors on a carcass hung on the wall; underside 50–60 above the worktop | 30–120 × 30–37 × 38–102 (common: 40, 60, 77, 80, 100 high) | 60 × 35 × 77 | carcass, 1 or 2 doors, handles |
| Wall unit for a hood | short unit that houses an integrated hood | 60–90 × 30–37 × 38–60 | 60 × 35 × 40 | carcass, door |
| Tall unit | full-height carcass: pantry with doors, or with an opening for an oven and a microwave | 40–60 × 58–62 × 200–228 (carcass 200 or 220 on a plinth) | 60 × 60 × 208 | carcass, plinth, doors, optional appliance openings |
| Kitchen sink | inset bowl in the worktop; one bowl with a drainer, two bowls, or one bowl; steel, resin or granite | 45–116 × 44–51 × 18–20 deep bowl; fits base units of 45–90 | 80 × 50 × 19 | rim, bowl(s), drainer, tap |
| Dishwasher | freestanding (own top and front) or integrated (behind a unit door, flush with the run); slimline 45 | 45 or 60 × 55–60 × 82–87 | 60 × 58 × 85 | body, door, control strip (freestanding) |
| Microwave | freestanding on the worktop, or built into a wall or tall unit | 44–52 × 33–40 × 26–31 freestanding; built-in 59.5 × 32–40 × 38 | 48 × 36 × 28 | body, door with window, control panel |
| Freestanding cooker | hob on top of an oven, one appliance; gas or electric; rustic style has a raised back | 50–60 × 60 × 85 (90 for 90-wide range) | 60 × 60 × 85 | body, hob top with burners, oven door, knob strip |
| American fridge | two side-by-side doors, often a water dispenser | 90–92 × 70–77 × 177–180 | 91 × 72 × 178 | body, two tall doors, handles |
| Kitchen island | base units on all sides or a cart, with a worktop that overhangs one side for stools | 77–180 × 77–100 × 90 | 126 × 79 × 90 | base, worktop, overhang |
| Kitchen trolley | small open-shelf cart on castors | 35–60 × 28–45 × 78–90 | 35 × 45 × 78 | frame, 3 shelves, castors |

Rules of thumb that matter for the plan:

- Worktop top at 88–92; bar stools for it have a 60–66 seat (see #153).
- Base units 60 deep, wall units 30–37 deep: wall units must not clash with the head of someone at the worktop.
- Leave 50–60 between worktop and wall units; 65–75 between hob and hood.
- Leave 100–120 between a run and an island or the opposite run, so doors and the dishwasher can open.
- The worktop overhangs base unit fronts by 2–4 and is one long slab across units: in the app, draw it as part of each unit (see the sixth pass).

## Gaps and what was filed

Nothing filed this round: catalog issues are at the cap of 5 (#147, #148, #149, #150, #153).

| Gap | Why it matters | Next |
|---|---|---|
| Base unit (doors or drawers, with plinth) | every kitchen is a run of them; the hob, sink and oven need something to sit in | file first when a slot opens |
| Worktop | the surface that ties the run together and carries the hob and sink | file with or right after the base unit; `on-item` mount already exists for the hob |
| Wall unit | the second row of every kitchen; a wall-mount template like the cooker hood | file third |
| Kitchen sink (inset in a worktop) | the current `sink` is a bathroom pedestal basin; it reads wrong in a kitchen | a style of `sink` or its own template, mounted on an item |
| Dishwasher | in most kitchens; same box as the washer, with a flat door | small; may fit as a style of `washer` |
| Tall unit, microwave, freestanding cooker, American fridge | common but fewer per kitchen; the fridge is a style of `fridge` | later |
| Island, trolley | an island is base units plus an overhanging top; needs the base unit first | later, after the base unit |

## Second pass (2026-12-20)

Still no kitchen units in `src/model/templates.ts`; nothing filed (catalog issues at the cap of 5: #147, #148, #149, #150, #153). This pass looked at what a kitchen *run* needs beyond straight units.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Corner base unit (blind) | one door beside a blind section that runs into the corner; the other run butts against the blind part | 106–128 × 58–68 × 77–80 carcass + plinth | 128 × 68 × 88 | carcass, plinth, one door, blind panel |
| Corner wall unit | L-shaped or blind, one door; fills the corner of the wall row | 60–67 × 35 × 77–102 | 67 × 35 × 77 | carcass, door |
| Base unit on visible legs | budget style (IKEA ENHET): lower 75 carcass on 12.5 legs, no kick board, open underneath | 40–80 × 60 × 75 + 12.5 legs | 60 × 60 × 87.5 | carcass, four legs, door or drawer fronts |
| Open wall shelf unit | shelves without doors, often wood; ends a wall row | 30–60 × 35–37 × 38–77 | 60 × 37 × 77 | sides, 2–3 shelves, back |
| Short wall unit | over the fridge or the hood | 40–60 × 35 × 25–40 | 60 × 35 × 38 | carcass, flap door |

What this changes for the plan:

- **Base unit styles:** "plinth" (recessed kick board) and "legs" (visible legs, no kick board) are the two that matter; they set the look of the whole run.
- **Corners:** most L-shaped kitchens use one blind corner base unit and one corner wall unit; drawn as a unit with an extra blind width, not a new shape.
- **Wall unit heights:** short (25–40), standard (77) and tall (102) cover almost every shop; a height measurement with these as presets is enough.
- **Order to file when slots open:** base unit (plinth and legs styles), worktop, wall unit (with heights above), then the corner base unit as a style of the base unit.

## Third pass (2026-12-21)

Still no kitchen units in `src/model/templates.ts`; nothing filed (catalog issues at the cap of 5: #147, #148, #149, #150, #153). This pass looked at appliances and storage that stand apart from the run.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Under-counter fridge | built in under the worktop behind a unit door, or freestanding with its own white or steel front and top | 55–60 × 55–61 × 82–85 | 60 × 60 × 85 | body, one door, optional top |
| Wine cooler | built in under the worktop (45 tall slim or 82 full height); glass door, dark interior with shelves | 30–60 × 55–61 × 45 or 82–88 | 60 × 57 × 82 | body, glass door, shelves, handle |
| Chest freezer | low white box with a lid that lifts at the front; often in a utility room or garage | 77–92 × 54–56 × 84–86 (about 200 l) | 80 × 56 × 85 | body, lid, front kick strip |
| Freestanding pantry cabinet | tall melamine cabinet with two doors and adjustable shelves, or a narrow one-door broom cupboard | 40–109 × 37–42 × 175–180 | 79 × 42 × 180 | carcass, 1–3 doors, shelves, handles |

What this changes for the plan:

- **Under-counter fridge and wine cooler:** same 60 × 60 × 82–85 box as the dishwasher and washer; best as styles of `fridge` (under-counter, glass door) rather than new templates.
- **Chest freezer:** its lid opens upwards, so it needs headroom, not floor space in front; it fits under a window but not under a wall unit.
- **Pantry cabinet:** the same shape as the tall office cabinet in [home-office.md](home-office.md) and a narrow wardrobe; one "tall cabinet with doors" template with widths 40–110 covers all three.
- **Order to file when slots open** is unchanged: base unit, worktop, wall unit, corner base unit; then the fridge styles above.

## Fourth pass (2026-12-23)

Still no kitchen units in `src/model/templates.ts`; nothing filed (catalog issues at the cap of 5: #147, #148, #149, #150, #153). This pass looked at what hangs on kitchen walls besides units, and at what stands on the worktop and floor.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Wall boiler (gas, condensing) | plain white upright box with a small control strip at the bottom | 39–41 × 28–31 × 67–74 | 40 × 30 × 71 | body, control strip |
| Electric water heater (50–100 l) | white upright cylinder on the wall, some hung sideways | 38–45 × 38–48 × 55–75 (50 l), 85–95 (100 l) | 44 × 46 × 75 | cylinder, control panel |
| Island hood | canopy hung from the ceiling over an island, chimney in the middle | 90 × 60 × about 100, adjustable | 90 × 60 × 100 | canopy, centred chimney |
| Built-in or telescopic hood | hidden in a wall unit, only a thin front edge shows | 60 or 90 wide, about 18 high | 60 wide | front strip; the wall unit does the rest |
| Kitchen tap | high curved spout, or a taller sprung "professional" one | 33–53 high, reach 21–29 | 40 high | base, spout, lever |
| Pedal bin | tall round, D-shaped or rectangular; recycling ones have two compartments | 29–48 × 29–40 × 43–70 (25–55 l) | 37 × 38 × 65 | body, lid, pedal |
| Worktop appliances | automatic coffee machine, air fryer, multicooker | 19 × 40 × 32; 28–31 × 30–39 × 31–34; 35 × 37–41 × 37–41 | 30 × 35 × 33 | body, front panel |

Portugal: Leroy Merlin sells the same base unit (60 × 58 × 77) and wall units (30, 40, 60 and 80 wide, 35 deep, 39, 51 or 77 high) as in Spain. New sizes there: a corner base unit of 97, and tall units only 35 deep (45 or 60 × 35 × 215) beside the 58-deep ones.

What this changes for the plan:

- **Boiler and water heater:** they take a wall unit's place in the row, so a kitchen plan without them has space it doesn't really have. A boiler is a plain wall box: one wall-mount template with a box and a cylinder style covers both, and serves bathrooms and utility rooms too.
- **Island hood:** the `cooker-hood` template puts its chimney against the wall. An island hood needs a centred chimney, on the ceiling mount the spec already has: a style of `cooker-hood`.
- **Built-in hood:** no template; it's the hood wall unit in the first table.
- **Tap:** a part of the kitchen sink, not an item of its own.
- **Bin and worktop appliances:** `box` is close enough; an appliance needs a worktop to stand on first.
- **Tall units:** depth has two presets, 35 and 58–60.
- **Order to file when slots open:** base unit, worktop, wall unit, corner base unit, then boiler and water heater, then the fridge styles.

## Fifth pass (2026-12-26)

Still no kitchen units in `src/model/templates.ts`; nothing filed (catalog issues at the cap of 5: #147, #148, #149, #150, #153). This pass collected what the base unit needs to be drawn right, so it is ready to file.

### Fronts follow a grid

| Shop | Step | Front heights | Base carcass | Plinth |
|---|---|---|---|---|
| Leroy Merlin | 12.8 | 12.8, 25.6, 38.4, 51.2, 76.8 | 76.8 (6 steps) | 10 or 15 |
| IKEA | 10 | 10, 20, 40, 80 | 80 (8 steps) | 8 (88 in total) |

- A front is about 0.3 smaller than its nominal size each way (59.7 × 76.5 for a 60 × 76.8 unit) and 1.8 thick. That is the gap between neighbours.
- The front sits in front of the carcass: a 60 deep carcass is 61.6 deep with its front.
- Drawer stacks, as shares of the carcass height (worked out from the front heights above, not quoted by a shop):

| Fronts | Shares, top to bottom |
|---|---|
| 1 door | 1 |
| 2 drawers | 1/2, 1/2 |
| 3 drawers | 1/4, 1/4, 1/2 (IKEA grid) or 1/6, 1/3, 1/2 (Leroy Merlin grid) |
| 4 drawers | 1/8, 1/8, 1/4, 1/2 |
| drawer over a door | 1/4, 3/4 or 1/6, 5/6 (door height is the remainder, not checked in a shop) |

### Other sizes

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Handle | short bar, long bar, or none (handleless) | holes 6.4, 9.6, 12.8, 16 or 32 apart; bar 10–33.5 long, 1–2.5 wide, 2–3.6 out | 14 × 1 × 3 | bar |
| Hob, by width | domino 30 with 2 zones; 60 with 3 or 4; 70, 80 and 90 wide; slim 90 only 35 deep | 60: 59.2 × 52.2 × 5.1; 80: 79–82 × 51–53 | 60 × 52 | glass slab, 2–5 zones |
| Hob with built-in extractor | dark slot in the middle; replaces the hood | 60, 70 or 80 wide; 79–82 × 51–53 × 22 | 80 × 52 | glass slab, zones, centre grille |
| Breakfast bar or peninsula | worktop that sticks out on one side for stools; at worktop height or raised | overhang about 30; top at 90, or 100–115 raised; smallest useful top 90 × 40 | 120 × 40 × 90 | slab, end panel or legs |
| Mini kitchen | one piece with sink and storage; metal frame with a rail above, or a cabinet with fridge and hob | 90–150 × 56–60 × 89 (139 with a rail) | 120 × 60 × 89 | carcass, worktop, sink, optional hob and fridge door |

### What this changes for the plan

- **Hob height:** a real hob is about 5 high, but its cut-out is as deep, so nearly all of it is below the worktop. The app's `hob` stands its full 5 above whatever it is on. Once a worktop exists, about 1 above it would look right.
- **Hob zones:** the template always draws four. 30 wide needs two.
- **Doors:** `modules(width, 50, 1, 2, gap)` in `src/model/toolkit.ts` gives one door up to 60 wide and two from 75, which matches the shops. Drawers never split: one front across the width.
- **Breakfast bar:** no template of its own; a worktop on an end panel. Bar stools for it are #153.
- **Mini kitchen:** low priority; a base unit, worktop and sink make one.
- **Order to file when slots open** is unchanged: base unit, worktop, wall unit, corner base unit, boiler and water heater, fridge styles.

### Base unit, ready to file

Replaced by the version with a worktop in the sixth pass; its parts, fronts, handles and tests still apply.

- **Title:** Draw a kitchen base unit: doors and drawers, on a plinth or legs
- **Sizes:** 30–120 × 58–62 × 85–95 without the worktop; default 60 × 60 × 88.
- **Parts:** carcass; plinth 8–15 high set back 5–7, or four legs 12.5 high; fronts 1.8 thick with 0.3 gaps; a handle on each front.
- **Fronts:** doors (count from the width), 2, 3 or 4 drawers with the shares above, or a drawer over a door.
- **Handles:** across the top of a drawer; upright near the opening edge at the top of a door. Two doors open from the middle.
- **Tests:** front count at 30, 60, 80 and 120 wide; drawer heights add up to the carcass; every part stays inside the size.

## Sixth pass (2026-12-29)

Still no kitchen units in `src/model/templates.ts`; nothing filed (catalog issues at the cap of 5: #147, #148, #149, #150, #153). This pass checked how a worktop, wall unit and inset sink would behave with the app's stacking rules, and it changes the plan: **the base unit should draw its own worktop.**

### Why the worktop can't be a separate item yet

Checked by running `src/model/stacking.ts` with 60 wide units:

| Case | Result |
|---|---|
| 120 × 62 worktop dropped on 60 × 60 units | doesn't fit: an item stands on one base only, and must fit within it |
| 60 × 62 worktop on one 60 × 60 unit | doesn't fit either: the 2 overhang is enough to refuse it |
| Worktop hung on the wall at 88, then a unit dragged under it | the unit jumps on top of the worktop, to 92 |
| Unit with its own worktop (60 × 62 × 92), hob dropped on it | works: the hob stands at 92, and neighbouring units don't clash |

So each unit draws its own slab, the full width of the unit. Slabs of units side by side touch and read as one worktop, as long as their left and right ends are sharp (`box`, not `edged`, which would show a seam). It also makes an island possible: units back to back. A separate worktop, for a breakfast bar or over a washer, needs a new stacking rule first.

### Sizes

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Worktop | thin compact board, standard laminate, thick laminate or solid wood | 180–366 long × 62–65 × 1.3 (compact), 2.6–3 or 3.8 | 62 deep, 3.8 thick | slab |
| Wall unit | plain doors, or glass doors; one door to 60 wide, two from 80 | IKEA: 20–80 × 37 × 40, 60, 80 or 100; 38.8 deep with doors | 60 × 37 × 80 | carcass, doors, handles |
| Horizontal wall unit | two wide fronts, one above the other | not found | none | carcass, 2 fronts |
| Sink, one bowl | set under, level with or on the worktop | 44–56 × 44–48; bowls 40 × 40, 45 × 40 or 50 × 40, 20 deep | 56 × 48 | rim, bowl, tap |
| Sink, bowl and drainer | ribbed drainer beside the bowl | 65 × 50, 78 × 43.5, 79 × 50, 86 × 50 | 80 × 50 | rim, bowl, drainer, tap |
| Sink, two bowls | two equal bowls | 79 × 50, bowls 16 deep | 80 × 50 | rim, 2 bowls, tap |
| Oven unit | open front for the oven, sometimes a drawer under or over it | 60 × 58–62 × 70–88 | 60 × 62 × 92 with worktop | carcass, plinth, worktop, opening |

- **Sink and unit widths:** a 40 bowl needs a 50 unit and a 50 bowl a 60 one. A bowl with a drainer is wider than its unit in real kitchens (65 to 86 wide sinks are sold for units from 45), but in the app it must fit on one unit, so an 80 sink needs an 80 or wider unit.
- **Hanging height:** guides give 45–60 between worktop and wall units, some up to 70. With the worktop at 92, a gap of 50 puts the underside at 142.

### What this changes for the plan

- **Wall unit start height:** a new item starts at elevation 0, wall items included (`newItem`), so a wall unit would first show on the floor. It needs a start elevation of its own; the wall shelf in [home-office.md](home-office.md) needs the same.
- **Sink depth:** an item stands on a surface and never goes into it. Draw the sink as a rim about 1 high with a dark bowl shape on it, plus the tap; the real bowl depth isn't drawn.
- **Oven:** the `oven` template is a floor item 60 high. A unit with a real opening would clash with it, because clashes use the whole box. Draw the oven front as a front style of the base unit instead.
- **Order to file when slots open:** base unit with its worktop, wall unit, kitchen sink, corner base unit, boiler and water heater, fridge styles.

### Ready to file

**Base unit** (replaces the fifth pass version). Title: Draw a kitchen base unit with a worktop: doors, drawers and oven

- **Sizes:** 30–120 × 60–65 × 85–95 with the worktop; default 60 × 62 × 92.
- **Parts:** worktop 3.8 thick over the full width and depth; carcass and fronts under it, set back 2 from its front edge; the plinth or legs, fronts and handles of the fifth pass.
- **Styles:** doors, drawers, drawer over a door, oven (dark door with a control strip and a handle).
- **Tests:** the fifth pass tests, plus: the worktop fills the footprint; its ends are sharp; a 60 × 52 hob fits on a 60 wide unit; two units side by side don't clash.

**Wall unit.** Title: Draw a kitchen wall unit: plain and glass doors

- **Sizes:** 30–120 × 30–40 × 35–105; default 60 × 37 × 80, on the wall with its underside at 142.
- **Parts:** carcass; doors 1.8 thick with 0.3 gaps, counted by `modules` as in the base unit; an upright handle near the bottom of each door, since the unit is above eye level.
- **Glass style:** a frame about 6 wide around a dark, plain pane (the frame width is a drawing choice, not a shop size).
- **Tests:** door count at 40, 60, 80 and 120 wide; every part stays inside the size; a new one starts at 142.

**Kitchen sink.** Title: Draw a kitchen sink: one bowl, bowl with drainer, two bowls

- **Sizes:** 44–86 × 43–51; default 56 × 48 for one bowl, 80 × 50 for the others. The item's height is the tap's, 33–53, default 40.
- **Parts:** rim about 1 high, dark bowl shapes with rounded corners, drainer ribs, tap at the back with a spout and a lever.
- **Tests:** the parts of each style; the default one-bowl sink fits on a 60 wide base unit; every part stays inside the size.
- Blocked by the base unit.

### Not settled

- No shop page gives the worktop overhang. The 2 used here is a 62–63 deep worktop minus a unit that is 60–61.8 deep with its fronts.
- No height found for the upstand at the back of a worktop, so it is left out.

## Seventh pass (2027-01-02)

Still no kitchen units in `src/model/templates.ts`; nothing filed (catalog issues at the cap of 5: #147, #148, #149, #150, #153). This pass prepared what comes after the base unit, wall unit and sink: corners, tall units and the dishwasher.

### A corner doesn't need an L shape

Checked by running `itemsClash` and `dropAt` from `src/model/` on plain boxes of these sizes, with two runs meeting at a right angle:

| Case | Result |
|---|---|
| 128 × 62 corner unit, next run starting 62 from the corner | no clash: the next run covers the blind part and the two only touch |
| The same, next run 1.5 too close | clash, so a wrong corner shows up |
| 67 × 37 corner wall unit, next wall unit 60 × 37 | no clash |
| 80 × 50 sink dropped on the 128 corner unit | stands at 92 |
| Microwave dropped on a 208 tall unit | goes to the top, 208: an item never goes into an opening |

So the common blind corner unit is a plain rectangle with its door on one side, and the worktops of the two runs still meet. Only the less common L-shaped corner unit (about 90 × 90) would need a measured template with two footprint rectangles; no size for it was found in Spain or Portugal, so skip it.

### Sizes

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Corner base unit, blind | one door, the rest hidden behind the next run; sold for a left or a right corner | 97–128 × 58–68 × 77–80 carcass + plinth | 128 × 62 × 92 with worktop | as the base unit, one door, one plain blind front |
| Corner wall unit | one door and a blind part | 60–67 × 35–37 × 77–102 | 67 × 37 × 80 | carcass, one door, blind front |
| Tall unit, pantry | one or two doors, one above the other | 40–60 × 35 or 58–62 × 200–228 | 60 × 60 × 208 | carcass, plinth, doors, handles |
| Tall unit, oven and microwave | the two appliances stacked at working height, a door below and one above | 60 × 58–62 × 200–228; the two appliances take about 98 together, or 83 with a compact oven | 60 × 60 × 208 | carcass, plinth, 2 doors, oven front, microwave front |
| Dishwasher, freestanding | flat front with a control strip at the top; slim one 45 wide | 45 or 60 × 60 × 84.5–85 | 60 × 60 × 85 | body, flat door, control strip, handle |

- **Dishwasher under a worktop:** shops say the lid comes off to fit under a low worktop. In the app the base unit draws its own worktop, so a dishwasher in a run shows a gap in the slab. A dishwasher front on the base unit solves it, as the oven front does.

### Ready to file

**Corner units.** Title: Draw kitchen corner units: base and wall, left and right

- **What:** a corner option of the base unit and of the wall unit, not new templates.
- **Sizes:** base 95–130 × 60–68 × 85–95, default 128 × 62 × 92; wall 60–70 × 35–40 × 35–105, default 67 × 37 × 80.
- **Parts:** the door fills the open side; the blind side gets one plain front with no handle, as wide as the next run is deep (62 for the base, 37 for the wall).
- **Left and right:** a mirror of the parts, as the sofa's layouts do. The footprint is the whole rectangle in both.
- **Tests:** the blind front is on the named side; the door never falls behind the next run; two runs meeting at the corner don't clash.
- Blocked by the base unit and the wall unit.

**Tall unit.** Title: Draw a tall kitchen unit: pantry, oven and microwave

- **Sizes:** 40–60 × 35–62 × 200–230; default 60 × 60 × 208.
- **Pantry style:** two doors, one above the other, split at about 60% of the height (our estimate); two side by side only when it is wider than 60.
- **Oven and microwave style:** dark fronts of 60 and 38, drawn on the unit, not separate items. The oven starts at about 70 (our estimate); the doors take what is left above and below, so a taller unit gets taller doors, never a stretched oven.
- **Tests:** fronts add up to the height above the plinth; the appliance fronts keep their heights from 200 to 230; every part stays inside the size.
- **Blocked by:** nothing, but it should share the base unit's plinth, fronts and handles.

**Dishwasher.** Title: Draw a dishwasher: freestanding, and as a base unit front

- **Sizes:** 45 or 60 × 55–60 × 82–87; default 60 × 60 × 85.
- **Parts:** the `washer` body with a flat full-width door, a control strip about 10 high (our estimate) and a bar handle, instead of the round door.
- **Front style:** the same front on the base unit, under its worktop.
- **Tests:** no round part; the strip keeps its height at any size; every part stays inside the size.
- The front style is blocked by the base unit.

### Not settled

- The height of an oven in a tall unit: guides advise on it, but the pages couldn't be opened and the summaries mix it up with ovens under a worktop.
- The height of a boiler or water heater on the wall: no figure found. Lining its underside up with the wall units (142) keeps it under a 250 ceiling (213 for a 71 high boiler).

**Order to file when slots open:** base unit with its worktop, wall unit, kitchen sink, tall unit, corner units, dishwasher, boiler and water heater, fridge styles. The tall unit moves ahead of the corner because it depends on nothing and nearly every new kitchen has one (our judgment, no sales figures).

## Sources

- Seventh pass: sizes come from search summaries of these pages; none could be opened.
- Seventh pass, corners: [IKEA METOD corner base, 128 × 60 × 80](https://www.islas.ikea.es/lapalma/es/pd/metod-armario-bajo-esquinero-ac-extraible-blanco-spr-19585110), [IKEA METOD corner base frame](https://www.islas.ikea.es/lapalma/en/pd/metod-base-corner-cabinet-frame-art-40596748), [IKEA METOD corner wall unit](https://www.islas.ikea.es/lagomera/es/pd/metod-aprdesq-bld-blanco-blanco-spr-09409198), [Leroy Merlin Portugal corner base 97 × 58 × 77](https://www.leroymerlin.pt/produtos/modulo-inferior-de-canto-delinia-97x58x77cm-branco-436297.html)
- Seventh pass, tall units: [Siemens on oven height](https://www.siemens-home.bsh-group.com/es/inspiracion/blog/a-que-altura-instalar-el-horno), [Siemens on compact ovens](https://www.siemens-home.bsh-group.com/es/inspiracion/blog/horno-compacto-medidas), [PcComponentes oven sizes](https://www.pccomponentes.com/hornos-guia-dimensiones)
- Seventh pass, dishwashers: [Siemens dishwasher sizes](https://www.siemens-home.bsh-group.com/es/inspiracion/blog/medidas-lavavajillas), [Qubbos dishwasher sizes](https://qubbos.es/blogs/lavavajillas/medidas-de-un-lavavajillas)
- Sixth pass, worktops: [laminate 180 × 63 × 2.8](https://www.leroymerlin.es/productos/encimera-de-cocina-laminada-basic-blanco-mate-180x63-cm-espesor-28mm-17521245.html), [laminate 360 × 62 × 3.8](https://www.leroymerlin.es/productos/encimera-de-cocina-laminada-chester-blanco-brillo-360x62-cm-espesor-38mm-17548846.html), [compact 360 × 63 × 1.3](https://www.leroymerlin.es/productos/encimera-de-cocina-laminada-compacta-milos-roble-romance-mate-360x63-cm-espesor-13mm-87827293.html), [Portugal, laminate 366 × 62 × 3.8](https://www.leroymerlin.pt/produtos/tampo-de-bancada-imitacao-madeira-hictory-frida-366x62x3-8cm-84630290.html), [Portugal, solid wood 200 × 65 × 2.6](https://www.leroymerlin.pt/produtos/tampo-de-bancada-madeira-macica-faia-200x65x2-6-cm-cando-18894043.html), [IKEA laminate](https://www.islas.ikea.es/tenerife/es/pd/ekbacken-encimera-marron-art-10442984)
- Sixth pass, wall units and hanging height: [IKEA wall cabinet frame sizes](https://www.islas.ikea.es/ibiza/en/pd/metod-wall-cabinet-frame-art-60205522), [IKEA wall unit with two glass doors](https://www.islas.ikea.es/lagomera/es/pd/metod-aprd-bld-2ptvdr-blanco-hueso-spr-89394980), [IKEA horizontal wall unit](https://www.islas.ikea.es/lagomera/es/pd/metod-armario-pared-horiz-2puertas-vidrio-blanco-blanco-spr-79394508), [Obramat kitchen sizes](https://www.obramat.es/asesoramiento-profesional/consejos-y-guias-de-instalacion/recomendaciones-pro/guia-de-medidas-para-crear-una-cocina-funcional-y-espaciosa.html), [Cedreo kitchen sizes](https://cedreo.com/es/blog/medidas-cocina/), [Planner 5D worktop height](https://planner5d.com/blog/es/altura-encimera-de-cocina/)
- Sixth pass, sinks: [Cata 50 × 40 bowl](https://www.lacoop.es/cata-cbp-50-40-fregadero-bajo-encimera-1-cubeta-55-cm-acero-inoxidable.html), [Cata 40 × 40 bowl](https://www.lacoop.es/cata-cbp-40-40-fregadero-bajo-encimera-1-cubeta-45-cm-acero-inoxidable.html), [Leroy Merlin 56 × 48](https://www.leroymerlin.es/productos/fregadero-cocina-delinia-eleki-enrasado-1-seno-con-sifon-48x56-cm-acero-inox-mueble-a-partir-de-60-cm-91329345.html), [Leroy Merlin 78 × 43.5 with drainer](https://www.leroymerlin.es/productos/fregadero-cocina-delinia-azores-sobre-encimera-1-seno-escurridor-43-5x78-cm-acero-inox-mueble-a-partir-de-45-cm-82433591.html), [Portugal, 86 × 50 with drainer](https://www.leroymerlin.pt/produtos/lava-louca-delinia-semidueto-elbe-86x50cm-preto-82314094.html), [Portugal, 79 × 50 with drainer](https://www.leroymerlin.pt/produtos/lava-louca-1-cuba-com-escorredor-79cm-x-50-cm-aco-inoxidavel-alveus-line-80-17338244.html), [Obramat two bowls 79 × 50](https://www.obramat.es/productos/fregadero-de-cocina-2-senos-teka-cuadrado-79-x-50-x-16-cm-10736712.html)
- Sixth pass, oven units: [Leroy Merlin Basic oven unit](https://www.leroymerlin.es/productos/mueble-bajo-horno-de-cocina-basic-blanco-60-x-70-cm-12197073.html), [Leroy Merlin Delinia oven unit](https://www.leroymerlin.es/productos/mueble-bajo-horno-de-cocina-delinia-id-eleki-blanco-mate-60-x-72-1-cm-88486973.html), [IKEA hob and oven unit with drawer](https://www.islas.ikea.es/elhierro/es/pd/metod-maximera-abjplaca-horn-cj-blanco-blanco-spr-39409564)
- Fifth pass, fronts and plinths: [Leroy Merlin door 60 × 76.8](https://www.leroymerlin.es/productos/puerta-para-mueble-de-cocina-toscane-blanco-mate-h-76-8-x-l-60-cm-79939986.html), [drawer front 12.8](https://www.leroymerlin.es/productos/frente-de-cajon-de-cocina-toscane-blanco-mate-h-12-8-x-l-60-cm-79939895.html), [drawer front 25.6](https://www.leroymerlin.es/productos/frente-de-cajon-de-cocina-tokyo-roble-h-25-6-x-l-60-cm-88491715.html), [drawer front 38.4](https://www.leroymerlin.es/productos/frente-de-cajon-de-cocina-sevilla-blanco-brillo-h-38-4-x-l-45-cm-79936374.html), [door 51.2](https://www.leroymerlin.es/productos/puerta-para-mueble-de-cocina-tokyo-negro-mate-h-51-2-x-l-60-cm-84429326.html), [plinth 10](https://www.leroymerlin.es/productos/zocalo-para-mueble-de-cocina-delinia-id-blanco-mate-240-x-10-cm-905830.html), [plinth 15](https://www.leroymerlin.es/productos/zocalo-para-mueble-de-cocina-delinia-id-pvc-blanco-blanco-satinado-240-x-15-cm-917083.html), [IKEA fronts](https://www.islas.ikea.es/elhierro/es/pd/enkoping-frente-de-cajon-blanco-art-50505781), [IKEA base unit with 4 drawers](https://www.ikea.com/es/es/p/metod-maximera-armario-bajo-cocina-4-cajones-blanco-veddinge-blanco-s59317969/)
- Fifth pass, handles: [Leroy Merlin handles](https://www.leroymerlin.es/productos/cocinas/cocinas-modulares/tiradores-de-cocina/), [Rei 16](https://www.leroymerlin.es/productos/tirador-mueble-rei-amarillo-dorado-distancia-entre-eje-160-mm-18697294.html), [IKEA long bar 33.5](https://www.ikea.com/es/en/p/bagganas-handle-black-60338414), [IKEA short handle 10](https://www.ikea.com/cl/es/p/hackas-tirador-gris-oscuro-30342479)
- Fifth pass, hobs: [Bosch 60 spec](https://media3.bosch-home.com/Documents/specsheet/es-ES/PID612BB1E.pdf), [Bosch 80 with extractor spec](https://media3.bosch-home.com/Documents/specsheet/es-ES/PXX875D67E.pdf), [Siemens 80 with extractor](https://www.siemens-home.bsh-group.com/es/es/product/cookingbaking/placas/extractor-integrado/EX80BNX68E), [Siemens 90 wide](https://www.siemens-home.bsh-group.com/es/inspiracion/blog/placas-90-cm-ancho), [Bosch hob widths](https://www.bosch-home.es/electrodomesticos/cocina/placas)
- Fifth pass, bars and mini kitchens: [Planner 5D on kitchen bars](https://planner5d.com/blog/es/cocinas-con-barra/), [¡Hola! on kitchen bars](https://www.hola.com/decoracion/20260313889158/montar-barra-de-cocina/), [IKEA mini kitchen](https://www.islas.ikea.es/mallorca/es/pd/sunnersta-cocina-mini-spr-69139684), [Consumer on mini kitchens](https://www.consumer.es/bricolaje/minicocinas.html), [Designline catalogue](https://a.storyblok.com/f/329553/5a68d05343/ssc_designline_katalog_012025-esp-lq.pdf)
- Fourth pass, heating: [Bosch Condens 4300i W](https://www.mediamarkt.es/es/product/_caldera-bosch-condens-4300i-w-2430-gas-natural-bosch-blanco-140159369.html), [Bosch Condens 1200 W](https://www.bosch-homecomfort.com/es/es/ocs/condens-1200-w-20064432-p/), [Baxi Neodens Plus](https://www.mediamarkt.es/es/product/_caldera-baxi-neodens-plus-2424-f-eco-sin-griferia-baxi-138-l-blanco-140159347.html), [Hermann Micraplus](https://nuevosvecinos.com/descargas/losaltosderivas/Caldera_Estanca_1404_Catalogo_Tarifa_Hermann.pdf), [Leroy Merlin 50 l heater, Elprom](https://www.leroymerlin.es/productos/termo-electrico-elprom-de-50-litros-vertical-en-color-blanco-96465064.html), [Leroy Merlin 50 l heater, Seico](https://www.leroymerlin.es/productos/termo-electrico-vertical-seico-de-50-litros-71281311.html), [Leroy Merlin 100 l heater, Cointra](https://www.leroymerlin.es/productos/termo-electrico-cointra-tnd-plus-100-l-vertical-clase-energetica-b-82201217.html), [Leroy Merlin 100 l heater, Tesy](https://www.leroymerlin.es/productos/termo-electrico-tesy-bilight-cloud-wifi-de-100-litros-de-capacidad-72325507.html)
- Fourth pass, hoods and taps: [Bosch hood types](https://www.bosch-home.es/electrodomesticos/cocina/campanas/que-campana-comprar), [Balay hood guide](https://blog.balay.es/la-mejor-campana-extractora), [Leroy Merlin Chef tap](https://www.leroymerlin.es/productos/grifo-de-cocina-monomando-extraible-chef-cromo-89447286.html), [Cata CSE tap](https://www.lacoop.es/cata-cse-grifo-de-cocina-monomando-de-cano-alto-extraible-cromo.html), [Cata CPB tap](https://www.lacoop.es/cata-cpb-grifo-de-cocina-monomando-profesional-extraible-cromo.html)
- Fourth pass, bins and appliances: [Brabantia Bo 30 l](https://www.elcorteingles.es/hogar/A58276209-cubo-de-basura-bo-30l-brabantia/), [Simplehuman 55 l](https://www.elcorteingles.es/hogar/A21124620-cubo-de-basura-con-pedal-55l-simplehuman), [Curver Decobin 25 l](https://elcorteingles.es/hogar/A10262035-cubo-de-basura-con-pedal-25l-decobin-curver), [Cecotec Cremmaet Compact](https://www.lacasadelelectrodomestico.com/Articulo~x~Cremmaet-compact~IDArticulo~201179.html), [Bosch MAF671B0 air fryer](https://media3.bosch-home.com/Documents/specsheet/es-PE/MAF671B0.pdf), [Cecotec air fryer](https://www.beep.es/03214-freidora-cecotec-dietetica-cecofry-advance-precision/p), [Cecotec multicooker](https://www.mediamarkt.es/es/product/_robot-de-cocina-cecotec-gm-h-fry-1000-w-6-l-27-modos-11-temperaturas-5-presiones-incluye-cabezal-de-aire-caliente-negro-1549521.html)
- Fourth pass, Portugal: [Leroy Merlin base unit 60](https://www.leroymerlin.pt/produtos/modulo-inferior-delinia-60-x-58-x-77-cm-branco-436245.html), [corner base unit 97](https://www.leroymerlin.pt/produtos/modulo-inferior-de-canto-delinia-97x58x77cm-cinza-80137201.html), [tall unit 60 × 35 × 215](https://www.leroymerlin.pt/produtos/modulo-coluna-delinia-60x35x215cm-cinza-80137199.html), [wall unit 80 × 35 × 39](https://www.leroymerlin.pt/produtos/modulo-superior-delinia-80x35x39cm-cinza-80137181.html)

- Third pass: [Bosch KUW21AHG0 wine cooler](https://www.lacasadelelectrodomestico.com/Articulo~x~Vinoteca-bosch-kuw21ahg0~IDArticulo~185164.html), [Avintage AVU50PANEL](https://qubbos.es/products/vinoteca-avintage-avu50panel), [Cata VI 5424 slim wine cooler](https://www.electronicavicente.com/vinotecas-integrables/vinoteca-integrable-cata-vi-5424-x-6-cm-28-botellas-12298.html), [Liebherr RDi 1620 under-counter fridge](https://www.lacasadelelectrodomestico.com/Articulo~x~Liebherr-rdi-1620-plus-frigorifico-bajo-encimera-85-x-60-x-607-easyfersh~IDArticulo~192626.html), [Balay 3KUB3253 spec](https://media3.bsh-group.com/Documents/specsheet/es-ES/3KUB3253.pdf), [Hisense FT200N1AWDL chest freezer](https://hisense.es/p/000000000020018118), [Candy CCHH 200E](https://www.lacasadelelectrodomestico.com/Articulo~x~Candy-cchh-200e-arcon-congelador-200-litros-945x89-cm-clase-e-blanco~IDArticulo~193215.html), [Leroy Merlin pantry 180 × 79 × 42](https://www.leroymerlin.es/productos/armario-alto-despensero-roble-180x79x42-cm-con-2-puertas-91290009.html), [Leroy Merlin 3-door pantry 180 × 109 × 37](https://www.leroymerlin.es/productos/armario-escobero-multiusos-180x109x37-cm-3-puertas-4-estantes-regulables-84656950.html), [Leroy Merlin 1-door pantry 180 × 40 × 42](https://www.leroymerlin.es/productos/armario-alto-despensero-roble-180x40x42-cm-con-1-puerta-91290007.html)

- Second pass: [IKEA METOD corner base unit 128 × 68](https://www.ikea.com/de/en/p/metod-corner-base-cabinet-with-shelf-black-sinarp-brown-s69454828), [IKEA METOD corner base with pull-out](https://www.islas.ikea.es/tenerife/es/pd/metod-armario-bajo-esquinero-ac-extraible-blanco-gris-claro-spr-49605871), [Leroy Merlin Delinia ID corner base 106](https://www.leroymerlin.es/productos/modulo-bajo-rincon-de-cocina-blanco-en-kit-delinia-id-106-x-76-8-x-58-cm-436295.html), [Leroy Merlin Delinia ID corner wall unit 67](https://www.leroymerlin.es/productos/modulo-alto-rincon-de-cocina-blanco-en-kit-delinia-id-67-x-102-4-x-35-cm-436309.html), [Leroy Merlin Delinia ID short wall unit](https://www.leroymerlin.es/productos/modulo-alto-de-cocina-blanco-en-kit-delinia-id-60-x-38-4-x-35-cm-436253.html), [IKEA ENHET kitchen (PT)](https://www.ikea.com/pt/en/p/enhet-kitchen-white-s49337171), [IKEA ENHET buying guide](https://www.ikea.com/cl/es/files/pdf/79/e1/79e11aaf/enhet_buying_guide_cl_final_final.pdf)
- Base and tall units: [IKEA kitchen planning guide](https://www.ikea.com/es/es/files/pdf/42/b7/42b76661/guia-de-planificacion-de-cocinas-ikea_esp.pdf), [IKEA METOD base unit](https://www.islas.ikea.es/lagomera/es/pd/metod-armario-bajo-con-baldas-spr-49491619), [IKEA METOD tall unit for oven and microwave](https://www.islas.ikea.es/elhierro/es/pd/metod-armario-alto-horno-micro-2p-bld-spr-19492187), [IKEA METOD/MAXIMERA tall microwave unit](https://www.islas.ikea.es/lagomera/es/pd/metod-maximera-armario-para-microondas-puerta-2caj-blanco-blanco-spr-59461160), [Leroy Merlin Delinia ID base unit](https://www.leroymerlin.es/productos/modulo-bajo-de-cocina-blanco-en-kit-delinia-id-60-x-76-8-x-58-cm-436245.html), [Leroy Merlin Delinia ID semi-tall unit](https://www.leroymerlin.es/productos/modulo-semi-columna-de-cocina-blanco-en-kit-delinia-id-60-x-137-6-x-58-cm-436289.html)
- Wall units: [Leroy Merlin wall units](https://www.leroymerlin.es/productos/cocinas/cocinas-modulares/modulos-de-cocina-completos/modulos-altos-de-cocina/), [Leroy Merlin Delinia ID 60 × 76.8 × 35](https://www.leroymerlin.es/productos/modulo-alto-de-cocina-blanco-en-kit-delinia-id-60-x-76-8-x-35-cm-436273.html), [Leroy Merlin hood unit](https://www.leroymerlin.es/productos/mueble-alto-campana-de-cocina-basic-blanco-1-puerta-60-cm-12196961.html), [Obramat wall unit](https://www.obramat.es/productos/modulo-cocina-blanco-alto-90x60x33cm-10017420.html)
- Sinks: [Leroy Merlin 1 bowl and drainer](https://www.leroymerlin.es/productos/fregadero-cocina-rodi-okio-line-sobre-encimera-1-seno-escurridor-65x50-cm-acero-inox-mueble-a-partir-de-45-cm-81932872.html), [Obramat 79 × 50](https://www.obramat.es/productos/fregadero-de-cocina-1seno-escurridor-teka-cuadrado-79x50x19-cm-25032865.html), [El Corte Inglés Teka Bahía](https://www.elcorteingles.es/hogar/A5655884-fregadero-teka-bahia-1c-plus/)
- Appliances: [Siemens dishwasher sizes](https://www.siemens-home.bsh-group.com/es/inspiracion/blog/medidas-lavavajillas), [Bosch integrated dishwasher spec](https://media3.bosch-home.com/Documents/specsheet/es-ES/SGI57M05EU.pdf), [BSH built-in microwave spec](https://media3.bsh-group.com/Documents/specsheet/es-ES/3WMB1958.pdf), [Smeg gas cooker](https://www.smeg.com/es/producto/C6GMX2), [Fagor cooker](https://qubbos.es/products/cocina-fagor-3clg610bx-60-cm), [LG fridge size guide](https://www.lg.com/es/lg-experience/consejos-utiles/guia-de-tamanos-de-frigor-ficos), [Qubbos American fridge sizes](https://qubbos.es/blogs/frigorificos/medidas-nevera-americana)
- Islands and stools: [IKEA VADHOLMA island](https://www.islas.ikea.es/mallorca/es/pd/vadholma-isla-126x90cm-negro-art-20359154), [IKEA TORNVIKEN island](https://www.islas.ikea.es/mallorca/es/pd/tornviken-isla-77x90cm-hueso-art-40391657)
