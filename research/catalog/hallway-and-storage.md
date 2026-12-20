# Hallway and storage

Researched 2026-12-20 (two passes). Sizes are width × depth × height in cm, from product pages of IKEA, Leroy Merlin (Spain and Portugal), El Corte Inglés, Carrefour, MediaMarkt and Sklum (see Sources). Typical market ranges, not a standard.

## What the app has

From `src/model/templates.ts`:

- `shelf` (80 × 30 × 140): two side panels and evenly spaced boards. No back, no top/bottom plinth, no vertical dividers.
- `wardrobe` (100 × 60 × 200): carcass and two hinged doors.
- `wall-panel` (60 × 3 × 80, wall-mounted): a flat box, used for a mirror.

Nothing for shoe cabinets, hall consoles, coat racks, cube shelving or tall utility cabinets. No open or closed issues cover them.

## Kinds, sizes and parts

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Shoe cabinet, tilt-out (zapatero abatible) | very shallow box; 2–4 stacked flaps that tip forward; on a plinth or wall-fixed; plain modern or wood-look | 50–110 × 17–30 × 90–150 | 60 × 24 × 113 | carcass, 2–4 tilt flaps, top, plinth |
| Shoe cabinet, doors/shelves | deeper box with 2 hinged doors and shelves, or open stackable racks | 60–90 × 30–36 × 55–120 | 60 × 35 × 90 | carcass, doors or open shelves |
| Hall console (consola, recibidor) | narrow table: four thin legs and one or two drawers (scandi/rustic), or a floating wall-hung shelf with a drawer | 80–120 × 25–40 × 75–90 (wall-hung: 10–20 thick) | 90 × 30 × 80 | top, legs, optional drawer, optional lower shelf |
| Hall unit with drawer (mueble recibidor) | small cabinet, one drawer on top, doors or shelf below, on a plinth or legs | 60–90 × 29–35 × 80–120 | 80 × 30 × 100 | carcass, drawer, doors, plinth or legs |
| Coat rack with bench and shoe shelf (perchero zapatero) | tall open frame: bench at 45–50, a shoe shelf below, hooks rail and hat shelf on top; metal tube (industrial) or wood (scandi) | 46–90 × 30–35 × 170–200 | 80 × 32 × 185 | side frames, bench, shoe shelf, top shelf, hook rail |
| Standing coat stand (perchero de pie) | one pole on a round base or tripod legs, hooks at the top | Ø 35–50 × 170–185 | 45 × 45 × 175 | base or legs, pole, hooks |
| Hall bench | low bench with open shoe shelf below, or a padded storage box | 60–120 × 30–40 × 45–50 | 80 × 35 × 47 | seat, legs or box, optional shelf |
| Cube shelving (KALLAX-like) | grid of 33 cm square cells, thick 4 cm frame; 1×4, 2×2, 2×4, 4×4 cells; standing or lying | 42 / 77 / 147 × 39 × 42 / 77 / 147 | 77 × 39 × 147 | outer frame, vertical and horizontal dividers, optional insert boxes |
| Bookcase (BILLY-like) | tall narrow carcass with back, top and plinth, adjustable shelves | 40 / 80 × 28 × 106 / 202 | 80 × 28 × 202 | sides, top, plinth, back, shelves |
| Tall utility cabinet (armario escobero) | 2 or 3 doors, a broom column on one side, shelves on the other; melamine (shallow) or resin (deeper, also outdoors) | 60–110 × 35–55 × 180–206 | 73 × 37 × 180 | carcass, 2–3 doors, shelves, optional top cupboard |
| Hall mirror | full-length mirror leaning or wall-hung; round mirror above a console | full: 40–60 × 2–4 × 150–180; round: Ø 50–80 | 50 × 3 × 160 | frame, glass panel (the `wall-panel` covers a flat one) |

Rules of thumb that matter for the plan:

- Hallway pieces are shallow: shoe cabinets 17–35, consoles 25–40. A walkway needs about 90 clear in front.
- A tilt-out shoe cabinet needs only about 20 extra in front when a flap opens; a hinged-door one needs its door width.
- Cube shelving cells are fixed (about 33 inner, 39 deep): its sizes come in steps, not freely.
- Tall pieces in a hallway are usually fixed to the wall; the bookcase and utility cabinet stay under the usual 2 m ceiling margin.

## Second pass: storage room and small wall pieces

