# Your first sprite, start to finish

> After this lesson you can take a small sprite from an empty canvas to a finished, readable piece
> using a repeatable order of steps: plan, silhouette, outline, flat colors, shading, highlights,
> cleanup and a final check at 1×.

## Why it matters

Most beginners draw the way they doodle: start with an eye or a shiny detail, then keep adding
until the canvas is full. The result is a sprite where every part was polished before the whole
thing worked. The proportions are off, the light comes from three directions, and fixing it means
repainting everything.

Professional pixel artists almost all follow some version of the same **pipeline**. Each step
answers one question, and you only move on when the answer is yes. The order matters because big
decisions (shape, value) are cheap to change early and expensive to change late. Learn the pipeline
once on a tiny potion and you can reuse it for every sprite you ever make.

## The pipeline at a glance

| Step | The question it answers | Typical colors |
| --- | --- | --- |
| 1. Plan | How big, which palette, where is the light? | none yet |
| 2. Silhouette | Is the shape recognizable as a solid blob? | 1 |
| 3. Outline | Are the edges clean and the parts separated? | 1 |
| 4. Flat colors | Does each material have its own color? | 3–5 |
| 5. Shading | Does it have volume and one light direction? | +1 per material |
| 6. Highlights | Where is it shiny or brightest? | +1 |
| 7. Cleanup | Any stray pixels, jaggies or noise left? | no new colors |
| 8. Judge at 1× | Does it read at its real size? | — |

Notice the color column: you add colors **slowly**. A first sprite rarely needs more than 6 to 8.

## Step 1: Plan before you place

Three quick decisions prevent most problems:

* **Size.** An item like a potion fits comfortably in 16×16 (you learned why in
  [Canvas size & resolution](/modules/01-pixels-canvas/02-canvas-resolution)).
* **Palette.** Pick a handful of colors up front: an outline, one ramp of 2–3 shades for the main
  material, and a couple of accent colors. We will use eight colors from *Craft 16*, plus a
  deep purple that only appears in the silhouette stage:

<PaletteSwatch title="Potion palette" :colors="['#1a1423', '#3d2b4a', '#d9a066', '#f08a4b', '#a8a0b8', '#f4f1e8', '#2e5c4b', '#4d9b54', '#a7d468']" />

* **Light.** Decide where the light comes from and write it down. The convention is **top-left**;
  it is not a law, but whichever you pick must stay the same for the whole sprite.

## Step 2: Silhouette first

A **silhouette** is the sprite filled with a single dark color. If people cannot guess what it is
from the silhouette, no amount of shading will save it. Players see silhouettes first, especially
when things move fast or are small on screen.

A potion needs three silhouette clues: a **cork** on top, a **thin neck**, and a **round belly**.
Compare:

<div class="pixel-row">
<PixelArt verdict="good" caption="Cork, neck, round belly: reads as a potion with no color at all." :colors="{ p: '#3d2b4a' }" :rows="['......pppp......', '......pppp......', '......pppp......', '.....pppppp.....', '......pppp......', '......pppp......', '....pppppppp....', '...pppppppppp...', '..pppppppppppp..', '.pppppppppppppp.', '.pppppppppppppp.', '.pppppppppppppp.', '.pppppppppppppp.', '..pppppppppppp..', '...pppppppppp...', '................']" />
<PixelArt verdict="bad" caption="A plain box: could be a jar, a crate, a book or a door." :colors="{ p: '#3d2b4a' }" :rows="['................', '................', '....pppppppp....', '....pppppppp....', '...pppppppppp...', '...pppppppppp...', '...pppppppppp...', '...pppppppppp...', '...pppppppppp...', '...pppppppppp...', '...pppppppppp...', '...pppppppppp...', '...pppppppppp...', '...pppppppppp...', '................', '................']" />
</div>

::: tip 🖌️ Studio tip
Block in the silhouette with the **fill bucket** and a large **rectangle** or **ellipse** tool, then
nudge the edges pixel by pixel. In Aseprite, LibreSprite, Pixelorama and Piskel the shape tools
draw in your current color with no smoothing. Do this on its own layer so you can tweak it later.
:::

## Step 3: Outline

