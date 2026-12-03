# Lab: an isometric room

> Build a cozy 64×64 isometric room at dusk: clean 2:1 geometry, one warm window as the light
> source and focal point, furniture that follows the grid, and a palette that sets the mood.

**Time:** about 2 hours.
**Palette:** `dusk24`.
**You will use:** isometric lines and boxes (lesson 2), composition and lighting (lesson 3),
atmosphere and color temperature (lesson 4).

## Goal

A small room seen from above one corner: a diamond floor about 64 pixels wide, two walls rising
from its back edges, a window in one wall showing a sunset sky, a pool of warm light on the floor
under it, and at least three pieces of furniture or props. The window light is the focal point;
everything else supports it.

<PixelEditor :width="64" :height="64" palette="dusk24" id="m12-lab-iso-room" title="Isometric room (64×64)" />

## Steps

1. **Floor diamond.** Draw a large diamond with 2:1 edges: 64 pixels wide and 32 tall, with its top
   corner at the middle of the canvas, about 30 pixels down.
   *Look for:* every step is exactly 2 pixels; caps at the top and bottom are 2 pixels wide.
2. **Walls.** From the two **back** edges of the diamond, raise vertical walls about 24 pixels
   tall. The top edges of the walls are 2:1 lines parallel to the floor edges below them.
   *Look for:* wall corners are perfectly vertical; the back corner is a single vertical line.
3. **Values for the shell.** Pick three values: floor (mid, warm wood), the wall facing the light
   (lighter) and the other wall (darker, cooler). Fill them flat first.
   *Look for:* the squint test shows three clear planes.
4. **The window.** On the lighter wall, draw a window whose top and bottom edges follow that wall's
   2:1 direction and whose sides are vertical. Fill it with a small sunset gradient (yellow-orange
   low, red-purple high) and a frame.
5. **Light on the floor.** Under the window, on the floor, add a parallelogram of light in a warm,
   lighter wood color, its edges also following the floor's 2:1 directions. Dither its edges so it
   fades softly.
   *Look for:* the light patch is the brightest area on the floor, near the window.
6. **Floor detail.** Add plank seams along one floor direction, in a slightly darker wood, a few
   pixels apart. Keep them subtle: they must not compete with the light.
7. **Furniture.** Build at least three props from isometric boxes: a bed, a crate or table, a
   chest, a rug, a plant. Each one is a box (top, left, right face) with three values matching
   the room light. Place them back to front.
   *Look for:* every prop shows the same faces and is lit from the same side.
8. **Accents and outline.** Add small accents (books on a shelf, a pillow, a plant) and an outline
   around the outside of the room shell only, not between every tile or plank.
9. **Mood check.** Is the room cozy? The window and its light should be the warmest things, the
   far wall and corners the coolest and darkest. Squint, then adjust.

::: details Reference solution

