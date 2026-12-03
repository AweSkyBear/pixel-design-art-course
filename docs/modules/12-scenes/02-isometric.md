# Isometric pixel art

> After this lesson you can draw clean 2:1 isometric lines, build an isometric cube and floor
> tiles, light them consistently, and spot the classic isometric mistakes.

## Why it matters

Isometric pixel art has a special charm: tiny cities, cozy rooms and tactics maps that look like
dioramas you could pick up. It shows the top **and two sides** of everything, so space, height and
stacking are easy to read. That is why strategy games, city builders and tactics RPGs love it.

It also has a reputation for being fiddly. Draw one line at the wrong angle and every tile stops
fitting together. The good news: pixel isometric is not real geometry, it is a **pattern**. Learn
the pattern (two across, one down) and everything else follows.

## The 2:1 line

True isometric projection uses 30-degree lines. On a pixel grid a 30-degree line produces an
uneven, jagged staircase. Pixel artists use a slightly flatter line instead, about 26.6 degrees,
that steps **exactly two pixels across for every one pixel up or down**. Because every step is the
same, it looks perfectly smooth.

<div class="pixel-row">
<PixelArt verdict="good" caption="2:1 line: every step is exactly 2 pixels. Clean and smooth." :colors="{ k: '#0d0b14' }" :rows="[
  '..............kk',
  '............kk..',
  '..........kk....',
  '........kk......',
  '......kk........',
  '....kk..........',
  '..kk............',
  'kk..............',
]" />
<PixelArt verdict="bad" caption="Steps of 3, 1, 2, 3, 2, 1: the line wobbles and looks broken." :colors="{ k: '#0d0b14' }" :rows="[
  '...............k',
  '............kkk.',
  '...........k....',
  '.........kk.....',
  '......kkk.......',
  '....kk..........',
  '...k............',
  'kkk.............',
]" />
</div>

You already know from the lines module that even steps read as straight lines. Isometric simply
commits to one particular step length. Everything in an isometric drawing uses only three kinds of
line:

- **2:1 lines going right-down** (one axis of the floor),
- **2:1 lines going left-down** (the other axis of the floor),
- **vertical lines** (height). Vertical lines never slant.

## Tiles: the diamond

Two pairs of 2:1 lines make the basic isometric shape: a **diamond** twice as wide as it is tall.
A 16×8 diamond is a common floor tile size; 32×16 and 64×32 are also popular.

<div class="pixel-row">
<PixelArt verdict="good" caption="16×8 tile: flat 2-pixel caps at top and bottom, 2-pixel-tall points at the sides." :colors="{ k: '#0d0b14', g: '#4e8a52' }" :rows="[
  '.......kk.......',
  '.....kkggkk.....',
  '...kkggggggkk...',
  '.kkggggggggggkk.',
  '.kkggggggggggkk.',
  '...kkggggggkk...',
  '.....kkggkk.....',
  '.......kk.......',
]" />
<PixelArt verdict="bad" caption="Single-pixel tips and a lumpy bottom edge. These tiles will leave gaps or overlaps when placed together." :colors="{ k: '#0d0b14', g: '#4e8a52' }" :rows="[
  '.......k........',
  '.....kkgkk......',
  '...kkgggggkk....',
  '.kkgggggggggkk..',
  'kgggggggggggggk.',
  '.kkgggggggggkk..',
  '...kkgggggkk....',
  '.....kkkkk......',
]" />
</div>

Look closely at the good tile: the two lines meet at the top and bottom in a flat cap 2 pixels
wide, and at the left and right corners in a point 2 pixels tall. No corner is a lonely single
pixel. That is what lets tiles lock together like puzzle pieces when you place
the next tile **8 pixels across and 4 pixels down** (half the tile size in each direction).