Turn the silhouette into an outline: keep the edge pixels dark and clear the inside. Watch for
**clean curves**: the steps along the round belly should grow and shrink smoothly (one, then two,
then three pixels…) rather than jumping randomly. You will study exactly how in
[Module 02](/modules/02-lines-shapes/). For now, aim for symmetry and no lumps.

## Step 4: Flat colors

Fill each **material** with one flat color: cork, glass, liquid. No shading yet. Flat colors let
you check that the materials are clearly different in **value** (how light or dark they are). If two
neighboring parts have similar value, they will blur together at 1× no matter how much you shade.

<div class="pixel-row">
<PixelArt caption="Outline only: check the shape and symmetry." :colors="{ k: '#1a1423' }" :rows="['......kkkk......', '......k..k......', '......k..k......', '.....kkkkkk.....', '......k..k......', '......k..k......', '....kk....kk....', '...k........k...', '..k..........k..', '.k............k.', '.k............k.', '.k............k.', '.k............k.', '..k..........k..', '...kkkkkkkkkk...', '................']" />
<PixelArt caption="Flat colors: cork, empty glass and liquid each get one color." :colors="{ k: '#1a1423', t: '#d9a066', a: '#a8a0b8', g: '#4d9b54' }" :rows="['......kkkk......', '......kttk......', '......kttk......', '.....kkkkkk.....', '......kaak......', '......kaak......', '....kkaaaakk....', '...kaaaaaaaak...', '..kggggggggggk..', '.kggggggggggggk.', '.kggggggggggggk.', '.kggggggggggggk.', '.kggggggggggggk.', '..kggggggggggk..', '...kkkkkkkkkk...', '................']" />
</div>

## Step 5: Shading

Now add **one** darker shade per material on the side away from the light. With light from the
top-left, the shadow falls on the right and along the bottom. Think of the potion as a ball: the
shadow wraps around the curve, thickest at the bottom right.

Two rules keep shading clean on a first sprite:

1. **Follow the form**, not the outline. The shadow is a crescent on the right of the belly, not a
   dark ring around the edge (that is called *pillow shading*, and you will learn to avoid it in
   [Module 04](/modules/04-shading/)).
2. **Use clusters**, not single pixels. Shading made of solid groups reads; scattered dots read as
   dirt.

## Step 6: Highlights

A highlight is the brightest, smallest statement in the image. Glass is shiny, so it gets a crisp
white streak on the lit side; the liquid gets a lighter surface line where light hits it from
above. Keep highlights tiny: if half the sprite is highlighted, nothing is.

## Step 7: Cleanup

Zoom in and hunt for problems you did not intend:

* **Orphan pixels**: single pixels of a color that touch nothing of the same color.
* **Jaggies**: bumps or uneven steps in lines and curves.
* **Noise**: too many colors in a small area.
* **Inconsistent light**: a highlight on the wrong side.

The difference between a finished sprite and a noisy one is often just this step:

<div class="pixel-row">
<PixelArt verdict="bad" caption="Over-detailed: five colors scattered in the liquid turn it into noise." :colors="{ k: '#1a1423', t: '#d9a066', o: '#f08a4b', a: '#a8a0b8', w: '#f4f1e8', g: '#4d9b54', n: '#2e5c4b', l: '#a7d468', s: '#7fd1e8' }" :rows="['......kkkk......', '......kttk......', '......ktok......', '.....kkkkkk.....', '......kwak......', '......kwak......', '....kkwaaakk....', '...kawaaaaaak...', '..klwllllllllk..', '.kngwwsnglwsngk.', '.ksnglwsnglwsnk.', '.kwsnglwsnglwsk.', '.klwsnglwsnglwk.', '..klwsnglwsngk..', '...kkkkkkkkkk...', '................']" />
<PixelArt verdict="good" caption="Clean: clusters of three greens, one light direction, one bubble." :colors="{ k: '#1a1423', t: '#d9a066', o: '#f08a4b', a: '#a8a0b8', w: '#f4f1e8', g: '#4d9b54', n: '#2e5c4b', l: '#a7d468' }" :rows="['......kkkk......', '......kttk......', '......ktok......', '.....kkkkkk.....', '......kwak......', '......kwak......', '....kkwaaakk....', '...kawaaaaaak...', '..klwllllllllk..', '.kglwgggggggnnk.', '.kggggggggggnnk.', '.kggggglgggnnnk.', '.knggggggnnnnnk.', '..knnggggnnnnk..', '...kkkkkkkkkk...', '................']" />
</div>

