# SPEC — Module 09: Character Animation

Parent spec: [../../SPEC.md](../../SPEC.md). Slugs and titles come from `docs/.vitepress/course.ts`.

## Objectives

After this module a learner can:

1. Break a walk into contact, down, passing and up poses and build 4-, 6- and 8-frame loops.
2. Separate near and far limbs by value, swing arms against legs and add a 1 px head bob.
3. Turn a walk into a run (lean, pumping arms, airborne frame) and keyframe a jump with
   anticipation, apex hold and landing squash.
4. Time an attack (anticipation, action, contact hold, recovery), draw a one-tick smear frame and
   use impact flashes and hit-stop.
5. Use sub-pixel animation (moving color, not position) for slow motion, blinks, breathing, hair
   and cloth.

## Shared art

All figures use the original course character **Pip** (16×16, side view, red hair, blue tunic),
generated from the same parts so every lesson looks consistent. Far limbs use darker colors.
Craft 16 colors only. Attack frames are 24×16, jump frames 16×24, portrait 16×16.

## Lessons — must cover

| Lesson | Must cover | Figures / components |
| --- | --- | --- |
| 01 The walk cycle | Walk as controlled falling; contact/down/passing/up table; near/far limbs by value; opposite arm swing; 1 px head bob twice per cycle; 4 vs 6 vs 8 frames and fps; cycle time 0.7–1 s; walking in place vs game movement | Showcase PixelAnim (8 frames); 4 key pose PixelArts; Do/Avoid (scissor legs vs value-separated); PixelAnims 8-frame with/without bob, 4-frame; PixelPlayer 2×2 pose sheet (32×32, 8 steps); editor `m09-l01-walk` |
| 02 Runs & jumps | Walk vs run table; lean; airborne frame; 6-frame run; four beats of a jump; apex hang; landing squash as pose change; per-beat hold table; short anticipation for player input; jump split into states in games | Do/Avoid upright vs leaning; run PixelAnim; jump PixelAnim with holds vs no-anticipation version; Do/Avoid landing; PixelPlayer jump (16×24, 9 steps); editor `m09-l02-hop` (16×24) |
| 03 Attacks, impact & smear frames | Anticipation/action/contact/recovery with timing table; startup/active/recovery; smear frame rules (arc, taper, no outline, one tick); impact flash; hit-stop; flash accessibility | 3 beat PixelArts; Do/Avoid smear; attack PixelAnim with holds vs even timing; slime impact PixelArts + hit-stop PixelAnim; PixelPlayer (24×16, 6 steps); editor `m09-l03-swing` (24×24) |
| 04 Sub-pixel animation | Edges between pixels via mid tones; whole-pixel vs sub-pixel motion; moving color not position (table); blinks (open/half/closed, timing); breathing and hair sway; dependence on background, outlines | Static x = 2 / 2.5 / 3 figures; paired slide PixelAnims; flag PixelAnim; blink PixelAnim; sub-pixel idle PixelAnim; PixelPlayer portrait (6 steps); editor `m09-l04-blink` |

Videos (verified with `scripts/verify-videos.mjs`): `7T6yOk5n-zk` (L1), `Ja3JTNVwoas` (L2),
`iiMClU3uBNE` (L3), `cs1Gp61yafQ` (L4).

## Lab outline — a 4-direction walk cycle

* Editor: `m09-lab-walk`, 32×32, `animate`, 10 fps, Craft 16.
* Required: side view facing right, 6 or 8 frames, contact/passing (+ down/up), far limbs darker,
  opposite arm swing, 1 px bob twice per cycle, clean loop.
* Stretch: front (4 frames), back (4 frames), left (mirror + fix asymmetric details), sprite sheet
  export; desktop tool workflow (Aseprite tags, LibreSprite, Pixelorama).
* Steps: character → contact → passing → down/up → second half → play and fix → timing check.
* Reference solution in `::: details`: side PixelAnim, 4×2 sheet PixelArt, front/back/left PixelAnims.
* Checklist, three exercises (mood walks, 4-frame version, stride vs speed), recap.
