# Living room

Researched 2026-12-19; second pass 2026-12-20 (TVs, recliners, display cabinets, wall shelves). Sizes are width × depth × height in cm, from product pages of IKEA, Leroy Merlin, El Corte Inglés, Carrefour and Sklum in Spain (see Sources). They are typical market ranges, not a standard.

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
| Curtains | on almost every living-room window; attach to a window opening | not filed (cap reached, 2026-12-21); file after the TV |
| Large potted plant | very common; cheap to draw as a pot and a rough crown | not filed (cap reached) |
| Console table | behind sofas and in halls; also fits hallway-and-storage.md | not filed (cap reached) |
| Cube shelving | very common open storage; a grid style of `shelf` | not filed (cap reached); best as a style once #121 lands |
| Wood stove | common in Spanish and Portuguese houses outside cities; flue and clearance matter for planning | not filed (cap reached) |
| Wall mirror | common decor; same wall mount as the wall shelf | not filed (cap reached) |

## Sources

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
