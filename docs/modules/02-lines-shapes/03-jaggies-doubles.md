# Jaggies, doubles & orphan pixels

> After this lesson you can spot the three most common line and cluster mistakes in pixel art
> (jaggies, doubles and orphan pixels), fix them quickly, and set up your tools so they appear less
> often in the first place.

## Why it matters

Show a pixel artist your sprite and you may hear: "nice, but there are some jaggies on the arm, a
couple of doubles in the outline and an orphan in the shading." It sounds like jargon, but these
three words name the problems that most often make beginner art look messy, even when the shapes,
colors and idea are good.

They are also the easiest problems to fix. Each one is a handful of pixels, and once you can see
them, cleaning a sprite becomes a fast, satisfying final pass. You already met their causes in the
lessons on [lines](/modules/02-lines-shapes/01-pixel-perfect-lines) and
[curves](/modules/02-lines-shapes/02-curves-circles); this lesson is about hunting them down.

## Jaggies: when the rhythm breaks

A **jaggy** is a spot where a line or curve breaks its regular pattern and creates a visible kink,
step or bump. In a straight line it is one segment of the wrong length; in a curve it is a segment
that goes "backwards" in the sequence.

<div class="pixel-row">
<PixelArt verdict="good" caption="2:1 line, every segment 2 pixels." :colors="{ k: '#1a1423' }" :rows="['..............kk', '............kk..', '..........kk....', '........kk......', '......kk........', '....kk..........', '..kk............', 'kk..............']" />
<PixelArt verdict="bad" caption="One segment of 1 and one of 3 in the middle: a jaggy." :colors="{ k: '#1a1423' }" :rows="['..............kk', '............kk..', '..........kk....', '.......kkk......', '......k.........', '....kk..........', '..kk............', 'kk..............']" />
</div>

To fix a jaggy, find the segment that breaks the pattern and move pixels until the sequence is
regular again (for lines) or smoothly changing (for curves). Usually you move **one or two pixels**.

::: tip 🔍 Zoom out
Jaggies are much more visible at 1× than when zoomed in, because at 1× your eye follows the whole
line. If a line looks "bent" or "thicker in one spot" in the preview, there is a jaggy there.
:::

## Doubles: the L-shaped corner

A **double** (also called an *L-corner*) happens when a diagonal line has an extra pixel at a
step, so two pixels touch side by side **and** above each other, forming a little "L". It makes the
line look thicker at that point and blurs the clean staircase.

<div class="pixel-row">
<PixelArt verdict="good" caption="Clean 1:1 line: pixels touch only at their corners." :colors="{ k: '#1a1423' }" :rows="['.........k..', '........k...', '.......k....', '......k.....', '.....k......', '....k.......', '...k........', '..k.........']" />
<PixelArt verdict="bad" caption="Doubles: extra pixels form L-shapes and make the line lumpy." :colors="{ k: '#1a1423' }" :rows="['.........k..', '........kk..', '.......k....', '......kk....', '.....kk.....', '....k.......', '...kk.......', '..kk........']" />
</div>

Doubles almost always come from **freehand drawing**. When you drag the mouse diagonally, the
pencil fills every pixel the cursor passes through, including the corner pixels between steps.

The quick test: look at each pixel in a line. If it has a neighbor to the side **and** a neighbor
above or below that also continue the line, one of those is probably a double. Delete the pixel in
the inside corner of the L.

### Pixel-perfect mode

Many editors can remove doubles automatically while you draw:

* **Aseprite**: the *Pixel-perfect* checkbox in the pencil's options bar.
* **Pixelorama**: the *Pixel Perfect* toggle in the pencil tool options.
* Other editors: check the pencil options; if there is no such setting, draw slowly or use the
  line tool for diagonals.

With pixel-perfect on, freehand strokes come out as clean one-pixel lines. Turn it **off** when you
fill areas or draw deliberately thick lines, because it will also remove pixels you meant to keep.

::: tip 🖌️ Studio tip
Pixel-perfect mode removes doubles, but it does not fix **jaggies**. A freehand stroke can still have
uneven segments. Use it as a first filter, then check the rhythm by eye.
:::

### When doubles are fine

