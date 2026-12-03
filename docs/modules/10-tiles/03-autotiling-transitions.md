# Autotiling & terrain transitions

> After this lesson you can draw the edge and corner tiles that let one terrain blend into
> another, understand what 9-, 16- and 47-tile sets are for, and design transitions that hide
> the square grid.

## Why it matters

Seamless tiles fill an area beautifully, but the moment grass meets dirt, or ground meets sky,
you need a border. Draw every grass tile as a full square and the border becomes a staircase of
squares that traces the grid. Real terrain has rounded, organic edges.

The answer is a set of **transition tiles**: edges, outer corners and inner corners that, put
together, draw a smooth shape. Because nobody wants to pick the right corner tile by hand for
every cell, game editors do it automatically. That is **autotiling**: you paint "grass here",
and the editor chooses the right edge or corner tile from your set.

## Hard edges vs transitions

<div class="pixel-row">
<PixelArt verdict="bad" caption="Grass and dirt tiles simply placed side by side: a ruler-straight border that traces the grid." :colors="{ o: '#f08a4b', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468', s: '#d9a066' }" :rows="[
  'ggggggggggggggggssssssso',
  'ggggggggggggggggssssssss',
  'ggggggggggggggggssssssss',
  'ggggggggggggggggssssssss',
  'glglggggglglggggssssssss',
  'gfffgggggfffggggssssssss',
  'lggggglglggggglgssssssss',
  'fgggggfffgggggffsossssss',
  'ggggggggsssssssossssssso',
  'ggggggggssssssssssssssss',
  'ggggggggssssssssssssssss',
  'ggggggggssssssssssssssss',
  'glglggggssssssssssssssss',
  'gfffggggssssssssssssssss',
  'lggggglgssssssssssssssss',
  'fgggggffsosssssssossssss',
]" />
<PixelArt verdict="good" caption="Transition tiles: a bumpy border, a dark grass rim and a shadow on the dirt." :colors="{ d: '#7a2e3a', o: '#f08a4b', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468', s: '#d9a066' }" :rows="[
  'ggggggggggggfssossssssso',
  'gggggggggggfdsssssssssss',
  'gggggggggggfosssssssssss',
  'gggggfffgfggfsssssssssss',
  'glglfdddfdffdsssssssssss',
  'gfffdooododdosssssssssss',
  'lggfosssosoossssssssssss',
  'fggfsssssosssssssossssss',
  'ggggfssosssssssossssssso',
  'gggfdsssssssssssssssssss',
  'gggfosssssssssssssssssss',
  'ggggfsssssssssssssssssss',
  'glglfsssssssssssssssssss',
  'gfffdsssssssssssssssssss',
  'lgggfsssssssssssssssssss',
  'fgggfssssosssssssossssss',
]" />
</div>

The right example uses three small ideas that you will reuse in every transition:

- A **bumpy, irregular border** that never runs along the tile edge.
- A **rim**: a darker line on the edge of the upper terrain (here the grass), which defines its shape.
- A **shadow**: a darker line on the lower terrain, just under the border, which lifts the grass
  slightly above the dirt.

## The 3×3 set: corners, edges and a center

The simplest transition set is a **3×3 block** of nine tiles: four outer corners, four edges
and one center. Drawn together they form a patch with a rounded border; pulled apart, each one
is a reusable tile.

