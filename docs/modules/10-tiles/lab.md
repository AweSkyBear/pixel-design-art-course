# Lab: a grass-and-dirt tileset

> Build a 3×3 transition set of 16×16 tiles (four corners, four edges and a seamless center)
> that turns a grid of cells into an organic patch of grass on dirt.

**Time:** about 2 hours.
**You need:** [Tile basics & grids](/modules/10-tiles/01-tile-basics),
[Seamless tiles without visible repeats](/modules/10-tiles/02-seamless-tiles) and
[Autotiling & terrain transitions](/modules/10-tiles/03-autotiling-transitions).
**Palette:** Craft 16.

## The goal

A **48×48** image made of **3×3 tiles of 16×16**:

| | Left column | Middle column | Right column |
| --- | --- | --- | --- |
| **Top row** | Top-left outer corner | Top edge | Top-right outer corner |
| **Middle row** | Left edge | **Center** (full grass, seamless) | Right edge |
| **Bottom row** | Bottom-left outer corner | Bottom edge | Bottom-right outer corner |

Drawn together, the nine tiles look like one rounded grass patch lying on dirt. Taken apart,
each tile can be repeated: a row of top edges makes a long straight border, a field of centers
makes a lawn.

## Your canvas

48×48 pixels, Craft 16 palette. Your work is saved in this browser; export a PNG when done.

<PixelEditor :width="48" :height="48" palette="craft16" id="m10-lab-tileset" title="Lab: grass-and-dirt 3×3 set" />

## Steps

1. **Plan the grid (5 min).** Imagine (or lightly mark with a temporary color) lines at x = 16,
   32 and y = 16, 32. Every tile is one 16×16 cell. Remove the marks before you finish.
2. **Dirt base (10 min).** Fill the whole canvas with the sand color. Add a few pebbles: a light
   pixel on top, darker orange below. Keep them sparse and make the dirt **seamless** (no pebble
   cut by a tile edge unless it continues on the opposite side of that tile).
3. **Grass shape (20 min).** Paint the grass as one big rounded patch. The **center tile is fully
   grass**. In each edge tile the border runs **roughly through the middle** of the tile (about
   4–6 px in from the outside). Corners are rounded. *Look for:* no part of the border runs along
   a tile line.
4. **Bumpy border (15 min).** Make the border irregular with bumps of 1–3 px. Important: the
   bump pattern of the top edge tile must **start and end at the same height** at its left and
   right sides, so a row of top edges joins. Same for the other edges.
5. **Rim and shadow (15 min).** Draw a dark green rim on every grass pixel that touches dirt, and
   a dark red shadow line on the dirt directly below the grass. Optionally a light green rim on
   the top of the grass. *Look for:* the same thickness everywhere.
6. **Grass texture (20 min).** Add tufts to the grass: two light blades above dark roots. In the
   center tile, make the texture **seamless** (use the offset check: features leaving one side
   come back on the other).
7. **Test the edges (15 min).** Mentally (or in a second canvas) repeat the top edge three times,
   then the left edge three times vertically. Fix any step or jump where copies meet.
8. **Check at 1× (5 min).** It should read as a soft green island, not a grid.

::: details Reference solution
The reference set, assembled:

<PixelArt caption="Reference: a 3×3 set of 16×16 tiles. Corners, edges and a seamless grass center." :colors="{ w: '#f4f1e8', d: '#7a2e3a', o: '#f08a4b', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468', s: '#d9a066' }" :rows="[
  'ssssssssssssssssssssssssssssssssssssssssssssssss',
  'sssossssssswsssssssossssssswsssssssossssssswssss',
  'sssssssssssoossssssssssssssoossssssssssssssoosss',
  'ssssssssssssssssssssssssssssssssssssssssssssssss',
  'ssssssssssssssssfsssssssssssssssfsssssssssssssss',
  'ssssssssssssffsflffssfffssssffsflffssfffssssssss',
  'wssssssfffsfllflgllfflllffsfllflgllfflllfsssssss',
  'oosssswfllflgglggggllggfllflgglggggllggflfssssss',
  'ssssssfggglggggggggggggggglgggggggggggggglfsssss',
  'sssssflgggggggggggggggggggggggggggggggggggfsssss',
  'sssssfglglggggggggggggglglggggggggggggglgfdsssss',
  'sssssdffffggggggggglglgfffggggggggglglgfffosssss',
  'sssssfgggggggggggggfffgggggggggggggfffggggfsssss',
  'ssssflgggggggggglgllllgggggggggglgllllggggfsssss',
  'soswdfggggggggggffffffggggggggggffffffggggfsssss',
  'sssoofgggggggggggggggggggggggggggggggggggfdsssss',
  'sssssdfggggggggggggggggggggggggggggggggggfosssss',
  'sssosofgggggggggggggggggggggggggggggggggfdswssss',
  'sssssfggggggggggglglggggggggggggglglgggggfsoosss',
  'sssssfglglgggggggfffggglglgggggggfffggglglfsssss',
  'sssssfgfffgggggggggggggfffgggggggggggggffffsssss',
  'sssssdfgggglglggggggggggggglglgggggggggggfdsssss',
  'wssssoflglgfffggggggggglglgfffggggggggglglfsssss',
  'oossssdfffgggggggggggggfffgggggggggggggffflfssss',
  'ssssssfgggggggggggggggggggggggggggggggggggfdssss',
  'sssssflgggggggggggggggggggggggggggggggggggfossss',
  'sssssfglglggggggggggggglglggggggggggggglgfdsssss',
  'sssssdffffggggggggglglgfffggggggggglglgfffosssss',
  'sssssfgggggggggggggfffgggggggggggggfffggggfsssss',
  'ssssflgggggggggglgllllgggggggggglgllllggggfsssss',
  'soswdfggggggggggffffffggggggggggffffffggggfsssss',
  'sssoofgggggggggggggggggggggggggggggggggggfdsssss',
  'sssssdfggggggggggggggggggggggggggggggggggfosssss',
  'sssosofgggggggggggggggggggggggggggggggggfdswssss',
  'sssssfggggggggggglglggggggggggggglglgggggfsoosss',
  'sssssfglglgggggggfffggglglgggggggfffggglglfsssss',
  'sssssfgfffgggggggggggggfffgggggggggggggffffsssss',
  'sssssdfgggglglggggggggggggglglgggggggggggfdsssss',
  'wssssoflglgfffggggggggglglgfffggggggggglglfsssss',
  'oossssdfffgggggggggggggfffgggggggggggggffffsssss',
  'ssssssfggggggggggggggfgggggggggggggggfgggfdsssss',
  'ssssssdfgfggggffgggffdfggfggggffgggffdfgfdosssss',
  'ssssssodfdfgffddfffddodffdfgffddfffddodfdossssss',
  'sssssssododfddoodddoosoddodfddoodddoosodosssssss',
  'ssssssssosodoossooossssoosodoossooossssossssssss',
  'sssssssssssosssssssssssssssossssssssssssssssssss',
  'soswsssssssssssssoswsssssssssssssoswssssssssssss',
  'sssoossssssssssssssoossssssssssssssoosssssssssss',
]" />

The same nine tiles pulled apart:

<PixelArt caption="The same nine tiles with a 1-pixel gap so you can see each tile on its own." :colors="{ w: '#f4f1e8', d: '#7a2e3a', o: '#f08a4b', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468', s: '#d9a066' }" :rows="[
  'ssssssssssssssss.ssssssssssssssss.ssssssssssssssss',
  'sssossssssswssss.sssossssssswssss.sssossssssswssss',
  'sssssssssssoosss.sssssssssssoosss.sssssssssssoosss',
  'ssssssssssssssss.ssssssssssssssss.ssssssssssssssss',
  'ssssssssssssssss.fsssssssssssssss.fsssssssssssssss',
  'ssssssssssssffsf.lffssfffssssffsf.lffssfffssssssss',
  'wssssssfffsfllfl.gllfflllffsfllfl.gllfflllfsssssss',
  'oosssswfllflgglg.gggllggfllflgglg.gggllggflfssssss',
  'ssssssfggglggggg.gggggggggglggggg.ggggggggglfsssss',
  'sssssflggggggggg.gggggggggggggggg.ggggggggggfsssss',
  'sssssfglglgggggg.ggggggglglgggggg.ggggggglgfdsssss',
  'sssssdffffgggggg.ggglglgfffgggggg.ggglglgfffosssss',
  'sssssfgggggggggg.gggfffgggggggggg.gggfffggggfsssss',
  'ssssflgggggggggg.lgllllgggggggggg.lgllllggggfsssss',
  'soswdfgggggggggg.ffffffgggggggggg.ffffffggggfsssss',
  'sssoofgggggggggg.gggggggggggggggg.gggggggggfdsssss',
  '..................................................',
  'sssssdfggggggggg.gggggggggggggggg.gggggggggfosssss',
  'sssosofggggggggg.gggggggggggggggg.ggggggggfdswssss',
  'sssssfgggggggggg.glglgggggggggggg.glglgggggfsoosss',
  'sssssfglglgggggg.gfffggglglgggggg.gfffggglglfsssss',
  'sssssfgfffgggggg.gggggggfffgggggg.gggggggffffsssss',
  'sssssdfgggglglgg.ggggggggggglglgg.gggggggggfdsssss',
  'wssssoflglgfffgg.ggggggglglgfffgg.ggggggglglfsssss',
  'oossssdfffgggggg.gggggggfffgggggg.gggggggffflfssss',
  'ssssssfggggggggg.gggggggggggggggg.ggggggggggfdssss',
  'sssssflggggggggg.gggggggggggggggg.ggggggggggfossss',
  'sssssfglglgggggg.ggggggglglgggggg.ggggggglgfdsssss',
  'sssssdffffgggggg.ggglglgfffgggggg.ggglglgfffosssss',
  'sssssfgggggggggg.gggfffgggggggggg.gggfffggggfsssss',
  'ssssflgggggggggg.lgllllgggggggggg.lgllllggggfsssss',
  'soswdfgggggggggg.ffffffgggggggggg.ffffffggggfsssss',
  'sssoofgggggggggg.gggggggggggggggg.gggggggggfdsssss',
  '..................................................',
  'sssssdfggggggggg.gggggggggggggggg.gggggggggfosssss',
  'sssosofggggggggg.gggggggggggggggg.ggggggggfdswssss',
  'sssssfgggggggggg.glglgggggggggggg.glglgggggfsoosss',
  'sssssfglglgggggg.gfffggglglgggggg.gfffggglglfsssss',
  'sssssfgfffgggggg.gggggggfffgggggg.gggggggffffsssss',
  'sssssdfgggglglgg.ggggggggggglglgg.gggggggggfdsssss',
  'wssssoflglgfffgg.ggggggglglgfffgg.ggggggglglfsssss',
  'oossssdfffgggggg.gggggggfffgggggg.gggggggffffsssss',
  'ssssssfggggggggg.gggggfgggggggggg.gggggfgggfdsssss',
  'ssssssdfgfggggff.gggffdfggfggggff.gggffdfgfdosssss',
  'ssssssodfdfgffdd.fffddodffdfgffdd.fffddodfdossssss',
  'sssssssododfddoo.dddoosoddodfddoo.dddoosodosssssss',
  'ssssssssosodooss.ooossssoosodooss.ooossssossssssss',
  'sssssssssssossss.sssssssssssossss.ssssssssssssssss',
  'soswssssssssssss.soswssssssssssss.soswssssssssssss',
  'sssoosssssssssss.sssoosssssssssss.sssoosssssssssss',
]" />

And a test map built with the same rules at 8×8 scale, including inner corners, which is the
next step after this lab:

<PixelArt caption="A test map at 8×8 scale built with the same rules, including inner corners: what your set should support next." :colors="{ w: '#f4f1e8', d: '#7a2e3a', o: '#f08a4b', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468', s: '#d9a066' }" :rows="[
  'sosssssssosssssssosssssssosssssssosssssssossssss',
  'ssssssssssssssssssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssssssssssssssssssss',
  'wssssssswssssssswssssssswssssssswssssssswsssssss',
  'oossssssoossssssoossssssoossssssoossssssoossssss',
  'ssssssssssssssssssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssssssssssssssssssss',
  'sosssssssosssssssosssssssosssssssosssssssossssss',
  'ssssssssssssssssssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssssssssssssssssssss',
  'wssssssswsssffsfffssffsfffssffsfffsssssswsssssss',
  'oossssssoosfllflllffllflllffllflllfffsssoossssss',
  'sssssssssssfgglgglllgglgglllgglggllfdsssssssssss',
  'sssssssssssfggggglflggggglflggggglflfsssssssssss',
  'sssssssssssdfggggfffgggggfffgggggffffsssssssssss',
  'sosssssssosofgggggggggggggggggggggggfssssossssss',
  'sssssssssssfgggggggggggggggggggggggfdsssssssssss',
  'sssssssssssfgggggggggggggggggggggggfosssssssssss',
  'wssssssswssdfggggggggfffgfgggffggfggfssswsssssss',
  'oossssssoosfggggggggfdddfdfffddffdffdsssoossssss',
  'sssssssssssfggggglgfdooododddooddoddosssssssssss',
  'sssssssssssfggggglffosssosooossoosoossssssssssss',
  'sssssssssssdfggggfffssssssssssssssssssssssssssss',
  'sosssssssosofgggggggfssssosssssssosssssssossssss',
  'sssssssssssfgggggggfdsssssssssssssssssssssssssss',
  'sssssssssssfgggggggfosssssssssssssssssssssssssss',
  'wssssssswssdfffggfggfssswssssssswssssssswsssssss',
  'oossssssoosofddffdffdsssoossssssoossssssoossssss',
  'ssssssssssssdooddoddosssssssssssssssssssssssssss',
  'ssssssssssssossoosoossssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssssssssssssssssssss',
  'sosssssssosssssssosssssssosssssssosssssssossssss',
  'ssssssssssssssssssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssssssssssssssssssss',
  'wssssssswssssssswssssssswssssssswssssssswsssssss',
  'oossssssoossssssoossssssoossssssoossssssoossssss',
  'ssssssssssssssssssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssssssssssssssssssss',
]" />
:::

## Self-review checklist

- [ ] The canvas is exactly 48×48 and the art respects the 16×16 tile grid.
- [ ] The center tile is completely grass and tiles seamlessly with itself (offset check).
- [ ] No grass border runs along a tile boundary.
- [ ] Each edge tile repeats seamlessly along its edge (3 copies make one continuous border).
- [ ] All four outer corners are rounded and join their neighboring edges.
- [ ] Rim and shadow have the same thickness and colors on every side.
- [ ] Dirt and grass textures are calm: no single pixel or tuft that grabs attention.
- [ ] Only Craft 16 colors are used.

## Exercises

1. **Inner corners.** On a new 32×32 canvas, draw the 4 inner corner tiles (grass with a small
   rounded bite of dirt in one corner) that match your set.
2. **Variants.** Make one alternative center tile with a small flower cluster. Its edges must
   match the original center.
3. **Another terrain pair.** Repeat the lab with sand on water or snow on rock, keeping the same
   structure.

## Stretch goals

- **Build a test map.** In **Tiled** (free), Godot or Unity, import your 48×48 image as a tileset
  with 16×16 tiles and paint a small map with it. Gaps or steps show up immediately.
- **Use tilemap layers.** In **Aseprite**, create a *tilemap layer* with a 16×16 grid; editing
  a tile updates every copy. **Pixelorama** and **LibreSprite** offer *Tile Mode / Tiled Mode*
  views for live repeat previews. See [Set up your tools](/start/setup).
- **Go to 16 or 47.** Turn your set into a 16-tile corner set, or build the inner corners and
  set it up as a terrain in Godot or a Rule Tile in Unity.

## What you practiced

- Working on a strict **16×16 tile grid** inside a larger canvas.
- Drawing **seamless** textures and **edge tiles that repeat** along their direction.
- Building a **transition** with bumpy borders, a rim and a shadow.
- Thinking of a set as **one picture** and as **nine reusable tiles** at the same time.
