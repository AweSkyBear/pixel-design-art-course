# SPEC: Module 17 · Advanced Character Animation

Parent: [../../SPEC.md](../../SPEC.md) (section 7) and [../../.vitepress/scenes/SPEC.md](../../.vitepress/scenes/SPEC.md). Not published.

## Objectives

After this module the learner can animate followers as lagging chains, plan and time a chained combo, animate
quadrupeds, wings and boneless bodies, build a large boss from parts with fair telegraphs, and stage flinches, deaths and transformations.

## Pages: must cover

| Page | Must cover | Scenes | Editor id |
| --- | --- | --- | --- |
| `index` | promise, lesson table, prerequisites, how to use scenes | `dragon-flight` | none |
| `01-secondary-motion` | drivers and followers, lag of 1 to 2 ticks per link, two-edge capes, travelling folds, gusts, settling, looping waves | `ridge-wanderer` | `m17-l1-scarf` |
| `02-combo-attacks` | endings as wind-ups, alternating arcs, readable anticipation, escalating holds, hit-stop, smears, target reaction, cancel points | `courtyard-combo` | `m17-l2-contacts` |
| `03-creatures` | leg anatomy, four-beat walk, gallop and spine, ground speed, wing beat and counter-bob, travelling waves | `fox-gallop`, `dragon-flight`, `jelly-drift` | `m17-l3-gallop` |
| `04-bosses` | parts, overlap and pivots, layered breathing, weight, telegraph (what, where, when), weak point, scale | `stone-guardian` | `m17-l4-boss` |
| `05-hurt-death-transform` | flinch, flash safety, dissolve, crumble, fall, silhouette transformation | `knight-awakening` | `m17-l5-dissolve` |
| `lab` | 14 drawings, 44 ticks at 12 fps, chart first, silhouettes first | `lab-combo` | `m17-lab-combo` |

## Scenes

Shared rig helpers are in `docs/.vitepress/scenes/_actors.ts` (joints, tapered limbs, keyed poses, dragged chains, cloth, crescents, puffs,
outline and rim light). The lessons quote exact ticks and layer names from the scenes: **when a scene's timing changes, update the tables and the
`tick:` steps of its lesson.**

## Art conventions

- Inline figures use `craft16`. The person (brown hair, blue coat), the orange fox and the violet stone giant return as small models.
- Every scene has a second palette. No existing games or characters are named or imitated.
- At most one full-screen flash per loop, and lesson 5 carries the photosensitivity warning.
