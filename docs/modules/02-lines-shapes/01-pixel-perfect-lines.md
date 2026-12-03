# Pixel-perfect lines & slopes

> After this lesson you can draw straight lines at clean angles (1:1, 2:1, 3:1 and their steep
> versions), keep their segments consistent, and recognize when a line will look broken before you
> draw it.

## Why it matters

You draw a sword, a roof or a table edge with the line tool, and it looks... wrong. Not curved, not
straight, just a little bit broken, like a zipper with a missing tooth. You zoom in and every pixel
seems fine. The problem is not any one pixel. It is the **rhythm** of the line.

On a grid, a diagonal line cannot be truly straight. It is always a staircase. Our eye forgives the
staircase as long as the steps are **regular**, and it immediately notices when they are not. Learn
to control that rhythm and every edge you draw (swords, roofs, floors, hair, outlines) will look
confident and deliberate.

## A line is a stack of segments

Zoom into any diagonal pixel line and you will see it is made of short horizontal (or vertical)
**segments**, each one pixel higher or lower than the last. The length of those segments decides
the angle:

* Segments of **1** pixel, each one step up: a 45° line, called **1:1**.
* Segments of **2**: a gentler line, **2:1** (two across, one up).
* Segments of **3**: flatter still, **3:1**.
* Vertical segments of **2**: a steep line, **1:2** (one across, two up).

<div class="pixel-row">
<PixelArt caption="1:1, one across, one up (45°)." :colors="{ k: '#1a1423' }" :rows="['...........k....', '..........k.....', '.........k......', '........k.......', '.......k........', '......k.........', '.....k..........', '....k...........', '...k............']" />
<PixelArt caption="2:1, two across, one up." :colors="{ k: '#1a1423' }" :rows="['................', '..............kk', '............kk..', '..........kk....', '........kk......', '......kk........', '....kk..........', '..kk............', 'kk..............']" />
<PixelArt caption="3:1, three across, one up." :colors="{ k: '#1a1423' }" :rows="['................', '................', '................', '.............kkk', '..........kkk...', '.......kkk......', '....kkk.........', '.kkk............', '................']" />
<PixelArt caption="1:2, one across, two up (steep)." :colors="{ k: '#1a1423' }" :rows="['.........k......', '........k.......', '........k.......', '.......k........', '.......k........', '......k.........', '......k.........', '.....k..........', '.....k..........']" />
</div>

Think of the ratio as a **recipe**: "two across, one up, repeat". As long as you repeat the same
recipe, the line reads as perfectly straight.

| Slope | Recipe | Roughly | Typical use |
| --- | --- | --- | --- |
| 1:1 | 1 across, 1 up | 45° | Swords, staircases, isometric details |
| 2:1 | 2 across, 1 up | 27° | **Isometric pixel art**, roofs, gentle ramps |
| 3:1 | 3 across, 1 up | 18° | Low roofs, horizons, shallow slopes |
| 1:2 | 1 across, 2 up | 63° | Steep edges, tall roofs, legs and spears |
| 0 or ∞ | all across / all up | 0° / 90° | Floors, walls, frames: always clean |

::: tip 🎮 In real games
The **2:1** line is the backbone of *isometric* pixel art: rooms, buildings and floor tiles seen
from a three-quarter angle. It is popular precisely because it is the cleanest-looking angle after
45°. You will meet it again with tiles in [Module 10](/modules/10-tiles/).
:::

## Consistency beats accuracy

Here is the most important rule in this lesson: **keep segment lengths consistent**. Two lines can
cover exactly the same distance, but the one with even segments looks straight and the other looks
broken:

<div class="pixel-row">
<PixelArt verdict="good" caption="Segments 2-2-2-2-2-2-2-2: reads as one straight line." :colors="{ k: '#1a1423' }" :rows="['..............kk', '............kk..', '..........kk....', '........kk......', '......kk........', '....kk..........', '..kk............', 'kk..............']" />
<PixelArt verdict="bad" caption="Segments 2-3-1-2-3-1-3-1: same distance, but it wobbles." :colors="{ k: '#1a1423' }" :rows="['...............k', '............kkk.', '...........k....', '........kkk.....', '......kk........', '.....k..........', '..kkk...........', 'kk..............']" />
</div>

When you need a line to end at an exact point and the ratio does not divide evenly, it is better to
**move the end point** by a pixel or two than to break the rhythm. A slightly different angle is
invisible; a broken rhythm is obvious.

## Angles in between: repeating patterns

Sometimes 2:1 is too flat and 1:1 too steep. You can still draw a clean line in between, as long as
the segments form a **repeating pattern**. Alternating 2 and 1 (2-1-2-1-2-1…) gives a line between
45° and 27° that still reads as straight, because the pattern itself is regular. Random mixes of 1s
and 2s do not:

