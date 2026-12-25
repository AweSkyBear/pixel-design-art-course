# Cheat sheets

Numbers, templates and checklists to keep open while you draw. Every section links to the lesson
that explains the reasoning.

## Line slopes

A line looks straight in pixels when its **segments repeat evenly**. The cleanest slopes use
whole-number ratios: every step is the same length. → [Pixel-perfect lines](/modules/02-lines-shapes/01-pixel-perfect-lines)

| Ratio (across : up) | Angle | Pattern | Notes |
| --- | --- | --- | --- |
| 1:0 | 0° | one long run | Horizontal |
| 4:1 | ≈ 14.0° | runs of 4 | Very shallow; long floors and horizons |
| 3:1 | ≈ 18.4° | runs of 3 | Shallow slopes |
| 2:1 | ≈ 26.6° | runs of 2 | The isometric line; extremely clean |
| 3:2 | ≈ 33.7° | runs of 2, 1, 2, 1… | Acceptable: the *pattern* repeats evenly |
| 1:1 | 45° | single steps | Perfect diagonal |
| 1:2 | ≈ 63.4° | vertical runs of 2 | Steep version of 2:1 |
| 1:3 | ≈ 71.6° | vertical runs of 3 | Steep version of 3:1 |
| 0:1 | 90° | one long column | Vertical |

<div class="pixel-row">
<PixelArt caption="1:1, 45°" :colors="{ k: '#1a1423' }" :rows="['k.......', '.k......', '..k.....', '...k....', '....k...', '.....k..', '......k.', '.......k']" />
<PixelArt caption="2:1, runs of 2" :colors="{ k: '#1a1423' }" :rows="['kk......', '..kk....', '....kk..', '......kk']" />
<PixelArt caption="3:1, runs of 3" :colors="{ k: '#1a1423' }" :rows="['kkk......', '...kkk...', '......kkk']" />
<PixelArt caption="1:2, steep" :colors="{ k: '#1a1423' }" :rows="['k...', 'k...', '.k..', '.k..', '..k.', '..k.', '...k', '...k']" />
<PixelArt verdict="bad" caption="Runs of 3, 1, 2, 2: uneven steps read as a broken line." :colors="{ k: '#1a1423' }" :rows="['kkk.....', '...k....', '....kk..', '......kk']" />
</div>

For curves, let segment lengths **change gradually** (4, 3, 2, 1, 1, 2, 3, 4), never jump
(4, 1, 3). → [Curves & circles](/modules/02-lines-shapes/02-curves-circles)

## Small circle templates

At small sizes a circle is a careful arrangement of runs, mirrored in all four quadrants. Copy
these instead of using the ellipse tool, which often leaves doubles at small diameters.
→ [Curves & circles](/modules/02-lines-shapes/02-curves-circles)

<div class="pixel-row">
<PixelArt caption="Ø 4" :colors="{ k: '#1a1423' }" :rows="['.kk.', 'k..k', 'k..k', '.kk.']" />
<PixelArt caption="Ø 5" :colors="{ k: '#1a1423' }" :rows="['.kkk.', 'k...k', 'k...k', 'k...k', '.kkk.']" />
<PixelArt caption="Ø 6" :colors="{ k: '#1a1423' }" :rows="['.kkkk.', 'k....k', 'k....k', 'k....k', 'k....k', '.kkkk.']" />
<PixelArt caption="Ø 7" :colors="{ k: '#1a1423' }" :rows="['..kkk..', '.k...k.', 'k.....k', 'k.....k', 'k.....k', '.k...k.', '..kkk..']" />
<PixelArt caption="Ø 8" :colors="{ k: '#1a1423' }" :rows="['..kkkk..', '.k....k.', 'k......k', 'k......k', 'k......k', 'k......k', '.k....k.', '..kkkk..']" />
<PixelArt caption="Ø 10" :colors="{ k: '#1a1423' }" :rows="['...kkkk...', '.kk....kk.', '.k......k.', 'k........k', 'k........k', 'k........k', 'k........k', '.k......k.', '.kk....kk.', '...kkkk...']" />
<PixelArt caption="Ø 12" :colors="{ k: '#1a1423' }" :rows="['....kkkk....', '..kk....kk..', '.k........k.', '.k........k.', 'k..........k', 'k..........k', 'k..........k', 'k..........k', '.k........k.', '.k........k.', '..kk....kk..', '....kkkk....']" />
</div>