Checked 2026-12-20. `templates.ts` still has no hallway piece beyond `shelf`, `wardrobe` and `wall-panel` (a `tv-unit` exists now, a living-room piece).

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Metal storage shelving (estantería metálica, trastero/garaje) | bolt-free steel frame: four L-section corner posts, 4–5 flat boards (steel or MDF); grey, black, white, or galvanised | 80–150 × 40–60 × 180–200; standard 90 × 40 × 180 | 90 × 40 × 180 | 4 corner posts, 4–5 boards, no sides or back |
| Wall coat rack with shelf (perchero de pared) | a board or wire shelf on top, a rail or 3–5 hooks under it; wood, black metal | 45–80 × 23–32 × 24–25 | 80 × 32 × 25 | shelf, brackets, rail or hooks |
| Wall hook strip | a plain board with 4–5 hooks, no shelf | 50–70 × 5–10 × 10–15 | 60 × 8 × 12 | board, hooks |
| Wall shoe cabinet module (TRONES-like) | small shallow box with a tilt-down front, hung in rows or stacked | 52 × 18 × 39 per module | 52 × 18 × 39 | box, tilt front |
| Umbrella stand (paragüero) | a tube or open frame with a drip tray; round or square | Ø 20–30 × 45–76 high | 25 × 25 × 60 | tube or frame, base tray |

Rules of thumb:

- Metal shelving is the default storage-room piece: always open, no back, boards at equal steps. A heavy-duty style is deeper (45–60) and wider (120–180) with only 4 boards.
- The shallow wall pieces (coat rack 32, shoe module 18) are mounted, like `wall-panel`: they sit on a wall at a height, coat racks at about 170–180 to the top.
- The open shelving draws with the same post-and-board parts as the coat rack and cube shelving, so one "open frame" set of parts serves all three.

## Gaps and what was filed

