# Curves & circles

> After this lesson you can draw smooth pixel curves by controlling how segment lengths grow and
> shrink, and you can draw clean circles from 4 to 16 pixels across without fighting the ellipse
> tool.

## Why it matters

Round things are everywhere: heads, eyes, coins, bubbles, wheels, fruit, the belly of a potion.
Beginners often find that their circles look like potatoes and their curves look like broken
staircases. The ellipse tool does not always help: at small sizes it produces lumpy shapes, and
it gives you no idea *why* they are lumpy.

The good news is that curves follow the same logic as the straight lines from the
[previous lesson](/modules/02-lines-shapes/01-pixel-perfect-lines). A straight line repeats the
same segment length. A curve **changes** the segment length, gradually. Once you see that, curves
stop being a matter of luck.

## A curve is a line that changes its mind slowly

Look at a smooth curve up close and you will find segments whose lengths **increase or decrease
step by step**: 1, 1, 2, 3, 4 as the curve flattens, then 4, 3, 2, 1, 1 as it steepens again. The
sudden jumps are what make a curve look lumpy.

<div class="pixel-row">
<PixelArt verdict="good" caption="Segments 1-1-2-3-4-3-2-1-1: they grow and shrink smoothly." :colors="{ k: '#1a1423' }" :rows="['k................k', '.k..............k.', '..kk..........kk..', '....kkk....kkk....', '.......kkkk.......', '..................']" />
<PixelArt verdict="bad" caption="Segments 1-3-1-2-4-1-3-2-1: same width, but full of kinks." :colors="{ k: '#1a1423' }" :rows="['k................k', '.kkk...........kk.', '....k.......kkk...', '.....kk....k......', '.......kkkk.......', '..................']" />
</div>

The rule of thumb:

1. **Lengths change gradually.** Going from 1 to 2 to 3 is smooth. Jumping from 1 to 3 and back to
   1 is a kink.
2. **Never go backwards.** On one side of a curve, the segments should only grow (or only shrink).
   A 3 followed by a 2 followed by a 3 is a bump.
3. **Use symmetry.** If a shape is symmetrical, mirror the segment sequence exactly on the other
   side.

Here is the same idea on a quarter arc, the building block of circles and rounded corners:

<div class="pixel-row">
<PixelArt verdict="good" caption="1-1-2-3-5: each segment is at least as long as the one before." :colors="{ k: '#1a1423' }" :rows="['k...........', '.k..........', '..kk........', '....kkk.....', '.......kkkkk']" />
<PixelArt verdict="bad" caption="1-2-1-3-5: the 2 then 1 makes a visible notch." :colors="{ k: '#1a1423' }" :rows="['k...........', '.kk.........', '...k........', '....kkk.....', '.......kkkkk']" />
</div>

::: tip 🔍 Zoom out
A useful check: at a curve's steepest part, segments are **vertical** runs; at its flattest part,
they are long **horizontal** runs. In between, the lengths should pass through every size in order
(1, 2, 3…) without skipping back.
:::

## Circles: a curve that comes back to where it started

A circle is four identical quarter arcs, mirrored. That means you only ever need to design **one
eighth** of it: from the flat top to the 45° point. The rest is mirrored. Notice the structure every
clean circle shares:

* **Flats** at the top, bottom, left and right (the longest segments).
* **Diagonal corners** near 45°, where the segments are 1 pixel long.
* **Connectors** in between, with lengths that step smoothly from the flats to the corners.

At small sizes there is very little room for any of that, so artists reuse proven **templates**.
Learn these and you will never need the ellipse tool for small circles:

<div class="pixel-row">
<PixelArt caption="4 px" :colors="{ k: '#1a1423' }" :rows="['.kk.', 'k..k', 'k..k', '.kk.']" />
<PixelArt caption="6 px" :colors="{ k: '#1a1423' }" :rows="['.kkkk.', 'k....k', 'k....k', 'k....k', 'k....k', '.kkkk.']" />
<PixelArt caption="8 px" :colors="{ k: '#1a1423' }" :rows="['..kkkk..', '.k....k.', 'k......k', 'k......k', 'k......k', 'k......k', '.k....k.', '..kkkk..']" />
<PixelArt caption="10 px" :colors="{ k: '#1a1423' }" :rows="['...kkkk...', '.kk....kk.', '.k......k.', 'k........k', 'k........k', 'k........k', 'k........k', '.k......k.', '.kk....kk.', '...kkkk...']" />
<PixelArt caption="12 px" :colors="{ k: '#1a1423' }" :rows="['....kkkk....', '..kk....kk..', '.k........k.', '.k........k.', 'k..........k', 'k..........k', 'k..........k', 'k..........k', '.k........k.', '.k........k.', '..kk....kk..', '....kkkk....']" />
<PixelArt caption="16 px" :colors="{ k: '#1a1423' }" :rows="['.....kkkkkk.....', '...kk......kk...', '..k..........k..', '.k............k.', '.k............k.', 'k..............k', 'k..............k', 'k..............k', 'k..............k', 'k..............k', 'k..............k', '.k............k.', '.k............k.', '..k..........k..', '...kk......kk...', '.....kkkkkk.....']" />
</div>

