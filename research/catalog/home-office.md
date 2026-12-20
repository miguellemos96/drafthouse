# Home office

Researched 2026-12-19; second pass 2026-12-20 (wall-mounted folding desks, desks with a shelf unit). Sizes are width × depth × height in cm, from product pages of IKEA, Leroy Merlin, El Corte Inglés, Carrefour, MediaMarkt and PcComponentes (see Sources). Typical market ranges, not a standard.

## What the app has

From `src/model/templates.ts`:

- `desk` (120 × 60 × 75): top on two full-depth side panels.
- `chair` (45 × 50 × 85): a dining chair, four legs.
- `shelf` (80 × 30 × 140): open shelving.

Chair and table styles are in #120; shelf and storage styles in #121. Nothing yet for an office chair, a drawer unit, an L-shaped desk or a cube shelf.

## Kinds, sizes and parts

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Desk, straight | top on four legs or two A-frame trestles (scandi), on two side panels, top on a drawer unit and two legs, with a small shelf top | 100–160 × 50–80 × 72–76 | 120 × 60 × 75 | top, legs or panels, optional drawer or shelf |
| Sit-stand desk | top on two T-shaped columns with feet front to back; height changes, footprint doesn't | 120–180 × 60–80 × 62–126 | 140 × 70 × 75 | top, two columns, two feet, crossbar |
| L-shaped corner desk | two tops at right angles on panels or legs; sold to go left or right | 120–140 × 100–140 × 75; each wing 50–60 deep | 140 × 120 × 75 | two tops, legs or panels |
| Office chair | swivel seat on a gas column and five-star base with castors; mesh or padded back, armrests, optional headrest | 60–66 × 54–66 × 99–128; seat 46–55 high; base Ø 65–70 | 62 × 60 × 110 | five-star base, column, seat, back, two arms |
| Gaming chair | as the office chair with a tall racing-style back with side wings | 60–70 × 55–70 × 118–142 | 65 × 65 × 130 | as the office chair, taller back with wings |
| Drawer unit on castors | 3–5 drawers, slides under the desk | 36–42 × 48–58 × 58–76 | 40 × 50 × 60 | carcass, drawer fronts, four castors |
| Cube shelf | grid of open cubes (about 33 inside), 1×4, 2×2, 2×4, 4×4; also laid on its side | 42–147 × 39 × 42–147 | 77 × 39 × 147 | frame, grid of dividers |
| Bookcase | tall, narrow, adjustable shelves; optional doors on the lower half | 40–80 × 28–35 × 106–202 | 80 × 28 × 202 | sides, shelves, back, plinth |
| Filing cabinet | metal box with 2–4 drawers that hold hanging files | 40–50 × 45–62 × 67–136 | 46 × 60 × 70 | carcass, drawer fronts, handles |

Rules of thumb that matter for the plan:

- Leave 90–100 behind the desk for the chair to roll back.
- A drawer unit is 58–68 high so it fits under a 72–76 desk.
- A sit-stand desk at its lowest is about 62; the plan only needs its sitting height (72–76).

## Second pass (2026-12-20)

Templates are unchanged since the first pass; #120 and #121 are still open.

| Kind | Common styles and what sets them apart | Typical W × D × H | Default | Parts |
|---|---|---|---|---|
| Wall-mounted folding desk | a shallow wall cabinet whose front drops down into a worktop, or a bare top on folding brackets; often with small shelves inside | 60–115 × 15–25 closed, 40–60 open × 50–90 (cabinet height); worktop at about 75 | 80 × 20 × 60 (closed), worktop 80 × 50 | wall cabinet, drop-down front, brackets, inner shelves |
| Desk with a shelf unit (hutch) | straight desk with an open shelf tower at one end or a shelf row above the top; corner versions too | 100–120 × 50–60 × 135–145 | 110 × 52 × 140 | top, legs or panels, shelf tower or upper shelf |

Notes for the plan:

- A wall-mounted desk hangs on the wall: its height above the floor matters, like the wall-hung TV unit in #150. Closed it is a 20-deep cabinet; open it needs the desk's 90–100 behind it for the chair.
- The wall desk is the same open/closed problem as the folding dining table in [dining.md](dining.md) and the wall bed in [bedroom.md](bedroom.md): one rule for all three.
- A desk with a hutch is taller than a window sill (about 90–100), so it clashes with windows a plain desk fits under.

## Gaps and what was filed

