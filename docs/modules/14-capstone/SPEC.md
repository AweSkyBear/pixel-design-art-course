# SPEC — Module 14 · Capstone: Tiny Quest

Parent: [../../SPEC.md](../../SPEC.md). Not published (excluded by `srcExclude`).

## Objectives

The learner designs and finishes a small, **cohesive** game asset pack that uses skills from every
module, and ships it with clean exports and a presentation sheet.

Deliverables: hero (idle + walk), 3 characters (2 enemies + NPC), a 16×16 tileset, 6 items/icons,
UI/HUD (health, 9-slice panel, button), one animated effect, one showcase scene mock-up
(320×180 or a 64×64 vignette), a style guide sheet, exported folder, presentation sheet.
Time: ~8–12 h. Capstone lessons do not need a PixelPlayer or Quiz (verify script skips module 14),
but each has at least one figure or walkthrough and Key takeaways.

## Pages — must cover

| Page | Must cover | Figures | Editor ids |
| --- | --- | --- | --- |
| `index` | asset list with sizes, why a capstone (consistency), scope & timeline table (phases → lessons → hours), tools, rubric (Readability, Consistency, Color & value, Animation, Tiles, Technical, Presentation × 3 levels), prerequisites | showcase scene 32×24 + hero idle PixelAnim | — |
| `01-art-direction` | brief template (three words, not-this), hard constraints table (resolution, grid, character size, palette, outline, light, shading depth, timing), outline-rule do/avoid, light reference sphere, moodboard ethics table (references vs copying), style guide sheet contents, choosing the view | outline do/avoid, lit sphere, mini style sheet, PaletteSwatch | `m14-style-guide` (64×64) |
| `02-build` | how to use milestones; walkthrough of the hero build; M1 hero idle+walk, M2 enemies & NPC, M3 tileset, M4 items, M5 HUD + effect, M6 scene; each with editor, checklist and `::: details` hints linking back to the relevant lessons | PixelPlayer hero build (16×16, 6 steps), potion example | `m14-m1-hero-idle`, `m14-m1-hero-walk`, `m14-m2-enemy-1`, `m14-m2-enemy-2`, `m14-m2-npc`, `m14-m3-tileset` (48×48), `m14-m4-items` (48×32), `m14-m5-hud` (64×32), `m14-m5-effect` (32×32 animate), `m14-m6-scene` (64×64) |
| `03-polish-ship` | consistency pass table, greyscale check (good/bad), export folder structure + README rules (frame sizes, fps, license, credits), test before shipping, presentation sheet layout, posting checklist, reflection questions, what next | hero color / grey good / grey bad, showcase scene | `m14-polish-redraw` (32×32) |

## Art conventions

Hero, slime, coin, potion and grass tile reuse one palette (Craft 16 subset), one ink outline
rule for actors (no outline on ground tiles) and light from the top-left, so the capstone figures
themselves model the consistency the learner is asked for.
