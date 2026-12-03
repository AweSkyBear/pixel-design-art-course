# Dithering: patterns, gradients & restraint

> After this lesson you can mix two colors into an in-between tone with ordered patterns, build a
> dithered gradient, use sparse dithering as texture, and recognize when dithering will hurt your
> art instead of helping it.

## Why it matters

Look at an old newspaper photo through a magnifying glass: it is made of tiny dots of black ink.
From a normal distance, the dots blend into greys. Early computers and consoles used the same trick
because they could only show a few colors at once. Artists placed two colors in a fine pattern so
the eye would mix them into a third. That trick is called **dithering**.

Today you can have as many colors as you like, yet dithering is still everywhere in pixel art: in
skies, in textured stone, in retro-styled games that wear it as a badge. It is also one of the
most misused techniques. Used with care, it adds tone and texture. Sprayed everywhere, it turns
art into a flickering mesh. This lesson covers both sides.

## Ordered patterns

The simplest dither is the **checkerboard**: two colors alternating every pixel, like a chess
board. At 1× it reads as a 50% mix. Thin it out and you get 25%; flip it and you get 75%. These
regular grids are called **ordered** dithering.

<PixelArt caption="From left to right: solid deep blue, 25% blue, 50% checkerboard, 75% blue, solid blue. At 1× the middle bands read as in-between tones." :colors="{ B: '#1f3f6e', b: '#3b7dd8' }" :rows="['BBBBbBbBbBbBbbbbbbbb', 'BBBBBBBBBbBbbBbBbbbb', 'BBBBbBbBbBbBbbbbbbbb', 'BBBBBBBBBbBbbBbBbbbb']" />

| Pattern | Looks like | Notes |
| --- | --- | --- |
| 25% (one in four pixels) | A light speckle | Good for the edge of a transition |
| 50% checkerboard | A solid in-between tone | The strongest, most visible pattern |
| 75% (three in four) | The inverse of 25% | Mirror of the light speckle |
| Lines (every other row) | Stripes, scanlines | Reads as texture more than tone |

Dithering works best when the two colors are **close in value**. A checkerboard of blue and deep
blue blends nicely. A checkerboard of black and white at 1× is a loud grey that shimmers, the eye
cannot settle on it.

::: tip 🔍 Zoom out
Dithering only "works" at small sizes. Zoomed in, a checkerboard is always a checkerboard. Judge
every dither at 1× and 2× in the preview, and also on the device where it will be seen.
:::

## Dithered gradients

The classic use of dithering is a **gradient**: a smooth change from one color to another, like a
sky fading from night blue to pale horizon. With a small palette you can only make hard steps; a
row or two of dither between steps softens each border.

<div class="pixel-row">
<PixelArt caption="Hard steps: clean and bold, but you can see three flat bands." :colors="{ B: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8' }" :rows="['BBBBBBBBBBBB', 'BBBBBBBBBBBB', 'BBBBBBBBBBBB', 'BBBBBBBBBBBB', 'bbbbbbbbbbbb', 'bbbbbbbbbbbb', 'bbbbbbbbbbbb', 'bbbbbbbbbbbb', 'cccccccccccc', 'cccccccccccc', 'cccccccccccc', 'cccccccccccc']" />
<PixelArt caption="Two checkerboard rows at each border: the same three colors now read as a smoother fade." :colors="{ B: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8' }" :rows="['BBBBBBBBBBBB', 'BBBBBBBBBBBB', 'BBBBBBBBBBBB', 'bBbBbBbBbBbB', 'BbBbBbBbBbBb', 'bbbbbbbbbbbb', 'bbbbbbbbbbbb', 'cbcbcbcbcbcb', 'bcbcbcbcbcbc', 'cccccccccccc', 'cccccccccccc', 'cccccccccccc']" />
</div>

Neither is wrong. Hard steps are bold and modern; dithered steps feel softer and more retro. Many
artists mix them: hard steps for most of the sky, a short dither only where the bands are far
apart in value.

Tips for gradients:

- **Dither only the borders**, not the whole area. Large solid zones keep the image calm.
- **Use a short ramp**: 25% then 50% then 75% is the smoothest; just 50% is often enough.
- **Keep the pattern aligned.** Ordered patterns that shift randomly between rows look like noise.

## Dithering as texture

Dithering does not have to be a regular grid. A **sparse, irregular** scatter of a second color
suggests surface: sand grains, stone pores, the weave of cloth, stars in a sky. The key word is
**suggest**: you place a few pixels and let the eye fill in the rest.

