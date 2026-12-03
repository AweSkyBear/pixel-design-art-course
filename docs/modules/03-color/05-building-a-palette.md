# Building a palette from scratch

> After this lesson you can build a small, connected palette from nothing, test it on real sprites,
> prune it to the colors that matter, and find, use and credit community palettes properly.

## Why it matters

You know what a ramp is, why values come first and why small palettes work. Now you face an empty
palette panel. Where do you even start? Many beginners either grab a random set of pretty colors
(which then fail on the first sprite) or keep adding colors forever (which defeats the point).

A palette is a **tool you design for a job**, the way a cook picks ingredients for a menu. This
lesson gives you a repeatable process: decide what the palette must draw, build ramps for those
things, connect them, test them, and cut what you do not need. You will do the full version in the
module lab.

## Step 1: Start from roles, not colors

Before choosing a single hex code, write down what the palette has to draw. A tiny fantasy game
might need:

| Role | Ramp needed? |
| --- | --- |
| Grass, leaves, slimes | Green ramp |
| Fire, apples, danger, UI hearts | Red/orange ramp |
| Water, sky, magic, ice | Blue ramp |
| Skin, sand, wood | Warm skin/brown ramp |
| Outlines, darkest shadows | One ink color |
| Stone, metal, UI frames | A short grey or grey-violet ramp |

This list tells you how many ramps you need and roughly how long each can be. With 16 colors and
five or six roles, most ramps get three to four steps, and some colors must do double duty.

Also decide the **mood and light** now: a warm, sunny game shifts its lights toward yellow; a cold
night game shifts lights toward cyan and keeps saturation low. Everything else follows from this
choice.

## Step 2: Pick the key hues

For each ramp, choose its **base color** first: the midtone, the color you would name the object
by. Put the bases side by side and check them together:

- Do they look like they belong to one world? (Similar saturation level, nothing wildly brighter.)
- Are their values varied? If all bases sit at the same value, everything in the game will be
  mid-grey in a greyscale check.
- Is the most saturated base the one for your most important things (the player, pickups)?

<PaletteSwatch title="Four key hues: green, red, blue, skin" :colors="['#4d9b54', '#c83f49', '#3b7dd8', '#d9a066']" />

## Step 3: Grow ramps around each base

Now build a ramp out from each base with the rules from [lesson 03](/modules/03-color/03-color-ramps):
darker steps shift toward cool and lose some saturation, lighter steps shift toward warm and lose
saturation near white, values step evenly.

<PaletteSwatch ramp title="Green ramp" :colors="['#1f2b3e', '#2e5c4b', '#4d9b54', '#a7d468', '#eef0a8']" />
<PaletteSwatch ramp title="Red ramp" :colors="['#2b1a2e', '#7a2e3a', '#c83f49', '#f08a4b', '#ffe0a0']" />

## Step 4: Connect the ramps

Four ramps of five colors is already 20, and they still feel like four separate boxes of crayons.
Now merge their ends: replace the darkest step of each ramp with one **shared deep shadow**, and
the lightest step with one **shared warm highlight**. You save slots and gain coherence, because
everything now falls into the same darkness and catches the same light.

<PaletteSwatch title="Connected: one shared deep shadow, three middle steps per ramp, one shared highlight" :colors="['#2a1f3d', '#2e5c4b', '#4d9b54', '#a7d468', '#7a2e3a', '#c83f49', '#f08a4b', '#1f3f6e', '#3b7dd8', '#7fd1e8', '#8a5a44', '#d9a066', '#f2cfa0', '#fdf6e3']" />

Add an **ink** color for outlines (often even darker than the shared shadow) and one **neutral**
grey-violet for stone, metal and UI, and you are at 16.

## Step 5: Test on real sprites

A palette that looks lovely as a row of squares can still fail on a sprite. Test early, with
small, typical subjects: a slime, a potion, a grass tile, a face. Check:

- **Shading**: can each material be shaded with light, base and shadow?
- **Values**: does the sprite pass a greyscale check?
- **Contrast**: does the hero stand out against the grass and the sky?
- **Missing roles**: is there something you cannot draw (no good skin shadow, no color for gold)?