Nothing filed this round: catalog issues are at the cap of 5 (#147, #148, #149, #150, #153).

| Gap | Why it matters | Next |
|---|---|---|
| Office chair | in every home office; a dining chair at a desk reads wrong, and the five-star base is a new shape | file first when a slot opens; may also fit #120 |
| Drawer unit on castors | small, common, often bought with the desk | file second |
| Cube shelf | one of the most sold storage pieces; a grid of dividers is different from shelves | a shelf style in #121 |
| L-shaped desk | a non-rectangular footprint: needs a decision on how the plan treats an L | later, after checking how items' footprints work in `docs/spec.md` |
| Sit-stand desk, bookcase, filing cabinet | styles of desk and shelf, or uncommon at home | desk styles in #120, bookcase in #121; filing cabinet later |
| Desk with a shelf unit | common in kids' and study rooms | a desk style in #120 |
| Wall-mounted folding desk | small flats; open and closed footprints, mounted on a wall | later, with the folding table and wall bed |

Second pass (2026-12-20): still at the cap of 5 (#147, #148, #149, #150, #153), nothing filed.

## Sources

- Desks: [IKEA MITTZON sit-stand](https://www.islas.ikea.es/mallorca/es/pd/mittzon-escritorio-elevable-blanco-spr-89528239), [IKEA UPPSPEL](https://www.ikea.com/co/es/p/uppspel-base-escritorio-ajustable-negro-70511352), [Leroy Merlin Rivoli](https://www.leroymerlin.es/productos/mesa-escritorio-rivoli-roble-155x68x76-cm-88264353.html), [Leroy Merlin Iain (straight or L)](https://www.leroymerlin.es/productos/mesa-de-escritorio-iain-blanco-139x92x75-cm-82711006.html), [Leroy Merlin Adapta](https://www.leroymerlin.es/productos/mesa-escritorio-adapta-plus-blanco-artik-y-cemento-136x66x74-cm-90128856.html), [PcComponentes L desk](https://www.pccomponentes.com/vidaxl-escritorio-forma-de-l-madera-contrachapada-blanco-120x140x75-cm)
- Chairs: [PcComponentes Euromof Sidney](https://www.pccomponentes.com/euromof-sidney-silla-de-oficina-blanca-negra), [PcComponentes Euromof Viena](https://www.pccomponentes.com/euromof-viena-silla-de-oficina-ergonomica-negra), [El Corte Inglés Sayl](https://www.elcorteingles.es/hogar/A40025733-silla-de-escritorio-ergonomica-sayl-herman-miller), [Carrefour Magno](https://www.carrefour.es/silla-de-escritorio-ergonomica-magno-negra/VC4A-34187912/p), [PcComponentes Vinsetto gaming](https://www.pccomponentes.com/vinsetto-silla-gaming-racing-giratoria-cuero-pu-con-altura-ajustable-blanca-negra), [PcComponentes ThunderX3 BC5](https://www.pccomponentes.com/thunderx3-bc5-silla-gaming-negra)
- Wall-mounted desks: [IKEA NORBERG](https://www.ikea.com/cl/es/p/norberg-mesa-mural-abatible-con-almacenaje-blanco-20497928), [ManoMano wall table 100 × 60](https://www.manomano.es/p/mesa-montada-en-la-pared-abatible-plegable-mesa-de-cocina-escritorio-100-x-60-x-58-cm-color-efecto-de-madera-de-haya-11608976), [Chollometro VCM Teala 115 × 20 × 60](https://www.chollometro.com/ofertas/escritorio-de-madera-escritorio-de-pared-teala-60x115x20-vcm-1997067)
- Desks with shelves: [Leroy Merlin Double 110 × 52 × 136](https://www.leroymerlin.es/productos/mesa-de-estudio-con-estanteria-double-color-blanco-y-roble-de-110x136x52cm-85238851.html), [Leroy Merlin Double 110 × 50 × 136](https://www.leroymerlin.es/productos/mesa-de-escritorio-con-estante-double-color-blanco-de-110x136x50cm-85201646.html), [IKEA MICKE with shelf](https://www.ikea.com/mx/es/p/micke-escritorio-negro-cafe-s49926749)
- Storage: [IKEA ALEX drawer unit](https://www.islas.ikea.es/menorca/es/pd/alex-cajonera-con-ruedas-blanco-art-80485423), [IKEA KALLAX](https://www.islas.ikea.es/elhierro/es/pd/kallax-estanteria-blanco-art-00275848), [IKEA BILLY](https://www.islas.ikea.es/elhierro/es/pd/billy-libreria-blanco-art-90522043), [Carrefour metal drawer unit](https://www.carrefour.es/cajonera-metalica/5020073708455/p), [ManoMano filing cabinet](https://www.manomano.es/p/nunca-usado-archivador-colgante-hhg-042-archivador-de-oficina-armario-de-acero-a4-con-cerradura-132x76x46cm-gris-gris-oscuro-76975285)
