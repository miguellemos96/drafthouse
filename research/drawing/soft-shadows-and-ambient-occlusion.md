# Soft shadows and ambient occlusion on a budget

Researched 2026-12-19. Builds on [rounded-and-bevelled-boxes.md](rounded-and-bevelled-boxes.md), [legs-and-frames.md](legs-and-frames.md) and [code-made-textures.md](code-made-textures.md).

## Revisit 2027-01-02: everything together, on the new cushions

The shadow code still hasn't changed. This round tried the whole plan at once, which earlier rounds had only tried in pieces: patches shaped like the outline, the two patch heights, the 2 cm rug margin and the 4 cm sun blur. It ran on the branch of #155 (PR #384, crowned cushions, still open), headless with software WebGL. The prototype isn't in the repo.

### Result: the pieces work together

| Scene | Today | All together |
|---|---|---|
| Scandi chaise sofa half on a rug, coffee table on the rug | rug looks like a raised slab; no patch under the table | rug lies flat; a small spot at every foot, a soft shade under both |
| Modern chaise sofa, oval rug, round coffee table | a dark rectangle behind the oval rug | rug and shades follow their outlines |
| Dining table on a rug, two chairs half on it, one off it | dark mats under the chairs, nothing under the table | the same look for all four, on the rug and off it |

- Checked by eye, all three scenes: at high quality in a 7 × 4.5 m room, and at low quality in a 15 × 10 m room.
- No speckles seen on the crowned cushions with the 4 cm blur, at that distance.
- The lighting, sofa, style and scene tests (229, on that branch) pass unchanged.
- Working out the patches for 40 items takes 0.7 ms, against 0.07 ms today (desktop, Node). The new number includes the rug check, but that set has only oval rugs and no item standing on one. It runs on each move of a drag.

### New: today's blur greys rugs in big homes

A rug is drawn 1 cm thick, the thinnest thing that lies flat in the app, so a wide blur makes it shade itself. Brightness of the middle of a bare pale rug, against the same rug with no sun shadow:

| Home | Today, high | Today, low | 3 cm, both | 4 cm, both | 5 cm, both |
|---|---|---|---|---|---|
| 3 × 3 m | 100 % | 100 % | 100 % | 100 % | 99.6 % |
| 5 × 4 m | 100 % | 99.9 % | 100 % | 100 % | 99.6 % |
| 10 × 8 m | 100 % | 98.7 % | 100 % | 99.9–100 % | 99.6 % |
| 15 × 10 m | 99.7 % | 98.1 % | 100 % | 99.9–100 % | 99.6 % |

- Small, but side by side the rug in the big home on low looks greyer than it should.
- **Keep 4 cm.** It is the widest blur tried that leaves rugs clean. This is a second reason not to go wider.

### For whoever builds it

- A plain item must take its corners from `rectCorners`. Joining the edges of `footprintOutline` gives the same shape in another order, and the existing test "`contactShadows`" then fails (seen this round).
- "On or near a rug" needs the whole item list, so work out the rugs' boxes once per call, not once per item.
- `baseOf` finds the rug an item stands on. Any other base (a lamp on a table) still gets no patch.
- `previewShadows` in `src/scene/home.ts` passes every shown item on each move, so a dragged rug also updates the patches of its neighbours. Read from the code, not tried.

### Issue text