<div class="pixel-row">
<PixelArt verdict="good" caption="Four tiles placed edge to edge. A single outline around the whole floor, color alone separates the tiles." :colors="{ e: '#1f3b2f', g: '#4e8a52', l: '#8ab858' }" :rows="[
  '...............ee...............',
  '.............eellee.............',
  '...........eellllllee...........',
  '.........eellllllllllee.........',
  '.......eellllllllllllllee.......',
  '.....eeggggllllllllllggggee.....',
  '...eeggggggggllllllggggggggee...',
  '.eeggggggggggggllggggggggggggee.',
  '.eeggggggggggggllggggggggggggee.',
  '...eeggggggggllllllggggggggee...',
  '.....eeggggllllllllllggggee.....',
  '.......eellllllllllllllee.......',
  '.........eellllllllllee.........',
  '...........eellllllee...........',
  '.............eellee.............',
  '...............ee...............',
]" />
<PixelArt verdict="bad" caption="Each tile has its own outline, so every shared edge becomes a thick double line." :colors="{ k: '#0d0b14', g: '#4e8a52', l: '#8ab858' }" :rows="[
  '...............kk...............',
  '.............kkllkk.............',
  '...........kkllllllkk...........',
  '.........kkllllllllllkk.........',
  '.......kkkkllllllllllkkkk.......',
  '.....kkggkkkkllllllkkkkggkk.....',
  '...kkggggggkkkkllkkkkggggggkk...',
  '.kkggggggggggkkkkkkggggggggggkk.',
  '.kkggggggggggkkkkkkggggggggggkk.',
  '...kkggggggkkkkllkkkkggggggkk...',
  '.....kkggkkkkllllllkkkkggkk.....',
  '.......kkkkllllllllllkkkk.......',
  '.........kkllllllllllkk.........',
  '...........kkllllllkk...........',
  '.............kkllkk.............',
  '...............kk...............',
]" />
</div>

::: tip 🖌️ Studio tip
Set your editor grid to the tile size (for example 16×8) and turn on snapping, or draw one tile
and stamp it. Aseprite has an isometric grid option, and in any editor (Pixelorama, LibreSprite or
the course editor) you can draw a single diamond on a layer and copy it around as a guide.
:::

## The isometric cube

Add height to a diamond and you have the building block of every isometric object: the cube.

1. Draw the **top diamond**.
2. Drop **vertical lines** from its left, right and front corners. For a cube, the height equals
   the tile's half-width (a 16-wide cube is 8 tall on the sides).
3. Copy the lower half of the diamond down by the same height for the **bottom edges**.
4. Give the three visible faces **three clearly different values**.

<div class="pixel-row">
<PixelArt verdict="good" caption="Top lightest, left face middle, right face darkest. Edges follow 2:1 and vertical lines only." :colors="{ k: '#0d0b14', p: '#2f2d4a', m: '#4a4a6e', v: '#6f7397', a: '#a3aac4', w: '#dfe3ee' }" :rows="[
  '.......kk.......',
  '.....kkaakk.....',
  '...kkaaaaaakk...',
  '.kkaaaaaaaaaakk.',
  'kwwaaaaaaaaaawwk',
  'kvvwwaaaaaawwmmk',
  'kvvvvwwaawwmmmmk',
  'kvvvvvvwwmmmmmmk',
  'kvvvvvvvmmmmmmmk',
  'kvvvvvvvmmmmmmmk',
  'kvvppvvvmmmmppmk',
  'kvvvvpvvmmmpmmmk',
  '.kkvvvvvmmmmmkk.',
  '...kkvvvmmmkk...',
  '.....kkvmkk.....',
  '.......kk.......',
]" />
<PixelArt verdict="bad" caption="Bottom edges not parallel to the top, faces of different heights. It looks bent." :colors="{ k: '#0d0b14', m: '#4a4a6e', v: '#6f7397', a: '#a3aac4' }" :rows="[
  '.......kk.......',
  '.....kkaakk.....',
  '...kkaaaaaakk...',
  '.kkaaaaaaaaaakk.',
  'kaaaaaaaaaaaaaak',
  'kkvaaaaaaaaaaamk',
  'kvvkkaaaaaakkmmk',
  'kvvvvkkaakkmmmmk',
  'kvvvvvvkkmmmmmmk',
  'kvvvvvvkkmmmmmk.',
  'kvvvvvvkkmmmmk..',
  'kvvvvvvkkmmmk...',
  '.kkvvvvkkmmk....',
  '...kkvvkkmk.....',
  '.....kkkkk......',
  '................',
]" />
</div>