Nothing filed this round: catalog issues are at the cap of 5 (#147, #148, #149, #150, #153).

| Gap | Why it matters | Next |
|---|---|---|
| Shoe cabinet (tilt-out and door styles) | in almost every Spanish and Portuguese hallway; the shallow depth is its defining trait | file first when a slot opens |
| Hall console (on legs and wall-hung) | the other standard entrance piece; shares legs and drawers with the side table and sideboard work | file second |
| Cube shelving | very common in hallways, living rooms and kids' rooms; today's `shelf` has no dividers or back | file third, or as a shelf style |
| Coat rack with bench | common in small flats; an open frame unlike any current template | after the above |
| Tall utility cabinet | where the broom and cleaning things go; close to a narrow wardrobe | as a wardrobe style, or its own issue |
| Bookcase with back and plinth | today's `shelf` is close; a back and plinth make it read right | as a shelf style |
| Metal storage shelving | the standard storage-room and garage piece; corner posts instead of side panels | as a shelf style, after cube shelving |
| Wall coat rack with shelf, wall shoe module | small mounted pieces, very common in narrow hallways | with the coat rack issue |
| Umbrella stand | small, a simple cylinder | low priority |

Second pass: nothing filed, still at the cap of 5 (#147, #148, #149, #150, #153). Order when slots open: shoe cabinet, hall console, cube shelving.

## Sources

- IKEA STÄLL, HEMNES shoe cabinets: [ikea.com/mx STÄLL 3](https://www.ikea.com/mx/es/p/staell-zapatero-con-3-compartimentos-blanco-50530262), [STÄLL 4](https://www.ikea.com/mx/es/p/staell-zapatero-con-4-compartimentos-blanco-60530266), [HEMNES 2](https://www.ikea.com/es/gl/p/hemnes-zapateiro-2-negro-marron-40216908), [HEMNES 4](https://www.ikea.com/es/gl/p/hemnes-zapateiro-con-4-compartimentos-negro-marron-80156120), [GULLABERG](https://www.ikea.com/mx/es/p/gullaberg-zapatero-con-2-compartimentos-blanco-50587692)
- Leroy Merlin Portugal shoe cabinets: [3 doors 60×24×113](https://www.leroymerlin.pt/produtos/sapateira-klaus-com-3-portas-castanho-60x24x113cm-90150608.html), [2 doors 60×36×90](https://www.leroymerlin.pt/produtos/sapateira-aglomerado-2-portas-carvalho-18-pares-60x36x90cm-meka-block-home-nimes-87094982.html), [Classic 60×35×112.6](https://www.leroymerlin.pt/produtos/sapateira-classic-60x35x112-6cm-branco-92041777.html), [cube 83×32×155](https://www.leroymerlin.pt/produtos/newlux-sapateira-cube-c10-branco-83x32x155-cm-10-compartimentos-40-pares-96237921.html)
- Consoles and hall units: [Leroy Merlin console 80×30](https://www.leroymerlin.es/productos/consola-acacia-de-madera-80x30-cm-93176723.html), [Leroy Merlin hall unit 81×29×116](https://www.leroymerlin.es/productos/mueble-recibidor-roble-y-blanco-con-1-cajon-81-x-116-x-29-cm-ancho-x-alto-x-fondo-84987044.html), [Leroy Merlin PT 120×29](https://www.leroymerlin.pt/produtos/movel-de-entrada-madeira-120x60x29-cm-83851392.html), [Sklum floating console](https://www.sklum.com/es/comprar-recibidores-y-consolas/223781-consola-recibidor-flotante-en-madera-carmen.html?id_c=662535), [Hola: console depths](https://www.hola.com/decoracion/20260601904670/consola-mueble-perfecto-recibidor-pequeno-lm/)
- Coat racks: [IKEA NIPÅSEN](https://www.islas.ikea.es/tenerife/es/pd/nipasen-perchero-y-banco-con-zapatero-negro-art-50586145), [IKEA MACKAPÄR](https://www.islas.ikea.es/lanzarote/es/pd/mackapar-perchero-zapatero-blanco-art-50530988), [IKEA ÄLGANÄS](https://www.ikea.com/mx/es/p/aelganaes-perchero-zapatero-negro-10585888), [ManoMano narrow 53 wide](https://www.manomano.es/p/perchero-zapatero-mod-derek-acabado-cremanegro-180cmalto-53cmancho-317cmlargo-87927376), [Sklum coat stand](https://www.sklum.com/es/comprar-percheros-y-zapateros/55371-perchero-russ.html)
- Shelving: [IKEA BILLY 80×28×202](https://www.islas.ikea.es/elhierro/es/pd/billy-libreria-blanco-art-90522043), [BILLY 80×28×106](https://www.ikea.com/cl/es/p/billy-estante-blanco-30263844), [KALLAX 77×77](https://www.islas.ikea.es/mallorca/es/pd/kallax-estanteria-blanco-spr-69552956), [KALLAX 147 wide](https://www.ikea.com/cl/es/p/kallax-rack-de-tv-negro-10562090)
- Metal shelving: [Leroy Merlin Spaceo 180×90×40](https://www.leroymerlin.es/productos/estanteria-metalica-en-kit-gris-spaceo-de-180x90x40cm-86375591.html), [Leroy Merlin 200×90×40](https://www.leroymerlin.es/productos/estanteria-metalica-en-kit-ar-shelving-200x90x40cm-82542870.html), [Leroy Merlin garage 180×150×45](https://www.leroymerlin.es/productos/estanteria-almacenaje-metalica-180x150x45-cm-garage-4-baldas-400-kg-balda-gris-antracita-acero-de-bajas-emisiones-by-ar-shelving-96245086.html), [Leroy Merlin 180×180×60](https://www.leroymerlin.es/productos/estanteria-metalica-en-kit-spaceo-4-baldas-400kg-por-balda-180x180x60cm-86375606.html), [Leroy Merlin PT 90×40×180](https://www.leroymerlin.pt/produtos/estante-metalica-cinza-5-prateleiras-90x40x180-cm-80-kg-ar-storage-solutions-15181754.html)
- Wall pieces: [IKEA KALLSÖ](https://www.islas.ikea.es/grancanaria/es/pd/kallso-perchero-estante-gris-art-60599326), [IKEA TJUSIG](https://www.ikea.com/mx/es/p/tjusig-perchero-con-estante-negro-20152634), [Sklum wall rack](https://www.sklum.com/es/comprar-percheros-y-zapateros/138031-perchero-de-pared-con-estante-en-madera-de-mango-y-acero-jensin.html), [IKEA TRONES](https://www.ikea.com/es/en/p/trones-shoe-cabinet-storage-white-00397307), [IKEA NIPÅSEN umbrella stand](https://www.ikea.com/mx/es/p/nipasen-paragueero-negro-90586148), [Sklum umbrella stand](https://www.sklum.com/es/comprar-paragueros/213587-paraguero-en-acero-inoxidable-hayden.html)
- Utility cabinets: [Leroy Merlin 73×37×180](https://www.leroymerlin.es/productos/armario-escobero-multiusos-180x73x37-cm-con-2-puertas-84174207.html), [Leroy Merlin 79×42×180](https://www.leroymerlin.es/productos/armario-alto-despensero-verde-180x79x42-cm-con-2-puertas-91290013.html), [Leroy Merlin 3 doors 109×37×180](https://www.leroymerlin.es/productos/armario-escobero-multiusos-180x109x37-cm-3-puertas-4-estantes-regulables-84656950.html), [El Corte Inglés 75×35.6×180](https://www.elcorteingles.es/bricor/A29452081-armario-multiusos-melamina-2p-con-escobero/), [El Corte Inglés resin](https://www.elcorteingles.es/bricor/A22413965-armario-resina-escobero-wave/)
