# Why limited palettes work

> After this lesson you can explain why most pixel art uses only 4–32 colors, merge near-duplicate
> colors, share ramps between materials so a scene feels unified, and palette-swap a sprite into new
> variants.

## Why it matters

Your editor offers 16.7 million colors. So why does almost every pixel artist you admire
deliberately work with 16, 24 or 32? It sounds like a nostalgic rule, a leftover from old hardware.
It is not. Artists keep palettes small today, on machines that could show every color at once,
because **limits make the art better**.

You have probably felt the opposite already: a sprite where you picked "just one more green" each
time you needed one. The result has a dozen greens that almost match, the image looks dusty, and
the next sprite you draw does not fit with this one at all. A limited palette fixes all three
problems at once.

## Where the limits came from

Early home computers and consoles stored each pixel as a tiny number that pointed into a short list
of colors, the **palette**. Some systems could show 2 colors per screen area, some 4, 16 or 256.
Artists learned to get skin, metal and sky out of a handful of colors, and invented techniques like
**palette swapping** and **dithering** to stretch them.

Modern hardware removed the limits, but the advantages they forced on artists turned out to be
real. Here is what a small palette gives you:

| Benefit | Why |
| --- | --- |
| **Coherence** | Every sprite and tile draws from the same colors, so everything looks like it belongs in one world. |
| **Clean clusters** | No near-identical colors means every color change is a visible, deliberate step. |
| **Faster decisions** | Choosing from 16 is quick; choosing from millions is endless tweaking. |
| **Strong value structure** | Each ramp has a few clear steps, which keeps values readable. |
| **Easy variants** | Swapping a few palette entries recolors everything consistently. |

## Near-duplicates are noise

The first rule of a limited palette is that **every color must earn its place**. Two colors that
are almost identical do not add detail at 1×. They add **noise**: the eye sees speckles and cannot
tell whether they mean anything.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Nine colors, six of them nearly the same green. It looks dusty, and no extra detail survives at 1×." :colors="{ k: '#1a1423', a: '#a7d468', b: '#98c860', c: '#58a65a', g: '#4d9b54', h: '#47924e', f: '#3a7a50', d: '#2e5c4b', w: '#f4f1e8' }" :rows="['....kkkk....', '...kabggk...', '..kawbgcgk..', '.kawbggcgfk.', '.kbgkgckgfk.', 'kbgcgghgcffk', 'kggchgggcfdk', 'kdfgghggfddk', '.kkkkkkkkkk.']" />
<PixelArt verdict="good" caption="Five colors, each clearly different. Cleaner, rounder and easier to read." :colors="{ k: '#1a1423', a: '#a7d468', g: '#4d9b54', d: '#2e5c4b', w: '#f4f1e8' }" :rows="['....kkkk....', '...kaaggk...', '..kawagggk..', '.kawaggggdk.', '.kagkggkgdk.', 'kagggggggddk', 'kggggggggddk', 'kddgggggdddk', '.kkkkkkkkkk.']" />
</div>

How small should you go? It depends on the project:

| Palette size | Typical use |
| --- | --- |
| 2 (1-bit) | Stark, graphic styles; great practice for shape |
| 4 | Handheld-style games, game jams, icons |
| 8–16 | Most indie sprites and tilesets; the sweet spot for learning |
| 24–32 | Detailed scenes, many materials, painterly styles |
| 64+ | Large illustrations; requires discipline to stay coherent |

Even 4 colors can be enough for a complete, appealing sprite, as long as the four values are well
spaced:

<div class="pixel-row">
<PixelArt caption="Four greens, handheld style." :colors="{ k: '#0f2a1a', d: '#306b40', g: '#8cbf5a', l: '#d8f0a0', w: '#d8f0a0' }" :rows="['....kkkk....', '...kllggk...', '..klwlgggk..', '.klwlgggggk.', '.klgkggkgdk.', 'klggggggggdk', 'kgggggggggdk', 'kddgggggdddk', '.kkkkkkkkkk.']" />
<PixelArt caption="Two colors: shape and a single highlight line do all the work." :colors="{ k: '#000000', w: '#ffffff' }" :rows="['....kkkk....', '...kwwwwk...', '..kwkwwwwk..', '.kwkwwwwwwk.', '.kwwkwwkwwk.', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', '.kkkkkkkkkk.']" />
</div>

::: tip 🖌️ Studio tip
In Aseprite, *Sprite → Color Mode → Indexed* locks the sprite to its palette, so you cannot sneak
in a stray color. LibreSprite has the same option, and Pixelorama lets you lock drawing to the
current palette. The practice editor in this course uses a fixed palette too; the `+` button adds a
color on purpose.
:::

## Shared ramps: the glue of a palette

