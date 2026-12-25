# SPEC — Module 18 · Cinematic Effects

Parent spec: [../../SPEC.md](../../SPEC.md) (authoring guide, §7 advanced modules).
Scenes: [../../.vitepress/scenes/SPEC.md](../../.vitepress/scenes/SPEC.md). Shared helpers: `_vfx.ts`.

## Objectives

After this module a learner can:

1. Plan an effect as five beats (charge, release, travel, impact, aftermath) with an inhale before release.
2. Express an element through silhouette and movement, not only through color.
3. Light a scene from an effect by moving pixels along the ramp of their own material, plus rims and shadows.
4. Build bolts, afterimages, crawling charge, orbs and beams.
5. Stage a 64+ px explosion from offset parts and let the surroundings react.
6. Use hit-stop, impact frames, decaying shake, speed lines, punch frames and transitions, with safe flashes.

## Lessons — must cover

| Lesson | Must cover | Scenes and figures |
| --- | --- | --- |
| 01 Spell anatomy | Five beats with tick counts; inhale; shape language table; ramp lighting; rim and cast shadows; drawing list | `ruin-spell` (Ice, Fire); element row; light Do/Avoid; inhale PixelAnims; `m18-l01-impact` |
| 02 Lightning & beams | Bolt construction; 2 ticks + new path + afterimage; crawlers and jump arcs; beam cross-section, thickness curve, splash; orbs | `storm-spire`, `beam-cannon`; bolt and beam Do/Avoid; bolt PixelAnim; `m18-l02-bolt` |
| 03 Big explosions | Offsets table; partial flash; rolling cells on one fire-and-smoke ramp; rings in perspective; debris; lasting glow; several blasts; hiding the crater | `meteor-strike`; ball and ring Do/Avoid; blast PixelAnim; `m18-l03-fireball` |
| 04 Screen effects | Hit-stop table; impact frame; shake decay; speed lines; punch frame instead of zoom; photosensitivity; four transitions | `hit-compare`, `transition-reel`; impact, lines and dither figures; `m18-l04-impact` |

## Flash rule for every scene of this module

At most three flashes per second over a large area (general flash: opposing changes of 10 % or more in relative
luminance, over 25 % or more of the picture, darker state below 0.8). Large flashes jump once and then only
fade. Impact frames avoid saturated red. Re-check a scene after changing its timing or palette.

## Lab outline — "A summoning spell" (150 min)

`<PixelEditor :width="64" :height="64" animate id="m18-lab-summon">`: plan five beats, room, circle and runes,
gather and burst, creature, exit, flash check. Reference: scene `owl-summon` (96 ticks at 12 fps) inside
`::: details`. Checklist, exercises, stretch goals, recap.

## Videos

None. No clip was selected for this module; the scene walkthroughs take that role.