<div class="pixel-row">
<PixelArt verdict="bad" caption="A full checkerboard as sand: reads as a grey mesh and buzzes when the screen scrolls." :colors="{ s: '#d9a066', u: '#6b4e71' }" :rows="['susususususu', 'usususususus', 'susususususu', 'usususususus', 'susususususu', 'usususususus', 'susususususu', 'usususususus']" />
<PixelArt verdict="good" caption="Sparse, uneven specks of a dark and a light color: it reads as grainy sand, and stays calm." :colors="{ s: '#d9a066', u: '#6b4e71', y: '#ffd166' }" :rows="['ssssssysssss', 'sysssssssuss', 'ssssusssssss', 'sssssssyssss', 'ssyssssssuss', 'ssssssusssss', 'sussssssysss', 'ssssysssssus']" />
</div>

Texture dithering follows the same cluster rules you learned in the
[previous lesson](/modules/05-aa-dithering/03-clusters-noise): vary spacing, avoid lines of specks,
and put more texture in the shadow side or where the surface turns, less on the flat lit area.
You will use this a lot in [Textures & Materials](/modules/07-materials/).

::: tip 🖌️ Studio tip
Aseprite has dithering options in the **gradient** tool and supports custom brushes, so you can
paint with a checkerboard brush. Pixelorama's gradient effect can also produce dithered steps. In
LibreSprite, Piskel and the in-browser `PixelEditor`, make a small 2×2 checkerboard and copy-paste
it, or place pixels by hand; for short transitions hand placement is often the fastest anyway.
:::

## Restraint: when dithering hurts

Dithering is powerful, which is why it is overused. Before you dither, check these traps.

**Small sprites.** On a 16×16 character, a dithered shadow is just noise. You have too few pixels
for a pattern to read as a tone. Use clean clusters instead.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Dithered shading on a 10×10 ball: the pattern fights the shape." :colors="{ k: '#1a1423', D: '#7a2e3a', r: '#c83f49', o: '#f08a4b' }" :rows="['...kkkk...', '..korork..', '.kororDrk.', 'kororrDrDk', 'krorrDrDrk', 'korrDrDrDk', 'krrDrDrDDk', '.krDrDDDk.', '..kDDDDk..', '...kkkk...']" />
<PixelArt verdict="good" caption="Clean clusters at the same size: calmer and easier to read." :colors="{ k: '#1a1423', D: '#7a2e3a', r: '#c83f49', o: '#f08a4b', w: '#f4f1e8' }" :rows="['...kkkk...', '..kooork..', '.kowoorrk.', 'koooorrrDk', 'koorrrrrDk', 'korrrrrDDk', 'krrrrrrDDk', '.krrrrDDk.', '..kDDDDk..', '...kkkk...']" />
</div>

**Animation.** A dither pattern on a moving sprite crawls and shimmers from frame to frame. If you
must dither something that moves, keep the pattern locked to the object and test the animation.

**Non-integer scaling.** If your art is shown at 1.5× or 2.5×, some pixels become 1 screen pixel
wide and others 2. A checkerboard turns into uneven stripes and wavy **moiré** patterns. Always
scale by whole numbers (see [Scaling & displaying pixel art](/modules/01-pixels-canvas/03-scaling-display)).

**Compression.** JPEG images and video (including most social media uploads and screen recordings)
are terrible at fine patterns. A checkerboard gets smeared into a blurry, blocky mess. Export as
**PNG**, and if you post videos, prefer art with fewer fine dithers or scale it up a lot first.

**High-contrast pairs.** Dithering two very different values (black and white, red and green) makes
a loud, buzzing texture. Dither neighbors in a ramp, not opposites.

