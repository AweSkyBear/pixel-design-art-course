# Module 10: Tiles & Environments

Characters need a world to live in. In this module you learn how games build huge levels out of
a handful of small, repeating squares, how to make those squares join without a trace, and how
to paint backgrounds with real depth.

<PixelArt caption="A grass patch built entirely from small square tiles by an autotiler." :colors="{ d: '#7a2e3a', o: '#f08a4b', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468', s: '#d9a066' }" :rows="[
  'ssssssssssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssssssssssss',
  'sssssosssssssosssssssosssssssosssssssoss',
  'sssosssssssosssssssosssssssosssssssossss',
  'ssssssssssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssssssssssss',
  'ssssssssffsfffssffsfffssssssssssssssssss',
  'sssssssfllflllffllflllfffsssssssssssssss',
  'sssssssfgglggfllgglggflfdsssssssssssssss',
  'sssssssfgglglggggglglgggfsssssssssssssss',
  'sssssosdfgfffgggggfffgggfssssosssssssoss',
  'sssosssofggggggggggggggfdssosssssssossss',
  'sssssssfgggggggggggggggfosssssssssssssss',
  'sssssssfgggggggggggggggfssssssssssssssss',
  'sssssssdfffgfffgggggggggfsssffssssssssss',
  'sssssssofddfdddfggggglgllfffllfffsssssss',
  'ssssssssdoodooodfggggfffglllgflfdsssssss',
  'ssssssssossosssofglglggggglglgggfsssssss',
  'sssssosssssssossfgfffgggggfffgggfssssoss',
  'sssosssssssossssfgggggggggggggggfssossss',
  'sssssssssssssssfgggggggggggggggfdsssssss',
  'sssssssssssssssfgggggggggggggggfosssssss',
  'sssssssssssssssdfffggfgggffggfggfsssssss',
  'sssssssssssssssofddffdfffddffdffdsssssss',
  'ssssssssssssssssdooddodddooddoddosssssss',
  'ssssssssssssssssossoosooossoosoossssssss',
  'sssssosssssssosssssssosssssssosssssssoss',
  'sssosssssssosssssssosssssssosssssssossss',
  'ssssssssssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssssssssssss',
]" />

## What you'll learn

- How **tiles, tilesets and tilemaps** work, and how to choose a tile size that fits your sprites.
- How to draw **seamless tiles** and test them with the wrap-around and offset checks.
- How to hide repetition with **variants** and decorations.
- How **edge, corner and inner-corner tiles** (and 16- and 47-tile sets) power autotiling.
- How to build **layered backgrounds** with atmospheric perspective and **parallax** scrolling.

## Why it matters

Most of the pixels on screen in a 2D game are environment, not characters. A good tileset lets
you (or a level designer) build an entire world quickly, keeps the game consistent and stays out
of the way of the action. A bad one shows its grid, repeats like wallpaper and buries the hero.

## Lessons

| # | Lesson | What you'll be able to do |
| --- | --- | --- |
| 1 | [Tile basics & grids](/modules/10-tiles/01-tile-basics) | Explain tiles, tilesets and tilemaps; pick 8, 16 or 32 px tiles; draw a ground tile |
| 2 | [Seamless tiles without visible repeats](/modules/10-tiles/02-seamless-tiles) | Make tiles that wrap around, test with offsets, break up patterns with variants |
| 3 | [Autotiling & terrain transitions](/modules/10-tiles/03-autotiling-transitions) | Draw edges, corners and inner corners; understand 9-, 16- and 47-tile sets |
| 4 | [Backgrounds & parallax layers](/modules/10-tiles/04-backgrounds-parallax) | Layer a background by depth with the right values and parallax speeds |
| Lab | [Lab: a grass-and-dirt tileset](/modules/10-tiles/lab) | Build a 3×3 set of 16×16 tiles: center, edges and corners |

## Prerequisites

- [Color & Palettes](/modules/03-color/) and [Light & Shading](/modules/04-shading/): value,
  saturation and consistent light.
- [Textures & Materials](/modules/07-materials/): suggesting grass, dirt and stone without noise.
- Useful: [Clusters, noise & clean pixel shapes](/modules/05-aa-dithering/03-clusters-noise).

## The lab

In [the lab](/modules/10-tiles/lab) you draw a 48×48 grass-and-dirt transition set in the Craft
16 palette: nine 16×16 tiles (four rounded corners, four edges and a seamless center) that
together form an organic patch of grass. You will test every edge for seams and, as a stretch,
build a real map with it in Tiled, Godot or Unity.

Keywords from this module are collected in the [glossary](/reference/glossary).
