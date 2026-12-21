# Dining

Researched 2026-12-19; second pass 2026-12-20 (folding and wall tables, high bar tables, bench sizes from Spain); third pass 2026-12-21 (pendants, rugs and carts around the table). Sizes are width × depth × height in cm, from product pages of IKEA, El Corte Inglés, Carrefour and Sklum (see Sources). Typical market ranges, not a standard.

## What the app has

From `src/model/templates.ts`: `table` (160 × 90 × 75, top and four square legs) and `chair` (45 × 50 × 85, seat, back, four round legs). Styles for chairs and dining tables come with #120; a sideboard is filed as #149 (living room round).

## Kinds, sizes and parts

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Dining table, rectangular | four legs at the corners (scandi: tapered, rounded edges), trestle or two side panels, central legs | 120–180 × 80–95 × 74–76 | 160 × 90 × 75 | top, legs or panels, apron |
| Extendable table | same shapes; closed length is what sits in the plan, an extra leaf adds 50–70 | closed 120–152 × 80–95 × 75; open 170–223 | 140 × 85 × 75 | as above, a leaf seam across the top |
| Round dining table | pedestal (one column, wide foot), four legs | Ø 90–120 × 75 | Ø 110 × 75 | round top, column and foot, or legs |
| Dining chair | wooden scandi (spindle or curved back), upholstered (padded seat and back), metal or moulded plastic shell on wooden legs | 42–54 × 42–59 × 78–95; seat 43–48 | 45 × 52 × 85 | seat, back, four legs, optional arms (+10 width) |
| Bar stool | backless round seat on four splayed legs with a footrest ring, with a low back, swivel on a single column and disc base | seat Ø 35–45; seat height 63–68 (kitchen counter 90) or 75–80 (bar 100–110) | 40 × 40 × 75 | seat, legs or column and base, footrest ring or bar, optional back |
| Dining bench | plain wooden board on legs, upholstered top, with a low back, with storage under the seat | 107–210 × 35–46 × 43–50 | 120 × 38 × 46 | seat board, legs or panels, optional back, optional box or shelf under the seat |
| Sideboard | see living room and #149 | 90–200 × 40–45 × 65–100 | 160 × 45 × 78 | carcass, doors, drawers, legs or plinth |
| Display cabinet | tall with glass doors, low with glass top section | tall 70–105 × 31–48 × 140–180; low 100–120 × 34–40 × 83–86 | 80 × 40 × 180 | carcass, glass doors, shelves, legs or plinth |

### Second pass: kinds the first pass skipped

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Wall-mounted folding table | a flap hinged to a wall rail that drops flat when closed; some have a shallow shelf box above | 64–90 wide; depth 10–15 closed, 60 open; top at 74 (table) or 95–106 (bar) | 80 × 60 × 75 (open) | top, hinge rail, fold-out bracket or leg; optional shelf box |
| Drop-leaf (gateleg) table | narrow centre with two leaves that hang down; gate legs swing out to hold a leaf | closed 26–40 deep, open up to 152 long, × 80 × 74 | 90 × 80 × 74 (one leaf up) | centre top, two leaves, gate legs; sits on the plan closed or open |
| Book table (mesa libro) | small kitchen table whose top folds out to double its depth | 80 × 40 → 80 × 80 × 75 | 80 × 40 × 75 (closed) | top in two halves, legs or a central base |
| High bar table | four legs, a central column on a disc or cross base, or a wall-backed bar shelf | 60–140 × 40–110 × 100–110 | 120 × 60 × 105 | top, legs or column and base, optional footrest bar |
| Kitchen corner bench (rinconera) | L-shaped bench with a back, often with storage under the seats | no clear market data found; build from two benches | — | two seat boards at a right angle, backs, legs or plinth |

### Third pass: what goes around the table (2026-12-21)

