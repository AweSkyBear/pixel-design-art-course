# Tile basics & grids

> After this lesson you can explain how tiles, tilesets and tilemaps work, choose a tile size
> that fits your sprites, and draw a ground tile that repeats cleanly.

## Why it matters

Look at any 2D game level and try to count the unique pieces of art in it. A forest that
scrolls for minutes may be built from only twenty or thirty small squares, repeated and
rearranged. That is **tile-based** art, and it is one of the oldest and most useful ideas in
pixel art: draw a few small pieces once, build endless worlds from them.

Think of tiles like LEGO bricks or the tiles on a bathroom floor. Each piece is simple. The
magic is in how they fit together. This module teaches you to draw pieces that fit together so
well that nobody sees the joins.

## The grid

A tile-based world sits on an invisible **grid** of equal squares. Every square (a **cell**)
holds exactly one tile. Tiles snap to the grid; they never sit half a cell over.

<div class="pixel-row">
<PixelArt caption="The tileset: six unique 8×8 tiles. This is what you draw." :colors="{ p: '#3d2b4a', u: '#6b4e71', e: '#a8a0b8', w: '#f4f1e8', d: '#7a2e3a', o: '#f08a4b', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
  'cccccccc.cccccccc.uuupuuup',
  'cccccccc.cccccccc.uuupuuup',
  'cccccccc.cccccccc.uuupuuup',
  'cccccccc.ccwwwccc.pppppppp',
  'cccccccc.cwwwwwwc.upuuupuu',
  'cccccccc.ceeeeeec.upuuupuu',
  'cccccccc.cccccccc.upuuupuu',
  'cccccccc.cccccccc.pppppppp',
  '..........................',
  'llllllll.ssssssss.cccccccc',
  'gggggggg.ssssssss.bbbbbbbb',
  'gfggfggf.swssssss.bbbbbbbb',
  'sdosdssd.soosssss.bbccbbbb',
  'ssssssss.ssssssss.bbbbbbbb',
  'osssssss.osssssss.bbbbbbnb',
  'ssssssss.ssssssss.bbbbbnbb',
  'ssssssss.ssssssss.bbbbbbbb',
]" />
<PixelArt caption="The tilemap: 16 cells that point at those six tiles. This is what the level designer builds." :colors="{ p: '#3d2b4a', u: '#6b4e71', e: '#a8a0b8', w: '#f4f1e8', d: '#7a2e3a', o: '#f08a4b', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
  'cccccccccccccccccccccccccccccccc',
  'cccccccccccccccccccccccccccccccc',
  'cccccccccccccccccccccccccccccccc',
  'ccccccccccwwwccccccccccccccccccc',
  'cccccccccwwwwwwccccccccccccccccc',
  'ccccccccceeeeeeccccccccccccccccc',
  'cccccccccccccccccccccccccccccccc',
  'cccccccccccccccccccccccccccccccc',
  'ccccccccccccccccuuupuuupcccccccc',
  'ccccccccccccccccuuupuuupcccccccc',
  'ccccccccccccccccuuupuuupcccccccc',
  'ccccccccccccccccppppppppcccccccc',
  'ccccccccccccccccupuuupuucccccccc',
  'ccccccccccccccccupuuupuucccccccc',
  'ccccccccccccccccupuuupuucccccccc',
  'ccccccccccccccccppppppppcccccccc',
  'llllllllllllllllccccccccllllllll',
  'ggggggggggggggggbbbbbbbbgggggggg',
  'gfggfggfgfggfggfbbbbbbbbgfggfggf',
  'sdosdssdsdosdssdbbccbbbbsdosdssd',
  'ssssssssssssssssbbbbbbbbssssssss',
  'osssssssosssssssbbbbbbnbosssssss',
  'ssssssssssssssssbbbbbnbbssssssss',
  'ssssssssssssssssbbbbbbbbssssssss',
  'ssssssssssssssssccccccccssssssss',
  'ssssssssssssssssbbbbbbbbssssssss',
  'swssssssswssssssbbbbbbbbswssssss',
  'soossssssoosssssbbccbbbbsoosssss',
  'ssssssssssssssssbbbbbbbbssssssss',
  'osssssssosssssssbbbbbbnbosssssss',
  'ssssssssssssssssbbbbbnbbssssssss',
  'ssssssssssssssssbbbbbbbbssssssss',
]" />
<PixelArt caption="The same map pulled apart: every cell sits on the grid." :colors="{ p: '#3d2b4a', u: '#6b4e71', e: '#a8a0b8', w: '#f4f1e8', d: '#7a2e3a', o: '#f08a4b', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
  'cccccccc.cccccccc.cccccccc.cccccccc',
  'cccccccc.cccccccc.cccccccc.cccccccc',
  'cccccccc.cccccccc.cccccccc.cccccccc',
  'cccccccc.ccwwwccc.cccccccc.cccccccc',
  'cccccccc.cwwwwwwc.cccccccc.cccccccc',
  'cccccccc.ceeeeeec.cccccccc.cccccccc',
  'cccccccc.cccccccc.cccccccc.cccccccc',
  'cccccccc.cccccccc.cccccccc.cccccccc',
  '...................................',
  'cccccccc.cccccccc.uuupuuup.cccccccc',
  'cccccccc.cccccccc.uuupuuup.cccccccc',
  'cccccccc.cccccccc.uuupuuup.cccccccc',
  'cccccccc.cccccccc.pppppppp.cccccccc',
  'cccccccc.cccccccc.upuuupuu.cccccccc',
  'cccccccc.cccccccc.upuuupuu.cccccccc',
  'cccccccc.cccccccc.upuuupuu.cccccccc',
  'cccccccc.cccccccc.pppppppp.cccccccc',
  '...................................',
  'llllllll.llllllll.cccccccc.llllllll',
  'gggggggg.gggggggg.bbbbbbbb.gggggggg',
  'gfggfggf.gfggfggf.bbbbbbbb.gfggfggf',
  'sdosdssd.sdosdssd.bbccbbbb.sdosdssd',
  'ssssssss.ssssssss.bbbbbbbb.ssssssss',
  'osssssss.osssssss.bbbbbbnb.osssssss',
  'ssssssss.ssssssss.bbbbbnbb.ssssssss',
  'ssssssss.ssssssss.bbbbbbbb.ssssssss',
  '...................................',
  'ssssssss.ssssssss.cccccccc.ssssssss',
  'ssssssss.ssssssss.bbbbbbbb.ssssssss',
  'swssssss.swssssss.bbbbbbbb.swssssss',
  'soosssss.soosssss.bbccbbbb.soosssss',
  'ssssssss.ssssssss.bbbbbbbb.ssssssss',
  'osssssss.osssssss.bbbbbbnb.osssssss',
  'ssssssss.ssssssss.bbbbbnbb.ssssssss',
  'ssssssss.ssssssss.bbbbbbbb.ssssssss',
]" />
</div>

