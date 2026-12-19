# Living room

Researched 2026-12-19. Sizes are width × depth × height in cm, from product pages of IKEA, Leroy Merlin, El Corte Inglés, Carrefour and Sklum in Spain (see Sources). They are typical market ranges, not a standard.

## What the app has

From `src/model/templates.ts`. No template has styles yet: styles arrive with #119 (sofas), #120 (armchairs, chairs, dining and coffee tables) and #121 (beds, wardrobes, shelves, rugs, lamps), all after the drawing toolkit (#116).

| Template | Default size | Drawn today as |
|---|---|---|
| sofa (measured) | 210 × 95 × 83 | upholstered block: seat, back, arms; straight, chaise and corner layouts |
| armchair | 80 × 85 × 80 | same upholstered recipe as the sofa |
| table | 160 × 90 × 75 | top and four square legs; used for coffee tables by resizing |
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

## Sources

- IKEA coffee tables: [LACK](https://www.islas.ikea.es/mallorca/es/pd/lack-mesa-de-centro-blanco-art-80449901), [VITTSJÖ](https://www.islas.ikea.es/lagomera/es/pd/vittsjo-mesa-de-centro-beige-claro-art-30604348), [STOCKHOLM](https://www.islas.ikea.es/lagomera/es/pd/stockholm-mesa-de-centro-art-70239710)
- Leroy Merlin TV units: [160 × 55 × 40](https://www.leroymerlin.es/productos/mueble-de-tv-oslo-color-roble-gold-de-160x55x40-cm-85174089.html), [200 wide](https://www.leroymerlin.es/productos/mueble-de-salon-tv-belus-blanco-brillo-roble-46x200x41-cm-altox-anchoxfondo-83403731.html), [130 wide](https://www.leroymerlin.es/productos/mueble-de-television-con-2-puertas-madera-y-blanco-36x130x40-cm-83960363.html), [layout ideas](https://www.leroymerlin.es/ideas-y-consejos/estancias/inspiracion-para-salon/ordena-tu-salon-a-tu-gusto.html)
- Sideboards: [Carrefour 180 × 40 × 78](https://www.carrefour.es/aparador-nogal-angel-cerda-3293-180x40x78/8435631044895/p), [Sklum 160 × 45](https://www.sklum.com/es/comprar-aparadores/182805-aparador-160x45-cm-en-mdf-alazne.html), [El Corte Inglés 90](https://www.elcorteingles.es/hogar/A35164289-aparador-90-cm-home-el-corte-ingles)
- Poufs: [Leroy Merlin 38 cm cube](https://www.leroymerlin.es/productos/puff-decorativo-poliester-cuadrado-terciopelo-beige-38x38x38cm-83431164.html), [Sklum round storage Ø 70](https://www.sklum.com/es/comprar-puffs/195221-puff-redondo-con-almacenaje-tapizado-o70-cm-cleo.html), [Carrefour footstool](https://www.carrefour.es/producto-hogar-lsf14gyz/6955880324422/p)
- Side tables: [Carrefour 38 × 38 × 42](https://www.carrefour.es/mesa-auxiliar-beige-latte-38x38x42cm/3560231135355/p), [Sklum Ø 45](https://www.sklum.com/es/comprar-mesas-bajas-y-auxiliares/174282-mesa-auxiliar-redonda-en-hierro-y-mimbre-sintetico-o45-cm-acapulco.html)
- Sofas and sofa beds: [Sklum sofa size guide](https://www.sklum.com/blog/como-elegir-un-sofa/), [El Corte Inglés 2-seat](https://www.elcorteingles.es/hogar/A30353587-sofa-de-2-plazas-arlington-room-el-corte-ingles), [IKEA VRETSTORP](https://www.islas.ikea.es/ibiza/es/pd/vretstorp-sofa-cama-3-plazas-beige-claro-spr-79491236), [IKEA LYCKSELE](https://www.islas.ikea.es/elhierro/es/pd/lycksele-murbo-sofa-cama-de-2-plazas-natural-spr-49387019)
- Rugs: [Leroy Merlin 160 × 230](https://www.leroymerlin.es/productos/vounot-alfombra-moderna-para-salon-160x230-cm-crema-96512095.html), [Leroy Merlin 200 × 290](https://www.leroymerlin.es/productos/rugura-alfombra-salon-moderna-unicolor-lavable-antideslizante-pelo-corto-y-suave-200x290cm-beige-94310273.html)
