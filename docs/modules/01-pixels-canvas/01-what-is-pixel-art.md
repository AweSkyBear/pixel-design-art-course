# What makes it pixel art

> After this lesson you can tell real pixel art from "pixelated" images, explain why every single
> pixel is a decision, and you will have placed your first deliberate pixels.

## Why it matters

Shrink a photo to 32×32 pixels and blow it back up: it looks blocky, but it is not pixel art. It
is mush. Now look at a well-made 32×32 game character: it is just as small, yet you can read its
face, its mood and what it is holding from across the room.

The difference is not resolution. It is **intent**. In pixel art a person decided the color and
position of every single pixel, so that each one helps the image read. Everything in this course
grows out of that idea: if every pixel is a decision, then the lessons are about how to make good
decisions quickly.

## Pixel art is a constraint, not a filter

Most digital art tools are built to hide pixels. Brushes are soft, edges are smoothed, and you work
at resolutions so high that a single pixel is invisible. Pixel art goes the opposite way:

| Regular digital painting | Pixel art |
| --- | --- |
| Thousands of pixels per stroke | One click = one pixel |
| Soft, anti-aliased brushes | Hard 1-pixel pencil, no smoothing |
| Millions of colors, mixed freely | A small, deliberate **palette** (often 4–32 colors) |
| Detail comes from resolution | Detail comes from **placement** |
| Viewed at roughly 1:1 | Viewed **scaled up** by whole numbers (×2, ×4, ×8) |

Those limits are the point. With 16×16 pixels and 4 colors you cannot hide behind detail; you have
to find the few pixels that carry the idea. That is why pixel art is such a good teacher of
fundamentals: shape, value, color and readability, with nowhere to hide.

::: tip 🔍 Zoom out
Every figure in this course shows the art zoomed in **and** at its real size in the corner (the
small 1× copy). Get in the habit of looking at both. Pixel art is drawn zoomed in but **judged at
1× and 2×**.
:::

## Pixelated is not pixel art

Here is the same idea, a small red apple, made two ways. On the left, an image was shrunk and
enlarged by a program: the colors are averaged and the edge is a staircase of in-between tones.
On the right, every pixel was placed by hand with five colors.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Downscaled: muddy in-between colors, no clear edge, no light direction." :colors="{ a: '#6b2a2f', b: '#8f3a3d', c: '#a8473f', d: '#b85a4a', e: '#9c6b5a', f: '#7d6a4f', g: '#c98a7a', h: '#5a4a3a' }" :rows="['.....hf.....', '....efh.....', '..edccde....', '.dcbbbccd...', 'ecbbabbccd..', 'dbbaabbbcd..', 'dbaaabbbcd..', 'dbaaabbbce..', 'ecbaabbbd...', '.dcbbbcd....', '..edcde.....', '............']" />
<PixelArt verdict="good" caption="Hand-placed: one outline color, a clear light from the top-left, a single highlight." :colors="{ k: '#1a1423', r: '#c83f49', d: '#7a2e3a', l: '#f08a4b', w: '#f4f1e8', s: '#4d9b54', b: '#5a3a2a' }" :rows="['.....bs.....', '.....bss....', '..kkkbkkk...', '.krrlrrrrk..', 'krlwlrrrrdk.', 'krllrrrrrdk.', 'krrrrrrrrdk.', 'krrrrrrrddk.', '.krrrrrdddk.', '.krrrrddddk.', '..kkrrddkk..', '....kkkk....']" />
</div>

Both are 12×12. The hand-made one is not "more detailed", it actually uses **fewer** colors. It
reads better because each pixel has a job: the outline separates the apple from the background, the
light orange pixels say "light comes from the top-left", the dark red pixels on the right say
"this side turns away from the light", and one white pixel says "shiny".

## The three building blocks

Every piece of pixel art is built from three decisions, repeated thousands of times.

### 1. Placement: where does the pixel go?

At small sizes one pixel is a huge amount of information. Move a single pixel and an eye looks in
another direction, a mouth goes from smiling to smirking, a line goes from smooth to broken. Look
at these two 8×8 faces: they differ by **two pixels**.