Three words that people often mix up:

| Word | What it is | Who makes it |
| --- | --- | --- |
| **Tile** | One small square image, e.g. 16×16 px | The artist |
| **Tileset** | The collection of all tiles for one environment, usually packed in one image | The artist |
| **Tilemap** | A grid of cells, each pointing to a tile in the tileset: the actual level | The level designer (or code) |

In the figure, the tileset has six tiles and the tilemap uses them sixteen times. The tilemap
stores only **which tile goes where**, so a huge level costs almost nothing in memory. It also
means that fixing one tile in the tileset fixes it everywhere in the game at once.

::: tip 🖌️ Studio tip
**Aseprite** has built-in *tilemap layers*: you draw on a tile and every copy updates live.
**Pixelorama** has a tile mode that shows your canvas repeated around itself, and LibreSprite and
Aseprite have *View → Tiled Mode*. In the in-browser editor, you can copy your tile into the
neighboring cells of a larger canvas to check it. Game editors such as **Tiled** (free) or the
tilemap tools in Godot and Unity are where tilemaps are built.
:::

## Choosing a tile size: 8, 16 or 32

Tiles are almost always **square** and a **power of two**: 8×8, 16×16 or 32×32 (sometimes
24×24 or 48×48). Here is the same brick wall at three sizes:

