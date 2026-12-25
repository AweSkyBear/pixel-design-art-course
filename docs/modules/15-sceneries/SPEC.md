# SPEC — Module 15 · Grand Sceneries

Parent spec: [../../SPEC.md](../../SPEC.md) (§3 lesson template, §6 module pages, §7 advanced modules).
Scenes: [../../.vitepress/scenes/SPEC.md](../../.vitepress/scenes/SPEC.md). Shared drawing helpers: `_sceneries.ts`.

## Objectives

After this module a learner can:

1. Plan a large scene with thumbnails, a three-value composition, a focal point, frames and scale cues, and block it in
   from back to front.
2. Paint skies without banding, cumulus and stratus clouds from clusters, light rays and an aurora.
3. Build mountains from ridges, forests from masses, and depth from many planes with camera factors.
4. Paint and loop still, rippling and falling water, foam, caustics and shoreline waves.
5. Light night cities and interiors: darkness first, tinted glow, lit edges, uneven flicker.

## Lessons — must cover

| Lesson | Must cover | Scenes and figures |
| --- | --- | --- |
| 01 Planning | thumbnails; three-value plan; focal point; framing; three depths; scale cues; canvas and palette choice; block-in order | `sea-cliff-tower` (palettes Three values, Block-in; walkthrough); 3 thumbnails; editor `m15-l01-thumbs` |
| 02 Skies | gradients without banding; cumulus vs stratus vs cirrus; sun, moon, god rays; aurora | `cumulus-plain` (walkthrough), `aurora-snow`; sky and cloud Do/Avoid; editor `m15-l02-cumulus` |
| 03 Mountains | ridges and planes; snow line; cliffs; atmospheric steps; camera factors; tree masses vs hero trees; light shafts, motes | `alpine-valley` (camera, walkthrough), `forest-shafts` (camera); mountain and tree Do/Avoid; editor `m15-l03-peak` |
| 04 Water | reflection rules; ripples; waterfall loops; foam, mist; caustics; shoreline waves | `jungle-falls` (walkthrough), `lakeside`, `sunlit-cove`; reflection Do/Avoid; streak `PixelAnim`; editor `m15-l04-fall` |
| 05 Cities, interiors | skyline and window rhythm; neon; wet street; rain; warm vs cool; interior light pools; flicker | `neon-rain`, `hearth-library` (walkthrough); window and neon Do/Avoid; editor `m15-l05-room` |

## Lab outline — "A 128×72 landscape" (180 min)

* `<PixelEditor :width="128" :height="72" palette="dusk24" id="m15-lab-landscape">`.
* Nine milestones, equal to the nine layers of the reference scene `windmill-dusk` (128×72, only Dusk 24 colors).
* Optional animation, checklist, exercises (daylight, weather, mirror test), stretch goals (camera, GIF, night).

## Keep in sync

Lessons quote numbers from the scenes (ticks, holds, layer names, camera factors, colors). When a scene changes, update
its lesson.

## Videos

None. The scene walkthroughs take their place.
