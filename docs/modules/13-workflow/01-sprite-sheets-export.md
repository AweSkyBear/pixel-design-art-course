# Sprite sheets, layers & export

> After this lesson you can pack animation frames into a clean sprite sheet, keep your layered
> source file separate from what you export, and save files that stay crisp and transparent in
> any game engine or website.

## Why it matters

You finish a lovely 4-frame coin spin. You save it as a JPG, drop it into a game engine, and it
arrives with a white box around it, smudgy edges and a frame that jitters left and right while it
spins. Nothing is wrong with the drawing. Everything went wrong in the last two minutes: the
**export**.

Export is where your art leaves the safety of your editor and meets the rest of the world.
Engines, websites and social media all expect a few simple conventions: one image that holds all
the frames, every frame the same size, a lossless format with transparency, and sometimes a small
text file that says where each frame lives. Learn these once and every piece you make from now
on will "just work" wherever it goes.

## Strips and sheets

A **sprite sheet** (also called an *atlas* or *texture sheet*) is one image that contains many
frames or many sprites. Instead of loading `coin-1.png`, `coin-2.png`, `coin-3.png`… a game loads
one file and cuts it into pieces with simple arithmetic. That is faster to load, easier to keep
organised and how almost every 2D engine expects animation.

There are two common layouts:

| Layout | What it looks like | Good for |
| --- | --- | --- |
| **Strip** (horizontal or vertical) | All frames of one animation in a single row | One animation per file; simplest to slice |
| **Grid** (rows and columns) | Frames wrap into several rows | Many animations in one file: one row per animation |
| **Packed** | Frames squeezed together wherever they fit | Big projects; always needs a JSON data file |

Here is the coin spin from this module as a 4-frame strip. Each frame is 8×8, so the whole strip
is 32×8.

<PixelArt caption="A horizontal strip: four 8×8 frames side by side, 32×8 in total. Frame N starts at x = N × 8." :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b', w: '#f4f1e8' }" :rows="[
  '..kkkk.....kkk.....kk.....kkk...',
  '.kyyyyk...kyyyk...kyok...kyyyk..',
  'kywyyyok.kwyyyok..kyok..kwyyyok.',
  'kyyyyyok.kyyyyok..kyok..kyyyyok.',
  'kyyyyyok.kyyyyok..kyok..kyyyyok.',
  'kyyyyook.kyyyook..kyok..kyyyook.',
  '.kyoook...kyook...kyok...kyook..',
  '..kkkk.....kkk.....kk.....kkk...',
]" />

The engine only needs three numbers to play this: the **frame width** (8), the **frame height**
(8) and the **frame count** (4). Frame 2 is the rectangle that starts at x = 2 × 8 = 16. That is
the whole trick.

## One frame size to rule them all

The arithmetic only works if **every frame is exactly the same size** and the character sits in
the same place inside each frame. If the edge frame of the coin is drawn one pixel lower, or a
frame is trimmed tighter than the others, the sprite will visibly jump when it plays.

<div class="pixel-row">
<PixelArt verdict="bad" caption="The third frame was pasted one pixel too far left and one too low. In the game the coin hops every loop." :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b', w: '#f4f1e8' }" :rows="['..kkkk.....kkk............kkk...', '.kyyyyk...kyyyk...kk.....kyyyk..', 'kywyyyok.kwyyyok.kyok...kwyyyok.', 'kyyyyyok.kyyyyok.kyok...kyyyyok.', 'kyyyyyok.kyyyyok.kyok...kyyyyok.', 'kyyyyook.kyyyook.kyok...kyyyook.', '.kyoook...kyook..kyok....kyook..', '..kkkk.....kkk...kyok.....kkk...']" />
<PixelArt verdict="good" caption="Same frames, each centred in its own 8×8 cell. The spin pivots on one spot." :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b', w: '#f4f1e8' }" :rows="['..kkkk.....kkk.....kk.....kkk...', '.kyyyyk...kyyyk...kyok...kyyyk..', 'kywyyyok.kwyyyok..kyok..kwyyyok.', 'kyyyyyok.kyyyyok..kyok..kyyyyok.', 'kyyyyyok.kyyyyok..kyok..kyyyyok.', 'kyyyyook.kyyyook..kyok..kyyyook.', '.kyoook...kyook...kyok...kyook..', '..kkkk.....kkk.....kk.....kkk...']" />
</div>

