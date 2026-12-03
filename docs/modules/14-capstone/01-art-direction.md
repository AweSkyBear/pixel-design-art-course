# Brief, art direction & style guide

> After this lesson you will have a written brief, a short list of hard constraints, an ethical
> moodboard and a one-page style guide sheet that every Tiny Quest asset will follow.

## Why it matters

Imagine drawing a great hero on Monday, a great slime on Wednesday and a great tileset on Friday,
then putting them on one screen. The hero has a black outline, the slime has a dark green one,
the tiles have none. The hero is lit from the left, the trees from the right. Each piece is fine;
together they look like three games glued together.

Professional teams prevent this with **art direction**: a few decisions written down **before**
production starts, and a **style guide** everyone checks against. On a solo project you are the
art director too. The decisions take about an hour. They will save you from redrawing half the
pack later.

## The brief

A brief answers "what are we making, for whom, and what should it feel like?" in a few lines.
Copy this template into a text file and fill it in:

```text
TINY QUEST - ART BRIEF
Game:        A short top-down adventure. The hero explores a meadow, collects
             coins and keys, and avoids slimes.
View:        Top-down three-quarter   (or: side-view platformer)
Mood:        Cheerful, cosy, a little mischievous. Morning light.
Audience:    All ages. Readable on a phone screen.
Hero:        A small traveller with a big scarf. Curious, brave, a bit clumsy.
Enemies:     Slime (slow), bat (erratic), mushroom (stationary, puffs spores).
NPC:         A shopkeeper frog.
Three words: bright - chunky - friendly
Not this:    gritty, realistic, horror, high detail.
```

The **three words** and the **not this** line are the most useful parts. Whenever you are unsure
about a detail, ask "is it bright, chunky and friendly?". If the answer is no, simplify.

::: tip 🖌️ Studio tip
Write the brief **before** you look for references. Otherwise the first cool image you find
quietly becomes your brief, and you end up imitating it instead of designing your own game.
:::

## Hard constraints

Constraints are the rules that make assets match. Decide each one, write it down and do not
change it halfway through without updating everything.

| Constraint | Recommended for Tiny Quest | Why |
| --- | --- | --- |
| **Internal resolution** | 320×180 | Scales ×4/×6 to common screens; forces bold shapes |
| **Grid / tile size** | 16×16 | 20×11 tiles on screen; standard for engines and tools |
| **Character size** | 16×16 (hero may be 16×24) | Reads clearly next to 16 px tiles |
| **Palette** | Craft 16, or your own palette of 16–24 colors from [Module 03](/modules/03-color/) | One palette = instant harmony |
| **Outline** | Dark ink outline on characters and items; no outline on ground tiles | Separates actors from the world |
| **Light direction** | From the top-left | Matches most of this course; consistent shadows |
| **Shading depth** | 2–3 tones per material + 1 highlight | Keeps detail level consistent |
| **Animation timing** | 6–10 fps for loops | Similar rhythm across the pack |

<PaletteSwatch name="craft16" />

### Outline style, in pixels

The outline rule is the constraint people break most often without noticing. Pick one rule for
actors and stick to it.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Mixed rules: the slime has an ink outline, the potion a colored one. They look like they come from different games." :colors="{ k: '#1a1423', g: '#4d9b54', w: '#f4f1e8', e: '#2e5c4b', d: '#7a2e3a', r: '#c83f49' }" :rows="['..........dddd..', '...kkk....dwwd..', '..kgggk...dwwd..', '.kgwgggk.ddrrdd.', '.kgkggkkdrwrrrrd', 'kggggggkdrrrrrrd', 'kgggggekdrrrrrdd', '.kkkkkk..dddddd.']" />
<PixelArt verdict="good" caption="One rule: both actors use the ink outline. Same family, same game." :colors="{ k: '#1a1423', g: '#4d9b54', w: '#f4f1e8', e: '#2e5c4b', d: '#7a2e3a', r: '#c83f49' }" :rows="['..........kkkk..', '...kkk....kddk..', '..kgggk...kwwk..', '.kgwgggk.kkrrkk.', '.kgkggkkkrwrrrrk', 'kggggggkkrrrrrrk', 'kgggggekkrrrrrdk', '.kkkkkk..kkkkkk.']" />
</div>

Selective outlining (sel-out, from [Module 05](/modules/05-aa-dithering/)) is a perfectly good
rule too. The point is that **everything** of the same kind follows the **same** rule.

### Light direction, in pixels

<div class="pixel-row">
<PixelArt caption="Style reference: a sphere lit from the top-left. Highlight top-left, darkest tone bottom-right, outline all round." :colors="{ k: '#1a1423', w: '#f4f1e8', l: '#7fd1e8', b: '#3b7dd8', n: '#1f3f6e' }" :rows="['...kkkk...', '.kkllbbkk.', '.kwllbbbk.', 'kllllbbbnk', 'klllbbbbnk', 'kbbbbbbbnk', 'kbbbbbbnnk', '.kbbbnnnk.', '.kknnnnkk.', '...kkkk...']" />
</div>

Put a lit sphere like this on your style guide. Whenever you shade a new asset, glance at it:
is the highlight on the same side? Is the darkest tone on the same side?

