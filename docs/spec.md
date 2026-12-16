# DraftHouse v1 spec

DraftHouse is a website for planning a home remodel in 3D. You draw your rooms and add doors, windows and furniture. You paste a link to a product you're considering, and DraftHouse turns it into a 3D item at the product's real size, which you can move around your home. You keep several versions of the home ("as it is", "plan A") and compare them.

It is a personal, non-commercial project. There are no accounts and no AI. Everything is saved in your own browser.

## Glossary

| Term | Meaning |
|---|---|
| **Home** | Everything you've drawn. A home holds rooms and one or more versions. |
| **Plan** | The 2D layout: room outlines (polygons), the walls derived from them, and openings. Units are centimetres. |
| **Room** | A closed polygon with a name, a wall height, a floor material and colour, and a colour per wall. |
| **Wall** | One edge of a room polygon. A wall shared by two rooms is one wall. |
| **Opening** | A door or window on a wall: its position along the wall, width, height and sill height. A door also has a swing side and direction. |
| **Item** | Anything placed in the home: existing furniture or a product. It has a template, a size (width × depth × height), a colour, a position, a rotation (any angle), a mount (floor, wall, ceiling or on top of another item) and an optional product link. A measured item also has a layout and measurements. |
| **Template** | A shape recipe for one item type, such as sofa or toilet. It turns a size, and for a measured template its layout and measurements, into a list of simple 3D parts (boxes and cylinders). |
| **Layout** | The arrangement of a measured item, such as a straight sofa or a sofa with a chaise longue on the left. |
| **Measurement** | A named size of one part of a measured item, such as seat height or arm width, in cm. Each has a default worked out from the item's size. |
| **Footprint** | The shape an item covers on the floor: one rectangle, or several for an L-shaped item. Clash warnings, snapping and distances use it. |
| **Product** | What the link reader extracts from a page: name, size, measurements, layout guess, price, currency, main colour, photo URL and measurement drawing URL. Each field is optional. |
| **Version** | A named copy of the items and finishes in a home, for example "As it is" or "Plan A". The rooms and openings are shared by all versions in v1. |

## What v1 does

### Rooms

- **Quick start:** type a width, length and height, and get a rectangular room.
- **Draw:** in the top view, click corners to draw a room outline and close it on the first corner. Corners snap to 1 cm, to 15° angles and to existing corners. A shared edge between two rooms becomes one wall.
- You can drag a corner to edit the outline, rename a room or delete it.
- **Doors and windows:** place them on a wall with their width, height and sill height. You can drag them along the wall. They can't overlap each other or go past a wall's end.
- **Finishes:** set a colour per wall, and per room a floor material (wood, tile, carpet or concrete) plus a colour.

### Looking around

- **Orbit view:** rotate, pan and zoom around the home.
- **Top view:** the 2D plan, used to draw and edit rooms.
- Click a room to focus the camera on it. You can show or hide each room.
- Walls between the camera and the room fade out, so you can always see inside.

### Items

Templates in v1:

| Area | Templates |
|---|---|
| Living and bedroom | sofa, armchair, chair, table, desk, bed, wardrobe/cabinet, shelf/bookcase, TV/media unit, rug |
| Lighting | lamp, mounted on the floor, a table or the ceiling |
| Bathroom | toilet, bidet, sink, shower tray, bathtub |
| Kitchen and laundry | hob (stovetop), oven, cooker hood, fridge, washing machine or dryer |
| Generic | box (anything else), wall panel (pictures, mirrors, wall shelves) |

Placing and moving items:

- **Free move** is the default: drag an item to any position.
- **Snap** is a toggle. When on, an item snaps to walls, to the edges of other items and to a 5 cm grid.
- **Mount** keeps an item in the right place:
  - floor items stand on the floor
  - wall items stick to a wall, and you set their height on it
  - ceiling items hang from the ceiling
  - small items dropped onto another item stand on its top surface (stacking)
- **Rotation:** any angle. While snap is on, rotation steps by 15°.
- **Overlaps are allowed but flagged:** clashing items turn red. So does a door whose swing arc is blocked.
- **Measuring:** while you drag an item, the distances to the nearest wall in each direction and to the nearest item are shown. A tape-measure tool measures between any two points.
- You can duplicate, delete, rename and recolour items, and change their size.

### Measured furniture

A measured item is built from its real measurements, so it stands in the plan at the product's true size and shape, not as a box with guessed proportions. Sofas are the first measured template; other templates can become measured one at a time.