<div class="pixel-row">
<PixelArt caption="The 9 tiles of a 3×3 set, pulled apart: 4 corners, 4 edges, 1 center." :colors="{ d: '#7a2e3a', o: '#f08a4b', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468', s: '#d9a066' }" :rows="[
  'ssssssso.ssssssso.ssssssso',
  'ssssssss.ssssssss.ssssssss',
  'ssssssss.ssssssss.ssssssss',
  'ssssffsf.ffssffsf.ffssssss',
  'sssfllfl.llffllfl.llfffsss',
  'sssfgglg.gfllgglg.gflfdsss',
  'sssfgglg.lggggglg.lgggfsss',
  'sosdfgff.fgggggff.fgggfsss',
  '..........................',
  'sssofggg.gggggggg.ggggfsso',
  'sssfgggg.gggggggg.gggfdsss',
  'sssfgggg.gggggggg.gggfosss',
  'sssdfggg.gggggggg.ggggfsss',
  'sssfgggg.glglgggg.glglfsss',
  'sssfgggg.gfffgggg.gfffdsss',
  'sssfgglg.lggggglg.lgggfsss',
  'sosdfgff.fgggggff.fgggfsss',
  '..........................',
  'sssofggg.gggggggg.ggggfsso',
  'sssfgggg.gggggggg.gggfdsss',
  'sssfgggg.gggggggg.gggfosss',
  'sssdfffg.gfgggffg.gfggfsss',
  'sssofddf.fdfffddf.fdffdsss',
  'ssssdood.dodddood.doddosss',
  'ssssosso.osooosso.osoossss',
  'sossssss.sossssss.sossssss',
]" />
<PixelArt caption="The same 9 tiles pushed together: a grass patch with an organic border." :colors="{ d: '#7a2e3a', o: '#f08a4b', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468', s: '#d9a066' }" :rows="[
  'sssssssosssssssossssssso',
  'ssssssssssssssssssssssss',
  'ssssssssssssssssssssssss',
  'ssssffsfffssffsfffssssss',
  'sssfllflllffllflllfffsss',
  'sssfgglggfllgglggflfdsss',
  'sssfgglglggggglglgggfsss',
  'sosdfgfffgggggfffgggfsss',
  'sssofgggggggggggggggfsso',
  'sssfgggggggggggggggfdsss',
  'sssfgggggggggggggggfosss',
  'sssdfgggggggggggggggfsss',
  'sssfggggglglggggglglfsss',
  'sssfgggggfffgggggfffdsss',
  'sssfgglglggggglglgggfsss',
  'sosdfgfffgggggfffgggfsss',
  'sssofgggggggggggggggfsso',
  'sssfgggggggggggggggfdsss',
  'sssfgggggggggggggggfosss',
  'sssdfffggfgggffggfggfsss',
  'sssofddffdfffddffdffdsss',
  'ssssdooddodddooddoddosss',
  'ssssossoosooossoosoossss',
  'sosssssssosssssssossssss',
]" />
</div>

How to read the set:

| Tile | Used when the cell has grass, and... |
| --- | --- |
| **Center** | all neighbors are grass too |
| **Top edge** | the cell above is dirt |
| **Left / right / bottom edge** | the cell to that side is dirt |
| **Outer corner** | the cells on two touching sides are dirt (e.g. above and left) |

Draw the nine tiles **as one 3×3 image** first (24×24 px for 8 px tiles, 48×48 for 16 px
tiles), so the border flows naturally, and only then think of it as separate tiles. The edge
tiles must also be **seamless with themselves** along the edge direction: a row of top-edge
tiles has to make one continuous border, exactly like the ground tile in
[Tile basics & grids](/modules/10-tiles/01-tile-basics).

## Inner corners

