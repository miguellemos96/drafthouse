# Outdoor

Researched 2026-12-20; second pass 2026-12-21; third pass 2026-12-23 (laundry, heating, water, cooking, growing); fourth pass 2026-12-23 (play, bikes, pets, upright shade); fifth pass 2026-12-26 (inside measurements of the lounge sofa, bistro set and lounger); sixth pass 2027-01-01 (sun lounger and parasol, tried in the app's code); seventh pass 2027-01-02 (clothes airer and planters). Sizes are width × depth × height in cm, from product pages of Leroy Merlin, IKEA, Keter, Decathlon and MediaMarkt (see Sources). Typical market ranges, not a standard. Leroy Merlin pages mix the order of dimensions (some give height first); the ranges below are normalised to W × D × H.

In Spain and Portugal "outdoor" mostly means a balcony or terrace of a flat (terraza, varanda), less often a garden. Small folding pieces dominate; terraces get a lounge set; gardens add a dining set, a parasol and storage.

## What the app has

From `src/model/templates.ts`: no outdoor templates. The indoor `sofa`, `armchair`, `table`, `chair` and `box` can stand in for outdoor pieces, but none has the open slatted or woven look, the low deep seat of a lounge set, or the folding frames of balcony furniture. No open or closed issues mention outdoor, garden, terrace, balcony, parasol or lounger.

## Kinds, sizes and parts

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Lounge corner sofa (sofá rinconera exterior) | low, deep L of modular blocks; **woven** (PE rattan or rope over a frame, thick loose cushions) or **slatted** (acacia or aluminium slats, box arms); often sold as a set with a low table and poufs | each arm 175–240 × 60–80, H 75–86, seat 35–40 | 230 × 175 × 80 | L-shaped base blocks, seat cushions, back cushions, low box arms, short feet |
| Lounge sofa, 2 or 3 seats | same styles as the corner sofa, straight | 110–210 × 60–80 × 75–86 | 120 × 68 × 80 | base, seat and back cushions, box arms, feet |
| Lounge armchair | single block of the set; woven or slatted; wide arms | 60–80 × 60–80 × 70–86 | 70 × 68 × 80 | base, cushions, arms, feet |
| Low outdoor coffee table | slatted wood, glass on a woven base, or a metal frame; sits with the lounge set | 80–120 × 50–80 × 30–45 | 100 × 60 × 40 | top (slats or glass), frame or box base |
| Balcony / bistro table | small round or square folding table on a cross-leg or X frame; metal or acacia | Ø40–90 or 60–80 square, H 70–74 | 65 × 65 × 71 | top, folding legs (X or four) |
| Balcony / bistro chair | folding chair, slatted wooden or perforated metal seat and back, X or straight legs | 40–50 × 45–55 × 78–90 | 45 × 52 × 82 | seat, back, folding legs |
| Outdoor dining table | rectangular; slatted wood (acacia, teak), aluminium with slats, or resin; some extendable | 120–200 × 75–100 × 72–75 | 160 × 90 × 74 | top (slats), 4 legs or a frame |
| Stackable outdoor chair | armchair with low arms; slatted, woven or textilene sling over a metal frame | 50–60 × 50–60 × 80–90 | 56 × 58 × 87 | frame, sling or slat seat and back, low arms |
| Sun lounger (tumbona) | long frame on wheels or legs, back that tilts up; slatted wood or textilene on aluminium | 55–70 × 160–200 × 30–40 flat (back up 75–100) | 65 × 193 × 78 | frame, slatted or sling bed, tilted back, 2 legs and 2 wheels |
| Parasol (sombrilla) | **centre pole** (round or square canopy over a mast) or **offset / cantilever** (excéntrico: canopy hangs from an arm on a side mast, cross-base) | canopy Ø200–350 or 200 × 300 to 300 × 400, H 230–260 | Ø300, H 250 | base (disc or cross), mast, arm (offset only), ribs, canopy |
| Hanging egg chair (sillón huevo colgante) | woven basket hanging from an arched or C-shaped stand on a round base | 95–130 × 95–120 × 180–200; basket 85–120 wide | 100 × 100 × 195 | round base, curved stand, chain, woven basket, cushion |
| Outdoor storage box (arcón) | resin box with wood or rattan texture, lid on top; small ones double as a bench | 78–152 × 45–83 × 44–86 | 123 × 54 × 57 | box, lid, handles |
| Outdoor cabinet | resin tall or low cupboard with two doors; tall "shed" versions | 65–130 × 45–110 × 70–180 | 65 × 45 × 97 | carcass, 2 doors, shelves |
| Charcoal barbecue | **kettle** (round bowl with a dome lid on three legs), **trolley** (rectangular grill with lid and side shelves on a cart), **masonry** (brick block with a chimney, fixed) | kettle Ø46–60 × H 85–100; trolley 90–115 × 50–60 × 85–105; masonry 100–165 × 50–60 × 200–245 | trolley 90 × 51 × 84 | bowl or box, lid, legs or cart, side shelves, grill; masonry: block, hearth, chimney |
| Planter (jardinera) | long rectangular trough for a railing or floor; terracotta, plastic, wood; tall cube planters for terraces | 40–100 × 17–40 × 17–40; tall 40–60 square × 60–100 | 60 × 20 × 20 | box (open top), optional feet, soil surface |

Rules of thumb that matter for the plan:

- Most Spanish balconies are 80–150 deep: a bistro set (table Ø60–65, two folding chairs) is the usual fit; a lounge set needs a terrace of 2.5 m or more.
- An offset parasol needs about 300 × 300 of clear floor under the canopy and a cross-base of about 100 × 100.
- A lounger needs about 200 of length plus 60–80 to walk past.
- A hanging chair swings: leave about 40 around the basket.

## Second pass (2026-12-21): structures, screens and balcony extras

`src/model/templates.ts` still has no outdoor templates, and no issue mentions outdoor, garden, terrace, balcony, parasol or lounger. This pass covered what the first one left out: pieces that shape the space (pergola, gazebo, awning, screens) and more balcony and garden seating.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Railing-hung balcony table (mesa colgante de barandilla) | folding top on two brackets that hook over the railing; one or two drop legs on the inside; wood or metal | 60–70 × 40–70, top at 40–75 (adjustable) | 60 × 45 × 73 | top, railing hooks, folding legs or struts; also a folded state about 65 × 22 deep |
| Swing bench (balancín, 3 seats) | metal A-frame with a hanging bench seat; canopy on top that tilts; thick seat and back cushions | 155–215 × 110–185 × 150–180 | 175 × 118 × 160 | two A-frames, top bar, canopy, hanging seat, back, cushions |
| Hammock with stand (hamaca con soporte) | fabric or rope hammock on a long curved or bowed metal stand | 298–310 × 105–120 × 100–120 | 305 × 117 × 105 | bowed base, two end posts, hanging bed |
| Garden bench, 2 seats | **slatted wood** with back and arms; **backless** low bench; **resin** moulded bench | 98–125 × 40–62 × 40–90 (seat 40–45) | 120 × 55 × 85 | seat slats, back slats, arms, legs or side frames |
| Attached pergola (pérgola adosada) | aluminium posts on one side, a beam fixed to the wall on the other; roof is a sliding fabric awning, polycarbonate or tilting slats (bioclimática) | 300–620 × 260–400 × 225–260 | 400 × 300 × 250 | 2 posts, front beam, wall beam, side beams, roof (fabric, panels or slats) |
| Free-standing pergola or gazebo (pérgola autoportante, cenador) | four posts and a flat or peaked roof; steel or aluminium; optional curtains | 200–600 × 195–400 × 225–290; most 300 × 300 × 250–262 | 300 × 300 × 260 | 4 posts, beams, flat or peaked roof, optional curtains |
| Folding-arm awning (toldo de brazo extensible) | wall-mounted roller (open or in a cassette) and two folding arms; seen from below only | width 250–400, projection 150–350, box about 18–30 tall | 300 wide × 250 out, mounted at 250 | cassette or roller, two arms, front bar, fabric |
| Privacy screen and fence panel (celosía, panel de valla) | **fixed** wooden lattice or slatted panel; **extensible** trellis (wood, bamboo, PVC); **roll screen** of bamboo, wicker or artificial hedge on the railing | fixed 60–90 × 3–8 × 180; roll and extensible 100–200 wide × 50–150 tall | 90 × 5 × 180 | frame, slats or lattice; roll screens are a thin flat panel |

Rules of thumb:

- A railing table must not block the walk-through: on an 80–120 balcony it leaves about 40–80, so draw it inside the railing line.
- An attached pergola or awning is drawn against a wall at about 250 high: it marks a covered area, not floor that is used up. Its posts are the only floor footprint.
- A swing bench needs about 60 in front and behind for the swing.
- Screens and fence panels are thin and tall: they should snap to the edge of a balcony or terrace like a wall panel.

## Third pass (2026-12-23): laundry, heating, water, cooking, growing

`src/model/templates.ts` still has no outdoor templates and no issue mentions outdoor pieces. This pass covered working and leisure pieces. Sizes come from shop listings as search results show them; shops often leave the order of dimensions unlabelled, so ranges are normalised and rounded. **(few)** marks a range resting on one or two products.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Winged clothes airer (tendedero con alas, estendal com abas) | two folding wings beside a flat centre, on crossed legs; thin tube and many parallel rods; also used indoors | open 168–180 × 55–61 × 95–112 | 180 × 55 × 105 | centre frame, 2 wings, rods, crossed legs |
| Wall clothes airer | **concertina** (rods on a scissor frame that pulls out) or **telescopic** (slim bar case with rods that slide out) | 75–120 wide, case 6–12 deep; pull-out depth not listed | 100 wide, mounted high | wall case or rail, scissor arms, rods |
| Patio heater (estufa de exterior) | **mushroom**: round base, thin pole, wide disc reflector; **pyramid**: tapered four-post frame around a glass flame tube; **tabletop**: small pyramid | mushroom Ø81 reflector, Ø46 base, H 220; pyramid about 49 × 49 × 227; tabletop 23 × 23 × 89 | mushroom 81 × 81 × 220 | mushroom: base, pole, burner, reflector; pyramid: base box, 4 posts, tube, cap |
| Fire pit and gas fire table | **bowl** on short legs, some with a mesh dome; **gas table**: square low table with a burner in the middle | bowl Ø50–75 × H 39–65; gas table 86 × 86 × 35 (few) | bowl Ø56 × 44 | bowl, legs, optional dome; table: box, top, burner tray |
| Balinese bed (cama balinesa) | double lounger under a four-post canopy, often with side curtains; aluminium, acacia or eucalyptus; some backs recline | 180–200 × 198–200 × about 200 (few) | 200 × 200 × 200 | platform, mattress, 4 posts, top frame, canopy slats or fabric, curtains |
| Hot tub (spa hinchable) | thick soft-sided ring; **round** is the most common, **square** with rounded corners second | round Ø180–204 × 66–71; square 154–185 × 65–71 | Ø196 × 71 | outer ring, inner wall, water surface |
| Above-ground pool (piscina desmontable) | **tubular**: thin liner in a frame of round posts and rails, usually rectangular; bigger ones add a ladder | 300–550 × 200–275 × 75–122 | 300 × 200 × 75 | liner walls, top rails, posts, water surface, optional ladder |
| Solar shower (ducha solar) | thick dark column that holds the water, overhead rose, small foot tap; no enclosure | 15–34 × 15–26 × 216–222 | 20 × 20 × 217 | base plate, column, rose, tap |
| Garden shed (caseta) | **resin** with moulded plank texture and a gable roof; one door when small, double doors from about 180 wide; **flat-roof** lean-to styles | small 130–185 × 91–152 × 192–226; large 178–340 × 113–332 × 208–243 | 185 × 152 × 226 | walls, gable or flat roof, 1 or 2 doors |
| Outdoor kitchen module (cocina de exterior) | **steel or aluminium** cabinets with doors, or **concrete** blocks open at the front; sink, grill and fridge modules side by side | module 77–110 × 47–63 × 71–90; full run about 218 × 70 × 90 | 90 × 60 × 90 | carcass, worktop, doors, and a sink, grill or fridge |
| Raised bed (mesa de cultivo, huerto urbano) | **table** on legs, **low trough** on the ground, or **wall-hung** pallet with rows of pots | table 90 × 40 × 78–90; trough 90–120 × 40–60 × 26–85 (order of the largest unlabelled); wall 80–120 × 15 × 80 | 90 × 40 × 80 | trough, legs, soil, optional plants |
| Outdoor bar table | taller table with matching stools; square, round or rectangular | 60–70 square or Ø70, H 110; counter-height rectangular 121 × 61 × 90 | 70 × 70 × 110 | top, column or 4 legs |
| Outdoor rug | flat-woven polypropylene or PVC, 0.5 thick | 160 × 230, 200 × 200, 200 × 300 | 160 × 230 | the existing `rug` at another size |

What this means for the templates:

- **No new template needed:** outdoor rugs (`rug`), bar tables (`table` made taller) and bar stools (#153, seat 75–78).
- **Outdoor kitchen:** the run should reuse the kitchen base unit and worktop when they exist (see [kitchen.md](kitchen.md)), with `hob` and `sink` alongside. Only the grill is new.
- **Water surface:** the hot tub and the pool share one shape, a walled ring or box with a flat water plane inside. One template with round and rectangular styles could cover both.
- **Winged airer:** the only piece here also common indoors, so it serves every flat. An open one takes most of a narrow balcony, which is the point of placing it on the plan.
- **Patio heater:** its reflector overhangs the base (81 against 46), so clash checks should see the wide top at 200 high, not at the floor.
- **Shed:** a tall box with doors is close to `wardrobe`; the gable roof is what makes it read as a shed.

## Fourth pass (2026-12-23): play, bikes, pets and upright shade

`src/model/templates.ts` still has no outdoor templates. Sizes were read through search results, not on the product pages. **(few)** marks a range resting on one or two products.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Swing set (columpio) | **A-frame**: metal tube, one top bar, 1–3 hanging seats; **nest**: a round net seat Ø100 hung from ropes, needs its own support | A-frame 285–350 × 160–183 × 181–200 | 285 × 160 × 181 | 2 A-frames, top bar, ropes, seats |
| Small slide or play set (tobogán) | moulded plastic: a few steps, a platform and a short slide, sometimes with a swing | 118–148 × 120–160 × 98–107 (few) | 148 × 160 × 107 | steps, platform, sloped slide with raised edges |
| Play tower (parque infantil) | wooden tower with a roof, a slide and two swings | 482–519 × 349–500 × up to 338 (few) | 500 × 482 × 338 | 4 posts, platform, roof, slide, swing beam |
| Table tennis table | thin top in two halves on a wheeled frame; folds upright; small versions exist | open 274 × 153–169 × 76, folded 153–169 × 62–83 × 167–181; medium 200 × 98 × 76; mini 152 × 76 × 70 | 274 × 153 × 76 | 2 half tops, net, frame legs, wheels |
| Bike rack (aparcabicicletas) | low floor rack of wheel loops; single stand; wall hook | floor 76 × 33 × 27 for 3, 110 × 33 × 27 for 4, 132 × 33 × 25 for 5; hook 9 × 18 × 20 | 76 × 33 × 27 | base bars, wheel loops |
| Bike shed | low lean-to or gabled box with double doors | 142–203 × 198 × 157 (few) | 203 × 198 × 157 | walls, roof, 2 doors |
| Dog house (caseta de perro) | wooden box with a pitched or flat overhanging roof and an arched opening | small 65–97 × 72–76 × 63–65; large 88–102 × 79–94 × 89–103 | 97 × 72 × 65 | walls, roof, opening |
| Upright awning (toldo vertical) | fabric that drops straight down; roller on top, or poles braced between floor and ceiling | 200 wide × 215–305 high (few) | 200 × 10 × 250 | roller, fabric, bottom bar, optional 2 poles |
| Planter with trellis (jardinera con celosía) | trough with a lattice standing at the back; a small privacy screen that stands alone | 83 × 30 × 130 (few) | 83 × 30 × 130 | trough, soil, 2 uprights, lattice |

What this means for the templates:

- **Styles, not templates:** the bike shed is a low shed, the trellis planter is a planter with a screen, the upright awning is a thin panel close to `wall-panel`.
- **Table tennis table:** the `table` template at 274 × 153 × 76 already gives the right footprint; only the net and the frame are missing.
- **A-frame shape:** the swing set and the swing bench (second pass) share it. Draw the frame once.
- **Room to move:** a swing set covers more floor in use than its frame. The listings give no common clearance, so none is recorded here.
- **Checked again:** swing benches are 175–216 wide × 107–118 deep, and folding-arm awnings 250–495 wide × 150–350 out, a little wider than the second pass's 400.

## Fifth pass (2026-12-26): how a lounge sofa and a bistro set split into parts

The kinds are covered; this pass collects the inside measurements a drawing needs for the first pieces in the queue. All figures come from search summaries, no product page was opened. Rules marked "worked out" or "our choice" are not from a shop.

**Lounge sofa, inside measurements**

| Measurement | Seen | Use |
|---|---|---|
| Seat height | 30, 38 and 44 (IKEA, by version); 31–37 (woven); 37 (acacia) | 40 with cushion |
| Total height | 57–73 (single modules); 70 without and 86 with thick cushions (IKEA) | 75 |
| Back above the seat | 36 (acacia, seat 37, total 73) | 35 |
| Seat depth | 55–61; 68–79 on deep versions | 60 |
| Module, square corner | 62–73 a side | 70 |
| Seat cushion | 3 (cheap woven), 5, 8, 10 thick | 10 |
| Back cushion | 60 × 40 × 10; 62 × 44 × 14 | 40 high, 12 thick |
| Arm height | 56.5 (one aluminium set) | 56 |
| Whole corner | 200 × 137, 243 × 173, 254 × 254 | 230 × 175 |

- **The shape already exists:** the measured `sofa` has `corner-left` and `corner-right`. A 230 × 175 lounge corner is width 230, cornerLength 175, depth 75, height 75, seatHeight 40, seatDepth 60, armHeight 56. Only the look is missing.
- **What changes in the look:** today the seat is one padded block down to the floor. An outdoor style needs a base with a separate cushion on top (worked out: base top at 30, cushion 30 to 40), loose back cushions, and thin slatted or woven arms.
- **No arms:** many modular corners have none. `armWidth` must be above 0 today, so an armless layout needs a rule change in the model.

**Slats**

| Measurement | Seen | Use |
|---|---|---|
| Slat | 5.5 × 2 and 6 × 2 (bench listings) | 5.5 wide, 2 thick |
| Gap | 1 (one bench plan) | 1 |

- Worked out: `modules(length, 6.5, …, 1)` gives slats near 5.5, since its target must include the gap: 75 deep gives 12 slats of 5.3. More depth adds slats, it never widens them. The maximum count has to cover the longest item.
- One slat helper in the toolkit would serve the lounge sofa, bistro set, dining table, bench, lounger and screens.

**Bistro set, inside measurements**

| Piece | Seen | Use |
|---|---|---|
| Slim folding chair | 39 × 40 × 79, seat 39 × 28 at 45 | default size 39 × 40 × 79 |
| Wider folding chair | 47 × 50 × 75, 49 × 50 × 81, seat 36 deep at 43–45 | 49 × 50 × 81 |
| Folding chair with arms | 54 × 57 × 91, seat 40 × 38 at 44, arms at 65 | an arms option |
| Folded chair | 54 × 15 × 109 (one listing, with arms) | 15 thick |
| Table | 55 × 54 × 70, 62 × 60 × 73, 65 × 65 × 71 | 62 × 60 × 71 |

- **X legs need no new shape:** `Part.splay` moves a bar's foot away from its top, and only the `legs` helper limits the lean. Two bars per side with opposite splays make an X.
- Worked out, for the 40 deep chair with 3 thick bars: the long bar runs from the front foot to the top of the back (79 high, foot 37 forward of its top), the short one from the rear foot to the front of the seat (45 high, foot 37 behind its top).
- The lean is a shear, so a steep bar looks thinner than its set thickness. Fine for these legs, visible on a very flat bar.
- The table uses the same X on two sides, under a slatted top.

**Sun lounger**

- Seen: bed at 30 high, seat part 115 long and 57 wide, 5 back positions; 200 × 68, 30 high when flat and 83 with the back up.
- Worked out: the back part is about 85 long, so a top at 83 is a tilt of about 40°. Draw it raised, and keep the 83 in the item's height.

**Ready to file: outdoor lounge sofa**

- Title: "Draw an outdoor lounge sofa: slatted and woven styles".
- Styles of the measured `sofa`, straight and corner layouts: slatted (wood) and woven (plain sides until the toolkit has a weave). Base, separate seat and back cushions, thin arms, short feet.
- Sizes: straight 110–210 × 60–80 × 70–86, default 120 × 70 × 75; corner 200–255 × 137–255 × 70–86, default 230 × 175 × 75.
- Tests: cushions keep their thickness at every size; slat count grows with the size; the L footprint is unchanged.
- Was blocked by #119 (sofa styles), which is now merged: nothing blocks it.

**Ready to file: bistro set**

- Title: "Draw a folding balcony table and chair".
- Two templates, a table and a chair, each with X legs and slats.
- Sizes: chair 39–54 × 40–57 × 75–91, default 39 × 40 × 79; table 55–80 × 54–80 × 70–74, default 62 × 60 × 71.
- Tests: every part stays inside the item's box; bars and slats keep their thickness; the seat stays at 43–45.
- Later: arms, a folded state, a round top.

## Sixth pass (2027-01-01): sun lounger and parasol

Since the fifth pass, sofa styles (#119) are merged, so the lounge sofa is no longer blocked. This pass readies the next two pieces. Sizes come from search summaries, no product page was opened. "Tried" means run through `src/scene/items.ts`, `src/model/clashes.ts` or `src/model/stacking.ts` in a throwaway script. "Worked out" and "our choice" are not from a shop.

**Sun lounger, sizes seen**

| Kind | W × D × H | Notes |
|---|---|---|
| Aluminium with a fabric sling | 63 × 207 × 95; 69 × 200 × 94; 75 × 200 × 103 | height with the back up |
| Aluminium and wood-look slats | 74 × 195 × 36 | height lying flat (order of sizes worked out) |
| Wood, slatted | 70 × 195 × 36 | flat; 4 back positions |
| Acacia (IKEA) | seat part 115 × 57, back 76 long, bed at 30 | 78 high at most |
| Resin | 58–80 × 186–199 × 29–42 | flat; one 80 wide is 74 high |
| Folding, light | 56–60 × 187–190 × 28–31 | flat |

- Listings mix the height lying flat (28–42) with the height with the back up (74–103). Draw it with the back up.

**Sun lounger, how to draw it**

- **The tilted back works today.** `Part.splay` slides a block's foot away from its top, so an upright panel becomes a leaning one. Tried: a panel 60 wide, 6 deep and 53 tall, with its foot 63 in front of its top, fills heights 30 to 83 and 69 of depth.
- Worked out, for an 85 long back from a bed at 30 to a top at 83: it rises 53 and runs back 66. For a panel 4 thick, set the block's depth to 4 × 85 ÷ 53 = 6.4, because the lean thins it.
- Keep the back 85 long and work out its run from the height: `run = √(85² − rise²)`. A lower item then gets a flatter back, not a shorter one. Cap the rise below 85; a taller item needs a longer back.
- The base frame runs the full length (200), so the raised back ends about 19 before the rear of the frame. That is right: the back covers it when flat.
- **Parts:** two long rails and two cross rails with their top at 30, four legs, a flat seat part, the leaning back. Wheels are optional (two `disc`-like cylinders along X at the rear); no wheel size was found.
- **Styles:** sling (one thin `fabric` panel for the seat and one for the back, metal frame), slatted (slats across the width, from the slat helper in the fifth pass), cushioned (slatted with a pad about 6 thick, our choice).
- On the slatted back each slat is its own small leaning block, with the same slope.

**Parasol, sizes seen**

| Measurement | Seen | Use |
|---|---|---|
| Canopy, centre pole | Ø200, Ø250, Ø300; 200 × 200; 200 × 300 | Ø300 |
| Canopy, offset | 286 × 286, 290 × 290, 296 × 296, 300 × 295; 281 × 386, 293 × 386 | 300 × 300 |
| Total height | 243–270 | 250 |
| Canopy edge | 200 under a top at 255 (one listing) | 50 below the top |
| Pole | 3.8 and 4.8 thick (Ø300 centre pole); 4.8 mast and 4.2 hanging pole (offset) | 5 |
| Base, centre pole | round Ø46–47; heavy square 60 × 60 or 78 × 78 | Ø50, 8 high (height our choice) |
| Base, offset | cross 100 × 100 × 6, bars 9 wide | as seen |

**Parasol, how to draw it**

- **The canopy needs no new shape.** `Part.taper` is the foot ÷ the top, and only the `legs` helper limits it to 1. Tried: a part 10 across and 50 tall with `taper: 30` is drawn as a canopy 300 across, both as a cylinder (round) and as a plain box (square, four slopes).
- Leave the canopy without a surface. The fabric weave is laid before the taper, so it would stretch 30 times. Flat colour is fine at this distance.
- It is a solid cone with a flat underside. From the usual camera above, that doesn't show.
- `taper` scales both sides alike, so a 200 × 300 canopy needs a top of the same proportion (for example 10 × 15).
- **Offset style:** mast at the back edge, a leaning arm (`splay`), a short hanging pole, the cross base as two flat bars.

**Parasol: two rules get in the way first**

| Tried | Result |
|---|---|
| 160 × 90 table placed under a 300 × 300 × 250 parasol | shows as a clash |
| The same table, or a lounger, dragged under it | jumps on top of the canopy, at 250 high |

- **Why the clash:** `itemsClash` compares each item's full box. [dining.md](dining.md) and [home-office.md](home-office.md) found the same for chairs under a table and drawers under a desk.
- **Why the jump:** `supportAt` in `src/model/stacking.ts` lets every item that isn't on the ceiling hold others, and picks the highest top that the dragged item fits on.
- So a parasol with today's rules can't be used for its main purpose. The same goes for the pergola, gazebo, Balinese bed and patio heater.
- **Smallest rule that would fix all of them** (a suggestion, for the model): a template can list the spaces it really fills, as boxes with a bottom and a top, and can say that nothing stands on it. The parasol would fill its base, its pole and the canopy from 200 up. Clashes compare those boxes; a template without a list keeps its full box. Tables and desks could use the same list.

**Ready to file: sun lounger**

- Title: "Draw a sun lounger: sling, slatted and cushioned styles".
- One new template, `lounger`, head at the back (-Z).
- Sizes: 56–80 × 186–207 × 74–103, default 65 × 200 × 83.
- Tests: every part stays inside the item's box; bed at 30 at the default size; the back keeps its length and thickness as the height changes; slat count grows with the length; slats never get wider.
- Blocked by nothing.

**Ready to file: items you can use the space under**

- Title: "Let furniture stand under a parasol, a table or a desk without a clash".
- Tests: a table under a parasol doesn't clash, but a 220 high wardrobe does; a table dragged under a parasol stays on the floor; a chair pushed under a table doesn't clash with the top, but does with a leg; templates without a list behave as today.
- It changes the clash and stacking rules in `docs/spec.md`, so the owner may want to look at it first.

**Ready to file: parasol**

- Title: "Draw a parasol: round, square and offset styles".
- Sizes: canopy 200–300 × 200–390, height 240–270, default 300 × 300 × 250.
- Tests: the canopy reaches the item's width and depth at every size; the pole and the base keep their size; the canopy edge is 50 below the top.
- Blocked by the issue above.

## Seventh pass (2027-01-02): clothes airer and planters

Readies the two everyday balcony pieces that come after the sun lounger. Sizes come from search summaries, no product page was opened. "Tried" means built with the toolkit's pieces in a throwaway script that checked every part against the item's box; nothing was rendered. "Worked out" and "our choice" are not from a shop.

**Clothes airer, sizes seen**

| Kind | Open W × D × H | Folded |
|---|---|---|
| Winged, small | 157 × 55 × 105 | 55 × 7 × 94.5 |
| Winged, usual | 168 × 55 × 95; 180 × 55 × 93; 180 × 55 × 112; 181 × 55 × 109 | 129–130 × 55 × 3.5–8 |
| Winged, deep | 157 × 66 × 105; 176 × 61 × 104; 180 × 60 × 104 | 60–61 × 9–12 × 99–102 |
| Tower, 3 levels | 70 × 60 × 137 (few) | not given |
| Tower, large | 126 × 63.5 × 168 (few) | not given |

- Tubes are 16.5 and 19 mm thick, rods 6 mm (one listing each).
- No listing gives the rod spacing. Worked out: line length ÷ open width is 10 to 12 on the usual ones (18 m and 19 m at 180, 20 m at 168). So the rods fit 10 to 12 rows along the width, about 5 apart across a depth of 55.

**Winged airer, how to draw it**

- **Rods:** cylinders with `axis: 'x'`, placed by `modules(depth, 5, …, 0)`. A deeper airer gets more rods.
- **Frame:** two long tubes, two end tubes, and two cross tubes where the wings fold. Tubes 2 thick, rods 1 thick: thicker than real, so they don't vanish from across a room (our choice).
- **Legs:** an X at the front and one at the back, from two bars with opposite `splay`, like the bistro table.
- Worked out: with legs 130 long, as the folded length suggests, the feet stand `√(130² − height²)` apart, 77 at 105 high. The wing folds go at the same distance apart, which leaves wings of about 52.
- Cap the spread at 0.6 of the width, for small items. Above 130 high the formula gives upright legs: cap the height at 120 or let the legs grow.
- Tried at six sizes from 60 × 20 × 30 to 181 × 55 × 112, and at 1 and 1000 a side: every part stays inside the box. 20 parts at the default size.
- **Tower:** a second style later, with three levels of the same rods between two upright frames. It starts at a different size, so it waits for the small change that [dining.md](dining.md) describes (a style of a plain template with its own start size).

**Planters, sizes seen**

| Kind | W × D × H |
|---|---|
| Wooden trough | 80 × 40 × 27; 40 × 27 × 27 |
| Plastic trough | 80 × 40 × 40; 39–99 × 14 × 17 (railing size) |
| Square cube | 30, 39 and 39.5 a side |
| Tall square | 25, 40, 65 and 78 high (base not clear) |
| Trough on legs | 79 × 29 × 76; 82 × 28 × 86 (order of sizes worked out) |
| With a trellis | 80 × 40 × 121.5 and 136; 40 × 40 × 121.5, 136 and 142 |
| Round pot | Ø38–40 × 33–57; Ø50 × 36; Ø60 × 43 |

**Planters, how to draw them**

- **Trough, cube and tall:** one shape. `frame` with walls 2 thick, and a dark `panel` inside for the soil, a little below the rim. 5 parts.
- **On legs:** the same trough, 28 deep, raised on `legs`. A taller item gets longer legs, not a deeper trough. Below 28 high it has no legs.
- **Trellis:** the trough stays at most 40 high. Thin upright and level slats stand at the back (-Z), placed by `modules` about 12 apart (our choice). 20 parts at 80 × 40 × 136.
- **Round pot:** belongs to the potted plant in [living-room.md](living-room.md): a cylinder with `taper`.
- **Soil colour:** `shade: -0.6` darkens the item's own colour, so a white planter gets grey soil. That is enough to read as an open box; no blocker. Plants in it do need fixed colours, like the potted plant, so this draft leaves them out.
- Tried at six real sizes, and at 1 and 1000 a side: every part stays inside the box, except the trellis at 1 a side, whose slats need a cap by the item's width and depth.
- Something dropped on a planter stands at rim height, as on every hollow template. Fine here.

**Ready to file: clothes airer**

- Title: "Draw a winged clothes airer".
- One new template, `clothes-airer`. Useful in every flat, not only on balconies.
- Sizes: 157–181 × 55–66 × 93–112, default 180 × 55 × 105.
- Tests: every part stays inside the item's box at any size; rods are added as the depth grows and keep their thickness; the feet stay inside the width.
- Blocked by nothing.

**Ready to file: planter**

- Title: "Draw a planter: trough, raised and trellis styles".
- One new template, `planter`.
- Sizes: 40–100 × 14–40 × 17–142, default 80 × 40 × 40. The raised style is best at 80 × 30 × 80 and the trellis at 80 × 40 × 136.
- Tests: every part stays inside the item's box at any size; walls keep their thickness; the legs grow with the height and the trough doesn't; slats are added, never widened.
- Blocked by a start size per style, for the raised and trellis styles. The trough alone is blocked by nothing.

## Gaps and what was filed

Seventh pass (2027-01-02): nothing filed, still at the cap of 5 (#147, #148, #149, #150, #153). Order: lounge sofa, bistro set, sun lounger, clothes airer, planter, then the rule for the space under items, then the parasol.

Sixth pass (2027-01-01): nothing filed, still at the cap of 5 (#147, #148, #149, #150, #153). New order: lounge sofa, bistro set, sun lounger, then the rule for the space under items, then the parasol.

Fifth pass (2026-12-26): nothing filed, still at the cap of 5 (#147, #148, #149, #150, #153). The lounge sofa and the bistro set are ready to file as written above; the order is unchanged.

Nothing filed in the fourth pass: catalog issues are still at the cap of 5 (#147, #148, #149, #150, #153). The lounge corner sofa stays first, then the bistro set. All fourth-pass pieces go after the earlier ones: trellis planter with the planter, swing set with the swing bench, and the rest are low priority because most homes here have a balcony or terrace, not a garden.

Nothing filed in the third pass: catalog issues are still at the cap of 5 (#147, #148, #149, #150, #153). The lounge corner sofa stays first. Third-pass gaps:

| Third-pass gap | Why it matters | Next |
|---|---|---|
| Winged clothes airer | everyday piece in flats, indoors and on balconies; thin rods only | after the bistro set |
| Hot tub and above-ground pool | large footprint that decides a terrace layout; one shared template | after the parasol |
| Raised bed | simple trough on legs; do with the planter | with the planter |
| Patio heater, fire pit | small footprint, distinctive outline | later |
| Balinese bed | reuse the sun lounger and gazebo parts | after both |
| Shed, outdoor kitchen | gardens and large terraces only; the kitchen waits for the base unit | later |
| Wall airer, solar shower | thin, niche pieces | low priority |

Nothing filed in the second pass either: catalog issues are still at the cap of 5 (#147, #148, #149, #150, #153). The order of the first table below stands; second-pass gaps go after it:

| Second-pass gap | Why it matters | Next |
|---|---|---|
| Pergola and gazebo | the largest outdoor structure; decides where a terrace is shaded; posts and a roof frame are simple to draw | after the parasol |
| Awning | the most common shade on Spanish balconies; a wall-mounted piece with no floor footprint | with the pergola, as a wall-mounted item |
| Railing-hung balcony table | a very common small-balcony fix; needs a railing mount or a fixed height | after the bistro set |
| Privacy screen and fence panel | cheap, common on balconies; a thin box with slats | small issue, close to `wall-panel` |
| Swing bench, hammock with stand, garden bench | garden pieces; the bench could be a slatted style of a bench template | later |

First-pass gaps:

Nothing filed in the first pass: catalog issues are at the cap of 5 (#147, #148, #149, #150, #153).

| Gap | Why it matters | Next |
|---|---|---|
| Lounge corner sofa (woven and slatted styles), with matching sofa and armchair | the defining terrace piece; low deep blocks and woven or slatted surfaces are new looks | file first when a slot opens, likely as outdoor styles of `sofa` and `armchair` |
| Bistro table and folding chair | the most common balcony furniture; X frames and slatted seats are new part shapes | file second |
| Sun lounger | common for terraces and pools; a long frame with a tilted back | file third |
| Parasol (centre and offset) | big footprint that matters for planning; canopy and arm are new shapes | file fourth |
| Outdoor dining table and stackable chair | could be slatted styles of `table` and `chair` | as styles once those exist (#120) |
| Storage box, outdoor cabinet, planter | simple boxes; close to the existing `box` and `wardrobe` | small issue when a slot opens |
| Barbecue, hanging egg chair | less common; barbecue matters for gardens and Portuguese terraces (churrasqueira) | later |

## Sources

- Seventh pass, clothes airers: [Leroy Merlin 168 × 95 × 55](https://www.leroymerlin.es/productos/tendedero-plegable-con-alas-aluminio-20-metros-de-tendido-168-x-95-x-55-cm-14608132.html), [Carrefour Pegasus 150](https://www.carrefour.es/tendedero-con-alas-leifheit-pegasus-150/VC4A-13464345/p), [El Corte Inglés Solid 180](https://www.elcorteingles.es/hogar/A43225256-tendedero-con-alas-solid-180-pegasus-leifheit/), [Continente Vileda 18 m](https://www.continente.pt/produto/estendal-chao-aco-18m-universal-vileda-4723486.html), [MediaMarkt Stand V20](https://www.mediamarkt.es/es/product/_tendedero-plegable-newlux-stand-v20-blanco-163973269.html), [MediaMarkt Bold V22](https://www.mediamarkt.es/es/product/_tendedero-plegable-newlux-bold-v22-blanco-163973272.html), [MediaMarkt Wood V35](https://www.mediamarkt.es/es/product/_tendedero-plegable-newlux-wood-v35-blanco-163973271.html), [MediaMarkt tower 126 × 63.5 × 168](https://www.mediamarkt.es/es/product/_tendedero-newlux-bastion-v40-126x635x168cm-151986139.html), [Cofan tower 70 × 60 × 137](https://www.cofan.es/images/content/FichasTecnicas/ftpFichaTecnica5303.pdf)
- Seventh pass, planters: [Leroy Merlin PT wood 80 × 40 × 28](https://www.leroymerlin.pt/produtos/floreira-de-madeira-retangular-80x40x28cm-14098553.html), [Leroy Merlin PT plastic 80 × 40](https://www.leroymerlin.pt/produtos/floreira-de-plastico-capri-xl-80x40cm-taupe-17818346.html), [El Corte Inglés wood 80 × 40 × 27](https://www.elcorteingles.es/bricor/A47279536-jardinera-madera-rectangular-rustica-80-x-40-x-27-cm-62-l/), [Leroy Merlin Sylva 79 × 29 × 76](https://www.leroymerlin.es/productos/jardinera-rectangular-de-madera-naterial-sylva-79-x-28-75-x-76-25-cm-marron-96033640.html), [Leroy Merlin planter with stand 82 × 28 × 86](https://www.leroymerlin.es/productos/juego-de-jardinera-y-soporte-de-madera-balcon-beige-82x28x86-cm-85852898.html), [Leroy Merlin railing size](https://www.leroymerlin.es/productos/jardinera-rectangular-de-polipropileno-artevasi-madagascar-59-x-14-1-x-17-cm-gris-83397777.html), [Leroy Merlin cube 39.5](https://www.leroymerlin.es/productos/maceta-cuadrada-de-polipropileno-keter-imitacion-39-5-x-39-5-x-39-5-cm-marron-17782450.html), [Leroy Merlin Pisa, tall](https://www.leroymerlin.es/productos/maceta-cuadrada-de-polipropileno-artevasi-pisa-14-x-26-x-14-cm-gris-82392622.html), [Leroy Merlin PT trellis 80 × 40 × 136](https://www.leroymerlin.pt/produtos/vaso-de-jardim-com-trelica-azul-acinzentado-80x40x136-cm-pp-vidaxl-85332664.html), [Leroy Merlin PT trellis 40 × 40 × 142](https://www.leroymerlin.pt/produtos/maison-exclusive-vaso-floreira-jardim-c-trelica-40x40x142-cm-pp-cinzento-claro-92814799.html), [Leroy Merlin round Ø60 × 43](https://www.leroymerlin.es/productos/maceta-redonda-de-polipropileno-artevasi-venezia-60-cm-y-43-cm-altura-gris-17519292.html)
- Sixth pass, loungers: [Leroy Merlin Lyra II 63 × 95 × 207](https://www.leroymerlin.es/productos/tumbona-de-jardin-de-aluminio-naterial-lyra-ii-antracita-de-63x95x207-cm-84494096.html), [Leroy Merlin Medena 69 × 94 × 200](https://www.leroymerlin.es/productos/tumbona-de-jardin-naterial-medena-de-aluminio-de-69x94x200-cm-82510038.html), [Leroy Merlin Lyra 75 × 103 × 200](https://www.leroymerlin.es/productos/tumbona-sin-cojin-de-jardin-lyra-de-aluminio-blanco-75x103x200-cm-90339843.html), [Leroy Merlin Clara 195 × 36 × 74](https://www.leroymerlin.es/productos/tumbona-sin-cojin-de-jardin-clara-de-aluminio-beige-195x36x74-cm-91233379.html), [Leroy Merlin Sunset, wood](https://www.leroymerlin.es/productos/tumbona-de-madera-sunset-70-5x36x195-cm-91709844.html), [Leroy Merlin Sirolo, resin](https://www.leroymerlin.es/productos/tumbona-de-jardin-sirolo-de-resina-antracita-de-60x29x186-cm-83739525.html), [Leroy Merlin Dream, resin](https://www.leroymerlin.es/productos/tumbona-sin-cojin-dream-de-polipropileno-marron-58x42x199-cm-16153221.html), [Leroy Merlin Antibes, resin](https://www.leroymerlin.es/productos/tumbona-de-jardin-sin-cojin-de-polipropileno-antibes-marron-80x74x190-cm-81927635.html), [IKEA NÄMMARÖ](https://www.islas.ikea.es/lagomera/es/pd/nammaro-tumbona-tinte-marron-claro-art-30503354), [Decathlon folding 190 × 56 × 28](https://www.decathlon.es/es/p/mp/tumbona-plegable-outsunny-190x56x28-cm-verde/835223ca-0351-4a38-ada5-a85f4408763f/c37), [Decathlon folding 187 × 58 × 28](https://www.decathlon.es/es/p/mp/tumbona-plegable-outsunny-187x58x28-cm-verde/d1784688-0a31-449e-a606-06eff0291818/c9), [Decathlon folding 190 × 60 × 31](https://www.decathlon.es/es/p/mp/tumbona-plegable-outsunny-190x60x31-cm-gris/0d74bf72-7486-423e-af42-302293cb3a15/c251)
- Sixth pass, parasols: [Leroy Merlin offset 300 × 295](https://www.leroymerlin.es/productos/parasol-cuadrado-excentrico-3x3m-beige-300x295x250-cm-82666871.html), [Leroy Merlin Aura 286](https://www.leroymerlin.es/productos/parasol-excentrico-de-aluminio-acero-naterial-aura-blanco-286x286-cm-82232810.html), [Leroy Merlin Aura 293 × 386](https://www.leroymerlin.es/productos/parasol-excentrico-rectangular-de-aluminio-acero-naterial-aura-sage-293x386-cm-83719273.html), [Decathlon offset 296 × 296 × 265](https://www.decathlon.es/es/p/mp/sombrilla-inclinable-con-manivela-outsunny-296x296x265-cm-beige/13a12cd5-b065-465d-9ade-1132d834aab3/c30), [Decathlon offset 294 × 294 × 270](https://www.decathlon.es/es/p/mp/sombrilla-outsunny-294x294x270-cm-caqui/f28153a8-7567-4bd2-91be-4b147731aa3b/c27), [Decathlon offset 290 × 290 × 243](https://www.decathlon.es/es/p/mp/parasol-excentrico-outsunny-290x290x243-cm-caqui/a9120b51-0011-48c2-83b7-360d87883a35/c9), [Decathlon centre pole Ø300 × 252](https://www.decathlon.es/es/p/mp/sombrilla-outsunny-300x300x252-cm-marron/6dd75139-f707-4554-a338-cf7aa47e9923/c27), [MediaMarkt offset 290](https://www.mediamarkt.es/es/product/_parasol-monstershop-excentrico-180275751.html), [El Corte Inglés concrete base](https://www.elcorteingles.es/hogar/A25701922-base-de-parasol-de-hormigon-s-jorge-movelar/), [Decathlon base 60 × 60](https://www.decathlon.es/es/p/mp/base-de-sombrilla-outsunny-60x60x36-cm-negro/16f4f513-3ba6-4321-8ac7-bfedc93d063c/c1), [Decathlon base 78 × 78](https://www.decathlon.es/es/p/mp/base-para-sombrilla-outsunny-78x78x40-cm-negro/10a4e136-baf3-4aeb-b425-4d31112ca318/c1)
- Fifth pass, lounge sofas: [IKEA NÄMMARÖ corner, 4 seats](https://www.islas.ikea.es/elhierro/es/pd/nammaro-sofa-de-esquina-modular-de-4-plazas-tinte-marron-claro-spr-09607594), [IKEA NÄMMARÖ corner with cushions](https://www.islas.ikea.es/mallorca/es/pd/nammaro-sofa-modular-esquinero-de-3-plazas-tinte-marron-claro-spr-59607520), [IKEA NÄMMARÖ corner without cushions](https://www.islas.ikea.es/menorca/es/pd/nammaro-sofa-de-esquina-modular-de-3-plazas-tinte-marron-claro-spr-49610293), [Leroy Merlin Tectake set](https://www.leroymerlin.es/productos/tectake-conjunto-de-asientos-de-aluminio-resistente-a-intemperie-92235551.html), [Carrefour acacia corner](https://www.carrefour.es/sofa-de-esquina-para-exteriores-natural-vidaxl/8721359488913/p), [Worten woven set](https://www.worten.pt/produtos/conjunto-de-11-sofas-de-jardim-com-almofadoes-vime-pe-preto-maison-exclusive-mrkean-8721535567913), [Vetonek woven set](https://vetonek.com/en/products/set-muebles-de-jardin-4-piezas-y-cojines-ratan-sintetico-marron-46), [vidaXL corner 73 × 73 × 65](https://www.vidaxl.com.au/e/vidaxl-garden-sofa-corner-with-cushions-73x73x65-cm-solid-wood-acacia/8721012467347.html), [IKEA DUVHOLMEN back cushion](https://www.ikea.com/es/gl/p/duvholmen-coxin-interior-respaldo-exterior-gris-10391833). The search summary did not always say which page a figure came from; check before filing.
- Fifth pass, slats: [Buildeazy garden seat plan](https://www.buildeazy.com/garden-seat/); the slat sizes come from bench listings the search did not name
- Fifth pass, folding chairs and tables: [IKEA TÄRNÖ chair](https://www.islas.ikea.es/menorca/es/pd/tarno-silla-jardin-negro-tinte-marron-claro-art-90095428), [IKEA TÄRNÖ set](https://www.islas.ikea.es/lagomera/es/pd/tarno-mesa-con-2-sillas-de-exterior-tinte-negro-marron-claro-spr-29575342), [IKEA NÄMMARÖ chair](https://www.islas.ikea.es/menorca/es/pd/nammaro-silla-jardin-tinte-marron-claro-art-50503353), [IKEA ASKHOLMEN set](https://www.islas.ikea.es/menorca/es/pd/askholmen-mesa-con-2-sillas-plegables-ext-marron-oscuro-beige-grisaceo-spr-99575310), [IKEA SUNDSÖ set](https://www.islas.ikea.es/grancanaria/es/pd/sundso-mesa-con-2-sillas-plegables-hueso-hueso-spr-09573259), [vidaXL chairs, black acacia](https://www.vidaxl.com.au/e/vidaxl-folding-chairs-4-pcs-black-solid-wood-acacia/8721012911949.html), [vidaXL chairs, acacia](https://www.vidaxl.com.au/e/vidaxl-folding-garden-chairs-6-pcs-solid-wood-acacia/8720286980644.html)
- Fifth pass, loungers: [Carrefour acacia lounger](https://www.carrefour.es/tumbona-con-cojin-madera-maciza-de-acacia-vidaxl/8718475502005/p), [IKEA NÄMMARÖ lounger](https://www.islas.ikea.es/lagomera/es/pd/nammaro-tumbona-tinte-marron-claro-art-30503354)
- Lounge sets: [Leroy Merlin rattan corner set](https://www.leroymerlin.es/productos/sofa-rinconera-mesa-2-puffs-de-ratan-pe-muebles-de-jardin-y-terraza-gris-87402637.html), [Leroy Merlin Calypso](https://www.leroymerlin.es/productos/set-de-jardin-naterial-calypso-de-aluminio-gris-para-5-personas-83719894.html), [Leroy Merlin 8-seat L set](https://www.leroymerlin.es/productos/conjunto-muebles-jardin-exterior-en-l-de-hierro-8-plazas-con-cojines-3-sofas-2-sillones-de-ratan-pe-mesa-de-cristal-efecto-madera-beige-78340589.html), [Leroy Merlin L set with bench](https://www.leroymerlin.es/productos/conjunto-de-muebles-de-jardin-exterior-en-l-de-hierro-para-8-plazas-con-cojines-3-sofas-sillones-en-ratan-pe-1-banco-tapizado-mesa-gris-oscuro-77984747.html), [Leroy Merlin Medena](https://www.leroymerlin.es/productos/set-de-muebles-de-jardin-de-aluminio-y-ratan-naterial-medena-7-personas-82510027.html), [Leroy Merlin PT corner sofa](https://www.leroymerlin.pt/produtos/sofa-de-canto-mesa-2-puffs-rattan-pe-moveis-de-jardim-e-exterior-cinza-87402637.html)
- Balcony tables and chairs: [IKEA SUNDSÖ table](https://www.islas.ikea.es/menorca/es/pd/sundso-mesa-antracita-art-90575507), [IKEA SUNDSÖ table and chairs](https://www.ikea.com/co/es/p/sundsoe-mesa-y-2-sillas-plegables-s29573258), [Leroy Merlin Solis Ø90](https://www.leroymerlin.es/productos/mesa-para-balcon-plegable-de-madera-solis-de-90x72-cm-82232537.html), [Leroy Merlin Elia](https://www.leroymerlin.es/productos/mesa-para-balcon-de-acero-de-elia-de-80x70-cm-82232543.html), [Leroy Merlin Flora](https://www.leroymerlin.es/productos/mesa-de-jardin-plegable-de-acero-flora-gris-de-70x71x70-cm-81956320.html), [Leroy Merlin Vera](https://www.leroymerlin.es/productos/mesa-de-balcon-de-metal-naterial-vera-de-40x35-cm-82509549.html)
- Dining sets: [Leroy Merlin Outsunny 150 × 90](https://www.leroymerlin.es/productos/conjunto-de-jardin-outsunny-metal-textilene-blanco-y-gris-150x90x72-cm-75621641.html), [Leroy Merlin Bolonia 200 × 100](https://www.leroymerlin.es/productos/conjunto-comedor-mesa-jardin-200x100-cm-y-6-sillas-ratan-sintetico-y-aluminio-bolonia-86414116.html), [Leroy Merlin Harmony 160](https://www.leroymerlin.es/productos/mesa-de-jardin-de-comedor-de-resina-harmony-multicolor-de-160x74x90-cm-17369163.html), [Leroy Merlin Osaka extendable](https://www.leroymerlin.es/productos/conjunto-mesa-jardin-osaka-160-80x80-cm-y-4-sillas-aluminio-blanco-osaka-86336991.html), [Leroy Merlin Jambi Portals](https://www.leroymerlin.es/productos/conjunto-de-jardin-de-madera-de-teca-y-aluminio-jambi-portals-de-6-plazas-plazas-72128253.html)
- Loungers: [IKEA NÄMMARÖ](https://www.islas.ikea.es/lagomera/es/pd/nammaro-tumbona-tinte-marron-claro-art-30503354), [IKEA SEGERÖN](https://www.islas.ikea.es/grancanaria/es/pd/segeron-tumbona-blanco-beige-beige-spr-79494857), [IKEA STRANDÖN](https://www.islas.ikea.es/tenerife/es/pd/strandon-tumbona-multicolor-art-70600466)
- Parasols: [Leroy Merlin offset 3 × 3](https://www.leroymerlin.es/productos/parasol-cuadrado-excentrico-3x3m-beige-300x295x250-cm-82666871.html), [Leroy Merlin Aura 290](https://www.leroymerlin.es/productos/parasol-excentrico-cuadrado-de-aluminio-acero-naterial-aura-blanco-290x290-cm-83811976.html), [Leroy Merlin Aura 281 × 386](https://www.leroymerlin.es/productos/parasol-excentrico-de-aluminio-acero-naterial-aura-blanco-281x386-5-cm-82232819.html), [Leroy Merlin Avea 200 × 300](https://www.leroymerlin.es/productos/parasol-rectangular-de-aluminio-acero-naterial-avea-marron-200x300-cm-82232856.html), [Leroy Merlin centre pole Ø250](https://www.leroymerlin.es/productos/parasol-de-mastil-central-redondo-de-acero-comatex-d250-beige-250-cm-13016045.html), [Decathlon 300 × 300 × 252](https://www.decathlon.es/es/p/mp/sombrilla-outsunny-300x300x252-cm-marron/6dd75139-f707-4554-a338-cf7aa47e9923/c27)
- Hanging chairs: [Leroy Merlin Ovo](https://www.leroymerlin.es/productos/balancin-colgante-de-acero-naterial-ovo-natural-99x184x135-cm-83984503.html), [MediaMarkt vidaXL](https://www.mediamarkt.es/es/product/_silla-colgante-vidaxl-4007410-142846160.html), [Decathlon stand](https://www.decathlon.es/es/p/mp/soporte-silla-colgante-outsunny-178x143x180-cm-negro/44fc8cae-8b00-4571-92df-80b5bd52a36c/c1)
- Storage: [Leroy Merlin Keter Cortina 570 L](https://www.leroymerlin.es/productos/arcon-de-resina-para-exterior-keter-cortina-151-7-x-70-x-72-5-cm-y-capacidad-de-570-l-87913726.html), [Leroy Merlin Naterial 270 L](https://www.leroymerlin.es/productos/arcon-de-resina-para-exterior-naterial-flint-box-116-7x57x45-cm-y-capacidad-de-270-l-16635801.html), [Keter Springwood](https://www.keter.com/es-es/almacenaje-exterior/arcones-de-exterior/arcon-de-exterior-springwood-123x54x57-cm-y-305l-marron-252661.html), [Keter Ontario](https://www.keter.com/es-es/almacenaje-exterior/arcones-de-exterior/arcon-de-exterior-ontario-147x83x86-cm-y-870l-marron-235131.html), [Leroy Merlin Keter Store It Out Midi](https://www.leroymerlin.es/productos/armario-de-polipropileno-para-exterior-keter-store-it-out-midi-130-x-110-x-71-5-cm-y-capacidad-de-800l-beige-90089784.html), [Leroy Merlin outdoor cabinet](https://www.leroymerlin.es/productos/armario-de-exterior-mueble-de-jardin-marron-arena-65x45x97h-cm-83109777.html)
- Second pass, railing tables: [ManoMano Relaxdays 55 × 70 × 65](https://www.manomano.es/p/relaxdays-mesa-balcn-plegable-mesita-auxiliar-para-colgar-de-barandilla-altura-regulable-55x70x65-cm-madera-gris-48529284), [ManoMano Costway 40 × 60](https://www.manomano.es/p/costway-mesa-colgante-plegable-de-balcon-altura-ajustable-en-3-niveles-barandas-de-3-15-cm-mesa-plegable-balcon-terraza-40x60cm-hasta-30kg-cafe-81543305), [Sklum Delawer](https://www.sklum.com/es/comprar-mesas-de-comedor-de-jardin/129520-mesa-de-jardin-colgante-y-plegable-rectangular-635x58-cm-delawer.html?id_c=345621)
- Second pass, swing benches, hammocks and benches: [Leroy Merlin Medena swing bench](https://www.leroymerlin.es/productos/balancin-de-acero-naterial-medena-efecto-madera-216x185x152-cm-83813057.html), [Leroy Merlin PT Outsunny swing 175 × 118 × 159](https://www.leroymerlin.pt/produtos/baloico-de-jardim-de-3-lugares-outsunny-cinzento-metal-poliester-e-textilene-175x118x159cm-86309932.html), [Decathlon hammock 310 × 117 × 105](https://www.decathlon.es/es/p/mp/hamaca-outsunny-310x117x105-cm-azul-y-blanco/25aecaec-9911-4728-a8c2-6c68e977d471/c5), [IKEA NÄMMARÖ bench](https://www.islas.ikea.es/lapalma/es/pd/nammaro-banco-jardin-tinte-marron-claro-art-60510310), [Leroy Merlin resin bench Diva](https://www.leroymerlin.es/productos/banco-resina-diva-114x55x82-blanco-32841235.html), [Leroy Merlin fir bench 98 × 50](https://www.leroymerlin.es/productos/banco-de-jardin-patas-en-forma-de-rueda-madera-de-abeto-marron-98x50x39-5-76932847.html)
- Second pass, pergolas, gazebos and awnings: [Leroy Merlin attached pergola 400 × 350](https://www.leroymerlin.es/productos/pergola-de-aluminio-adosada-con-toldo-naterial-de-400-x-350-cm-gris-84478373.html), [Leroy Merlin attached pergola 350 × 260](https://www.leroymerlin.es/productos/pergola-de-aluminio-adosada-con-toldo-naterial-de-350-x-260-cm-negro-83812010.html), [Leroy Merlin bioclimatic Genova 406 × 300 × 250](https://www.leroymerlin.es/productos/pergola-bioclimatica-de-aluminio-adosada-genova-gris-oscuro-y-lama-blanca-de-406-x-300-x-250-cm-motorizada-83829196.html), [Leroy Merlin Astra 363 × 363 × 248](https://www.leroymerlin.es/productos/pergola-bioclimatica-de-aluminio-naterial-astra-gris-y-lama-gris-claro-de-363-x-363-x-248-cm-manual-94629036.html), [Leroy Merlin Elliot 617 × 300](https://www.leroymerlin.es/productos/pergola-de-aluminio-adosada-con-cubierta-elliot-de-617-x-300-cm-gris-85089123.html), [Leroy Merlin gazebo 299 × 299 × 262](https://www.leroymerlin.es/productos/gazebo-de-jardin-con-cortinas-3x3m-pardo-299x299x262-cm-82706291.html), [Leroy Merlin Outsunny gazebo 400 × 300 × 280](https://www.leroymerlin.es/productos/cenador-de-jardin-outsunny-acero-poliester-crema-400x300x280-cm-78942558.html), [Leroy Merlin awning Zefir 295 × 250](https://www.leroymerlin.es/productos/toldo-brazo-extensible-2-95x2-5m-para-terraza-zefir-ii-cofre-gris-motorizado-con-mando-tela-poliester-gris-naterial-95497714.html), [Leroy Merlin awning Shibuya 250 × 150](https://www.leroymerlin.es/productos/toldo-brazo-extensible-2-5x1-5m-para-terraza-shibuya-estructura-blanca-manual-con-manivela-tela-acrilica-beige-86610733.html), [Leroy Merlin awning Loby 395 × 350](https://www.leroymerlin.es/productos/toldo-brazo-extensible-3-95x3-5m-para-terraza-loby-cofre-gris-motorizado-con-mando-tela-acrilica-gris-naterial-91451457.html)
- Second pass, screens: [Leroy Merlin fixed wooden lattice 90 × 180](https://www.leroymerlin.es/productos/celosia-fija-de-madera-marron-90-x-180-cm-13226472.html), [Leroy Merlin Yota 60 × 180](https://www.leroymerlin.es/productos/celosia-fija-yota-de-madera-60-x-180-cm-81912653.html), [Leroy Merlin fence panel 90 × 180](https://www.leroymerlin.es/productos/panel-de-valla-de-madera-cerland-90-x-180-cm-82717614.html), [Leroy Merlin bamboo extensible 1 × 2 m](https://www.leroymerlin.es/productos/celosia-extensible-de-bambu-tostado-de-1-x-2-m-85293847.html), [Leroy Merlin PVC extensible 50 × 150](https://www.leroymerlin.es/productos/celosia-extensible-de-pvc-blanco-50x150-cm-11894022.html)
- Barbecues and planters: [Leroy Merlin Aktive kettle](https://www.leroymerlin.es/productos/barbacoa-carbon-portatil-con-dos-parrillas-aktive-85276930.html), [Leroy Merlin Naterial II](https://www.leroymerlin.es/productos/barbacoa-de-carbon-naterial-ii-recomendada-para-menos-de-6-comensales-90881830.html), [Leroy Merlin masonry Luna](https://www.leroymerlin.es/productos/barbacoa-de-obra-movelar-luna-de-ladrillo-y-hormigon-para-madera-y-carbon-recomendado-para-menos-de-6-personas-15231216.html), [Leroy Merlin PT Maipu churrasqueira](https://www.leroymerlin.pt/produtos/churrasqueira-com-bancada-apoio-165x58x245-cm-movelar-maipu-16336495.html), [Leroy Merlin Deroma Venezia planter](https://www.leroymerlin.es/productos/jardinera-rectangular-de-arcilla-deroma-venezia-53-x-17-x-20-cm-rojo-terracota-686133.html), [Leroy Merlin Jara planter](https://www.leroymerlin.es/productos/maceta-rectangular-de-polietileno-newgarden-jara-60-x-18-x-20-cm-negro-17555951.html), [El Corte Inglés wooden planter 80 × 40](https://www.elcorteingles.es/bricor/A47279536-jardinera-madera-rectangular-rustica-80-x-40-x-27-cm-62-l/)
- Third pass, clothes airers: [Leroy Merlin 168 × 95 × 55](https://www.leroymerlin.es/productos/tendedero-plegable-con-alas-aluminio-20-metros-de-tendido-168-x-95-x-55-cm-14608132.html), [MediaMarkt 180 × 55 × 112](https://www.mediamarkt.es/es/product/_tendedero-plegable-newlux-stand-v20-blanco-163973269.html), [MediaMarkt 176 × 61 × 104](https://www.mediamarkt.es/es/product/_tendedero-plegable-newlux-wood-v35-blanco-163973271.html), [Leroy Merlin PT concertina 75](https://www.leroymerlin.pt/produtos/estendal-acordeao-aluminio-lacado-75cm-14670516.html), [Leroy Merlin PT concertina 120](https://www.leroymerlin.pt/produtos/estendal-acordeao-aluminio-120cm-12757724.html), [Leroy Merlin PT telescopic 103 × 6 × 12](https://www.leroymerlin.pt/produtos/estendal-extensivel-de-parede-8-1-m-103x6x12-cm-leifheit-telegant-81-protect-plus-11824596.html)
- Third pass, heaters and fire pits: [Leroy Merlin tabletop pyramid 23 × 23 × 89](https://www.leroymerlin.es/productos/estufa-gas-exterior-outsunny-aluminio-acero-inoxidable-bronce-23x23x89-cm-842-393v40dr-98555843.html), [Repsol tall pyramid](https://www.repsol.es/tienda/producto/hobeto-estufa-piramide-alta-inox/), [Repsol low pyramid](https://www.repsol.es/tienda/producto/estufa-pir-mide-baja-acero-hobeto), [Repsol mushroom](https://www.repsol.es/tienda/producto/hobeto-estufa-seta-negra/), [mushroom sizes, a Chilean shop](https://www.paris.cl/estufa-a-gas-exterior-terraza-setax-white-MKMZ4SFTIZ.html), [Leroy Merlin fire basket Ø54 × 39](https://www.leroymerlin.es/productos/brasero-de-metal-redondo-de-54-x-39-cm-con-proteccion-contra-chispas-atizador-portatil-para-jardin-camping-color-negro-97294680.html), [Leroy Merlin PT bowl Ø56](https://www.leroymerlin.pt/produtos/braseiro-56-cm-naterial-aoma-86798165.html), [Leroy Merlin FR bowl Ø75 × 65](https://www.leroymerlin.fr/produits/brasero-braseo-diam-75cm-h-65cm-naterial-84178235.html), [Leroy Merlin gas fire table](https://www.leroymerlin.es/productos/mesa-de-exterior-gris-con-brasero-de-gas-loa-16-kw-94349683.html)
- Third pass, Balinese beds: [Leroy Merlin wood 185 × 198 × 200](https://www.leroymerlin.es/productos/cama-balinesa-madera-moderna-90105328.html), [Leroy Merlin aluminium 2 × 2 m](https://www.leroymerlin.es/productos/cama-balinesa-cancun-de-aluminio-blanco-de-2-x-2-m-91909431.html), [Leroy Merlin PT 180 × 200](https://www.leroymerlin.pt/produtos/cama-balinesa-em-aluminio-branco-e-almofadas-cinzentas-balinese-86287186.html)
- Third pass, hot tubs, pools and showers: [Leroy Merlin spa Ø196 × 71](https://www.leroymerlin.es/productos/spa-de-exterior-hinchable-bestway-de-196x71x196cm-con-6-plazas-82812031.html), [Leroy Merlin PT spa Ø204 × 70](https://www.leroymerlin.pt/produtos/mspa-spa-insuflavel-circular-starry-4-6-pessoas-96600574.html), [El Corte Inglés square spa 175 × 175 × 71](https://www.elcorteingles.es/bricor/A200481856-spa-hinchable-intex-175-x-175-x-71-cm-greys/), [ManoMano square spa 185 × 185 × 65](https://www.manomano.es/p/spa-hinchable-sunspa-cuadrado-negro-6-personas-185-x-185-x-65-cm-3700684107435-s7107487-sunspa-34407774), [Leroy Merlin PT pool 300 × 200 × 75](https://www.leroymerlin.pt/produtos/piscina-tubular-retangular-3x2x0-75-m-intex-82052444.html), [Leroy Merlin PT pool 400 × 200 × 122](https://www.leroymerlin.pt/produtos/piscina-retangular-400x200-122-cm-desmontavel-com-bomba-de-filtro-prism-frame-intex-82824254.html), [Leroy Merlin pool 549 × 274 × 122](https://www.leroymerlin.es/productos/piscina-tubular-de-pvc-multicolor-rectangular-5-49x2-74x1-22-m-con-depuradora-de-cartucho-y-escalera-de-seguridad-bestway-82475148.html), [Leroy Merlin solar shower](https://www.leroymerlin.es/productos/ducha-solar-gre-de-pvc-de-40-l-con-lavapies-82535246.html), [Decathlon solar shower 19 × 20 × 217](https://www.decathlon.es/es/p/mp/ducha-solar-40l-con-cabezal-de-ducha-outsunny-19x20x217cm-negro/19eb4491-f0cb-4f63-bb48-a8c471311501/c1)
- Third pass, sheds: [Leroy Merlin 130 × 192 × 198](https://www.leroymerlin.es/productos/caseta-de-resina-manor-4x6-de-130x198x192-cm-y-2-2-m2-con-16-mm-espesor-y-puerta-batiente-simple-keter-82922608.html), [Leroy Merlin 185 × 152 × 226](https://www.leroymerlin.es/productos/caseta-de-resina-manor-6x5-de-185x226x152-cm-y-2-5-m2-con-16-mm-espesor-y-doble-puerta-abatible-keter-82836069.html), [Leroy Merlin flat roof 152 × 91 × 192](https://www.leroymerlin.es/productos/caseta-de-resina-flat-de-152x192x91-cm-y-1-37-m2-con-12-mm-espesor-y-puerta-batiente-simple-hoggar-88952909.html), [Leroy Merlin 340 × 218 × 226](https://www.leroymerlin.es/productos/caseta-de-resina-artisan-de-340x226x218-cm-y-7-4-m2-con-20-mm-espesor-y-doble-puerta-abatible-keter-80181543.html), [Leroy Merlin 256 × 332 × 243](https://www.leroymerlin.es/productos/caseta-de-resina-factor-de-256-5x243x332-cm-y-8-1-m2-16718695.html)
- Third pass, outdoor kitchens: [Leroy Merlin steel sink module](https://www.leroymerlin.es/productos/modulo-para-cocina-de-exterior-de-acero-inoxidable-con-fregadero-ilo-90-x-55-3-x-73-cm-86798186.html), [Leroy Merlin concrete sink module](https://www.leroymerlin.es/productos/modulo-para-cocina-de-exterior-de-hormigon-con-fregadero-plan-venit-77-x-47-x-110-cm-82504783.html), [Leroy Merlin aluminium barbecue base](https://www.leroymerlin.es/productos/modulo-para-cocina-de-exterior-de-aluminio-base-para-barbacoa-europa-90-x-60-x-108-5-cm-84178199.html), [Leroy Merlin 218 run](https://www.leroymerlin.es/productos/cocina-de-exterior-218x90-cm-barbacoa-ultragrill-modulo-fregadero-y-modulo-frigorifico-98903432.html)
- Third pass, raised beds, bar tables and rugs: [Leroy Merlin table 90 × 40 × 78](https://www.leroymerlin.es/productos/mi-huerto-urban-huerto-urbano-mesa-de-cultivo-mod-romero-m-dimensiones-huerto-alto-lar-900-x-anc-400-xalt-780-mm-l-color-marron-oxidon-94560098.html), [Leroy Merlin metal bed 120 × 85 × 60](https://www.leroymerlin.es/productos/huerto-urbano-metalico-verde-200l-120x85x60-cm-tg-82999350.html), [Leroy Merlin wall bed 120 × 15 × 80](https://www.leroymerlin.es/productos/huerto-urbano-de-pared-tane-estilo-palet-vidahuerto-120x15x80-cm-89760623.html), [Sklum bar table 60 × 60](https://www.sklum.com/es/comprar-mesas-altas-de-bar/117583-mesa-alta-de-bar-cuadrada-60x60-cm-chick.html), [ManoMano counter-height table 121 × 61 × 90](https://www.manomano.es/p/aruba-mesa-de-pie-de-4-plazas-en-acacia-con-cojines-82488302), [IKEA MORUM 160 × 230](https://www.islas.ikea.es/lanzarote/es/pd/morum-alfombra-para-interior-y-exterior-160x230cm-beige-art-20203563), [Leroy Merlin 200 × 200](https://www.leroymerlin.es/productos/alfombra-exterior-interior-polipropileno-waves-200x200cm-tejido-plano-inspire-natural-96035738.html)
- Fourth pass, play: [Decathlon swing 285 × 160 × 181](https://www.decathlon.es/es/p/mp/columpio-infantil-aiyaplay-285x160x181-cm-multicolor/7ed2167c-1b69-483c-a73d-79ef43bdc9bc/c255c5c22), [Decathlon swings 350 × 183 × 200](https://www.decathlon.es/es/p/mp/columpios-para-ninos-aiyaplay-350x183x200-cm-multicolor/5312ffe3-7a67-45fc-addc-f723407c0984/c255c8c22), [Decathlon nest swing](https://www.decathlon.es/es/p/mp/columpio-infantil-aiyaplay-100x100x180-cm-azul/898b364e-dfc1-4328-b238-08c84da3d805/c5), [Decathlon small slide](https://www.decathlon.es/es/p/mp/columpio-y-tobogan-aiyaplay-147-5x160x107-cm-rosa/d601e20b-024c-4052-8903-1315e748e1a2/c24), [Paris.cl 3-in-1](https://www.paris.cl/juego-plastico-3-en-1-tiny-azul-MK9VJ0ZQ9M.html), [Decathlon Mitch tower](https://www.decathlon.es/es/p/mp/parque-infantil-de-madera-mitch-con-2-columpios-y-tobogan-verde/c319223c-7e97-4603-aeec-5d2b0a4d3277/c9), [Decathlon Beach Tower](https://www.decathlon.es/es/p/mp/parque-infantil-beach-tower-gris-blanca-columpio-escalada-tobogan-azul/f0e71555-8bad-4123-ade4-cc2bb8a2d0b8/c5)
- Fourth pass, table tennis: [Decathlon PPT 500.2](https://www.decathlon.es/es/p/segunda-vida-mesa-ping-pong-exterior-plegable-tablero-4-mm-pongori-ppt-500-2/324825-N/m8583712-N), [ManoMano 274 × 152.5](https://www.manomano.es/p/mesa-de-ping-pong-plegable-mesa-de-tenis-de-mesa-profesional-con-4-ruedas-red-2-paletas-y-3-pelotas-para-interior-y-exterior-274x1525x755-cm-azul-85040286), [Decathlon mini](https://www.decathlon.es/es/p/mp/mini-mesa-ping-pong-sportnow-152x76x70-cm-negro/655455b6-57c5-4ce8-8e5a-ba0c3a62fc17/c1), [Decathlon buying guide](https://www.decathlon.es/es/c/htc/las-5-mejores-mesas-de-ping-pong_be0c189c-2bf7-4864-a5cc-1f3746d9c060)
- Fourth pass, bikes and pets: [PcComponentes rack for 3](https://www.pccomponentes.com/homcom-aparcamiento-para-3-bicicletas-soporte-para-aparcar-bicicleta-76x33x27cm), [PcComponentes rack for 4](https://www.pccomponentes.com/homcom-aparcamiento-para-4-bicicletas-soporte-de-acero-110x33x27-cm-negro), [Leroy Merlin rack for 5](https://www.leroymerlin.es/productos/soporte-para-5-bicicletas-en-suelo-de-132x25x33cm-17893015.html), [Leroy Merlin bike hook](https://www.leroymerlin.es/productos/soporte-para-bicicletas-en-de-9x20x17-5cm-10120495.html), [Dancover bike shed](https://dancovershop.com/es-es/products/caseta-para-bicicletas-2-03x1-98x1-57m-4-02m-proshed-antracita), [Decathlon dog house 97 × 72 × 65](https://www.decathlon.es/es/p/mp/caseta-para-perros-de-madera-techo-asfaltico-pawhut-97x72x65-cm-gris/5cfb1017-f4ef-443f-8746-27f9f2350503/c251), [Decathlon dog house 65 × 76 × 63](https://www.decathlon.es/es/p/mp/caseta-para-perros-pawhut-65x75-7x63-cm-gris-y-blanco/77d0b0fc-c864-4ba9-ae7e-7b2d57c0dcf6/c255), [Decathlon dog house 102 × 94 × 103](https://www.decathlon.es/es/p/mp/caseta-para-perros-pawhut-102x94x103-cm-marron-oscuro/c58d5dcf-4235-4c79-a66e-0ab28629b048/c27c306c2)
- Fourth pass, shade and screens: [Leroy Merlin upright awning](https://www.leroymerlin.es/productos/toldo-lateral-instalacion-sin-taladros-altura-regulable-con-manivela-estructura-metalica-color-arena-2-x-2-15-3-05-m-71438787.html), [Leroy Merlin awning 495 × 350](https://www.leroymerlin.pt/produtos/toldo-motorizado-caixa-integral-cinzento-4-95x3-5-m-liso-cinzento-naterial-loby-91451459.html), [Xataka Home: JYSK trellis planter](https://www.xatakahome.com/hogar/jysk-tiene-solucion-barata-obras-para-dar-privacidad-a-tu-terraza-patio-balcon-transforma-vergel)
