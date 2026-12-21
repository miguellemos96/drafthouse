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

## Sources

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
