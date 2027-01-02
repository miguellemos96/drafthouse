# Kids' room

Researched 2026-12-20 (two passes) and 2026-12-23 (third and fourth passes); fifth pass 2026-12-26 (inside measurements of bunk and trundle beds); sixth pass 2027-01-01 (drawing rules for the cot and the trundle bed); seventh pass 2027-01-02 (children's table and chair, toy storage). Sizes are width × depth × height in cm, from product pages of IKEA, Leroy Merlin, Carrefour, El Corte Inglés and MediaMarkt (see Sources). Typical market ranges, not a standard. For beds, width is the short side and depth the long side, as in the app's `bed`.

## What the app has

From `src/model/templates.ts`:

- `bed` (160 × 210 × 100): frame, mattress and headboard. Resized to 95 × 200 it gives a plain single bed, nothing more.
- `desk`, `chair`, `shelf`, `wardrobe`: adult pieces; a resized desk is untested; a resized chair or table does work at most children's sizes (see the seventh pass).

Nothing for bunk beds, loft beds, trundle beds, cots, changing tables, toy storage or children's tables and chairs. No open or closed issues cover them.

## Mattress sizes

| Mattress | Where |
|---|---|
| 60 × 120 | cot (cuna), the standard in Spain and Portugal |
| 70 × 140 | larger cot, often convertible to a toddler bed |
| 70 × 160 | toddler / extendable beds |
| 90 × 190 | the usual single in Spanish shops; trundle and compact beds |
| 90 × 200 | IKEA's single, bunk and loft beds |
| 90 × 180 | lower bed of a compact two-bed unit |

Bunk and loft mattresses are thin: 11–20 thick, set by the guard rail.

## Kinds, sizes and parts

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Bunk bed (litera) | two beds stacked on four corner posts, ladder at one end or side, guard rail on top; wood or metal tube; low (110–130) or full height (155–165) | 97–105 × 200–210 × 110–165 | 97 × 206 × 157 | 4 posts, 2 frames, 2 mattresses, top guard rail, ladder |
| Loft bed (cama alta) | one bed high up, open space or a desk below; ladder; 140–145 clear under it | 97–105 × 200–210 × 180–195 | 99 × 207 × 182 | posts, frame, mattress, guard rail, ladder, optional desk top below |
| Trundle bed (cama nido) | a single bed with a second bed or drawers rolling out underneath; low headboard and side panels; often a sofa-like back | 96–100 × 195–220 × 65–95 | 96 × 198 × 70 | box base, top mattress, pull-out lower bed or drawers, back and end panels |
| Floor bed (Montessori) | frame right on the floor, often a house outline of posts and a roof ridge, sometimes low side rails | 100–110 × 200–210 × 140–160 (frame only 10–20) | 100 × 205 × 150 | low base, mattress, four posts, roof ridge, optional rails |
| Cot (cuna) | bars on all four sides, two end panels; one side lowers or removes (co-sleeping); on legs, sometimes with castors or a drawer | 64–81 × 123–145 × 80–90 | 66 × 124 × 80 | 2 end panels, 2 barred sides, mattress base, mattress, legs |
| Changing table / chest with changer | chest of drawers with a raised rim tray on top, or an open frame with shelves | 70–100 × 50–80 × 90–105 | 80 × 70 × 95 | carcass or frame, drawers or shelves, tray with raised rim |
| Toy storage (TROFAST-like) | low frame of rails holding pull-out plastic boxes; or cube shelving with fabric boxes | 34–100 × 30–44 × 52–94 | 99 × 44 × 56 | side frames, top, rows of boxes |
| Children's table | small rectangular or square table, rounded corners; plastic or pine | 55–83 × 55–58 × 45–52 | 77 × 55 × 48 | top, 4 legs (rounded) |
| Children's chair | small chair with rounded seat and back, seat at 30 | 35–39 × 26–36 × 55–67 | 39 × 36 × 67 | seat, back, 4 legs |
| Play tent / house frame | open timber house frame or teepee on the floor | 100–150 × 100–120 × 120–160 | 120 × 110 × 150 | frame poles, optional fabric panels |

Rules of thumb that matter for the plan:

- A bunk or loft bed needs at least 60–80 between the top mattress and the ceiling; with a 250 ceiling the full-height bunk (about 160) is the limit.
- Children's furniture keeps its proportions at small sizes: seat 30, table 48. The seventh pass found that the app's chair and table keep them at most sizes, so they need a catalog card, not their own templates.
- Cots sit 10–20 off the wall of a bed or with a side removed against it (co-sleeping).

## Second pass: desk, books, toys and a high chair

Checked 2026-12-20. `templates.ts` still has no children's piece.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Children's desk, height-adjustable (PÅHL-like) | plain top on two leg frames with stepped height holes; often a low shelf unit on top at the back | 96 × 58 × 59–72 (three heights) | 96 × 58 × 66 | top, two leg frames, optional top shelf |
| Front-facing bookshelf (Montessori) | 3–4 sloped or flat ledges with a front bar so covers face out; low (child height) or tall and shallow on the wall | 54–76 × 11–40 × 63–140 | 60 × 30 × 70 | 2 side panels, 3–4 ledges, front bars |
| Toy chest / bench (baúl juguetero) | lidded box at seat height, doubles as a bench at the foot of a bed; plain, with cut-out handles | 58–70 × 37–43 × 39–51 | 70 × 40 × 48 | box, lid, handle cut-outs |
| High chair (trona) | splayed legs (wide stance), small seat with a back, optional tray in front | 56–61 × 60–66 × 90; seat 25 × 22 at 54 | 56 × 62 × 90 | 4 splayed legs, seat shell, optional tray |

Rules of thumb:

- A children's desk is 59–72 high against 74–76 for an adult one: one template with a height style, not a resized desk.
- The high chair's footprint is much bigger than its seat (splayed legs): its clearance matters at the dining table, so the footprint is the legs, not the seat.
- The toy chest is a plain box with a lid, close to the outdoor storage box in the outdoor note: one lidded-box template can serve both.

## Third pass: mid-height, folding and extendable beds, baby and play pieces

Checked 2026-12-23. `templates.ts` still has no children's piece. Sizes come from shop listings read through search results, one or two products per kind unless a range is given.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Mid-height bed (cama media alta) | one bed at chest height with play space below; closed rail panels; some flip over into a low bed | 99 × 209 × 116, 83 clear below | 99 × 209 × 116 | 4 posts, frame, thin mattress (12 at most), rail panels, ladder |
| Loft bed with desk | full-height loft with a desk, drawers and sometimes a wardrobe filling the space below | 104–121 × 204–207 × 182–191, 142 clear below; desk 148 × 60 × 73 | 104 × 207 × 182 | loft bed parts, desk top, drawer unit |
| Triple bunk (litera triple) | three stacked beds in metal tube; the ladder sticks out at the side | 95 (103 with ladder) × 200 × 204 | 103 × 200 × 204 | posts, 3 frames, 3 mattresses, rails, ladder |
| Extendable bed (cama extensible) | toddler bed whose frame slides out as the child grows; headboard higher than footboard | mattress 80 × 130–200; headboard 81, footboard 66, 20 clear below | mattress 80 × 200 | headboard, footboard, side rails, mattress in pieces |
| Horizontal folding bed (cama abatible) | shallow cabinet along the wall that opens downwards; common in small flats | closed 206–208 wide × 41–42 deep × 108–110 high; open about 116 deep | 206 × 42 × 108 closed | cabinet, front panel, and when open the mattress and feet |
| Children's wardrobe | two plain doors, lower than an adult one; shallow or full depth | 60 × 42–57 × 181 | 60 × 57 × 181 | carcass, 2 doors (the app's `wardrobe`, resized) |
| Nursing chair (mecedora de lactancia) | upholstered high-back armchair on curved rockers or a glider base | 68–82 × 80–100 × 82–105, seat about 48 high | 75 × 88 × 100 | seat, high back, arms, 2 rockers |
| Playpen (parque) | square, mesh sides between padded corner posts, soft base | 93–106 square × 73 | 93 × 93 × 73 | base, 4 posts, padded top rail, see-through sides |
| Learning tower (torre de aprendizaje) | step stool with a rail on all sides, used at the kitchen worktop | 40–45 × 44–45 × 80–92 | 40 × 44 × 90 | 2 side frames, step, platform, rails |
| Play kitchen (cocinita) | small worktop with hob and sink, doors below, a shelf or hood above | 72 × 40 × 109 | 72 × 40 × 109 | carcass, 2 doors, worktop, back uprights, top shelf |
| Children's foam armchair | one soft block with low arms, no legs | about 44–56 wide × 34–56 deep × 53–56 high (listings mix up the order) | 50 × 45 × 53 | base, back, 2 arms |