Rules of thumb for frame size:

- Pick the size from the **largest pose** in the animation (the widest swing, the highest jump),
  then use it for every frame of that animation.
- Keep a consistent **anchor**: usually the feet at the bottom-centre for characters, the centre
  for pickups and effects.
- Prefer sizes the rest of your game already uses (16×16, 16×24, 32×32). Mixing many sizes makes
  code and collision boxes harder later.

::: tip 🖌️ Studio tip
Most editors draw every frame on the same canvas, so consistent frame size is automatic **as long
as you never crop or trim one frame on its own**. If you change the canvas size, change it for the
whole file.
:::

## Padding and spacing

When an engine draws a frame, it sometimes samples a pixel or two **outside** the rectangle you
asked for, especially when the sprite is scaled, rotated or drawn at a fractional position. If the
next frame starts right there, a sliver of it "bleeds" into view as a thin line on the edge of
your sprite.

Two settings prevent this:

- **Spacing** (or *shape padding*): empty pixels **between** frames, usually 1 or 2.
- **Border padding**: empty pixels around the **outside** of the whole sheet.

<PixelArt caption="The same strip with 1 px of spacing between frames (35×8). Frame N now starts at x = N × (8 + 1)." :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b', w: '#f4f1e8' }" :rows="[
  '..kkkk......kkk......kk......kkk...',
  '.kyyyyk....kyyyk....kyok....kyyyk..',
  'kywyyyok..kwyyyok...kyok...kwyyyok.',
  'kyyyyyok..kyyyyok...kyok...kyyyyok.',
  'kyyyyyok..kyyyyok...kyok...kyyyyok.',
  'kyyyyook..kyyyook...kyok...kyyyook.',
  '.kyoook....kyook....kyok....kyook..',
  '..kkkk......kkk......kk......kkk...',
]" />

Padding changes the arithmetic, so the engine must know about it. In Godot an `AtlasTexture` region
or a `SpriteFrames` import handles it; in Unity you enter the offset and padding in the Sprite
Editor's slice dialog. For small pixel-art games with nearest-neighbour filtering and integer
positions (next lessons), a strip with no padding usually works fine. Add 1 px of spacing as soon
as you see stray lines.

## Layers live in the source, not the export