A small palette forces materials to **share colors**, and that is a feature. If the red mushroom
and the green slime use the same deep purple for their darkest shadows and the same paper white for
their highlights, they look like they are standing in the same light.

<PaletteSwatch title="Two ramps that share their ends: deep purple shadow and paper-white highlight" :colors="['#3d2b4a', '#7a2e3a', '#c83f49', '#f08a4b', '#f4f1e8', '#2e5c4b', '#4d9b54', '#a7d468']" />

<PixelArt verdict="good" caption="Mushroom and slime share the deep purple shadow, the paper-white highlight and the ink outline. They feel like one scene." :colors="{ k: '#1a1423', r: '#c83f49', d: '#7a2e3a', l: '#f08a4b', w: '#f4f1e8', s: '#d9a066', e: '#3d2b4a', a: '#a7d468', g: '#4d9b54', n: '#2e5c4b' }" :rows="['...kkkk.......kkkk....', '.kkllrrkk....kaaggk...', 'klrwrrrrdk..kawagggk..', 'krrrrwdddk.kawagggggk.', 'kkkkkkkkkk.kagkggkgnk.', '..keeeek..kaggggggggnk', '..ksssek..kgggggggggnk', '..ksssek..keenggggneek', '..kkkkkk...kkkkkkkkkk.']" />

Common ways to connect ramps:

- **Shared darks.** One or two deep, desaturated shadow colors (often a dark purple or navy) end
  several ramps.
- **Shared lights.** One warm off-white or pale yellow tops several ramps.
- **Bridging colors.** A muted middle color that fits two ramps, for example a dusty orange that
  works as the light of a brown ramp and the shadow of a yellow ramp.
- **One outline color** for everything, usually the darkest color in the palette.

The palette you have been using all along, `craft16`, is built this way: its ink and deep purple
serve every ramp, and its paper white is the highlight for all of them.

<PaletteSwatch name="craft16" />

## Palette swapping

Because a pixel image is "just" references to palette colors, you can recolor it by replacing a
few palette entries. Games have done this for decades: the same enemy in a different color is a
tougher version, the same character in a different outfit is player two. It costs no extra drawing.

<div class="pixel-row">
<PixelArt caption="Common mushroom." :colors="{ k: '#1a1423', r: '#c83f49', d: '#7a2e3a', l: '#f08a4b', w: '#f4f1e8', s: '#d9a066', t: '#6b4e71' }" :rows="['...kkkk...', '.kkllrrkk.', 'klrwrrrrdk', 'krrrrwdddk', 'kkkkkkkkkk', '..kttttk..', '..kssstk..', '..kssstk..', '..kkkkkk..']" />
<PixelArt caption="Ice mushroom: only the cap ramp swapped." :colors="{ k: '#1a1423', r: '#3b7dd8', d: '#1f3f6e', l: '#7fd1e8', w: '#f4f1e8', s: '#d9a066', t: '#6b4e71' }" :rows="['...kkkk...', '.kkllrrkk.', 'klrwrrrrdk', 'krrrrwdddk', 'kkkkkkkkkk', '..kttttk..', '..kssstk..', '..kssstk..', '..kkkkkk..']" />
<PixelArt caption="Shadow mushroom: cap and stem swapped." :colors="{ k: '#1a1423', r: '#6b4e71', d: '#3d2b4a', l: '#a8a0b8', w: '#f4f1e8', s: '#a8a0b8', t: '#3d2b4a' }" :rows="['...kkkk...', '.kkllrrkk.', 'klrwrrrrdk', 'krrrrwdddk', 'kkkkkkkkkk', '..kttttk..', '..kssstk..', '..kssstk..', '..kkkkkk..']" />
</div>

A palette swap works only if the new ramp has **the same value structure** as the old one. Swap a
dark red ramp for a pale yellow ramp with squashed values and the shading falls apart. That is
another reason to plan values first.