Not every L-shape is a mistake. Lines that are meant to be **two pixels thick**, deliberate corners
in a box, and outlines where thickness adds weight (the bottom of a character, say) all use doubled
pixels on purpose. The question is always: *did I choose this?* A double is a problem when it is
an accident that makes one part of a line thicker than the rest.

## Orphan pixels: lonely and noisy

An **orphan pixel** is a single pixel of a color that touches no other pixel of the same color. Inside
shading, orphans look like dust or noise; they break up clusters and make a surface look dirty.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Orphans: stray dark, light and white pixels scattered on the ball." :colors="{ k: '#1a1423', c: '#3b7dd8', b: '#1f3f6e', s: '#7fd1e8', w: '#f4f1e8' }" :rows="['.....kkkkkk.....', '...kkcccccckk...', '..kcccccccccck..', '.kccswcccccccbk.', '.kcswcccccsccck.', 'kccsccccccccccbk', 'kccccccbccccccbk', 'kcccccccccccccbk', 'kcccccccccccwbbk', 'kccccccccccccbbk', 'kcccccccccccbbbk', '.kcccbcccccbbbk.', '.kccccccscbbbbk.', '..kcccccbbbbbk..', '...kkbbbbbbkk...', '.....kkkkkk.....']" />
<PixelArt verdict="good" caption="Clean: every color forms a solid cluster with a clear job." :colors="{ k: '#1a1423', c: '#3b7dd8', b: '#1f3f6e', s: '#7fd1e8', w: '#f4f1e8' }" :rows="['.....kkkkkk.....', '...kkcccccckk...', '..kcccccccccck..', '.kccswcccccccbk.', '.kcswccccccccck.', 'kccsccccccccccbk', 'kcccccccccccccbk', 'kcccccccccccccbk', 'kccccccccccccbbk', 'kccccccccccccbbk', 'kcccccccccccbbbk', '.kcccccccccbbbk.', '.kccccccccbbbbk.', '..kcccccbbbbbk..', '...kkbbbbbbkk...', '.....kkkkkk.....']" />
</div>

To fix an orphan, ask what it was meant to do:

* **Nothing?** Delete it (paint it with the surrounding color).
* **Part of a shadow or highlight?** Join it to that cluster or grow it into a small cluster of its own.
* **A deliberate detail** (an eye, a star, a sparkle)? Keep it. A single pixel with a clear job is
  not an orphan in the bad sense; it is a decision.

You will learn much more about clusters and noise in [Module 05](/modules/05-aa-dithering/).

## A cleanup routine

Make this your last step on every sprite (it was step 7 of the pipeline in
[Module 01](/modules/01-pixels-canvas/04-first-sprite)):

1. **Outline pass:** follow the outline with your eye and remove every unintended double.
2. **Rhythm pass:** check straight edges for even segments and curves for smooth sequences.
3. **Cluster pass:** look for single pixels inside shading and decide: delete, merge or keep.
4. **1× check:** look at the small preview. Anything that still looks bumpy or dirty, zoom in and fix.

## ▶ Walkthrough

