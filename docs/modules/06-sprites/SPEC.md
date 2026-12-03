# SPEC — Module 06 · Sprites & Readability

Parent spec: [../../SPEC.md](../../SPEC.md). Slugs and titles come from `docs/.vitepress/course.ts`.

## Objectives

After this module a learner can:

1. Run the fill-black test and design silhouettes (unique top, protruding prop, varying width, negative space) and poses that read as shadows.
2. Check and fix value contrast between sprite and background.
3. Choose head-to-body proportions for 8, 16, 32 px (and know realistic needs ~48 px+), and decide which details survive.
4. Design a character with shape language, a dominant color + accent, and consistent front/side views.
5. Draw 16×16 item icons and pickups that form a consistent set (light, outline, margin, style guide).

## Lessons — must cover

| Lesson | Must cover | Walkthrough | Editor id |
| --- | --- | --- | --- |
| 01-silhouette-readability | Fill-black test (wizard vs rectangle hero); what makes silhouettes work; distinct poses (limbs away from body, exaggerate, direction); contrast vs background (bg prop pair); test on real backgrounds | Silhouette-first wizard, 7 steps, 12×16 | `m06-l01-silhouette` |
| 02-proportions-small-sprites | Heads as unit; table for 8/16/32/48+; 8×8, 16×16 chibi, 12×24 taller figures; chibi vs realistic trade-offs; enlarged hands/feet/weapons; what details survive (noisy vs simple face pair); proportion boxes | 16×16 chibi from proportion boxes, 7 steps | `m06-l02-proportions` |
| 03-character-design | Shape language table + circle/square/triangle figures; color coding (dominant/supporting/accent; rainbow vs coded pair); role coding and palette swaps; identity at 8 px; front/side view consistency | Hero with red scarf, front then side view, 7 steps | `m06-l03-character` |
| 04-items-icons | Inventory icon principles; 16×16 conventions table (margin, diagonal, centering, outline, light); diagonal vs upright sword pair; consistent vs inconsistent icon sets; style guide; pickups (contrast, glow, motion) with PixelAnim | 10×10 potion icon in 6 steps | `m06-l04-icons` |

Videos (verified with `scripts/verify-videos.mjs`): `fVzsZAWsJ-E` (lesson 01), `6Vu5tylaw10` (lesson 02), `mdoycEGHye0` (lesson 03).

## Lab outline — A 32×32 hero (`m06-lab-hero`, 32×32, craft16)

1. Goal with three tests (silhouette, identity, background).
2. Steps: brief → palette plan → proportion boxes (2.5–3 heads) → ink silhouette → flat colors → face → shading as clusters with interior lines → outline decision → cleanup → optional side view / 2-frame idle.
3. Reference solution (32×32 PixelArt) in `::: details` with notes.
4. Checklist, exercises (palette swap rival, shrink to 16×16, lineup), stretch goals (layers in Aseprite/LibreSprite/Pixelorama, side and back views, idle), recap.