<div class="pixel-row">
<PixelArt verdict="good" caption="Pattern 2-1-2-1-2-1: regular, so it reads as straight." :colors="{ k: '#1a1423' }" :rows="['..............k.', '............kk..', '...........k....', '.........kk.....', '........k.......', '......kk........', '.....k..........', '...kk...........', '..k.............', 'kk..............']" />
<PixelArt verdict="bad" caption="Random 1-2-2-1-1-2-1-1-2: the eye sees bumps." :colors="{ k: '#1a1423' }" :rows="['.............k..', '...........kk...', '..........k.....', '.........k......', '.......kk.......', '......k.........', '.....k..........', '...kk...........', '.kk.............', 'k...............']" />
</div>

Short patterns (2-1, 3-2, 2-2-1) work. The longer and more irregular the pattern, the more the line
starts to look like a series of bends. When in doubt, use one of the pure ratios from the table.

## What the line tool does (and when to override it)

Every editor's line tool uses some version of **Bresenham's line algorithm**, a classic method that
walks from one end to the other and, at each step, picks the pixel closest to the ideal mathematical
line. It always produces a connected line with no doubled pixels. But it is optimizing *accuracy*,
not *rhythm*: for most angles it produces uneven segments like 3-2-3-3-2.

That gives you a simple workflow:

1. Click the start point, then hold **Shift** and click the end point (in Aseprite, LibreSprite,
   Pixelorama and Piskel, Shift-click draws a straight line from the last point).
2. If the angle is a pure ratio (1:1, 2:1, 3:1, 1:2…), the tool will usually give you perfect
   segments.
3. If not, look at the segments. Either nudge an endpoint until the pattern is regular, or fix the
   segments by hand.

::: tip 🖌️ Studio tip
Count segments out loud: "two, two, two, three..." The moment you say a different number, you have
found the problem. In Aseprite, holding **Shift** while dragging with the line tool also snaps to
common angles, and many tools show the angle in the status bar while you draw.
:::

::: tip 🔍 Zoom out
At 1×, an uneven segment shows up as a tiny kink or a spot where the line looks thicker. If you see
one in the small preview, zoom in and count.
:::

## Horizontal, vertical and long lines

Perfectly horizontal and vertical lines have no staircase at all, which is why pixel art loves boxes,
frames, floors and walls. Use them when you can; they are free clarity.

Long diagonal lines are harder than short ones, because small irregularities repeat and add up.
Two tricks help:

* **Break long lines into shapes.** A sword blade is rarely one long line; it is a tip, a body and a
  guard, and each part can use its own clean angle.
* **Use the same ratio for parallel edges.** Both sides of a blade, both sides of a roof, the top and
  bottom of a table: same recipe, so they stay parallel.

## ▶ Walkthrough

