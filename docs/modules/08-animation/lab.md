# Lab: a bouncing ball & a breathing idle

> Animate the two classic exercises every animator starts with: a ball that bounces with weight,
> and a character that stands still yet feels alive. Both loop seamlessly.

**Time:** 60–90 minutes · **Canvas:** 32×32 with frames · **Palette:** craft16 · **Frame rate:** 8–12 fps

## Goal

The bouncing ball trains **timing, spacing, squash and stretch and arcs**. The breathing idle trains
**restraint, planted feet, uneven holds and secondary motion**. Together they cover every lesson in
this module. You will work pose to pose with onion skin on, exactly as in
[Keyframes, in-betweens & onion skinning](/modules/08-animation/04-onion-skin-workflow).

## Part 1: the bouncing ball (35–45 min)

<PixelEditor :width="32" :height="32" palette="craft16" animate :fps="12" id="m08-lab-bounce" title="Part 1: bouncing ball" />

### 1. Ground and keys

1. On frame 1, draw a ground line along the bottom row and a round ball (about 8 px wide) near the
   top: **key 1, the top**.
2. **Duplicate** the frame. Erase the ball and draw it squashed on the ground, wider and shorter
   (about 10 wide, 5 tall): **key 2, the contact**. Use the onion skin ghost to center it under the
   top position.

**Look for:** the squash looks like the same amount of ball, just flattened.

### 2. Breakdowns and in-betweens

3. Insert a frame between the keys: the ball **stretched** (thinner, taller) about two thirds of the
   way down. This is the fast part of the fall.
4. Insert a frame right after key 1: the ball still round, only **one or two pixels** below the top.
   This is the ease near the top.

**Look for:** with onion skin on, the ghosts bunch up near the top and spread out near the ground.

### 3. Close the loop and time it

5. After the contact frame, duplicate the stretch and the near-top frames and place them in reverse
   order, so the ball rises again.
6. Hold the poses by duplicating: the top frame 2–3 times, the squash 2 times; everything else once.
7. Play at 12 fps and watch at least ten loops.

**Look for:** no hitch at the loop point; the ball seems to hang at the top and snap at the bottom.

## Part 2: the breathing idle (25–40 min)

<PixelEditor :width="32" :height="32" palette="craft16" animate :fps="8" id="m08-lab-idle" title="Part 2: breathing idle" />

### 4. The base pose

8. Draw a small standing character or creature, about 16–24 px tall, with **one loose part**: hair, a
   scarf tail, ears, an antenna or a tail. Keep it simple; this lab is about motion, not detail.

### 5. Two-frame breath

9. Duplicate the frame. Move **everything above the knees** down one pixel; leave the feet
   untouched.
10. Play. Toggle onion skin and check that the feet line up exactly with their ghost.

### 6. Four frames with secondary motion

11. Make four frames: *up*, *down with the loose part still up*, *down with the loose part down*,
    *up with the loose part still down*.
12. Hold the two main poses longer than the in-betweens (for example 5, 2, 5, 2 ticks; in this
    editor, duplicate the main poses to do this). The loop should last about 1.5–2 seconds.

**Look for:** the character never hovers, nothing flickers that should not move, and the loose part
always moves one frame after the body.

::: details Reference solution
Two possible answers, drawn small. Compare timing and spacing with yours rather than the drawings
themselves.

<div class="pixel-row">
<PixelAnim title="Bouncing ball" caption="Round at the top (held), stretched falling, squashed on contact (held), stretched rising." :fps="12" :colors="{ k: '#1a1423', r: '#c83f49', d: '#7a2e3a', w: '#f4f1e8', u: '#6b4e71' }" :frames="[
    { rows: ['....kkkk....', '...kwrrrk...', '...krrrrk...', '...krrrrk...', '...krrrdk...', '....kkkk....', '............', '............', '............', '............', '............', '............', '............', '............', '............', 'uuuuuuuuuuuu'], hold: 3 },
    { rows: ['............', '............', '....kkkk....', '...kwrrrk...', '...krrrrk...', '...krrrrk...', '...krrrdk...', '....kkkk....', '............', '............', '............', '............', '............', '............', '............', 'uuuuuuuuuuuu'], hold: 1 },
    { rows: ['............', '............', '............', '............', '............', '.....kk.....', '....kwrk....', '....krrk....', '....krrk....', '....krrk....', '....krrk....', '....krdk....', '.....kk.....', '............', '............', 'uuuuuuuuuuuu'], hold: 1 },
    { rows: ['............', '............', '............', '............', '............', '............', '............', '............', '............', '............', '............', '...kkkkkk...', '..kwrrrrrk..', '..krrrrrdk..', '...kkkkkk...', 'uuuuuuuuuuuu'], hold: 2 },
    { rows: ['............', '............', '............', '............', '............', '.....kk.....', '....kwrk....', '....krrk....', '....krrk....', '....krrk....', '....krrk....', '....krdk....', '.....kk.....', '............', '............', 'uuuuuuuuuuuu'], hold: 1 },
    { rows: ['............', '............', '....kkkk....', '...kwrrrk...', '...krrrrk...', '...krrrrk...', '...krrrdk...', '....kkkk....', '............', '............', '............', '............', '............', '............', '............', 'uuuuuuuuuuuu'], hold: 1 },
  ]" />
