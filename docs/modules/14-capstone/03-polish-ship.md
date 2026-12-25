# Polish, present & ship

> After this lesson your Tiny Quest pack will have passed a consistency and greyscale check, be
> exported as clean, engine-ready files, be presented on a sheet worth sharing, and be posted.

## Why it matters

The last 10% of a project is where it becomes **finished**. Most unfinished packs are not missing
art; they are missing a final pass, tidy files and a good presentation. The polish pass catches
the slime that is one shade too bright, the key with a stray pixel, the walk frame that is one
pixel lower than the rest. Shipping turns weeks of work into something people can see, use and
remember.

## The consistency pass

Put **every** asset on one canvas, at 1×, on your game background: hero frames, characters,
tiles, items, UI, effect frames. Then go through this list, one row at a time, across the whole
pack.

| Check | Look for | Typical fix |
| --- | --- | --- |
| **Palette** | Colors not in your palette (often from color pickers or pasted references) | Replace with the nearest palette color; use your editor's palette-indexed mode |
| **Outline** | An asset that breaks the outline rule | Redraw the outline to match the style guide |
| **Light** | Highlights on the wrong side | Flip shading, not the sprite (flipping moves the light too) |
| **Detail level** | One asset much busier or plainer than the rest | Simplify the busy one; it is usually the newest |
| **Size & scale** | Pixels that look bigger or smaller (scaled art) | Redraw at the real size; never resize pixel art by fractions |
| **Frames** | Different frame sizes, jumping anchors | Align on the same canvas size and anchor row |
| **Stray pixels** | Single pixels left from edits, semi-transparent pixels | Use a magic wand on the background, check alpha |

::: tip 🔍 Zoom out
Look at the whole pack at ×2 from across the room, or squint. The asset that jumps out first is
either your hero (good) or the one that breaks the rules (fix it).
:::

## The greyscale check

Value (light vs dark) carries readability; color is a bonus. Convert your scene or asset sheet to
greyscale (most editors have a desaturate filter, or a greyscale view mode; you can also take a
screenshot and desaturate it) and ask:

- Does the **hero** still stand out from the ground?
- Can you tell the **items** from the tiles?
- Do the **materials** of one sprite (skin, cloth, hair) stay separate?

<div class="pixel-row">
<PixelArt caption="The hero in color." :colors="{ k: '#1a1423', d: '#7a2e3a', s: '#d9a066', b: '#3b7dd8', y: '#ffd166', n: '#1f3f6e' }" :rows="['................', '......kkkk......', '.....kddddk.....', '....kddddddk....', '....kdsssssk....', '....kskssksk....', '....kssssssk....', '.....kssssk.....', '....kbbbbbbk....', '...ksbbbbbbsk...', '...ksbyyyybsk...', '....kbbbbbbk....', '....knnkknnk....', '....kddkkddk....', '...kkkk..kkkk...', '................']" />
<PixelArt verdict="good" caption="Greyscale: skin, tunic and belt are three clearly different values. It still reads." :colors="{ k: '#161616', d: '#3f3f3f', s: '#a8a8a8', b: '#767676', y: '#d3d3d3', n: '#3c3c3c' }" :rows="['................', '......kkkk......', '.....kddddk.....', '....kddddddk....', '....kdsssssk....', '....kskssksk....', '....kssssssk....', '.....kssssk.....', '....kbbbbbbk....', '...ksbbbbbbsk...', '...ksbyyyybsk...', '....kbbbbbbk....', '....knnkknnk....', '....kddkkddk....', '...kkkk..kkkk...', '................']" />
<PixelArt verdict="bad" caption="A light-blue tunic looked different in color, but in greyscale it merges with the skin into one blob." :colors="{ k: '#161616', d: '#3f3f3f', s: '#a8a8a8', b: '#a4a4a4', y: '#d3d3d3', n: '#3c3c3c' }" :rows="['................', '......kkkk......', '.....kddddk.....', '....kddddddk....', '....kdsssssk....', '....kskssksk....', '....kssssssk....', '.....kssssk.....', '....kbbbbbbk....', '...ksbbbbbbsk...', '...ksbyyyybsk...', '....kbbbbbbk....', '....knnkknnk....', '....kddkkddk....', '...kkkk..kkkk...', '................']" />
</div>