The 3×3 set can draw rectangles and blobs, but not shapes with a **bend**, like an L. Inside the
bend there is a cell whose sides are grass but whose diagonal neighbor is dirt. It needs an
**inner corner** tile: grass almost everywhere, with a small rounded bite of dirt in one corner.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Only outer corners and edges: the inside corner of the L shape is a sharp, square notch." :colors="{ d: '#7a2e3a', o: '#f08a4b', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468', s: '#d9a066' }" :rows="[
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'sssssosssssssosssssssosssssssoss',
  'sssosssssssosssssssosssssssossss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssffsfffssffsfffssffsfffss',
  'sssssssfllflllffllflllffllflllff',
  'ssssssflgglgglllgglgglllgglgglll',
  'ssssssffgggggfffgggggfffgggggfff',
  'ssssssfggglglggggglglggggglglggg',
  'sssssodfggfffgggggfffgggggfffggg',
  'sssossofgggggggggggggggggggggggg',
  'ssssssfggggggggggggggggggggggggg',
  'ssssssfggggggggggggggggggggggggg',
  'ssssssdfgggggggggggggggggggggggg',
  'ssssssflggggglglgggggfglgffggfgl',
  'ssssssffgggggfffggggfdfffddffdff',
  'ssssssfggglglggggglfdodddooddodd',
  'sssssodfggfffgggggffooooossooooo',
  'sssossofgggggggggfddsssssssossss',
  'ssssssfgggggggggfdoossssssssssss',
  'ssssssfgggggggggfossssssssssssss',
  'ssssssdfgggggggggfssssssssssssss',
  'ssssssflggggglglgfssssssssssssss',
  'ssssssffgggggffffdssssssssssssss',
  'ssssssfggglglggggfssssssssssssss',
  'sssssodfggfffggggfsssosssssssoss',
  'sssossofgggggggggfsosssssssossss',
  'ssssssfgggggggggfdssssssssssssss',
  'ssssssfgggggggggfossssssssssssss',
  'ssssssdfgggggggggfssssssssssssss',
]" />
<PixelArt verdict="good" caption="With inner-corner tiles the bend is rounded and the outline flows around it." :colors="{ d: '#7a2e3a', o: '#f08a4b', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468', s: '#d9a066' }" :rows="[
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'sssssosssssssosssssssosssssssoss',
  'sssosssssssosssssssosssssssossss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssffsfffssffsfffssffsfffss',
  'sssssssfllflllffllflllffllflllff',
  'ssssssflgglgglllgglgglllgglgglll',
  'ssssssffgggggfffgggggfffgggggfff',
  'ssssssfggglglggggglglggggglglggg',
  'sssssodfggfffgggggfffgggggfffggg',
  'sssossofgggggggggggggggggggggggg',
  'ssssssfggggggggggggggggggggggggg',
  'ssssssfggggggggggggggggggggggggg',
  'ssssssdfgggggggggggggggggggggggg',
  'ssssssflggggglglggffgfglgffggfgl',
  'ssssssffgggggfffgfddfdfffddffdff',
  'ssssssfggglglgggfdoododddooddodd',
  'sssssodfggfffgggfossooooossooooo',
  'sssossofgggggggggfsosssssssossss',
  'ssssssfgggggggggfdssssssssssssss',
  'ssssssfgggggggggfossssssssssssss',
  'ssssssdfgggggggggfssssssssssssss',
  'ssssssflggggglglgfssssssssssssss',
  'ssssssffgggggffffdssssssssssssss',
  'ssssssfggglglggggfssssssssssssss',
  'sssssodfggfffggggfsssosssssssoss',
  'sssossofgggggggggfsosssssssossss',
  'ssssssfgggggggggfdssssssssssssss',
  'ssssssfgggggggggfossssssssssssss',
  'ssssssdfgggggggggfssssssssssssss',
]" />
</div>

With 4 inner corners the set grows to **13 tiles**, enough for most hand-built maps.

## 16-tile and 47-tile sets, explained simply

Autotilers decide which tile to use by looking at the neighbors of each cell. There are two
common systems:

**The 16-tile (corner) set.** Instead of asking "which sides are grass?", ask "which of my
**four corners** are grass?" Each corner is grass or dirt, so there are 2 × 2 × 2 × 2 = 16
combinations, and you draw one tile for each. This set handles any shape, including thin bridges
and diagonals, and is popular because it is small and complete.