### Lighting isometric objects

Pick a light direction for the whole project and stick to it. The most common choice:

| Face | Value | Why |
| --- | --- | --- |
| Top | Lightest | Faces the sky |
| Left | Middle | Faces the light, which comes from the top-left |
| Right | Darkest | Faces away from the light |

Some artists light from the top-right instead; that is fine as long as **every** object in the
game agrees. A thin light line along the top edges of a cube (where top meets side) makes it look
crisp and solid.

## Details on isometric faces

Everything drawn **on** a face follows that face's directions:

- On the **top** face, lines run along the two 2:1 floor directions.
- On the **left** face, horizontal details (planks, bricks, windowsills) run parallel to its
  bottom edge: 2:1 **down to the right**, from the left corner toward the front corner.
- On the **right** face, horizontal details run 2:1 **up to the right**, from the front corner
  toward the right corner.
- Vertical details (door frames, pillars, wall corners) are always vertical.

The safest habit: before drawing a detail, put your cursor on the nearest edge of the same face
and copy its direction. Circles on isometric faces become **ellipses** twice as wide as tall on
the top face, and tilted ellipses on the side faces.

## Common isometric mistakes

- **Wrong line ratio.** Mixing 2:1 with 3:1 or 1:1 lines. Every diagonal must be 2:1.
- **Single-pixel corners.** A lone pixel at a tile tip creates gaps when tiles meet.
- **Double outlines between tiles.** Outline the outer edge of a group, not every tile.
- **Inconsistent heights.** Choose standard heights (a wall is 2 cubes tall, a table half a cube)
  and reuse them.
- **Mismatched light.** One building lit from the left, another from the right.
- **Forgetting draw order.** Objects closer to the viewer (lower on the screen) are drawn on top.
  Build from the back corner toward the front.

