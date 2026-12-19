# Soft cushions and upholstery

Researched 2026-12-19. Builds on [rounded-and-bevelled-boxes.md](rounded-and-bevelled-boxes.md).

## How the app draws today

- `src/model/sofas.ts`: a sofa is a set of solid boxes. Each seat is one block from the floor to the seat height, the back is a block on top of it at the rear, and the arms are blocks. There are no separate cushions, no crown and no seams.
- Rounding is filed as #145 (rounded and chamfered edges) on top of the toolkit (#116). On their own, rounded edges make a cushion look like a soft brick, not a cushion.

## What makes upholstery read as soft

| Cue | What it is | Cheap way to draw it |
|---|---|---|
| Split cushions | the seat and back are separate cushions with small gaps between them, one per seat (about 55–75 cm wide) | more parts, and a 0.5–1 cm gap between them |
| Crown | the top and front of a cushion bulge out in the middle | move the vertices of a subdivided rounded box (see below) |
| Round edges | big radius on the edges | a rounded box, from #145 |
| Piping (welt) | a thin cord along the top and bottom seams | a tube along a rounded-rectangle path, merged into the cushion |
| Base vs cushion | a firm base (frame) with soft cushions on top | split the seat block: base up to about 25 cm below the seat height, then the cushion |
| Tufting | buttons pulling the surface into dimples | dents in the vertices plus a tiny sphere per button (only for classic and chesterfield styles) |

## Techniques

| Technique | What it does | Cost | Notes |
|---|---|---|---|
| Crowned rounded box (CPU) | a rounded box whose flat faces are subdivided into a grid, then pushed out by a bulge that is greatest at the face's centre and zero at its edges; normals recomputed | ≈ 2 000–3 000 triangles per cushion with a 12×12 grid per face; no extra draw calls | the recommended one. Built once per size and kept in the geometry cache |
| Superellipsoid | one parametric formula with "squareness" exponents, from sphere to box | ≈ 2 000 triangles for a 32×32 grid | easy, but the rounding is set by the shape's proportions: scaled to a long, thin cushion, the corners stretch. That breaks the no-stretching rule, so avoid it |
| Vertex-shader displacement | the bulge is done on the GPU in `onBeforeCompile` | same triangles; saves building geometry | normals must also be recomputed in the shader. Only worth it if building geometry becomes slow. Not needed now |
| Normal map only | a fake bulge through shading | 1 texture, no extra triangles | the outline stays a flat box, which gives it away at the silhouette. Use it later for fabric weave, not for shape |
| Piping tube | `TubeGeometry` along a rounded-rectangle `CurvePath`, 6–8 sides | ≈ 600–1 000 triangles per seam | merge it into the cushion with `mergeGeometries` (same material), so it adds no draw call |

### Crowned rounded box: sketch

In the model (pure, tested):

- A `cushion` toolkit part: size, edge radius, `crown` (cm), and `piping: boolean`.
- Rule: the crown is a real size in cm, capped at a quarter of the cushion's thickness. It does not grow with width, so a 3-seat cushion and a 1-seat cushion bulge by the same amount. The seat crown is on the top face. The back crown is on the front face.
- A pure `crownOffset(u, v, crown)` for a point on a face, where `u` and `v` run from −1 to 1. It gives `crown · (1 − u²)(1 − v²)`: zero on the edges and greatest at the centre. Unit test: zero at the edges, `crown` at the centre, symmetric.

In the scene:

- Build the rounded box with an interior grid (the three.js addon leaves each flat face as one big quad, so use our own generator or subdivide).
- Move each vertex on the crowned face along that face's normal by `crownOffset`, with `u` and `v` measured from the flat part of the face, not the whole box, so the rounded edges keep their radius.
- `computeVertexNormals()` after moving vertices. Work on an indexed geometry with shared vertices (`mergeVertices`), or the seams split into gaps.
- Optional piping: a tube following the rounded-rectangle outline at the top and bottom seams, merged in.

## Typical sizes

Estimates from how sofas and armchairs are built. All in cm, real sizes that don't change with the item's size.

| Part | Thickness | Edge radius | Crown | Width |
|---|---|---|---|---|
| Seat cushion | 10–18 (default 14) | 3–6 (default 4) | 1–3 (default 2) | one per seat, 55–75 (default about 65); a bench seat is one cushion for the whole width |
| Back cushion | 12–22 (default 16) | 4–8 (default 6) | 2–5 (default 3) | same split as the seat |
| Scatter cushion | 10–15 thick at the centre, 40–50 square | 5–8 | 3–5 | loose, tilted 10–20° |
| Seat base under the cushions | from the floor to the seat height minus the cushion | 1–2 | none | the full seat width |
| Gap between cushions | 0.5–1 | | | |
| Piping cord | 0.4–0.6 radius | | | top and bottom seams |

Seat height stays the sofa's `seatHeight`: the cushion's top is at the seat height, and the base fills the rest.

## Styles (what to vary per style)

| Style | Cushions |
|---|---|
| Modern | bench seat or few cushions, tight back, small radius (3), low crown (1), no piping |
| Scandi | separate seat cushions, loose back cushions, medium radius (4–5), crown 2, thin legs (see "Legs and frames") |
| Classic | piping, crown 3, rolled arms (rounded boxes with a big radius) |
| Chesterfield | tufted back and arms (dimples plus buttons), arms as high as the back |
| Chaise | the same cushions; the chaise seat is one long cushion |

## Sources

- [Superellipsoid, Wikipedia](https://en.wikipedia.org/wiki/Superellipsoid): shape exponents and why rounding depends on proportions
- [Displaced sphere with a custom material, Codrops](https://tympanus.net/codrops/2024/07/09/creating-an-animated-displaced-sphere-with-a-custom-three-js-material/): moving vertices along normals and recomputing normals
- [Modifying buffer geometry vertices, three.js forum](https://discourse.threejs.org/t/modifying-buffer-geometry-vertices-for-low-poly-randomness/73108): gaps from unshared vertices, and `mergeVertices`
- [Custom parametric geometry, Observable](https://observablehq.com/@jwolondon/three-js-adding-custom-geometry): building a grid and `computeVertexNormals`
- [RoundedBoxGeometry docs, threejs.org](https://threejs.org/docs/pages/RoundedBoxGeometry.html)