Rules of thumb:

- One bunk template can cover the family: bed count (1, 2 or 3), height under the upper bed (83 mid, about 142 loft) and what sits below (nothing, bed, desk). The posts, rails and ladder stay the same.
- The ladder can add about 8 to the footprint, so it belongs inside the item's size, not outside it.
- Proportions for the drawing, not a safety claim: first ladder step at most 40 off the floor, guard rail about 16 above the mattress, ladder opening 30–40. The first figure is from the 2012 text of EN 747-1 and the other two from a shop guide; the 2024 edition was not read.
- A folding bed has two footprints, 42 deep closed and about 116 open. The open one has to fit the plan, so it needs an open/closed choice rather than a resize.
- The wardrobe needs no template of its own: the app's `wardrobe` has no fixed-height parts and resizes to 60 × 57 × 181.
- The foam armchair has different proportions from the adult one; check the existing `armchair` at that size before adding a template.

## Fourth pass: wide and offset bunks, bedside cots, vertical folding beds and play pieces

Checked 2026-12-23. `templates.ts` still has no children's piece. Sizes were read through search results, not on the product pages, so treat single-product rows as one example rather than a range.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Panel bunk with drawers or a pull-out bed | closed board ends instead of posts; 1–4 drawers or a third bed under the lower one | 101–119 × 195–203 × 152–167 | 115 × 200 × 160 | 2 end panels, 2 frames, 2 mattresses, rail, ladder, drawer fronts |
| Offset bunk (cama tren) | upper bed shifted along the wall over a wardrobe or drawers, so the unit is longer than one bed | 98–111 × 225–255 × 142–152 | 111 × 253 × 150 | 2 beds offset lengthways, storage block under the upper one, rail, steps |
| Double bunk (litera de matrimonio) | metal tube, 135 mattress | 135–145 × 190–200 × 160–165 (the listing disagrees with itself) | 145 × 200 × 160 | as the bunk bed, wider |
| Bedside cot (minicuna de colecho) | small cot on a stand, often with wheels; one side drops against the parents' bed | 55–67 × 80–92 × 70–92 | 65 × 84 × 80 | tray with mesh or barred sides, mattress about 50 × 80, 2 end legs |
| Vertical folding bed (cama abatible vertical) | tall cabinet; the bed drops out from the wall, head at the back | 90 bed: 103 wide × 36 deep closed, 212 open × 219 high; 135 bed: 149–154 wide × about 55 deep closed, 216 open × 220 high | 103 × 36 × 219 closed | cabinet, front panel, and when open the mattress and feet |
| Climbing triangle (triángulo Pikler) | two ladders meeting at the top; optional ramp or slide on one side | 62–80 × 77–87 × 68–92; with ramp 70 × 175 × 89 | 78 × 87 × 70 | 2 sloped side frames, rungs, optional ramp |
| Easel (caballete) | folding A-frame with a board on each side and a paper roll or tray | 48–62 × 66 × 112 (IKEA; width differs between listings) | 62 × 66 × 112 | 2 sloped frames, 2 boards, tray |
| Children's bean bag (puf pera) | soft drop shape, narrower at the top | 50–60 across × 50–60 high (Latin American shops only) | 55 × 55 × 55 | one soft rounded body |