::: tip 🎮 In real games
Isometric games are built from a small kit of modular pieces: floor tiles, wall segments, cubes
and half-cubes in standard sizes. Because every piece follows the same 2:1 grid and the same
light, designers can assemble huge maps from a few dozen sprites.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Building a 16-pixel isometric cube"
  :colors="{ k: '#0d0b14', p: '#2f2d4a', m: '#4a4a6e', v: '#6f7397', a: '#a3aac4', w: '#dfe3ee' }"
  :steps="[
    { label: 'Top diamond', say: 'We will draw a sixteen pixel isometric cube. Start with the top face: a diamond sixteen wide and eight tall, whose edges step two pixels across for every one pixel down.', rows: [
      '.......kk.......',
      '.....kk..kk.....',
      '...kk......kk...',
      '.kk..........kk.',
      '.kk..........kk.',
      '...kk......kk...',
      '.....kk..kk.....',
      '.......kk.......',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ] },
    { label: 'Vertical edges', say: 'Now the vertical edges at the far left and right, eight pixels tall. In isometric, vertical lines stay perfectly vertical.', rows: [
      '.......kk.......',
      '.....kk..kk.....',
      '...kk......kk...',
      '.kk..........kk.',
      'kkk..........kkk',
      'k..kk......kk..k',
      'k....kk..kk....k',
      'k......kk......k',
      'k..............k',
      'k..............k',
      'k..............k',
      'k..............k',
      '................',
      '................',
      '................',
      '................',
    ] },
    { label: 'Bottom and front edges', say: 'The bottom edges are the lower half of the same diamond, moved down eight pixels. The front corner gets a vertical edge two pixels wide, where the two side faces meet.', rows: [
      '.......kk.......',
      '.....kk..kk.....',
      '...kk......kk...',
      '.kk..........kk.',
      'kkk..........kkk',
      'k..kk......kk..k',
      'k....kk..kk....k',
      'k......kk......k',
      'k......kk......k',
      'k......kk......k',
      'k......kk......k',
      'k......kk......k',
      '.kk....kk....kk.',
      '...kk..kk..kk...',
      '.....kkkkkk.....',
      '.......kk.......',
    ] },
    { label: 'Fill the top', say: 'Now fill. Our light comes from above, so the top face gets the lightest value.', rows: [
      '.......kk.......',
      '.....kkaakk.....',
      '...kkaaaaaakk...',
      '.kkaaaaaaaaaakk.',
      'kkkaaaaaaaaaakkk',
      'kwwkkaaaaaakkwwk',
      'kwwwwkkaakkwwwwk',
      'kwwwwwwkkwwwwwwk',
      'kwwwwwwkkwwwwwwk',
      'kwwwwwwkkwwwwwwk',
      'kwwwwwwkkwwwwwwk',
      'kwwwwwwkkwwwwwwk',
      '.kkwwwwkkwwwwkk.',
      '...kkwwkkwwkk...',
      '.....kkkkkk.....',
      '.......kk.......',
    ] },
    { label: 'Left face', say: 'The left face gets a middle value. In isometric scenes it is common to light from the top left, so the left side is the brighter of the two sides.', rows: [
      '.......kk.......',
      '.....kkaakk.....',
      '...kkaaaaaakk...',
      '.kkaaaaaaaaaakk.',
      'kkkaaaaaaaaaakkk',
      'kvvkkaaaaaakkwwk',
      'kvvvvkkaakkwwwwk',
      'kvvvvvvkkwwwwwwk',
      'kvvvvvvkkwwwwwwk',
      'kvvvvvvkkwwwwwwk',
      'kvvvvvvkkwwwwwwk',
      'kvvvvvvkkwwwwwwk',
      '.kkvvvvkkwwwwkk.',
      '...kkvvkkwwkk...',
      '.....kkkkkk.....',
      '.......kk.......',
    ] },
    { label: 'Right face', say: 'The right face gets the darkest value. Three clearly different values for three faces is the whole secret of a readable cube.', rows: [
      '.......kk.......',
      '.....kkaakk.....',
      '...kkaaaaaakk...',
      '.kkaaaaaaaaaakk.',
      'kkkaaaaaaaaaakkk',
      'kvvkkaaaaaakkmmk',
      'kvvvvkkaakkmmmmk',
      'kvvvvvvkkmmmmmmk',
      'kvvvvvvkkmmmmmmk',
      'kvvvvvvkkmmmmmmk',
      'kvvvvvvkkmmmmmmk',
      'kvvvvvvkkmmmmmmk',
      '.kkvvvvkkmmmmkk.',
      '...kkvvkkmmkk...',
      '.....kkkkkk.....',
      '.......kk.......',
    ] },
    { label: 'Edge highlight', say: 'A one pixel light line where the top meets the sides makes the edge feel crisp, like light catching a corner. The front edge splits into the colors of its two faces.', rows: [
      '.......kk.......',
      '.....kkaakk.....',
      '...kkaaaaaakk...',
      '.kkaaaaaaaaaakk.',
      'kwwaaaaaaaaaawwk',
      'kvvwwaaaaaawwmmk',
      'kvvvvwwaawwmmmmk',
      'kvvvvvvwwmmmmmmk',
      'kvvvvvvvmmmmmmmk',
      'kvvvvvvvmmmmmmmk',
      'kvvvvvvvmmmmmmmk',
      'kvvvvvvvmmmmmmmk',
      '.kkvvvvvmmmmmkk.',
      '...kkvvvmmmkk...',
      '.....kkvmkk.....',
      '.......kk.......',
    ] },
    { label: 'Detail', say: 'Any detail on a face must follow its direction: lines on the left face step down to the right at two to one, lines on the right face step the other way.', rows: [
      '.......kk.......',
      '.....kkaakk.....',
      '...kkaaaaaakk...',
      '.kkaaaaaaaaaakk.',
      'kwwaaaaaaaaaawwk',
      'kvvwwaaaaaawwmmk',
      'kvvvvwwaawwmmmmk',
      'kvvvvvvwwmmmmmmk',
      'kvvvvvvvmmmmmmmk',
      'kvvvvvvvmmmmmmmk',
      'kvvppvvvmmmmppmk',
      'kvvvvpvvmmmpmmmk',
      '.kkvvvvvmmmmmkk.',
      '...kkvvvmmmkk...',
      '.....kkvmkk.....',
      '.......kk.......',
    ] },
    { label: 'Judge at 1x', say: 'At real size you should see a solid block lit from above. If it looks flat, the three values are too close together.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="YN7X0NfxjPc" title="Modular Isometric Pixel Art | Tutorial" author="Brandon James Greer" />

Notice how the whole build reuses one unit cell.

## Try it

On a 32×32 canvas:

1. Draw a 16×8 floor tile and place three more next to it to make a 2×2 floor.
2. Put a 16-pixel cube on one of the tiles.
3. Light it: top lightest, left middle, right darkest.
4. Add one detail on each side face (a plank line, a window, a crack) that follows the face.

<PixelEditor :width="32" :height="32" palette="dusk24" id="m12-l02-cube" title="Isometric cube on tiles" />

## Common pitfalls

::: warning Drawing iso lines with a line tool at 30 degrees
Most line tools draw the exact angle you drag, which gives uneven steps. Draw 2:1 lines by hand
(two pixels, step, two pixels) or use an isometric line mode if your editor has one.
:::

::: warning Starting with details
Get the box right first: diamond, verticals, three values. Details on a wrong box are wasted work.
:::

::: warning Shading every face the same
Three faces need three values. If two faces share a value, the object loses its volume.
:::

## Quiz

<Quiz :questions="[
  { q: 'What does a 2:1 isometric line do?', options: ['Steps 1 pixel across for every 2 pixels down', 'Steps 2 pixels across for every 1 pixel up or down', 'Alternates steps of 1 and 3 pixels', 'Follows an exact 30 degree angle'], answer: 1, explain: 'Two across, one down: identical steps that read as a smooth line.' },
  { q: 'How far do you move to place the next 16×8 floor tile along one axis?', options: ['16 across and 8 down', '4 across and 2 down', '8 across and 4 down', '16 across and 0 down'], answer: 2, explain: 'Adjacent tiles are offset by half the tile width and half the tile height.' },
  { q: 'Which lines may appear in an isometric drawing?', options: ['2:1 diagonals in two directions plus verticals', 'Any diagonal', 'Only horizontal and vertical lines', '1:1 diagonals and verticals'], answer: 0, explain: 'Isometric uses only the two 2:1 floor directions and vertical lines for height.' },
  { q: 'With light from the top-left, which face of a cube is darkest?', options: ['Top', 'Left', 'They should all be the same', 'Right'], answer: 3, explain: 'The right face points away from a top-left light.' },
]" />

## Key takeaways

- Pixel isometric uses **2:1 lines**: two pixels across per pixel down, perfectly even.
- Only three line types: two **2:1 diagonals** and **verticals**.
- Tiles are **diamonds twice as wide as tall**, with 2-pixel steps at their tips; neighbours are
  offset by half a tile.
- A cube is a diamond plus verticals; light it with **three distinct values**.
- Details follow their **face's edges**; outline groups, not single tiles; keep heights and light
  consistent.
