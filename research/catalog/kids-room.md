# Kids' room

Researched 2026-12-20 (two passes). Sizes are width × depth × height in cm, from product pages of IKEA, Leroy Merlin, Carrefour, El Corte Inglés and MediaMarkt (see Sources). Typical market ranges, not a standard. For beds, width is the short side and depth the long side, as in the app's `bed`.

## What the app has

From `src/model/templates.ts`:

- `bed` (160 × 210 × 100): frame, mattress and headboard. Resized to 95 × 200 it gives a plain single bed, nothing more.
- `desk`, `chair`, `shelf`, `wardrobe`: adult pieces; a resized chair or desk does not keep a child's proportions (seat 30, table 48).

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
- Children's furniture keeps its proportions at small sizes: seat 30, table 48. A resized adult chair or desk gets them wrong, which is why these need their own templates.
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

## Gaps and what was filed

Nothing filed this round: catalog issues are at the cap of 5 (#147, #148, #149, #150, #153).

| Gap | Why it matters | Next |
|---|---|---|
| Bunk bed (with loft bed as a style) | the defining kids' room piece in small Spanish flats; posts, rails and a ladder are new part shapes | file first when a slot opens |
| Trundle bed (cama nido) | very common in Spain for a guest or sibling bed; a box base with a second bed below | file second, or as a bed style |
| Cot | the first piece in any baby room; barred sides are a new part shape | file third |
| Children's table and chair | cheap, common, quick to draw, but useless resized from the adult pieces | a small issue when a slot opens |
| Toy storage with boxes | very common; close to cube shelving from the hallway note | as a shelf style together with cube shelving |
| Changing table | baby room only; close to the chest of drawers in the bedroom note | as a chest of drawers style |
| Children's desk | school-age rooms; lower than the adult desk | with the children's table and chair |
| Toy chest | common, a lidded box | with the outdoor storage box as one lidded-box template |
| Front-facing bookshelf, high chair | common but smaller pieces | low priority |

Second pass: nothing filed, still at the cap of 5 (#147, #148, #149, #150, #153). Bunk bed stays first when a slot opens.

## Sources

- Bunk and loft beds: [IKEA MYDAL](https://www.islas.ikea.es/lagomera/es/pd/mydal-litera-con-somier-90cm-art-00102452), [IKEA VITVAL](https://www.islas.ikea.es/lapalma/es/pd/vitval-estructura-de-litera-blanco-gris-claro-art-80411272), [IKEA TUFFING](https://www.islas.ikea.es/menorca/es/pd/tuffing-litera-con-somier-90cm-gris-oscuro-art-00239233), [IKEA KURA](https://www.islas.ikea.es/lagomera/es/pd/kura-cama-reversible-blanco-art-80253809), [IKEA SMÅSTAD loft](https://www.islas.ikea.es/menorca/es/pd/smastad-cama-alta-blanco-blanco-spr-59428873), [Carrefour wooden bunk 90×190](https://www.carrefour.es/litera-madera-blanca-90x190cm/8435437117557/p), [Carrefour house bunk](https://www.carrefour.es/litera-casita-madera-blanco-90x190-90x190cm/8437025524174/p), [IKEA children's sleep guide](https://www.ikea.com/cl/es/files/pdf/62/dd/62dd1ece/childrens_sleep_buying_guide_cl.pdf)
- Trundle and compact beds: [Leroy Merlin Lyra 218.5×99.6×95](https://www.leroymerlin.es/productos/cama-nido-con-cajones-lyra-blanco-218-5x99-6x95-cm-82711055.html), [Leroy Merlin Leka 67×195×95](https://www.leroymerlin.es/productos/cama-nido-leka-blanco-67-x-195-x-95-cm-87765506.html), [Leroy Merlin Ares 69×198×96](https://www.leroymerlin.es/productos/cama-nido-ares-plus-blanco-basalto-69x198x96-cm-alto-x-largo-x-ancho-85047129.html), [Leroy Merlin Elliot 199×96×65](https://www.leroymerlin.es/productos/mobelcenter-cama-nido-juvenil-elliot-2-camas-1-cajon-1-estante-color-blanco-artik-y-blanco-velho-ancho-199cm-x-fondo-96cm-x-alto-65cm-1383-93213201.html), [MediaMarkt Valky](https://www.mediamarkt.es/es/product/_cama-nido-miroytengo-valky-con-2-caj-blancogris-dormitorio-90x200190-cm-203-cm-melamina-blanco-gris-174078999.html)
- Floor beds: [Hola: Montessori beds](https://www.hola.com/seleccion/20241002721542/mejores-camas-montessori/), [MediaMarkt tipi bed 80×190](https://www.mediamarkt.es/es/product/_cama-nido-miroytengo-infantil-tipi-color-materoble-80x190-cm-198-cm-melamina-blanco-madera-174658949.html)
- Cots: [IKEA SNIGLAR](https://www.islas.ikea.es/mallorca/es/pd/sniglar-cuna-art-30248537), [El Corte Inglés Micuna Clara](https://www.elcorteingles.es/bebes/A52392022-crudo-pr-cuna-clara-120-x-60-cm-micuna/), [El Corte Inglés co-sleeping cot](https://www.elcorteingles.es/bebes/A39149072-blanco-pr-cuna-de-colecho-60-x-120-cm-doco-style/), [El Corte Inglés convertible 70×140](https://www.elcorteingles.es/bebes/A18152298-cuna-convertible-70x140-cm-con-cajones-sero-bubble)
- Second pass: [IKEA PÅHL desk](https://www.ikea.com/pt/en/p/pahl-desk-white-s49128945), [IKEA PÅHL with shelf](https://www.ikea.com/es/gl/p/pahl-escritorio-con-estante-branco-s49529052), [Sklum children's shelves](https://www.sklum.com/es/17442-comprar-estanterias-infantiles), [Zara Home children's shelf](https://www.zarahome.com/es/estanteria-infantil-juguetes-y-libros-l46681000716BHTS), [Sklum toy chest](https://www.sklum.com/es/comprar-organizadores-de-juguetes/114742-baul-juguetero-boby-kids.html), [Carrefour toy box](https://www.carrefour.es/caja-de-juguetes/3560238695883/p), [Leroy Merlin chest bench 70×48×40](https://www.leroymerlin.es/productos/banco-baul-de-madera-pino-para-interior-astigarraga-70-x-48-x-40-cm-y-capacidad-de-85-l-36302504.html), [IKEA ANTILOP high chair](https://www.ikea.com/es/gl/p/antilop-trona-con-bandexa-branco-gris-prata-s29067293)
- Toy storage, tables and chairs: [IKEA TROFAST frame](https://www.islas.ikea.es/elhierro/es/pd/trofast-estructura-art-20308697), [TROFAST with boxes](https://www.islas.ikea.es/menorca/es/pd/trofast-combinacion-de-almacenaje-con-cajas-gris-oscuro-spr-49533285), [IKEA MAMMUT chair](https://www.islas.ikea.es/lagomera/es/pd/mammut-silla-para-ninos-blanco-art-40365371), [IKEA MAMMUT table](https://www.islas.ikea.es/mallorca/es/pd/mammut-mesa-para-ninos-blanco-art-50365177), [IKEA FLISAT table](https://www.ikea.com/mx/en/p/flisat-childrens-table-50298418)
