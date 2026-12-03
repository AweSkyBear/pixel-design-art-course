# SPEC — Module 13 · Workflow, Export & Engines

Parent: [../../SPEC.md](../../SPEC.md). Not published (excluded by `srcExclude`).

## Objectives

After this module a learner can:

1. Pack animation frames into strips and grids with a consistent frame size, anchor and optional
   spacing, and explain how an engine slices them.
2. Keep a layered source file and export flattened, transparent PNGs; choose PNG / GIF / never JPG.
3. Export sprite sheets (and JSON data) from Aseprite, LibreSprite, Pixelorama and the course editor.
4. Pick an internal resolution, scale by whole numbers, and handle odd screens with letterboxing.
5. Display pixel art crisply on the web (`image-rendering: pixelated`, whole-number CSS sizes) and
   prepare ×4/×8 nearest-neighbour uploads for social media.
6. Configure Godot 4, Unity and an HTML canvas for nearest filtering, no compression, integer
   scaling and pixel snapping.
7. Present work well, credit palettes and resources, ask for and give useful critique, curate a
   portfolio.

## Lessons — must cover

| Lesson | Must cover | Walkthrough (PixelPlayer) | Editor id |
| --- | --- | --- | --- |
| `01-sprite-sheets-export` | strip / grid / packed; frame arithmetic; consistent frame size & anchor (do/avoid); spacing & border padding vs bleeding; layers in source vs flattened export; PNG/GIF/WebP/JPG table + JPG do/avoid; Aseprite + LibreSprite + Pixelorama + course editor export steps; Aseprite CLI; JSON metadata example (frames, duration, frameTags); naming | 4 coin frames packed into a 2×2 grid with 1 px spacing (17×17) | `m13-l01-strip` |
| `02-scaling-for-screens` | integer vs fractional scaling (checker figure); internal resolution table (320×180, 384×216, 480×270, 640×360 vs 720p/1080p/1440p/4K); odd screens (1366×768, 1280×800, ultrawide) + floor formula; letterbox vs stretch figure; device pixel ratio; CSS `image-rendering: pixelated`; canvas `fit()`; social upscaling ×4/×8 table + tool steps | mushroom ×1, ×2, ×3, ×2.5 (uneven), back to ×3 | `m13-l02-scale` |
| `03-game-engines` | the four switches table (filter, compression, scale, snap); Godot 4: Default Texture Filter Nearest, viewport size + overrides, stretch mode viewport / canvas_items, aspect keep, scale mode integer, snap 2D transforms, import dock (Lossless, no mipmaps, presets), `project.godot` snippet, Sprite2D hframes script, AnimatedSprite2D; Unity: Texture Type Sprite, PPU, Filter Point, Compression None, mipmaps off, Sprite Editor grid slicing, AssetPostprocessor script, Pixel Perfect Camera (URP + package); HTML canvas with `imageSmoothingEnabled` and rounding; snapping & camera shimmer | coin on a 24×14 game screen: place, linear blur, nearest, half-pixel wobble, snap | `m13-l03-engine-test` |
| `04-sharing-portfolio` | presentation: integer scale, calm background (do/avoid), margin, context; background table; animations, process, alt text; crediting table; references vs studies; critique request template; receiving & giving critique; portfolio curation (6–12 pieces, lead with best, range, consistency, cut, update) | building a presentation card: transparency, background, shadow, palette strip | `m13-l04-card` |

Videos (verified): `iW0ouhpJ8Hg` (lesson 01), `THUJehSuWa0` (lesson 02), `0bgux-JWnRQ` (lesson 03).

## Lab outline — Ship a sprite sheet (`lab.md`)

- Goal: a 4-frame 16×16 coin/gem spin → `m13-lab-coin-sheet-1x.png` (64×16) and
  `m13-lab-coin-sheet-4x.png` (256×64), optionally playing in an HTML page or Godot.
- Editor: `<PixelEditor :width="16" :height="16" animate id="m13-lab-coin" />`.
- Steps: full face → three-quarter → edge → three-quarter; test loop (hopping, pulsing, muddy
  emblem); export 1× and 4×; optional HTML snippet (64×64 canvas at 256 px CSS); optional Godot
  AnimatedSprite2D steps.
- Reference solution: `PixelAnim` of the 4 frames + `PixelArt` of the 64×16 strip.
- Checklist, exercises (pause frame, gem recolor, shine sweep), stretch goals (desktop tool +
  JSON, spacing-aware frame maths, `fit()`, presentation card).
