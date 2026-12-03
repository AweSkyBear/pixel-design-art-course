# Seamless tiles without visible repeats

> After this lesson you can make a tile whose edges join invisibly, test it with the
> wrap-around and offset checks, and break up obvious repetition with variants.

## Why it matters

You draw a lovely grass tile, fill a field with it, and suddenly the field looks like a
checkerboard or a wallpaper of identical squares. Two separate problems cause this:

1. **Seams**: the edges of the tile do not match, so every join is visible.
2. **Repeats**: the edges match, but some feature is so distinctive that the eye spots the
   pattern repeating on a grid.

A good tile solves both. Players should see *a field*, not *tiles*.

## Seamless means the edges wrap around

A **seamless** (or tileable) tile is one where the right edge continues into the left edge and
the bottom edge continues into the top, as if the tile were wrapped around a donut. Then any
number of copies placed side by side join without a visible line.

The most common beginner mistake is to shade a tile like an object, with a light top-left edge
and a dark bottom-right edge, the way you would shade a button or a box:

<div class="pixel-row">
<PixelArt verdict="bad" caption="Tile shaded like a button (light top-left, dark bottom-right): the grid shows everywhere." :colors="{ f: '#2e5c4b', g: '#4d9b54', l: '#a7d468' }" :rows="[
  'llllllllllllllllllllllllllllllll',
  'llglglgggggggggfllglglgggggggggf',
  'lfffffgggggggggflfffffgggggggggf',
  'lggggggggggggggflggggggggggggggf',
  'lggggggggggggggflggggggggggggggf',
  'lggggglglggggggflggggglglggggggf',
  'lgggggfffggggggflgggggfffggggggf',
  'llglgglglggggggfllglgglglggggggf',
  'lfffggfffggggggflfffggfffggggggf',
  'lggggggggggggggflggggggggggggggf',
  'lggggggggggggggflggggggggggggggf',
  'lglggggggggggggflglggggggggggggf',
  'lffggggggggggggflffggggggggggggf',
  'lggggggggggggggflggggggggggggggf',
  'lgglglgggggggglflgglglgggggggglf',
  'lffffffffffffffflfffffffffffffff',
  'llllllllllllllllllllllllllllllll',
  'llglglgggggggggfllglglgggggggggf',
  'lfffffgggggggggflfffffgggggggggf',
  'lggggggggggggggflggggggggggggggf',
  'lggggggggggggggflggggggggggggggf',
  'lggggglglggggggflggggglglggggggf',
  'lgggggfffggggggflgggggfffggggggf',
  'llglgglglggggggfllglgglglggggggf',
  'lfffggfffggggggflfffggfffggggggf',
  'lggggggggggggggflggggggggggggggf',
  'lggggggggggggggflggggggggggggggf',
  'lglggggggggggggflglggggggggggggf',
  'lffggggggggggggflffggggggggggggf',
  'lggggggggggggggflggggggggggggggf',
  'lgglglgggggggglflgglglgggggggglf',
  'lffffffffffffffflfffffffffffffff',
]" />
<PixelArt verdict="good" caption="Flat, even lighting and tufts that wrap across the edges: one continuous lawn." :colors="{ f: '#2e5c4b', g: '#4d9b54', l: '#a7d468' }" :rows="[
  'glggggggggggggglglgggggggggggggl',
  'flglglgggggggggfflglglgggggggggf',
  'gfffffgggggggggggfffffgggggggggg',
  'gggggggggggggggggggggggggggggggg',
  'gggggggggggggggggggggggggggggggg',
  'gggggglglggggggggggggglglggggggg',
  'ggggggfffgggggggggggggfffggggggg',
  'glglgglglgggggggglglgglglggggggg',
  'gfffggfffggggggggfffggfffggggggg',
  'gggggggggggggggggggggggggggggggg',
  'gggggggggggggggggggggggggggggggg',
  'lglggggggggggggglglggggggggggggg',
  'fffgggggggggggggfffggggggggggggg',
  'gggggggggggggggggggggggggggggggg',
  'lgglglgggggggglglgglglgggggggglg',
  'fggfffggggggggfffggfffggggggggff',
  'glggggggggggggglglgggggggggggggl',
  'flglglgggggggggfflglglgggggggggf',
  'gfffffgggggggggggfffffgggggggggg',
  'gggggggggggggggggggggggggggggggg',
  'gggggggggggggggggggggggggggggggg',
  'gggggglglggggggggggggglglggggggg',
  'ggggggfffgggggggggggggfffggggggg',
  'glglgglglgggggggglglgglglggggggg',
  'gfffggfffggggggggfffggfffggggggg',
  'gggggggggggggggggggggggggggggggg',
  'gggggggggggggggggggggggggggggggg',
  'lglggggggggggggglglggggggggggggg',
  'fffgggggggggggggfffggggggggggggg',
  'gggggggggggggggggggggggggggggggg',
  'lgglglgggggggglglgglglgggggggglg',
  'fggfffggggggggfffggfffggggggggff',
]" />
</div>

