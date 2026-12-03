# SPEC — Module 02: Lines & Shapes

Parent spec: [../../SPEC.md](../../SPEC.md) (authoring guide, component props, style).

## Objectives

After this module a learner can:

1. Draw straight lines at clean slopes (1:1, 2:1, 3:1, 1:2 and repeating patterns) with consistent
   segment lengths, and explain why inconsistent segments look broken.
2. Build curves and circles from segments whose lengths change smoothly (for example 1-1-2-3 … 3-2-1-1)
   and reuse proven small-circle templates.
3. Recognize and fix jaggies, doubles (L-corners) and orphan pixels, and use pixel-perfect mode.
4. Choose an outline weight and color (black vs dark colored), use inner lines sparingly, and use
   outlines for readability against busy backgrounds.
5. Produce a clean 32×32 shapes sheet: slope fan, circles, a triangle, a rounded box and a shaded ball.

## Lessons — must cover

| # | Lesson | Must cover | Figures / walkthrough |
| --- | --- | --- | --- |
| 01 | Pixel-perfect lines & slopes | Lines as runs of pixels; slopes as ratios 1:1, 2:1, 3:1, 1:2 (steep); consistent segment lengths; repeating patterns (2-1-2-1) as valid in-between angles; how line tools (Bresenham) choose pixels; shift-click line tools | Slope family; consistent vs broken; patterned vs random; walkthrough: house with 2:1 roof |
| 02 | Curves & circles | Curves = runs that grow/shrink smoothly (1-1-2-3 / 3-2-1-1); symmetry; no sudden jumps; circle templates for 4–16 px; why ellipse tools need checking; arcs | Bowl Do/Avoid; arc Do/Avoid; template strip 4/6/8/10/12/16; lumpy vs clean circle; walkthrough: 16 px ball from flats → corners → connectors → fill → shade |
| 03 | Jaggies, doubles & orphan pixels | Definitions; jaggies in lines and curves; doubles/L-corners from freehand strokes; pixel-perfect mode (Aseprite, Pixelorama); orphan pixels in shading; when thick/double lines are intentional | Doubles Do/Avoid; jaggy line Do/Avoid; orphan ball Do/Avoid; walkthrough: cleaning a freehand hill stroke |
| 04 | Outlines that hold a shape | Outline weight (1 px vs 2 px at small sizes); black vs dark colored outlines; inner lines (soft vs hard); outlines for readability on busy backgrounds; preview of sel-out (Module 05) | Slime 1 px vs 2 px; black vs colored; pumpkin ribs; slime on grass; walkthrough: outlining a slime |

## Lab — a clean shapes sheet (32×32)

* Editor: `<PixelEditor :width="32" :height="32" palette="craft16" id="m02-lab-shapes" />`.
* Steps: slope fan (1:1, 2:1, 3:1, 1:2 from one origin) → two or three circles from templates →
  triangle roof with 2:1 sides → rounded rectangle → shaded 16 px ball → cleanup pass (doubles,
  jaggies, orphans) → review.
* Reference solution `<PixelArt>` 32×32 inside `::: details`, checklist, exercises, stretch goals.
