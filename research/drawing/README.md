# Drawing research

Techniques for the drawing toolkit (see "Furniture" in `docs/spec.md`). The drawing lane takes the topic researched longest ago, "never" first, then in list order.

| Topic | Notes | Last researched | Summary |
|---|---|---|---|
| Rounded and bevelled boxes | [rounded-and-bevelled-boxes.md](rounded-and-bevelled-boxes.md) | 2026-12-19 | Build each rounded box at its real size with a fixed radius; one smooth-normal rounded box covers cushions, arms and mattresses, a 1-segment chamfer covers cabinets; cache geometry by size and radius. |
| Soft cushions and upholstery | [soft-cushions-and-upholstery.md](soft-cushions-and-upholstery.md) | 2026-12-19 | Split seats into a base and separate cushions; a crowned rounded box (a fixed bulge in cm, capped at a quarter of the thickness) with optional merged piping; avoid superellipsoids, because they stretch. |
| Legs and frames | [legs-and-frames.md](legs-and-frames.md) | 2026-12-19 | Legs need inset, taper and splay as real sizes in cm (feet stay in the footprint); sofas on 4–15 cm legs; tube and edge frames for metal pieces; merge each item's parts by shade to cut draw calls. |
| Code-made textures (wood, fabric, tiles) | [code-made-textures.md](code-made-textures.md) | 2026-12-19 | Extend the floors' grey canvas textures (tinted by colour) to furniture with box-projected UVs in cm and a grain axis per part; fabric as a small bump map; roughness per finish; skip shader noise and triplanar for now. |
| Soft shadows and ambient occlusion on a budget | [soft-shadows-and-ambient-occlusion.md](soft-shadows-and-ambient-occlusion.md) | 2026-12-19 | Nothing casts shadows today; start with fixed-margin blob shadows under items and darker wall feet, then a soft sun shadow map redrawn only on change; skip SSAO (loses the transparent canvas and MSAA). |
| Warm interior lighting | [warm-interior-lighting.md](warm-interior-lighting.md) | 2026-12-19 | Lights are pure white with no tone mapping or environment; add Neutral tone mapping and warm lights set in kelvin, a code-made `RoomEnvironment` reflection, and glowing lamps with a fixed pool of 4 point lights. |
| Performance on tablets | [performance-on-tablets.md](performance-on-tablets.md) | 2026-12-20 | The view already draws on demand; cap the pixel ratio (uncapped today), stop rebuilding every item on each corner or door drag, merge each item's parts by shade (~500 → ~100 draw calls), count draw calls on the test hook, and give tablets a lighter tier for shadows and lights. |
| Drawing at any size without stretching | | never | |
