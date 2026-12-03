# Lab: your own 16-color palette

> Design a 16-color palette for a small game world, prove it works on real test sprites, and leave
> with a palette file you will use for the rest of the course.

**Time:** about 75 minutes · **Canvas:** 32×32 · **Starting palette:** `ramp8` (you will add your own
colors with `+`)

## The goal

By the end you will have:

1. A **16-color palette** made of three hue-shifted ramps, a shared deep shadow, a shared highlight,
   an ink and one or two neutrals.
2. A **swatch strip** of the palette painted along the top of the canvas.
3. At least **two test sprites** (a slime or blob, and a potion or other object) shaded with it.
4. A palette that passes the **greyscale check**.

The editor starts with `ramp8`, a tiny warm-and-cool palette, so you can sketch right away. Use the
`+` button to add each new color you design; your canvas and colors are saved in this browser.

<PixelEditor :width="32" :height="32" palette="ramp8" id="m03-lab-palette" title="Lab: design and test a 16-color palette" />

## Steps

### 1. Choose a world and a light (5 min)

Pick a theme in one sentence: *"a sunny meadow"*, *"a frozen crystal cave"*, *"a candy kingdom at
dusk"*. Decide the light: warm daylight (lights shift toward yellow), cold light (lights shift toward
cyan), or dusk (lights shift toward orange, shadows toward purple).

**Look for:** a theme that needs at least three different materials.

### 2. List the roles (5 min)

Write the materials your world needs, for example *grass and slimes*, *water and magic*, *skin and
wood*. Pick the **three** most important; each gets a ramp.

**Look for:** the hero or most important object gets the most saturated ramp.

### 3. Pick three key hues (5 min)

Add three base colors with `+`. Paint them as 2×2 blocks in the middle of the top row.

**Look for:** similar saturation, but **different values** (one darker, one mid, one lighter).
If all three would be the same grey in a greyscale check, adjust them now.

### 4. Grow each into a ramp (15 min)

For each base, add two darker steps and one or two lighter steps using the HSV sliders. Darker:
lower value, slightly lower saturation, hue toward blue/purple. Lighter: higher value, hue toward
yellow (or your light's color), lower saturation near the top.

**Look for:** evenly spaced values, saturation highest around the base, and all three ramps shifting
in the same direction.

### 5. Connect the ramps (10 min)

Replace the darkest step of each ramp with **one shared deep shadow**. Replace the lightest steps
with **one shared highlight**. Add an **ink** (your darkest color, for outlines) and one or two
**neutrals** (grey-violet or brown-grey for stone, metal and UI). Count: you should be at or close
to 16.

**Look for:** the strip now reads as one family rather than three separate boxes of crayons.

### 6. Paint test sprite 1: a blob (10 min)

Below the strip, draw a 12×12 slime, ball or fruit from your main ramp: outline in ink, base, shadow
on the lower right, light on the upper left, two or three highlight pixels.

**Look for:** a round form at 1×, a highlight that sparkles but does not glow like neon, a shadow
that looks cool, not dirty.

### 7. Paint test sprite 2: a mixed object (15 min)

Draw something that uses **two or three ramps at once**: a potion (glass, liquid, cork), a
mushroom (cap, stem, spots) or a torch (wood, fire, metal).

**Look for:** each material separates from its neighbor by value, not just by hue.

### 8. Greyscale check and prune (10 min)

Take a screenshot and view it in greyscale (or use your phone's black-and-white filter). Fix ramps
whose steps blur together. Remove or merge any color you never used or that nearly duplicates
another.

**Look for:** 16 colors or fewer, every one of them used on purpose.

## Reference solution

::: details Reference solution
One possible "sunny meadow" palette (16 colors): ink, shared deep shadow, two neutrals, a shared
highlight, and green, red, blue and skin ramps of two or three steps.

<PaletteSwatch title="Meadow 16 (reference)" :colors="['#120e18', '#2a1f3d', '#5c5470', '#a59fb5', '#fdf6e3', '#2e5c4b', '#4d9b54', '#a7d468', '#7a2e3a', '#c83f49', '#f08a4b', '#1f3f6e', '#3b7dd8', '#7fd1e8', '#8a5a44', '#d9a066']" />

<div class="pixel-row">
<PixelArt caption="Test 1: slime from the green ramp." :colors="{ k: '#120e18', l: '#a7d468', g: '#4d9b54', d: '#2e5c4b', w: '#fdf6e3' }" :rows="['....kkkk....', '...kllggk...', '..klwlgggk..', '.klwlgggggk.', '.klgkggkgdk.', 'klggggggggdk', 'kgggggggggdk', 'kddgggggdddk', '.kkkkkkkkkk.']" />
<PixelArt caption="Test 2: potion with four materials." :colors="{ k: '#120e18', v: '#d9a066', t: '#8a5a44', q: '#7fd1e8', o: '#1f3f6e', p: '#3b7dd8', y: '#fdf6e3', j: '#f08a4b', i: '#c83f49', h: '#7a2e3a', z: '#2a1f3d' }" :rows="['...kkkk...', '...kvtk...', '...kkkk...', '...kqok...', '..kyppok..', '.kyjiiihk.', 'kyjiiiiihk', 'kjiiiiihhk', 'kiiiiihhzk', '.kiihhhzk.', '..kkkkkk..']" />
<PixelArt caption="Test 3: grass over dirt, sharing the deep shadow." :colors="{ l: '#a7d468', g: '#4d9b54', d: '#2e5c4b', t: '#8a5a44', u: '#d9a066', z: '#2a1f3d' }" :rows="['lglgglglgg', 'ggdggdgggd', 'dgdtddgdtd', 'tdttdtdttt', 'ttuttttutt', 'tttztttttz', 'tuttttzttt', 'ttttuttttt']" />
</div>
:::

## Self-review checklist

- [ ] 16 colors or fewer, and each has a clear job.
- [ ] Three ramps, each with 3–5 evenly spaced values.
- [ ] Lights shift toward the light color, shadows toward cool, **the same way in every ramp**.
- [ ] Saturation peaks in the midtones of each ramp.
- [ ] One shared deep shadow and one shared highlight connect the ramps.
- [ ] An ink color for outlines that is the darkest value.
- [ ] Both test sprites read at 1× and pass the greyscale check.
- [ ] No two colors are near-duplicates.

## Exercises

1. **Palette swap.** Copy your slime and recolor it with a different ramp of matching values. Does the
   shading survive?
2. **Eight-color cut.** Reduce your palette to 8 colors without losing any role. Which colors could do
   double duty?
3. **Night version.** Make a second version of the palette for night: lower saturation, shift every
   ramp toward blue, keep the value steps. Repaint test sprite 1.

## Stretch goals

- Rebuild the palette in **Aseprite** or **LibreSprite** (*Palette options → New palette*, then add
  colors) and save it as `.gpl`. In **Pixelorama**, use *Palettes → New* and save it.
- Paint a 32×32 scene corner (a tree, ground and a sky gradient) using only your palette.
- Find a 16-color palette on Lospec with a similar theme, compare it with yours, and write down one
  thing it does better. If you borrow an idea, credit it.

## What you practiced

- Choosing hues by **role** and planning **values** before color.
- Building **hue-shifted ramps** with saturation peaking in the midtones.
- **Connecting ramps** with shared darks and lights for a coherent palette.
- **Testing and pruning** a palette on real sprites with the greyscale check.

Next up: [Module 04 · Light & Shading](/modules/04-shading/), where your ramps meet real light sources.