<div class="pixel-row">
<PixelArt verdict="good" caption="Test 1: a slime from the green ramp plus the shared highlight." :colors="{ k: '#120e18', l: '#a7d468', g: '#4d9b54', d: '#2e5c4b', w: '#fdf6e3' }" :rows="['....kkkk....', '...kllggk...', '..klwlgggk..', '.klwlgggggk.', '.klgkggkgdk.', 'klggggggggdk', 'kgggggggggdk', 'kddgggggdddk', '.kkkkkkkkkk.']" />
<PixelArt verdict="good" caption="Test 2: a potion mixing four ramps. Glass, liquid and cork all read." :colors="{ k: '#120e18', v: '#f2cfa0', t: '#8a5a44', q: '#7fd1e8', o: '#1f3f6e', p: '#3b7dd8', y: '#fdf6e3', j: '#f08a4b', i: '#c83f49', h: '#7a2e3a', z: '#2a1f3d' }" :rows="['...kkkk...', '...kvtk...', '...kkkk...', '...kqok...', '..kyppok..', '.kyjiiihk.', 'kyjiiiiihk', 'kjiiiiihhk', 'kiiiiihhzk', '.kiihhhzk.', '..kkkkkk..']" />
</div>

When a test fails, fix the palette, not just the sprite. If the potion's glass cannot be told
apart from its liquid, adjust the ramp values so the next hundred sprites do not have the same
problem.

## Step 6: Prune

Finally, look for colors that are barely used or nearly duplicate another. Merge or remove them.
A palette is finished not when nothing more can be added, but when nothing more can be taken away
without losing a role.

<PaletteSwatch title="Avoid: random picks. No ramps, no shared ends, three near-identical blues" :colors="['#ff3355', '#33ccff', '#3fc8f8', '#38d0ff', '#99ff00', '#ffcc00', '#cc66ff', '#00ffaa']" />

::: tip 🖌️ Studio tip
Save your palette as a file so you can reuse it everywhere. Aseprite and LibreSprite: *Palette
options → Save Palette* (`.gpl` or `.ase`). Pixelorama: *Palettes → Save*. The `PaletteSwatch`
blocks in this course can also download `.hex` and `.gpl` files.
:::

## Using community palettes (Lospec)