<div class="pixel-row">
<PixelArt caption="8×8 bricks, shown 2×2: just a pattern, almost no room for detail." :colors="{ p: '#3d2b4a', u: '#6b4e71' }" :rows="[
  'uuupuuupuuupuuup',
  'uuupuuupuuupuuup',
  'uuupuuupuuupuuup',
  'pppppppppppppppp',
  'upuuupuuupuuupuu',
  'upuuupuuupuuupuu',
  'upuuupuuupuuupuu',
  'pppppppppppppppp',
  'uuupuuupuuupuuup',
  'uuupuuupuuupuuup',
  'uuupuuupuuupuuup',
  'pppppppppppppppp',
  'upuuupuuupuuupuu',
  'upuuupuuupuuupuu',
  'upuuupuuupuuupuu',
  'pppppppppppppppp',
]" />
<PixelArt caption="16×16 bricks, shown 2×2: lit edges, the common sweet spot." :colors="{ p: '#3d2b4a', u: '#6b4e71', e: '#a8a0b8' }" :rows="[
  'eeeeeeepeeeeeeepeeeeeeepeeeeeeep',
  'euuuuuupeuuuuuupeuuuuuupeuuuuuup',
  'euuuuuupeuuuuuupeuuuuuupeuuuuuup',
  'pppppppppppppppppppppppppppppppp',
  'eeepeeeeeeepeeeeeeepeeeeeeepeeee',
  'uuupeuuuuuupeuuuuuupeuuuuuupeuuu',
  'uuupeuuuuuupeuuuuuupeuuuuuupeuuu',
  'pppppppppppppppppppppppppppppppp',
  'eeeeeeepeeeeeeepeeeeeeepeeeeeeep',
  'euuuuuupeuuuuuupeuuuuuupeuuuuuup',
  'euuuuuupeuuuuuupeuuuuuupeuuuuuup',
  'pppppppppppppppppppppppppppppppp',
  'eeepeeeeeeepeeeeeeepeeeeeeepeeee',
  'uuupeuuuuuupeuuuuuupeuuuuuupeuuu',
  'uuupeuuuuuupeuuuuuupeuuuuuupeuuu',
  'pppppppppppppppppppppppppppppppp',
  'eeeeeeepeeeeeeepeeeeeeepeeeeeeep',
  'euuuuuupeuuuuuupeuuuuuupeuuuuuup',
  'euuuuuupeuuuuuupeuuuuuupeuuuuuup',
  'pppppppppppppppppppppppppppppppp',
  'eeepeeeeeeepeeeeeeepeeeeeeepeeee',
  'uuupeuuuuuupeuuuuuupeuuuuuupeuuu',
  'uuupeuuuuuupeuuuuuupeuuuuuupeuuu',
  'pppppppppppppppppppppppppppppppp',
  'eeeeeeepeeeeeeepeeeeeeepeeeeeeep',
  'euuuuuupeuuuuuupeuuuuuupeuuuuuup',
  'euuuuuupeuuuuuupeuuuuuupeuuuuuup',
  'pppppppppppppppppppppppppppppppp',
  'eeepeeeeeeepeeeeeeepeeeeeeepeeee',
  'uuupeuuuuuupeuuuuuupeuuuuuupeuuu',
  'uuupeuuuuuupeuuuuuupeuuuuuupeuuu',
  'pppppppppppppppppppppppppppppppp',
]" />
<PixelArt caption="32×32 bricks, one tile: room for chips and cracks, but four times the pixels to draw." :colors="{ p: '#3d2b4a', u: '#6b4e71', e: '#a8a0b8' }" :rows="[
  'eeeeeeeeeeeeeeepeeeeeeeeeeeeeeep',
  'euuuuuuuuuuuuuupeuuuuuueuuuuuuup',
  'euuuuuuuuuuuuuupeeuuuuuuuuuuuuup',
  'euuuuuuuuuueuuupeuuuuuuuuuuuuuup',
  'euuuueuuuuuuuuupeuuuuuuuuuuuuuup',
  'euuuuuuuuuuuuuupeuuuuuuuuuuueuup',
  'euppppppppppppppeupppppppppppppp',
  'pppppppppppppppppppppppppppppppp',
  'eeeeeeepeeeeeeeeeeeeeeepeeeeeeee',
  'uuuueuupeuuuuuuuuuuuuuupeuuuuuuu',
  'uuuuuuupeuuuuuuuuuuuuuupeuueuuuu',
  'uuuuuuupeuuuuuuuuuuuueupeuuuuuuu',
  'uuuuuuupeuuuuuueuuuuuuupeuuuuuuu',
  'uuuuuuupeeuuuuuuuuuuuuupeuuuuuuu',
  'ppppppppeuppppppppppppppeupppppp',
  'pppppppppppppppppppppppppppppppp',
  'eeeeeeeeeeeeeeepeeeeeeeeeeeeeeep',
  'euuuuuuuuuuuuuepeuuuuuuuuuuuuuup',
  'euuuuuuueuuuuuupeuuuuuuuuuuuuuup',
  'eueuuuuuuuuuuuupeuuuuuuuuuuuuuup',
  'euuuuuuuuuuuuuupeuuuuuuuueuuuuup',
  'euuuuuuuuuuuuuupeuueuuuuuuuuuuup',
  'euppppppppppppppeupppppppppppppp',
  'pppppppppppppppppppppppppppppppp',
  'eeeeeeepeeeeeeeeeeeeeeepeeeeeeee',
  'uuuuuuupeuuuuuuuuuuuuuupeuuuuuuu',
  'uuuuuuupeuuuuuuuuueuuuupeuuuuuuu',
  'uuuuuuupeuuueuuuuuuuuuupeuuuuuuu',
  'uuuuuuepeuuuuuuuuuuuuuupeuuuuuuu',
  'euuuuuupeuuuuuuuuuuuuuupeuuuueuu',
  'ppppppppeuppppppppppppppeupppppp',
  'pppppppppppppppppppppppppppppppp',
]" />
</div>