A tile is not an object; it is a **piece of a surface**. Light across a lawn is even, so the
tile is lit evenly too. Save edge shading for tiles that really are separate objects, like
crates or bricks with visible mortar.

### Rules for seamless tiles

- **Even lighting and value** across the whole tile. No gradient from one side to the other.
- **Features may cross the edges**, but whatever leaves on the right must come back on the left,
  and whatever leaves at the bottom must come back at the top.
- **Avoid lines that run along an edge**, like a row of grass blades exactly on row 0. They
  turn into a visible grid line.

## The wrap-around check and the offset check

You cannot judge a tile on its own. Two checks catch almost every problem:

1. **Wrap-around (tiled) view**: look at the tile repeated 2×2 or 3×3. Any seam shows up as a
   line repeating at regular intervals.
2. **Offset check**: shift the tile by half its size in both directions (8 px for a 16 px tile),
   wrapping pixels around. The old edges are now in the **middle**, where you can see and fix
   them easily.

<div class="pixel-row">
<PixelArt caption="A dirt-and-stone tile. Alone it looks fine." :colors="{ u: '#6b4e71', e: '#a8a0b8', o: '#f08a4b', s: '#d9a066' }" :rows="[
  'ssssssseuuusssss',
  'ssssssssuussssss',
  'ssssssssssssssss',
  'ssssssssssssssee',
  'ssssssssssssseuu',
  'ssssssssssssssuu',
  'sssssseessssssss',
  'ssssseuuusssssss',
  'ssssssuussssssss',
  'ssssssssssssssss',
  'eesssssssseessss',
  'uuuooooooeuuuooo',
  'uuoooooooouuoooo',
  'oooooooooooooooo',
  'oooeeooooooooooo',
  'ooeuuuoooooooooo',
]" />
<PixelArt verdict="bad" caption="Offset by half (8, 8): cut stones and a darker bottom band meet in a hard cross. That is the seam." :colors="{ u: '#6b4e71', e: '#a8a0b8', o: '#f08a4b', s: '#d9a066' }" :rows="[
  'ssssssssssssssuu',
  'ssssssssssssssss',
  'sseesssseessssss',
  'oeuuuooouuuooooo',
  'oouuoooouuoooooo',
  'oooooooooooooooo',
  'oooooooooooeeooo',
  'ooooooooooeuuuoo',
  'uuusssssssssssse',
  'uussssssssssssss',
  'ssssssssssssssss',
  'sssssseessssssss',
  'ssssseuussssssss',
  'ssssssuussssssss',
  'ssssssssssssssee',
  'usssssssssssseuu',
]" />
<PixelArt verdict="good" caption="Stones that wrap around the edges: the offset view shows no seam at all." :colors="{ u: '#6b4e71', e: '#a8a0b8', s: '#d9a066' }" :rows="[
  'ssssssssssssssuu',
  'ssssssssssssssss',
  'sseesssseessssss',
  'seuuusseuuusssss',
  'ssuussssuussssss',
  'ssssssssssssssss',
  'ssssssssssseesss',
  'eesssssssseuuuss',
  'uuussssssssuusse',
  'uussssssssssssss',
  'ssssssssssssssss',
  'sssssseessssssss',
  'ssssseuuusssssss',
  'ssssssuussssssss',
  'ssssssssssssssee',
  'usssssssssssseuu',
]" />
</div>

In the bad example, the stones were cut off at the tile border and the bottom of the tile got a
slightly darker base. Alone it looks fine. Offset, the cut stones and the darker band meet in a
hard cross. In the good example the stones that cross the edges were drawn **wrapping around**,
so the offset view shows nothing unusual.

