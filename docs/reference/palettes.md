# Course palettes

Every palette used in the course, in one place. Click a swatch to copy its hex code, or download the
whole palette as `.hex` or `.gpl` for your editor. The same names work in every practice canvas
(`palette="craft16"`), so what you draw here matches the lessons.

## Craft 16 (the course default)

Sixteen colors built as hue-shifted ramps: an ink for outlines, a purple shadow family, a paper
white, red to yellow for fire and warm materials, three greens for foliage, three blues for water
and sky, and a skin / sand tone. Most figures, walkthroughs and labs use it.

<PaletteSwatch name="craft16" />

Good for: sprites, items, tiles, UI, the capstone. Learn more about why it is built this way in
[Color ramps & hue shifting](/modules/03-color/03-color-ramps).

## Ramp 8

Two small ramps, one warm and one cool, plus a near-black and a near-white. Tiny on purpose: with so
few colors every shading decision is visible.

<PaletteSwatch name="ramp8" />

Good for: shading practice on spheres, cubes and cylinders.
→ [Shading primitives](/modules/04-shading/02-shading-primitives)

## Value 5

Five evenly spaced greys. Draw in these first to get light and dark right, then recolor.

<PaletteSwatch name="grey5" />

Good for: value studies, readability checks, the "value before color" habit.
→ [Value first](/modules/03-color/02-value-first)

## Handheld 4

Four shades of green, following the familiar convention of early monochrome handheld screens. A
generic convention, not a copy of any specific product's colors.

<PaletteSwatch name="green4" />

Good for: limited-palette challenges, retro-styled icons and tiles.
→ [Why limited palettes work](/modules/03-color/04-limited-palettes)

## 1-bit

Black and white only. Everything must be said with shape, pattern and dithering.

<PaletteSwatch name="onebit" />

Good for: silhouette practice, dithering exercises, bold icons.
→ [Dithering](/modules/05-aa-dithering/04-dithering) · [Silhouette & readability](/modules/06-sprites/01-silhouette-readability)

## Dusk 24

A larger palette for scenes: midnight blues and greys, a warm sunset ramp, greens, water blues and two
earth tones. Enough range for atmosphere and depth.

<PaletteSwatch name="dusk24" />

Good for: backgrounds, parallax layers, full scenes, the 64×64 Sketchbook canvas.
→ [Atmosphere, depth & mood](/modules/12-scenes/04-atmosphere-mood)

## Using and importing them

- **In the course**: every `PixelEditor` canvas has a palette strip; the lesson chooses one, and you
  can add your own colors with **+**. The [Sketchbook](/sketchbook) uses Craft 16 and Dusk 24.
- **In a desktop editor**: download the `.gpl` file (GIMP palette). Aseprite, LibreSprite,
  Pixelorama and GIMP can all load this format from their palette menus.
- **As a plain list**: the `.hex` file is just one hex code per line, the format Lospec also offers.
  Useful for tools that accept hex lists, or for pasting colors into a script or engine.
- **By hand**: click a swatch to copy its code. Sixteen colors take about two minutes to enter.

Detailed steps per editor are in [Set up your tools](/start/setup).

::: tip 🖌️ Studio tip
Keep **one palette per project** and load it in every file. If a new color is truly needed, add it to
the palette file on purpose, rather than picking a one-off color from the color wheel.
:::

## Licensing

All course palettes are **original to this course** and released as **CC0** (public domain
dedication): use them in any project, commercial or not, with no attribution required (a credit is
always appreciated). *Handheld 4* and *1-bit* follow generic conventions that nobody owns.

## Finding more palettes

- The **Lospec Palette List** ([lospec.com/palette-list](https://lospec.com/palette-list)) is the
  largest collection of pixel-art palettes, searchable by number of colors and tags, with downloads
  in many formats including `.gpl` and `.hex`.
- **Credit the author.** Every palette there was made by someone; the page names them. If you use one
  in published work, credit the palette and its author, and check any license notes on its page.
- **Study before you adopt.** Look at how a palette's colors form ramps (light to dark), which hues
  shift, and what is missing. Building your own palette in
  [Module 03](/modules/03-color/05-building-a-palette) will teach you more than collecting fifty.

More tools and communities: [Further resources](/reference/resources).
