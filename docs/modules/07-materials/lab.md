# Lab: a material swatch sheet

> Draw the **same 16×16 ball four times**, as polished metal, clear glass, wood and stone, side by
> side on one 64×16 strip. Same shape, same light, four different materials.

**Time:** 60–90 minutes · **Canvas:** 64×16 (four 16×16 cells) · **Palette:** craft16

## Goal

Material is not a property of the shape. It is a property of **how you shade and texture** the
shape. When the silhouette and light direction stay fixed, every difference you see between the
four balls comes from the decisions you learned in this module: value range, edge hardness,
specular highlights, transparency and texture. A swatch sheet like this is a real tool: many
artists keep one for each project so that every chest, sword and rock in a game agrees.

## Your canvas

<PixelEditor :width="64" :height="16" palette="craft16" id="m07-lab-swatches" title="Material swatch sheet (4 × 16×16)" />

Your work is saved in this browser. Export a PNG when you are done.

## Steps

### 1. Draw one silhouette (5 min)

In the first 16×16 cell, draw a ball about 16 pixels wide with the ink color. Use a clean circle
(rows of 4, 2, 2, 1, 1… pixels on the curve, as in [Curves & circles](/modules/02-lines-shapes/02-curves-circles)).
Then copy it into the other three cells. In Aseprite, LibreSprite or Pixelorama use a rectangle
selection, copy and paste; in the in-browser editor, redraw it carefully pixel by pixel.

**Look for:** four identical outlines, each with the same distance from the edge of its cell.

### 2. Decide the light (2 min)

Light comes from the **top-left** for all four balls. Write it down. Every highlight, crack edge and
reflection below must agree with it.

### 3. Metal (15 min), cell 1

- Upper part: reflected sky in grey-lilac, with a 2–3 pixel **white specular** near the top-left.
- A **hard horizon band** in deep purple straight across the middle.
- Lower part: dusk (reflected ground), darker toward the bottom-right, plus a short strip of
  reflected light near the bottom.

**Look for:** the darkest and lightest values almost touching; very few soft transitions.

### 4. Glass (15 min), cell 2

- First paint the **background** of the cell: deep blue wall on top, sand table below.
- Inside the ball, repaint the wall as **lighter blue** and the table as sand, with the table line
  moved **one pixel lower** than outside (refraction).
- Replace the ink outline with a **sky-blue rim**.
- Add a vertical white **streak** on the left and one specular dot in the lower right.

**Look for:** you can "see through" it; it does not read as a blue plastic ball.

### 5. Wood (15 min), cell 3

- Shade the plain ball in sand: pale yellow on the top-left, orange on the bottom-right.
- Add **grain lines** in orange that curve like smiles, so they wrap around the ball. Break each
  line once or twice.
- Add one small dark **knot**.

**Look for:** grain that follows the form; most of the ball still flat sand color.

### 6. Stone (15 min), cell 4

- Shade the ball in greys: light top-left, dusk middle, a broad deep-purple shadow bottom-right.
  Keep the value range narrow compared to the metal.
- One connected **crack** from the upper-right edge toward the center, every crack pixel paired with
  a light pixel on its lit side.
- One small **pit** (dark + light pair) and nothing else.

**Look for:** fewer than a dozen texture pixels. If it looks like static, delete marks.

### 7. Compare at 1× (5 min)

Look at the preview at 1×. Cover three balls with your hand and ask a friend (or yourself
tomorrow) to name the material of the fourth.

::: details Reference solution
These are one possible answer, drawn with the same silhouette and light. Yours do not need to match
pixel for pixel.

