# SPEC — Module 07: Textures & materials

Parent: [../../SPEC.md](../../SPEC.md) (authoring guide, §6 module pages).

## Objectives

By the end of the module a learner can:

1. Explain the difference between **texture** (clustered, meaningful marks) and **noise**
   (scattered single pixels), and fix noisy texture by subtraction.
2. Place texture so it **follows form and light**, with appropriate **scale**, **density** and
   rest areas, judged at 1×.
3. Render **polished metal** (environment reflection, hard bands, specular), **glass**
   (see-through background, refraction shift, light rim, streak) and **cut gems** (facets, inner glow).
4. Render **wood** (broken, flowing grain, knots), **stone** (big/medium/small clusters, cracks,
   contact shadows) and **ground** (quiet dirt, pebbles, sand ripples).
5. Render **foliage, hair and cloth** as clumps, locks and folds from tension points.

## Lessons — must cover

| Lesson | Must cover | Figures / components |
| --- | --- | --- |
| 01 Texture principles | Suggest don't draw; rest areas; texture vs noise (clusters, dark+light pairs); texture follows form and light; density and scale; material = value range + edge hardness first | Do/Avoid: noisy vs textured stone block; flat vs curved stripe on a ball; tiny vs large bricks. PixelPlayer: texturing a stone block (7 steps). Editor `m07-l01-stone` 16×16 |
| 02 Metal, glass & gems | Metal as environment mirror, full value range, hard bands, metal hue variants; specular rules; glass: background inside, tint, refraction shift, light rims, streak; colored liquid; gems: facets, inner glow; comparison table | Do/Avoid: pillow vs chrome ball; soft vs polished bar; opaque vs transparent jar; pillow vs faceted gem. PixelPlayer: ruby (8 steps). Editor `m07-l02-shiny` |
| 03 Wood, stone & ground | Grain: broken dashes, varied spacing, knots, close in value; end grain; rock groups: big/medium/small, overlap, shared light, contact shadow, faceted outlines; cracks and chips; ground stays quiet: dirt, sand, mud, tiling note | Do/Avoid: ruled vs flowing plank; egg-carton vs natural rock cluster; noisy vs calm dirt; sand figure. PixelPlayer: wooden crate (8 steps). Editor `m07-l03-rocks` |
| 04 Foliage, hair & cloth | Clumps not strands; workflow silhouette → clumps → shading → edge hints; foliage clumps and hue-shifted shadows; hair locks, highlight band, tapered ends; cloth folds from tension points, fabric types, hems | Do/Avoid: noise vs clumped canopy; strands vs locks; random vs pinned folds. PixelPlayer: bush from clumps (6 steps). Editor `m07-l04-clumps` |

## Lab outline — material swatch sheet

* Canvas 64×16 (`m07-lab-swatches`), craft16, 60–90 min.
* Steps: identical ball silhouette ×4 → fix light (top-left) → metal → glass (paint background first)
  → wood → stone → compare at 1×.
* Reference solution: four 16×16 balls (metal, glass, wood, stone) in `::: details`.
* Checklist, exercises (gold/copper, gem cell, foliage ball, crate row), stretch goals
  (layer-per-step in Aseprite/LibreSprite/Pixelorama, cloth ball, project reference card).

## Videos

* L01: `nbGROzxIv6k` — "8 Pixel Art Textures - Tutorial" (TutsByKai).
* L02: `Kcpsnm_e7yM` — "How to draw METAL in Pixel Art" (Mislav | 1 Bit Studio).
* L03: `STg1P7sEfEw` — "Pixel Art Wood Texture Tutorial" (Mislav | 1 Bit Studio).
* L04: none.
