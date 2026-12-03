# Lab: a 16×16 icon set

> Goal: draw four 16×16 inventory icons (a **heart**, a **coin**, a **key** and a **potion**) that
> clearly belong to the same game.

**Time:** about 60 minutes (15 per icon). **Palette:** Craft 16. **You will use:** everything from
this module: choosing a size, the sprite pipeline, judging at 1×.

## Why a set?

Drawing one good icon is a nice result. Drawing four that **match** is a professional skill. In a
game's inventory, shop or HUD, icons sit side by side, and the eye notices instantly when one has a
thicker outline, a different light direction or twice the detail of its neighbors. Consistency
comes from **rules you decide before drawing** and then follow for every icon.

## Before you start: write your set rules

Copy these into a note (or invent your own) and keep them in view:

1. **Size and margin:** each icon fits inside 16×16 with at least 1 empty pixel on most sides, so
   icons do not touch when placed in a grid.
2. **Outline:** one-pixel outline in ink (`#1a1423`) around every icon.
3. **Light:** from the **top-left**. Shadows on the right and bottom.
4. **Ramps:** each material gets a base color, one shadow and at most one light tone.
5. **Highlight:** paper white (`#f4f1e8`), a few pixels at most, always upper-left.
6. **Shared palette:** pick 8–10 colors for the whole set, for example:

<PaletteSwatch title="Icon set palette" :colors="['#1a1423', '#f4f1e8', '#a8a0b8', '#7a2e3a', '#c83f49', '#f08a4b', '#ffd166', '#d9a066']" />

## Steps

### 1. Silhouettes for all four (10 min)

Draw only the **silhouettes** of all four icons, one per canvas, in a single dark color. Work on all
four before moving on: this is where you balance their sizes.

*Look for:* each icon reads with no color. The four feel similar in **visual weight**: a skinny key
next to a huge round coin will look unbalanced, so the key can be wider than you think.

### 2. Outlines (10 min)

Turn each silhouette into a clean outline. Curves (heart, coin, potion belly) should use smoothly
changing steps; straight parts (key shaft) should be perfectly straight.

*Look for:* mirrored symmetry on the heart, coin and potion. Flip the canvas to check.

### 3. Flat colors (10 min)

Fill each material with one color from your set palette. The coin and key can share the gold; the
heart and potion can share the red. **Shared colors are what make the set feel related.**

*Look for:* strong value difference between each icon and its outline, and between materials
(cork vs glass vs liquid).

### 4. Shadows (10 min)

Add one shadow tone per material on the bottom-right, following each form: around the round belly
of the coin and potion, along the lower right of the heart, under the key shaft and teeth.

*Look for:* every shadow on the **same side**. Lay the four icons side by side and check.

### 5. Highlights and details (10 min)

Add the white highlight to the upper-left of each icon, plus at most one detail each: an engraved
line on the coin, a hole in the key ring, a bubble in the potion.

*Look for:* highlights that are about the same size on all four. One icon with a giant shine
breaks the set.

### 6. Cleanup and set review (10 min)

Remove orphan pixels and bumps. Then look at all four at 1× **together**: export each and place them
in a row, or simply scroll so you can see all the previews.

## Your canvases

Each icon has its own canvas. Your work is saved in this browser; use the export button to download
PNGs (×1 for the game, ×8 for sharing).

<PixelEditor :width="16" :height="16" palette="craft16" id="m01-lab-heart" title="Icon 1: heart" />

<PixelEditor :width="16" :height="16" palette="craft16" id="m01-lab-coin" title="Icon 2: coin" />

<PixelEditor :width="16" :height="16" palette="craft16" id="m01-lab-key" title="Icon 3: key" />

<PixelEditor :width="16" :height="16" palette="craft16" id="m01-lab-potion" title="Icon 4: potion" />

::: details Reference solution
Here is one possible set. All four use the same eight colors, a one-pixel ink outline, light from
the top-left and a small white highlight. Yours does not need to look like this; it needs to follow
**your** rules as consistently as this one follows these.