<PixelPlayer
  title="A house with a clean 2:1 roof"
  :colors="{ k: '#1a1423', r: '#c83f49', t: '#d9a066', c: '#7fd1e8', n: '#6b4e71', y: '#ffd166' }"
  :steps="[
    { label: 'Empty canvas', rows: ['................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................'], say: 'A sixteen by twelve canvas. We will draw a small house whose roof uses only two by one slopes, two pixels across for every pixel down.' },
    { label: 'Apex and first step', rows: ['.......kk.......', '.....kk.........', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................'], say: 'The roof starts with a two pixel peak in the middle. The next segment, also two pixels, sits one row lower and directly to the left.' },
    { label: 'Left slope', rows: ['.......k........', '.....kk.........', '...kk...........', '.kk.............', 'k...............', '................', '................', '................', '................', '................', '................', '................'], say: 'We repeat the recipe: two across, one down, all the way to the edge. Every segment is exactly two pixels, so the slope reads as perfectly straight.' },
    { label: 'Mirror the right', rows: ['.......kk.......', '.....kk..kk.....', '...kk......kk...', '.kk..........kk.', 'k..............k', '................', '................', '................', '................', '................', '................', '................'], say: 'The right side uses the same recipe in the other direction. Same ratio on both sides keeps the roof symmetrical.' },
    { label: 'Eave line', rows: ['.......kk.......', '.....kk..kk.....', '...kk......kk...', '.kk..........kk.', 'kkkkkkkkkkkkkkkk', '................', '................', '................', '................', '................', '................', '................'], say: 'A horizontal line closes the roof. Horizontal and vertical lines have no staircase at all, so they are always clean.' },
    { label: 'Walls and floor', rows: ['.......kk.......', '.....kk..kk.....', '...kk......kk...', '.kk..........kk.', 'kkkkkkkkkkkkkkkk', '..k..........k..', '..k..........k..', '..k..........k..', '..k..........k..', '..k..........k..', '..k..........k..', '..kkkkkkkkkkkk..'], say: 'Two vertical walls and a floor line, set two pixels in from the roof edge so the roof overhangs a little.' },
    { label: 'Fill', rows: ['.......kk.......', '.....kkrrkk.....', '...kkrrrrrrkk...', '.kkrrrrrrrrrrkk.', 'kkkkkkkkkkkkkkkk', '..kttttttttttk..', '..kttttttttttk..', '..kttttttttttk..', '..kttttttttttk..', '..kttttttttttk..', '..kttttttttttk..', '..kkkkkkkkkkkk..'], say: 'Flat colors: red for the roof and sand for the walls. The outline does the shape work, the colors just say what is what.' },
    { label: 'Window and door', rows: ['.......kk.......', '.....kkrrkk.....', '...kkrrrrrrkk...', '.kkrrrrrrrrrrkk.', 'kkkkkkkkkkkkkkkk', '..kttttttttttk..', '..ktcctttttttk..', '..ktccttnnnttk..', '..ktttttnnnttk..', '..ktttttnnnttk..', '..ktttttnnyttk..', '..kkkkkkkkkkkk..'], say: 'A two by two window and a three pixel wide door with one yellow knob. Small rectangles stay crisp because they only use straight lines.' },
    { label: 'Judge at 1x', say: 'At real size the roof edges look like straight lines, not stairs. That is what consistent segments buy you.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="ye21r27kN9I" title="Constructing Lines and Curves in Pixel Art (Tutorial)" author="Brandon James Greer" />

Watch for how the segment lengths are planned before the line is drawn, then compare with the
recipes in the table above.

## Try it

On the canvas below, draw a **slope fan**: from one point near the bottom-left corner, draw a 1:1,
a 2:1, a 3:1 and a 1:2 line. Then draw a 2-1-2-1 patterned line between the 1:1 and 2:1 lines.
Count the segments of each. Finally, try a random-looking angle with Shift-click and fix its
segments by hand.

<PixelEditor :width="24" :height="24" palette="craft16" id="m02-l01-lines" title="Slope fan" />

## Common pitfalls

::: warning Trusting the line tool blindly
The tool picks the most *accurate* pixels, not the most *regular* ones. Always check the segments of
a line at an odd angle.
:::

::: warning Freehand diagonal lines
Dragging the mouse or pen diagonally creates doubles (L-shaped corners) and uneven steps. Use the
line tool or click pixel by pixel. You will meet doubles in detail in
[lesson 3](/modules/02-lines-shapes/03-jaggies-doubles).
:::

::: warning Different ratios on parallel edges
If one side of a blade is 2:1 and the other is 2-1-2-1, the blade will look bent or tapered. Parallel
edges need the same recipe.
:::

::: warning Fighting for the exact endpoint
Breaking the rhythm to hit an exact pixel almost always looks worse than moving the endpoint by one.
:::

## Quiz

<Quiz :questions="[
  { q: 'What does a 2:1 line look like up close?', options: ['Segments of 1 pixel, one step per pixel', 'Segments of 2 pixels across, each one pixel higher than the last', 'Segments of 2 pixels going straight up', 'A random mix of 1 and 3 pixel segments'], answer: 1, explain: 'The ratio is the recipe: two across, one up, repeated.' },
  { q: 'Which line will look the straightest?', options: ['3-2-3-3-2-3', '2-3-1-2-3', '1-2-2-1-1-2', '2-2-2-2-2-2'], answer: 3, explain: 'Equal segments give a perfectly regular rhythm. The others have irregular jumps the eye reads as bumps.' },
  { q: 'You need an angle between 1:1 and 2:1. What is the cleanest option?', options: ['A repeating 2-1-2-1 pattern', 'Freehand drawing', 'Random segments of 1 and 2', 'Draw it at 2:1 and rotate it'], answer: 0, explain: 'A short repeating pattern stays regular, so it still reads as straight.' },
  { q: 'Your Shift-click line has segments 3-3-2-3-3-3. What should you do?', options: ['Leave it, the tool is always right', 'Blur it a little', 'Move an endpoint or fix the odd segment so the rhythm is regular', 'Make the line thicker'], answer: 2, explain: 'The line tool optimizes accuracy. You optimize rhythm by nudging the endpoint or editing segments.' },
  { q: 'Which slope is the classic choice for isometric pixel art?', options: ['1:1', '3:1', '1:3', '2:1'], answer: 3, explain: '2:1 is the cleanest angle after 45°, which is why isometric pixel art is built on it.' },
]" />

## Key takeaways

- A diagonal pixel line is a staircase of **segments**; segment length sets the angle.
- Clean slopes are simple ratios: **1:1, 2:1, 3:1** and steep versions like **1:2**.
- **Consistency beats accuracy**: even segments read as straight, uneven ones look broken.
- In-between angles work as **short repeating patterns** (2-1-2-1).
- Use the line tool with **Shift-click**, then count segments and fix the rhythm by hand.
- Use the **same ratio** on parallel edges and prefer horizontal/vertical lines when you can.
