# SPEC — Module 08: Animation Fundamentals

Parent: [../../SPEC.md](../../SPEC.md) (authoring guide, §6 module pages).

## Objectives

By the end of the module a learner can:

1. Explain frames, frame rate (fps), ticks and **holds**, and plan an animation with a timing chart.
2. Make motion **smooth** or **snappy** with timing alone; animate on ones and on twos; use spacing
   to show speed.
3. Apply **squash and stretch, anticipation, follow-through/overlap, arcs and ease in/out** at pixel
   scale (exaggerate, simplify, hold).
4. Build a 2–4 frame **idle** with planted feet, about one pixel of travel, uneven holds and
   secondary motion.
5. Work **pose to pose** (keys → breakdowns → in-betweens) with **onion skinning** in Aseprite,
   LibreSprite, Pixelorama and the course editor.

## Lessons — must cover

| Lesson | Must cover | Figures / components |
| --- | --- | --- |
| 01 Frames, timing & frame rate | fps table; ticks and holds; smooth vs snappy; on ones vs twos; spacing; timing chart; per-frame duration in tools vs duplicating in PixelEditor | PixelAnim pairs: 4 vs 12 fps slide; even vs held blink; smooth vs snappy; ones vs twos. PixelPlayer: blink frames (6 steps). Editor `m08-l01-blink` (animate) |
| 02 Principles | Squash and stretch (volume, exaggerate, materials); anticipation (timing, players vs enemies); follow-through and overlap; arcs (check with onion skin); ease in/out and the 1 px limit (hold instead, shape instead); summary table | PixelAnim pairs: rigid vs squash ball; jump without vs with anticipation; antenna follow-through. PixelArt pair: V path vs arc. PixelPlayer: bounce keys with ghosts (6 steps). Editor `m08-l02-bounce` 16×24 |
| 03 Idle animation | Why idles matter; breathing as 1 px; slime breathing; planted feet; amount and speed table; secondary motion table (4 frames from 2 poses); extra idle details, fidgets; boiling | PixelAnim: slime breathing; whole-sprite vs planted-feet bob; idle with lagging scarf. PixelPlayer: building the idle (8 steps). Editor `m08-l03-idle` 16×24 |
| 04 Onion-skin workflow | Straight ahead vs pose to pose; key/breakdown/in-between table; spacing in-betweens; onion skinning purpose and tool table (Aseprite, LibreSprite, Pixelorama, PixelEditor, PixelAnim); six-step workflow; when straight ahead is better | PixelAnim pair: eased vs evenly spaced pendulum. PixelPlayer: pendulum keys, breakdown, in-betweens shown as ghosts (7 steps). Editor `m08-l04-pendulum` 24×16 |

All PixelAnim frames ≤ 24×24, 2–8 frames, timing via `{ rows, hold }`. Animation data is generated
from simple shapes so frames stay pixel-consistent (no boiling).

## Lab outline — bouncing ball & breathing idle

* Two 32×32 animate editors: `m08-lab-bounce` (12 fps) and `m08-lab-idle` (8 fps), craft16.
* Part 1: ground + keys (top, contact) → stretch breakdown → ease frame near top → reverse to loop →
  holds by duplicating → watch 10 loops.
* Part 2: base pose with one loose part → 2-frame breath with planted feet → 4 frames with lagging
  loose part, holds 5/2/5/2.
* Reference solution: squash-and-stretch ball and scarf idle PixelAnims in `::: details`.
* Checklist, exercises (heavy vs soft balls, bounce forward, blink, mood swap), stretch goals
  (real frame durations and export in Aseprite/LibreSprite/Pixelorama, ball shadow, fidget idle).

## Videos

* L01: `5S2-dGYg5RE` — "How to Animate Pixel Art: Timing & Spacing (Beginner Tutorial)" (Urzan Prod).
* L02: `Pww2ZTxurzw` — "Animation Concepts - Squash and Stretch with Aseprite Pixel Art" (Maxwell Vador).
* L03: none.
* L04: `i_hrBtq-njI` — "Make Pixel Art MOVE! (Easy Tutorial for Beginners)" (Robinson Pixels).