<div class="pixel-row">
<PixelArt caption="Heart" :colors="{ k: '#1a1423', w: '#f4f1e8', r: '#c83f49', d: '#7a2e3a', o: '#f08a4b' }" :rows="['................', '..kkkk....kkkk..', '.korrrk..krrrdk.', 'kowwrrrkkrrrrrdk', 'kowrrrrrrrrrrrdk', 'korrrrrrrrrrrrdk', 'krrrrrrrrrrrrrdk', '.krrrrrrrrrrrdk.', '..krrrrrrrrrdk..', '...krrrrrrrdk...', '....krrrrrdk....', '.....kdrrdk.....', '......kddk......', '.......kk.......', '................', '................']" />
<PixelArt caption="Coin" :colors="{ k: '#1a1423', w: '#f4f1e8', y: '#ffd166', o: '#f08a4b' }" :rows="['................', '................', '......kkkk......', '....kkyyyykk....', '...kywwyyyyok...', '...kwyyyyyyok...', '..kwyyyowyyyok..', '..kyyyyowyyyok..', '..kyyyyowyyyok..', '..kyyyyowyyook..', '...kyyyyyoook...', '...kyyooooook...', '....kkooookk....', '......kkkk......', '................', '................']" />
<PixelArt caption="Key" :colors="{ k: '#1a1423', w: '#f4f1e8', y: '#ffd166', o: '#f08a4b' }" :rows="['................', '................', '................', '..kkkk..........', '.kwyyyk.........', 'kwykkyykkkkkkkk.', 'kyk..kyyyyyyyyyk', 'kyk..kyooooooook', 'kyykkookkkkyykyk', '.kyoook...kyokok', '..kkkk....kkkkkk', '................', '................', '................', '................', '................']" />
<PixelArt caption="Potion" :colors="{ k: '#1a1423', w: '#f4f1e8', a: '#a8a0b8', r: '#c83f49', d: '#7a2e3a', o: '#f08a4b', t: '#d9a066' }" :rows="['......kkkk......', '......kttk......', '......ktok......', '.....kkkkkk.....', '......kwak......', '......kwak......', '....kkwaaakk....', '...kawaaaaaak...', '..kowooooooook..', '.krowrrrrrrrddk.', '.krrrrrrrrrrddk.', '.krrrrrorrrdddk.', '.kdrrrrrrdddddk.', '..kddrrrrddddk..', '...kkkkkkkkkk...', '................']" />
</div>

Notice the shared decisions: orange (`#f08a4b`) is the shadow of gold **and** the light of red, which
ties the warm icons together. The heart and potion share the same red ramp, the coin and key share
the gold ramp. Every highlight sits top-left.
:::

## Self-review checklist

- [ ] Each icon reads as what it is from its silhouette alone.
- [ ] All four have the same outline color and thickness.
- [ ] Light comes from the same direction in every icon.
- [ ] The set uses one shared palette of 10 colors or fewer.
- [ ] No icon is much more detailed than the others.
- [ ] The four have similar visual weight; none looks tiny or huge next to the rest.
- [ ] No orphan pixels or accidental bumps in curves and straight edges.
- [ ] Judged at 1× side by side, they look like one game.

## Exercises

1. **Recolor test:** recolor the potion blue or green using only colors from Craft 16. Does it still
   match the set? What had to change?
2. **Add a fifth icon:** a shield, a mushroom or a scroll, following the same rules without
   looking at the rules list. Then check it against the list.
3. **8×8 versions:** redraw two of your icons at 8×8. Which details survive? Which had to go?

## Stretch goals

- Rebuild the set in **Aseprite**, **LibreSprite** or **Pixelorama** as a single 64×16 sprite sheet
  (four 16×16 cells side by side). Turn on a 16×16 grid so each icon stays in its cell.
- Export the sheet at ×1 and ×4 with nearest-neighbor scaling and confirm both are crisp.
- Make a matching **empty slot** frame (an 18×18 box) and place each icon inside it, as an inventory
  would.
- Post your set to your [sketchbook](/sketchbook) and compare it with this lab in a few weeks.

## What you practiced

- Picking a canvas size and margins on purpose ([lesson 2](/modules/01-pixels-canvas/02-canvas-resolution)).
- Exporting crisp, whole-number scaled PNGs ([lesson 3](/modules/01-pixels-canvas/03-scaling-display)).
- The full sprite pipeline from silhouette to cleanup ([lesson 4](/modules/01-pixels-canvas/04-first-sprite)).
- Consistency: rules, a shared palette and a single light direction across a set.

Next up: [Module 02 — Lines & Shapes](/modules/02-lines-shapes/), where you will learn to make the
lines and curves in these icons perfectly clean.
