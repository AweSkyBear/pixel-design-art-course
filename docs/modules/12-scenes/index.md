# Module 12 · Perspective & Scenes

> Go from single sprites to whole worlds: pick a camera view, draw clean isometric objects, and
> compose scenes with a clear focal point, consistent light and a mood you choose on purpose.

<PixelArt caption="One scene from lesson 4, in its sunset palette: framed, three value groups, one warm focal window." :colors="{ 1: '#4a4a6e', 2: '#a8463e', 3: '#d9733f', 4: '#f2a65a', S: '#ffd48a', G: '#f2a65a', F: '#6f7397', M: '#6e2f3a', N: '#3a1f2b', T: '#0d0b14', W: '#8a5a44', D: '#3a1f2b', R: '#6e2f3a', L: '#ffd48a', P: '#8a5a44', Q: '#f2a65a' }" :rows="[
  '11111111111111111111111111111111',
  '111111111G1111111111111111111111',
  '11111111G1G111111111111111111111',
  '1212121GSSSG12121212121212121212',
  '222222G2SSS2G2222222222222222222',
  'TT22222GSSSG22222222222222222222',
  'TT222222G2G222222222222222222222',
  'TTT323232G2323232323232323232323',
  'TTT3333333333333333333RR333333TT',
  'TTTT3333333FFF3333333RRRR3FFF3TT',
  'TTTT43F343FFFFF34343RRRRRRFFFTTT',
  'TTTT4FFFFFFFFFF4444RRRRRRRRFFTTT',
  'TTTTFFFFFFFFFFFFFFFFQWWWDDFFFTTT',
  'TTTTFFFFFMMMMMFFFFFFQLLWDDFFFTTT',
  'TTTTFMMMMMMMMMMMMMFFWLLWDDFFFTTT',
  'TTTTMMMMMMMMMMMMMMMMWWWWDDFFFTTT',
  'TTTTMMMMMMMMMMMMMMPMPMPMPFFFFTTT',
  'TTTTMMMMMMMMMMMMMMMPMPMPMMMMMTTT',
  'TTTTMMMMMMMMMMMMMMMMPMPMMMMMMTTT',
  'TTTTMMMMMMMMMNNNNNNNMMMMMMMMMTTT',
  'TTTTMMMMMNNNNNNNNNNNNNNMMMMMMTTT',
  'TTTTNNNNNNNNNNNNNNNNNNNNNNNNNTTT',
  'TTTTNNNNNNNNNNNNNNNNNNNNNNNNNTTT',
  'TTTTNNNNNNNNNNNNNNNNNNNNNNNNNTTT',
]" />

## What you'll learn

- The common pixel-art **projections**: side view, top-down, three-quarter and isometric, and how
  to keep every object in a scene in the same one.
- **Isometric** drawing: 2:1 lines, diamond tiles, the isometric cube, lighting and the classic
  mistakes.
- **Composition**: focal point, rule of thirds, framing and value grouping.
- **Scene lighting**: one light source, consistent shadows and local lights.
- **Atmosphere**: atmospheric perspective, warm and cool light, time of day and palette mood shifts.

## Why it matters

A game or illustration is more than a pile of good sprites. When every object uses the same camera,
every shadow agrees about the light, and the values are grouped so the eye knows where to go, a
scene suddenly feels like a *place*. These are the skills that turn assets into worlds.

## Lessons

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | [Side-view, top-down & three-quarter](/modules/12-scenes/01-perspectives) | Pick one camera and make every object obey it. |
| 2 | [Isometric pixel art](/modules/12-scenes/02-isometric) | 2:1 lines, diamond tiles and the three-value cube. |
| 3 | [Composition & scene lighting](/modules/12-scenes/03-composition-lighting) | Focal point, framing, value groups and one light. |
| 4 | [Atmosphere, depth & mood](/modules/12-scenes/04-atmosphere-mood) | Far is pale, shadows are cool, palettes set the mood. |
| Lab | [An isometric room](/modules/12-scenes/lab) | Build a cozy 64×64 isometric room at dusk. |

## Prerequisites

- [Module 04 · Light & Shading](/modules/04-shading/): light direction and form shading.
- [Module 03 · Color & Palettes](/modules/03-color/): hue shifting and value.
- [Module 10 · Tiles & Environments](/modules/10-tiles/) is helpful, since scenes are often built
  from tiles.
- The [Dusk 24 palette](/reference/palettes), used throughout this module.

## The lab

You will build a **64×64 isometric room** with the Dusk 24 palette: a floor of 2:1 planks, two
walls, a window glowing with the evening sky, a patch of warm light on the floor and a few pieces
of furniture, all lit from one source and composed around a focal point.