<PixelAnim title="Breathing idle" caption="Feet planted, body moves one pixel, scarf tail lags one frame. Holds 5, 2, 5, 2." :fps="10" :colors="{ k: '#1a1423', o: '#f08a4b', t: '#d9a066', r: '#c83f49', b: '#3b7dd8', B: '#1f3f6e', u: '#6b4e71' }" :frames="[
    { rows: ['............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk..', '.kbbbbbbbbkr', '.kbbbbbbbbkr', '.ktbbbbbbtk.', '..kbbbbbbk..', '..kBBkkBBk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], hold: 5 },
    { rows: ['............', '............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk.r', '.kbbbbbbbbkr', '.kbbbbbbbbk.', '.ktbbbbbbtk.', '..kbbbbbbk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], hold: 2 },
    { rows: ['............', '............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk..', '.kbbbbbbbbkr', '.kbbbbbbbbkr', '.ktbbbbbbtk.', '..kbbbbbbk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], hold: 5 },
    { rows: ['............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk..', '.kbbbbbbbbk.', '.kbbbbbbbbkr', '.ktbbbbbbtkr', '..kbbbbbbk..', '..kBBkkBBk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], hold: 2 },
  ]" />
</div>
:::

## Self-review checklist

- [ ] The ball keeps roughly the **same volume** in every frame (squash wider, stretch thinner).
- [ ] Ball spacing is **close near the top**, **wide near the ground**.
- [ ] The **squash is held** a tick longer than its neighbors.
- [ ] Both loops play **without a hitch** at the seam.
- [ ] The idle character's **feet never move**.
- [ ] The idle moves about **one pixel** and loops in roughly **1.5–2 seconds**.
- [ ] At least **one loose part lags** the body by a frame.
- [ ] No **boiling**: unchanged pixels are identical in every frame.

## Exercises

1. **Different materials.** Make a second ball that is heavy (a bowling ball: tiny squash, short
   bounce, no stretch) and a third that is very soft (a water balloon: huge squash, long hold).
   Same frame count, different weight.
2. **Bounce forward.** Make the ball travel left to right across the canvas in two bounces. Check
   the arcs with onion skin.
3. **Blink.** Add a blink to your idle: a separate set of frames where the eyes close for 2–3 ticks.
4. **Mood swap.** Re-time your idle to look exhausted (faster, bigger travel) and then sleepy (very
   slow, longer holds). Change only holds and travel, not the drawings.

## Stretch goals

- Rebuild both animations in **Aseprite, LibreSprite or Pixelorama** using real per-frame durations
  instead of duplicated frames, and export them as a GIF and a sprite sheet (more on export in
  [Module 13](/modules/13-workflow/01-sprite-sheets-export)).
- Add a **shadow** under the ball that grows as the ball falls and shrinks as it rises.
- Give your idle a second "fidget" animation (a stretch or a look around) that plays after a few loops.

## What you practiced

- **Timing and holds**: long poses, short transitions, uneven breathing.
- **Spacing and easing**: bunching drawings near slow parts of the motion.
- **Squash and stretch** with constant volume, and **arcs** checked with onion skin.
- **Planted feet** and **secondary motion** in an idle.
- A **pose-to-pose** workflow: keys, breakdowns, in-betweens, timing, polish.

Next up: [Module 09 — Character Animation](/modules/09-character-animation/), where these skills
become walk cycles, runs, jumps and attacks.
