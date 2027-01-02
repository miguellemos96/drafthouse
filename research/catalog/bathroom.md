# Bathroom

Researched 2026-12-19. Sizes are width × depth × height in cm, from product pages of Leroy Merlin, Obramat, El Corte Inglés, Sklum and Roca (see Sources). Typical market ranges, not a standard. Rows without a source link are typical ranges, to be checked against a product page before filing.

## What the app has

From `src/model/templates.ts`:

- `toilet` (38 × 68 × 78): floor bowl with a tank at the back.
- `bidet` (37 × 54 × 40).
- `sink` (60 × 45 × 85): a basin on a pedestal.
- `shower-tray` (90 × 90 × 4).
- `bathtub` (170 × 75 × 55): hollow tub.
- `wall-panel`: covers mirrors and wall shelves.

Nothing yet for a vanity unit, a shower screen, a tall bathroom cabinet, a wall-hung toilet, a towel radiator or a mirror cabinet. No open or closed issue covers them.

## Kinds, sizes and parts

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Vanity unit with basin | the usual basin in Spanish shops today; wall-hung (floating, gap under) or on short legs; 1–3 drawers or 2 doors; basin set into the top or sitting on it as a bowl | 50–120 × 39–46 × 45–55 wall-hung, 80–85 on legs; basin top at 85 | 80 × 46 × 50, hung with its top at 85 | carcass, drawer or door fronts, top with basin, optional legs |
| Shower screen | fixed glass panel (walk-in), sliding front, or front plus a fixed side panel; thin metal profile, black or chrome | 70–160 wide × 0.6–0.8 glass × 190–200 high; side panels 70–90 | 120 × 2 × 195 | glass panel(s), profile, wall bar |
| Tall bathroom cabinet | narrow column with 1–2 doors and open shelves, on the floor or hung | 30–40 × 25–35 × 120–180 | 35 × 30 × 160 | carcass, doors, shelves |
| Wall-hung toilet | bowl only, no tank: the cistern is in the wall; frees the floor | 34–37 × 48–56 × 30–40 bowl, seat at 40–42 | 36 × 52 × 35, hung at seat 41 | bowl, seat, flush plate on the wall |
| Mirror cabinet / lit mirror | shallow cabinet with mirrored doors, or a flat mirror with a light strip | 50–100 × 12–18 × 60–80 cabinet; mirror 60–120 × 3 × 60–90 | 80 × 15 × 70 | carcass, mirror doors, light strip |
| Towel radiator | ladder of horizontal tubes between two uprights, on the wall | 45–60 × 8–12 × 70–180 | 50 × 10 × 120 | two uprights, rungs |
| Washer column | the washer under a dryer, in a shelf unit over the toilet or beside it | 60–70 × 60 × 180–200 | 64 × 60 × 190 | frame, two appliances |

Rules of thumb that matter for the plan:

- A wall-hung toilet takes about 48–56 of depth against 65–70 for a floor one with tank (the frame is inside a wall at least 9 thick).
- Vanity basin top at 80–90; leave 70 clear in front of it and of the toilet.
- A sliding 120 screen leaves a gap of about 48 to step through.

## Gaps and what was filed

