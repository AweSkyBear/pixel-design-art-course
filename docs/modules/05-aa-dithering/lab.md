# Lab: polish a rough sprite

> Take a deliberately rough 24×24 potion sprite and polish it into clean, finished pixel art using
> everything from this module: clean steps, anti-aliasing, selective outlining and clean clusters.

**Time:** about 60 minutes · **Canvas:** 24×24 · **Palette:** `craft16`

## The goal

Below is a red potion that "works" but looks amateur. It has a lumpy outline, doubled pixels, noisy
liquid, banded shading and a heavy black outline everywhere. You will copy it into the editor and
fix it one problem at a time, judging at 1× after each pass. The goal is not to redraw a new
potion. It is to practice **seeing problems** and fixing them with the smallest changes.

<PixelArt caption="The rough potion. Count the problems before you start: how many can you find?" :colors="{ k: '#1a1423', s: '#d9a066', y: '#ffd166', D: '#7a2e3a', w: '#f4f1e8', g: '#a8a0b8', o: '#f08a4b', r: '#c83f49' }" :rows="[
  '.........kkkkkk.........',
  '........ksysssDk........',
  '........kssssDDk........',
  '.........kkkkkk.........',
  '.........kwgggk.........',
  '.........kwgggk.........',
  '.........kwgggk.........',
  '.........kwggkk.........',
  '.........kwggkk.........',
  '.......kkgwggggkk.......',
  '.....kkwgwgggggggk......',
  '.....kgggwgggwggggk.....',
  '....kkwgggggggggggk.....',
  '....kooooooooooooook....',
  '....kroDrrorrDrorrDk....',
  '....krrDrorrrDrrorDk....',
  '....kDrrrrrrrrrrrrDk....',
  '....kDrroooooooorrDk....',
  '....kDrrrrrrrrrrrrDk....',
  '.....kDDrrrrrrrrDDk.....',
  '....kDDDrrrrrrrDDDk.....',
  '......kDDDDDDDDDDk......',
  '.......kkDDDDDDkk.......',
  '.........kkkkkk.........',
]" />

::: details Problem list (check after you have looked yourself)
1. **Jaggies:** the left side of the flask bulges out on rows 11, 13 and 21 (counting from 1 at the top), so the circle has
   uneven steps.
2. **Doubles:** two-pixel-thick outline corners on rows 11 and 13, and a doubled right wall at the
   bottom of the neck.
3. **Noise:** dark and orange pixels scattered through the top of the liquid, and stray white
   pixels in the glass.
4. **Banding:** the lower liquid is shaded as rings that follow the outline (dark edge, red band,
   orange band), instead of being lit from one side.
5. **Heavy outline:** solid ink everywhere, even on the lit side of the glass.
6. **No anti-aliasing:** the inner corners of the round body are hard.
:::

## Your canvas

Copy the rough potion into this editor first (it takes about ten minutes, and copying pixel by
pixel trains your eye), then work through the steps. Your work is saved in this browser.

<PixelEditor :width="24" :height="24" palette="craft16" id="m05-lab-polish" title="Polish the potion" />

## Steps

1. **Copy the rough sprite.** Match it exactly, mistakes included. Look at the 1× preview: this is
   your "before".
2. **Decide the light.** Light comes from the **top left**. Write it down or put a single marker
   pixel in a corner of the canvas. Every later decision follows from this.
3. **Fix the silhouette steps.** The round body should follow a symmetric circle: from the top,
   a 6-pixel top, then steps of 2 and 1 pixels across, a 2-row step, then 6 straight rows down each side, mirrored at the bottom. Move the
   bulging outline pixels on rows 11, 13 and 21 back into line. *Look for:* both sides of the flask
   now mirror each other.
4. **Remove doubles.** Wherever the outline is two pixels thick at a corner, delete the extra one
   so the line is one pixel wide. Check the neck walls too. *Look for:* a line you could trace with
   one continuous pixel-wide stroke.
5. **Rebuild the liquid as clusters.** Clear the noise. Make one bright surface line, a big red
   area, a dark red shadow crescent on the right and bottom, and a short orange or white
   reflection on the left near the glass highlight. *Look for:* three or four clusters, no orphans.