Rules of thumb: below about 6 px a circle is a rounded square; the top run and the side run are
equal; runs shrink toward the 45° point and grow again after it.

## Common sizes

| Thing | Typical sizes (px) | Read |
| --- | --- | --- |
| Small icon, item, pickup | 8×8, 12×12, **16×16** | [Items & icons](/modules/06-sprites/04-items-icons) |
| UI icon | 16×16, 24×24, 32×32 | [UI panels & HUDs](/modules/11-effects-ui/04-ui-panels-icons) |
| Character sprite | 16×16, 16×24, 24×32, **32×32**, 48×48, 64×64 | [Proportions](/modules/06-sprites/02-proportions-small-sprites) |
| Tile | 8×8, **16×16**, 32×32 | [Tile basics](/modules/10-tiles/01-tile-basics) |
| Isometric floor tile | 32×16, 64×32 (2:1) | [Isometric](/modules/12-scenes/02-isometric) |
| Pixel font glyph | 3×5, 5×7, 6×8, 8×8 | [Pixel fonts](/modules/11-effects-ui/03-pixel-fonts) |
| Classic monochrome handheld screen | 160×144 | [Canvas size](/modules/01-pixels-canvas/02-canvas-resolution) |
| Classic 8/16-bit console screen | 256×224, 256×240 | [Canvas size](/modules/01-pixels-canvas/02-canvas-resolution) |
| Modern 16:9 game screen | **320×180**, 384×216, 480×270, 640×360 | [Crisp on every screen](/modules/13-workflow/02-scaling-for-screens) |
| Classic 4:3 screen | 320×240 | [Canvas size](/modules/01-pixels-canvas/02-canvas-resolution) |

## Integer scale table

Pixel art stays crisp only when every art pixel becomes the **same whole number** of screen pixels.
The table gives the largest whole-number scale that fits each display, and the resulting image
size. "Exact" means it fills the screen with no borders. → [Scaling & display](/modules/01-pixels-canvas/03-scaling-display)

| Base resolution | 1280×720 | 1920×1080 | 2560×1440 | 3840×2160 | 1280×800 |
| --- | --- | --- | --- | --- | --- |
| **320×180** | ×4 exact | ×6 exact | ×8 exact | ×12 exact | ×4 → 1280×720 (bars top/bottom) |
| **384×216** | ×3 → 1152×648 | ×5 exact | ×6 → 2304×1296 | ×10 exact | ×3 → 1152×648 |
| **480×270** | ×2 → 960×540 | ×4 exact | ×5 → 2400×1350 | ×8 exact | ×2 → 960×540 |
| **640×360** | ×2 exact | ×3 exact | ×4 exact | ×6 exact | ×2 → 1280×720 (bars top/bottom) |
| **320×240** (4:3) | ×3 → 960×720 | ×4 → 1280×960 | ×6 → 1920×1440 | ×9 → 2880×2160 | ×3 → 960×720 |

Formula: `scale = floor(min(screenWidth / baseWidth, screenHeight / baseHeight))`. Fill the leftover
border with a solid color or a frame, or render a slightly larger base resolution and crop.
→ [Crisp on every screen](/modules/13-workflow/02-scaling-for-screens)

## Animation timing

| fps | ms per frame | Feels like |
| --- | --- | --- |
| 4 | 250 | Slow idles, blinking lights |
| 6 | ≈ 167 | Breathing idles, slow loops |
| 8 | 125 | Classic sprite animation, the course default |
| 10 | 100 | Walks, coins, fire |
| 12 | ≈ 83 | Smooth walks and runs |
| 15 | ≈ 67 | Fast effects, explosions |
| 24 | ≈ 42 | Film rate; rarely needed for sprites |