What this changes for the drawing:

- **Bunk template:** three more options cover these: ends (posts or closed panels), what is below the lower bed (nothing, drawers, pull-out bed), and an offset along the length. Do posts first; the offset can wait.
- **Double bunk:** no style needed. The bunk must widen to 145 with the post and rail thickness unchanged.
- **Bedside cot:** a small style of the cot, not a new template; the barred or mesh sides are shared.
- **Folding beds:** horizontal and vertical are one template with two directions and an open/closed choice. The open bed reaches about 116 or 212–216 into the room, which is what the plan has to show.
- **Bean bag:** a style of the pouf (#148) once that lands.
- **Easel and climbing triangle:** both are a pair of sloped frames; low priority.
- Not covered: L-shaped bunks (no complete size sheet found), children's clothes rails and dolls' houses (no sizes found).

## Fifth pass (2026-12-26): how a bunk bed and a trundle bed split into parts

The kinds are covered; this pass collects the inside measurements a drawing needs. Only the KURA page was opened; the rest comes from search summaries. Rules marked "worked out" are ours. These are proportions for drawing, not safety advice.

**Bunk bed, inside measurements**

| Measurement | Seen | Use |
|---|---|---|
| Upper bed height | 111 (wood), 126.5 (metal) | total height − 28 (worked out) |
| Between the two beds | 86 (low IKEA bunk, 130.5 high), 89.5 (metal) | 88 |
| Guard rail | 28 high (wood); at least 16 above the mattress | 28 above the upper bed base |
| Upper mattress | at most 11 (low bunk), 12 (mid-height bed) | 12 |
| Gap between rail bars | under 7 (paediatricians' guide) | 1 or 2 level rails, not upright bars |
| Ladder steps | 19, 23, 23, 19 apart (metal); 30–45 advised in a shop guide | 23 apart, step 3 thick |
| Ladder place | fixed, on the long side (paediatricians' guide) | long side, near one end |
| Free height under a mid-height bed | 83 (116 high in total) | 83 |

- Worked out: lower bed base = upper bed base − 88. At 157 high the upper base is at 129 and the lower one at 41; at 130 they are at 102 and 14, which matches a low bunk almost on the floor.
- Worked out: ladder steps = upper base ÷ 23, rounded, minus 1. A 157 high bunk has 5, a 116 high bed 3.
- Post, rail and ladder thickness: no page states them. Pick real sizes when drawing, and keep them fixed at any size.

**Trundle bed, inside measurements**

| Measurement | Seen | Use |
|---|---|---|
| Lower mattress | at most 10, 14 or 15; one allows 22 with its base | 12 |
| Upper mattress | at most 20 | 18 |
| Space for the lower bed | 30 high (one listing) | front panel 30 high |
| Total height | under 55 with the lower bed only; 65 with drawers as well | 55, or 65 with drawers |

- Closed, the lower bed is just a front panel. Pulled out, it adds about 90 to the depth, so it needs the same closed/open choice as the folding beds.
- With drawers, there are two rows of fronts: the lower bed's long panel, and 2–3 drawers.

**Cot**

- Sides stand at least 50 above the mattress base in its low position (summary of the European cot standard).
- Bar spacing: no European figure found. The Australian rules allow 5 to 9.5 between bars. About 6 draws well (our choice), so the bar count follows the length and the bars never stretch.

**What the app has now**

| Piece | Today | For kids' pieces |
|---|---|---|
| `legs` | corner legs with a fixed thickness | does the posts of a bunk or a cot |
| `modules` | equal pieces along a **width** | does drawer fronts; bars and ladder steps can use its positions with their own thickness |
| `padded` with the `mattress` edge | used by `bed` | does every mattress |

No new toolkit piece is needed for a bunk or a trundle bed.

**Ready to file: bunk bed**

- Title: "Draw a bunk bed: bunk and loft styles".
- Styles: bunk (two beds) and loft (one bed, free space below). Four posts, level guard rails on all sides with an opening at the ladder, ladder on the long side inside the item's size.
- Sizes: bunk 97–105 × 200–210 × 130–165, default 97 × 206 × 157; loft 97–105 × 200–210 × 116–195, default 99 × 207 × 182.
- Tests: two mattresses in the bunk and one in the loft; step count at 116, 157 and 182 high; posts, rails and steps keep their thickness at 145 wide.
- Later, as options: panel ends, drawers below, triple, offset.

## Sixth pass (2027-01-01): drawing rules for the cot and the trundle bed

The app has no new children's piece since the fifth pass. Only the IKEA SNIGLAR page gave sizes when opened; the other pages refused the fetch, timed out or showed none, so the rest comes from search summaries. Rules marked "worked out" are ours. These are proportions for drawing, not safety advice.

**Cot: inside measurements**

| Measurement | Seen | Use |
|---|---|---|
| Overall, 60 × 120 mattress | 66 × 124 × 80 (page opened), 66 × 124 × 79, 64.5 × 122 × 84 | 66 × 124 × 80, as in the first table |
| Clear height underneath | 14 (page opened), 9 | 14 |
| Mattress base heights | 24 / 37 / 46.5 and 30 / 40 / 52; the opened page has two heights, without figures | 24, the low position |
| Side above the base | at least 50 in the low position, at least 20 in the high one | 56 (80 − 24) |
| Gap between bars | 4.5–6.5 (shop guide) | 6 |

- The shop guide's bar gap fills the hole left by the fifth pass, and agrees with the 6 chosen there.
- Worked out: with bars 2 thick, one bar every 8 of length, so 15 along a 124 cot and 18 along a 145 one. `modules` with a target of 8 gives the positions. No page states the bar thickness.
- Worked out: two sides of bars make about 30 parts, more than most current templates. Check the frame time when drawing it.
- Base height: fix it at 24, so a taller cot gets taller sides. On a cot lower than about 74 the base has to drop to keep 50 of side.
- Mattress: 60 × 120, about 10 thick (our choice; no page gave one).

**Trundle bed: more sizes**

| Seen | Detail |
|---|---|
| 97 × 196 × 162, house outline | lower mattress at most 14 |
| 41 high | lower mattress at most 15 |
| one melamine bed, 202 long | space for the lower bed 20 high |
| 90 high, with a desk | mattress of 20 recommended, two drawers in front |

- The space for the lower bed is 20 high here and 30 in the fifth pass. That difference may be with or without the bed's own base; neither summary says.
- Worked out, from the floor: 3 gap, front panel 30, bed board 4, so the upper mattress lies at 37 and ends at 55. That matches the "under 55" of the fifth pass.
- With a row of drawers as well, add about 10–15 rather than another full row, to stay near the 65 seen.

**Which side is the front**

- In the app the front faces +Z, along the depth. The `bed` has its head at the back, so its depth is the long side.
- A trundle bed opens along its long side and often stands with the other long side against a wall, like a sofa. Shops list some this way too ("199 wide, 96 deep").
- So give it its own template with the **long side as the width**: 198 × 96 × 70, back panel at −Z, lower bed and drawers at +Z. Then `modules` splits the drawers along the width as it does for every other piece.
- A trundle as a `bed` style would put the lower bed on the side, and a style cannot change the footprint. This changes the "or as a bed style" idea in the table below.
- The bunk bed has the same question: its ladder is on the long side. It can stay like `bed`, because nothing pulls out of it.

**Ready to file after the bunk bed: trundle bed**

- Title: "Draw a trundle bed: lower bed and lower bed with drawers styles".
- Styles: lower bed (one long front panel) and with drawers (the panel plus a row of two or three drawers). Low end panels and a back.
- Sizes: 195–220 wide × 96–100 deep × 55–95 high, default 198 × 96 × 70.
- Tests: the upper mattress stays at 37 and 18 thick at any height; two drawers at 198 wide and three at 250; the footprint is the closed bed.
- Later: pulled out, it is about 90 deeper, so it needs the open/closed choice of the folding beds.

**Ready to file after it: cot**

- Title: "Draw a cot: barred sides, classic and bedside styles".
- Styles: classic (barred on all sides or with solid ends, on legs) and bedside (smaller, one side lower).
- Sizes: classic 64–81 × 122–145 × 79–90, default 66 × 124 × 80; bedside 55–67 × 80–92 × 70–92, default 65 × 84 × 80.
- Tests: 15 bars a side at 124 long and 18 at 145; bars keep their thickness; the base stays at 24 when the cot is 80 or taller.

## Seventh pass (2027-01-02): children's table and chair, and toy storage

The app has no new children's piece since the sixth pass. All eleven IKEA pages tried were opened, but four stop before their sizes. Other sizes come from search summaries. Rules marked "worked out" are ours.

**Children's table and chair: sizes**

| Seen | W × D × H | Seat | Page opened |
|---|---|---|---|
| Table, sold with two chairs | 63 × 48 × 45 | – | yes |
| Its chair | not stated | 28 × 28, 28 high | yes |
| Table | 83 × 58 × 48 | – | yes |
| Tables | 76 × 50 and 77 × 55 | – | yes, height cut off |
| Table (Mexican listing) | 60 × 60 × 52 | – | no |
| Chair | not stated | 28 × 26, 29 high | no |
| Chair | 27 × 28 × 54 | not stated | no |

**They need no template of their own.** The first table says a resized adult chair gets the proportions wrong. Checked by running today's `chair` and `table` from `src/model/templates.ts` at these sizes:

| Template at | Result |
|---|---|
| `chair` 28 × 28 × 54 | seat top at 29.7, legs 4: right |
| `chair` 35 × 26 × 55 | seat top at 30.3: right |
| `chair` 39 × 36 × 67 | seat top at 36.9, about 7 too high: a high-backed child's chair is the only one that goes wrong |
| `table` 63 × 48 × 45 | top 4 thick, legs 4.8: fine |
| `table` 83 × 58 × 48 | legs 5.8: fine, and the rounded outline gives the soft corners |

What is missing is a way to find them: a catalog card that starts at a child's size. Today only a measured template can have that, because a style's `start` must name a layout (`Style` in `src/model/templates.ts`).

**The change that unblocks the most pieces**

Make `layout` optional in a style's `start`. The dining note's ninth pass found the same. The catalog code already copes with a missing one (`styleStart` and `entry` in `src/model/catalog.ts`). Pieces waiting for it:

- children's table and chair (here);
- wall-hung hall console and door shoe cabinet ([hallway-and-storage.md](hallway-and-storage.md));
- high bar table ([dining.md](dining.md));
- floating shelf, a `wall-panel` at 80 × 23 × 4 ([hallway-and-storage.md](hallway-and-storage.md)).

It is small enough to go inside the first of those issues rather than have its own. The wall-hung ones also want a mount and a start height there.

**Toy storage with boxes**

| Seen W × D × H | Boxes | Page opened |
|---|---|---|
| 34 × 44 × 56 | 2 of 42 × 30 × 10 and 2 trays of 42 × 30 × 5 | yes |
| 46 × 30 × 94 | 6 of 42 × 30 × 10 | yes |
| 46 × 30 × 94 | 2 of 42 × 30 × 23 and 2 of 42 × 30 × 10 | yes |
| 46 × 30 × 145 | 4 of 42 × 30 × 23 and 2 of 42 × 30 × 10 | yes |
| 44 × 30 × 91, 93 × 44 × 52, 94 × 44 × 91 | not seen | no |

- **Two directions, one box.** The box is 42 × 30. A frame 44 deep shows its 30 side; a frame 30 deep shows its 42 side. So one column is 34 wide when deep and 46 wide when shallow.
- **Columns (worked out):** the thin cube shelf's rule, `modules(width − 3, 32.5, …, 1.5)`, gives one column at 34, 44 and 46, and three at 93, 94 and 99. No page states a column count.
- **Rows (worked out):** one box per 24 of height gives two at 56, four at 94 and six at 145. The last two match the box counts of two of the opened pages.
- **Box face:** the row's height minus a gap of about 3, at most 23. Boxes hang on rails, so a gap shows above each one.
- **Against the cube shelf:** same sides and uprights, but no shelf boards, and a box front in every cell. So it is a third style of the cube shelving template drafted in [hallway-and-storage.md](hallway-and-storage.md), once that exists.
- **Colour:** parts are shades of the item's one colour, so white frames with coloured boxes have to wait for fixed part colours ([living-room.md](living-room.md)).

**Ready to file: children's table and chair**

- Title: "Add children's sizes of the table and chair to the catalog".
- Needs: an optional `layout` in a style's `start`. Best after #120, which gives the chair and the table their styles.
- Sizes: table 60–83 × 48–60 × 45–52, default 63 × 48 × 45, rounded; chair 27–39 × 26–36 × 54–67, default 28 × 28 × 54.
- Tests: the cards start at these sizes; the child's chair keeps its seat at 30 or lower at 67 high; adult pieces are unchanged.

**Ready to file after cube shelving: toy storage**

- Title: "Draw toy storage: a frame with pull-out boxes".
- Sizes: 34–99 × 30–44 × 52–145, default 99 × 44 × 56.
- Tests: one column at 34 and 46, three at 99; two rows at 56, four at 94, six at 145; box faces never above 23; a gap above every box.

## Gaps and what was filed

Nothing filed this round: catalog issues are at the cap of 5 (#147, #148, #149, #150, #153).

| Gap | Why it matters | Next |
|---|---|---|
| Bunk bed (with loft bed as a style) | the defining kids' room piece in small Spanish flats; posts, rails and a ladder are new part shapes | file first when a slot opens |
| Trundle bed (cama nido) | very common in Spain for a guest or sibling bed; a box base with a second bed below | file second, as its own template (see the sixth pass) |
| Cot | the first piece in any baby room; barred sides are a new part shape | file third |
| Children's table and chair | cheap and common; the adult pieces draw right at most of these sizes, but no card starts there | a small issue after #120: child's sizes as styles |
| Toy storage with boxes | very common; close to cube shelving from the hallway note | as a style of cube shelving, after it |
| Changing table | baby room only; close to the chest of drawers in the bedroom note | as a chest of drawers style |
| Children's desk | school-age rooms; lower than the adult desk | with the children's table and chair |
| Toy chest | common, a lidded box | with the outdoor storage box as one lidded-box template |
| Front-facing bookshelf, high chair | common but smaller pieces | low priority |

Second pass: nothing filed, still at the cap of 5 (#147, #148, #149, #150, #153). Bunk bed stays first when a slot opens.

Third pass: nothing filed, still at the cap of 5 (same issues). Bunk bed stays first, now with mid-height and loft as styles of the same template. After the pieces already listed: horizontal folding bed (small flats, also useful in a home office or guest room), then nursing chair. Extendable bed, playpen, learning tower, play kitchen and foam armchair are low priority.

Fourth pass: nothing filed, still at the cap of 5 (same issues). Bunk bed stays first, posts style with bed count and height; panel ends and drawers next. Then trundle bed, cot (with the bedside size) and folding bed (both directions).

Fifth pass (2026-12-26): nothing filed, still at the cap of 5 (same issues). The bunk bed is ready to file as written above; the order is unchanged.

Sixth pass (2027-01-01): nothing filed, still at the cap of 5 (same issues). The trundle bed and the cot are ready to file too, in that order after the bunk bed.

Seventh pass (2027-01-02): nothing filed, still at the cap of 5 (same issues). Order when slots open: bunk bed, trundle bed, cot, children's table and chair, toy storage. The last two are small once #120 and cube shelving are in.

## Sources

- Seventh pass, tables and chairs: [IKEA LÄTT](https://www.ikea.com/es/es/p/latt-mesa-para-ninos-con-2-sillas-blanco-pino-50178411/), [FLISAT 83 × 58 × 48](https://www.ikea.com/es/es/p/flisat-mesa-para-ninos-50298418/), [SUNDVIK table](https://www.ikea.com/es/es/p/sundvik-mesa-para-ninos-blanco-10201673/), [MAMMUT table](https://www.ikea.com/es/es/p/mammut-mesa-para-ninos-interior-exterior-blanco-50365177/) (all four opened), [SUNDVIK chair](https://www.islas.ikea.es/menorca/es/pd/sundvik-silla-para-ninos-blanco-art-60196358), [Leroy Merlin chair 27 × 28 × 54](https://www.leroymerlin.es/productos/silla-infantil-star-de-madera-color-blanco-de-54x27x28cm-83855520.html); the 60 × 60 × 52 table is from a Mercado Libre listing seen in a search summary
- Seventh pass, toy storage: [IKEA TROFAST 34 × 44 × 56](https://www.ikea.com/mx/es/p/trofast-comb-almacenaje-con-cajas-bandejas-s19575521), [46 × 30 × 94, six boxes](https://www.ikea.com/es/en/p/trofast-storage-combination-with-boxes-white-white-s19606688), [46 × 30 × 94, four boxes](https://www.ikea.com/es/en/p/trofast-storage-combination-with-boxes-white-white-red-s99575193), [46 × 30 × 145](https://www.ikea.com/es/en/p/trofast-storage-combination-with-boxes-white-light-green-grey-grey-blue-s99478724) (all four opened); the 91 and 52 high ones are from search summaries of islas.ikea.es
- Sixth pass, cots: [IKEA SNIGLAR](https://www.ikea.com/es/es/p/sniglar-cuna-haya-30248537/) (opened), [IKEA SMÅGÖRA](https://www.islas.ikea.es/lagomera/es/pd/smagora-cuna-blanco-art-50461230), [El Corte Inglés Micuna Mountain](https://www.elcorteingles.es/bebes/A51116191-cuna-con-opcion-colecho-120-x-60-cm-micuna-mountain), [Micuna Over the Rainbow](https://www.elcorteingles.es/bebes/A43689543-cuna-60-x-120-cm-micuna-over-the-rainbow-blanco), [Micuna Clara](https://www.elcorteingles.es/bebes/A52392022-crudo-pr-cuna-clara-120-x-60-cm-micuna/), [ManoMano: choosing a cot](https://www.manomano.es/consejos/como-elegir-una-cuna-8299). The search summary did not always say which page a figure came from; check before filing.
- Sixth pass, trundle beds: [Sklum Kelly Kids 97 × 196 × 162](https://www.sklum.com/es/comprar-camas-infantiles/104293-cama-de-madera-para-colchon-de-90-cm-kelly-kids.html?id_c=207505), [MediaMarkt Tibet](https://www.mediamarkt.es/es/product/_cama-nido-miroytengo-juvenil-tibet-90x190-cm-melamina-contemporaneo-202-cm-melamina-blanco-174079039.html), [Leroy Merlin Elliot 199 × 96 × 65](https://www.leroymerlin.es/productos/mobelcenter-cama-nido-juvenil-elliot-2-camas-1-cajon-1-estante-color-blanco-artik-y-blanco-velho-ancho-199cm-x-fondo-96cm-x-alto-65cm-1383-93213201.html). The summary did not name the 41 and 90 high ones, so find their pages before relying on them.
- Fifth pass, bunk beds: [IKEA KURA](https://www.ikea.com/es/en/p/kura-reversible-bed-white-pine-80253809/) (opened), [IKEA TUFFING](https://www.islas.ikea.es/menorca/es/pd/tuffing-litera-con-somier-90cm-gris-oscuro-art-00239233), [Carrefour wooden bunk](https://www.carrefour.es/litera-madera-blanca-90x190cm/8435437117557/p), [Carrefour metal bunk Adam](https://www.carrefour.es/litera-adam-90-x-190-cm-metal-blanco/3701577628945/p), [Spanish paediatricians: bunk beds](https://enfamilia.aeped.es/printpdf/prevencion/literas), [Colchonexpres: bunk bed guide](https://www.colchonexpres.com/blog/seguridad-litera-infantil/amp). The search summary did not always say which shop a figure came from; check before filing.
- Fifth pass, trundle beds: [MediaMarkt Lopa](https://www.mediamarkt.es/es/product/_cama-nido-miroytengo-lopa-201-cm-melamina-multicolor-176204353.html), [IKEA SLÄKT](https://www.islas.ikea.es/lagomera/es/pd/slakt-cama-nido-con-almacenaje-somier-luroy-blanco-spr-89227731), [El Corte Inglés New Planet](https://www.elcorteingles.es/hogar/A35641581-litera-con-cama-nido-new-planet-el-corte-ingles), [El Corte Inglés Noel](https://www.elcorteingles.es/hogar/A48722515-cama-nido-con-cajones-noel-el-corte-ingles), [Leroy Merlin Nube](https://www.leroymerlin.es/productos/cama-nido-nube-blanco-rosa-65x199x96-cm-alto-x-largo-x-ancho-85051968.html), [Colchonexpres: trundle mattresses](https://www.colchonexpres.com/blog/que-colchones-poner-en-una-cama-nido-doble/amp)
- Fifth pass, cots: [CATAS summary of EN 716-1](https://catas.com/uploads/media/lettinieng.pdf), [Australian household cot rules](https://productsafety.gov.au/standards/household-cots)
- Bunk and loft beds: [IKEA MYDAL](https://www.islas.ikea.es/lagomera/es/pd/mydal-litera-con-somier-90cm-art-00102452), [IKEA VITVAL](https://www.islas.ikea.es/lapalma/es/pd/vitval-estructura-de-litera-blanco-gris-claro-art-80411272), [IKEA TUFFING](https://www.islas.ikea.es/menorca/es/pd/tuffing-litera-con-somier-90cm-gris-oscuro-art-00239233), [IKEA KURA](https://www.islas.ikea.es/lagomera/es/pd/kura-cama-reversible-blanco-art-80253809), [IKEA SMÅSTAD loft](https://www.islas.ikea.es/menorca/es/pd/smastad-cama-alta-blanco-blanco-spr-59428873), [Carrefour wooden bunk 90×190](https://www.carrefour.es/litera-madera-blanca-90x190cm/8435437117557/p), [Carrefour house bunk](https://www.carrefour.es/litera-casita-madera-blanco-90x190-90x190cm/8437025524174/p), [IKEA children's sleep guide](https://www.ikea.com/cl/es/files/pdf/62/dd/62dd1ece/childrens_sleep_buying_guide_cl.pdf)
- Trundle and compact beds: [Leroy Merlin Lyra 218.5×99.6×95](https://www.leroymerlin.es/productos/cama-nido-con-cajones-lyra-blanco-218-5x99-6x95-cm-82711055.html), [Leroy Merlin Leka 67×195×95](https://www.leroymerlin.es/productos/cama-nido-leka-blanco-67-x-195-x-95-cm-87765506.html), [Leroy Merlin Ares 69×198×96](https://www.leroymerlin.es/productos/cama-nido-ares-plus-blanco-basalto-69x198x96-cm-alto-x-largo-x-ancho-85047129.html), [Leroy Merlin Elliot 199×96×65](https://www.leroymerlin.es/productos/mobelcenter-cama-nido-juvenil-elliot-2-camas-1-cajon-1-estante-color-blanco-artik-y-blanco-velho-ancho-199cm-x-fondo-96cm-x-alto-65cm-1383-93213201.html), [MediaMarkt Valky](https://www.mediamarkt.es/es/product/_cama-nido-miroytengo-valky-con-2-caj-blancogris-dormitorio-90x200190-cm-203-cm-melamina-blanco-gris-174078999.html)
- Floor beds: [Hola: Montessori beds](https://www.hola.com/seleccion/20241002721542/mejores-camas-montessori/), [MediaMarkt tipi bed 80×190](https://www.mediamarkt.es/es/product/_cama-nido-miroytengo-infantil-tipi-color-materoble-80x190-cm-198-cm-melamina-blanco-madera-174658949.html)
- Cots: [IKEA SNIGLAR](https://www.islas.ikea.es/mallorca/es/pd/sniglar-cuna-art-30248537), [El Corte Inglés Micuna Clara](https://www.elcorteingles.es/bebes/A52392022-crudo-pr-cuna-clara-120-x-60-cm-micuna/), [El Corte Inglés co-sleeping cot](https://www.elcorteingles.es/bebes/A39149072-blanco-pr-cuna-de-colecho-60-x-120-cm-doco-style/), [El Corte Inglés convertible 70×140](https://www.elcorteingles.es/bebes/A18152298-cuna-convertible-70x140-cm-con-cajones-sero-bubble)
- Second pass: [IKEA PÅHL desk](https://www.ikea.com/pt/en/p/pahl-desk-white-s49128945), [IKEA PÅHL with shelf](https://www.ikea.com/es/gl/p/pahl-escritorio-con-estante-branco-s49529052), [Sklum children's shelves](https://www.sklum.com/es/17442-comprar-estanterias-infantiles), [Zara Home children's shelf](https://www.zarahome.com/es/estanteria-infantil-juguetes-y-libros-l46681000716BHTS), [Sklum toy chest](https://www.sklum.com/es/comprar-organizadores-de-juguetes/114742-baul-juguetero-boby-kids.html), [Carrefour toy box](https://www.carrefour.es/caja-de-juguetes/3560238695883/p), [Leroy Merlin chest bench 70×48×40](https://www.leroymerlin.es/productos/banco-baul-de-madera-pino-para-interior-astigarraga-70-x-48-x-40-cm-y-capacidad-de-85-l-36302504.html), [IKEA ANTILOP high chair](https://www.ikea.com/es/gl/p/antilop-trona-con-bandexa-branco-gris-prata-s29067293)
- Third pass, beds: [IKEA KURA](https://www.ikea.com/es/en/p/kura-reversible-bed-white-pine-80253809/), [IKEA SMÅSTAD loft with desk](https://www.islas.ikea.es/menorca/es/pd/smastad-cama-alta-blanco-blanco-spr-99428866), [ManoMano loft with desk and wardrobe](https://www.manomano.es/p/cama-alta-90x200-con-escritorio-y-armario-blanca-okmyhome-227439627), [Carrefour triple bunk](https://www.carrefour.es/litera-triple-jesus/3517920701032/p), [IKEA SUNDVIK extendable](https://www.islas.ikea.es/mallorca/es/pd/sundvik-cama-extensible-con-somier-de-laminas-80cm-blanco-spr-49046068), [IKEA extendable mattress](https://www.islas.ikea.es/lagomera/es/pd/nattsmyg-colchon-espuma-cama-extensible-art-20593005), [El Corte Inglés horizontal folding bed](https://www.elcorteingles.es/hogar/A48722632-cama-individual-abatible-horizontal-noel-el-corte-ingles/), [Wallapop folding bed, open and closed sizes](https://es.wallapop.com/item/cama-abatible-horizontal-90cm-1286196195), [EN 747-1:2024 summary](https://standards.iteh.ai/catalog/standards/cen/9966305b-4d0d-410f-8b20-4225f0758e30/en-747-1-2024), [bunk bed safety guide](https://home.lazada.sg/safety-standards-and-structural-checks-for-kids-double-decker-beds-sg/)
- Third pass, other pieces: [IKEA SMÅSTAD wardrobe](https://www.islas.ikea.es/ibiza/en/pd/smastad-wardrobe-spr-69549092), [Carrefour rocking chair](https://www.carrefour.es/mecedora-oporto-turquesa/8435660002057/p), [El Corte Inglés nursing chair](https://www.elcorteingles.es/bebes/A25642345-gris-pr-butaca-mecedora-de-lactancia-reclinable-micuna-flor-relax/), [El Corte Inglés playpen](https://www.elcorteingles.es/bebes/A50037571-parque-cuadrado-bbest-coleccion-jungle/), [Carrefour playpen](https://www.carrefour.es/parque-cuadrado-selva-asalvo/VC4A-31247827/p), [El Corte Inglés learning tower](https://www.elcorteingles.es/bebes/A28643673-torre-de-aprendizaje-convertible-micuna-micussori/), [IKEA DUKTIG](https://www.ikea.com/es/en/p/duktig-play-kitchen-birch-60319972), [Carrefour foam armchair](https://www.carrefour.es/sillon-guarderia-tex/VC4A-27315438/p), [Carrefour children's armchair](https://www.carrefour.es/sillon-multicolor-little-kids/VC4A-9618741/p)
- Fourth pass, beds: [El Corte Inglés bunk with 4 drawers](https://www.elcorteingles.es/hogar/A35641583-litera-con-4-cajones-new-planet-el-corte-ingles), [El Corte Inglés Noel bunk](https://www.elcorteingles.es/hogar/A48722672-litera-derecha-con-3-cajones-noel-el-corte-ingles), [MediaMarkt Rabbit bunk](https://www.mediamarkt.es/es/product/_litera-miroytengo-juvenil-rabbit-madera-dormitorio-color-miel-195x1525x1012-cm-195-cm-madera-roble-174657180.html), [MediaMarkt Eureka offset](https://www.mediamarkt.es/es/product/_litera-miroytengo-eureka-255-cm-melamina-multicolor-180073300.html), [MediaMarkt Eik offset](https://www.mediamarkt.es/es/product/_litera-miroytengo-eik-225-cm-melamina-roble-180073310.html), [Leroy Merlin Evan with wardrobe](https://www.leroymerlin.es/productos/cama-tren-con-armario-evan-roble-y-blanco-253x111x150-cm-82711038.html), [Leroy Merlin double bunk](https://www.leroymerlin.es/productos/litera-de-matrimonio-metalica-as121-blanco-91305658.html), [MediaMarkt vertical folding 90](https://www.mediamarkt.es/es/product/_canape-miroytengo-plegable-juvenil-invitados-abatible-vertical-mate-90x190-cm-103-cm-melamina-blanco-174078511.html), [ManoMano vertical folding 135](https://www.manomano.es/p/cama-abatible-vertical-blanco-135x200cm-95988771), [El Corte Inglés vertical folding 135](https://www.elcorteingles.es/hogar/A48722655-cama-doble-abatible-vertical-noel-el-corte-ingles/)
- Fourth pass, baby and play: [El Corte Inglés Cotton Juice bedside cot](https://www.elcorteingles.es/bebes/A51684689-minicuna-de-colecho-cotton-juice-baby-home/), [Jané Babyside](https://www.elcorteingles.es/bebes/A58149471-beige-pr-cuna-colecho-jane-babyside/), [Carrefour wooden bedside cot](https://www.carrefour.es/minicuna-de-madera-interbaby/VC4A-33851059/p), [Carrefour Zina](https://www.carrefour.es/minicuna-colecho-zina-bebe-confort/VC4A-24931725/p), [Micuna catalogue](https://www.bebecenter.es/bebecenter/catalogos/Micuna2024.pdf), [Hola: Pikler triangles](https://www.hola.com/padres/20220412331262/triangulo-pikler-para-que-sirve-sh/), [Decathlon triangle with ramp](https://www.decathlon.es/es/p/mp/escalada-para-ninos-aiyaplay-175x70x89-cm-multicolor/a35d56c5-59e6-4111-a65d-84a5ab603ebf/c255), [Decathlon Italy triangle](https://www.decathlon.it/p/mp/triangolo-di-pikler-e-barre-da-parete-di-faggio-scala-svedese-2in1-naturale/b3192d3c-1295-4060-a73d-aa1551337a93/c314), [Etsy triangle](https://www.etsy.com/listing/1583276063), [IKEA MÅLA](https://www.ikea.com/es/en/p/mala-easel-softwood-30488966), [Paris.cl bean bag](https://www.paris.cl/pouf-pera-infantil-cafe-eco-cuero-60x50x50-cm-MKNFTCWE4G.html)
- Toy storage, tables and chairs: [IKEA TROFAST frame](https://www.islas.ikea.es/elhierro/es/pd/trofast-estructura-art-20308697), [TROFAST with boxes](https://www.islas.ikea.es/menorca/es/pd/trofast-combinacion-de-almacenaje-con-cajas-gris-oscuro-spr-49533285), [IKEA MAMMUT chair](https://www.islas.ikea.es/lagomera/es/pd/mammut-silla-para-ninos-blanco-art-40365371), [IKEA MAMMUT table](https://www.islas.ikea.es/mallorca/es/pd/mammut-mesa-para-ninos-blanco-art-50365177), [IKEA FLISAT table](https://www.ikea.com/mx/en/p/flisat-childrens-table-50298418)