Read the 16 px circle's top-left eighth: a flat of 6 across the top, then a segment of 2, then 1,
then vertical runs of 2 and 6 down the side. That is **6-2-1-2-6** all the way round: smooth growth
and shrinkage, perfectly mirrored.

| Diameter | Segment sequence (one quarter) | Notes |
| --- | --- | --- |
| 4 | 2 – 2 | Really a rounded square; reads as round at 1× |
| 6 | 4 – 4 | Corners cut by one pixel |
| 8 | 4 – 1 – 4 | The 1 makes the corner |
| 10 | 4 – 2 – 2 – 4 | The horizontal and vertical 2s share their corner pixel |
| 12 | 4 – 2 – 2 – 4 | Very round, a favorite for coins and heads |
| 16 | 6 – 2 – 1 – 2 – 6 | Room for shading and highlights |

Odd diameters (5, 7, 9) have a single center pixel instead of a center pair. They are useful when
something needs to sit exactly in the middle, like a pupil or a gem.

::: tip 🖌️ Studio tip
The ellipse tools in Aseprite, LibreSprite, Pixelorama and Piskel are fine for a first draft. Draw
the circle, then **inspect the segments** of one quarter and fix any that break the progression.
Better yet, keep a small sheet of your favorite circle templates and copy-paste them.
:::

## Lumpy vs. clean

Freehand circles and tool circles at odd sizes often come out lumpy: one side flatter, a corner too
sharp, a segment that jumps. Compare:

<div class="pixel-row">
<PixelArt verdict="bad" caption="Lumpy: uneven flats, a dent on the left, a pointy bottom right." :colors="{ k: '#1a1423' }" :rows="['...kkkkk....', '..k.....kk..', '.k........k.', 'k.........k.', 'k..........k', 'k..........k', '.k.........k', 'k..........k', '.k........k.', '..k......k..', '..kkk...kk..', '.....kkk....']" />
<PixelArt verdict="good" caption="Clean 12 px template: the same 4-2-2-4 steps on every side." :colors="{ k: '#1a1423' }" :rows="['....kkkk....', '..kk....kk..', '.k........k.', '.k........k.', 'k..........k', 'k..........k', 'k..........k', 'k..........k', '.k........k.', '.k........k.', '..kk....kk..', '....kkkk....']" />
</div>

## Curves that are not circles

Most curves in real sprites are not circles: the bend of a tail, the brim of a hat, the swoop of hair.
The same rules apply. Plan the **sequence** before you draw: where is the curve steepest (short or
vertical segments), where is it flattest (long segments), and make the lengths travel smoothly
between those two points. Ellipses are simply circles whose flats are longer on one axis: a wide
ellipse has long horizontal flats and short vertical ones.

## ▶ Walkthrough