<PixelArt caption="All 16 combinations of four corners (grass or dirt). Read each tile by asking: which of my corners are grass?" :colors="{ d: '#7a2e3a', f: '#2e5c4b', g: '#4d9b54', s: '#d9a066' }" :rows="[
  'ssssssss.ssssssss.ssssssss.ssssssss',
  'ssssssss.ssssssss.ssssssss.ssssssss',
  'ssssssss.ssssssss.ssssssss.ssssssss',
  'ssssssss.ssssssss.ssssssss.ssssssss',
  'ssssssss.sssssssf.ssssssss.ffffffff',
  'ssssssss.sssssffg.ffssssss.gggggggg',
  'ssssssss.sssssfgg.ggfsssss.gggggggg',
  'ssssssss.ssssfggg.gggfssss.gggggggg',
  '...................................',
  'sssssfgg.ssssfggg.ssssfggg.sssfgggg',
  'sssssfgg.ssssfggg.ssssfggg.sssfgggg',
  'sssssdfg.ssssfggg.ssssffgg.sssfgggg',
  'ssssssdf.ssssfggg.sssfddff.fffggggg',
  'sssssssd.ssssfggg.fffdssdd.gggggggg',
  'ssssssss.ssssfggg.ggfsssss.gggggggg',
  'ssssssss.ssssfggg.gggfssss.gggggggg',
  'ssssssss.ssssfggg.gggfssss.gggggggg',
  '...................................',
  'gggfssss.gggfssss.gggfssss.gggfssss',
  'ggfdssss.gggfssss.gggfssss.ggggfsss',
  'gfdsssss.ggfdfsss.gggfssss.ggggfsss',
  'fdssssss.ffdfdsss.gggfssss.gggggfff',
  'dsssssss.ddfdssff.gggfssss.gggggggg',
  'ssssssss.ssdssfgg.gggfssss.gggggggg',
  'ssssssss.ssssfggg.gggfssss.gggggggg',
  'ssssssss.ssssfggg.gggfssss.gggggggg',
  '...................................',
  'gggggggg.gggggggg.gggggggg.gggggggg',
  'gggggggg.gggggggg.gggggggg.gggggggg',
  'gggggggg.gggggggg.gggggggg.gggggggg',
  'ffffffff.fggggggg.gggggggg.gggggggg',
  'dddddddd.dffggggg.ggggggff.gggggggg',
  'ssssssss.sddfgggg.gggggfdd.gggggggg',
  'ssssssss.sssfgggg.ggggfdss.gggggggg',
  'ssssssss.sssfgggg.ggggfsss.gggggggg',
]" />

**The 47-tile (blob) set.** Here the autotiler looks at all **8 neighbors** of a cell (4 sides
and 4 diagonals). That gives 256 combinations, but many look identical, and after merging them
**47 unique tiles** remain. It gives the most control (every combination of edges, outer and
inner corners) at the cost of more drawing. Most tools build those 47 tiles from a smaller set of
pieces for you, so you rarely draw all of them by hand.

| Set | Looks at | Tiles | Good for |
| --- | --- | --- | --- |
| **3×3 (9)** | 4 sides | 9 | Simple platforms, rectangular areas |
| **3×3 + inner (13)** | 4 sides + diagonals in bends | 13 | Most hand-made maps |
| **16 corner set** | 4 corners | 16 | Organic terrain, simple and complete |
| **47 blob set** | 8 neighbors | 47 | Full control, top-down RPG terrain |