<PixelPlayer
  title="Cleaning up a freehand hill"
  :colors="{ k: '#1a1423', g: '#4d9b54', l: '#a7d468' }"
  :steps="[
    { label: 'Freehand stroke', rows: ['..............k.....', '..........k.........', '.......kkk.kk.......', '....kkk......kkkk...', '..kkk...........kkk.', '.kk...............k.', 'kk.................k'], say: 'Here is a hill drawn freehand with the mouse. It is roughly right, but it has doubles, a bump on top and a stray pixel in the sky.' },
    { label: 'Doubles on the left', rows: ['..............k.....', '..........k.........', '.......kkk.kk.......', '....kkk......kkkk...', '..kk............kkk.', '.k................k.', 'k..................k'], say: 'On the left side, three pixels sat in the inside corners of the steps, forming little L shapes. We delete them and the slope becomes a clean staircase.' },
    { label: 'Doubles on the right', rows: ['..............k.....', '..........k.........', '.......kkk.kk.......', '....kkk......kkk....', '..kk............kk..', '.k................k.', 'k..................k'], say: 'The same on the right side: two doubled corners removed. Now both slopes are one pixel thick everywhere.' },
    { label: 'Fix the jaggy', rows: ['..............k.....', '....................', '.......kkkkkk.......', '....kkk......kkk....', '..kk............kk..', '.k................k.', 'k..................k'], say: 'One pixel of the top segment was a row too high, making a bump. We move it down so the top is one flat run of six pixels.' },
    { label: 'Remove the orphan', rows: ['....................', '....................', '.......kkkkkk.......', '....kkk......kkk....', '..kk............kk..', '.k................k.', 'k..................k'], say: 'The lonely pixel in the sky touches nothing. It has no job, so it goes. The segments now read one, one, two, three, six, three, two, one, one.' },
    { label: 'Fill the hill', rows: ['....................', '....................', '.......kkkkkk.......', '....kkkllllllkkk....', '..kklllgggggglllkk..', '.kllggggggggggggllk.', 'klgggggggggggggggglk'], say: 'With a clean outline the fill is easy: a light green band along the top edge and green below. The clean line makes the whole hill look calm and solid.' },
    { label: 'Judge at 1x', say: 'Compare the first frame with this one at real size. Five small fixes, and the hill went from scribbled to deliberate.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="tsO2tIljR0s" title="How to Use Jaggies and Doubles Like a PRO in Pixel Art" author="Cotufa" />

A short look at the same problems, including cases where breaking the rules is a deliberate choice.

## Try it

1. On the canvas below, draw a quick freehand circle and a freehand wavy line with the mouse,
   dragging fast and without any cleanup.
2. Run the cleanup routine: remove doubles, fix jaggies, delete or merge orphans.
3. Redraw the same shapes with pixel-perfect on in Aseprite or Pixelorama (if you have them) and
   compare how much cleanup each needed.

<PixelEditor :width="24" :height="24" palette="craft16" id="m02-l03-cleanup" title="Cleanup practice" />

## Common pitfalls

::: warning Deleting deliberate detail
Not every single pixel is an orphan. Eyes, sparkles and tiny highlights are single pixels on purpose.
Ask what the pixel does before removing it.
:::

::: warning Leaving pixel-perfect on for everything
It also removes pixels from thick lines and fills. Switch it on for line work and off for blocking
in and filling.
:::

::: warning Fixing doubles but not rhythm
A line can be free of doubles and still wobble. Check segment lengths after removing doubles.
:::

::: warning Cleaning too early
Polishing pixels on a shape you might still redraw wastes time. Clean up at the end, after
silhouette and shading are settled.
:::

## Quiz

<Quiz :questions="[
  { q: 'What is a double?', options: ['A line drawn twice in two colors', 'An extra pixel in the corner of a step, forming an L-shape', 'Two sprites overlapping', 'A 2× scaled pixel'], answer: 1, explain: 'Doubles are L-shaped corners, usually from freehand strokes, that thicken a diagonal line.' },
  { q: 'What does pixel-perfect mode do?', options: ['Fixes jaggies in lines', 'Snaps lines to 2:1', 'Removes doubles while you draw freehand', 'Removes orphan pixels in shading'], answer: 2, explain: 'Pixel-perfect removes L-corners from strokes. Jaggies and orphans still need your eye.' },
  { q: 'Which is the best description of a jaggy?', options: ['A segment that breaks a line or curve rhythm and creates a kink', 'Any diagonal line', 'A dithering pattern', 'A pixel of the outline color'], answer: 0, explain: 'Jaggies are irregular segments: a 2-2-1-3-2 line or a curve that goes backwards in its sequence.' },
  { q: 'You find a single white pixel on a character eye. Should you delete it?', options: ['Yes, single pixels are always orphans', 'Only if the sprite is 32×32 or larger', 'Yes, white pixels are not allowed in shading', 'Not if it is a deliberate highlight with a clear job'], answer: 3, explain: 'An orphan is an accidental, purposeless pixel. A catchlight in an eye is a decision.' },
]" />

## Key takeaways

- **Jaggies** are breaks in a line's or curve's rhythm; fix the odd segment.
- **Doubles** are L-shaped corners from freehand strokes; remove the inside-corner pixel.
- **Pixel-perfect mode** (Aseprite, Pixelorama) prevents doubles but not jaggies.
- **Orphan pixels** are lonely, purposeless pixels; delete, merge or keep them on purpose.
- End every sprite with a **cleanup routine**: outline, rhythm, clusters, 1× check.
