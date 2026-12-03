# SPEC — Module 03: Color & Palettes

Parent: [../../SPEC.md](../../SPEC.md) (authoring guide). Not published.

## Objectives

After this module a learner can:

1. Describe any color by **hue, saturation and value** and change one without the others.
2. Judge a sprite by **value first**: run a greyscale check, fix figure/ground contrast, keep a
   readable value range.
3. Build a **3–6 color ramp** with hue shifting (warm highlights, cool shadows) and saturation
   that peaks in the midtones.
4. Explain why small palettes (4–32 colors) make work coherent, share ramps between materials and
   palette-swap a sprite.
5. Build a palette from scratch, test it on sprites, prune it, and use/credit community palettes
   (Lospec) correctly.

## Lessons — must cover

| Lesson | Must cover | Walkthrough |
| --- | --- | --- |
| 01 Hue, saturation & value | The three dimensions; hue wheel, saturation as intensity, value as light/dark; HSV/HSB sliders in editors; value carries form, hue carries identity; over-saturation (Do/Avoid) | Coloring a slime: fill, eyes, shadow, light, highlight |
| 02 Value first | Greyscale check (desaturate layer / grey palette); figure/ground contrast; value range and grouping (3–5 values); same-value-different-hue trap (Do/Avoid); squint test | Paint a mushroom in greys, then map values to color |
| 03 Color ramps & hue shifting | What a ramp is; 3–6 steps; even value spacing; hue shift toward warm light / cool shadow; saturation peaks in midtones; straight vs shifted ramp (Do/Avoid swatches + spheres) | Build a 5-step green ramp on a sphere |
| 04 Why limited palettes work | 4–32 colors; coherence; near-duplicate colors as noise (Do/Avoid); shared ramps across materials; palette swapping for variants; hardware history briefly | Reduce a noisy 9-color slime to 4 colors |
| 05 Building a palette | Process: roles → key hues → ramps → connect (shared darks/lights) → greys/neutrals → test → prune; test sprites; Lospec: find, credit, respect license | Build a 4-ramp palette as swatch blocks |

## Lab — your own 16-color palette

* Editor: `<PixelEditor :width="32" :height="32" palette="ramp8" id="m03-lab-palette" />`; learners
  add colors with **+**.
* Steps: pick a theme → 3 key hues → build 3 ramps (4–5 steps) → connect darks and lights →
  add 1–2 neutrals → paint the test swatch strip → paint a test sprite (slime / potion) →
  greyscale check → prune to 16.
* Reference solution: a 16-color palette (`PaletteSwatch`) and a test sprite (`PixelArt`).
* Checklist, exercises (palette swap, 8-color version), stretch goals (Aseprite/LibreSprite/
  Pixelorama palette files, `.gpl` export), recap.
