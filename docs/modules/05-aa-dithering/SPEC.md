# SPEC — Module 05 · Anti-aliasing, Clusters & Dithering

Parent spec: [../../SPEC.md](../../SPEC.md). Slugs and titles come from `docs/.vitepress/course.ts`.

## Objectives

After this module a learner can:

1. Apply manual anti-aliasing to curves and slopes with one or two in-between tones, after fixing the line.
2. Choose between outer and interior AA based on whether the background is known.
3. Convert an ink outline into selective outlining and draw interior lines with dark shades.
4. Identify and fix orphan pixels, noise and banding; shape solid, tapered, meaningful clusters.
5. Use ordered and texture dithering, and explain when dithering hurts (small/animated sprites, non-integer scaling, compression, far-apart values).

## Lessons — must cover

| Lesson | Must cover | Walkthrough | Editor id |
| --- | --- | --- | --- |
| 01-anti-aliasing | What AA does; outer vs inner corners; fix line first; 0/1/2/3+ tones table; AA run shorter than segment; halos on unknown backgrounds, interior AA; when not to AA (1:1 lines, tiny sprites, 1-bit, UI, non-integer scaling) | AA a 12×12 circle in 7 steps | `m05-l01-aa` |
| 02-selective-outlining | Full outline vs sel-out; how to pick each outline pixel (table); lit-side lighter outline and its background risk; ground contact stays dark; interior lines with dark shades / cast shadows | Convert a slime from ink outline to sel-out (8 steps) | `m05-l02-selout` |
| 03-clusters-noise | Definition of cluster; noise vs clusters; orphan pixels and when to keep them; banding vs clusters; solid/tapered/meaningful clusters; cleanup pass | Clean a noisy rock (7 steps) | `m05-l03-clusters` |
| 04-dithering | Ordered patterns 25/50/75%; close values; dithered vs hard-step gradients; texture dithering; restraint: small sprites, animation, non-integer scaling/moiré, JPEG/video compression, high-contrast pairs | Dither a three-color sky (7 steps) | `m05-l04-dither` |

Videos (verified with `scripts/verify-videos.mjs`): `h63_OZ5ZuuI` (lesson 01), `N9q7372fbsQ` (lesson 04).

## Lab outline — Polish a rough sprite (`m05-lab-polish`, 24×24, craft16)

1. Show the rough potion (PixelArt) with hidden problem list (jaggies, doubles, noise, banding, heavy outline, no AA).
2. Copy it into the editor.
3. Decide light (top left).
4. Fix silhouette steps → remove doubles → rebuild liquid as clusters → calm glass highlight.
5. Sel-out on lit side; keep ink at bottom/right.
6. Interior AA on the lower curve, no outer AA.
7. Cleanup pass at 1×.
8. Reference solution in `::: details`, checklist, exercises (background test, color swap), stretch goals (redo in Aseprite/LibreSprite/Pixelorama), recap.