::: tip 🎮 In real games
Retro-styled games often embrace dithering as part of their look, especially in skies and lighting.
Many modern pixel-art games barely use it, relying on more palette colors and clean clusters. Both
are valid; the choice is part of your **art direction**, and it should be consistent across a game.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Dithering a three-color sky"
  :colors="{ B: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8' }"
  :steps="[
    { label: 'Flat bands', rows: ['BBBBBBBBBBBB', 'BBBBBBBBBBBB', 'BBBBBBBBBBBB', 'bbbbbbbbbbbb', 'bbbbbbbbbbbb', 'bbbbbbbbbbbb', 'bbbbbbbbbbbb', 'cccccccccccc', 'cccccccccccc', 'cccccccccccc'], say: 'Start with three flat bands of sky: deep blue, blue and pale sky. The bands are clean, but the borders are hard edges.' },
    { label: 'Checkerboard row', rows: ['BBBBBBBBBBBB', 'BBBBBBBBBBBB', 'BBBBBBBBBBBB', 'bBbBbBbBbBbB', 'bbbbbbbbbbbb', 'bbbbbbbbbbbb', 'bbbbbbbbbbbb', 'cccccccccccc', 'cccccccccccc', 'cccccccccccc'], say: 'Turn the first row of the blue band into a fifty percent checkerboard of both blues. At one times size it reads as a tone between them.' },
    { label: 'Light speckle above', rows: ['BBBBBBBBBBBB', 'BBBBBBBBBBBB', 'BBBbBBBbBBBb', 'bBbBbBbBbBbB', 'bbbbbbbbbbbb', 'bbbbbbbbbbbb', 'bbbbbbbbbbbb', 'cccccccccccc', 'cccccccccccc', 'cccccccccccc'], say: 'One row higher, add a sparse twenty five percent speckle: one blue pixel in every four. Now the fade has three steps instead of one.' },
    { label: 'Second border', rows: ['BBBBBBBBBBBB', 'BBBBBBBBBBBB', 'BBBbBBBbBBBb', 'bBbBbBbBbBbB', 'bbbbbbbbbbbb', 'bbbbbbbbbbbb', 'bbbbbbbbbbbb', 'cbcbcbcbcbcb', 'cccccccccccc', 'cccccccccccc'], say: 'Repeat at the second border: the first row of the pale band becomes a checkerboard of pale sky and blue.' },
    { label: 'Second speckle', rows: ['BBBBBBBBBBBB', 'BBBBBBBBBBBB', 'BBBbBBBbBBBb', 'bBbBbBbBbBbB', 'bbbbbbbbbbbb', 'bbbbbbbbbbbb', 'bbbcbbbcbbbc', 'cbcbcbcbcbcb', 'cccccccccccc', 'cccccccccccc'], say: 'And the matching sparse speckle above it, using the same spacing as before so the whole sky follows one consistent pattern.' },
    { label: 'Keep solids solid', mark: [[0, 0], [11, 0], [0, 4], [11, 4], [0, 9], [11, 9]], say: 'Notice what we did not dither: the top, the middle and the bottom stay flat. Large solid areas keep the sky calm; dithering lives only at the borders.' },
    { label: 'Judge at 1x', say: 'Look at the small preview. Three colors now read like a smooth evening sky. If the pattern still jumps out, it is too strong; try only the checkerboard rows.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="N9q7372fbsQ" title="How To Use DITHERING in Pixel Art" author="Cotufa" />

While watching, notice which areas the artist leaves undithered, and how close in value the
dithered color pairs are.

## Try it

Make a 16×16 sky or wall with three colors from one ramp (for example the three blues, or dusk,
lilac grey and paper white):

1. Paint three flat bands.
2. Add a checkerboard row at each border, then a 25% speckle row.
3. In the bottom half, try **texture** dithering instead: a few irregular specks, no grid.
4. Compare both halves at 1×. Which feels more like a sky, and which more like a surface?

<PixelEditor :width="16" :height="16" palette="craft16" id="m05-l04-dither" title="Dithering practice" />

## Common pitfalls

::: warning Dithering everything
Dither borders, not whole areas. If more than a small part of your image is a pattern, the pattern
becomes the subject.
:::

::: warning Dithering far-apart values
Black and white, or two very different hues, create a buzzing texture instead of a blend. Dither
neighbors in a ramp.
:::

::: warning Dithering tiny or animated sprites
On small sprites, patterns become noise; on moving ones they crawl. Use clean clusters instead.
:::

::: warning Exporting dithered art as JPEG
Compression smears fine patterns. Use PNG for images, scale up by whole numbers before posting,
and check the result on the platform.
:::

## Quiz

<Quiz :questions="[
  { q: 'What does a 50% checkerboard of two close colors look like at 1×?', options: ['A loud stripe pattern', 'A solid tone between the two colors', 'Exactly like the darker color', 'Transparent'], answer: 1, explain: 'At small sizes the eye mixes neighboring pixels, so a checkerboard reads as an in-between tone.' },
  { q: 'Where should dithering usually go in a gradient?', options: ['Over the whole area, evenly', 'Only on the darkest band', 'At the borders between bands, leaving large solid areas', 'Only on the outline'], answer: 2, explain: 'Short dithered transitions soften borders while solid areas keep the image calm.' },
  { q: 'Why can dithered art look bad when shown at 1.5× scale?', options: ['Pixels become uneven sizes, turning patterns into stripes and moiré', 'Browsers remove dithering', 'Colors get inverted', 'It always looks better at 1.5×'], answer: 0, explain: 'Non-integer scaling makes some pixels wider than others, which breaks regular patterns.' },
  { q: 'You are shading a 16×16 walking character. What is usually best?', options: ['A 50% checkerboard shadow', 'Random texture dither everywhere', 'Black and white dithering for contrast', 'Clean clusters without dithering'], answer: 3, explain: 'Small and animated sprites have too few pixels for patterns to read, and patterns crawl when they move.' },
]" />

## Key takeaways

- **Dithering** places two colors in a pattern so the eye mixes them into a third tone.
- **Ordered** patterns (25%, 50% checkerboard, 75%) make clean **gradients**; dither the borders, keep big areas solid.
- **Sparse, irregular** dithering works as **texture**; follow the same cluster rules as everywhere else.
- Dither **close values**, not opposites.
- Avoid dithering on **tiny or animated** sprites, and protect it from **non-integer scaling** and **JPEG/video compression**.