You do not have to build every palette yourself. **[Lospec](https://lospec.com/palette-list)** hosts
thousands of free palettes made by pixel artists, searchable by number of colors and tag. Using a
well-tested palette is a great way to learn: you see how experienced artists connect ramps, and you
skip straight to drawing.

How to use one well:

1. **Filter by size** (8, 16, 32) to match your project's needs.
2. **Test it** on your own slime, potion and tile before committing. A palette built for moody
   landscapes may lack skin tones.
3. **Download** it as `.gpl` or `.hex` and load it into your editor.
4. **Credit it.** Palettes are creative work. Put "Palette: *Name* by *Author* (Lospec)" in your
   post, game credits or README.
5. **Check the terms.** Most palettes on Lospec are free to use, but some authors ask for credit or
   have specific terms. Read the palette page.

Feel free to modify a community palette to fit your game (add a skin ramp, swap a green), and say
so: "based on *Name* by *Author*".

::: tip 🎮 In real games
Fantasy consoles such as PICO-8 have a fixed 16-color palette built in, and thousands of games
look distinct with exactly the same colors. The palette sets the stage; your choices of value,
cluster and composition make the style.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Building a 16-color palette, ramp by ramp"
  :colors="{ a: '#1f2b3e', b: '#2e5c4b', c: '#4d9b54', d: '#a7d468', e: '#eef0a8', f: '#2b1a2e', h: '#7a2e3a', i: '#c83f49', j: '#f08a4b', m: '#ffe0a0', n: '#141a33', o: '#1f3f6e', p: '#3b7dd8', q: '#7fd1e8', r: '#e6f6f8', s: '#3a2430', t: '#8a5a44', u: '#d9a066', v: '#f2cfa0', x: '#fff4e0', z: '#2a1f3d', y: '#fdf6e3', K: '#120e18', g: '#7d7a8c' }"
  :steps="[
    { label: 'Key hues', rows: ['....cc....', '....cc....', '....ii....', '....ii....', '....pp....', '....pp....', '....uu....', '....uu....', '..........', '..........'], say: 'Each two by two block is one palette color. We start with four key hues in the middle column: green, red, blue and a warm skin tone. Check that they look like one family.' },
    { label: 'Green ramp', rows: ['aabbccddee', 'aabbccddee', '....ii....', '....ii....', '....pp....', '....pp....', '....uu....', '....uu....', '..........', '..........'], say: 'Grow the green into a five step ramp. Darker steps lean blue, lighter steps lean yellow, and saturation is highest in the middle.' },
    { label: 'Red ramp', rows: ['aabbccddee', 'aabbccddee', 'ffhhiijjmm', 'ffhhiijjmm', '....pp....', '....pp....', '....uu....', '....uu....', '..........', '..........'], say: 'The red ramp follows the same rule: crimson and purple shadows, orange and pale yellow lights.' },
    { label: 'Blue and skin', rows: ['aabbccddee', 'aabbccddee', 'ffhhiijjmm', 'ffhhiijjmm', 'nnooppqqrr', 'nnooppqqrr', 'ssttuuvvxx', 'ssttuuvvxx', '..........', '..........'], say: 'Blue and skin ramps complete the set. Twenty colors, but four separate families that do not yet feel connected.' },
    { label: 'Share the darks', rows: ['zzbbccddee', 'zzbbccddee', 'zzhhiijjmm', 'zzhhiijjmm', 'zzooppqqrr', 'zzooppqqrr', 'zzttuuvvxx', 'zzttuuvvxx', '..........', '..........'], say: 'Replace the four darkest steps with one shared deep purple. Every material now falls into the same shadow, and we saved three slots.' },
    { label: 'Share the lights', rows: ['zzbbccddyy', 'zzbbccddyy', 'zzhhiijjyy', 'zzhhiijjyy', 'zzooppqqyy', 'zzooppqqyy', 'zzttuuvvyy', 'zzttuuvvyy', '..........', '..........'], say: 'Do the same with the lightest steps: one warm off white highlight for everything. Fourteen colors, all connected.' },
    { label: 'Ink and neutral', rows: ['zzbbccddyy', 'zzbbccddyy', 'zzhhiijjyy', 'zzhhiijjyy', 'zzooppqqyy', 'zzooppqqyy', 'zzttuuvvyy', 'zzttuuvvyy', 'KKgg......', 'KKgg......'], say: 'Add a near black ink for outlines and a muted grey violet for stone, metal and interface frames. That makes sixteen.' },
    { label: 'Now test it', say: 'The palette is a hypothesis. Paint a slime, a potion and a grass tile with it, run a greyscale check, and adjust the ramps until every test sprite reads.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="hkrK65FPmDI" title="Pixel Art Class - Palettes & Colour" author="AdamCYounis" />

A complete palette-building session. Compare his process with the six steps in this lesson.

## Try it

Start with only an ink color. Use the `+` button to build a tiny **8-color palette** for a single
theme (a desert, a frozen cave, a candy world): ink, one shared deep shadow, one shared highlight,
and two short ramps of two or three steps. Paint a swatch strip along the top, then a 12×12 test
sprite below it. Does it pass the greyscale check?

<PixelEditor :width="24" :height="24" :palette="['#1a1423']" id="m03-l05-palette" title="An 8-color theme palette" />

## Common pitfalls

::: warning Choosing colors because they look nice in a row
A swatch strip hides problems that a sprite reveals. Test on real subjects early and often.
:::

::: warning Forgetting the roles
A palette with five gorgeous blues and no usable skin shadow will fail the moment you draw a
character. Start from the roles list.
:::

::: warning Every base color at the same value
Then every object reads the same grey. Spread base values out: dark greens, mid reds, light skin.
:::

::: warning Using a community palette without credit
It takes ten seconds and it is how the community keeps sharing. Name the palette and its author.
:::

## Quiz

<Quiz :questions="[
  { q: 'What is the best first step when building a palette from scratch?', options: ['List the roles and materials the palette must draw', 'Pick sixteen colors you like', 'Download the most popular palette', 'Start with the highlight color'], answer: 0, explain: 'Roles tell you how many ramps you need and how long each can be.' },
  { q: 'Why replace the darkest step of every ramp with one shared color?', options: ['Shared colors export faster', 'Dark colors cannot be hue shifted', 'It saves slots and makes all materials sit in the same light', 'Outlines require it'], answer: 2, explain: 'Shared darks and lights connect ramps and make a scene coherent while freeing palette slots.' },
  { q: 'Your potion glass and liquid blur together in a test sprite. What should you change?', options: ['Only that sprite', 'The ramp values in the palette, so future sprites do not have the same problem', 'Add a second outline color', 'Nothing, test sprites are not important'], answer: 1, explain: 'Tests exist to find palette problems. Fix the palette at the source.' },
  { q: 'You used a palette from Lospec in your game jam entry. What should you do?', options: ['Nothing, all palettes are public domain', 'Change one color so it is yours', 'Only credit it if you sell the game', 'Credit the palette name and author and check its terms'], answer: 3, explain: 'Palettes are creative work. Credit them and respect any terms the author gives.' },
]" />

## Key takeaways

- Start from **roles**, then **key hues**, then **ramps** around each base.
- **Connect ramps** with a shared deep shadow, a shared highlight and one ink color.
- **Test on real sprites** (slime, potion, tile) and fix the palette, not just the sprite.
- **Prune** until every color has a job.
- Community palettes (Lospec) are great teachers: **test them, credit them, check their terms**.