| Size | Feels like | Pros | Cons |
| --- | --- | --- | --- |
| **8×8** | Very retro, chunky | Fast to draw, tiny tilesets | Little detail; big objects need many tiles |
| **16×16** | The classic sweet spot | Room for texture and transitions, still quick | Needs care to avoid repetition |
| **32×32** | Detailed, modern | Lots of detail and variation | Four times the pixels of 16×16; slow to make dozens |

The right size depends mostly on **your characters**. A common rule: the hero is about **1 to 2
tiles tall**. A 16×16 hero on 16×16 tiles stands exactly one tile high, which makes level design
easy (a gap one tile wide is a gap the hero fits through). A 32 px tall hero on 16 px tiles is
two tiles tall, which also works well.

::: tip 🎮 In real games
Many games use different grids for different jobs: 16×16 for the ground, 8×8 for small details
like grass tufts or rail pieces, and big non-tiled images for backgrounds. The grid is a tool,
not a cage. Decorations can be placed freely on top of tiles.
:::

## Tiles must match your sprites

Tiles are the stage; sprites are the actors. If the stage is louder than the actors, nobody
can follow the play. Tiles and sprites must share the same **pixel size** (never scale tiles
differently from characters), the same **palette**, the same **light direction** and a similar
**level of detail**. Then the background should be **calmer** than what moves in front of it.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Busy, bright, high-contrast tile: the character dissolves into it." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', e: '#a8a0b8', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', y: '#ffd166', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
  'yyyyyyyyyyyyyycyyyyyyyyyyyyyyycy',
  'yyyyyyyyyyyyykkkkkyyyyyyyyyyyycy',
  'ybyyyyyyyyyykrrrrrkyyyyyyyyyyyyy',
  'yywyyyybcyykrrrrrrrkyyybcyyyyyyr',
  'yyybyyycyyykrdssskskyyycyyyycyby',
  'yywyyyyyyyykdsssssskyyyyyyyryyyk',
  'yywyyyybyyyykdssskwyyyybyyyyyyyy',
  'yckyyyyyyryykbbbbkkyyyyyyryyyyyb',
  'yyyyyyyyyyyykncbbkyyyyyyyyyyyyky',
  'yryybywyyyyykncbbkyybywyyyyywyyy',
  'rwyyyykwyyyyknsbbkyyyykwyyyyyyyy',
  'yyykyyyyycyyyppuuyykyyyyycyyyyyy',
  'yyyykyyyyyyyrppuuyyykyyyyyyyryyy',
  'cyrwyyyyyyyyyppuuyrwyyyyyyyyyyyy',
  'yyyyyyyyyyyyyppuuyyyyyyyyyyyyyyy',
  'yyyyyyyyyyyyykkukkyyyyyyyyyyyyby',
  'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee',
  'uuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuu',
  'uuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuu',
  'uuuuuuupuuuuuuupuuuuuuupuuuuuuup',
  'uuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuu',
  'uuupuuuuuuupuuuuuuupuuuuuuupuuuu',
  'uuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuu',
  'pppppppppppppppppppppppppppppppp',
]" />
<PixelArt verdict="good" caption="Darker, low-contrast background tiles: the sprite owns the brightest values and pops." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', e: '#a8a0b8', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
  'uuuuuuukuuuuuuukuuuuuuukuuuuuuuk',
  'uppppppkuppppkkkkkpppppkuppppppk',
  'uppppppkupppkrrrrrkppppkuppppppk',
  'kkkkkkkkkkkkrrrrrrrkkkkkkkkkkkkk',
  'uuukuuuuuuukrdssskskuuuuuuukuuuu',
  'pppkuppppppkdsssssskuppppppkuppp',
  'pppkuppppppkkdssskpkuppppppkuppp',
  'kkkkkkkkkkkkkbbbbkkkkkkkkkkkkkkk',
  'uuuuuuukuuuukncbbkuuuuukuuuuuuuk',
  'uppppppkupppkncbbkpppppkuppppppk',
  'uppppppkupppknsbbkpppppkuppppppk',
  'kkkkkkkkkkkkkppuukkkkkkkkkkkkkkk',
  'uuukuuuuuuukuppuuuukuuuuuuukuuuu',
  'pppkuppppppkuppuuppkuppppppkuppp',
  'pppkuppppppkuppuuppkuppppppkuppp',
  'kkkkkkkkkkkkkkkukkkkkkkkkkkkkkkk',
  'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee',
  'uuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuu',
  'uuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuu',
  'uuuuuuupuuuuuuupuuuuuuupuuuuuuup',
  'uuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuu',
  'uuupuuuuuuupuuuuuuupuuuuuuupuuuu',
  'uuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuu',
  'pppppppppppppppppppppppppppppppp',
]" />
</div>