::: tip 🎮 In real games
Many games ship a single sprite sheet and recolor it at runtime with a palette-swap shader or a
lookup table: team colors, damage flashes, day and night versions of the same tileset. Artists draw
once and get dozens of variants.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Cleaning up a noisy palette"
  :colors="{ k: '#1a1423', a: '#a7d468', b: '#98c860', c: '#58a65a', g: '#4d9b54', h: '#47924e', f: '#3a7a50', d: '#2e5c4b', w: '#f4f1e8', A: '#7fd1e8', G: '#3b7dd8', D: '#1f3f6e' }"
  :steps="[
    { label: 'Nine colors', rows: ['....kkkk....', '...kabggk...', '..kawbgcgk..', '.kawbggcgfk.', '.kbgkgckgfk.', 'kbgcgghgcffk', 'kggchgggcfdk', 'kdfgghggfddk', '.kkkkkkkkkk.'], say: 'This slime was colored by picking a new green whenever one was needed. Nine colors, and several are almost identical. At 1 times size it looks speckled.' },
    { label: 'Merge the lights', rows: ['....kkkk....', '...kaaggk...', '..kawagcgk..', '.kawaggcgfk.', '.kagkgckgfk.', 'kagcgghgcffk', 'kggchgggcfdk', 'kdfgghggfddk', '.kkkkkkkkkk.'], say: 'Two light greens differ by only a few percent. We keep the lighter one and replace the other everywhere. The light side becomes one clean cluster.' },
    { label: 'Merge the midtones', rows: ['....kkkk....', '...kaaggk...', '..kawagggk..', '.kawaggggfk.', '.kagkggkgfk.', 'kagggggggffk', 'kggggggggfdk', 'kdfgggggfddk', '.kkkkkkkkkk.'], say: 'Three midtone greens collapse into one base color. Notice how much calmer the body gets. The noise was never detail.' },
    { label: 'Merge the shadows', rows: ['....kkkk....', '...kaaggk...', '..kawagggk..', '.kawaggggdk.', '.kagkggkgdk.', 'kagggggggddk', 'kggggggggddk', 'kddgggggdddk', '.kkkkkkkkkk.'], say: 'The in-between shadow green joins the dark shadow. Now there are five colors: ink, shadow, base, light and highlight. Every step is clearly visible.' },
    { label: 'Check at 1x', say: 'Compare the small preview with the first step. Fewer colors, cleaner clusters, rounder form. Merging is one of the fastest ways to improve a sprite.' },
    { label: 'Palette swap', rows: ['....kkkk....', '...kAAGGk...', '..kAwAGGGk..', '.kAwAGGGGDk.', '.kAGkGGkGDk.', 'kAGGGGGGGDDk', 'kGGGGGGGGDDk', 'kDDGGGGGDDDk', '.kkkkkkkkkk.'], say: 'Because the slime now uses one small ramp, recoloring it is trivial: swap three greens for three blues with the same values, and we have a water slime.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="exHjerHUEaQ" title="Hot tip on using pixel art palettes" author="AdamCYounis" />

## Try it

Draw a small creature or item (up to 16×16) using **at most five colors including the outline**
from `craft16`. Then add a second copy next to it and palette-swap it: replace its main ramp with a
different ramp of similar values. Does the shading still work?

<PixelEditor :width="32" :height="16" palette="craft16" id="m03-l04-swap" title="Five colors and a palette swap" />

## Common pitfalls

::: warning Adding "just one more" color
Each extra near-duplicate makes the image noisier and the palette harder to reuse. Before adding a
color, ask whether an existing one could do the job.
:::

::: warning Separate palettes per sprite
Drawing every sprite with its own colors gives you a game where nothing matches. Use one palette
for the whole project and extend it deliberately.
:::

::: warning Swapping into a ramp with different values
A palette swap keeps pixel positions, not values. If the new ramp is lighter, darker or squashed,
the form breaks. Match values when you swap.
:::

## Quiz

<Quiz :questions="[
  { q: 'What is the main reason modern pixel artists still use limited palettes?', options: ['Screens cannot show more colors', 'It keeps the art coherent and readable, and speeds up decisions', 'File formats require it', 'It is required to call it pixel art'], answer: 1, explain: 'The hardware limit is gone, but the benefits of coherence, clean clusters and strong values remain.' },
  { q: 'Two greens in your sprite are only 3% apart in value. What should you usually do?', options: ['Add a third green between them', 'Dither between them', 'Make one of them more saturated', 'Merge them into one color'], answer: 3, explain: 'Near-duplicates read as noise at 1×. Merging them gives cleaner clusters.' },
  { q: 'Why do separate ramps in a palette often share their darkest and lightest colors?', options: ['To save palette slots and make materials look like they share the same light', 'Because editors require it', 'So outlines can be skipped', 'To make dithering easier'], answer: 0, explain: 'Shared ends connect the ramps, so a scene reads as one environment under one light.' },
  { q: 'A palette swap turns the enemy unreadable. What is the most likely cause?', options: ['The new ramp has a different hue', 'The new ramp has a different value structure', 'The sprite has an outline', 'The palette has 16 colors'], answer: 1, explain: 'Swaps must preserve value relationships. Hue can change freely; values must stay comparable.' },
]" />

## Key takeaways

- Limited palettes (usually **4–32 colors**) give **coherence**, clean clusters and faster decisions.
- **Every color must earn its place**: merge near-duplicates, they are noise.
- **Connect ramps** with shared darks, shared lights and one outline color.
- **Palette swapping** creates variants for free, as long as values stay the same.
- One palette per project, extended deliberately, keeps every asset in the same world.