The fix for a failing greyscale check is almost never "add more colors". Move one of the clashing
areas **darker or lighter** within its ramp until the values separate. For whole scenes, a common
recipe is: background tiles in the middle values, low contrast; actors with the strongest
contrast (darkest outline, lightest highlights); items and effects with the brightest,
most saturated accents.

## Export

Time to package the pack the way a programmer would like to receive it. Use the export skills
from [Sprite sheets, layers & export](/modules/13-workflow/01-sprite-sheets-export).

A clean folder structure:

```text
tiny-quest-assets/
├─ README.txt            what is inside, sizes, palette, license, credits
├─ palette/
│  └─ tiny-quest.gpl     (and/or .hex / .png swatch)
├─ characters/
│  ├─ hero-idle.png      strip, 16×16 frames
│  ├─ hero-walk.png
│  ├─ slime-idle.png
│  └─ ...
├─ tiles/
│  └─ tileset.png        16×16 grid, no spacing (or note the spacing)
├─ items/
│  └─ items.png          16×16 grid
├─ ui/
│  ├─ panel-9slice.png   note the corner size in README
│  └─ hud-hearts.png
├─ fx/
│  └─ hit-spark.png      strip
├─ source/               your .aseprite / .pxo files
└─ preview/              ×4 / ×8 PNGs and GIFs for sharing
```

Rules:

- Game files are **PNG at 1×**. Previews are scaled copies kept in `preview/`.
- Every animation strip has **one frame size**; write it in the README if it is not 16×16.
- Note the **frame rate** for each animation in the README (for example `hero-walk: 6 frames,
  8 fps`).
- Include a **license** line. If you want others to use the pack, a simple public license such as
  CC0 or CC-BY is common; if not, say "all rights reserved".
- **Credit** any palette, font or tutorial you used.

::: warning Test before you ship
Load at least one sheet into an engine or the HTML snippet from the
[Module 13 lab](/modules/13-workflow/lab). A test catches wrong frame counts, stray padding or a
forgotten visible sketch layer in two minutes.
:::

## The presentation sheet

One image that shows the whole pack at its best. It is your portfolio piece and the thumbnail
people will click.

<PixelArt caption="The heart of a presentation sheet: the showcase scene. Around it go the sprite sheets, the palette strip and a title, all at the same integer scale." :colors="{ c: '#7fd1e8', w: '#f4f1e8', k: '#1a1423', d: '#7a2e3a', s: '#d9a066', b: '#3b7dd8', y: '#ffd166', n: '#1f3f6e', o: '#f08a4b', g: '#4d9b54', l: '#a7d468', m: '#6b4e71', e: '#3d2b4a' }" :rows="['cccccccccccccccccccccccckkkkcccc', 'cccwwcccccccccccccccccckyyyykccc', 'ccwwwwcccccccccccccccckywyyyokcc', 'cwwwwwwccccckkkkcccccckyyyyyokcc', 'ccccccccccckddddkccccckyyyyyokcc', 'cccccccccckddddddkcccckyyyyookcc', 'cccccccccckdssssskccccckyoookccc', 'ccccccccccksksskskcccccckkkkcccc', 'ccccccccccksssssskcccccccccccccc', 'cccccccccccksssskccccccccccccccc', 'cccccccccckbbbbbbkcccccckkkccccc', 'cccccccccksbbbbbbskcccckgggkcccc', 'cccccccccksbyyyybskccckgwgggkccc', 'cccccccccckbbbbbbkcccckgkggkkccc', 'ccccccccccknnkknnkccckggggggkccc', 'cccccccccckddkkddkccckgggggekccc', 'llglllgllkkkklgkkkklllkkkkkkllgl', 'gggggggggggggggggggggggggggggggg', 'mgmmgmmmmgmmgmmmmgmmgmmmmgmmgmmm', 'mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm', 'mmmemmmmmmmemmmmmmmemmmmmmmemmmm', 'mmmmmmemmmmmmmemmmmmmmemmmmmmmem', 'memmmmmmmemmmmmmmemmmmmmmemmmmmm', 'mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm']" />