Your editor file (`.aseprite`, `.ase`, `.pxo` for Pixelorama, or the editor's own format) is your
**source**. It can have as many layers as you like: a sketch, a guide box, separate outline and
color layers, a reference image. The exported PNG is a **flattened copy**: every visible layer is
merged into one image.

<div class="pixel-row">
<PixelArt caption="Source file: a hidden guide layer (blue box) helps keep the coin inside its cell." :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b', w: '#f4f1e8', g: '#7fd1e8' }" :rows="['gggggggggg', 'g..kkkk..g', 'g.kyyyyk.g', 'gkywyyyokg', 'gkyyyyyokg', 'gkyyyyyokg', 'gkyyyyookg', 'g.kyoook.g', 'g..kkkk..g', 'gggggggggg']" />
<PixelArt caption="Export: guide layer hidden, art flattened, transparent background kept." :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b', w: '#f4f1e8' }" :rows="['..........', '...kkkk...', '..kyyyyk..', '.kywyyyok.', '.kyyyyyok.', '.kyyyyyok.', '.kyyyyook.', '..kyoook..', '...kkkk...', '..........']" />
</div>

Habits that save you pain:

- **Always keep the source file.** A PNG cannot be un-flattened. Save `coin.aseprite` (or
  `.pxo`) next to `coin-sheet.png`.
- **Hide guide and reference layers before exporting**, or put them in a group you can toggle
  with one click. A forgotten sketch layer is the most common "why is there a grey smudge in my
  game" bug.
- **Never edit the exported PNG.** Change the source and export again, or your two files drift
  apart.

## The right file format

| Format | Lossless? | Transparency | Animation | Use it for |
| --- | --- | --- | --- | --- |
| **PNG** | Yes | Yes (full alpha) | No (one image) | Everything you give a game or keep: frames, sheets, tiles |
| **GIF** | Yes, but max 256 colors | Yes, but on/off only | Yes | Sharing animations online, quick previews |
| **WebP / APNG** | Can be | Yes | Yes | Websites, if you know the format is supported |
| **JPG** | **No** | **No** | No | Photos. Never pixel art. |

JPG compresses by blurring blocks of pixels and inventing in-between colors. On a photo you never
notice. On pixel art every invented color is visible, and the transparent background is filled
with a solid color.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Saved as JPG: white background baked in, smudged outline, colors that are not in the palette." :colors="{ W: '#ffffff', a: '#d8d0d0', b: '#8a8090', c: '#f2c977', k: '#1a1423', y: '#ffd166', o: '#f08a4b', w: '#f4f1e8' }" :rows="['WaabbaaW', 'akyyyyka', 'kywcyyok', 'kyyyycok', 'kcyyyyok', 'kyyyyook', 'akyoocka', 'WaabbaaW']" />
<PixelArt verdict="good" caption="Saved as PNG: exactly the pixels you placed, transparent around the edge." :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b', w: '#f4f1e8' }" :rows="['..kkkk..', '.kyyyyk.', 'kywyyyok', 'kyyyyyok', 'kyyyyyok', 'kyyyyook', '.kyoook.', '..kkkk..']" />
</div>

::: warning GIF is for sharing, not for engines
GIF is great for posting a loop, but its transparency is on/off only, it is limited to 256 colors
and engines do not import GIF animations. Export a PNG sheet for the game and a GIF (or MP4) for
showing it off.
:::

## Exporting step by step

The buttons differ a little between tools, but the decisions are the same: layout, padding,
scale and data file.

### Aseprite (and LibreSprite)

1. **File → Export Sprite Sheet** (`Ctrl+E`).
2. **Layout:** *Sheet type* = *Horizontal Strip* for one animation, or *By Rows* for a grid.
   With several tagged animations, *Split Tags* puts each tag on its own row.
3. **Sprite / Borders:** set *Border Padding* and *Spacing* (shape padding) to 0 or 1. Leave
   *Trim* off so every frame keeps the same size.
4. **Output:** tick *Output File* and name it `coin-sheet.png`. Tick *JSON Data* if your engine
   or code reads it (choose *Array* or *Hash*).
5. Click **Export**.

LibreSprite started as a fork of an older Aseprite, so it has the same **File → Export Sprite
Sheet** command with fewer options (sheet type, output PNG and JSON data). For a quick **scaled**
copy of a single image, Aseprite's **File → Export As** has a *Resize* field (200%, 400%…).

Aseprite also runs from the command line, which is handy once you have many files:

```bash
# one strip + JSON with frame rectangles and durations
aseprite -b coin.aseprite --sheet coin-sheet.png --sheet-type horizontal --data coin.json --format json-array

# the same strip scaled ×4 for previews
aseprite -b coin.aseprite --scale 4 --sheet coin-sheet-4x.png --sheet-type horizontal
```

### Pixelorama

1. **File → Export as…** (`Ctrl+Shift+E`) and choose the **Spritesheet** tab.
2. Pick *Frames* (all frames, or a tag), *Direction* (rows or columns) and how many *Lines* to
   wrap into. One line = a strip.
3. Set **Resize** to 100% for the game file (400% for a preview copy).
4. Choose a folder and file name, type **PNG**, then **Export**.

The **Animation** tab of the same dialog exports a GIF or APNG for sharing.

### This course's editor

Every animated `PixelEditor` in the course has **Sprite sheet 1×** and **Sprite sheet 4×**
buttons. They export a horizontal strip PNG with no padding, which is exactly what you need for
the module lab.

## JSON metadata

A sheet tells an engine **what the pixels are**; a small data file tells it **where the frames
are and how long each one lasts**. Aseprite's JSON (shortened) looks like this:

```json
{
  "frames": [
    { "filename": "coin 0.aseprite", "frame": { "x": 0,  "y": 0, "w": 8, "h": 8 }, "duration": 100 },
    { "filename": "coin 1.aseprite", "frame": { "x": 8,  "y": 0, "w": 8, "h": 8 }, "duration": 100 },
    { "filename": "coin 2.aseprite", "frame": { "x": 16, "y": 0, "w": 8, "h": 8 }, "duration": 100 },
    { "filename": "coin 3.aseprite", "frame": { "x": 24, "y": 0, "w": 8, "h": 8 }, "duration": 100 }
  ],
  "meta": {
    "image": "coin-sheet.png",
    "size": { "w": 32, "h": 8 },
    "frameTags": [ { "name": "spin", "from": 0, "to": 3, "direction": "forward" } ]
  }
}
```

You get per-frame **durations** (in milliseconds, so you can hold a frame longer), **tags** (named
animations such as `idle`, `walk`, `spin`) and exact rectangles even when frames are packed or
padded. Many engines and plugins can read this format directly. For a single strip with equal
timing you can skip the JSON and just tell the engine "4 frames, 8×8, 10 fps".

::: tip 🎮 In real games
Larger projects keep one source file per character with tags for every animation, then export
one sheet plus one JSON per character with a single command or script. Artists never hand-place
frames into a sheet; the tool does it, so the numbers are always right.
:::

## Naming and folders

A tidy export folder is part of the job. A simple convention:

| File | Meaning |
| --- | --- |
| `coin.aseprite` | Source with layers and tags |
| `coin-sheet.png` | Game export, 1×, strip |
| `coin.json` | Frame data (optional) |
| `coin-sheet-4x.png` / `coin-spin.gif` | Preview copies for sharing, never for the game |

Use lowercase, no spaces, and put the scale in the name of any scaled copy so nobody imports a
4× file into the game by mistake.

## ▶ Walkthrough

<PixelPlayer
  title="Packing four coin frames into a 2×2 sheet"
  :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b', w: '#f4f1e8' }"
  :steps="[
    { label: 'Empty sheet', rows: ['.................', '.................', '.................', '.................', '.................', '.................', '.................', '.................', '.................', '.................', '.................', '.................', '.................', '.................', '.................', '.................', '.................'], say: 'We have four coin frames, each eight by eight pixels. We will pack them into a two by two grid with one pixel of spacing, so the sheet is seventeen pixels square.' },
    { label: 'Frame 0 at 0,0', rows: ['..kkkk...........', '.kyyyyk..........', 'kywyyyok.........', 'kyyyyyok.........', 'kyyyyyok.........', 'kyyyyook.........', '.kyoook..........', '..kkkk...........', '.................', '.................', '.................', '.................', '.................', '.................', '.................', '.................', '.................'], say: 'The first frame goes in the top left cell, starting at x zero, y zero. This is the full face of the coin.' },
    { label: 'Frame 1 at 9,0', rows: ['..kkkk......kkk..', '.kyyyyk....kyyyk.', 'kywyyyok..kwyyyok', 'kyyyyyok..kyyyyok', 'kyyyyyok..kyyyyok', 'kyyyyook..kyyyook', '.kyoook....kyook.', '..kkkk......kkk..', '.................', '.................', '.................', '.................', '.................', '.................', '.................', '.................', '.................'], say: 'The second frame starts at x nine: eight pixels of frame plus one pixel of spacing. The coin is turning, so it gets narrower, but the cell stays eight wide.' },
    { label: 'Frame 2 at 0,9', rows: ['..kkkk......kkk..', '.kyyyyk....kyyyk.', 'kywyyyok..kwyyyok', 'kyyyyyok..kyyyyok', 'kyyyyyok..kyyyyok', 'kyyyyook..kyyyook', '.kyoook....kyook.', '..kkkk......kkk..', '.................', '...kk............', '..kyok...........', '..kyok...........', '..kyok...........', '..kyok...........', '..kyok...........', '..kyok...........', '...kk............'], say: 'The grid wraps to the second row at y nine. The edge-on frame is only four pixels wide, yet it sits centred in a full eight by eight cell.' },
    { label: 'Frame 3 at 9,9', rows: ['..kkkk......kkk..', '.kyyyyk....kyyyk.', 'kywyyyok..kwyyyok', 'kyyyyyok..kyyyyok', 'kyyyyyok..kyyyyok', 'kyyyyook..kyyyook', '.kyoook....kyook.', '..kkkk......kkk..', '.................', '...kk......kkk...', '..kyok....kyyyk..', '..kyok...kwyyyok.', '..kyok...kyyyyok.', '..kyok...kyyyyok.', '..kyok...kyyyook.', '..kyok....kyook..', '...kk......kkk...'], say: 'The last frame fills the bottom right cell. Four frames, one image, and every frame is exactly the same size.' },
    { label: 'Check the spacing', mark: [[8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 6], [8, 7], [0, 8], [1, 8], [2, 8], [3, 8], [4, 8], [5, 8], [6, 8], [7, 8]], say: 'The highlighted column and row are the spacing. They stay transparent, so if the engine samples one pixel too far, it finds nothing instead of a slice of the neighbouring frame.' },
    { label: 'Tell the engine', say: 'To play this, the engine needs four numbers: frame size eight by eight, spacing one, two columns, four frames. Frame N sits at column N mod two and row N divided by two.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="iW0ouhpJ8Hg" title="Aseprite - Spritesheet Exporting Rows by Tags" author="Joshua Robertson" />

Watch how tags become rows: that is the grid layout from this lesson, done automatically.

## Try it

Draw a 4-frame animation of anything simple: a blinking eye, a bobbing gem or a flickering
candle. Keep the object centred in the same spot on every frame. Then press **Sprite sheet 1×**
and open the PNG: it should be exactly four times as wide as one frame.

<PixelEditor :width="16" :height="16" palette="craft16" animate :fps="8" id="m13-l01-strip" title="Your first sprite strip" />

## Common pitfalls

::: warning Trimming frames one by one
"Trim" or "crop to content" on a single frame changes its size. The engine slices at fixed
intervals and everything after that frame is offset. Keep trim off for animation sheets, or use
JSON data that records the trimmed offsets.
:::

::: warning Exporting JPG or a flattened background
JPG adds smudges and kills transparency. Also check that you did not leave an opaque background
layer visible: export PNG, then open it on a dark and a light background to see what is really
transparent.
:::

::: warning Shipping the scaled copy to the game
A 4× sheet looks great in a post, but in the engine it is four times the memory and makes your
pixels inconsistent with the rest of the game. The game gets the 1× file; the engine does the
scaling (see the next lesson).
:::

::: warning Losing the source
If all you have left is `coin-sheet.png`, every change means editing a flattened image. Keep the
layered source file and treat exports as disposable.
:::

## Quiz

<Quiz :questions="[
  { q: 'A strip holds 6 frames of 16×16 with no padding. Where does frame 4 (counting from 0) start?', options: ['x = 48', 'x = 64', 'x = 80', 'x = 4'], answer: 1, explain: 'Frame N starts at N × frame width: 4 × 16 = 64.' },
  { q: 'Why should every frame in an animation sheet have the same size?', options: ['PNG files require it', 'The engine slices at fixed intervals, so a different size or offset makes the sprite jump', 'It makes the file smaller', 'GIF export fails otherwise'], answer: 1, explain: 'Slicing is simple arithmetic. If one frame is bigger or shifted, the pivot moves and the animation jitters.' },
  { q: 'Which format should you give a game engine?', options: ['JPG at maximum quality', 'GIF', 'PNG at 1×', 'PNG scaled ×4'], answer: 2, explain: 'PNG is lossless with full transparency. Keep it at 1× and let the engine scale it.' },
  { q: 'What does 1 px of spacing between frames prevent?', options: ['Bleeding: slivers of a neighbouring frame showing at the sprite edge', 'Color banding', 'Large file sizes', 'Onion skin ghosts'], answer: 0, explain: 'When an engine samples slightly outside a frame rectangle, empty spacing means it finds transparency instead of the next frame.' },
  { q: 'What does an Aseprite JSON data file add on top of the PNG?', options: ['Extra colors', 'Frame rectangles, per-frame durations and animation tags', 'A higher resolution copy', 'The layer structure of the source file'], answer: 1, explain: 'The JSON says where each frame is, how long it lasts and which frames belong to which named animation.' },
]" />

## Key takeaways

- A **sprite sheet** packs frames into one image: a **strip** for one animation, a **grid** for
  several.
- Every frame in an animation has the **same size and anchor**; never trim single frames.
- Add **1–2 px spacing** if you see bleeding; tell the engine about it.
- Keep the **layered source**; export flattened **PNG at 1×** for games, **GIF/MP4** for sharing,
  **never JPG**.
- **JSON metadata** adds rectangles, durations and tags so engines can play animations exactly as
  you timed them.
