# SPEC — Module 11 · Effects & UI

Parent spec: [../../SPEC.md](../../SPEC.md) (authoring guide, §6 module pages).

## Objectives

After this module a learner can:

1. Describe the three phases of an effect (burst, peak, dissipation) and time them "fast in, slow
   out" using holds.
2. Build effects with a bright core and dark edges using a hue-shifted ramp, and fake additive
   light with a fixed palette (reserved bright values, saturated stepped halos, dark backgrounds).
3. Animate fire (loop), smoke (loop), a water splash (one-shot), sparkles and a magic circle.
4. Design original, readable pixel glyphs at 3×5 and 5×7 with consistent metrics, proportional
   spacing and kerning, and keep text readable over game art.
5. Build 9-slice panels, button states, health bars and a consistent HUD icon set that matches
   the game art.

## Lessons — must cover

| Lesson | Must cover | Figures / components |
| --- | --- | --- |
| 01 VFX basics | Burst/peak/dissipation; fast-in slow-out timing with holds; frame-count table; bright core dark edges; additive feel without blending; shape language and breaking the circle; dissipation techniques | Phase triptych; Do/Avoid PixelAnim pair (holds vs even); hit-spark PixelAnim; core/edge Do/Avoid; glow Do/Avoid; circle Do/Avoid; PixelPlayer (peak frame); PixelEditor `m11-l01-puff` (animate) |
| 02 Fire, water, smoke & magic | Teardrop fire with heat at the base, 4-frame loop with still base; smoke lobes, no outline, staggered puffs; splash crown/arcs/ripple with gravity; sparkle with pause; magic circle with still rings and moving runes | Fire Do/Avoid; fire, smoke, splash, sparkle, magic-circle PixelAnims; smoke Do/Avoid; PixelPlayer (fire frame); PixelEditor `m11-l02-torch` (animate) |
| 03 Pixel fonts | 3×5 vs 5×7; proportional widths; cap height, x-height, baseline, descender; ambiguity (O/0, I/1); stroke width, counters, no AA; proportional spacing and kerning; outline/shadow over busy art; original letterforms | Original 3×5 sheet; anatomy figure; ambiguity Do/Avoid; mono vs proportional; kerning pair; busy-background Do/Avoid; PixelPlayer (GO!); PixelEditor `m11-l03-happy` |
| 04 UI panels & icons | Panel layers; 9-slice (corners, edges, centre) vs fractional scaling; button states table and figures; health-bar anatomy; icon families; consistency with game art | Source panel; exploded slices; 9-slice Do/Avoid; four button states; bar Do/Avoid on green; icon set Do/Avoid; PixelPlayer (health bar); PixelEditor `m11-l04-hud` |

All lessons follow the template in `docs/SPEC.md` §3 (Why it matters → concepts → ▶ Walkthrough →
optional 🎬 Watch → Try it → Common pitfalls → Quiz → Key takeaways). VFX lessons include
`<PixelAnim>` with `hold` timing, frames ≤ 24×24 on a dark background.

## Lab outline — "An explosion and a HUD" (90 min)

* Part 1: `<PixelEditor :width="24" :height="24" animate id="m11-lab-explosion">` — dark stage,
  peak first, burst frames, cooling, smoke, debris arcs, holds, judge at 1×.
* Part 2: `<PixelEditor :width="64" :height="16" id="m11-lab-hud">` — panel, health icon, segmented
  bar, coin icon, 3×5 counter with drop shadow, consistency pass.
* Reference solutions: a 10-frame `<PixelAnim>` explosion and a 64×16 `<PixelArt>` HUD strip inside
  `::: details`.
* Self-review checklist, exercises (magic recolor, damage flash, button states), stretch goals
  (frame durations in Aseprite/LibreSprite/Pixelorama, 9-slice test, full digit set).

## Videos (verified with `scripts/verify-videos.mjs`)

| Lesson | ID | Title — Channel |
| --- | --- | --- |
| 01 | `OmkSCJz0ICU` | [PixelArt] Explosion Effect Tutorial — Learn GameDev |
| 02 | `LFW9p-34y5M` | The Best Way to Create Fire for Beginners (Aseprite Tutorial) — Pixel Principles |
| 03 | `v79XJNYMQuY` | How to Make a Pixelart Font! \| Pixelart Tutorials — CG Smoothie |
| 04 | `r_yjgSZ9i7s` | How to make Pixel Art Buttons! — Pixel Overload |