`ms per frame = 1000 / fps`. A **hold** of *n* means the frame stays for *n* ticks: at 8 fps, a hold
of 3 is 375 ms. → [Frames & timing](/modules/08-animation/01-frames-timing)

| Animation | Frames | Typical timing |
| --- | --- | --- |
| Blink | 2 | Closed ~100 ms, open 2–4 s, vary it |
| Idle | 2–4 | 150–250 ms per frame |
| Walk | 4–8 | 8–12 fps; contact and passing poses |
| Run | 6–8 | 10–14 fps; one frame with both feet off the ground |
| Jump | 3–5 | Short crouch, hold the apex, fast landing |
| Attack | 3–6 | Long anticipation, 1–2 fast frames (smear), slower recovery |
| Explosion | 6–10 | 12–15 fps, frames get longer as it fades |

More: [Animation principles](/modules/08-animation/02-principles) ·
[Walk cycle](/modules/09-character-animation/01-walk-cycle) ·
[Attacks & smears](/modules/09-character-animation/03-attacks-smears)

## Scenes and loops (advanced)

A cycle fits a loop only if it divides it exactly. Useful master loops at 12 fps:

| Master loop | Seconds | Cycles that fit |
| --- | --- | --- |
| 96 ticks | 8 | 2, 3, 4, 6, 8, 12, 16, 24, 32, 48 |
| 144 ticks | 12 | 2, 3, 4, 6, 8, 9, 12, 16, 18, 24, 36, 48, 72 |
| 192 ticks | 16 | 2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 64, 96 |
| 240 ticks | 20 | 2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20, 24, 30, 40, 48, 60, 80, 120 |

| Rule | In short |
| --- | --- |
| Depth | Farther = paler, less contrast, fewer values, slower |
| Size and speed | Big things move slowly, small things quickly |
| Followers | Capes, hair and lanterns start 1–3 ticks after what they hang on |
| Impact | Anticipation long, contact 1–2 ticks, then hold, then recover |
| Flashes | Never more than three full-screen flashes per second |

→ [Ambient loops](/modules/16-living-worlds/01-ambient-loops) ·
[Secondary motion](/modules/17-advanced-animation/01-secondary-motion) ·
[Screen effects](/modules/18-cinematic-vfx/04-screen-effects)

## Shading checklist

- ☐ **One light source**, decided before you shade, and consistent across all assets.
      → [Light & form](/modules/04-shading/01-light-and-form)
- ☐ Shading follows the **form** (sphere, cube, cylinder), not the outline.
      → [Shading primitives](/modules/04-shading/02-shading-primitives)
- ☐ **No pillow shading**: the darkest values are on the side away from the light, not all around
      the edge. → [Pillow shading & banding](/modules/04-shading/03-pillow-shading-banding)
- ☐ **No banding**: ramp steps do not run parallel to the outline or to each other in stripes.
- ☐ Ramps **hue-shift** (shadows cooler, lights warmer, or a deliberate variant).
      → [Color ramps](/modules/03-color/03-color-ramps)
- ☐ **Cast shadow** and **contact shadow** where the object meets the ground.
      → [Shadows & reflected light](/modules/04-shading/04-shadows-reflected-light)
- ☐ Optional **reflected light** is darker than any lit area.
- ☐ Highlights are **few and small**; specular only on shiny materials.
- ☐ It still **reads in greyscale** and **at 1×**.

## Anti-aliasing checklist

