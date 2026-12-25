# SPEC — Module 16 · Living Worlds

Parent spec: [../../SPEC.md](../../SPEC.md) (§3 template, §7 advanced modules).
Scenes: [../../.vitepress/scenes/SPEC.md](../../.vitepress/scenes/SPEC.md); shared helpers in `_living.ts`.

## Objectives

After this module a learner can:

1. Layer background, middle and accent loops whose lengths divide one master loop, offset them, and add rare events.
2. Animate flow and light with index maps and loopable ramps (palette cycling), by hand or in indexed mode.
3. Build rain, snow, fog and lightning with depth, one wind direction and a relit scene.
4. Plan a full day cycle: clock, key palettes by role, routed in-betweens, moving shadows, lights with their own timers.

## Lessons — must cover

| Lesson | Must cover | Scene and figures |
| --- | --- | --- |
| 01 Ambient loops | Three motion groups; master loop and divisors; coprime lengths; symmetry; phase offsets; rare events; how much moves | `windmill-hill`; grass ripple Do/Avoid; editor `m16-l01-wind` |
| 02 Palette cycling | Indexed color; index map; ramps without ends; even ramp vs single peak; direction, speed, blocks; editor workflow | `lava-cavern`; index map, good and broken ramp; editor `m16-l02-fall` |
| 03 Weather | Rain layers, angle, splashes; lightning score and relit palette; flash safety; breakers; snow, accumulation with reset; fog banks | `storm-lighthouse`, `lantern-snow`; rain Do/Avoid; lightning score; editor `m16-l03-storm` |
| 04 Day & night | Clock; five key palettes from one set; holds; routed in-betweens; sun, moon, shadows; window timers; small stories | `harbor-day`; shadow clock; color route Do/Avoid; editor `m16-l04-day` |

Tick numbers, counts and times in the prose are read from the scenes. If a scene changes, update its lesson.

## Lab — "Bring a scene to life" (150 min)

* `<PixelEditor :width="64" :height="48" palette="dusk24" id="m16-lab-living-scene" animate :fps="8">`.
* Still: 64×48 `<PixelArt>`, identical to tick 0 of `cliff-teahouse`. If the scene changes, export it again.
* Reference: `cliff-teahouse` (24 frames, Dusk 24 colors only) inside `::: details`.