<PixelPlayer
  title="Building a 16 px ball from segments"
  :colors="{ k: '#1a1423', c: '#3b7dd8', b: '#1f3f6e', s: '#7fd1e8', w: '#f4f1e8' }"
  :steps="[
    { label: 'Empty 16 by 16', rows: ['................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................'], say: 'We will build a sixteen pixel circle by hand, using the segment sequence six, two, one, two, six.' },
    { label: 'Four flats', rows: ['.....kkkkkk.....', '................', '................', '................', '................', 'k..............k', 'k..............k', 'k..............k', 'k..............k', 'k..............k', 'k..............k', '................', '................', '................', '................', '.....kkkkkk.....'], say: 'First the four longest segments: six pixels at the top and bottom, and six pixels down each side. They fix the size and keep the circle symmetrical.' },
    { label: 'Diagonal corners', rows: ['.....kkkkkk.....', '................', '..k..........k..', '................', '................', 'k..............k', 'k..............k', 'k..............k', 'k..............k', 'k..............k', 'k..............k', '................', '................', '..k..........k..', '................', '.....kkkkkk.....'], say: 'Next one pixel near each forty five degree point. This is where the curve turns from mostly horizontal to mostly vertical.' },
    { label: 'Connectors', rows: ['.....kkkkkk.....', '...kk......kk...', '..k..........k..', '.k............k.', '.k............k.', 'k..............k', 'k..............k', 'k..............k', 'k..............k', 'k..............k', 'k..............k', '.k............k.', '.k............k.', '..k..........k..', '...kk......kk...', '.....kkkkkk.....'], say: 'Now we join them. Two pixel segments next to the top and bottom flats, and two pixel vertical runs next to the side flats. The lengths step down from six to two to one, then back up to two and six.' },
    { label: 'Fill', rows: ['.....kkkkkk.....', '...kkcccccckk...', '..kcccccccccck..', '.kcccccccccccck.', '.kcccccccccccck.', 'kcccccccccccccck', 'kcccccccccccccck', 'kcccccccccccccck', 'kcccccccccccccck', 'kcccccccccccccck', 'kcccccccccccccck', '.kcccccccccccck.', '.kcccccccccccck.', '..kcccccccccck..', '...kkcccccckk...', '.....kkkkkk.....'], say: 'A flat blue fill. Look at the small preview: it already reads as a perfect round shape.' },
    { label: 'Shadow', rows: ['.....kkkkkk.....', '...kkcccccckk...', '..kcccccccccck..', '.kcccccccccccbk.', '.kcccccccccccck.', 'kcccccccccccccbk', 'kcccccccccccccbk', 'kcccccccccccccbk', 'kccccccccccccbbk', 'kccccccccccccbbk', 'kcccccccccccbbbk', '.kcccccccccbbbk.', '.kccccccccbbbbk.', '..kcccccbbbbbk..', '...kkbbbbbbkk...', '.....kkkkkk.....'], say: 'A dark blue crescent on the bottom right, following the curve. The shadow has its own smooth edge, so it uses the same segment logic.' },
    { label: 'Highlight', rows: ['.....kkkkkk.....', '...kkcccccckk...', '..kcccccccccck..', '.kccswcccccccbk.', '.kcswccccccccck.', 'kccsccccccccccbk', 'kcccccccccccccbk', 'kcccccccccccccbk', 'kccccccccccccbbk', 'kccccccccccccbbk', 'kcccccccccccbbbk', '.kcccccccccbbbk.', '.kccccccccbbbbk.', '..kcccccbbbbbk..', '...kkbbbbbbkk...', '.....kkkkkk.....'], say: 'A small highlight near the top left in light blue and white. The ball now has volume and a clear light direction.' },
    { label: 'Judge at 1x', say: 'Every quarter of the outline uses the same sequence, mirrored. That symmetry is what makes a pixel circle look round instead of lumpy.' },
  ]"
/>

## Try it

1. Copy the 8, 10 and 12 px circle templates onto the canvas from memory, then check them against
   the figures.
2. Draw a wide **ellipse** about 16×10 by stretching the flats of the 10 px circle horizontally.
3. Draw an S-shaped curve (like a tail) where each half follows a smooth 1-1-2-3 progression.

<PixelEditor :width="24" :height="24" palette="craft16" id="m02-l02-circles" title="Circles & curves" />

## Common pitfalls

::: warning Going backwards in the sequence
A 1-2-1 or 3-2-3 inside one side of a curve creates a notch or a bump. Within a quarter, segments
should only grow or only shrink.
:::

::: warning Too-sharp corners
Jumping straight from a long flat to a 1-pixel diagonal makes a circle look like an octagon. Add a
connector segment (2 or 3) between them.
:::

::: warning Breaking symmetry by accident
If one quarter is 6-2-1-2-6 and another is 6-1-2-2-6, the circle wobbles. Draw one quarter, then
use your editor's mirror or symmetry mode for the rest.
:::

::: warning Trusting the ellipse tool at small sizes
Tool circles at 7, 9 or 11 pixels are often uneven. Use templates or fix the segments by hand.
:::

## Quiz

<Quiz :questions="[
  { q: 'What makes a pixel curve look smooth?', options: ['Using as many pixels as possible', 'Segment lengths that increase or decrease gradually', 'Always using 1 pixel segments', 'Anti-aliasing every corner'], answer: 1, explain: 'Smooth curves change their segment length step by step. Sudden jumps read as kinks.' },
  { q: 'Which sequence describes a smooth quarter arc?', options: ['1-3-1-4', '2-1-2-1', '3-2-3-5', '1-1-2-3-5'], answer: 3, explain: 'Each segment is equal to or longer than the one before, with no going back.' },
  { q: 'The sequence 6-2-1-2-6 describes which template?', options: ['A 16 px circle', 'A 4 px circle', 'A 2:1 line', 'An 8 px circle'], answer: 0, explain: 'The 16 px circle has 6 px flats, 2 px connectors and 1 px diagonal corners.' },
  { q: 'Why might you choose an odd circle diameter like 7?', options: ['Odd circles are always rounder', 'Game engines require odd sizes', 'It has a single center pixel, useful for things that must sit exactly in the middle', 'It uses fewer colors'], answer: 2, explain: 'Even diameters have a center pair; odd ones have a true center pixel.' },
]" />

## Key takeaways

- A curve is a line whose **segment lengths change gradually**: 1, 1, 2, 3… then back down.
- Within one side of a curve, segments should **never go backwards**.
- Circles are four mirrored quarters: **flats**, **connectors** and **diagonal corners**.
- Memorize small **templates** (4–16 px) instead of trusting the ellipse tool.
- Plan the sequence first: steep parts get short or vertical segments, flat parts get long ones.
