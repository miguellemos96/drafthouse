# Kitchen

Researched 2026-12-19; second pass 2026-12-20; third pass 2026-12-21 (under-counter fridges, wine coolers, chest freezers, pantry cabinets). Sizes are width × depth × height in cm, from product pages and spec sheets of IKEA, Leroy Merlin, Obramat, El Corte Inglés, MediaMarkt and appliance makers (see Sources). Typical market ranges, not a standard.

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
- The worktop overhangs base unit fronts by 2–4 and is one long slab across units: in the app it is easiest as its own item with a length, not part of each unit.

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

## Sources

- Third pass: [Bosch KUW21AHG0 wine cooler](https://www.lacasadelelectrodomestico.com/Articulo~x~Vinoteca-bosch-kuw21ahg0~IDArticulo~185164.html), [Avintage AVU50PANEL](https://qubbos.es/products/vinoteca-avintage-avu50panel), [Cata VI 5424 slim wine cooler](https://www.electronicavicente.com/vinotecas-integrables/vinoteca-integrable-cata-vi-5424-x-6-cm-28-botellas-12298.html), [Liebherr RDi 1620 under-counter fridge](https://www.lacasadelelectrodomestico.com/Articulo~x~Liebherr-rdi-1620-plus-frigorifico-bajo-encimera-85-x-60-x-607-easyfersh~IDArticulo~192626.html), [Balay 3KUB3253 spec](https://media3.bsh-group.com/Documents/specsheet/es-ES/3KUB3253.pdf), [Hisense FT200N1AWDL chest freezer](https://hisense.es/p/000000000020018118), [Candy CCHH 200E](https://www.lacasadelelectrodomestico.com/Articulo~x~Candy-cchh-200e-arcon-congelador-200-litros-945x89-cm-clase-e-blanco~IDArticulo~193215.html), [Leroy Merlin pantry 180 × 79 × 42](https://www.leroymerlin.es/productos/armario-alto-despensero-roble-180x79x42-cm-con-2-puertas-91290009.html), [Leroy Merlin 3-door pantry 180 × 109 × 37](https://www.leroymerlin.es/productos/armario-escobero-multiusos-180x109x37-cm-3-puertas-4-estantes-regulables-84656950.html), [Leroy Merlin 1-door pantry 180 × 40 × 42](https://www.leroymerlin.es/productos/armario-alto-despensero-roble-180x40x42-cm-con-1-puerta-91290007.html)

- Second pass: [IKEA METOD corner base unit 128 × 68](https://www.ikea.com/de/en/p/metod-corner-base-cabinet-with-shelf-black-sinarp-brown-s69454828), [IKEA METOD corner base with pull-out](https://www.islas.ikea.es/tenerife/es/pd/metod-armario-bajo-esquinero-ac-extraible-blanco-gris-claro-spr-49605871), [Leroy Merlin Delinia ID corner base 106](https://www.leroymerlin.es/productos/modulo-bajo-rincon-de-cocina-blanco-en-kit-delinia-id-106-x-76-8-x-58-cm-436295.html), [Leroy Merlin Delinia ID corner wall unit 67](https://www.leroymerlin.es/productos/modulo-alto-rincon-de-cocina-blanco-en-kit-delinia-id-67-x-102-4-x-35-cm-436309.html), [Leroy Merlin Delinia ID short wall unit](https://www.leroymerlin.es/productos/modulo-alto-de-cocina-blanco-en-kit-delinia-id-60-x-38-4-x-35-cm-436253.html), [IKEA ENHET kitchen (PT)](https://www.ikea.com/pt/en/p/enhet-kitchen-white-s49337171), [IKEA ENHET buying guide](https://www.ikea.com/cl/es/files/pdf/79/e1/79e11aaf/enhet_buying_guide_cl_final_final.pdf)
- Base and tall units: [IKEA kitchen planning guide](https://www.ikea.com/es/es/files/pdf/42/b7/42b76661/guia-de-planificacion-de-cocinas-ikea_esp.pdf), [IKEA METOD base unit](https://www.islas.ikea.es/lagomera/es/pd/metod-armario-bajo-con-baldas-spr-49491619), [IKEA METOD tall unit for oven and microwave](https://www.islas.ikea.es/elhierro/es/pd/metod-armario-alto-horno-micro-2p-bld-spr-19492187), [IKEA METOD/MAXIMERA tall microwave unit](https://www.islas.ikea.es/lagomera/es/pd/metod-maximera-armario-para-microondas-puerta-2caj-blanco-blanco-spr-59461160), [Leroy Merlin Delinia ID base unit](https://www.leroymerlin.es/productos/modulo-bajo-de-cocina-blanco-en-kit-delinia-id-60-x-76-8-x-58-cm-436245.html), [Leroy Merlin Delinia ID semi-tall unit](https://www.leroymerlin.es/productos/modulo-semi-columna-de-cocina-blanco-en-kit-delinia-id-60-x-137-6-x-58-cm-436289.html)
- Wall units: [Leroy Merlin wall units](https://www.leroymerlin.es/productos/cocinas/cocinas-modulares/modulos-de-cocina-completos/modulos-altos-de-cocina/), [Leroy Merlin Delinia ID 60 × 76.8 × 35](https://www.leroymerlin.es/productos/modulo-alto-de-cocina-blanco-en-kit-delinia-id-60-x-76-8-x-35-cm-436273.html), [Leroy Merlin hood unit](https://www.leroymerlin.es/productos/mueble-alto-campana-de-cocina-basic-blanco-1-puerta-60-cm-12196961.html), [Obramat wall unit](https://www.obramat.es/productos/modulo-cocina-blanco-alto-90x60x33cm-10017420.html)
- Sinks: [Leroy Merlin 1 bowl and drainer](https://www.leroymerlin.es/productos/fregadero-cocina-rodi-okio-line-sobre-encimera-1-seno-escurridor-65x50-cm-acero-inox-mueble-a-partir-de-45-cm-81932872.html), [Obramat 79 × 50](https://www.obramat.es/productos/fregadero-de-cocina-1seno-escurridor-teka-cuadrado-79x50x19-cm-25032865.html), [El Corte Inglés Teka Bahía](https://www.elcorteingles.es/hogar/A5655884-fregadero-teka-bahia-1c-plus/)
- Appliances: [Siemens dishwasher sizes](https://www.siemens-home.bsh-group.com/es/inspiracion/blog/medidas-lavavajillas), [Bosch integrated dishwasher spec](https://media3.bosch-home.com/Documents/specsheet/es-ES/SGI57M05EU.pdf), [BSH built-in microwave spec](https://media3.bsh-group.com/Documents/specsheet/es-ES/3WMB1958.pdf), [Smeg gas cooker](https://www.smeg.com/es/producto/C6GMX2), [Fagor cooker](https://qubbos.es/products/cocina-fagor-3clg610bx-60-cm), [LG fridge size guide](https://www.lg.com/es/lg-experience/consejos-utiles/guia-de-tamanos-de-frigor-ficos), [Qubbos American fridge sizes](https://qubbos.es/blogs/frigorificos/medidas-nevera-americana)
- Islands and stools: [IKEA VADHOLMA island](https://www.islas.ikea.es/mallorca/es/pd/vadholma-isla-126x90cm-negro-art-20359154), [IKEA TORNVIKEN island](https://www.islas.ikea.es/mallorca/es/pd/tornviken-isla-77x90cm-hueso-art-40391657)