The app already has `lamp` (a ceiling mount hangs as a pendant) and `rug`. These are sizes and placement rules for using them in a dining area, plus one kind that is missing.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Pendant over the table | one dome or globe shade; for long tables two or three in a row, or a linear bar | shade Ø 1/3 to 1/2 of the table width, never over 2/3; bottom of the shade 55–80 above the tabletop | Ø 40, shade bottom 70 above the table (about 145 off the floor) | canopy, cord, shade (as the current ceiling lamp) |
| Dining rug | flat-weave or short pile, rectangle under a rectangular table, round under a round one | table + 60 per side at least (+100 keeps pulled-out chairs on it); 160 × 230 for 4 diners, 200 × 290 and up for 6–8 | 200 × 290 | rug (as the current template) |
| Serving cart (camarera) | metal trolley with 2–3 trays on castors; wooden cart with a top and a shelf | 28–35 × 38–45 × 61–78 | 35 × 45 × 77 | 2–3 trays or shelves, four posts, four castors |

Rules of thumb that matter for the plan:

- Long tables: several pendants about 80 apart rather than one big one.
- A rug under the table needs to reach past the chairs: check it against the table footprint + 60 per side.

Folding pieces have two footprints: the plan needs the open one for clashes and the closed one for clear floor. The sofa bed in [living-room.md](living-room.md) has the same problem.

Rules of thumb that matter for the plan:

- Allow 55–60 cm of table length per diner.
- Leg room above a seat is 25–30 cm: a table at 75 needs a 45–48 seat; a counter at 90 a 63–65 stool; a bar at 105 a 75–80 stool.

## Gaps and what was filed