The text in the 2027-01-01 section below stands, and nothing in it is untried any more except a real tablet. Not filed: the cap of 3 is full (#155, #295, #311). #155 has an open PR with green CI, so its slot may free up next. Then file, in this order:

1. Contact shadows that follow the outline (text below).
2. Sun shadow blur in cm: 4 cm radius, 0.4 cm bias, `normalBias` kept at 1 cm. Add to its "done when": a bare rug in a 15 × 10 m home on low is as bright as with no sun shadow, within 0.5 %.

### Sources (this round)

- Our own renders and measurements
- [Shadow acne and banding, three.js forum](https://discourse.threejs.org/t/shadow-acne-banding-what-i-learned/43666) (seen in search results only)

## Revisit 2027-01-01: patches that follow the outline, after the sofa styles

The shadow code still hasn't changed, but #119 added sofas on legs, bun feet and plinths, in straight and L-shaped layouts. This round ran today's patches, the rule noted so far and a new version side by side in the app (headless, software WebGL, high quality), on sofas, oval tables and an oval rug. The prototype isn't in the repo.

### Found in the app today

| Item | What shows | Why |
|---|---|---|
| L-shaped sofa, any style, seen from behind | a darker block with a hard start under the chaise's end of the back | the footprint's two rectangles overlap at the back, so the patch is drawn twice there |
| Oval rug | dark triangles outside all four corners | the patch is the rectangle around the rug |
| Oval table | a dark rectangle that sticks out past the top | same |
| Scandi sofa (16 cm legs) | a dark mat with a clear edge in front of the legs | the full patch ignores the gap under the sofa |

### Corrects our advice: the rule fails on L-shaped sofas

The rule keeps the full patch when the feet cover 80 % of the footprint. It added the rectangles' areas up, so the overlap counted twice. Default measurements, 250 cm wide for the L shapes:

| Sofa | Floor cover, areas added up | Floor cover, real | What the old rule did |
|---|---|---|---|
| Modern, chaise or corner | 78–79 % | 100 % | took a solid sofa for one on legs: lost its shade, dark specks at the joins |
| Chaise style (plinth), chaise or corner | 69–71 % | 89–90 % | same: almost no shade in front |
| Chaise style, straight | 88 % | 88 % | right |
| Scandi and classic, all layouts | about 1 % | about 1 % | right branch, but the shade sat only under the largest block, so none under the chaise or the arms |

### New: one patch per item, shaped like its outline

1. **Cover:** the united area of the parts on the floor ÷ the united area of the footprint. 80 % or more: one full patch.
2. **Shape of the full patch and of the faint shade:** the item's outline, not a rectangle per part:
   - a plain item: `rectCorners`, in today's order (an existing test checks it);
   - an L: the edges from `footprintOutline`, joined into one ring of 6 points;
   - a `roundedRect` top or rug: its rounded corners, 6 steps each.
3. **Height of the shade:** still the underside of the largest raised part, for `hiddenSky`, the inset and the outset (at most 15 cm).
4. **Feet:** unchanged, a 4 cm spot at each real foot.

`ContactShadow` keeps its fields: `inner` and `outer` may have any number of points, as long as both have the same number. Growing a ring by `by` cm (negative to shrink), with `m` and `n` the outward unit normals of the two edges at a corner:

```ts
// the corner moves so that both edges move by exactly `by`
const k = by / (1 + m.x * n.x + m.z * n.z)
const moved = { x: p.x + (m.x + n.x) * k, z: p.z + (m.z + n.z) * k }
```

- Shrink by at most 0.98 × half the shortest side of the footprint's rectangles, or the ring turns inside out.
- In `soft-light.ts`, fill `inner` with `THREE.ShapeUtils.triangulateShape` (an L isn't convex, so a fan won't do) and join the two rings with a strip.

Seen in the render: the double-dark block, the rug's corners and the mats are gone; scandi and classic sofas get an even shade that fades out along the whole L, with a small spot at each foot; solid L sofas look as they do today from the front.

### Cost

| | Today | New |
|---|---|---|
| L sofa on the floor or a plinth | 2 patches, 20 triangles | 1 patch, 16 |
| L sofa on legs | 2, 20 | 7, 76 |
| Table | 1, 10 | 5, 50 |
| Oval table | 1, 10 | 5, 116 |
| Oval rug | 1, 10 | 1, 76 |
| 40 such items: triangles | 610 | 2 258 |
| 40 such items: working them out (desktop, Node) | 0.08 ms | 0.8 ms |

Still one mesh and one draw call. The lighting, sofa, style and scene tests (142) pass unchanged with it.

### Issue text, ready to file first when a slot frees up

Not filed: the cap of 3 is full (#155, #295, #311). This replaces item 1 of the list in the next section; the sun shadow's blur in cm stays second.

```markdown
**Research:** research/drawing/soft-shadows-and-ambient-occlusion.md
**What:** Contact shadows follow an item's outline and what touches the floor, on rugs too.

## Done when
- an item whose floor parts cover at least 80 % of its footprint (united areas, so an L's overlap counts once) gets one full patch in the shape of its outline; an L-shaped sofa gets one patch, not two
- any other item gets a spot with a 4 cm margin at each foot, placed by the leg's taper and splay, plus one faint patch in the shape of its outline, whose darkness follows the height of its underside (`hiddenSky` in the notes)
- rounded and oval tabletops and rugs get rounded and oval patches; a rug's margin is 2 cm
- items standing on a rug get their patches too; patches are at 0.3 cm, or 1.3 cm for an item on or near a rug
- the rule is in `src/model/lighting.ts` with unit tests: modern corner sofa (1 patch), scandi chaise sofa (6 feet and 1 shade), table (4 and 1), oval rug (no point outside its margin), table on a rug
- screenshots show a scandi L-shaped sofa from the front and from behind, an oval table, an oval rug, and a table on a rug
```

Not tried: a real tablet, and this version together with the two patch heights (tried apart, on 2026-12-26).

### Sources (this round)

- [ShapeUtils, three.js docs](https://threejs.org/docs/pages/ShapeUtils.html.md): what `triangulateShape` is for
- [Polygon offset in u-geometry](https://docs.rs/u-geometry/0.1.1/src/u_geometry/offset.rs.html) (seen in search results only): moves each edge along its normal and joins them at the corners. The formula above is our own working, checked by the existing margin test on rectangles and by eye on L shapes and ovals

## Revisit 2026-12-26: patches under the new light, rug halos, thin boards

The shadow code still hasn't changed, but #302 changed the light around it. This round rendered what earlier rounds left as reasoning (mixed patch heights, dark floors, thin boards), in the app (headless, software WebGL, high quality). The prototypes aren't in the repo.

### New: a rug's patch makes it look like a floating slab

A rug is 1 cm thick, but `contactMargin` goes by its width and depth, so a 200 × 140 cm rug gets an 11 cm dark ring.

| Rug margin | Look |
|---|---|
| 11 cm (today) | a thick board hovering over the floor |
| **2 cm** | lies flat, with a thin line at its edge |
| 4 cm | flat, edge a little heavier |

**Use 2 cm for rugs** (about twice the thickness). The rule for every other item stays.

### Opacity isn't the share of light removed

The patches are blended after the colours are converted for the screen (three.js blends in sRGB when it draws straight to the canvas), so the light removed is more than the opacity says. Light left, measured on the floor under a table:

| Floor | Opacity 0.12 | 0.18 | 0.4 |
|---|---|---|---|
| Off-white `#f2efe9` | 76 % | 66 % | 35 % |
| Light oak `#d9c6a5` | 77 % | 66 % | 35 % |
| Grey `#808080` | 77 % | 67 % | 37 % |
| Dark wood `#5a3d2b` | 79 % | 69 % | 40 % |
| Near black `#222222` | 81 % | 73 % | 46 % |

- As a rule of thumb, light left ≈ `(1 - opacity) ^ 2.2`. The floor bands (0.22) leave 81 % measured 10 cm from the wall's centre line, and 64 % in a corner.
- `0.4 × hiddenSky` is therefore a look, not physics. A version worked out from real light (the sky gives about 59 % of a flat floor's light) puts 0.13 under a 160 × 90 table instead of 0.18. Rendered, the shade under the table almost disappears. **Keep `0.4 × hiddenSky`.**
- Dark floors need no setting of their own: about the same share of light goes, and the feet still read as grounded.
- If the view ever moves to a post-processing chain, blending becomes linear and every patch turns lighter. Re-tune the opacities then.

### Mixed patch heights: confirmed

| Patch height | Bare floor | On a rug |
|---|---|---|
| 0.3 cm everywhere | clean | spots hidden inside the rug |
| 1.3 cm everywhere | dark ring around each foot | clean |
| **0.3 cm, and 1.3 cm for items on or near a rug** | clean | clean |

A chair with two legs on a rug and two off it uses 1.3 cm for all four; the ring on the two bare-floor feet is small. "Near" is the item's footprint grown by 15 cm touching a rug's.

### Thin boards: 4 cm of blur is safe down to 1.5 cm

Corrects "safe on boards down to about 3 cm". Share of the board's top wrongly shaded, with 0.4 cm bias and 1 cm `normalBias`, on an 80 × 30 cm board 60 cm up:

| Board | 2 cm | 3 cm | **4 cm** | 6 cm | 10 cm |
|---|---|---|---|---|---|
| 1 cm | 0 % | 0 % | 0.3 % | 52 % | 87 % |
| 1.5, 2 and 3 cm | 0 % | 0 % | 0 % | – | – |
| 4 cm | 0 % | 0 % | 0 % | 0 % | 7 % |

In a 10 × 8 m home; the 5 × 4 m home, tried up to 4 cm, had none. The estimate left out `normalBias`, which adds about 1 cm of safety. 4 cm is also close to the limit: **don't go to 6 cm**.

### Issues to file when slots free up, in this order

Not filed: the cap of 3 is full (#155, #295, #311).

1. **Contact shadows follow what touches the floor, on rugs too.** As in the evening round of 2026-12-25, plus: a rug's margin is 2 cm; patches are at 0.3 cm, or 1.3 cm for an item on or near a rug, with a unit test for each case.
2. **Sun shadow blur in cm.** 4 cm radius, 0.4 cm bias, `normalBias` kept at 1 cm.

Still not tried: a real tablet.

### Sources (this round)

- [Transparency blending with and without EffectComposer, three.js forum](https://discourse.threejs.org/t/transparency-blending-difference-with-without-effectcomposer/84823): blending is in sRGB when drawing to the canvas, linear with post-processing
- [Practical Realtime Strategies for Accurate Indirect Occlusion](https://www.iryoku.com/downloads/Practical-Realtime-Strategies-for-Accurate-Indirect-Occlusion.pdf) (seen in search results only): bounced light makes occlusion weaker on pale surfaces, another reason not to go darker on pale floors

## Revisit 2026-12-25, evening: blur in cm, and spots under the new legs

The shadow code still hasn't changed, but #273 landed inset, tapered and splayed legs. This round tried section 3 of the first 2026-12-23 revisit (blur in cm) and re-ran the contact rule on the new legs, both in the app (headless, software WebGL). The prototypes aren't in the repo.

### The sun shadow's edge, measured

Width of the soft edge (10 % to 90 % of the way from dark to lit), in cm, for a 60 × 60 × 120 cm box:

| Home | Today, high | Today, low | 4 cm radius, high / low | 6 cm radius, high / low |
|---|---|---|---|---|
| 3 × 3 m | 2.75 | 5.5 | 6 / 6 | 9 / 9 |
| 5 × 4 m | 3.5 | 6.5 | 6 / 6 | 9 / 9 |
| 10 × 8 m | 6 | 12.5 | 6 / 6.25 | 9 / 9.5 |
| 15 × 10 m | 8.5 | 17 | 6 / 6.25 | 9 / 9.5 |

- Today the same box gets an edge from 2.75 to 17 cm wide. With a 4 cm radius it is 6 cm in every home, at both qualities.
- **Use 4 cm.** The shadow stays soft but keeps its shape; in the big home on low, today's is a smudge.
- **Drop the 10-texel ceiling** suggested earlier. 4 cm in the 3 × 3 m home on high is about 14 texels, and it was fine: the grain at the edge rose from 0.11 to 0.15 of the shadow's depth (spread between pixels), and was no higher than today in the 10 and 15 m homes.

### New: a wide blur speckles tabletops

Correction to "Acne: safe today". A part is safe only while it is thicker than the blur can reach past. The map holds each part's underside, and the sun is about 36° off vertical, so a sample `r` cm away sees the underside up to `0.73 × r` cm nearer. Once that passes the part's thickness along the sun's ray (about 0.8 × thickness), the top shades itself.

| Shadow radius on a 4 cm tabletop | Tabletop pixels wrongly shaded |
|---|---|
| Today, homes of 5 × 4 and 10 × 8 m, and 15 × 10 m on high | 0 % |
| **Today, 15 × 10 m on low (about 11 cm)** | **8 %**, faint |
| 4 cm or 6 cm, every home from 5 × 4 m, both qualities | 0 % |
| 10 cm, same homes | 5–9 % |

(The 3 × 3 m home isn't counted: a wall's shadow falls on its table.) By the same sum, a 4 cm radius should be safe on boards down to about 3 cm. Thinner shelves weren't tried.

```ts
// model/lighting.ts, given the frame radius and the map size; bias is negative in three.js
const shadowBlur = (cm: number, frameRadius: number, mapSize: number) => (cm * mapSize) / (2 * frameRadius) // texels
const shadowBias = (cm: number, frameRadius: number) => -cm / (2 * frameRadius) // share of the light camera's depth
```

Set both in `place`, which already runs on each plan change and in `setQuality`. Tried with 0.4 cm of bias; `normalBias` stays at 1 cm.

### Contact spots under tapered and splayed legs

The rule from 2026-12-23 still works with the feet taken from the part. For a part standing on the floor:

- centre: `center + splay / 2`; size: `size × taper`.

| Default item | Foot from the plain box | Real foot |
|---|---|---|
| Chair, back left | at (−19.5, −22), 4 cm across | at (−20.5, −23), 2.8 cm across |
| Table, back left | at (−71.45, −36.45), 6 cm across | at (−71.9, −36.9), 4.2 cm across |

Rendered, the dark mats under tables and chairs are gone, every foot has its spot, and a table on a rug looks like one on bare floor.

**Correction: don't lift every patch to 1.3 cm.** Close up, a patch at 1.3 cm covers the bottom of the foot and draws a dark ring around it. Instead:

- on bare floor: 0.3 cm, as today;
- for an item on a rug, or one whose patch overlaps a rug: 1.3 cm, which is 0.3 cm above the rug.

The mixed heights are reasoned, not rendered.

### Issues to file when slots free up, in this order

1. **Contact shadows follow what touches the floor, on rugs too.** Every table and chair. Done when: the rule is in `src/model/lighting.ts` with unit tests (table and chair: 5 patches, with spots centred on the tapered and splayed feet; sofa: unchanged; table on a rug: the same patches, 1 cm higher; wall items: none), and a screenshot shows a table on the floor and one on a rug.
2. **Sun shadow blur in cm.** Small. Done when: a 4 cm radius and 0.4 cm bias are turned into texels and depth by pure functions, with unit tests that two homes and both qualities give the same cm, and `place` sets them.

Not filed: the cap of 3 is full (#155, #247, #295). #155 carries `needs-info`, so its slot won't free up until that's answered.

### Sources (this round)

- three.js 0.187 source, as installed: `shadowmap_pars_fragment.glsl.js` (5 samples on a disc of `shadow.radius` texels, turned per pixel by a noise pattern)
- [Shadows, three.js manual](https://threejs.org/manual/en/shadows.html)

## Revisit 2026-12-23, evening: the contact patch rule, prototyped

The shadow code hasn't changed since the last round, and no issue covers its gaps yet. This round built sections 1 and 2 below as a throwaway prototype and rendered it before and after (headless, one 700 × 500 cm room, high quality). The prototype isn't in the repo.

| Seen in the render | Before | With the rule below |
|---|---|---|
| Table on bare floor | dark mat with a hard outline | faint shade that fades out, and a small dark spot at each foot |
| Same table on a rug | no patch | same look as on bare floor |
| Chair | dark mat | spots at the feet, very faint shade |
| Sofa overlapping a rug | patch hidden where the rug is | patch drawn on the rug too |
| Patches at 1.3 cm, camera 25 cm above the floor | not tried | no visible gap |

### New: shade depends on how high the underside is

The 0.12 suggested below for the faint patch was a guess. The share of the sky that a flat `w × d` board at height `h` hides from the floor under its centre has an exact formula, so one rule covers a low sofa and a high table:

```ts
// model/lighting.ts: 1 when it lies on the floor, falling to 0 as it rises
const hiddenSky = (w: number, d: number, h: number) => {
  if (h <= 0) return 1
  const x = w / 2 / h, y = d / 2 / h
  const a = Math.hypot(1, x), b = Math.hypot(1, y)
  return (2 / Math.PI) * ((x / a) * Math.atan(y / a) + (y / b) * Math.atan(x / b))
}
```

| Board | w × d, underside at (cm) | Hidden | Patch opacity (× 0.4) |
|---|---|---|---|
| Sofa on low legs | 210 × 95, 5 | 0.99 | 0.40 |
| Sofa on high legs | 210 × 95, 15 | 0.95 | 0.38 |
| Bed on legs | 160 × 210, 30 | 0.92 | 0.37 |
| TV unit on legs | 160 × 40, 20 | 0.70 | 0.28 |
| Coffee table | 110 × 60, 40 | 0.53 | 0.21 |
| Table | 160 × 90, 71 | 0.45 | 0.18 |
| Chair seat | 45 × 50, 41 | 0.30 | 0.12 |
| Desk | 120 × 60, 72 | 0.29 | 0.11 |

A sampled check of the 160 × 90 table gave the same 0.45. Sampling along the front edge also shows how the shade fades: a low board (up to 15 cm) hides about half as much at its edge as at its centre, so the fade should be centred on the edge and about as wide as the board is high.

### The rule, as prototyped

1. **Which items:** on a room's floor, or standing on a rug (`baseOf(items, item)?.templateId === 'rug'`).
2. **Feet:** the parts whose bottom is below 0.5 cm.
3. **Feet cover 80 % or more of the footprint:** today's patch, unchanged (sofa, armchair, bed, wardrobe, shelf, TV unit, bathtub, fridge, oven, washer).
4. **Otherwise** (chair, table, desk, lamp, toilet, bidet, sink), patches are:
   - one per foot: its rectangle, 4 cm margin, opacity 0.4;
   - one for the largest part above the floor: opacity 0.4 × `hiddenSky`, `inner` pulled in by its height (at most half its shorter side), `outer` pushed out by its height, at most 15 cm.
5. **Height:** rugs' own patches at 0.3 cm, all others at 1.3 cm.

It fits the existing `ContactShadow` shape (`inner`, `outer`, `opacity`) plus a `lift`. Still one mesh and one draw call; a table goes from 1 patch to 5, so 10 triangles become 50. The existing lighting and scene tests passed with it.

### Watch out for

- **Keep the 15 cm cap on `outer`.** Walls are 10 cm thick, so a wider fade from an item against a wall shows on the next room's floor. Today's 15 cm margin already reaches 5 cm past the wall, where it is almost clear.
- **Tapered and splayed legs (#273, PR #278, still open):** a foot's centre is `center + splay / 2` and its size is `size × taper`. A part's plain box would put the spot in the wrong place.
- **Item outlines:** a rectangle still stands in for round and oval tops. With the faint, wide fade it matters much less than with today's mat.
- **Adding up overlapping parts:** the 80 % test sums the parts' areas. That is fine for today's templates; overlapping feet would count twice.
- **Not prototyped:** a real tablet, the dark floor finishes, and the shadow blur in cm (section 3 below).

### Issue to file first when a slot frees up

**Contact shadows follow what touches the floor, on rugs too.** Done when: the rule above is in `src/model/lighting.ts` with unit tests (table: 5 patches; sofa: unchanged; table on a rug: same as on the floor; wall items: none), and a screenshot shows a table on the floor and one on a rug. Not filed: the cap of 3 is full (#155, #247, #273).

## Revisit 2026-12-23

#117 (PR #245) landed most of this plan: contact patches, floor bands along the walls, and a soft sun shadow redrawn only on change. This round checks the result, with the app's own model code and a scratch render (headless, software WebGL, one 700 × 500 cm room).

### Built, and what is still missing

| Planned | Built | Gap |
|---|---|---|
| Contact patch per floor item, margin in cm | yes, `contactShadows` in `src/model/lighting.ts`, one merged mesh | nothing under items **on a rug**; open furniture gets a solid dark rectangle |
| Spots under legs | no | see below |
| Floor band along walls | yes, 18 cm, `edgeBands` | none found |
| Sun shadow kept between frames | yes, per-light `autoUpdate = false`, `intensity` 0.5, faded walls don't cast | blur width isn't in cm |
| Baked vertex AO on cushions | no | waits for #155 |

### 1. Items on a rug lose their contact patch

Seen in the render: a table on bare floor has a patch, the same table on a rug has none and looks lighter and less grounded.

| Case | What happens | Why |
|---|---|---|
| Table or chair dropped on a rug it fits on | no patch | it becomes `mount: 'on-item'` at elevation 1, and `contactShadows` skips anything that isn't `floor` at elevation 0 |
| Sofa wider than the rug | patch missing where the rug is | it stays on the floor, but its patch is at 0.3 cm and the rug's top is at 1 cm |

Smallest fix, no clipping needed: rugs are drawn at most 1 cm thick, so

- also give a patch to an item whose base (`baseOf`) is a rug;
- draw every patch except the rugs' own at 1.3 cm instead of 0.3 cm. A 1 cm higher patch on bare floor should not be noticeable; check it in a screenshot from a low camera.

Related, from reading the code (not rendered): `rugParts` caps the drawn thickness at 1 cm, but `topOf` uses the item's full height. An item on a rug entered as 3 cm thick would stand 2 cm above the drawn rug.

### 2. Open furniture needs leg spots, not a full patch

Share of the default footprint that really touches the floor (bounding boxes of the parts that reach it):

| Item | Touches | Patch today | Better |
|---|---|---|---|
| table | 1 % | full rectangle, 40 % dark | leg spots + faint patch |
| chair | 3 % | same | leg spots + faint patch |
| desk | 5 % | same | a strip per side panel + faint patch |
| sink | 15 % | same | patch under its foot only |
| lamp | 36 % | same | patch under its base only |
| bidet, toilet | 42 %, 62 % | same | patch under the foot |
| sofa, armchair, bed, wardrobe, TV unit | 100 % | same | keep |

In the render, the table's patch reads as a dark mat with a hard rectangular shape, stronger than the sun shadow beside it.

Rule for the model: take the parts whose bottom is at 0.

- They cover at least about 80 % of the footprint: today's patch.
- Otherwise: one patch per touching part (its rectangle, or a disc for a cylinder), margin 3–5 cm, opacity 0.4; plus the footprint patch at about 0.12, for the shade a top throws.

Cost for a table: 4 more patches of 10 triangles each, in the same mesh and draw call. The same rule corrects round pedestal tables and splayed legs, because it follows the feet and not the outline ([legs-and-frames.md](legs-and-frames.md)). A full patch under an oval top or rug still needs the outline.

### 3. The sun shadow's blur changes with the home and the quality

In our three.js (0.187), `PCFShadowMap` takes 5 filtered samples on a disc of `shadow.radius` **texels**. We set 6 texels, and a texel's size follows the home's size and the map's:

| Home | High (2048²): texel, blur radius | Low (1024²): texel, blur radius |
|---|---|---|
| 3 × 3 m | 0.3 cm, 1.7 cm | 0.6 cm, 3.5 cm |
| 5 × 4 m | 0.4 cm, 2.3 cm | 0.8 cm, 4.6 cm |
| 10 × 8 m | 0.7 cm, 4.1 cm | 1.4 cm, 8.2 cm |
| 15 × 10 m | 0.9 cm, 5.6 cm | 1.9 cm, 11.3 cm |

So adding a room softens every shadow, and stepping down to low doubles the blur (visible side by side in the render). Fix: hold the blur in cm and derive the radius when the light is placed.

```ts
// model/lighting.ts: a blur of the same width in every home
const shadowBlur = (radiusCm: number, frameRadius: number, mapSize: number) =>
  clamp((radiusCm * mapSize) / (2 * frameRadius), 1.5, 10) // in texels
```

- Start at 4 cm. The 10-texel ceiling is a guess to keep 5 samples from turning grainy; tune it by eye.
- `bias` has the same problem: it is a share of the light camera's depth, which is 2 × the frame radius, so −0.0005 is 0.3 cm in a small room and 1 cm in a big home. Derive it from about 0.4 cm. `normalBias` is already in cm.

### 4. Acne: safe today, and why

three.js draws **back faces** into the shadow map for normal one-sided materials (`shadowSide` left empty), so a tabletop compares against its underside and doesn't shade itself. No acne showed in the render. Keep it that way:

- don't set `side: DoubleSide` on furniture materials: it puts front faces in the map, and a wide blur then speckles flat tops;
- a thin sheet with no thickness (curtain, single-plane panel) has no back face to hide behind: give it a real thickness.

### Cost

| | High | Low |
|---|---|---|
| Frame, median of 15 | 57 ms | 65 ms |
| Frame with the shadow redrawn, median of 15 | 61 ms | 57 ms |

Software WebGL at 1280 × 800 and pixel ratio 1, so these are not tablet numbers, and the differences are within the noise. A real tablet has still not been measured.

### Suggested issues (not filed: the cap of 3 is full with #145, #155, #247)

1. **Contact shadows follow what touches the floor, on rugs too** (sections 1 and 2). First: it affects every table and chair.
2. **Shadow blur and bias in cm** (section 3). Small, pure model function.

### Sources (this round)

- three.js 0.187 source, as installed: `shadowmap_pars_fragment.glsl.js` (samples and radius), `WebGLShadowMap.js` (`shadowSide`)
- [r182 makes `PCFShadowMap` soft, three.js forum](https://discourse.threejs.org/t/shadow-pixelation-issue-in-three-js-0-182-0/88746)

## Revisit 2026-12-21

The renderer is still unchanged: no shadow map, `setPixelRatio(window.devicePixelRatio)` uncapped, the same hemisphere (2) and sun (1.2) in `src/main.ts`. New findings this round:

### Keep the shadow map per light, not per renderer

| Control | What it does | Use it for |
|---|---|---|
| `renderer.shadowMap.autoUpdate = false` + `renderer.shadowMap.needsUpdate = true` | stops or forces a redraw of **every** light's shadow map | fine while the sun is the only shadow caster |
| `sun.shadow.autoUpdate = false` + `sun.shadow.needsUpdate = true` | the same, **per light** | **preferred**: the planned pool of 4 warm point lights ([warm-interior-lighting.md](warm-interior-lighting.md)) won't cast, and a later lamp shadow can redraw on its own schedule |
| `renderer.shadowMap.enabled = false` after the first frame (an old trick to freeze the map) | reported to stop working after r164 | **never**: use the flags above |

A forced redraw costs one depth pass of every caster; one forum report saw 60 → 20 fps when `needsUpdate` was set every frame. So never set it per frame.

### Drags: blobs follow, the sun shadow waits

Since #107/#169, items, doors, windows, corners and walls are dragged in 3D, and a drag rebuilds items on each move ([performance-on-tablets.md](performance-on-tablets.md)).

| During a drag | At drag end |
|---|---|
| blob shadow and leg spots move with the item (they're part of its group; no extra cost) | — |
| the sun shadow map is **not** redrawn: the old shadow stays where the item was | one `sun.shadow.needsUpdate = true`, then the frame scheduler's next frame redraws it |

A shadow lagging for the length of a drag reads fine because the blob carries the contact. On desktop, a throttled redraw (at most every 150–200 ms during a drag) is an option; tablets keep the drag-end redraw only.

### Shadow strength without touching the light

`light.shadow.intensity` (since r166, default 1, ignored by `BasicShadowMap`) sets how dark the cast shadow is, independently of the light's own intensity. For the soft indoor look:

- sun shadow `intensity` ≈ 0.4–0.6, so the shadow reads as a faint indoor shade while the strong hemisphere fill stays as is;
- after the planned Neutral tone mapping and kelvin lights, re-tune this one number instead of the light balance.

### Fit with the toolkit's legs

[legs-and-frames.md](legs-and-frames.md) plans inset, tapered and splayed legs whose feet stay inside the footprint. Leg spots should sit under each leg's **foot**, not its top: take the foot's centre from the part (the bottom of a tapered or splayed leg), and size the spot from the foot's diameter × 2–3. Feet staying inside the footprint also means the blob's footprint + margin always covers every spot.

### Order (unchanged)

1. Blob shadows and leg spots (raycast-proof floor decals).
2. A floor-side band along room edges.
3. A soft sun shadow map, per-light `autoUpdate = false`, redrawn on change and at drag end, `shadow.intensity` ≈ 0.5, faded walls not casting.
4. Baked vertex AO on cushions once #155 lands.

Still not filed: the drawing issue cap of 3 is full (#145, #146, #155).

### Sources (this round)

- [LightShadow, three.js docs](https://threejs.org/docs/pages/LightShadow.html): `intensity`, `autoUpdate`, `needsUpdate`
- [Shadow intensity per light from r166, three.js forum](https://discourse.threejs.org/t/how-make-three-js-shadow-more-darkness-i-dont-want-set-directlight-intensity-too-big/66519)
- [How to render shadow map one time, three.js forum](https://discourse.threejs.org/t/how-to-render-shadow-map-one-time/7176): `autoUpdate = false` and `needsUpdate`, and the per-frame cost
- [Shadow map can't be cached after r164, three.js forum](https://discourse.threejs.org/t/when-three-js-version-bigger-than-164-the-shadowmap-cant-be-cache-this-leads-to-a-decrease-in-rendering-performance/67687): the `enabled = false` trick stopped working; the reply points to the per-light `autoUpdate`
- [How to update things, three.js manual](https://threejs.org/manual/en/how-to-update-things)

## Revisit 2026-12-20

The renderer is unchanged: still no shadow map, no pixel-ratio cap, the same two lights. What changed around it, and what that means:

| Change since the first round | Effect on the plan |
|---|---|
| Drawing toolkit (`src/model/toolkit.ts`): `legs()` returns the four leg parts, all with `LEG_SHADE` | leg spots can come from the item's parts. Take every part that touches the floor (`center.y - height / 2 === 0`) and is smaller than ~15 cm across. No new template data is needed. Same for a plinth or sofa base: a floor-touching part wider than that gets the item's blob only |
| Door swing arcs (`arcObject` in `src/scene/home.ts`) are already floor decals: lifted by `ARC_LIFT`, `depthWrite: false`, `transparent`, `raycast = () => {}` | **reuse this pattern for blob shadows**, the raycast stub included. Otherwise a shadow quad steals clicks and drags meant for the floor or the item (#169 made walls and doors draggable in 3D, so picking matters more) |
| Walls paint one colour per face through `vertexColors`, on a plain `BoxGeometry`: **4 vertices per face** | the first round's "darker wall foot via vertex colours" **doesn't work as is**. A 4-vertex face can only fade over the whole wall height. Options below |
| Walls are `transparent: true` (they fade to show inside) | in three.js a transparent mesh still casts a full shadow. With a shadow map, a faded wall must also stop casting (`castShadow = false` while faded), or the room stays dark behind a wall you can't see |
| three.js is `^0.187.0` | `PCFShadowMap` is already the soft one (since r182; `PCFSoftShadowMap` is deprecated). Use `PCFShadowMap` and tune `shadow.radius`. One forum report saw more pixelated shadows in r182 than r181, so test 1024² on a tablet before settling |
| Dark theme by default; the canvas is transparent over the page | blob shadows only darken floors (they sit on them), so the page colour doesn't matter. An item standing outside any room gets no blob: there's no floor to darken, and a grey patch on the page background looks wrong |

### Wall foot and corner darkening, revised

| Option | How | Cost | Verdict |
|---|---|---|---|
| Floor-side band | a decal strip along each room's floor edge, 10–20 cm wide, alpha fading away from the wall; drawn like the blob (same texture family, 9-slice along its length) | 1 draw call per room (one merged strip geometry), a few dozen triangles | **recommended**: it's on the floor, where contact reads; no change to walls; its width is fixed in cm |
| Wall split at the band height | build each wall face with a vertex row at 15 cm (and near each end for corners), so `vertexColors` can fade from dark at the foot | +8–16 vertices per wall piece | works, but `BoxGeometry` segments are uniform, so it needs its own wall geometry. Worth it only once walls get their own geometry anyway |
| Skirting board part | a real 7–10 cm skirting on each wall face, slightly darker | 1 thin box per wall piece | a real detail, not a shadow; a room-finish issue, not this one |

### Order, unchanged in substance

1. Blob shadows under floor-standing items, plus leg spots taken from floor-touching parts. Floor decals, raycast-proof.
2. A floor-side band along room edges (replaces "wall foot via vertex colours").
3. A soft sun shadow map redrawn only on change (`autoUpdate = false`, `needsUpdate` on plan or item changes, drags included), with faded walls not casting.
4. Baked vertex AO on cushions once #155 (crowned cushions) lands.

Still not filed: the drawing issue cap of 3 is full (#145, #146, #155).

## How the app draws today (first round, 2026-12-19)

- `src/main.ts`: one `WebGLRenderer` with `antialias: true, alpha: true` (the page behind the canvas is the background), `setPixelRatio(devicePixelRatio)` with no cap.
- Lights: one `HemisphereLight` (intensity 2) and one `DirectionalLight` "sun" (1.2) at (-300, 800, 500). **No shadows**: `shadowMap` is off and no mesh casts or receives.
- The view draws **only when something changes** (`createFrameScheduler`), not 60 times a second. This matters: any shadow or AO cost is paid per change, not per frame, and a shadow map can be kept between frames.
- Furniture stands on the floor with nothing tying it down, so items look like they float. This is the biggest visual gap, and the cheapest to fix.

## What reads at room scale

| Cue | What it fixes | Must be sharp? |
|---|---|---|
| Contact darkening under feet, sofa bases and beds | "floating" furniture | no: a soft blob is enough |
| Darkening where walls meet the floor and each other | rooms look flat, corners vanish | no |
| A cast shadow from the sun/ceiling light | depth between items | no: soft and faint reads as indoor light |
| Fine crevice AO (between cushions, under a tabletop) | detail | nice to have; invisible from across a room |

## Techniques

| Technique | What it does | Cost | Fit |
|---|---|---|---|
| **Blob shadow per item** | a flat quad just above the floor under each item, textured with a soft grey radial/rounded-rect gradient drawn once on a canvas; size = item footprint + a margin in cm | 1 shared 128² texture; 2 triangles and 1 draw call per item (or one `InstancedMesh` for all); `depthWrite: false`, multiply-like blending | **Best first step.** Fixed size in cm, so never stretches. Model gives the footprint (already known for clashes). Works with the transparent canvas and MSAA. Wall-mounted items get none |
| **Per-leg contact spot** | a small soft disc (leg diameter × 2–3) under each leg/foot | 2 triangles per leg, instanced | adds to the blob for tables and chairs, where the blob alone reads too uniform. Needs the leg positions from the template (see legs-and-frames) |
| **Shadow map, kept between frames** | the sun casts real shadows; `renderer.shadowMap.autoUpdate = false`, set `needsUpdate = true` only when the plan, items or the light changes, not on camera moves | one extra depth render of the casters per change; 1024² map ≈ 4 MB, 2048² ≈ 16 MB | fits the on-demand renderer well: orbiting costs nothing extra. Fit the light's orthographic camera to the home's bounding box (in cm) so texels stay ~1–2 cm. Soft look: `PCFShadowMap` (now soft by default; `PCFSoftShadowMap` is reported deprecated in recent releases) or `VSMShadowMap` with `radius` 4–8. VSM makes every receiver also cast and bleeds light on thin parts, so prefer PCF. Only furniture and walls cast; floors only receive |
| **Contact shadows (depth render + blur)** | renders the items from below into a small target, blurs it twice, shows it as a floor plane (three.js `webgl_shadow_contact` example) | 1 extra render + 2 blur passes per change; 256–512² targets | nicer than blobs for odd shapes, but per-room planes, and reported shimmering at a distance. Not needed while furniture is boxy |
| **Baked vertex AO on parts** | darken vertices near a part's bottom or inner corners by a fixed distance in cm, stored in the `color` attribute when the geometry is built | free at draw time; a loop over vertices, cached with the geometry | good for rounded cushions and seat bases (darker toward the seam). Pure function, unit-testable. Walls already use `vertexColors`, so they can take a darker band in the last 10–20 cm above the floor and near corners the same way |
| **Screen-space AO (SSAO/GTAO/N8AO)** | per-pixel AO from the depth buffer, as a post-process | a full-screen pass, plus normal/depth pass; GTAO is better but heavier than SSAO; N8AO's "performance" preset (8 samples, half resolution) targets mobile | **Skip for now.** Needs an `EffectComposer` chain: loses the transparent canvas (`alpha: true`) and built-in MSAA (needs SMAA instead), and adds a dependency for N8AO. Costs every frame while orbiting. Worth revisiting only if the scene moves to a post-processing chain anyway |
| **Light maps / progressive baking** | bake GI and AO into textures | seconds per bake, a texture per surface | wrong fit: the home changes all the time and every item is resizable |

## Recommended order

1. **Blob shadows under floor-standing items** (and spots under legs). Biggest gain, no renderer change, testable in the model (footprint + margin rect per item).
2. **Wall foot and corner darkening** via the walls' existing vertex colours. Cheap, makes rooms read.
3. **Soft sun shadow map, updated only on change**, capped at 1024² on tablets. Turn off for the top view, where it adds nothing.
4. Baked vertex AO on cushion and seat geometry, once #155 lands.

### Sketch

Model (pure, tested):

- `contactShadow(item, template)` → a rect in plan cm: the item's footprint grown by a margin (≈ 8 % of the smaller side, clamped 3–15 cm), with a corner radius, plus an opacity from the item's height-off-floor (0 for wall-mounted and hanging items). Unit tests: margin in cm does not scale with width; wall items return none.
- `legSpots(item, template)` → points and radii in cm from the leg layout.

Scene:

- One shared canvas texture: a grey rounded-rect with a gaussian-like falloff drawn with a few concentric strokes of rising alpha. Because the margin is fixed in cm, use a 9-slice layout (corners keep their size, edges stretch along one axis only) or build the quad as 9 cells with fixed-size corner UVs, so a 300 cm sofa and a 40 cm stool get the same softness.
- `MeshBasicMaterial({ map, transparent: true, depthWrite: false, opacity })`, `polygonOffset` or y = 0.2 cm above the floor; `renderOrder` before items. Hidden when the item's room is faded.
- Shadow map: `renderer.shadowMap.enabled = true; autoUpdate = false`; on every plan/item change set `needsUpdate = true` before the next requested frame. `sun.shadow.camera` left/right/top/bottom from the home's bounds + 50 cm; `bias` ≈ -0.0005, `normalBias` ≈ 1 (cm). Shadow intensity kept soft by the strong hemisphere fill already present.
- Cap `setPixelRatio(Math.min(devicePixelRatio, 2))` at the same time: shadows and AO cost per pixel.

## Costs at a glance (100 items, typical room)

| Option | Extra draw calls | Extra triangles | Per change | Per orbit frame |
|---|---|---|---|---|
| Blob + leg spots (instanced) | 1–2 | ~1 k | update instance matrices | none |
| Vertex AO | 0 | 0 | at geometry build | none |
| Shadow map 1024², kept | +casters once per change | 0 | 1 depth pass | sampling in each lit material |
| SSAO/GTAO | composer passes | 0 | — | 2–4 full-screen passes |

## Sources

- three.js manual, shadows: <https://threejs.org/manual/en/shadows.html> (incl. fake "blob" shadows)
- three.js `webgl_shadow_contact` example and Discourse thread on it: <https://discourse.threejs.org/t/example-contact-shadows-is-blinking-artifacts/21318>
- PCF now soft, `PCFSoftShadowMap` deprecated (forum report, r182): <https://discourse.threejs.org/t/shadow-pixelation-issue-in-three-js-0-182-0/88746>
- Optimising shadow rendering: <https://discourse.threejs.org/t/how-to-optimize-shadow-rendering-in-three-js-for-better-performance/64681>
- GTAOPass docs: <https://threejs.org/docs/pages/GTAOPass.html>
- N8AO (quality presets, half-resolution mode, MSAA note): <https://github.com/N8python/n8ao>
- HBAO vs N8AO thread: <https://discourse.threejs.org/t/new-ambient-occlusion-example-hbao-vs-n8ao/58847>
- Fake shadows and z-fighting (lift, `depthWrite: false`, `renderOrder`): <https://discourse.threejs.org/t/how-to-prevent-z-fighting-with-fake-shadows/27246>
- model-viewer's shadow plane, for the small vertical gap: <https://cdn.jsdelivr.net/npm/@google/model-viewer@4.2.0/src/three-components/Shadow.ts>
- Point-light shadow bias after r182: <https://discourse.threejs.org/t/upgrading-to-r182-incorrect-point-light-shadows/88891>
- three.js migration guide: <https://github.com/mrdoob/three.js/wiki/Migration-Guide>

## Suggested issues (not filed: the drawing issue cap of 3 is full)

1. **Soft contact shadows under floor-standing items**: a fixed-margin blob per item and spots under legs, from a pure model rect; never stretched.
2. **Darker wall foot and corners**: extend the walls' vertex colours with a soft band near the floor and at corners.
3. **Soft sun shadows, redrawn only on change**: shadow map with `autoUpdate = false`, light camera fitted to the home, capped at 1024² on tablets.