<PixelArt caption="Reference room: plank floor, cool walls, a sunset window, a warm light patch, a rug, a bed, a crate with a plant, a shelf and a small chest." :colors="{ k: '#0d0b14', n: '#1c1a2e', p: '#2f2d4a', m: '#4a4a6e', w: '#dfe3ee', x: '#3a1f2b', d: '#6e2f3a', r: '#a8463e', o: '#d9733f', t: '#f2a65a', f: '#2f6145', g: '#4e8a52', l: '#8ab858', u: '#163a5c', b: '#2a6f97', h: '#8a5a44', j: '#d8a982' }" :rows="[
  '................................................................',
  '................................................................',
  '................................................................',
  '................................................................',
  '................................................................',
  '................................................................',
  '...............................kk...............................',
  '.............................kkppkk.............................',
  '...........................kkmmppppkk...........................',
  '.........................kkmmmmppppppkk.........................',
  '.......................kkmmmmmmppppppppkk.......................',
  '.....................kkmmmmmmmmppppppppppkk.....................',
  '...................kkmmmmmmmmmmppppppppppppkk...................',
  '.................kkmmmmmmmmmmmmppppppppppppppkk.................',
  '...............kkmmmmmmmmmmmmmmppppppppppppppppkk...............',
  '.............kkmmmmmmmmmmmmmmmmppppppppppppppppppkk.............',
  '...........kkmmmmmmmmjmmmmmmmmmppppppppppppppppppppkk...........',
  '.........kkmmmmmmmmjjjmmmmmmmmmppppppppppppppppppppppkk.........',
  '.......kkmmmmmmmmjjrjjmmmmmmmmmppppppppppppppppppppppppkk.......',
  '.....kkmmmmmmmmjjrrrjjmmmmmmmmmppppppppppppppppppppppppppkk.....',
  '...kkmmmmmmmmjjjjrrojjmmmmmmmmmppppppppppppppppppppppppppppkk...',
  '.kkmmmmmmmmjjrrjjooojjmmmmmmmmmppppppppppppppppppppppppppppppkk.',
  'kmmmmmmmmmjjrrrjjooojjmmmmmmmmmppppppppppppppppppppppppppppppppk',
  'kmmmmmmmmmjjroojjootjjmmmmmmmmmppppppppppppppppppppprppppppppppk',
  'kmmmmmmmmmjjooojjtttjjmmmmmmmmmppppppppppppppppppppprrbppppppppk',
  'kmmmmmmmmmjjooojjttjjmmmmmmmmmmppppppppppppppppppphhrrbbgppppppk',
  'kmmmmmmmmmjjottjjjjmmmmmmmmmmmmpppppppppppppppppppphhhbbggoppppk',
  'kmmmmmmmmmjjtttjjmmmmmmmmmmmmmmpppppppppppppppppppppphhhggoopppk',
  'kmmmmmmmmmjjtjjmmmmmmmmmmmmmmmmpppppppppppppppppppppppphhhoopppk',
  'kmmmmmmmmmjjjmmmmmmmmmmmmmmmmmnpnnppppppppppppppppppppppphhhpppk',
  'kmmmmmmmmmjmmmmmmmmmmmmmmmmmnnnxxnnnppppppppppppppppppppppphhhpk',
  'kmmmmmmmmmmmmmmmmmmmmmmmmmnnnxxhhhhkkkkpppppppppppppppppppppphpk',
  'kmmmmmmmmmmmmmmmmmmmmmmmnnnxxhhhhkkwwwwkkppppppppppppppppppppppk',
  'kmmmmmmmmmmmmmmmmmmmmmnnnxxhhhhkkwwwwwwwwkkppppppppppppppppppppk',
  'kmmmmmmmmmmmmmmmmmmmnnnxxhhhhkkwwwwwwwwbbbbkkppppppppppppppppppk',
  'kmmmmmmmmmmmmmmmmmnnnxxhhhhkkwwwwwwwwbbbbbbbbkkppppppppppppppppk',
  'kmmmmmmmmmmmmmmmnnnxxhhhhhhkuwwwwwwbbbbbbbbbbbbkkppppppppppppppk',
  'kmmmmmmmmmmmmmnnnxxhhhhhhhjkuuuwwbbbbbbbbbbbbbbbbkkpplggfppppppk',
  'kmmmmmmmmmmmnnnxxhhhhhhjhjhkkuuuubbbbbbbbbbbbbbbbbbkkgggffpppppk',
  'kmmmmmmmmmnnnxxhhhhhhhjhjjjhjkkuuuubbbbbbbbbbbbbbbbukfffffpppppk',
  'kmmmmmmmnnnxxhhhhhhjhjhjjjjhhjhkkuuuubbbbbbbbbbbbuuukkfffppppppk',
  'kmmmmmnnnkkhhhhhhhjhjjjjjhhjjjjhjkkuuuubbbbbbbbuuuukkjjjjkkppppk',
  'kmmmnnnkkookkhhjhjhjjjjhhjjjjjjjjjhkkuuuubbbbuuuukkjjjjjjjjkkppk',
  'kmnnnxkooooookkhjhjjjhhjjjjjjjjjjjjhjkkuuuuuuuukkkhjjxxxxjjxknpk',
  'knnxxhkhhooooookhjhhxjjjjjjjjjjjjjjhxjhkkuuuukkhhkhhrxxxxdxxknnk',
  'kxxhhhhkkhhooxxkhxxhjhjjjjjjjttjjxhhjhhhhkkkkhhhhkkhrrrdddxkkhhk',
  '.kkhhhhhhkkhxkkxxhhhhjhjhjjttttttjhhhhhhhhhhhhhxxhhkkhrdxkkhhkk.',
  '...kkhhhhhhkkxxhhhhhhhhhjttttrrtttthhhhhhhhhhxxhhhhhhkkkkhhkk...',
  '.....kkhhhhxxhhhhhhhhhhttttrrrrddtttthhhhhhxxhhhhhhhhhhhhkk.....',
  '.......kkxxhhhhhhhhhhttttddrrddddddtttthhxxhhhhhhhhhhhhkk.......',
  '.........kkhhhhhhhhttttddddddddddddddtttthhhhhhhhhhhhkk.........',
  '...........kkhhhhttttddddddddddddddddddtttthhhhhhhhkk...........',
  '.............kkhhhhttddddddddddddddddddtttthhhhhhkk.............',
  '...............kkxxhhttddddddddddddddtttthhhhhhkk...............',
  '.................kkhhhhttddddddddddtttthhhhhhkk.................',
  '...................kkhhhhttddddddtttthhhhhhkk...................',
  '.....................kkhhhhttddtttthhhhhhkk.....................',
  '.......................kkxxhhtttthhhhhhkk.......................',
  '.........................kkhhhhhhhhhhkk.........................',
  '...........................kkhhhhhhkk...........................',
  '.............................kkhhkk.............................',
  '...............................kk...............................',
  '................................................................',
  '................................................................',
]" />

One possible answer. Notice how the warm colors (window, light patch, rug border) cluster in one
area, so the eye goes there first.
:::

## Self-review checklist

- [ ] Every diagonal is a clean **2:1** line; every vertical edge is vertical.
- [ ] The floor, both walls and every prop use the **same projection**.
- [ ] The shell has **three distinct values** (floor, light wall, dark wall).
- [ ] There is **one light source** (the window), and every prop agrees with it.
- [ ] The **focal point** (window and light patch) has the most warmth and contrast.
- [ ] Details follow their **face's direction**; no double outlines between tiles or planks.
- [ ] At 1× the room reads as a cozy place at dusk.

## Exercises

1. **Night version:** swap the window sky for night blues and add a warm lamp on a table as the new
   light source. What changes in the light patch?
2. **Morning version:** recolor the whole room with a cooler, lighter palette and a pale yellow
   window. Keep the pixels, change only colors.
3. Add a **character** standing in the room. Make sure their feet sit on the floor plane and their
   lit side faces the window.

## Stretch goals

- Rebuild the room as **modular pieces** (floor tile, wall segment, window segment) in Aseprite,
  LibreSprite or Pixelorama, then assemble it from copies.
- Add a **second room** next to the first, sharing a wall with a doorway.
- Animate the window: a 4-frame loop of a slowly flickering candle on the sill, or curtains moving.

## What you practiced

- Drawing clean **2:1 isometric** geometry for floors, walls and boxes.
- Keeping **one projection** and **one light source** across a whole scene.
- **Composition**: a warm focal point supported by calmer, cooler surroundings.
- **Color temperature** and **palette mood** to make a room feel cozy at dusk.