| Gap | Why it matters | Filed |
|---|---|---|
| Bar stool | kitchen islands and breakfast bars are common; a chair resized to 75 high has its back at the wrong height | issue (the only free slot under the cap of 5) |
| Dining bench | simple, but a table resized low looks wrong | not filed: cap reached; next round |
| Display cabinet | a wardrobe style with glass doors would do; belongs with #121 | not filed |
| Round and extendable tables | styles of the table, in #120 | not filed |
| Wall-mounted folding table | very common in small Spanish and Portuguese kitchens; needs a wall mount and an open or closed state | not filed (cap reached, 5 open) |
| High bar table | pairs with the bar stool (#153); a table resized to 105 high has legs that are too thick and no footrest | not filed (cap reached); a table style could cover it |
| Drop-leaf and book tables | styles of the table with a folded state; wait for #120 | not filed |
| Serving cart | small and cheap, common in small kitchens and dining corners; a shelf resized to 35 wide has no castors or tray rims | not filed (cap reached, 5 open) |
| Pendant and rug placement | the existing lamp and rug cover them; a default "dining pendant" size and hang height would help | not filed; could be a lamp style in #121 |

## Sources

- IKEA extendable tables: [NÄSINGE](https://www.islas.ikea.es/ibiza/es/pd/nasinge-mesa-extensible-blanco-art-00587492), [TONSTAD](https://www.islas.ikea.es/lanzarote/es/pd/tonstad-mesa-extensible-hueso-art-40600731), [ÅLHULT](https://www.islas.ikea.es/mallorca/es/pd/alhult-mesa-extensible-negro-marron-art-20600789), [NORDVIKEN](https://www.islas.ikea.es/elhierro/es/pd/nordviken-nordviken-mesa-extensible-con-4-sillas-maxima-extension-223cm-blanco-blanco-spr-49305165)
- Chairs: [El Corte Inglés oak chair](https://www.elcorteingles.es/hogar/A20596629-silla-de-comedor-de-madera-de-roble-aspa-el-corte-ingles), [Carrefour nordic chair](https://www.carrefour.es/silla-de-comedor-nordica-negro/8472302793157/p), [hola.com guide](https://www.hola.com/decoracion/20190729750218/elegir-silla-de-comedor-ideal/)
- Stools: [Sklum Nordic](https://www.sklum.com/es/comprar-taburetes-altos/4431-taburete-nordic.html), [Sklum with back](https://www.sklum.com/es/comprar-taburetes-altos/211744-taburete-alto-con-respaldo-en-acero-renee.html), [Carrefour adjustable](https://www.carrefour.es/taburete-elevable-spazio-con-asiento-tapizado-comodo/8445113803612/p), [stool height guide](https://www.mercadolibre.cl/blog/encontrar-el-taburete-ideal-para-tu-cocina)
- Benches: [Liverpool Tremont](https://www.liverpool.com.mx/tienda/pdp/banca-tremont-diper/1173619711), [Liverpool Góndola](https://www.liverpool.com.mx/tienda/pdp/banca-gondola-de-madera/99963034896), [IKEA BERGSHYTTAN](https://www.islas.ikea.es/tenerife/es/pd/bergshyttan-banco-art-30601651), [IKEA STOCKHOLM 2025](https://www.ikea.com/es/gl/p/stockholm-2025-banco-pineiro-natural-20594769), [IKEA SKOGSTA with storage](https://www.ikea.com/es/gl/p/skogsta-banco-con-almacenaxe-acacia-negro-10593807), [Sklum Aderyn](https://www.sklum.com/es/comprar-bancos/153530-banco-en-madera-de-eucalipto-aderyn.html)
- Folding tables: [IKEA NORBERG](https://www.islas.ikea.es/tenerife/es/pd/norberg-mesa-plegable-de-pared-blanco-art-30180504), [IKEA NORBERG with storage](https://www.ikea.com/es/ca/p/norberg-taula-abatible-paret-amb-emmagat-blanc-20497928), [IKEA NORDEN drop-leaf](https://www.islas.ikea.es/lapalma/es/pd/norden-mesa-alas-abatibles-longitud-maxima-152cm-blanco-art-10423886), [Leroy Merlin NOLA wall table](https://www.leroymerlin.es/productos/mesa-de-cocina-pared-nola-90x60-cm-color-roble-88918470.html), [Leroy Merlin book table](https://www.leroymerlin.es/productos/mesa-de-cocina-libro-ara-80-80-x40-cm-color-blanco-gris-88918482.html)
- High bar tables: [Carrefour 110 × 110 × 105](https://www.carrefour.es/mesa-de-barra-de-pie-madera-de-ingenieria/6441381228586/p), [Sklum high tables](https://www.sklum.com/es/540-comprar-mesas-altas)
- Pendants: [Louis Poulsen, lighting above the dining table](https://www.louispoulsen.com/es-es/reflections/lighting-above-your-dining-table), [Idealista, lamp heights](https://www.idealista.com/news/node/883415), [BORA dining lighting](https://www.bora.com/es-es/guia/iluminacion-del-comedor-ideas-para-un-ambiente-agradable), [Indomio](https://www.indomio.es/news/?p=41377)
- Rugs: [IKEA rug guide (PDF, not downloaded)](https://www.ikea.com/cl/es/files/pdf/76/cc/76cc26b2/rugs_home_furnishing_guide_a4_spanish.pdf), [Falabella rug sizes](https://www.falabella.com/falabella-cl/page/blog/medidas-de-alfombras), [Sodimac choosing rugs](https://www.sodimac.cl/sodimac-cl/content/como-elegir-alfombras)
- Carts: [IKEA RÅSKOG](https://www.islas.ikea.es/menorca/es/pd/raskog-carrito-blanco-art-00586789), [IKEA RÅSKOG small](https://www.islas.ikea.es/lapalma/es/pd/raskog-carrito-blanco-art-30586783)
- Display cabinets: [IKEA HEMNES](https://www.ikea.com/cl/es/p/hemnes-vitrina-menta-grisaceo-cafe-s19602341), [IKEA MALSJÖ](https://www.ikea.com/mx/es/p/malsjoe-vitrina-tinte-negro-60303481)