Practical rules for tiles that support your sprites:

- Background tiles use **lower contrast** and fewer bright highlights than characters.
- Save your **brightest and most saturated** colors for things the player must notice: the
  hero, enemies, pickups.
- Keep the **outline style** consistent: if characters have dark outlines, solid foreground
  tiles usually do too, while background tiles often do not.
- Ground tiles the player walks on need a **clear top edge**, so the player can see where to stand.

## Drawing a ground tile

The most common tile in a side-view game is the ground: grass on top, dirt below. Its left and
right edges must match so that it can repeat across the whole level. The walkthrough always
shows **two copies side by side**, which is the simplest test for a tile.

## ▶ Walkthrough

<PixelPlayer
  title="Drawing a ground tile that repeats"
  :colors="{ w: '#f4f1e8', d: '#7a2e3a', o: '#f08a4b', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468', s: '#d9a066' }"
  :steps="[
    { label: 'Two copies, side by side', rows: ['ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss'], say: 'We draw one sixteen by sixteen tile, but we always look at two copies next to each other. Any seam between them shows up right away.' },
    { label: 'A flat grass band', rows: ['gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss'], say: 'A band of green across the top four rows. It tiles perfectly, but the straight line looks like a ruler, not grass.' },
    { label: 'Bumpy edge', rows: ['gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'sgggggggggggggggsggggggggggggggg', 'sssggsssggggssgssssggsssggggssgs', 'ssssssssssgsssssssssssssssgsssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss'], say: 'Now the bottom of the grass gets small bumps of one to three pixels. Check the middle: the bump pattern ends where it starts, so the copies join without a step.' },
    { label: 'Dirt texture', rows: ['gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'sgggggggggggggggsggggggggggggggg', 'sssggsssggggwsgssssggsssggggwsgs', 'ssssssswssgsoossssssssswssgsooss', 'sssssssoossssssssssssssoosssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssosssssssssssssssosssssssssssss', 'ssssoswsssssssssssssoswsssssssss', 'ssssssoossssssssssssssoossssssss'], say: 'Under the grass we add a few pebbles: a light top pixel and darker orange below. Keep them sparse and spread out, so no clump becomes a landmark.' },
    { label: 'Rim and shadow', rows: ['llllllllllllllllllllllllllllllll', 'gggggggggggggggggggggggggggggggg', 'gggggggggggggggggggggggggggggggg', 'fgggggggggggggggfggggggggggggggg', 'dffggfffggggffgfdffggfffggggffgf', 'sddffdddffgfddfdsddffdddffgfddfd', 'sssddsswddfdoodssssddsswddfdoods', 'sssssssoosdssssssssssssoosdsssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssosssssssssssssssosssssssssssss', 'ssssoswsssssssssssssoswsssssssss', 'ssssssoossssssssssssssoossssssss'], say: 'A light rim on the very top, a dark green line where the grass ends and a dark shadow line on the dirt. Now the grass sits on top of the dirt.' },
    { label: 'Grass tufts', rows: ['llllllllllllllllllllllllllllllll', 'gglggggggggglggggglggggggggglggg', 'ggfglgglggggfgggggfglgglggggfggg', 'fgggfggfgglgggggfgggfggfgglggggg', 'dffggfffggfgffgfdffggfffggfgffgf', 'sddffdddffgfddfdsddffdddffgfddfd', 'sssddsswddfdoodssssddsswddfdoods', 'sssssssoosdssssssssssssoosdsssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssssssssssssssssssssssssssssssss', 'ssosssssssssssssssosssssssssssss', 'ssssoswsssssssssssssoswsssssssss', 'ssssssoossssssssssssssoossssssss'], say: 'A few light blades with dark roots break up the flat green. Small, low contrast and evenly spread.' },
    { label: 'Judge the repeat', say: 'Look at the small preview. If you cannot find where one tile ends and the next begins, the tile works. That is the goal for every tile you make.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="gij7lpQv-qo" title="Pixel Art Tileset Tutorial (Top Down Pixel Art)" author="Saultoons" />

## Try it

Draw a 16×16 ground tile for a side-view game in the left half of this 32×16 canvas, then copy
it into the right half to test the repeat. Change the left copy and update the right one until
you cannot see the join.

1. Fill with a dirt color. Paint a grass band on the top 3–5 rows.
2. Give the grass edge small bumps. Make sure column 0 and column 15 fit together.
3. Add a light rim on top, a dark line under the grass and 3–4 sparse pebbles.

<PixelEditor :width="32" :height="16" palette="craft16" id="m10-l01-ground" title="Ground tile, two copies" />

## Common pitfalls

::: warning Mixing pixel sizes
A 32×32 tile scaled down to 16×16, or a character scaled ×2 next to unscaled tiles, gives
pixels of different sizes on screen. Everything in one scene uses the same pixel grid.
:::

::: warning Backgrounds louder than sprites
Bright, high-contrast, noisy tiles make characters disappear. Push background contrast down and
keep it consistent.
:::

::: warning Drawing a tile in isolation
A tile that looks great on its own may show seams or patterns when repeated. Always view at
least 2×2 copies (next lesson).
:::

## Quiz

<Quiz :questions="[
  { q: 'What does a tilemap store?', options: ['The pixels of every tile', 'Which tile from the tileset goes in each grid cell', 'The colors of the palette', 'The animation frames'], answer: 1, explain: 'A tilemap is a grid of references to tiles. The pixels live in the tileset.' },
  { q: 'A common guideline for tile size is to relate it to...', options: ['The screen resolution only', 'The number of colors', 'The height of the main character (about 1 to 2 tiles tall)', 'The file size'], answer: 2, explain: 'Matching tiles to the hero makes levels readable and easy to design.' },
  { q: 'Why should background tiles usually have lower contrast than sprites?', options: ['So characters and important objects stand out', 'Because engines darken backgrounds', 'Low contrast tiles are faster to draw', 'Palettes require it'], answer: 0, explain: 'Contrast attracts attention; reserve it for what the player must see.' },
  { q: 'Which is NOT a common tile size?', options: ['8×8', '16×16', '32×32', '13×21'], answer: 3, explain: 'Tiles are almost always square and usually a power of two, like 8, 16 or 32.' },
]" />

## Key takeaways

- A **tile** is one square; a **tileset** is the collection; a **tilemap** is the level built from it.
- Tiles live on a **grid**; fixing a tile in the tileset fixes it everywhere.
- **16×16** is the classic sweet spot; choose a size so the hero is about **1–2 tiles tall**.
- Tiles share **pixel size, palette, light and detail level** with sprites, but stay **calmer**.
- Always test a tile **next to a copy of itself**.