A layout that works:

1. **Top:** the title (pixel font or clean text) and the showcase scene, the largest element.
2. **Middle:** the characters in a row with their animations (as a GIF or as frame strips), then
   items and UI.
3. **Bottom:** the tileset, the palette strip and a small credit line.
4. **Background:** a dark, calm color from your palette with generous margins.
5. **Scale:** one integer scale for everything (×3 or ×4 for a 320×180 scene). Mixed scales make
   pixel sizes inconsistent, which is exactly what the pack is trying to avoid.

Also export:

- An **animated GIF/MP4** of the scene with the hero walking, the enemies idling and the effect
  playing, upscaled ×4.
- A **process image**: style guide sheet → first hero sketch → final. People love the journey.

## Posting

Use the checklist from [Sharing, critique & your portfolio](/modules/13-workflow/04-sharing-portfolio):

- [ ] Images upscaled with nearest-neighbour, ×4 or more, PNG (GIF/MP4 for motion).
- [ ] Caption: what it is, sizes, palette and credits, tools, time spent.
- [ ] Alt text describing the pack.
- [ ] One specific critique question, if you want feedback.
- [ ] If you share the files: the zipped folder with README and license.

Good places to post: pixel-art communities, game-dev communities, an itch.io page for the asset
pack, or your own portfolio site. See [resources](/reference/resources) for starting points.

::: tip 🎮 In real games
Free and paid asset packs are a real, popular category on indie marketplaces. The ones that do
well have exactly what you just built: a consistent style, clean sheets, a README with sizes and
frame rates, a clear license and a great preview image.
:::

## Reflect

Before you move on, write down (just for you):

1. Which asset are you proudest of, and why?
2. Which asset would you redraw first, and what would you change?
3. Which rule from the style guide was hardest to keep?
4. How long did each milestone take compared with your plan?

These answers are your personal curriculum for the next project.

## Try it: one last polish

Pick the weakest asset in your pack (be honest) and redraw it here, at its real size, with your
style guide open. Then put old and new side by side.

<PixelEditor :width="32" :height="32" palette="craft16" id="m14-polish-redraw" title="Polish: redraw the weakest asset" />

## What next

You have finished Part 1. Some directions from here:

- **Go on to Part 2.** [Grand Sceneries](/modules/15-sceneries/) starts the advanced modules: whole
  landscapes, living scenes, creatures, bosses and cinematic effects. Peek at the [Gallery](/gallery).
- **Make the game.** Load your pack into Godot or a canvas, add movement and collisions. Even a
  one-room prototype makes your art come alive, and you will learn what programmers need.
- **Expand the pack.** Four-direction walks, attack animations with smears, a second biome with a
  palette swap, a boss.
- **Join a game jam.** Short, time-boxed and full of programmers looking for artists.
- **Specialise.** Animation, environments, UI or isometric scenes: pick the module you enjoyed
  most and go deeper.
- **Keep a sketchbook.** Small daily pieces keep the skills sharp. The
  [sketchbook](/sketchbook) has prompts to start with.
- **Revisit the reference pages.** The [cheat sheets](/reference/cheatsheets) and
  [decision guides](/reference/decision-guides) are there whenever you start something new.

## Key takeaways

- Do a **consistency pass** across the whole pack at once: palette, outline, light, detail,
  sizes, frames, stray pixels.
- Use the **greyscale check**; fix value clashes by moving values, not by adding colors.
- Ship a **tidy folder**: 1× PNG sheets, palette, source files, previews, README with sizes, frame
  rates, license and credits.
- Build a **presentation sheet** at one integer scale, led by the showcase scene, plus an
  animated preview.
- **Post it**, reflect on what you learned, and choose your next project.
