# SPEC — Module 01: Pixels & Canvas

Parent spec: [../../SPEC.md](../../SPEC.md) (authoring guide, component props, style).

## Objectives

After this module a learner can:

1. Explain what separates deliberate pixel art from a pixelated (downscaled or filtered) image.
2. Pick a sensible canvas size (8, 16, 32, 64) for a subject and relate sprite size to a game's
   internal resolution and screen aspect ratio.
3. Scale and display pixel art correctly: whole-number (integer) scaling, nearest-neighbor
   filtering, and no mixed pixel sizes ("mixels").
4. Take a small sprite from empty canvas to finished piece using a repeatable order:
   silhouette → flat colors → shading → highlight → cleanup.
5. Produce a small, consistent set of 16×16 icons that share one palette.

## Lessons — must cover

| # | Lesson | Must cover | Figures / walkthrough |
| --- | --- | --- | --- |
| 01 | What makes it pixel art (exemplar, done) | Intent, constraint vs filter, placement / color / clusters, judging at 1× | Apple Do/Avoid, two faces, heart walkthrough |
| 02 | Canvas size & resolution | Common sizes 8/16/32/64 and what each can show; sprite size vs game internal resolution; screen aspect (16:9 → 320×180, 480×270, 640×360); square pixels; how size limits detail; picking the size first | Mushroom at 8 vs 16; sprite-on-screen Do/Avoid; consistent world scale; walkthrough: budgeting a 16×16 character |
| 03 | Scaling & displaying pixel art | Integer scaling (×2, ×3, ×4); nearest-neighbor vs bilinear; non-integer scaling makes uneven pixels; mixels (mixed pixel sizes) and why they look wrong; rotating/scaling sprites in the editor vs drawing a new version; export settings | Uneven ×1.5 vs ×2; blurry vs crisp; mixel scene Do/Avoid; rotated sword Do/Avoid; walkthrough: redrawing a rotated sprite by hand |
| 04 | Your first sprite, start to finish | The process: size & palette → silhouette → flat colors → shading → highlight → cleanup → judge at 1×; reading silhouettes; why order matters | Silhouette Do/Avoid; flat vs over-detailed; 8-step potion walkthrough (16×16) |

## Lab — a 16×16 icon set

* Goal: four 16×16 icons (heart, coin, key, potion) that look like one set.
* Editors: four `<PixelEditor :width="16" :height="16" palette="craft16" />`, one per icon, ids
  `m01-lab-heart`, `m01-lab-coin`, `m01-lab-key`, `m01-lab-potion`.
* Steps: pick shared rules (outline color, light direction, highlight color) → silhouettes for all
  four → flat colors → one shadow tone each → highlights → cleanup pass → judge the set side by side.
* Reference solution: the four icons as `<PixelArt>` inside `::: details`.
* Self-review checklist, exercises, stretch goals in Aseprite / LibreSprite / Pixelorama.
