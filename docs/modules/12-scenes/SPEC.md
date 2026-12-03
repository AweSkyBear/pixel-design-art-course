# SPEC — Module 12 · Perspective & Scenes

Parent spec: [../../SPEC.md](../../SPEC.md) (authoring guide, §6 module pages).
Palette for the module: `dusk24` (scenes), with role-letter figures recolored via different
`colors` objects for mood/time-of-day comparisons.

## Objectives

After this module a learner can:

1. Name and draw the main pixel-art projections (side view, top-down, three-quarter, isometric)
   and keep every object in a scene consistent with one of them.
2. Draw clean 2:1 isometric lines, diamond tiles that interlock, and a lit isometric cube; avoid
   the classic isometric mistakes.
3. Compose a scene with one focal point, off-centre placement, framing and three or four value
   groups, lit by one consistent light source (plus optional local lights).
4. Create depth with atmospheric perspective, use warm/cool color temperature, and change time of
   day and mood through palette swaps.

## Lessons — must cover

| Lesson | Must cover | Figures / components |
| --- | --- | --- |
| 01 Perspectives | Side view, top-down, three-quarter (RPG) view; comparison table incl. isometric; rules per view; one camera per scene checklist; choosing a view | Same crate+tree in three views; consistency Do/Avoid; PixelPlayer (3/4 crate); PixelEditor `m12-l01-views` |
| 02 Isometric | 2:1 line vs uneven; three line types; diamond tile and tiling offset; double outlines; iso cube construction; light table; details on faces; common mistakes | Line Do/Avoid; tile Do/Avoid; floor Do/Avoid; cube Do/Avoid; PixelPlayer (cube); PixelEditor `m12-l02-cube` |
| 03 Composition & lighting | Focal point and what attracts the eye; rule of thirds; framing; value grouping and squint test (greyscale); one light source; local lights; composition recipe | Focal Do/Avoid; framed vs unframed; greyscale value Do/Avoid; light-direction Do/Avoid; PixelPlayer (night scene); PixelEditor `m12-l03-scene` |
| 04 Atmosphere & mood | Atmospheric perspective; warm light / cool shadow; time of day (same pixels, four palettes); palette mood levers table | Mountains Do/Avoid; rock warm/cool vs muddy; day/sunset/night/eerie palette swaps; PixelPlayer (mountain depth); PixelEditor `m12-l04-depth` |

All lessons follow the template in `docs/SPEC.md` §3.

## Lab outline — "An isometric room" (120 min)

* `<PixelEditor :width="64" :height="64" palette="dusk24" id="m12-lab-iso-room">`.
* Steps: floor diamond (64×32), walls (≈24 px), shell values, window with sunset gradient, light
  patch on the floor, plank seams, ≥ 3 isometric box props back to front, outline the shell only,
  mood check.
* Reference solution: 64×64 `<PixelArt>` inside `::: details`.
* Self-review checklist, exercises (night, morning, character), stretch goals (modular pieces in
  Aseprite/LibreSprite/Pixelorama, second room, animated window).

## Videos (verified with `scripts/verify-videos.mjs`)

| Lesson | ID | Title — Channel |
| --- | --- | --- |
| 02 | `YN7X0NfxjPc` | Modular Isometric Pixel Art \| Tutorial — Brandon James Greer |
| 03 | `E93xbEKFY1E` | How to Draw Pixel Art Backgrounds — Pixel Vix |
| 04 | `BgPYNyIJ4s8` | Pixel Art Background Tutorial - (Aseprite) — Saultoons |