<div class="pixel-row">
<PixelArt caption="Metal: sky, hard horizon, ground, specular." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', l: '#a8a0b8', w: '#f4f1e8' }" :rows="[
  '......kkkk......',
  '....kkllllkk....',
  '..kkllllllllkk..',
  '..klwwlllllluk..',
  '.kllwllllllluuk.',
  '.klllllllllluuk.',
  'kllllllllllluuuk',
  'kppppppppppppppk',
  'kuuuuuuuuupppppk',
  'kuuuuuuuuuuppppk',
  '.kuuuuuuuuupppk.',
  '.kuuuuuuuuupppk.',
  '..kuullllluppk..',
  '..kkulllllupkk..',
  '....kkllllkk....',
  '......kkkk......',
]" />
<PixelArt caption="Glass: background shows through, refraction shift, light rim, streak." :colors="{ s: '#7fd1e8', b: '#3b7dd8', B: '#1f3f6e', t: '#d9a066', w: '#f4f1e8' }" :rows="[
  'BBBBBBssssBBBBBB',
  'BBBBssbbbbssBBBB',
  'BBssbbbbbbbbssBB',
  'BBsbbbbbbbbbbsBB',
  'BsbwbbbbbbbbbbsB',
  'BsbwbbbbbbbbbbsB',
  'sbbwbbbbbbbbbbbs',
  'sbbwbbbbbbbbbbbs',
  'sbbwbbbbbbbbbbbs',
  'sbbbbbbbbbbbbbbs',
  'tsbbbbbbbbbbbbst',
  'tsttttttttttttst',
  'ttsttttttttwtstt',
  'ttssttttttttsstt',
  'ttttssttttsstttt',
  'ttttttsssstttttt',
]" />
<PixelArt caption="Wood: curved, broken grain and a small knot on a shaded ball." :colors="{ k: '#1a1423', d: '#7a2e3a', o: '#f08a4b', t: '#d9a066', y: '#ffd166' }" :rows="[
  '......kkkk......',
  '....kkooookk....',
  '..kkyyttttttkk..',
  '..kyyttttttttk..',
  '.kyoottttttootk.',
  '.kyttooooootttk.',
  'kottttttttttttok',
  'ktottttttttttotk',
  'kttoottttttoottk',
  'kttttooooddttttk',
  '.kttttttttttttk.',
  '.kottttttttttdk.',
  '..koottttttodk..',
  '..kkttooooookk..',
  '....kkttttkk....',
  '......kkkk......',
]" />
<PixelArt caption="Stone: narrow value range, one lit crack, one pit." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', l: '#a8a0b8' }" :rows="[
  '......kkkk......',
  '....kkluuukk....',
  '..kklluuuuuukk..',
  '..klluuuuuuuuk..',
  '.klluuuuupluuuk.',
  '.kluuuuupluuuuk.',
  'kluuuuuupluuuuuk',
  'kuuuuuupluuuuupk',
  'kuuuuuuuuuuuuppk',
  'kuuuuuuuuuuupppk',
  '.kuupluuuuupppk.',
  '.kuuuuuuuuppppk.',
  '..kuuuuuuppppk..',
  '..kkuuuuppppkk..',
  '....kkupppkk....',
  '......kkkk......',
]" />
</div>
:::

## Self-review checklist

- [ ] All four balls share the **same silhouette** and the **same light direction**.
- [ ] The **metal** has the widest value range and a hard horizon band; its specular is the
      brightest pixel on the sheet.
- [ ] The **glass** shows the background through it, with a one-pixel refraction shift and a light rim.
- [ ] The **wood** grain curves with the form, is broken, and stays close in value to the base.
- [ ] The **stone** texture is a few clusters (crack, pit), not scattered noise, with large flat areas.
- [ ] At 1× each material can be named without reading the captions.

## Exercises

1. **Gold and copper.** Duplicate the metal ball and recolor it with a warm ramp (dark red,
   orange, yellow, white). The structure stays; only the hue changes.
2. **Gem cell.** Add a fifth cell (extend your canvas or replace one ball) with the ball cut into
   flat facets: a red gem with an inner glow in the lower half.
3. **Foliage ball.** Turn a ball into a round bush: three clumps, each shaded like its own small
   ball, with a bumpy silhouette.
4. **Crate row.** Repeat the sheet with a 16×16 crate instead of a ball: wooden, metal-plated,
   stone and glass. Which material is hardest on flat faces?

## Stretch goals

- Redo the sheet in **Aseprite, LibreSprite or Pixelorama** using one layer per material step
  (form, texture, highlights). Toggle the texture layer off: does the ball still read as the
  material? If yes, your value and edge choices are doing the work.
- Make a **cloth** ball: a ball covered by a cloth tied at the top, with folds radiating from the knot.
- Turn the sheet into a mini **reference card** for your own project: add your palette below it and
  keep it next to your game art.

## What you practiced

- Separating **form** (silhouette, light) from **material** (value range, edges, texture).
- **Metal**: reflections and specular. **Glass**: transparency and refraction. **Wood**: grain that
  follows form. **Stone**: cracks and restraint.
- Judging materials at **1×**, where suggestion beats detail.

Next up: [Module 08 — Animation Fundamentals](/modules/08-animation/), where these objects start to
move.
