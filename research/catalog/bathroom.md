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

## Sources

- Vanity units: [Leroy Merlin Alpine 80 × 46](https://www.leroymerlin.es/productos/mueble-de-bano-con-lavabo-alpine-blanco-80x46-cm-con-3-cajones-83582511.html), [Leroy Merlin Alpine 100 × 46](https://www.leroymerlin.es/productos/mueble-de-bano-alpine-blanco-100x46-cm-lavabo-no-incluido-83582522.html), [Leroy Merlin Espacio 80 × 46](https://www.leroymerlin.es/productos/mueble-de-bano-con-lavabo-espacio-blanco-80x46-cm-95004274.html), [Leroy Merlin Remix2 60 × 40](https://www.leroymerlin.es/productos/mueble-de-bano-remix2-roble-claro-60x40-cm-lavabo-no-incluido-96500242.html), [Leroy Merlin Monaco 60, wall-hung](https://www.leroymerlin.es/productos/mueble-de-bano-suspendido-con-lavabo-60-cm-roble-dorado-con-2-cajones-lomazoo-monaco-91640605.html)
- Shower screens: [Leroy Merlin Easy 120 × 195](https://www.leroymerlin.es/productos/mampara-de-ducha-fija-easy-perfil-aluminio-cromo-117-118-5-x195-cm-cristal-templado-6mm-transparente-antical-reversible-barra-fijacion-muro-techo-recortable-incluida-sensea-88796217.html), [Leroy Merlin Remix2 front](https://www.leroymerlin.es/productos/mampara-de-ducha-frontal-remix2-perfil-cromo-76-5-80-5-x195-cm-92359542.html), [Obramat sliding 120](https://www.obramat.es/productos/mampara-de-ducha-frontal-corredera-lexie-120cm-25043215.html), [Obramat side panel 80](https://www.obramat.es/productos/mampara-de-ducha-lateral-fijo-gala-klevan-80cm-cromo-10899665.html), [El Corte Inglés front and side](https://www.elcorteingles.es/hogar/A18993693-mampara-de-ducha-2pl-estambul-8-ibermampara/)
- Wall-hung toilets: [Leroy Merlin choosing a wall-hung toilet](https://www.leroymerlin.es/ideas-y-consejos/como-elegir/como-elegir-los-componentes-de-un-inodoro-suspendido.html), [Obramat Roca Gap](https://www.obramat.es/productos/inodoro-suspendido-roca-gap-salida-horizontal-25023826.html), [Obramat Roca Meridian](https://www.obramat.es/productos/inodoro-suspendido-roca-meridian-salida-horizontal-25023758.html), [Obramat Teka Manacor](https://www.obramat.es/inodoro-suspendido-rimless-manacor-pro-10927714.html)