Nothing filed this round: catalog issues are at the cap of 5 (#147, #148, #149, #150, #153).

| Gap | Why it matters | Next |
|---|---|---|
| Vanity unit | how most people buy a basin now; the pedestal sink alone looks dated | file first when a slot opens; a style of `sink` or its own template |
| Shower screen | most showers have one; a tall thin glass panel on a tray | file second; needs transparent material in the scene |
| Tall bathroom cabinet | common, simple | a style of `wardrobe` or `shelf` |
| Wall-hung toilet | common in remodels | a style of `toilet` |
| Mirror cabinet, towel radiator, washer column | smaller or less common | later |

## Second pass (2026-12-20)

Checked the rows above that had no product source. Still no new bathroom templates; nothing filed (catalog issues at the cap of 5: #147, #148, #149, #150, #153).

| Kind | Checked range W × D × H | Default (revised) | What changed |
|---|---|---|---|
| Tall bathroom cabinet | 26.5–35 × 23–31 × 120–182 (most 30 or 35 wide, 150–180 high); a wider 60 version exists | 35 × 30 × 160 (kept) | confirmed; styles are wall-hung (no feet) or on the floor, with 1–2 doors, sometimes an open middle or a drawer |
| Mirror cabinet | 35–60 × 13–15 × 75–80 | 60 × 15 × 75 | narrower than first noted: 80-wide cabinets are rare; 80-wide is common for flat mirrors |
| Flat or lit mirror | 60–80 × 3 × 70–100; lit ones have a light strip around the edge or a backlight | 80 × 3 × 70 | a flat mirror is already a `wall-panel`; only the light strip is new |
| Towel radiator | 40–56 × 5–10 × 77–122; electric and water-fed look the same | 50 × 8 × 120 | thinner than first noted (5–10 deep) |
| Washer column | 63–73 × 40–67 × 183–208; to take a 60-deep washer it needs 65–67 deep | 67 × 66 × 190 | first default (64 × 60) was too shallow for the appliances |

What this changes for the plan:

- **Mirror cabinet and lit mirror** are both thin wall pieces; a style of `wall-panel` with a frame and an optional light strip covers both.
- **Towel radiator** is a ladder of rungs between two uprights, like a wall shelf; small and simple, a good first wall-mounted bathroom piece after the vanity unit.
- **Washer column** needs to hold the existing `washer` at full depth: inner depth at least 62.
- **Order to file when slots open:** unchanged: vanity unit, shower screen, tall cabinet, wall-hung toilet; then towel radiator and mirror cabinet.

## Third pass (2026-12-21)

Checked the defaults of the templates the app already has, and two pieces it lacks. Bathroom templates unchanged since the second pass. Nothing filed (catalog issues at the cap of 5: #147, #148, #149, #150, #153).

| Kind | Range W × D × H (L × W for trays) | Suggested default | Notes |
|---|---|---|---|
| Shower tray | 80–180 long × 70–90 wide × 2.5–4 high; low "extraplano" resin trays are now the norm | 120 × 80 × 3 | the app's square 90 × 90 is the less common shape; rectangular 120 × 80, 140 × 80 and 160 × 70 fill the listings |
| Built-in bathtub | 140–180 × 70–85 × 37–50 (tub only, no apron) | 170 × 70 × 40 | steel and acrylic look the same from outside; the 55 high of today's default matches a tub with a tiled or panel front |
| Freestanding bathtub | 150–180 × 75–90 × 58–69; oval or soft rectangle, thin rim, sometimes on feet | 170 × 80 × 60 | the usual remodel showpiece; walls lower at the ends than at the middle on some models (shape detail, not needed for a first version) |
| Over-toilet shelf unit | 59–60 × 15–29 × 54–166: either a tall frame standing around the toilet, or a short wall shelf above the tank | 60 × 28 × 166 | parts: two side frames, 2–3 shelves, open below so the toilet fits; the short wall version is a `shelf` already |
| Small bathroom floor shelf | 30–39 × 32–35 × 90–100 | 35 × 33 × 100 | a style of `shelf`; nothing new needed |

What this changes for the plan:

- **Shower tray default:** 120 × 80 × 3 would match what shops sell more often than 90 × 90 × 4. A small change to `shower-tray`; file when a slot opens, after the vanity unit and the shower screen.
- **Bathtub:** a "built-in" style at 40 high (tub only) and a "freestanding" style (rounded outline, thin rim) cover the market; the round outlines from #240 could give the freestanding shape.
- **Over-toilet shelf unit:** a frame with shelves that leaves the bottom 80 or so open; later, after the tall cabinet.
- **Order to file when slots open:** vanity unit, shower screen, tall cabinet, wall-hung toilet, freestanding bathtub, shower tray default; then towel radiator and mirror cabinet.

## Fourth pass (2026-12-23)

Looked at the pieces no earlier pass covered: basins as a separate piece, double and extra-shallow vanity units, bath screens, quadrant showers, shower columns and laundry sinks. Also checked the floor toilet's default. Bathroom templates are unchanged since the third pass, apart from softened edges (#145). Sizes come from search summaries of the shops' listings, not from opening each product page: check a page before filing. Nothing filed (catalog issues at the cap of 5: #147, #148, #149, #150, #153).

| Kind | Range W × D × H | Suggested default | What sets it apart, and the parts |
|---|---|---|---|
| Countertop basin | oval 45–55 × 32–36 × 13–16; rectangular 45–51 × 33–41 × 12–15; round 39–42 across | 48 × 35 × 13, oval | a hollow bowl standing on a vanity unit or worktop; parts: bowl wall, bottom |
| Double vanity unit | 120 × 45–48 × 48–53 wall-hung; about 84–86 high on the floor | 120 × 46 × 53 | same carcass as the single one, two basins, 2–6 drawers or doors |
| Extra-shallow vanity unit | 40 × 22 × 32–60, wall-hung | 40 × 22 × 50 | for a small toilet room; 1–2 doors or an open shelf, basin as wide as the unit |
| Bath screen | 80–125 × 140 high, glass 5–6 mm; one swinging panel (80–115) or two folding ones (90–125) | 90 × 2 × 140 | stands on the bathtub's rim, not on the floor; parts: one or two glass panels, wall profile |
| Quadrant shower screen | 90 × 90 × 185–198, curve radius 55 | 90 × 90 × 190 | two fixed and two sliding panels, curved front; needs the matching tray |
| Quadrant shower tray | 90 × 90, about 6 high in ceramic, radius 55 | 90 × 90 × 6 | one rounded corner, the other three square |
| Shower column | 23–53 × 34–48 × 71–132 (bar height, usually adjustable) | 25 × 40 × 110 | wall bar, round head 23–25 across, mixer at the bottom |
| Laundry sink unit | 60 × 50 × 83–85, also 60 deep | 60 × 50 × 85 | two doors, deep tub (25–30), sloping washboard |
| Floor toilet with tank | 34–37 × 60–66 × 76–85; "compact" models are 60 deep | 37 × 65 × 79 | already the `toilet` template; today's 38 × 68 × 78 is at the deep end |

What this changes for the plan:

- **Vanity unit covers three rows.** With widths 40–120 and depths 22–48, one template handles the shallow, single and double units: one basin up to about 100 wide, and two as an option at 120. Two basins should be a style, not a rule from the width, because 120-wide units with one basin are sold too.
- **Countertop basin:** draw it as a basin style of the vanity unit first. A separate piece only helps on a worktop, and needs a mount on top of another item.
- **Bath screen and shower screen** are the same thing at two heights (140 and 195). One glass-panel template with 1–2 panels covers both; the bath screen starts at the tub's rim.
- **Quadrant shower:** the outlines from #240 round every corner, so a tray with a single rounded corner needs a new shape. Less useful than the rectangular tray; later.
- **Shower column:** small, but it is what makes a tray read as a shower. A few cylinders, wall-mounted; worth filing with or right after the shower screen.
- **Laundry sink unit:** a style of the vanity unit or of the kitchen base unit, on the floor with a deep tub.
- **Toilet default:** close enough to keep; the 60-deep compact size works by resizing.
- **Order to file when slots open:** vanity unit (single, double and shallow), glass screen (shower and bath), shower column, tall cabinet, wall-hung toilet, freestanding bathtub, shower tray default; then towel radiator, mirror cabinet and laundry sink unit.

## Fifth pass (2026-12-26)

Collected what the vanity unit needs to be drawn right, so it is ready to file, and looked at support bars and shower seats. Bathroom templates are unchanged since the fourth pass. Sizes come from search summaries of the shops' pages, not from opening each page. Nothing filed (catalog issues at the cap of 5: #147, #148, #149, #150, #153).

| Kind | Range W × D × H | Suggested default | What sets it apart, and the parts |
|---|---|---|---|
| Wall-hung vanity unit, 2 drawers | 60–100 × 45–49 × 47–56 (Roca 80.5 × 46 × 53.7, Leroy Merlin 80 × 45–46 × 50–56); tall IKEA ones 62–102 × 49 × 69 | 80 × 46 × 54 | carcass, two equal fronts about 1.6 thick, basin top |
| Wall-hung vanity unit, drawer over an open shelf | 60 × 46 × 47: drawer 28, open part 17 | 60 × 46 × 47 | carcass, one front, open niche below |
| Basin tap, low | 14–15 high, reach about 12 | 15 high | body, spout, lever |
| Basin tap, tall (for a countertop basin) | 29–40 high, reach 14–20 | 30 high | same parts, longer body |
| Folding support bar by the toilet | 73 × 15, bar at 70–80 from the floor, 35 from the toilet's centre line | 73 deep × 10 × 15, hung at 75 | wall plate, U-shaped tube |

Checked heights:

- Basin top at 85–90 from the floor, never above 92. With a countertop basin the unit hangs lower, so the bowl's rim is at about 85.
- A 54 high unit with its top at 85 leaves about 31 clear underneath.
- An accessible toilet has its seat at 45–47 (a floor toilet's is around 40–42), and a shower seat needs about 80 × 120 free.

### What this changes for the plan

- **Default height:** 54, not the 50 in the first table; most two-drawer units are 53–56.
- **Mount height:** a wall-hung unit must start with its top at 85, so about 31 from the floor. Other wall pieces need their own starting height too (see [living-room.md](living-room.md)).
- **Tap:** part of the vanity unit, low for a set-in basin and tall for a countertop one.
- **Support bar and shower seat:** missing, and useful when remodelling for an older person. Small; after the towel radiator.
- **Order to file when slots open** is otherwise unchanged: vanity unit, glass screen, shower column, tall cabinet, wall-hung toilet, freestanding bathtub, shower tray default.

### Vanity unit, ready to file

- **Title:** Draw a bathroom vanity unit: wall-hung and floor styles
- **Sizes:** 40–120 × 22–49 × 47–69 wall-hung, 80–86 high on the floor; default 80 × 46 × 54, hung with its top at 85.
- **Parts:** carcass; fronts; a top with a hollow basin; a tap; four short legs in the floor style.
- **Fronts:** 1, 2 or 3 equal drawers, 1 or 2 doors, or a drawer over an open shelf (about 60 : 40).
- **Basin:** set into the top, or an oval bowl on it (48 × 35 × 13). Two basins are an option from 120 wide, never automatic.
- **Tests:** parts stay inside the size at 40 × 22 and at 120 × 49; front heights add up to the carcass; two basins don't overlap; the default hangs with its top at 85.

## Sixth pass (2026-12-29)

Collected what the glass screen and the shower column need, so both are ready to file, and checked how a screen behaves on a tray and a tub in the app. Bathroom templates are unchanged. Sizes come from search summaries of the shops' pages, not from opening each page. Nothing filed (catalog issues at the cap of 5: #147, #148, #149, #150, #153).

| Kind | Range W × D × H | Suggested default | What sets it apart, and the parts |
|---|---|---|---|
| Fixed screen (walk-in) | 78–120 × 195–200 high, glass 0.8 | 90 × 2 × 195 | one pane, a profile on the wall side only, a bar at the top (90–140 long) back to the wall |
| Sliding front | 68–180 × 185–200 high, glass 0.5–0.6 | 120 × 2 × 195 | a fixed pane and a sliding one, profiles on both sides, a rail along the top; the gap to step through is about 40 on a 120 one |
| Side panel | 70–87 × 195–200 high | 78 × 2 × 195 | one pane; closes the short side of a corner shower |
| Bath screen | see the fourth pass | 90 × 2 × 140 | one or two panes on the tub's rim |
| Shower column | head 20–30 across, round or square; bar 80–131 high | 25 × 40 × 110 | bar, arm, head, hand shower, mixer |

Profiles are chrome or matt black; glass is clear or printed with a pattern.

### How it behaves in the app

Checked by running `src/model/stacking.ts` and `src/model/clashes.ts`:

| Case | Result |
|---|---|
| 120 screen on a 120 × 80 tray | works: stands on the tray and can sit right at its edge |
| 125 screen on a 120 tray | drops to the floor: it must not be wider than the tray |
| 90 × 140 bath screen on the `bathtub` | works: stands on the rim, at 55 |
| 120 front and an 80 side panel on a 120 × 80 tray | they clash where they meet in the corner |
| 120 front and a 78 side panel | no clash: the side is the tray's depth minus the front's thickness |

### What this changes for the plan

- **Glass is the one new thing needed.** Windows already draw it in `src/scene/home.ts` (35% opacity, no depth writing), but a furniture part can only be wood, fabric or plain. A `glass` surface on parts would serve the screens here, glass doors on kitchen wall units and wine coolers ([kitchen.md](kitchen.md)), and glass tabletops.
- **Glass colour:** an item has one colour. Use it for the profiles, and draw the glass in the fixed tint windows use.
- **Corner shower:** two items, a front and a side panel. No L-shaped template needed.
- **Mount:** a screen stands on the tray or on the floor, so its default mount is the floor; dropping it on a tray or tub lifts it.
- **Shower column height:** one product sheet puts the water connection 80–110 from the floor. Hung with its bottom at 95, a 110 high column has its head at about 205. Like the vanity unit, it needs a start height of its own.
- **Order to file when slots open** is unchanged: vanity unit, glass screen, shower column, tall cabinet, wall-hung toilet, freestanding bathtub, shower tray default.

### Glass screen, ready to file

- **Title:** Draw a glass shower screen: fixed, sliding and bath styles
- **Sizes:** 65–180 × 2–4 × 135–200; default 120 × 2 × 195 (sliding), 90 × 2 × 195 (fixed), 90 × 2 × 140 (bath).
- **Parts:** panes 0.6 thick in the new `glass` surface; profiles about 2 wide (a drawing choice, not a shop size): on one side for fixed and bath, on both sides plus a top rail for sliding.
- **Sliding:** two panes, one just in front of the other, overlapping by about 5 in the middle, drawn closed.
- **Leave out:** the bar back to the wall. It would make the footprint as deep as the shower, and clash with whatever stands in it.
- **Tests:** pane count per style; every part stays inside the size; glass parts are see-through and wood ones aren't; the default sliding screen fits on a 120 × 80 tray.

### Shower column, ready to file

- **Title:** Draw a shower column: round and square heads
- **Sizes:** 20–30 × 35–50 × 80–135; default 25 × 40 × 110, on the wall with its bottom at 95.
- **Parts:** an upright bar about 2 across near the wall; an arm at the top; a flat head about 1 thick, as wide as the item; a hand shower on the bar; a mixer across the bottom.
- **Fixed sizes:** bar, arm and mixer keep their thickness; only the bar's length and the arm's reach follow the size.
- **Tests:** parts of each style; every part stays inside the size at 20 × 35 × 80; a new one starts at 95.

## Seventh pass (2027-01-02)

Collected what the tall cabinet and the wall-hung toilet need, so both are ready to file, and read the code for how each would start in a room. Bathroom templates are unchanged, and no open or closed issue covers either piece. Sizes come from search summaries of the shops' pages, not from opening each page. Nothing filed (catalog issues at the cap of 5: #147, #148, #149, #150, #153).

| Kind | Range W × D × H | Suggested default | What sets it apart, and the parts |
|---|---|---|---|
| Tall cabinet, wall-hung | 30–35 × 25–32 × 112–180, most often 140; 1 door up to about 120 high, 2 doors above | 35 × 30 × 140 | carcass, two doors one above the other, no feet |
| Tall cabinet, on the floor | 30–40 × 30–40 × 180–195 (IKEA 40 × 35 × 195) | 35 × 30 × 180 | one full-height door, or doors with a drawer or an open niche between them |
| Wall-hung toilet, bowl | 35–36 × 48 (compact) or 53 (standard) × 29–30 | 36 × 53 × 30 | bowl and seat, no tank |
| Concealed cistern frame | 50 × 12 × 112; lower 82 frames exist | hidden in the wall, or in a boxed-in ledge | not seen; only the plate shows |
| Flush plate | 22–24.5 × 15–16.5 × 0.7–1.3 | 24.5 × 1 × 16.5 | thin slab on the wall above the bowl |

The toilet's fitting height can be set from 41 to 46 on an accessible frame. With the seat at about 41 and a 30 high bowl, about 11 stays clear underneath (worked out, not a shop figure).

### What this changes for the plan

- **Tall cabinet needs its own template.** The `wardrobe` splits its width into doors about 50 wide, so a 35 wide one gets a single full-height door. It can't stack two doors, and a style on a plain template can't set its own size ([hallway-and-storage.md](hallway-and-storage.md)).
- **Tall cabinet default:** on the floor at 35 × 30 × 180, which needs no start height. The earlier 160 is a size in the middle of both kinds. A hung one works today by changing the mount; it then starts at 120, so a 140 one has its top at 260, too high for most rooms, and is moved down to fit under the ceiling.
- **Wall-hung toilet can stay a floor item.** Parts may sit anywhere inside the item's box, so the bowl can float at 11 while the item stands at 0. It then needs no start height, and the clear space under it stays reserved.
- **The boxed-in ledge is the style to draw first.** It is the frame behind a low wall, so it shows the depth the remodel really loses: about 15 for the ledge plus 53 for the bowl, 68 in all, the same as today's `toilet`. The saving only comes when the frame goes inside an existing wall.
- **The same idea could unblock the vanity unit:** a floor item 85 high, drawn from 31 up. The catch is that its height then reads 85, not the 54 on the product page, so a pasted link would give the wrong shape. A start height is still better there.
- **Order to file when slots open** is unchanged: vanity unit, glass screen, shower column, tall cabinet, wall-hung toilet, freestanding bathtub, shower tray default.

### Tall cabinet, ready to file

- **Share it:** file it as one template with the hallway's utility cabinet, drafted in [hallway-and-storage.md](hallway-and-storage.md) (seventh pass).

- **Title:** Draw a tall bathroom cabinet: one-door, two-door and open-niche styles
- **Sizes:** 30–40 × 25–40 × 110–195; default 35 × 30 × 180, on the floor.
- **Parts:** carcass; fronts about 1.6 thick; in the niche style, sides, back and a shelf around the opening.
- **Styles:** one full-height door; two doors one above the other; a door above and below an open niche about 30 high (a drawing choice).
- **Fixed sizes:** front thickness, gaps and the niche's height; only the doors grow with the height.
- **Tests:** front count per style; fronts, gaps and niche add up to the height; every part stays inside the size at 30 × 25 × 110.

### Wall-hung toilet, ready to file

- **Title:** Draw a wall-hung toilet: boxed-in and in-wall styles
- **Sizes:** boxed-in 50 × 63–68 × 112–120, default 50 × 68 × 115; in-wall 35–36 × 48–53 × 110, default 36 × 53 × 110 with the plate.
- **Parts:** bowl from 11 up to the seat at 41; seat; flush plate with its centre at about 100 (a drawing choice, no shop figure found); in the boxed-in style, a ledge 15 deep across the back.
- **Template:** its own, because the two styles differ in size from today's `toilet`. Two templates, or a style with its own size once plain templates allow it.
- **Mount:** floor, with nothing drawn under the bowl.
- **Tests:** no part of the bowl below 11; the seat's top is at 41 whatever the item's height; the ledge appears only in the boxed-in style; every part stays inside the size.

## Sources

- Seventh pass, tall cabinets: [IKEA 40 × 35 × 195](https://www.ikea.com/es/es/p/havback-armario-alto-con-puerta-blanco-40535000/), [Leroy Merlin two doors 34.9 × 31.9 × 140](https://www.leroymerlin.es/productos/columna-de-bano-suspendida-2-puertas-con-textura-y-cierre-amortiguado-140-x-34-9-x-31-9cm-blanco-mate-95807278.html), [Leroy Merlin Zik 33 × 30 × 112](https://www.leroymerlin.es/productos/ahorro-de-espacio-columna-de-bano-suspendida-2-puertas-armario-colgante-de-madera-con-estantes-cm-33x30x112-zik-92963742.html), [Leroy Merlin Bow 30 × 25 × 140](https://www.leroymerlin.es/productos/columna-de-bano-bow-armario-suspendido-30-x-140-x-25-cm-acabado-blanco-2-puertas-estantes-moviles-entrega-en-kit-plusbano-93885280.html), [Leroy Merlin Essential 30 × 32 × 180](https://www.leroymerlin.es/fp/82372809/columna-bano-essential-blanca-2-puertas-30x180x32-cm), [Leroy Merlin Motril with a laundry basket](https://www.leroymerlin.es/fp/18054785/mueble-auxiliar-de-bano-serie-motril-columna-cesto?idCatPadre=600391&pathFamilaFicha=601013), [Leroy Merlin PT 35 × 25 × 160](https://www.leroymerlin.pt/produtos/coluna-suspensa-play-zeus-35x25x160cm-taiga-carvalho-81962467.html), [Leroy Merlin PT Daria 34.5 × 31.8 × 130](https://www.leroymerlin.pt/produtos/coluna-casa-de-banho-daria-preto-94061351.html)
- Seventh pass, wall-hung toilets: [Roca compact 36 × 48](https://www.roca.es/productos/inodoro-suspendido-compacto-roca-rimless-fijaciones-ocultas-incluye-taza-tapa-amortiguada-346688..0-801E22..1), [Roca 36 × 53](https://www.roca.es/productos/inodoro-suspendido-roca-rimless-fijaciones-ocultas-incluye-taza-tapa-amortiguada-346687..0-801E12..1), [Leroy Merlin Roca Ona 53 with its frame](https://www.leroymerlin.es/productos/pack-wc-bastidor-roca-active-pulsador-pvc-cromo-mate-inodoro-suspendido-rim-ex-roca-ona-53-cm-soft-close-78012005.html)
- Seventh pass, frames and plates: [ManoMano, 112 high Duofix frame](https://www.manomano.es/p/pack-wc-bastidor-duofix-112-cm-inodoro-suspendido-ceramia-asiento-softclose-set-de-aislamiento-placa-blanca-89787887), [ManoMano, 82 high Duofix frame](https://www.manomano.es/p/geberit-bastidor-de-soporte-geberit-duofix-omega-para-wc-suspendido-82-cm-de-altura-para-tabiqueria-ligera-con-cisterna-oculta-87309225), [Leroy Merlin PT Sigma 01 plate](https://www.leroymerlin.pt/produtos/placa-de-descarga-branca-sigma-01-para-cisterna-geberit-115-770-11-5-92946786.html), [TECE flush plates](https://tece.com/sites/default/files/media-documents/main/2025-01/TECE_Accionamientos_PL_ES_2025_web.pdf)
- Sixth pass, fixed screens: [Leroy Merlin Fix 98–100 × 195](https://www.leroymerlin.es/productos/mampara-de-ducha-fija-fix-perfil-aluminio-negro-98-100-x195-cm-cristal-templado-8mm-transparente-antical-reversible-barra-fijacion-a-muro-recortable-incluida-gme-87690714.html), [Leroy Merlin Studio 77–78.6 × 200](https://www.leroymerlin.es/productos/mampara-de-ducha-fija-studio-perfil-aluminio-negro-77-78-6-x200-cm-cristal-templado-8mm-transparente-antical-reversible-barra-fijacion-mural-recortable-incluida-sensea-89805286.html), [Leroy Merlin 120 × 200](https://www.leroymerlin.es/productos/mampara-de-ducha-fija-120x200-cm-negro-mate-con-cristal-templado-8-mm-y-tratamiento-antical-para-banos-modernos-92915885.html), [Leroy Merlin 120 × 200 with a 140 bar](https://www.leroymerlin.es/productos/ducha-casa-120x200cm-panel-de-ducha-frontal-1-hoja-perfil-negro-8mm-cristal-templado-antical-serigrafia-rodeada-barra1-140cm-89637542.html), [Obramat 100 × 200](https://www.obramat.es/productos/mampara-de-ducha-frontal-fija-duscholux-d0-pro-walkin-100x200cm-negra-25144651.html), [Leroy Merlin PT 100 × 195](https://www.leroymerlin.pt/produtos/painel-de-duche-fixo-100x195-cm-preto-transparente-aqua-87425942.html)
- Sixth pass, sliding fronts and side panels: [Obramat Lexie 120, black](https://www.obramat.es/productos/mampara-de-ducha-frontal-corredera-lexie-120cm-negro-10774141.html), [Leroy Merlin Espaze 68–69.5 × 195](https://www.leroymerlin.es/productos/mampara-de-ducha-corredera-1-puerta-corredera-espaze-perfil-aluminio-cromo-ancho-adaptable-68-69-5-x195-cm-cristal-templado-de-seguridad-transparente-6mm-cierre-magnetico-con-guia-inferior-gme-92739987.html), [Leroy Merlin Remix 176–180 × 195](https://www.leroymerlin.es/productos/mampara-de-ducha-frontal-corredera-serigrafiada-remix2-perfil-cromo-180-5-176-5-x195-cm-94809444.html), [Leroy Merlin Prisma with a 70.5 side panel](https://www.leroymerlin.es/productos/mampara-de-ducha-frontal-corredera-y-panel-fijo-lateral-prisma-perfil-aluminio-negro-ancho-adaptable-115-120-70-5-x200-cm-cristal-templado-de-seguridad-transparente-6mm-sin-guia-inferior-tratamiento-antical-y-cierre-magnetico-duscholux-97126971.html), [Leroy Merlin Prisma with an 86.5 side panel](https://www.leroymerlin.es/productos/mampara-de-ducha-frontal-corredera-y-panel-fijo-lateral-prisma-perfil-aluminio-negro-ancho-adaptable-115-120-86-5-x200-cm-cristal-templado-de-seguridad-transparente-6mm-sin-guia-inferior-tratamiento-antical-y-cierre-magnetico-duscholux-71715390.html), [Leroy Merlin PT 120 × 185](https://www.leroymerlin.pt/produtos/porta-de-duche-de-correr-1-frontal-1-painel-120x185-cm-vidro-transparente-perfil-cromado-sensea-essential-82204632.html), [Leroy Merlin PT 120 × 195](https://www.leroymerlin.pt/produtos/porta-de-duche-de-correr-1-frontal-1-painel-120x195-cm-transparente-cromado-aqua-90806128.html)
- Sixth pass, shower columns: [Roca Round spec](https://www.roca.es/roca-web/mobile/getProductPdf/product/5A9780C00/market/33/lang/es_ES), [Obramat Roca Victoria](https://www.obramat.es/productos/columna-de-ducha-monomando-roca-victoria-25061336.html), [Obramat Roca Victoria Plus](https://www.obramat.es/productos/columna-de-ducha-termostatica-victoria-plus-25135589.html), [Leroy Merlin Ethika, 25 head](https://www.leroymerlin.es/productos/columna-de-ducha-con-grifo-monomando-strohm-teka-ethika-cromo-brillo-rociador-25-cm-redondo-extraplano-barra-extensible-sistema-antical-con-ahorro-de-agua-90779916.html), [Leroy Merlin Stockholm, 30 head](https://www.leroymerlin.es/productos/columna-de-ducha-con-grifo-monomando-industrias-ramon-soler-stockholm-cromo-brillo-rociador-30-cm-redondo-extraplano-barra-extensible-sistema-antical-87554196.html), [Leroy Merlin Rubi, 20 square head](https://www.leroymerlin.es/productos/columna-de-ducha-con-grifo-monomando-rubi-cromo-mate-rociador-20-cm-cuadrado-extraplano-barra-extensible-con-ahorro-de-agua-cuerpo-frio-antiquemaduras-92391244.html)
- Fifth pass, vanity units: [Leroy Merlin Bora 80 × 45](https://www.leroymerlin.es/productos/mueble-de-bano-con-lavabo-bora-blanco-mate-80x45-cm-con-2-cajones-83513840.html), [Leroy Merlin Espacio 80 × 46](https://www.leroymerlin.es/productos/mueble-de-bano-espacio-marron-80x46-cm-lavabo-no-incluido-93184519.html), [Leroy Merlin Lignes 80 × 45](https://www.leroymerlin.es/productos/mueble-de-bano-lignes-beige-80x45-4-cm-lavabo-no-incluido-92101157.html), [Roca The Gap 80.5 × 46 × 53.7](https://www.manomano.es/p/pack-unik-mueble-base-de-2-cajones-lavabo-the-gap-roca-color-roble-city-texturizado-medidas-805-x-460-x-537-mm-posicion-del-lavabo-izquierda-75807999), [IKEA 82 × 49 × 69](https://www.ikea.com/es/es/p/havback-orrsjon-mueble-cajones-lavabo-grifo-blanco-s99521096/), [Leroy Merlin PT 80 × 46 × 50](https://www.leroymerlin.pt/produtos/movel-de-casa-de-banho-suspenso-80-cm-com-gavetas-e-lavatorio-em-ceramica-branco-efeito-madeira-berlin-89846732.html), [Leroy Merlin PT 80 × 45 × 53](https://www.leroymerlin.pt/produtos/movel-de-casa-de-banho-suspenso-2-gavetas-80x45x53-cm-branco-sensea-essential-93963388.html), [Leroy Merlin PT 60, drawer over a shelf](https://www.leroymerlin.pt/produtos/movel-de-casa-de-banho-suspenso-60-cm-em-contraplacado-carvalho-castanho-ripado-armario-mural-com-gaveta-e-nicho-aberto-para-lavatorio-76606938.html)
- Fifth pass, heights: [ManoMano on bathroom furniture](https://www.manomano.es/consejos/como-elegir-los-muebles-de-bano-3620), [Planner 5D on bathroom furniture](https://planner5d.com/blog/es/muebles-de-bano/)
- Fifth pass, taps: [Leroy Merlin Icone, low](https://www.leroymerlin.es/productos/grifo-de-lavabo-sensea-icone-monomando-cromo-satinado-apertura-en-frio-laton-97158392.html), [Mexen Zero, low](https://www.manomano.es/p/mexen-zero-grifo-de-lavabo-blanco-71100-20-86809384), [Rea Dart, tall](https://www.manomano.es/p/grifo-de-lavabo-rea-dart-chrome-high-77910403), [Obramat Alaior, tall](https://www.obramat.es/productos/grifo-de-lavabo-monomando-cano-alto-alaior-10670226.html), [Obramat Atlantis, tall](https://www.obramat.es/productos/grifo-lavabo-monomando-cano-alto-atlantis-inox-25053041.html)
- Fifth pass, accessible bathrooms: [Discapnet on adapting a bathroom](https://discapnet.es/vida-independiente/vivienda-accesible/como-adaptar-un-ba%C3%B1o), [Obramat folding bar 73 × 15](https://www.obramat.es/productos/barra-de-apoyo-para-inodoro-abatible-doble-inox-73x15-cm-10370031.html), [Invacare grab handles](https://www.invacare.eu.com/sites/eu/files/csv_migration/product_docs/sales_docs/DSAL007342_3P%20Grabhandles_ES.pdf)
- Fourth pass, countertop basins: [Leroy Merlin rectangular 45.5 × 33](https://www.leroymerlin.es/productos/lavabo-sobre-encimera-ceramico-lavamanos-bano-para-encimera-rectangular-45-5cm-x-33cm-blanco-mate-86789880.html), [Leroy Merlin oval basins](https://www.leroymerlin.es/productos/banos/lavabos/lavabo-sobreponer/lavabos-redondos/lavabo-ovalado-p.html)
- Fourth pass, double vanity units: [Leroy Merlin Bilbao 120, two basins](https://www.leroymerlin.es/productos/mueble-de-bano-suspendido-120cm-blanco-con-puertas-y-doble-lavabo-bilbao-96984343.html), [Leroy Merlin Estepa 120 × 45](https://www.leroymerlin.es/productos/mueble-de-bano-suspendido-ibiza-de-2-cajones-incluye-lavabo-y-espejo-estepa-120-x-45-cm-2-senos-87280086.html), [Leroy Merlin Mata 120, on the floor](https://www.leroymerlin.es/productos/mueble-de-bano-con-lavabo-doble-seno-de-120-cm-sin-espejo-6-cajones-blanco-mata-89886615.html), [Leroy Merlin 120 with one basin](https://www.leroymerlin.es/productos/mueble-de-bano-suspendido-con-lavabo-ceramico-120cm-1-seno-2-cajones-con-unero-cierre-amortiguado-y-organizador-blanco-brillo-87249890.html)
- Fourth pass, shallow vanity units: [Leroy Merlin Sao 40 × 22](https://www.leroymerlin.es/productos/mueble-de-bano-con-lavabo-sao-blanco-de-fondo-reducido-40x22cm-97030009.html), [Leroy Merlin Compact 40 × 22](https://www.leroymerlin.es/fp/82146650/mueble-bano-lavabo-y-espejo-compact-blanco-40x22-cm), [Leroy Merlin Espacio XS 40 × 22](https://www.leroymerlin.es/productos/mueble-de-bano-con-lavabo-espacio-xs-olmo-mate-40x22-cm-83630021.html)
- Fourth pass, bath screens: [Leroy Merlin folding 100 × 140](https://www.leroymerlin.es/productos/mampara-de-banera-abatible-de-2-paneles-vidrio-templado-6-mm-antical-aluminio-plateado-100x140-cm-diseno-moderno-89446764.html), [Leroy Merlin two panels 120 × 140](https://www.leroymerlin.es/productos/mampara-de-banera-2-hoja-vidrio-transparente-120x140-cm-perfil-cromo-92725339.html), [Leroy Merlin Schulte 90 × 140](https://www.leroymerlin.es/productos/schulte-mampara-de-banera-abatible-90x140cm-cristal-transparente-de-5mm-biombo-de-banera-de-2-hojas-perfil-de-aluminio-plata-84557467.html), [Leroy Merlin bath screens](https://www.leroymerlin.es/productos/banos/mamparas-de-ducha-y-banera/mamparas-de-banera/)
- Fourth pass, quadrant showers: [Leroy Merlin Ready 90 × 90 × 198](https://www.leroymerlin.es/productos/box-mampara-de-ducha-semicircular-90x90-h198-impreso-c-6mm-mod-ready-83602463.html), [Leroy Merlin Alabama 90 × 90 × 185](https://www.leroymerlin.es/productos/box-mampara-de-ducha-semicircular-90x90-h185-transparente-6mm-mod-alabama-83602491.html), [Leroy Merlin Cielo 90 × 90 × 190](https://www.leroymerlin.es/productos/mampara-de-ducha-semicircular-cielo-de-cristal-transparente-y-perfil-negro-mate-cm-90x90-190h-93203171.html), [Leroy Merlin ceramic tray 90 × 90](https://www.leroymerlin.es/productos/plato-de-ducha-semicircular-de-ceramica-90x90-malta-90544645.html)
- Fourth pass, shower columns: [Leroy Merlin Nerea](https://www.leroymerlin.es/productos/columna-de-ducha-termostatica-nerea-cromado-17364851.html), [Leroy Merlin Sensea Essential](https://www.leroymerlin.es/productos/columna-de-ducha-termostatica-sensea-essential-cromado-87965630.html), [Obramat Rondo](https://www.obramat.es/productos/columna-de-ducha-termostatica-rondo-pvd-inox-25068953.html), [Obramat Epsilon Pro](https://www.obramat.es/productos/columna-de-ducha-termostatica-epsilon-pro-negro-25043714.html)
- Fourth pass, laundry sinks: [Leroy Merlin Mong 60 × 50](https://www.leroymerlin.es/productos/cocinas/fregaderos/lavaderos-y-pilas-de-lavabo/mueble-para-lavadora-con-fregador-de-resina-60x50-para-exterior-interior-84155144.html), [Leroy Merlin Pratico 60 × 50](https://www.leroymerlin.es/productos/fregadero-con-mueble-60x50-con-2-puertas-y-fregona-gris-medio-pratico-82835636.html), [Leroy Merlin Negrari 60 × 60](https://www.leroymerlin.es/productos/lavadero-con-mueble-pila-blanca-en-laminado-hidrofugo-para-interior-60x60-cm-w100-cuba-impermeable-y-resistente-a-los-acidos-patas-satinadas-86870237.html)
- Fourth pass, toilets: [Roca Square 36.5 × 60 × 79](https://www.roca.es/productos/square-inodoro-completo-roca-rimless-compacto-adosado-pared-salida-dual-incluye-taza-cisterna-alimentacion-lateral-tapa-amortiguada-supralit-34273A..0-341471..0-801732..B), [Roca Round 37.5 × 60 × 76](https://www.roca.es/productos/round-inodoro-completo-compacto-roca-rimless-adosado-pared-salida-dual-incluye-taza-cisterna-alimentacion-inferior-tapa-amortiguada-blanco-342529..0-341520..0-80152C..B), [Leroy Merlin Roca Ona 36 × 60 × 78.5](https://www.leroymerlin.es/productos/pack-roca-ona-inodoro-completo-rimless-adosado-a-pared-con-salida-dual-cisterna-de-alimentacion-inferior-y-tapa-amortiguada-94531641.html)
- Third pass, shower trays: [Leroy Merlin Classic 120 × 80, 2.6 high](https://www.leroymerlin.es/productos/plato-de-ducha-classic-120x80-cm-en-color-blanco-85857616.html), [Leroy Merlin Greenpact 120 × 80, 2.5 high](https://www.leroymerlin.es/productos/plato-de-ducha-greenpact-120x80-cm-blanco-84227287.html), [Leroy Merlin Remix 100 × 80](https://www.leroymerlin.es/productos/plato-de-ducha-remix-100x80-cm-blanco-88286906.html), [Leroy Merlin Remix 140 × 90](https://www.leroymerlin.es/productos/plato-de-ducha-remix-140x90-cm-blanco-88286939.html), [Leroy Merlin Pietra 160 × 70](https://www.leroymerlin.es/productos/plato-de-ducha-pietra-160x70-cm-blanco-82271969.html), [Leroy Merlin Remix 170 × 80](https://www.leroymerlin.es/productos/plato-de-ducha-remix-170x80-cm-blanco-88286914.html), [Leroy Merlin Play 80 × 70](https://www.leroymerlin.es/productos/plato-de-ducha-play-80x70-cm-blanco-83634018.html)
- Third pass, built-in bathtubs: [Leroy Merlin Roca Contesa 170 × 70 × 40](https://www.leroymerlin.es/productos/banera-rectangular-roca-contesa-170x70x40-cm-257250.html), [Leroy Merlin Sanycces Nerea 140 × 70 × 40](https://www.leroymerlin.es/productos/banera-rectangular-sanycces-nerea-140x70x40-cm-14868343.html), [Leroy Merlin Sanycces Argos 170 × 80 × 40.5](https://www.leroymerlin.es/productos/banera-rectangular-sanycces-argos-170x80x40-5-cm-19513382.html), [Leroy Merlin Riga 160 × 70](https://www.leroymerlin.es/productos/banera-riga-straight-160-x-70-cm-en-acero-esmaltado-blanco-h2340600000001-86600464.html), [Leroy Merlin Sofa 170 × 85 × 50](https://www.leroymerlin.es/productos/banera-rectangular-sofa-jacob-delafon-sofa-170x85x50-cm-81884050.html)
- Third pass, freestanding bathtubs: [Leroy Merlin Cala 150 × 75 × 62](https://www.leroymerlin.es/productos/banera-exenta-de-acrilico-cala-obath-150x75x62-cm-blanco-brillante-94969494.html), [Leroy Merlin Bellagio 170 × 78 × 69](https://www.leroymerlin.es/productos/bernstein-banera-independiente-ovalada-de-acrilico-170x78x69cm-desague-y-rebosadero-blanco-brillo-bellagio-2-0-95166135.html), [Leroy Merlin Lena 170 × 75 × 58](https://www.leroymerlin.es/productos/bernstein-banera-semiexenta-ovalada-de-acrilico-con-desague-y-rebosadero-blanco-mate-170-x-75-x-58-cm-5-anos-de-garantia-lena-99069606.html), [Leroy Merlin Diane 170 × 80](https://www.leroymerlin.es/productos/banera-isla-diane-blanco-brillo-170x80-cm-81929312.html), [Leroy Merlin Thera 170 × 90](https://www.leroymerlin.es/productos/banera-obath-thera-sabbia-170x90-cm-86989990.html)
- Third pass, shelves: [Compradiccion on an over-toilet unit 59 × 28.5 × 166](https://www.compradiccion.com/decoracion-y-muebles/leroy-merlin-tiene-solucion-reformas-para-aprovechar-hueco-inodoro), [Leroy Merlin wall shelf 60 × 15 × 54](https://www.leroymerlin.es/productos/estante-para-el-bano-de-madera-blanco-blanca-60x15x54cm-86733716.html), [Leroy Merlin floor shelf 35 × 35 × 99](https://www.leroymerlin.es/productos/estante-para-el-bano-de-madera-beige-blanco-35x35x99cm-82720249.html), [Leroy Merlin floor shelf 39 × 32.5 × 90](https://www.leroymerlin.es/productos/estante-para-el-bano-de-madera-negro-pua-negro-39x32-5x90cm-87718392.html), [Leroy Merlin PT over-toilet unit](https://www.leroymerlin.pt/produtos/estante-para-sanita-dinamic-3-prateleiras-preto-82303757.html)

- Second pass, tall cabinets: [Leroy Merlin Zoe 30 × 160 × 25](https://www.leroymerlin.es/productos/columna-de-bano-zoe-blanco-30x160x25-cm-85537100.html), [Leroy Merlin Modern 30 × 161.6 × 30](https://www.leroymerlin.es/productos/columna-de-bano-modern-marron-30x161-6x30-cm-91722170.html), [Leroy Merlin Madrid 35 × 180 × 30.6](https://www.leroymerlin.es/productos/columna-de-bano-madrid-blanco-35x180x30-6-cm-91113565.html), [Leroy Merlin Moon 35 × 150 × 26](https://www.leroymerlin.es/productos/columna-de-bano-moon-roble-gris-35x150x26-cm-82505182.html), [Leroy Merlin Nerea 60 × 182 × 35](https://www.leroymerlin.es/productos/columna-de-bano-nerea-blanco-60x182x35-cm-90491391.html), [Leroy Merlin PT 35 × 150 × 25](https://www.leroymerlin.pt/produtos/movel-de-arrumacao-para-casa-de-banho-35x150x25-cm-branco-roca-extra-83582599.html)
- Second pass, mirrors: [Leroy Merlin Moon mirror cabinet 60 × 75 × 13](https://www.leroymerlin.es/productos/armario-de-bano-moon-roble-gris-60x75x13-cm-83303256.html), [Leroy Merlin Alfa Life 50 × 80 × 15](https://www.leroymerlin.es/productos/armario-de-bano-alfa-life-roble-nordico-50x80x15-cm-85390211.html), [Leroy Merlin Nerea mirror 80 × 70](https://www.leroymerlin.es/productos/espejo-de-bano-rectangular-nerea-80x70-cm-sin-luz-94901564.html), [Leroy Merlin lit mirror 80 × 70](https://www.leroymerlin.es/productos/espejo-de-bano-rectangular-con-luz-led-perimetral-sin-marco-funcion-antivaho-luz-blanca-neutra-4000k-80-x-70-cm-modelo-altea-s2-93510016.html)
- Second pass, towel radiators: [Leroy Merlin Rointe Venezia 120 × 50](https://www.leroymerlin.es/productos/radiador-toallero-de-agua-rointe-venezia-120x50-blanco-89156318.html), [Leroy Merlin Rointe Elba 77 × 50](https://www.leroymerlin.es/productos/radiador-toallero-electrico-rointe-elba-swt-77x50-300w-negro-91784256.html), [Leroy Merlin 40 × 120](https://www.leroymerlin.es/productos/radiador-toallero-electrico-negro-40x120-cm-con-termostato-600w-elegant-radiators-74069964.html), [Leroy Merlin 105 × 56 × 5.5](https://www.leroymerlin.es/productos/ecode-toallero-electrico-radiador-seca-toallas-500w-programacion-24-7-ip24-wifi-control-app-tuya-105x56x5-5-cms-eco-701n-negro-91600337.html)
- Second pass, washer columns: [Leroy Merlin T-Bath column 67.2 × 208](https://www.leroymerlin.es/productos/mueble-columna-lavadora-secadora-con-mueble-alto-t-bath-67-2x208cm-roble-esp-22-mm-75723745.html), [Leroy Merlin Artik 207 × 73 × 40](https://www.leroymerlin.es/productos/armario-para-lavadora-207x73x40-blanco-serie-artik-95568217.html), [Washerhouse stacked washer and dryer sizes](https://guide.washerhouse.com/es/razmery-stiralnoy-i-sushilnoy-mashiny/)
- Vanity units: [Leroy Merlin Alpine 80 × 46](https://www.leroymerlin.es/productos/mueble-de-bano-con-lavabo-alpine-blanco-80x46-cm-con-3-cajones-83582511.html), [Leroy Merlin Alpine 100 × 46](https://www.leroymerlin.es/productos/mueble-de-bano-alpine-blanco-100x46-cm-lavabo-no-incluido-83582522.html), [Leroy Merlin Espacio 80 × 46](https://www.leroymerlin.es/productos/mueble-de-bano-con-lavabo-espacio-blanco-80x46-cm-95004274.html), [Leroy Merlin Remix2 60 × 40](https://www.leroymerlin.es/productos/mueble-de-bano-remix2-roble-claro-60x40-cm-lavabo-no-incluido-96500242.html), [Leroy Merlin Monaco 60, wall-hung](https://www.leroymerlin.es/productos/mueble-de-bano-suspendido-con-lavabo-60-cm-roble-dorado-con-2-cajones-lomazoo-monaco-91640605.html)
- Shower screens: [Leroy Merlin Easy 120 × 195](https://www.leroymerlin.es/productos/mampara-de-ducha-fija-easy-perfil-aluminio-cromo-117-118-5-x195-cm-cristal-templado-6mm-transparente-antical-reversible-barra-fijacion-muro-techo-recortable-incluida-sensea-88796217.html), [Leroy Merlin Remix2 front](https://www.leroymerlin.es/productos/mampara-de-ducha-frontal-remix2-perfil-cromo-76-5-80-5-x195-cm-92359542.html), [Obramat sliding 120](https://www.obramat.es/productos/mampara-de-ducha-frontal-corredera-lexie-120cm-25043215.html), [Obramat side panel 80](https://www.obramat.es/productos/mampara-de-ducha-lateral-fijo-gala-klevan-80cm-cromo-10899665.html), [El Corte Inglés front and side](https://www.elcorteingles.es/hogar/A18993693-mampara-de-ducha-2pl-estambul-8-ibermampara/)
- Wall-hung toilets: [Leroy Merlin choosing a wall-hung toilet](https://www.leroymerlin.es/ideas-y-consejos/como-elegir/como-elegir-los-componentes-de-un-inodoro-suspendido.html), [Obramat Roca Gap](https://www.obramat.es/productos/inodoro-suspendido-roca-gap-salida-horizontal-25023826.html), [Obramat Roca Meridian](https://www.obramat.es/productos/inodoro-suspendido-roca-meridian-salida-horizontal-25023758.html), [Obramat Teka Manacor](https://www.obramat.es/inodoro-suspendido-rimless-manacor-pro-10927714.html)