<div class="pixel-row">
<PixelArt caption="Pupils on the inside: looking at you." :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b' }" :rows="['..kkkk..', '.kyyyyk.', 'kyykykyk', 'kyyyyyyk', 'kyyyyyyk', 'kykyykyk', '.kykkyk.', '..kkkk..']" />
<PixelArt caption="Pupils moved one pixel: suspicious side-eye." :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b' }" :rows="['..kkkk..', '.kyyyyk.', 'kykyykyk', 'kyyyyyyk', 'kyyyyyyk', 'kyyyyyyk', '.kykkkk.', '..kkkk..']" />
</div>

### 2. Color: which of my few colors?

Pixel art usually works from a **fixed palette**. Instead of mixing a new color for every spot, you
pick the best fit from a short list. That keeps the image coherent and forces you to think about
**value** (light vs dark) first, which is what actually makes things readable. You will build your
own palette in [Module 03](/modules/03-color/).

<PaletteSwatch name="craft16" />

### 3. Clusters: how do pixels group?

Single pixels rarely matter on their own; groups of same-colored pixels, called **clusters**, form
the shapes the eye reads. Clean, deliberate clusters look intentional. Scattered single pixels of
random colors (often called **noise**) look like dirt. You will learn to control clusters in
[Module 05](/modules/05-aa-dithering/).

## ▶ Walkthrough

