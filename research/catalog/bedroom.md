# Bedroom

Researched 2026-12-19; second pass 2026-12-20 (floor mirrors, wall beds, beds with drawers); third pass 2026-12-21 (clothes rails, ceiling fans, rug sizes); fourth pass 2026-12-23 (Portuguese bed sizes, day beds, open wardrobes, wall-hung bedside tables, chests). Sizes are width × depth × height in cm, from product pages of IKEA, Leroy Merlin, El Corte Inglés, Carrefour, Sklum and MediaMarkt (see Sources). Typical market ranges, not a standard.

## What the app has

From `src/model/templates.ts`:

- `bed` (160 × 210 × 100): frame box, mattress box on top, headboard slab at the back.
- `wardrobe` (100 × 60 × 200): carcass and two hinged doors.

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

## Sources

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