- **No AI.** The shape comes from a recipe and the numbers you confirm. Nothing is generated from photos.
- **Sofa layouts:**
  - straight
  - chaise longue, left or right
  - corner, left or right
- **Left and right** are as you face the sofa from the front. The form shows each layout as a small top-view picture, so nobody has to guess. The chaise or the second side has the arm on its outer end; the other end has the other arm.
- **Sofa measurements**, all in cm. These are the ones IKEA's measurement drawings give:

  | Measurement | Straight | Chaise longue | Corner | Default |
  |---|---|---|---|---|
  | Width: the whole front, arm to arm | yes | yes | yes | the size's width |
  | Depth: front to back of the seating part | yes | yes | yes | the size's depth |
  | Height: to the top of the back | yes | yes | yes | the size's height |
  | Seat height | yes | yes | yes | 42, at most half the height |
  | Seat depth | yes | yes | yes | the depth minus a back of 20, at most a quarter of the depth |
  | Arm width | yes | yes | yes | 20, at most 15% of the width |
  | Arm height | yes | yes | yes | 62, at most 75% of the height |
  | Chaise width, including its arm | | yes | | 90, at most half the width |
  | Chaise depth: front of the chaise to the back of the sofa | | yes | | 160 |
  | Corner length: the second side, back corner to its far arm | | | yes | 200 |

  The back's thickness is the depth minus the seat depth. A corner sofa's second side has the same depth as the first. The defaults are the proportions sofas are drawn with today, so a sofa saved before measurements looks the same.
- **Limits:** every measurement is a whole or decimal number of cm, greater than 0. It must fit the rest: the seat height is below the height, the seat depth is less than the depth, the two arms are narrower than the width, the chaise is narrower than the width and deeper than the depth, and the corner length is longer than the depth. The form says which one is wrong and blocks Add until it's fixed.
- **Size and measurements:** the item's size is the box around the whole shape. For a chaise longue it's width × chaise depth × height, and for a corner sofa width × corner length × height. The size always follows from the measurements: a measured item has no separate width, depth and height fields, only its measurements, so each number has one place to change.
- **The form:** choosing a measured template shows the layout pictures, a labelled drawing of which measurement is which, and a field for each measurement. Each field starts at its default. The form's confirm step covers the layout and the measurements too.
- **The item panel** shows the same fields and layout pictures for a placed item. Each edit is one undo step.
- **The footprint** of an L-shaped sofa is two rectangles: the main seat and the chaise or second side. Clash warnings, snapping to edges, the distances while dragging, stacking and the selection outline all follow it. Nothing clashes with the empty corner of the L.
- **Saving:** measured items move the save file to format version 2. The migration from version 1 changes nothing: an item without a layout or measurements is drawn from its size as before. A version 1 app refuses a version 2 file with the usual "newer version" message.

### Adding a product from a link

1. Paste a link. The server reads the page and returns a product (see "Link reader").
2. A form opens, filled with whatever was found: name, template, width, depth, height, colour and price. You correct anything that's missing or wrong. You must confirm the template and all three dimensions before the item is placed.
3. The item is placed in the room you're looking at. The panel shows the product photo as a thumbnail (loaded directly from the shop) and a link back to the page.

**Add item** without a link always works too: the same form, empty.

### Versions and prices

- A home starts with one version, "As it is". **Duplicate** copies the current version so you can edit the copy. You can rename and delete versions. The last version can't be deleted.
- Switching versions swaps the items and finishes in the view.
- Each version shows the total price of its items that have a price, and the difference from the first version. Prices in different currencies are summed separately, with no conversion.

### Saving

- The home is saved in the browser automatically after each change.
- When another open tab saves the home, this tab reloads to show the newest home, so no tab saves an older copy over it. The reload clears that tab's undo history.
- **Undo and redo** cover every change in the current session.
- **Export** downloads the home as a `.drafthouse.json` file, and **Import** opens one. The file has a `formatVersion` number, so older files can be migrated later.

### Languages and units

- The interface is in English, Spanish and Portuguese. The browser's language picks one, and you can change it in the app.
- All sizes are in centimetres, with room sizes also shown in metres. The link reader converts mm, m and inches to centimetres.

### Devices

- Desktop first, with a mouse and keyboard.
- On a phone you can only view and rotate a home. Editing shows a "use a computer to edit" note.

## Link reader

A small server endpoint: `POST /api/read-link` with `{ "url": "..." }`, which returns a product or an error code.

### How it extracts

In this order, where an earlier source wins for each field:

1. **Structured data** in the page: JSON-LD `Product`, including `width`, `depth`, `height`, `offers.price`, `offers.priceCurrency` and `image`.
2. **Open Graph and meta tags:** `og:title`, `og:image`, `product:price:amount` and `product:price:currency`.
3. **Dimension patterns** in the page text, in English, Spanish and Portuguese. For example:
   - `W 210 x D 95 x H 83 cm`
   - `Width: 210 cm`
   - `L 80 x P 40 x A 75 cm` (Portuguese: *largura, profundidade, altura*)
   - `Ancho: 80 cm, Fondo: 40 cm, Alto: 75 cm`
   - `210x95x83 cm`
   - values in mm, m and inches

   When the order of a bare `AxBxC` is unclear, the reader returns the numbers but doesn't assign them to width, depth and height. The user confirms the assignment in the form.
4. **Template guess:** keywords in the name (for example "sofá", "sofa", "couch" → sofa), in the three languages. It is only a suggestion in the form.
   - **Layout guess:** for a sofa, words in the name such as "chaise longue" or "corner" ("chaise longue", "canto", "esquina", "rinconera", "L-shaped") suggest the layout. A side named in the text ("left", "esquerda", "izquierda", "right", "direita", "derecha") suggests the side. The form shows the guess for you to confirm.
   - **Named measurements:** labelled values in the page text, such as "Seat height: 45 cm", "Profundidade do assento: 60 cm", "Ancho del brazo: 24 cm" or "Chaise longue length: 163 cm", become the matching measurements. Only labels the reader knows count; anything else is ignored as before.
5. **Main colour:** the server downloads the photo, computes its main colour, returns only that hex value and discards the image. No shop images are ever stored.
6. **Measurement drawing:** when the page has a drawing of the product's measurements (IKEA's end in `_s5`), the reader returns its URL. The form shows it beside the measurement fields, loaded directly from the shop like the photo thumbnail, so you can read the numbers off it while you type. The reader never reads the numbers in the drawing.

### Safety rules

- Only `http` and `https` URLs on standard ports are allowed.
- The host must resolve to a public address. Loopback, private, link-local and other reserved ranges are refused, and every redirect is checked again.
- At most 3 redirects, a 10-second timeout and 5 MB per response (page or image).
- A rate limit of 20 reads per visitor per 10 minutes.
- The endpoint returns only the extracted fields, never the raw page.
- Error codes: `invalid-url`, `blocked-address`, `fetch-failed`, `too-large`, `timeout`, `rate-limited` and `nothing-found`. The form opens anyway, with no fields filled.

### Shops to test against first

IKEA, Leroy Merlin and Amazon (.es). Tests use small fixture files in `server/reader/fixtures/`, trimmed to just the parts the reader uses: the JSON-LD block, meta tags and the dimension text. Never full copies of a shop's page.

## Architecture

- **Front end:** TypeScript, Vite and Three.js, with plain DOM for the panels and no UI framework.
- **Server:** Node 24 running TypeScript directly, with no build step. It serves the built site and `/api/read-link`.
- **Code layout:**
  - `src/model/` is pure logic with no DOM and no Three.js: plan geometry, rooms and walls, openings, items, templates (size, layout and measurements → parts), footprints, mounts and stacking, snapping, clash detection, distances, versions, prices and the save file format with its migrations. Almost all unit tests live here.
  - `src/scene/` draws what the model says with Three.js. It holds no rules of its own.
  - `src/ui/` holds the panels, forms and input handling.
  - `src/i18n/` holds the en, es and pt strings, with a test that every key exists in all three.
  - `server/` holds the HTTP server.
  - `server/reader/` holds the extraction, which is pure and tested against fixtures, and the safety checks.
- **Tests:**
  - Vitest for `src/model`, `src/i18n` and `server/reader`.
  - Playwright for end-to-end flows. Its screenshots of the 3D view go into each PR as evidence; a human judges how they look.
- **Hosting (later):** Render Free, Frankfurt region, one web service. There's no database and no email.

## Out of scope for v1

AI extraction, photo-to-3D, real 3D models from shops, textures, walk-through camera, accounts, sync and sharing, floor-plan import, multiple floors, phone editing, currency conversion, sloped ceilings.

## Assumptions to check

- **"Free move" means any position on the item's mount:** the floor, a wall, the ceiling or a surface below it. Items never float in mid-air.
- **"Kitchen fans" means a cooker hood** over the hob. Ceiling fans would be a lamp-like template; add one if you want it.
- **The washing machine and the dryer share one template,** because they are the same shape. The name tells them apart.