::: tip 🎮 In real games
Godot calls autotiling **terrains** (with "match corners", "match sides" and "match corners and
sides" modes, which correspond to the sets above), Unity has **Rule Tiles**, and the free Tiled
editor has **Terrain/Wang sets**. The art is the same in all of them; only the setup differs.
Pick your set size based on the tool you will use.
:::

## Terrain transitions between materials

The same approach works between any two terrains: grass and sand, stone floor and water, snow
and rock. A few guidelines:

- Decide which terrain is **on top** (usually the softer or higher one: grass over dirt, sand
  over water). The top terrain gets the rim; the lower one gets the shadow.
- Keep the **border thickness** consistent across all tiles of the set.
- Add tiny **bits** of each terrain crossing into the other (a pebble in the grass edge, a tuft
  in the dirt) to soften the line.
- Make **one set per pair** of terrains, or use a common "base" terrain (like dirt) that all
  others transition into, so you do not need a set for every combination.

## ▶ Walkthrough

<PixelPlayer
  title="How an autotiler builds a grass patch"
  :colors="{ d: '#7a2e3a', o: '#f08a4b', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468', s: '#d9a066' }"
  :steps="[
    { label: 'Dirt everywhere', rows: ['sssssssosssssssosssssssossssssso', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'sosssssssosssssssosssssssossssss', 'sssssssosssssssosssssssossssssso', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'sosssssssosssssssosssssssossssss', 'sssssssosssssssosssssssossssssso', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'sosssssssosssssssosssssssossssss'], say: 'The map starts as dirt. The level designer only paints which cells are grass. The tile choice is up to the autotiler.' },
    { label: 'Raw grass cells', rows: ['ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssggggggggggggggggssssssss', 'ssssssssggggggggggggggggssssssss', 'ssssssssggggggggggggggggssssssss', 'ssssssssggggggggggggggggssssssss', 'ssssssssggggggggggggggggssssssss', 'ssssssssggggggggggggggggssssssss', 'ssssssssggggggggggggggggssssssss', 'ssssssssggggggggggggggggssssssss', 'ggggggggggggggggggggggggssssssss', 'ggggggggggggggggggggggggssssssss', 'ggggggggggggggggggggggggssssssss', 'ggggggggggggggggggggggggssssssss', 'ggggggggggggggggggggggggssssssss', 'ggggggggggggggggggggggggssssssss', 'ggggggggggggggggggggggggssssssss', 'ggggggggggggggggggggggggssssssss'], say: 'Five cells painted as grass, drawn as plain full squares. This is what you get without transition tiles: hard, blocky edges.' },
    { label: 'Edge tiles', rows: ['ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssggsgggssgsssssssssss', 'sssssssssssgggggggggggssssssssss', 'ssssssssssggggggggggggssssssssss', 'ssssssssssgggggggggggsssssssssss', 'ssssssssssggggggggggggssssssssss', 'sssssssssssgggggggggggssssssssss', 'ssssssssggggggggggggggssssssssss', 'ssssssssgggggggggggggsssssssssss', 'ssssggsggggggggggggggsssssssssss', 'sssgggggggggggggggggggssssssssss', 'ssggggggggggggggggggggssssssssss', 'ssgggssggsgggssggsgggsssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss'], say: 'Each grass cell looks at its four neighbors. Where a neighbor is dirt, an edge tile with a bumpy border replaces the straight side.' },
    { label: 'Outer corners', rows: ['ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssggsgggssgsssssssssss', 'sssssssssssgggggggggggssssssssss', 'ssssssssssggggggggggggssssssssss', 'ssssssssssgggggggggggsssssssssss', 'ssssssssssggggggggggggssssssssss', 'sssssssssssgggggggggggssssssssss', 'ssssssssggggggggggggggssssssssss', 'ssssssssgggggggggggggsssssssssss', 'ssssggsggggggggggggggsssssssssss', 'sssgggggggggggggggggggssssssssss', 'ssggggggggggggggggggggssssssssss', 'sssggssggsgggssggsgggsssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss'], say: 'Where two sides touching a corner are both dirt, the autotiler picks a rounded corner tile. Four of these exist, one per corner.' },
    { label: 'Inner corner', rows: ['ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssggsgggssgsssssssssss', 'sssssssssssgggggggggggssssssssss', 'ssssssssssggggggggggggssssssssss', 'ssssssssssgggggggggggsssssssssss', 'ssssssssssggggggggggggssssssssss', 'sssssssssssgggggggggggssssssssss', 'sssssssssssgggggggggggssssssssss', 'sssssssssssggggggggggsssssssssss', 'ssssggsgssgggggggggggsssssssssss', 'sssgggggggggggggggggggssssssssss', 'ssggggggggggggggggggggssssssssss', 'sssggssggsgggssggsgggsssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss'], say: 'In the bend of the shape, one cell has grass above and to the side but dirt on the diagonal. That needs an inner corner tile, a small rounded notch.' },
    { label: 'Rim and shadow', rows: ['ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssffsfffssfsssssssssss', 'sssssssssssfllflllfflfssssssssss', 'ssssssssssflgglgggllgfssssssssss', 'ssssssssssfgggggggggfdssssssssss', 'ssssssssssfggggggggggfssssssssss', 'ssssssssssdfgggggggggfssssssssss', 'ssssssssssofgggggggggfssssssssss', 'sssssssssssfggggggggfdssssssssss', 'ssssffsfssfgggggggggfossssssssss', 'sssfllflfflggggggggggfssssssssss', 'ssflgffglfgggffggfgggfssssssssss', 'ssdffddffdfffddffdfffdssssssssss', 'ssoddooddodddooddodddossssssssss', 'sssoossoosooossoosooosssssssssss'], say: 'The edge tiles also carry a dark grass rim and a shadow line on the dirt. Because every edge tile has them, they line up automatically.' },
    { label: 'Texture', rows: ['sssssssosssssssosssssssossssssso', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'sosssssssosssssssosssssssossssss', 'sssssssosssssssosssssssossssssso', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssffsfffssfsssssssssss', 'sssssssssssfllflllfflfssssssssss', 'ssssssssssflgglgglllgfssssssssss', 'ssssssssssffgggggffffdssssssssss', 'ssssssssssfggglglggggfssssssssss', 'sosssssssodfggfffggggfsssossssss', 'sssssssossofgggggggggfsossssssso', 'sssssssssssfggggggggfdssssssssss', 'ssssffsfssfgggggggggfossssssssss', 'sssfllflfflggggggggggfssssssssss', 'ssflgffglfglgffggfglgfssssssssss', 'ssdffddffdfffddffdfffdssssssssss', 'ssoddooddodddooddodddossssssssss', 'sosoossoooooossoooooossssossssss'], say: 'Finally the seamless grass and dirt textures from the previous lesson fill the inside. The patch reads as one organic shape, built from small square tiles.' },
  ]"
/>

## Try it

On this 24×24 canvas, draw a 3×3 set of 8×8 tiles: a grass patch with a bumpy border on dirt.

1. Fill everything with dirt. Paint a grass blob that covers the center tile completely and about
   half of each edge tile, with rounded corners.
2. Make the border irregular (bumps of 1–2 px), and make sure the top border of the top-middle
   tile would continue if you repeated that tile left and right.
3. Add a dark rim on the grass border and a shadow line on the dirt below it.

<PixelEditor :width="24" :height="24" palette="craft16" id="m10-l03-patch" title="3×3 grass patch set" />

## Common pitfalls

::: warning Borders that follow the tile edge
If the grass border runs exactly along a tile boundary, the grid shows. Keep the border inside the
edge tiles, roughly through the middle, and make it wobble.
:::

::: warning Edge tiles that do not tile
A row of top-edge tiles must form one continuous border. Check every edge tile repeated three
times in its direction.
:::

::: warning Forgetting inner corners
Without inner corners, every bend in a shape has a square notch. Add the 4 inner corners as soon
as your maps have L shapes.
:::

::: warning Inconsistent rim and shadow
If one edge tile has a 1 px rim and another a 2 px rim, the border looks broken. Copy the rim
style exactly across all tiles.
:::

## Quiz

<Quiz :questions="[
  { q: 'What does an autotiler do?', options: ['Draws tiles for you from a photo', 'Chooses the right edge or corner tile based on neighboring cells', 'Compresses the tileset', 'Animates water'], answer: 1, explain: 'You paint terrain; the autotiler looks at neighbors and picks the matching transition tile.' },
  { q: 'Which tile does a cell need when it has grass above and to the left but dirt on the top-left diagonal?', options: ['Center tile', 'Outer corner', 'Top edge', 'Inner corner'], answer: 3, explain: 'That diagonal-only gap is exactly what inner corner tiles fill.' },
  { q: 'Why does a 16-tile corner set have 16 tiles?', options: ['Four corners, each grass or dirt: 2×2×2×2 = 16', 'Because 16 px tiles need 16 tiles', 'It is an engine limit', 'One tile per color'], answer: 0, explain: 'Each of the four corners has two states, giving 16 combinations.' },
  { q: 'Which terrain usually gets the dark rim in a grass-to-dirt transition?', options: ['The dirt', 'Neither', 'The grass, as the terrain on top', 'Both equally'], answer: 2, explain: 'The upper terrain gets the rim that defines its shape; the lower one gets the shadow.' },
  { q: 'What is the best way to start drawing a 3×3 set?', options: ['Draw each tile separately and hope they match', 'Draw the nine tiles as one connected image first', 'Start with the 47-tile set', 'Draw only the center'], answer: 1, explain: 'Drawing the set as one picture makes the border flow, then you cut it into tiles.' },
]" />

## Key takeaways

- **Transition tiles** (edges, outer corners, inner corners) turn blocky grids into organic shapes.
- A good transition has a **bumpy border**, a **rim** on the top terrain and a **shadow** on the lower one.
- **3×3** (9 tiles) handles blobs; add **4 inner corners** for bends (13 tiles).
- The **16-tile corner set** covers every shape by asking which corners are grass; the **47 blob set** looks at all 8 neighbors.
- Draw sets as **one connected picture** first, then check every edge tile repeats seamlessly.
