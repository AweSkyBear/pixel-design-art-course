# Lab: a clean shapes sheet

> Goal: fill a 32×32 canvas with clean lines, circles and shapes (no jaggies, no doubles, no
> orphans) and end up with a reference sheet you can reuse.

**Time:** about 60 minutes. **Palette:** Craft 16. **You will use:** slope recipes, curve sequences,
circle templates, the cleanup routine and outlines from this module.

## Why a shapes sheet?

Musicians practice scales; pixel artists practice lines and circles. Drawing the same shapes slowly
and perfectly trains your eye to see segment rhythm, and the finished sheet becomes a personal
template library. Next time you need a 10 px circle or a 2:1 roof, you copy it instead of guessing.

## The layout

Split the canvas mentally into four 16×16 quarters:

| Quarter | What goes there |
| --- | --- |
| Top-left | A **slope fan**: 1:1, 2:1, 3:1 and 1:2 lines from one shared starting point |
| Top-right | **Circles**: a 10 px, a 6 px and a 4 px one, from the templates |
| Bottom-left | A **roof triangle** with 2:1 sides, and a **rounded rectangle** |
| Bottom-right | A 16 px **shaded ball** with outline, shadow and highlight |

## Your canvas

<PixelEditor :width="32" :height="32" palette="craft16" id="m02-lab-shapes" title="Clean shapes sheet" />

## Steps

### 1. The slope fan (10 min)

Pick a starting point near the bottom-left of the top-left quarter. From it, draw four lines up and
to the right, each in its own color so you can tell them apart:

* **1:1** (one across, one up) in ink,
* **2:1** (two across, one up) in blue,
* **3:1** (three across, one up) in red,
* **1:2** (one across, two up) in green.

*Look for:* every segment in a line has the same length. Count them. Use Shift-click line tools or
place pixels one by one.

### 2. Circles from templates (10 min)

In the top-right quarter, draw a **10 px**, a **6 px** and a **4 px** circle outline. Draw them from
memory first, then compare with the templates in [Curves & circles](/modules/02-lines-shapes/02-curves-circles).

*Look for:* symmetry in all four quarters of each circle; segments that never go backwards.

### 3. Roof and rounded box (10 min)

In the bottom-left quarter, draw a **triangle roof** 16 px wide with 2:1 sides and a horizontal base.
Below it, a **rounded rectangle** about 14×7: straight sides, with each corner cut by a single
diagonal pixel.

*Look for:* both roof sides use exactly the same recipe; all four rounded corners match.

### 4. The shaded ball (15 min)

In the bottom-right quarter, draw a **16 px circle** using the 6-2-1-2-6 sequence, fill it with a
blue, add a dark blue crescent on the bottom-right and a small light highlight on the top-left.

*Look for:* the shadow edge is itself a smooth curve; the highlight is a small solid cluster.

### 5. Cleanup pass (10 min)

Run the routine from [lesson 3](/modules/02-lines-shapes/03-jaggies-doubles) over the whole sheet:

1. Remove every accidental **double** (L-corner).
2. Fix every **jaggy** (odd segment).
3. Delete or merge every **orphan** pixel in the ball's shading.
4. Check the sheet at 1×.

### 6. Review (5 min)

Compare your sheet with the reference below and go through the checklist.

::: details Reference solution
One possible sheet. Each slope has its own color, the circles follow the templates, the roof uses
2:1 on both sides, the box has four matching corners and the ball uses three blues plus white.

<PixelArt caption="A clean 32×32 shapes sheet." :colors="{ k: '#1a1423', c: '#3b7dd8', r: '#c83f49', g: '#4d9b54', b: '#1f3f6e', s: '#7fd1e8', w: '#f4f1e8', t: '#d9a066', n: '#6b4e71', y: '#ffd166' }" :rows="['................................', '.......g......k.....kkkk.....kk.', '.......g.....k....kk....kk..k..k', '......g.....k.....k......k..k..k', '......g....k.....k........k..kk.', '.....g....k......k........k.....', '.....g...k.......k........k.....', '....g...k........k........k.....', '....g..k.....cc...k......k......', '...g..k....cc.....kk....kk.kkkk.', '...g.k...cc..rrr....kkkk..k....k', '..g.k..cc.rrr.............k....k', '..gk.ccrrr................k....k', '.gkccrr...................k....k', '.kcr.......................kkkk.', '................................', '.......kk............kkkkkk.....', '.....kk..kk........kkcccccckk...', '...kk......kk.....kcccccccccck..', '.kk..........kk..kccswcccccccbk.', 'kkkkkkkkkkkkkkkk.kcswccccccccck.', '................kccsccccccccccbk', '................kcccccccccccccbk', '................kcccccccccccccbk', '...kkkkkkkkkk...kccccccccccccbbk', '..k..........k..kccccccccccccbbk', '.k............k.kcccccccccccbbbk', '.k............k..kcccccccccbbbk.', '.k............k..kccccccccbbbbk.', '..k..........k....kcccccbbbbbk..', '...kkkkkkkkkk......kkbbbbbbkk...', '.....................kkkkkk.....']" />

Notice that all four slopes start from the same pixel and the lines never touch each other's
segments except at the origin. Every circle is symmetric, and the ball's shadow edge steps
smoothly around the curve.
:::

## Self-review checklist

- [ ] Every straight line has segments of one length (or a short repeating pattern).
- [ ] The 1:1, 2:1, 3:1 and 1:2 lines are all present and correct.
- [ ] Each circle is symmetric and its segments grow and shrink without going backwards.
- [ ] The roof sides use the same recipe; the rounded box has four identical corners.
- [ ] No accidental doubles anywhere.
- [ ] No orphan pixels in the ball's shading.
- [ ] At 1×, every line looks straight and every curve looks round.

## Exercises

1. **Odd circles:** add 5, 7 and 9 px circles. Where does the single center pixel sit?
2. **Ellipses:** draw a 16×8 ellipse by stretching the flats of an 8 px circle horizontally.
3. **Patterned slope:** add a 2-1-2-1 line to the fan, between the 1:1 and 2:1 lines.
4. **Outline styles:** copy the ball and give the copy a dark blue outline instead of ink. Compare.

## Stretch goals

- Recreate the sheet in **Aseprite**, **LibreSprite** or **Pixelorama**, using the shape tools for a
  first draft and fixing every segment by hand. Note which tool shapes needed the most fixing.
- Turn on **pixel-perfect** (Aseprite or Pixelorama) and draw the circles freehand. How close do you
  get without cleanup?
- Make a 64×64 version with circles up to 32 px and a 4:1 slope. Do the segment rules still hold?
- Save the sheet as your personal template file and add to it as the course goes on. Track it in
  your [sketchbook](/sketchbook).

## What you practiced

- Clean slopes as segment recipes ([lesson 1](/modules/02-lines-shapes/01-pixel-perfect-lines)).
- Smooth curves and circle templates ([lesson 2](/modules/02-lines-shapes/02-curves-circles)).
- Hunting jaggies, doubles and orphans ([lesson 3](/modules/02-lines-shapes/03-jaggies-doubles)).
- Clean outlines around a shaded form ([lesson 4](/modules/02-lines-shapes/04-outlines)).

Next up: [Module 03 — Color & Palettes](/modules/03-color/), where your clean shapes get color that
works as hard as your lines do.