6. **Calm the glass.** One curved white highlight streak on the upper left of the glass, a
   lilac-grey fill and a dusk tone on the right. Remove other white pixels.
7. **Selective outline.** On the upper left (glass and neck), swap ink for the **dusk** color. On
   the left side of the liquid, use **deep purple**. Keep ink on the right side, the bottom and the
   cork. *Look for:* the lit side looks softer, the bottom still anchors the flask.
8. **Interior anti-aliasing.** In the inner corners of the lower curve (where the outline steps),
   place a **deep purple** pixel between the ink and the liquid. Keep the **outside** edge crisp:
   no AA pixels outside the outline. *Look for:* a rounder bottom at 1× with no halo.
9. **Final cleanup pass.** Squint at 1×. Hunt for any pixel you cannot name a job for and merge it.

## Reference solution

::: details Reference solution
<PixelArt caption="One possible polished version: clean circle, sel-out on the lit side, clustered liquid, interior AA on the lower curve." :colors="{ k: '#1a1423', s: '#d9a066', y: '#ffd166', D: '#7a2e3a', w: '#f4f1e8', g: '#a8a0b8', u: '#6b4e71', p: '#3d2b4a', o: '#f08a4b', r: '#c83f49' }" :rows="[
  '.........kkkkkk.........',
  '........ksysssDk........',
  '........kssssDDk........',
  '.........kkkkkk.........',
  '.........uwgggk.........',
  '.........uwgggk.........',
  '.........uwgggk.........',
  '.........uwgguk.........',
  '.........uwgguk.........',
  '.......uugwgggukk.......',
  '......ugwwgggggguk......',
  '.....ugwggggggggguk.....',
  '.....uwgggggggggguk.....',
  '....poooooooooooooDk....',
  '....prwrrrrrrrrrrDDk....',
  '....prwrrrrrrrrrDDDk....',
  '....prorrrrrrrrrDDDk....',
  '....prrrrrrrrrrrDDDk....',
  '....prrrrrrrrrrDDDpk....',
  '.....krrrrrrrrDDDDk.....',
  '.....kprrrrrrDDDDpk.....',
  '......kprrrrDDDDpk......',
  '.......kkpDDDDpkk.......',
  '.........kkkkkk.........',
]" />

Yours does not need to match pixel for pixel. Compare the **decisions**: is the circle symmetric,
is the outline lighter only on the lit side, is the liquid made of a few clusters, and is the
outer edge crisp?
:::

## Self-review checklist

- [ ] The body outline has even, mirrored steps on both sides.
- [ ] No outline is two pixels thick anywhere (no doubles).
- [ ] The liquid has at most four clusters, and every single pixel has a job.
- [ ] The shading follows the top-left light, not the outline (no rings).
- [ ] The lit-side outline uses dark shades of the neighboring color; the bottom and right stay ink.
- [ ] Anti-aliasing is **inside** the outline only; the silhouette is crisp.
- [ ] At 1× the potion reads instantly as "round glass bottle with red liquid".

## Exercises

1. **Background test.** Put your polished potion on a dark background (fill the empty pixels with
   deep blue) and then on a light one. Does the sel-out side still separate? Adjust if needed.
2. **Color swap.** Recolor the liquid green or blue. Update the sel-out and AA colors to match the
   new ramp.
3. **Spot the fix.** Show your before and after to someone else and ask them which one looks
   "more professional". Then ask why. Their answers will often name exactly the techniques you used.

## Stretch goals

- Redo the lab in **Aseprite**, **LibreSprite** or **Pixelorama**: draw the rough sprite on one
  layer, duplicate it, and polish the copy so you can toggle between before and after.
- Add a dithered **texture** to the cork (a few sparse specks, not a checkerboard) and decide if it
  helps at 1×.
- Draw a second item (a round bomb or an apple) **rough on purpose** and polish it with the same
  steps, without looking at a reference.

## What you practiced

- Reading a sprite for **jaggies, doubles, noise and banding** before touching a pixel.
- Fixing the **line first**, then adding **interior anti-aliasing**.
- Converting a heavy ink outline to **selective outlining** while keeping the base anchored.
- Rebuilding shading as **clean clusters** that follow one light direction.
- Judging every pass at **1×**.
