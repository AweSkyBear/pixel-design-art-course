# Lab: a 32×32 hero

> Design and finish an original 32×32 hero sprite with the `craft16` palette: a readable
> silhouette, proportions that fit the size, a clear color identity and a clean finish.

**Time:** about 90 minutes · **Canvas:** 32×32 · **Palette:** `craft16`

## The goal

You will design a hero for a small adventure game, from idea to polished sprite. The character must
pass three tests at 1×:

1. **Silhouette test**: filled with ink, it is recognizably a character and its signature feature
   is visible.
2. **Identity test**: someone can describe it in five words using shape and color ("yellow-haired
   kid with a red scarf").
3. **Background test**: it reads on both a dark and a light background.

Use your own idea. The reference solution below is only one example; do not copy it before you
have finished your own version.

## Your canvas

<PixelEditor :width="32" :height="32" palette="craft16" id="m06-lab-hero" title="Your 32×32 hero" />

## Steps

1. **Write a one-line brief (2 min).** Who is it, and what is the personality? For example: "a
   cheerful young courier who runs messages between villages". Pick a **dominant shape** that fits
   (round = friendly, square = sturdy, triangle = sharp).
2. **Pick the palette (3 min).** From `craft16`, choose one **dominant** color, one or two
   **supporting** colors, one **accent**, plus skin and ink. Write them down. Stick to them.
3. **Proportion boxes (5 min).** At 32 pixels, aim for about **2.5 to 3 heads**: a head box of
   about 10–11 rows and 12–14 pixels wide, a body box of about 16–18 rows. Draw the boxes in a pale
   color you will paint over. Leave a margin of 1–2 pixels at the bottom and top.
4. **Silhouette in ink (15 min).** Draw the whole character as a solid ink shape. Give it one
   feature that breaks the outline (a hairstyle, a hat, a cape, a scarf end, a tool). Check the
   1× preview: does it read as a character? Does the feature show? *Look for:* changing widths and
   a little negative space between arms and body.
5. **Big color areas (10 min).** Fill hair, skin, clothing and boots with flat colors. No shading
   yet. *Look for:* the dominant color clearly covering the largest area, the accent small and
   high-contrast.
6. **Face (10 min).** At 32 px you can afford 2-pixel-tall eyes and a small mouth. Place the eyes
   at or just below the middle of the head for a younger look. Resist eyebrows, noses and lashes
   unless they really read.
7. **Shading (15 min).** Pick one light direction (top left is the course default). Add one shadow
   shade per material as clean clusters: hair, skin, clothing. Use interior lines in dark shades
   (not pure ink) to separate the arms from the torso.
8. **Outline pass (10 min).** Decide: full ink outline, or sel-out on the lit side with ink at the
   bottom. A hero who must read on any background usually keeps a full outline.
9. **Cleanup (10 min).** Hunt doubles, jaggies and orphan pixels. Check every single pixel has a
   job. Run the three tests from the goal.
10. **Bonus (optional).** Add a side view next to it, or a simple 2-frame idle where the head and
    body drop by one pixel.

## Reference solution

::: details Reference solution
<PixelArt caption="One possible 32×32 hero: about 2.5 heads tall, yellow hair, blue tunic, red scarf as the accent, purple belt with a gold buckle." :colors="{ k: '#1a1423', y: '#ffd166', w: '#f4f1e8', o: '#f08a4b', s: '#d9a066', r: '#c83f49', D: '#7a2e3a', b: '#3b7dd8', B: '#1f3f6e', p: '#3d2b4a', u: '#6b4e71' }" :rows="[
  '................................',
  '................................',
  '............kkkkkkkk............',
  '..........kkyyywyyyykk..........',
  '.........kyywwyyyyyyook.........',
  '.........kyyyyyyyyyoook.........',
  '........kyyyyyyyyyyyoook........',
  '........kyyssssssssssook........',
  '........kysssksssskssook........',
  '........kysssksssskssook........',
  '........kyssrssssssrsook........',
  '........kyssssskkssssook........',
  '.........kyssssssssssok.........',
  '..........krrrrrrrrrrk..........',
  '.........krrrrrrrrrrDDk.........',
  '.......kkbbbbbbrDbbbbbBkk.......',
  '......kbbBbbbbbrDbbbBBBbBk......',
  '......kbbBbbbbbrDbbbBBBbBk......',
  '......kbbBbbbbbbDbbbBBBbBk......',
  '......kbbBbbbbbbbbbbBBBbBk......',
  '......kbbBbbbbbbbbbBBBBbBk......',
  '......kbbBpppppyypppppBbBk......',
  '......ksskBBBBBBBBBBppkssk......',
  '......kkkkBBBBBBBBBBppkkkk......',
  '.........kBBBBBkkBBBBpk.........',
  '.........kBBBBk..kBBBpk.........',
  '.........kBBBBk..kBBBpk.........',
  '.........kuuuuk..kuuupk.........',
  '........kuuuuuk..kuuuupk........',
  '........kkkkkkk..kkkkkkk........',
  '................................',
  '................................',
]" />

What to notice in the reference:

- **Head ≈ 11 rows, body ≈ 17 rows**: big enough head for 2-pixel eyes, a mouth and blush.
- **Hair is two clusters** (yellow and an orange shadow on the right), plus a small white shine.
- **Arms are separated from the torso** by a deep blue interior line, not by ink.
- **The red scarf** is the only red on the sprite, so it is the first thing you notice after the
  silhouette.
- **One light direction**: shadows on the right of hair, tunic and trousers.
:::

## Self-review checklist

- [ ] Filled with ink, the silhouette reads as a character with a visible signature feature.
- [ ] Proportions are about 2.5 to 4 heads and consistent with a 32-pixel sprite.
- [ ] One color clearly dominates; the accent is small and high-contrast.
- [ ] The face uses only a few pixels, and they all read at 1×.
- [ ] Shading follows one light direction and is built from clean clusters.
- [ ] No doubles, jaggies or orphan pixels without a job.
- [ ] The sprite reads on a dark and on a light background.

## Exercises

1. **Palette swap.** Duplicate your hero and recolor it as a rival: same silhouette, different
   dominant color and accent. Does the rival feel like a different person?
2. **Shrink test.** Redraw your hero at 16×16. Which features survived? Those are its identity.
3. **Lineup.** Put your hero next to the wizard and the chibi from this module. Does it look like it
   belongs in the same game? If not, what differs: proportions, outline or palette?

## Stretch goals

- Rebuild the hero in **Aseprite**, **LibreSprite** or **Pixelorama** using layers: a silhouette
  layer, a flat-color layer and a shading layer. Export a 4× PNG for your portfolio.
- Add a **side view** and a **back view** on a 96×32 canvas, lined up with guide lines.
- Animate a 2-frame **idle**: in frame two, the head, scarf and torso move down one pixel. You will
  learn much more about this in [Module 08](/modules/08-animation/).

## What you practiced

- Designing **silhouette first** and testing it with the fill-black test.
- Choosing **proportions** for a 32-pixel sprite.
- Giving a character a **color identity** with a dominant color and a signature accent.
- Keeping the face and details **minimal and readable**.
- Finishing with clean clusters, interior lines and an outline that suits the backgrounds.