::: tip 🖌️ Studio tip
**Aseprite** and **LibreSprite**: *View → Tiled Mode → Both axes* repeats your canvas live while
you draw, and *Edit → Shift* (or the offset filter) moves the image with wrap-around.
**Pixelorama** has a *Tile Mode* in the View menu and an *Offset Image* effect. In the in-browser
editor, draw the tile in one corner of a larger canvas and paste copies next to it.
:::

## Fixing seams: draw across the edges

Once you offset the tile and see a seam in the middle, simply **paint over it**: continue
textures across the cross, add a tuft or a stone that bridges it, smooth any change in value.
Then offset back (or leave it, since a seamless tile looks the same either way). This
offset-paint-offset loop is the classic way to make any texture tileable.

## Visible repeats: the grid you did not draw

A tile can be perfectly seamless and still look bad, because a single **eye-catching feature**
repeats on a grid. The eye loves patterns; one bright flower per tile becomes a polka-dot
wallpaper.

<div class="pixel-row">
<PixelArt verdict="bad" caption="One tile with a single bright flower, repeated: the flowers form an obvious grid." :colors="{ w: '#f4f1e8', y: '#ffd166', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468' }" :rows="[
  'glggggggggggggglglggggggggggggglglgggggggggggggl',
  'flglglgggggggggfflglglgggggggggfflglglgggggggggf',
  'gfffffgggggggggggfffffgggggggggggfffffgggggggggg',
  'gggggggggggggggggggggggggggggggggggggggggggggggg',
  'gggggggggggggggggggggggggggggggggggggggggggggggg',
  'gggggglglggggggggggggglglggggggggggggglglggggggg',
  'ggggggfwfgggggggggggggfwfgggggggggggggfwfggggggg',
  'glglggwywgggggggglglggwywgggggggglglggwywggggggg',
  'gfffggfwfggggggggfffggfwfggggggggfffggfwfggggggg',
  'gggggggfgggggggggggggggfgggggggggggggggfgggggggg',
  'gggggggggggggggggggggggggggggggggggggggggggggggg',
  'lglggggggggggggglglggggggggggggglglggggggggggggg',
  'fffgggggggggggggfffgggggggggggggfffggggggggggggg',
  'gggggggggggggggggggggggggggggggggggggggggggggggg',
  'lgglglgggggggglglgglglgggggggglglgglglgggggggglg',
  'fggfffggggggggfffggfffggggggggfffggfffggggggggff',
  'glggggggggggggglglggggggggggggglglgggggggggggggl',
  'flglglgggggggggfflglglgggggggggfflglglgggggggggf',
  'gfffffgggggggggggfffffgggggggggggfffffgggggggggg',
  'gggggggggggggggggggggggggggggggggggggggggggggggg',
  'gggggggggggggggggggggggggggggggggggggggggggggggg',
  'gggggglglggggggggggggglglggggggggggggglglggggggg',
  'ggggggfwfgggggggggggggfwfgggggggggggggfwfggggggg',
  'glglggwywgggggggglglggwywgggggggglglggwywggggggg',
  'gfffggfwfggggggggfffggfwfggggggggfffggfwfggggggg',
  'gggggggfgggggggggggggggfgggggggggggggggfgggggggg',
  'gggggggggggggggggggggggggggggggggggggggggggggggg',
  'lglggggggggggggglglggggggggggggglglggggggggggggg',
  'fffgggggggggggggfffgggggggggggggfffggggggggggggg',
  'gggggggggggggggggggggggggggggggggggggggggggggggg',
  'lgglglgggggggglglgglglgggggggglglgglglgggggggglg',
  'fggfffggggggggfffggfffggggggggfffggfffggggggggff',
]" />
<PixelArt verdict="good" caption="A plain base tile plus rare variants (one with a flower), placed irregularly." :colors="{ w: '#f4f1e8', y: '#ffd166', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468' }" :rows="[
  'glggggggggggggglgfffggggggglgfffglgggggggggggggl',
  'flglglgggggggggfggglglgggggfffggflglglgggggggggf',
  'gfffffgggggggggggggfffgggggggggggfffffgggggggggg',
  'gggggggggggggggggggggggggggggggggggggggggggggggg',
  'gggggggggggggggggggggggggggggggggggggggggggggggg',
  'gggggglglggggggggggglglggggggggggggggglglggggggg',
  'ggggggfffggggggglgggfffggggggglgggggggfwfggggggg',
  'glglgglglgggggggfgggggggggggggffggggggwywggggggg',
  'gfffggfffggggggggggggggggggggggggggggggwgggggggg',
  'gggggggggggggggggggggggggggggggggggggggfgggggggg',
  'gggggggggggggggggggggggggggggggggggggggggggggggg',
  'lglggggggggggggggggggggggggggggggggggggggggggggg',
  'fffggggggggggggglglgggglglgggggggggggggggggggggg',
  'ggggggggggggggggfffggggfffgggggggggggggggggggggg',
  'lgglglgggggggglgfffggggggggggggglgglglgggggggglg',
  'fggfffggggggggffglglggggggggglglfggfffggggggggff',
  'glggggggggggggglglggggggggggggglglgggggggggggggl',
  'flglglgggggggggfflglglgggggggggfflglglgggggggggf',
  'gfffffgggggggggggfffffgggggggggggfffffgggggggggg',
  'ggggggggggggggggggggggggggglgggggggggggggggggggg',
  'gggggggggggggggggggggggggggffggggggggggggggggggg',
  'gggggglglggggggggggggglglggggggggggggglglggggggg',
  'ggggggfwfgggggggggggggfffgggggggggggggfffggggggg',
  'ggggggwywgggggggglglgglglgggggggglglgglglggggggg',
  'gggggggwgggggggggfffggfffggggggggfffggfffggggggg',
  'gggggggfgggggggggggggggggggggggggggggggggggggggg',
  'gggggggggggggggggggggggggggggggggggggggggggggggg',
  'gggggggggggggggglglggggggggggggglglggggggggggggg',
  'ggggggggggggggggfffgggggggggggggfffggggggggggggg',
  'gggggggggggggggggggggggggggggggggggggggggggggggg',
  'lgglglgggggggglglgglglgggggggglglgglglgggggggglg',
  'fggfffggggggggfffggfffggggggggfffggfffggggggggff',
]" />
</div>