<PixelPlayer
  title="Placing the pixels of a tiny heart"
  :colors="{ k: '#1a1423', r: '#c83f49', d: '#7a2e3a', w: '#f4f1e8' }"
  :steps="[
    { label: 'Empty canvas', rows: ['.........', '.........', '.........', '.........', '.........', '.........', '.........', '.........'], say: 'We start with a tiny canvas: nine pixels wide and eight tall. Every cell you see is one pixel. Small canvases force clear decisions.' },
    { label: 'Two bumps', rows: ['.kk...kk.', 'k..k.k..k', '.........', '.........', '.........', '.........', '.........', '.........'], say: 'First the two round tops. Each bump is just two pixels on top and one on each side. Notice we do not need a perfect circle; the eye fills in the curve.' },
    { label: 'Close the shape', rows: ['.kk...kk.', 'k..k.k..k', 'k...k...k', 'k.......k', '.k.....k.', '..k...k..', '...k.k...', '....k....'], say: 'Then the sides run down in a clean staircase: steps of one pixel, evenly spaced. Even steps read as a straight diagonal. Uneven ones would look broken.' },
    { label: 'Fill', rows: ['.kk...kk.', 'krrk.krrk', 'krrrkrrrk', 'krrrrrrrk', '.krrrrrk.', '..krrrk..', '...krk...', '....k....'], say: 'The flat red fill. At 1 times size, look at the small preview on the right, it already reads as a heart.' },
    { label: 'Shadow side', rows: ['.kk...kk.', 'krrk.krrk', 'krrrkrrdk', 'krrrrrrdk', '.krrrrdk.', '..krrdk..', '...kdk...', '....k....'], say: 'Now a second, darker red along the lower right edge. We have decided that light comes from the top left, so the bottom right turns away from it.' },
    { label: 'Highlight', rows: ['.kk...kk.', 'kwrk.krrk', 'kwrrkrrdk', 'krrrrrrdk', '.krrrrdk.', '..krrdk..', '...kdk...', '....k....'], say: 'Two light pixels on the upper left bump. A highlight is the strongest statement in the image, so we use very few pixels for it.' },
    { label: 'Judge at 1x', say: 'Always finish by judging the small preview, not the zoomed canvas. Four colors and about forty pixels, and every one of them has a job.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="lfR7Qj04-UA" title="The Ultimate Pixel Art Tutorial" author="Saultoons" />

Watch with the questions from this lesson in mind: *why that pixel, why that color?*

## Try it

Draw the 9×8 heart from the walkthrough yourself, then make it your own: move one pixel of the
dip, try a different highlight, or recolor it with two greens. Watch the 1× preview after every
change. Your drawing is saved in this browser.

<PixelEditor :width="16" :height="16" palette="craft16" id="m01-l01-heart" title="Your first heart" />

## Where pixel art comes from (and why it is still here)

Pixel art was born out of hardware limits. Early home computers and consoles could only show a
few hundred pixels across and a handful of colors at once, so artists placed pixels by hand
because there was no other way. Many of the techniques you will learn, such as limited palettes,
dithering and tile-based backgrounds, started as clever answers to those limits.

Those limits are gone, yet pixel art is more popular than ever. Independent games, app icons,
social media avatars, embroidery and bead patterns, and even fashion
use it today. Modern pixel art keeps the **look** and the **discipline**, while using modern
tools: layers, unlimited undo, animation timelines and palettes you can swap in one click.

::: tip 🎮 In real games
When a modern game uses pixel art it almost always renders at a small **internal resolution**
(for example 320×180 or 640×360) and scales it up by a whole number to fill the screen. That keeps
every pixel the same size. You will set this up yourself in [Module 13](/modules/13-workflow/).
:::

## What pixel art is not

- **Not a filter.** "Pixelate" effects average colors. Real pixel art chooses them.
- **Not low effort.** A 16×16 sprite can take longer than a sketch, because every pixel is visible.
- **Not "retro" by requirement.** You can use 3 colors or 64, draw at 16×16 or 256×256. The
  discipline is what makes it pixel art, not the era.
- **Not one style.** Chunky 1-bit icons, soft painterly scenes and crisp isometric cities are all
  pixel art.

## Common pitfalls

::: warning Drawing at a large size and shrinking it
Sketching big and scaling down gives you blurred, muddy pixels you then have to fix one by one. It
is faster to draw at the final size from the start. You will learn to choose that size in the
next lesson.
:::

::: warning Using the soft brush
Many editors default to an anti-aliased brush. In pixel art you want the **1-pixel pencil** with
smoothing off. If your strokes leave semi-transparent edges, you are on the wrong tool.
:::

::: warning Judging only the zoomed-in view
At 2000% zoom everything looks like a mosaic. Keep a 1× preview open at all times (every good
editor has one) and trust it more than the zoomed canvas.
:::

## Quiz

<Quiz :questions="[
  { q: 'What best separates pixel art from a pixelated image?', options: ['Pixel art always uses 16×16 canvases', 'Pixel art is made by hand, placing each pixel on purpose', 'Pixelated images use more colors, so they look better', 'Pixel art must look retro'], answer: 1, explain: 'Resolution and era do not define pixel art. Intent does: every pixel was chosen deliberately.' },
  { q: 'Why does pixel art usually work from a small fixed palette?', options: ['Old file formats cannot save more colors', 'It keeps the image coherent and forces value decisions', 'Editors cannot mix colors', 'It makes files smaller, which is the main goal'], answer: 1, explain: 'A limited palette keeps colors harmonious and pushes you to think about light and dark first, which drives readability.' },
  { q: 'What is a cluster?', options: ['A layer group in your editor', 'A group of same-colored pixels that forms a readable shape', 'A random scatter of single pixels', 'A type of dithering'], answer: 1, explain: 'Clusters are the shapes the eye actually reads. Random single pixels are usually called noise.' },
  { q: 'Where should you judge your finished sprite?', options: ['At the highest zoom level', 'At 1× and 2× size, in the preview', 'Only after exporting', 'In a photo editor with smoothing on'], answer: 1, explain: 'Pixel art is drawn zoomed in, but people see it small. The 1× and 2× previews tell the truth.' },
]" />

## Key takeaways

- Pixel art is defined by **intent**: every pixel is placed and colored on purpose.
- It uses a **hard 1-pixel pencil**, a **limited palette** and is displayed **scaled up by whole numbers**.
- Three decisions build every image: **placement**, **color** and **clusters**.
- Fewer, well-chosen pixels and colors read better than many averaged ones.
- Draw zoomed in, but **judge at 1× and 2×**.