## The moodboard, ethically

A moodboard is a collection of references that capture the **feeling** of your game: colors of
a morning meadow, the shape language of toys, the chunkiness of clay figures, the layout of game
screens you like. It is a powerful tool, as long as it feeds **your** decisions instead of
replacing them.

| Fine | Not fine |
| --- | --- |
| Photos of real places, plants, animals, materials | Tracing or color-picking another artist's sprite |
| Studying how a game you love handles readability, then applying the **principle** | Recreating a game's character with "small changes" |
| Collecting palettes for **mood**, then building or adapting your own (credited) | Using another artist's palette or assets without credit or permission |
| Non-pixel art: illustration, film stills, toys, architecture | Presenting a study of someone else's work as your original design |

A practical rule: **mix many sources, and translate rather than copy.** Five references from
five different places, each contributing one idea (a color, a shape, a mood), produce something
new. One reference copied closely produces a lesser version of someone else's work.

::: warning Keep your moodboard private, or credit it
A moodboard is a working document. If you share it, credit the images. Never include
other people's work in your portfolio as if it were yours, even on a moodboard page.
:::

Useful places to start: your own photos, public-domain image collections, nature and museum
archives, and your memory of games you played (described, not screenshotted). The
[resources page](/reference/resources) has more starting points.

## The style guide sheet

The style guide sheet is one image that sums up your decisions. Keep it open next to your editor
for the whole capstone.

It should contain:

1. **The palette**, with the ramps grouped (skin, greens, blues, warm metals…).
2. **The lit sphere** (or a cube) showing light direction and shading depth.
3. **An outline sample**: a corner of an actor showing outline color and how corners are
   handled.
4. **Scale reference**: a 16×16 grid cell with a quick hero silhouette next to a tile.
5. **One finished sample**: a coin, a bush or a potion drawn fully to the target detail level.
6. **The three words** from the brief, written beside it.

<PixelArt caption="A miniature style sheet: palette ramps on top, then the light reference sphere, and two finished items at target detail with the ink outline." :colors="{ p: '#3d2b4a', k: '#1a1423', w: '#f4f1e8', A: '#7a2e3a', B: '#c83f49', C: '#f08a4b', D: '#ffd166', E: '#2e5c4b', F: '#4d9b54', G: '#a7d468', H: '#1f3f6e', I: '#3b7dd8', J: '#7fd1e8', l: '#7fd1e8', b: '#3b7dd8', n: '#1f3f6e', y: '#ffd166', o: '#f08a4b' }" :rows="['pppppppppppppppppppppppppppppp', 'ppkkAABBCCDDpEEFFGGpHHIIJJwwpp', 'ppkkAABBCCDDpEEFFGGpHHIIJJwwpp', 'pppppppppppppppppppppppppppppp', 'ppppkkkkpppppppppppppppppppppp', 'ppkkllbbkkppppkkkkpppppkkkkppp', 'ppkwllbbbkppppkAAkppppkyyyykpp', 'pkllllbbbnkpppkwwkpppkywyyyokp', 'pklllbbbbnkppkkBBkkppkyyyyyokp', 'pkbbbbbbbnkpkBwBBBBkpkyyyyyokp', 'pkbbbbbbnnkpkBBBBBBkpkyyyyookp', 'ppkbbbnnnkppkBBBBBAkppkyoookpp', 'ppkknnnnkkpppkkkkkkppppkkkkppp', 'ppppkkkkpppppppppppppppppppppp', 'pppppppppppppppppppppppppppppp']" />

Build yours below. It does not have to be pretty; it has to be **useful**. Your work is saved in
this browser.

<PixelEditor :width="64" :height="64" palette="craft16" id="m14-style-guide" title="Tiny Quest style guide sheet" />

::: details Hints for a useful style sheet
- Put the palette in **ramps** from dark to light, not in random order. It makes picking the
  right shade much faster.
- Draw the outline sample **at 1:1**, not zoomed. You want to copy it exactly.
- If you change a rule later (it happens), update the style sheet first, then the assets.
- Add a small greyscale version of the palette to check that every ramp has a real value range.
:::

## Decide the view

Top-down three-quarter and side-view need different tiles and different walk cycles. Choose one
now, using [Side-view, top-down & three-quarter](/modules/12-scenes/01-perspectives) to compare.

| | Top-down three-quarter | Side-view |
| --- | --- | --- |
| Hero walk | Down (front) at minimum; ideally 4 directions | One direction (mirrored) |
| Tiles | Ground, path edges, wall tops and faces | Ground surface, underground fill, platforms |
| Scene | Room or meadow seen from above | A slice with sky, ground and platforms |
| Effort | More hero frames | More tile edges and a background |

For a first capstone, **side-view with a front-facing idle** or **top-down with a down-facing
walk** keeps the hero workload sensible.

## Key takeaways

- Write a **brief** with three words and a "not this" line before collecting references.
- Fix **hard constraints**: resolution, grid, character size, palette, outline rule, light
  direction, shading depth, timing.
- Use a **moodboard** for feelings and principles; mix many sources, never copy or trace.
- Sum it all up in a **style guide sheet** and keep it open while you work.
- Choose the **view** now; it decides how many frames and tiles you will need.