- ☐ Shapes and lines are clean **before** you add AA. → [Manual anti-aliasing](/modules/05-aa-dithering/01-anti-aliasing)
- ☐ AA pixels sit in the **inner corners of jaggies**, with in-between values.
- ☐ Longer segments get **longer AA runs**; single-pixel steps get one AA pixel or none.
- ☐ **No AA on the outer edge** of sprites that will sit on unknown backgrounds.
- ☐ AA does not make the edge look **blurry** at 1×; when in doubt, use less.
- ☐ Interior lines and **sel-out** handle form edges. → [Sel-out](/modules/05-aa-dithering/02-selective-outlining)
- ☐ No new colors added just for AA: reuse ramp colors. → [Clusters & noise](/modules/05-aa-dithering/03-clusters-noise)

## Editor shortcuts

The built-in canvas uses the same letters as Aseprite and LibreSprite for the core tools.

| Action | Built-in canvas | Aseprite / LibreSprite |
| --- | --- | --- |
| Pencil | <kbd>B</kbd> | <kbd>B</kbd> |
| Eraser | <kbd>E</kbd> (or right-click) | <kbd>E</kbd> |
| Fill bucket | <kbd>G</kbd> | <kbd>G</kbd> |
| Eyedropper | <kbd>I</kbd> | <kbd>I</kbd> (or hold <kbd>Alt</kbd> while drawing) |
| Line | <kbd>L</kbd> | <kbd>L</kbd> |
| Rectangular selection | — | <kbd>M</kbd> |
| Move | — | <kbd>V</kbd> |
| Mirror / symmetry | <kbd>M</kbd> | toolbar button |
| Toggle grid | <kbd>#</kbd> | View menu |
| Swap primary / secondary color | — | <kbd>X</kbd> |
| Straight line from last point | — | <kbd>Shift</kbd>+click with the pencil |
| Pan | page scroll | hold <kbd>Space</kbd> and drag |
| Undo / redo | <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Y</kbd> | <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Y</kbd> |
| Save | autosaves | <kbd>Ctrl</kbd>+<kbd>S</kbd> |

On macOS use <kbd>Cmd</kbd> instead of <kbd>Ctrl</kbd>. **Pixelorama** uses its own defaults: it lets
you assign one tool to the left mouse button and another to the right, and you can see and rebind
every shortcut in its preferences. Every editor's full list can be changed, so set the six core
actions (pencil, eraser, fill, eyedropper, undo, redo) to the same keys everywhere you work.
→ [Set up your tools](/start/setup)

## Export settings by engine

General rules for every target: export **PNG at 1×**, keep transparency, never JPEG, keep a
consistent cell size in sprite sheets, and let the engine do the scaling with **nearest-neighbor**
filtering. → [Sprite sheets & export](/modules/13-workflow/01-sprite-sheets-export)

| Target | Settings |
| --- | --- |
| **Godot 4** | Project Settings → Rendering → Textures → Canvas Textures → **Default Texture Filter: Nearest**. Display → Window → Stretch: **Mode** `viewport` (or `canvas_items`) and, in Godot 4.2+, **Scale Mode** `integer`. Set the viewport size to your base resolution (for example 320×180). Consider Rendering → 2D → **Snap 2D Transforms to Pixel**. |
| **Unity** | Sprite import: **Pixels Per Unit** = your tile size (e.g. 16), **Filter Mode: Point (no filter)**, **Compression: None**, mipmaps off. Sprite Mode *Multiple* and slice sheets by cell size in the Sprite Editor. Add the **Pixel Perfect Camera** component with the same pixels-per-unit and your reference resolution. |
| **GameMaker** | Game Options → Graphics: turn off **Interpolate colours between pixels**. Size the camera/viewport to your base resolution and scale by whole numbers. |
| **Web (HTML canvas / CSS)** | Draw with `ctx.imageSmoothingEnabled = false`; scale images or the canvas with CSS `image-rendering: pixelated`; size the canvas to an integer multiple of your base resolution. |
| **Sharing online** | Upscale a copy by ×4 to ×10 with nearest neighbor before posting, because many sites blur small images when they enlarge them. Use PNG or GIF. |

More: [Pixel art in Godot, Unity & the web](/modules/13-workflow/03-game-engines) ·
[Sharing & portfolio](/modules/13-workflow/04-sharing-portfolio)