## Step 8: Judge at 1×

Look at the tiny preview, or step back from the screen. Ask: *What is it? Where is the light? What
is it made of?* If any answer is unclear, go back to the earliest step that can fix it, which is
often the silhouette or the flat values, not the shading.

::: tip 🔍 Zoom out
A useful trick: squint, or flip the canvas horizontally (most editors have *Flip canvas* or
*Mirror view*). A fresh view reveals lopsided shapes and lumpy curves your eyes stopped noticing
after ten minutes of staring.
:::

## ▶ Walkthrough

<PixelPlayer
  title="A 16×16 potion, start to finish"
  :colors="{ p: '#3d2b4a', k: '#1a1423', t: '#d9a066', o: '#f08a4b', a: '#a8a0b8', w: '#f4f1e8', g: '#4d9b54', n: '#2e5c4b', l: '#a7d468' }"
  :steps="[
    { label: 'Silhouette', rows: ['......pppp......', '......pppp......', '......pppp......', '.....pppppp.....', '......pppp......', '......pppp......', '....pppppppp....', '...pppppppppp...', '..pppppppppppp..', '.pppppppppppppp.', '.pppppppppppppp.', '.pppppppppppppp.', '.pppppppppppppp.', '..pppppppppppp..', '...pppppppppp...', '................'], say: 'We start with a silhouette in one dark color. Cork on top, a thin neck and a round belly. Even as a solid shape it already says potion.' },
    { label: 'Outline', rows: ['......kkkk......', '......k..k......', '......k..k......', '.....kkkkkk.....', '......k..k......', '......k..k......', '....kk....kk....', '...k........k...', '..k..........k..', '.k............k.', '.k............k.', '.k............k.', '.k............k.', '..k..........k..', '...kkkkkkkkkk...', '................'], say: 'Next we keep only the edge pixels. The belly curve uses short steps that change smoothly, and the left and right sides mirror each other.' },
    { label: 'Flat colors', rows: ['......kkkk......', '......kttk......', '......kttk......', '.....kkkkkk.....', '......kaak......', '......kaak......', '....kkaaaakk....', '...kaaaaaaaak...', '..kggggggggggk..', '.kggggggggggggk.', '.kggggggggggggk.', '.kggggggggggggk.', '.kggggggggggggk.', '..kggggggggggk..', '...kkkkkkkkkk...', '................'], say: 'One flat color per material: sand for the cork, pale grey for the empty glass in the neck, green for the liquid. We check that each part has a different value.' },
    { label: 'One shade each', rows: ['......kkkk......', '......kttk......', '......ktok......', '.....kkkkkk.....', '......kaak......', '......kaak......', '....kkaaaakk....', '...kaaaaaaaak...', '..kggggggggggk..', '.kggggggggggnnk.', '.kggggngggggnnk.', '.kgggggggggnnnk.', '.knggggggnnnnnk.', '..knnggggnnnnk..', '...kkkkkkkkkk...', '................'], say: 'With light from the top left, a darker green wraps around the right and bottom of the belly, and the cork gets one orange shadow pixel. Notice one dark dot left of center. Keep an eye on it.' },
    { label: 'Liquid surface', rows: ['......kkkk......', '......kttk......', '......ktok......', '.....kkkkkk.....', '......kaak......', '......kaak......', '....kkaaaakk....', '...kaaaaaaaak...', '..kllllllllllk..', '.kglggggggggnnk.', '.kggggngggggnnk.', '.kgggggggggnnnk.', '.knggggggnnnnnk.', '..knnggggnnnnk..', '...kkkkkkkkkk...', '................'], say: 'A light green line marks the surface of the liquid, plus one light pixel down the left side, where the light enters the glass.' },
    { label: 'Glass highlight', rows: ['......kkkk......', '......kttk......', '......ktok......', '.....kkkkkk.....', '......kwak......', '......kwak......', '....kkwaaakk....', '...kawaaaaaak...', '..klwllllllllk..', '.kglwgggggggnnk.', '.kggggngggggnnk.', '.kgggggggggnnnk.', '.knggggggnnnnnk.', '..knnggggnnnnk..', '...kkkkkkkkkk...', '................'], say: 'A thin white streak on the upper left of the glass. It is the brightest color in the sprite, so we use only a few pixels of it.' },
    { label: 'Cleanup', rows: ['......kkkk......', '......kttk......', '......ktok......', '.....kkkkkk.....', '......kwak......', '......kwak......', '....kkwaaakk....', '...kawaaaaaak...', '..klwllllllllk..', '.kglwgggggggnnk.', '.kggggggggggnnk.', '.kggggglgggnnnk.', '.knggggggnnnnnk.', '..knnggggnnnnk..', '...kkkkkkkkkk...', '................'], say: 'Cleanup time. That stray dark dot touched nothing else of its color, so it was an orphan pixel, and we remove it. A single light bubble in the liquid gives a little life.' },
    { label: 'Judge at 1x', say: 'Finally, judge the small preview. It reads as a green potion, the light clearly comes from the top left, and it uses eight colors. That is a finished first sprite.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="6wgidRKrs98" title="How to Learn Pixel Art! (4 Tips for Beginners)" author="Robinson Pixels" />

A short set of beginner tips. As you watch, notice how each tip maps onto one step of the pipeline
above.

## Try it

Make your own potion with a **different silhouette**: a tall thin vial, a square bottle with a
round stopper, or a flask with a long neck. Follow the steps in order and do not skip ahead:

1. Silhouette in one color. Ask a friend (or yourself after a minute away) if it reads.
2. Outline, then flat colors, then one shade per material.
3. One highlight, then hunt for orphan pixels.
4. Check the 1× preview. Change the liquid color and check again.

<PixelEditor :width="16" :height="16" palette="craft16" id="m01-l04-potion" title="Your potion" />

## Common pitfalls

::: warning Starting with details
Eyes, sparkles and bubbles are fun, which is why beginners start with them. Leave them for the
end. Details on a broken silhouette are wasted work.
:::

::: warning Adding a new color for every problem
If something does not read, the fix is usually a **value** change with colors you already have,
not a new color. More colors mean more noise and a less coherent sprite.
:::

::: warning Light from everywhere
Shading the left side of the cork and the right side of the bottle tells the viewer there are two
suns. Pick one direction in the planning step and check every shadow against it.
:::

::: warning Never finishing
A finished simple sprite teaches you more than an abandoned detailed one. Set a time limit (30–45
minutes for 16×16) and call it done when the 1× check passes.
:::

## Quiz

<Quiz :questions="[
  { q: 'Why start with a silhouette?', options: ['It saves colors in the palette', 'If the solid shape does not read, shading will not fix it', 'Game engines require a silhouette layer', 'It is the fastest way to add an outline'], answer: 1, explain: 'The silhouette carries recognition. Fixing shape early is cheap; fixing it after shading means repainting.' },
  { q: 'What should you check most when placing flat colors?', options: ['That every color is saturated', 'That neighboring materials differ in value (light vs dark)', 'That you used at least 10 colors', 'That the outline is black'], answer: 1, explain: 'Parts with similar value merge at 1×. Value contrast is what separates them.' },
  { q: 'The light comes from the top-left. Where does the main shadow on a round potion go?', options: ['Top-left', 'Evenly around the whole edge', 'Bottom-right, wrapping around the curve', 'Only in the middle'], answer: 2, explain: 'The side turned away from the light is the bottom-right. An even dark ring around the edge is pillow shading.' },
  { q: 'What is an orphan pixel?', options: ['A pixel outside the canvas', 'A single pixel of a color that touches no other pixel of that color', 'The first pixel you place', 'A pixel in the outline'], answer: 1, explain: 'Orphans read as dirt or noise. Remove them or grow them into a deliberate cluster.' },
  { q: 'Your sprite does not read at 1×. Where should you look first?', options: ['Silhouette and value of the flat colors', 'The highlight', 'The export settings', 'The number of animation frames'], answer: 0, explain: 'Go back to the earliest step that can fix it. Readability lives in shape and value, not in details.' },
]" />

## Key takeaways

- Use a **pipeline**: plan → silhouette → outline → flat colors → shading → highlights → cleanup →
  judge at 1×.
- Big decisions first: **shape and value** are cheap to change early and expensive later.
- Pick the **size, palette and light direction** before the first pixel.
- Add colors slowly: **one shade per material** and a **tiny highlight** go a long way.
- **Clean up** orphans, jaggies and noise, then judge at real size.