Three tools against visible repetition:

| Tool | How | When |
| --- | --- | --- |
| **Calm base tile** | Low contrast, small, evenly spread details; no single landmark | Always: this tile will be most of the ground |
| **Variants** | 2–4 versions of the tile with the same edges but different details | Large areas of the same surface |
| **Decorations** | Separate small objects (flowers, rocks, cracks) placed by hand on top | Unique spots, storytelling details |

Variants must share **identical edges** (or at least edges that all join each other), so they
can be swapped freely. A common split is one base tile used about 70% of the time and a few
variants for the rest. Many tilemap editors can place variants randomly for you.

::: tip 🔍 Zoom out
Look at a large tiled area at 1× and **squint**. Whatever you still see is what players will
notice. If you see a grid of dots, lines or diagonal stripes, find the feature causing it and
lower its contrast, shrink it or move it to a variant.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Making a seamless grass tile"
  :colors="{ f: '#2e5c4b', g: '#4d9b54', l: '#a7d468' }"
  :steps="[
    { label: 'Flat base, four copies', rows: ['gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg'], say: 'One sixteen pixel tile, shown as a two by two block. Plain green tiles perfectly, but it is boring. Everything we add must keep the seams invisible.' },
    { label: 'First tuft in the middle', rows: ['gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'ggggglglggggggggggggglglgggggggg', 'gggggfffgggggggggggggfffgggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'ggggglglggggggggggggglglgggggggg', 'gggggfffgggggggggggggfffgggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg'], say: 'A small tuft: two light blades above three dark roots. Notice it appears four times, once per copy. Anything in the tile is multiplied.' },
    { label: 'Spread more tufts', rows: ['gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'ggggglglggggggggggggglglgggggggg', 'gggggfffgggggggggggggfffgggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'ggggggggglglggggggggggggglglgggg', 'gglglggggfffgggggglglggggfffgggg', 'ggfffgggggggggggggfffggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'ggggglglggggggggggggglglgggggggg', 'gggggfffgggggggggggggfffgggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'ggggggggglglggggggggggggglglgggg', 'gglglggggfffgggggglglggggfffgggg', 'ggfffgggggggggggggfffggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg'], say: 'Two more tufts, at uneven spacing. Avoid lining them up in rows or columns, or the grid will show through.' },
    { label: 'Cross the right edge', rows: ['gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'lggggggggggggglglggggggggggggglg', 'fgggggggggggggfffgggggggggggggff', 'ggggglglggggggggggggglglgggggggg', 'gggggfffgggggggggggggfffgggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'ggggggggglglggggggggggggglglgggg', 'gglglggggfffgggggglglggggfffgggg', 'ggfffgggggggggggggfffggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'lggggggggggggglglggggggggggggglg', 'fgggggggggggggfffgggggggggggggff', 'ggggglglggggggggggggglglgggggggg', 'gggggfffgggggggggggggfffgggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'ggggggggglglggggggggggggglglgggg', 'gglglggggfffgggggglglggggfffgggg', 'ggfffgggggggggggggfffggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg'], say: 'This tuft starts at the right edge and wraps to the left side of the same tile. In the block view it sits right across the seam, which hides it.' },
    { label: 'Cross the bottom edge', rows: ['gggggggfffgggggggggggggfffgggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'lggggggggggggglglggggggggggggglg', 'fgggggggggggggfffgggggggggggggff', 'ggggglglggggggggggggglglgggggggg', 'gggggfffgggggggggggggfffgggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'ggggggggglglggggggggggggglglgggg', 'gglglggggfffgggggglglggggfffgggg', 'ggfffgggggggggggggfffggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'ggggggglglggggggggggggglglgggggg', 'gggggggfffgggggggggggggfffgggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'lggggggggggggglglggggggggggggglg', 'fgggggggggggggfffgggggggggggggff', 'ggggglglggggggggggggglglgggggggg', 'gggggfffgggggggggggggfffgggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'ggggggggglglggggggggggggglglgggg', 'gglglggggfffgggggglglggggfffgggg', 'ggfffgggggggggggggfffggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'ggggggglglggggggggggggglglgggggg'], say: 'Same trick vertically: the tuft runs off the bottom and continues at the top. Features that cross edges are the best seam hiders.' },
    { label: 'Single pixel details', rows: ['gggggggfffgggggggggggggfffgggggg', 'gfgggggggglggggggfgggggggglggggg', 'gggggggggggggggggggggggggggggggg', 'lggggggggggggglglggggggggggggglg', 'fgggggggggggggfffgggggggggggggff', 'ggggglglggggggggggggglglgggggggg', 'gggggfffgggggggggggggfffgggggggg', 'gggggggggggggggggggggggggggggggg', 'ggggggggggggfgggggggggggggggfggg', 'gggggggggggggggggggggggggggggggg', 'ggggggggglglggggggggggggglglgggg', 'gglglggggfffgggggglglggggfffgggg', 'ggfffgggggggggggggfffggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'ggggggglglggggggggggggglglgggggg', 'gggggggfffgggggggggggggfffgggggg', 'gfgggggggglggggggfgggggggglggggg', 'gggggggggggggggggggggggggggggggg', 'lggggggggggggglglggggggggggggglg', 'fgggggggggggggfffgggggggggggggff', 'ggggglglggggggggggggglglgggggggg', 'gggggfffgggggggggggggfffgggggggg', 'gggggggggggggggggggggggggggggggg', 'ggggggggggggfgggggggggggggggfggg', 'gggggggggggggggggggggggggggggggg', 'ggggggggglglggggggggggggglglgggg', 'gglglggggfffgggggglglggggfffgggg', 'ggfffgggggggggggggfffggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'ggggggglglggggggggggggglglgggggg'], say: 'A few lone dark and light pixels break up empty areas. Keep them low contrast so the eye does not lock on to them.' },
    { label: 'Offset check', rows: ['ggggfgggggggggggggggfggggggggggg', 'gggggggggggggggggggggggggggggggg', 'glglggggggggggggglglgggggggggggg', 'gfffgggggglglggggfffgggggglglggg', 'ggggggggggfffgggggggggggggfffggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'glggggggggggggglglgggggggggggggl', 'ffgggggggggggggfffgggggggggggggf', 'gglggggggfgggggggglggggggfgggggg', 'gggggggggggggggggggggggggggggggg', 'gggggglglggggggggggggglglggggggg', 'ggggggfffgggggggggggggfffggggggg', 'ggggggggggggglglggggggggggggglgl', 'gggggggggggggfffgggggggggggggfff', 'gggggggggggggggggggggggggggggggg', 'ggggfgggggggggggggggfggggggggggg', 'gggggggggggggggggggggggggggggggg', 'glglggggggggggggglglgggggggggggg', 'gfffgggggglglggggfffgggggglglggg', 'ggggggggggfffgggggggggggggfffggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'glggggggggggggglglgggggggggggggl', 'ffgggggggggggggfffgggggggggggggf', 'gglggggggfgggggggglggggggfgggggg', 'gggggggggggggggggggggggggggggggg', 'gggggglglggggggggggggglglggggggg', 'ggggggfffgggggggggggggfffggggggg', 'ggggggggggggglglggggggggggggglgl', 'gggggggggggggfffgggggggggggggfff', 'gggggggggggggggggggggggggggggggg'], say: 'Now we offset the tile by half its size in both directions. The old edges are now in the center, where any seam would be obvious. None appears, so the tile is seamless.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="fumwJ85EZlQ" title="Seamless Tiled Textures in ASEPRITE (Cobblestone and Dirt Tutorial)" author="The Wolf and Wild" />

## Try it

Make a seamless 16×16 tile (grass, sand, stone or water) in the top-left quarter of this 32×32
canvas. Copy it into the other three quarters to see the 2×2 repeat.

1. Fill a flat base color. Add small, low-contrast details spread unevenly.
2. Place at least one detail that crosses the right edge and one that crosses the bottom edge,
   and finish them on the opposite side.
3. Copy into all four quarters and squint. Fix any seam or pattern, then copy again.
4. Bonus: make a variant with one extra feature and swap it into one quarter.

<PixelEditor :width="32" :height="32" palette="craft16" id="m10-l02-seamless" title="Seamless tile, 2×2 test" />

## Common pitfalls

::: warning Button shading
Light and dark edges on a ground tile turn every join into a visible grid. Light the tile evenly.
:::

::: warning Lines along the border
A row of features exactly on the edge pixels draws a grid line. Keep features off the exact
border or let them cross it irregularly.
:::

::: warning One hero feature per tile
A single bright flower, skull or crack repeats as a pattern. Move it into a variant or a separate
decoration.
:::

::: warning Too much noise
Fighting repetition with random speckles makes the tile noisy and still repetitive. Use a few
clean clusters instead (see [Clusters, noise & clean pixel shapes](/modules/05-aa-dithering/03-clusters-noise)).
:::

## Quiz

<Quiz :questions="[
  { q: 'What does the offset check do?', options: ['Shifts the tile by half its size with wrap-around so the old edges meet in the middle', 'Rotates the tile 90 degrees', 'Scales the tile down to 1×', 'Changes the palette'], answer: 0, explain: 'Offsetting moves any seam to the center of the tile, where it is easy to see and paint over.' },
  { q: 'Why is button-style shading bad for a ground tile?', options: ['It uses too many colors', 'Light and dark edges create a visible line at every join', 'Engines cannot render it', 'It makes the tile smaller'], answer: 1, explain: 'A surface is lit evenly; edge shading repeats as a grid across the whole floor.' },
  { q: 'A tile is perfectly seamless but the field still looks like wallpaper. What is the most likely cause?', options: ['The tile size is wrong', 'The palette has too few colors', 'A distinctive feature repeats on a grid', 'The seams are invisible'], answer: 2, explain: 'Eye-catching details form a visible pattern. Calm the base tile and use variants or decorations.' },
  { q: 'What must variants of a tile share?', options: ['Exactly the same details', 'Edges that join with each other', 'A different palette', 'A larger size'], answer: 1, explain: 'Variants are only swappable if their edges match the base tile and each other.' },
]" />

## Key takeaways

- A **seamless** tile wraps around: right edge continues into left, bottom into top.
- Light tiles **evenly**; no button shading on surfaces.
- Test with the **tiled view (2×2 or 3×3)** and the **offset check**; paint over any seam you find.
- Seamless is not enough: avoid **landmark features** that reveal the grid.
- Use a **calm base tile**, a few **variants** with matching edges, and **decorations** on top.
