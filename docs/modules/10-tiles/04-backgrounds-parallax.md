# Backgrounds & parallax layers

> After this lesson you can split a background into depth layers, give each layer the right
> value and saturation for its distance, and choose parallax speeds that create a convincing
> sense of depth.

## Why it matters

Look out of a train window: nearby fences rush past, trees move steadily, and distant mountains
barely move at all. Your brain uses those different speeds to judge distance. 2D games borrow the
same trick. Split the background into layers, scroll each at its own speed, and a flat screen
suddenly has depth. That effect is called **parallax**.

But speed is only half of it. A background also has to **look** deep when it stands still, and it
must stay out of the way of the gameplay in front of it.

## Layers, back to front

A typical side-scrolling background is built from 3–6 layers, painted **back to front**:

| Layer | Example | Detail | Contrast | Scroll speed |
| --- | --- | --- | --- | --- |
| **Sky** | Gradient, sun, stars | Minimal | Lowest | 0 (static) |
| **Far** | Mountains, city skyline | Silhouettes only | Very low | 0.1–0.25× |
| **Middle** | Hills, distant trees | Simple shapes | Low | 0.4–0.5× |
| **Near background** | Forest, buildings | More detail | Medium | 0.7–0.8× |
| **Gameplay layer** | Ground tiles, platforms | Full detail | Highest | 1× |
| **Foreground** (optional) | Grass, branches in front | Blurry shapes, dark | High, but sparse | 1.2–1.5× |

Each layer is usually a wide image that **tiles horizontally**, so it can scroll forever. That
means the left and right edges of every layer must join seamlessly, exactly like the tiles in
[Seamless tiles without visible repeats](/modules/10-tiles/02-seamless-tiles).

## Atmospheric perspective: value and saturation per depth

In the real world, air scatters light. The farther away something is, the more it fades toward
the color of the sky: **lighter (or closer to the sky value), less saturated and lower in
contrast**. Painters call this **atmospheric perspective**, and it is the main reason a still
background reads as deep.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Every layer is saturated and high-contrast: far mountains compete with the ground, so there is no depth." :colors="{ k: '#1a1423', w: '#f4f1e8', r: '#c83f49', y: '#ffd166', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468', b: '#3b7dd8' }" :rows="[
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  'bbbbbwwbbbbbbbbbbwwbbbbbbbbbbwwb',
  'bbbbbkkwbbbbbbbbbkkwbbbbbbbbbkkw',
  'bbbllkllwbbbbbbbwkkkwbbbbbbllkll',
  'bbbylllllwwyblllylllkwllbyblllll',
  'lblyglgglkkyllllylllkklllylgglgg',
  'llyyygggglyyyggyyyggllggyyyggggg',
  'glyyygggglyyyggyyyggllggyyyggggg',
  'gyyyyygggyyyyyyyyyyggggyyyyygggg',
  'rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr',
  'rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr',
  'rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr',
  'rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr',
  'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww',
  'fkkkkkfkkkkkfkkkkkfkkkkkfkkkkkfk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
]" />
<PixelArt verdict="good" caption="Values and saturation step down with distance: far mountains melt into the sky, the ground has the strongest contrast." :colors="{ e: '#a8a0b8', w: '#f4f1e8', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468', b: '#3b7dd8', c: '#7fd1e8' }" :rows="[
  'cccccccccccccccccccccccccccccccc',
  'cccccwwwcccccccccccccccccccccccc',
  'ccccwwwwwwcccccccccccwwwcccccccc',
  'ccccccccccccccccccccwwwwwwcccccc',
  'cccccccccccccccccccccccccccccccc',
  'cccccccccccccccccccccccccccccccc',
  'wcwcwcwcwcwcwcwcwcwcwcwcwcwcwcwc',
  'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww',
  'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww',
  'wwwwwewwwwwwwwwwwewwwwwwwwwwweww',
  'wwwwweeewwwwwwwwweeewwwwwwwwweee',
  'wwwcceccewwwwwwweeeeewwwwwwccecc',
  'wwwfbcbbceefwcccfccceeccwfwbbcbb',
  'cwcfbbbbbeefcbbbfbbbeebbcfcbbbbb',
  'bcgffbbbbcgffbbgffbbccbbgffbbbbb',
  'bbgffbbbbbgffbbgffbbbbbbgffbbbbb',
  'bgffffbbbgffffgffffbbbbgffffbbbb',
  'ffffffffffffffffffffffffffffffff',
  'ffffffffffffffffffffffffffffffff',
  'ffffffffffffffffffffffffffffffff',
  'ffffffffffffffffffffffffffffffff',
  'lllglllllllllllglllllllllllgllll',
  'fgggggfgggggfgggggfgggggfgggggfg',
  'gggggggggggggggggggggggggggggggg',
]" />
</div>

Rules that follow from it:

- **Far layers** sit close to the sky in value and use desaturated, cool colors. Few details, no
  outlines.
- **Each layer closer** gets a bit darker (or more contrasting), more saturated and more detailed.
- The **gameplay layer** gets the strongest contrast, because that is where the player looks.
- Keep the **brightest highlights and the darkest darks** for the gameplay layer and the
  characters.

::: tip 🔍 Zoom out
Squint at your background or convert it to greyscale. You should see clean **bands of value** that
step down toward the front. If two layers have the same value, they merge; if a far layer is
darker than a near one, the depth breaks.
:::

At night or in a cave the direction flips: far layers fade toward the **dark** sky color instead
of a light one. The principle is the same: distance moves colors toward the color of the
atmosphere.

## ▶ Walkthrough

<PixelPlayer
  title="Building a background back to front"
  :colors="{ e: '#a8a0b8', w: '#f4f1e8', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468', b: '#3b7dd8', c: '#7fd1e8' }"
  :steps="[
    { label: 'Sky', rows: ['cccccccccccccccccccccccccccccccc', 'cccccccccccccccccccccccccccccccc', 'cccccccccccccccccccccccccccccccc', 'cccccccccccccccccccccccccccccccc', 'cccccccccccccccccccccccccccccccc', 'cccccccccccccccccccccccccccccccc', 'wcwcwcwcwcwcwcwcwcwcwcwcwcwcwcwc', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww'], say: 'Paint the farthest layer first: the sky. Lighter near the horizon, with a single row of broken pixels to soften the change.' },
    { label: 'Clouds', rows: ['cccccccccccccccccccccccccccccccc', 'cccccwwwcccccccccccccccccccccccc', 'ccccwwwwwwcccccccccccwwwcccccccc', 'ccccccccccccccccccccwwwwwwcccccc', 'cccccccccccccccccccccccccccccccc', 'cccccccccccccccccccccccccccccccc', 'wcwcwcwcwcwcwcwcwcwcwcwcwcwcwcwc', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww'], say: 'Two simple white clouds. They will scroll slowest of all, or not at all.' },
    { label: 'Far mountains', rows: ['cccccccccccccccccccccccccccccccc', 'cccccwwwcccccccccccccccccccccccc', 'ccccwwwwwwcccccccccccwwwcccccccc', 'ccccccccccccccccccccwwwwwwcccccc', 'cccccccccccccccccccccccccccccccc', 'cccccccccccccccccccccccccccccccc', 'wcwcwcwcwcwcwcwcwcwcwcwcwcwcwcwc', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwewwwwwwwwwwwewwwwwwwwwwweww', 'wwwwweeewwwwwwwwweeewwwwwwwwweee', 'wwwweeeeewwwwwwweeeeewwwwwwweeee', 'wwweeeeeeeewwwweeeeeeeewwwweeeee', 'wweeeeeeeeewwweeeeeeeeewwweeeeee', 'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee', 'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee', 'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee', 'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee', 'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee', 'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee', 'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee', 'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee', 'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee', 'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee'], say: 'Far mountains in a pale grey lilac, very close to the sky in value. Distance washes out contrast and color.' },
    { label: 'Middle hills', rows: ['cccccccccccccccccccccccccccccccc', 'cccccwwwcccccccccccccccccccccccc', 'ccccwwwwwwcccccccccccwwwcccccccc', 'ccccccccccccccccccccwwwwwwcccccc', 'cccccccccccccccccccccccccccccccc', 'cccccccccccccccccccccccccccccccc', 'wcwcwcwcwcwcwcwcwcwcwcwcwcwcwcwc', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwewwwwwwwwwwwewwwwwwwwwwweww', 'wwwwweeewwwwwwwwweeewwwwwwwwweee', 'wwwcceccewwwwwwweeeeewwwwwwccecc', 'wwwbbcbbceewwccccccceeccwwwbbcbb', 'cwcbbbbbbeeccbbbbbbbeebbcwcbbbbb', 'bcbbbbbbbccbbbbbbbbbccbbbcbbbbbb', 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb', 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb', 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb', 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb', 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb', 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb', 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb', 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb', 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb'], say: 'The hills in the middle are bluer and a bit darker, with a light rim on top. They are still clearly behind everything else.' },
    { label: 'Near forest', rows: ['cccccccccccccccccccccccccccccccc', 'cccccwwwcccccccccccccccccccccccc', 'ccccwwwwwwcccccccccccwwwcccccccc', 'ccccccccccccccccccccwwwwwwcccccc', 'cccccccccccccccccccccccccccccccc', 'cccccccccccccccccccccccccccccccc', 'wcwcwcwcwcwcwcwcwcwcwcwcwcwcwcwc', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwewwwwwwwwwwwewwwwwwwwwwweww', 'wwwwweeewwwwwwwwweeewwwwwwwwweee', 'wwwcceccewwwwwwweeeeewwwwwwccecc', 'wwwfbcbbceefwcccfccceeccwfwbbcbb', 'cwcfbbbbbeefcbbbfbbbeebbcfcbbbbb', 'bcgffbbbbcgffbbgffbbccbbgffbbbbb', 'bbgffbbbbbgffbbgffbbbbbbgffbbbbb', 'bgffffbbbgffffgffffbbbbgffffbbbb', 'ffffffffffffffffffffffffffffffff', 'ffffffffffffffffffffffffffffffff', 'ffffffffffffffffffffffffffffffff', 'ffffffffffffffffffffffffffffffff', 'ffffffffffffffffffffffffffffffff', 'ffffffffffffffffffffffffffffffff', 'ffffffffffffffffffffffffffffffff'], say: 'The near layer is dark, saturated green with simple tree shapes. Strong contrast against the hills pulls it forward.' },
    { label: 'Ground', rows: ['cccccccccccccccccccccccccccccccc', 'cccccwwwcccccccccccccccccccccccc', 'ccccwwwwwwcccccccccccwwwcccccccc', 'ccccccccccccccccccccwwwwwwcccccc', 'cccccccccccccccccccccccccccccccc', 'cccccccccccccccccccccccccccccccc', 'wcwcwcwcwcwcwcwcwcwcwcwcwcwcwcwc', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwewwwwwwwwwwwewwwwwwwwwwweww', 'wwwwweeewwwwwwwwweeewwwwwwwwweee', 'wwwcceccewwwwwwweeeeewwwwwwccecc', 'wwwfbcbbceefwcccfccceeccwfwbbcbb', 'cwcfbbbbbeefcbbbfbbbeebbcfcbbbbb', 'bcgffbbbbcgffbbgffbbccbbgffbbbbb', 'bbgffbbbbbgffbbgffbbbbbbgffbbbbb', 'bgffffbbbgffffgffffbbbbgffffbbbb', 'ffffffffffffffffffffffffffffffff', 'ffffffffffffffffffffffffffffffff', 'ffffffffffffffffffffffffffffffff', 'ffffffffffffffffffffffffffffffff', 'lllglllllllllllglllllllllllgllll', 'fgggggfgggggfgggggfgggggfgggggfg', 'gggggggggggggggggggggggggggggggg'], say: 'Last, the ground the player walks on: brightest green rim, strongest contrast. Gameplay layers always get the most contrast.' },
    { label: 'Squint test', say: 'Squint at the small preview. You should see clear bands that get lighter and calmer toward the back. If any far layer pops out, lower its contrast.' },
  ]"
/>

## Parallax speeds

To scroll, the game moves each layer by a fraction of the camera movement. If the camera moves
8 px, a layer with a factor of 0.5 moves 4 px and a layer with 0.25 moves 2 px. Farther layers
get smaller factors.

<PixelAnim
  title="Parallax: four layers, four speeds"
  caption="Mountains move 1 pixel every 4 frames, hills every 2 frames, trees every frame and the ground 2 pixels per frame. The sky stays still while the clouds drift."
  :fps="12"
  :colors="{ e: '#a8a0b8', w: '#f4f1e8', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468', b: '#3b7dd8', c: '#7fd1e8' }"
  :frames="[
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwewwwwwwwwwwwewwwwww', 'wwwwweeewwwwwwwwweeewwww', 'wwwcceccewwwwwwweeeeewww', 'wfwfbcbbceefwcccfccceecc', 'cfcfbbbbbeefcbbbfbbbeebb', 'gffffbbbbcgffbbgffbbccbb', 'gffffbbbbbgffbbgffbbbbbb', 'ffffffbbbgffffgffffbbbbg', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllglllllllllllgllllllll', 'fgggggfgggggfgggggfggggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwewwwwwwwwwwwewwwwww', 'wwwwweeewwwwwwwwweeewwww', 'wwwcceccewwwwwwweeeeewww', 'fwfbbcbbcefwwccfcccceecc', 'fwfbbbbbbefccbbfbbbbeebb', 'ffffbbbbbgffbbgffbbbccbg', 'ffffbbbbbgffbbgffbbbbbbg', 'fffffbbbgffffgffffbbbbgf', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lglllllllllllgllllllllll', 'ggggfgggggfgggggfgggggfg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwewwwwwwwwwwwewwwwww', 'wwwwweeewwwwwwwwweeewwww', 'wwccecceewwwwwwweeeeewww', 'wfbbcbbcefewccfcccceeccf', 'wfbbbbbbefccbbfbbbbeebbf', 'fffbbbbbgffbbgffbbbccbgf', 'fffbbbbbgffbbgffbbbbbbgf', 'ffffbbbgffffgffffbbbbgff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllllllglllllllllllg', 'ggfgggggfgggggfgggggfggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwewwwwwwwwwwwewwwwww', 'wwwwweeewwwwwwwwweeewwww', 'wwccecceewwwwwwweeeeewww', 'fwbbcbbcfeewcfccccceecfw', 'fcbbbbbbfeccbfbbbbbeebfc', 'ffbbbbbgffbbgffbbbbccgff', 'ffbbbbbgffbbgffbbbbbbgff', 'fffbbbgffffgffffbbbbgfff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllllglllllllllllgll', 'fgggggfgggggfgggggfggggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwewwwwwwwwwwwewwwwwww', 'wwwweeewwwwwwwwweeewwwww', 'wccecceewwwwwwweeeeewwww', 'wbbcbbcfeewcfccccceecfwf', 'cbbbbbbfeccbfbbbbbeebfcf', 'fbbbbbgffbbgffbbbbccgfff', 'fbbbbbgffbbgffbbbbbbgfff', 'ffbbbgffffgffffbbbbgffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllglllllllllllgllll', 'ggggfgggggfgggggfgggggfg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwewwwwwwwwwwwewwwwwww', 'wwwweeewwwwwwwwweeewwwww', 'wccecceewwwwwwweeeeewwww', 'wbbcbbfeeewfcccccceefcfw', 'cbbbbbfeeccfbbbbbbeefbfw', 'bbbbbgffcbgffbbbbbcgffff', 'bbbbbgffbbgffbbbbbbgffff', 'fbbbgffffgffffbbbbgfffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllglllllllllllgllllll', 'ggfgggggfgggggfgggggfggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwewwwwwwwwwwwewwwwwww', 'wwwweeewwwwwwwwweeewwwww', 'ccwcceeewwwwwwweeeeewwww', 'bbcbbfeeeefcccccceefcfww', 'bbbbbfeeccfbbbbbbeefbfwc', 'bbbbgffcbgffbbbbbcgffffb', 'bbbbgffbbgffbbbbbbgffffb', 'bbbgffffgffffbbbbgffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllglllllllllllgllllllll', 'fgggggfgggggfgggggfggggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwewwwwwwwwwwwewwwwwww', 'wwwweeewwwwwwwwweeewwwww', 'ccwcceeewwwwwwweeeeewwww', 'bbcbfceeefcccccccefcfeww', 'bbbbfbeecfbbbbbbbefbfcwc', 'bbbgffccgffbbbbbbgffffcb', 'bbbgffbbgffbbbbbbgffffbb', 'bbgffffgffffbbbbgffffffb', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lglllllllllllgllllllllll', 'ggggfgggggfgggggfgggggfg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwewwwwwwwwwwwewwwwwwww', 'wwweeewwwwwwwwweeewwwwww', 'cwcceeewwwwwwweeeeewwwwc', 'bcbfceeefcccccccefcfewwb', 'bbbfbeecfbbbbbbbefbfcwcb', 'bbgffccgffbbbbbbgffffcbb', 'bbgffbbgffbbbbbbgffffbbb', 'bgffffgffffbbbbgffffffbb', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllllllglllllllllllg', 'ggfgggggfgggggfgggggfggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwewwwwwwwwwwwewwwwwwww', 'wwweeewwwwwwwwweeewwwwww', 'cwcceeewwwwwwweeeeewwwwc', 'bcfbceefecccccccfefcewwb', 'bbfbbeefcbbbbbbbfefbcwcb', 'bgffbcgffbbbbbbgffffbcbb', 'bgffbbgffbbbbbbgffffbbbb', 'gffffgffffbbbbgffffffbbb', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllllglllllllllllgll', 'fgggggfgggggfgggggfggggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwewwwwwwwwwwwewwwwwwww', 'wwweeewwwwwwwwweeewwwwww', 'wcceeeewwwwwwweeeeewwwcc', 'cfbceefecccccccfefceewbb', 'bfbbeefcbbbbbbbfefbcecbb', 'gffbcgffbbbbbbgffffbcbbb', 'gffbbgffbbbbbbgffffbbbbb', 'ffffgffffbbbbgffffffbbbg', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllglllllllllllgllll', 'ggggfgggggfgggggfgggggfg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwewwwwwwwwwwwewwwwwwww', 'wwweeewwwwwwwwweeewwwwww', 'wcceeeewwwwwwweeeeewwwcc', 'fbbcefeeccccccfefcceewbb', 'fbbbefccbbbbbbfefbbcecbb', 'ffbbgffbbbbbbgffffbbcbbg', 'ffbbgffbbbbbbgffffbbbbbg', 'fffgffffbbbbgffffffbbbgf', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllglllllllllllgllllll', 'ggfgggggfgggggfgggggfggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwewwwwwwwwwwwewwwwwwwww', 'wweeewwwwwwwwweeewwwwwww', 'cceeeewwwwwwweeeeewwwccw', 'bbcefeeccccccfefcceewbbf', 'bbbefccbbbbbbfefbbcecbbf', 'fbbgffbbbbbbgffffbbcbbgf', 'fbbgffbbbbbbgffffbbbbbgf', 'ffgffffbbbbgffffffbbbgff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllglllllllllllgllllllll', 'fgggggfgggggfgggggfggggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwewwwwwwwwwwwewwwwwwwww', 'wweeewwwwwwwwweeewwwwwww', 'cceeeewwwwwwweeeeewwwccw', 'bbcfeeecccccfcfecceewbfc', 'bbbfeccbbbbbfbfebbcecbfb', 'bbgffbbbbbbgffffbbbcbgff', 'bbgffbbbbbbgffffbbbbbgff', 'fgffffbbbbgffffffbbbgfff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lglllllllllllgllllllllll', 'ggggfgggggfgggggfgggggfg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwewwwwwwwwwwwewwwwwwwww', 'wweeewwwwwwwwweeewwwwwww', 'ceeeeewwwwwwweeeeewwccwc', 'bcfeeecccccfcfecceeebfcb', 'bbfeccbbbbbfbfebbcecbfbb', 'bgffbbbbbbgffffbbbcbgffb', 'bgffbbbbbbgffffbbbbbgffb', 'gffffbbbbgffffffbbbgffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllllllglllllllllllg', 'ggfgggggfgggggfgggggfggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwewwwwwwwwwwwewwwwwwwww', 'wweeewwwwwwwwweeewwwwwww', 'ceeeeewwwwwwweeeeewwccwc', 'bfeeeeccccfcfeecceeefbcb', 'bfeeccbbbbfbfeebbcecfbbb', 'gffcbbbbbgffffcbbbcgffbb', 'gffbbbbbbgffffbbbbbgffbb', 'ffffbbbbgffffffbbbgffffg', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllllglllllllllllgll', 'fgggggfgggggfgggggfggggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wewwwwwwwwwwwewwwwwwwwww', 'weeewwwwwwwwweeewwwwwwww', 'eeeeewwwwwwweeeeewwccwcc', 'feeeeccccfcfeecceeefbcbb', 'feeccbbbbfbfeebbcecfbbbb', 'ffcbbbbbgffffcbbbcgffbbg', 'ffbbbbbbgffffbbbbbgffbbg', 'fffbbbbgffffffbbbgffffgf', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllglllllllllllgllll', 'ggggfgggggfgggggfgggggfg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wewwwwwwwwwwwewwwwwwwwww', 'weeewwwwwwwwweeewwwwwwww', 'eeeeewwwwwwweeeeewwccwcc', 'ceeeecccfcfceecceefbbcbf', 'beeccbbbfbfbeebbcefbbbbf', 'fccbbbbgffffccbbbgffbbgf', 'fbbbbbbgffffbbbbbgffbbgf', 'ffbbbbgffffffbbbgffffgff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllglllllllllllgllllll', 'ggfgggggfgggggfgggggfggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wewwwwwwwwwwwewwwwwwwwww', 'weeewwwwwwwwweeewwwwwwww', 'eeeeewwwwwwweeeeewccwccw', 'eeeecccfcfceecceefbbcbfc', 'eeccbbbfbfbeebbcefbbbbfb', 'ccbbbbgffffccbbbgffbbgff', 'bbbbbbgffffbbbbbgffbbgff', 'fbbbbgffffffbbbgffffgfff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllglllllllllllgllllllll', 'fgggggfgggggfgggggfggggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wewwwwwwwwwwwewwwwwwwwww', 'weeewwwwwwwwweeewwwwwwww', 'eeeeewwwwwwweeeeewccwccw', 'eeeeccfcfcceeccefebbcfbc', 'eeccbbfbfbbeebbcfcbbbfbb', 'ccbbbgffffbccbbgffbbgffb', 'bbbbbgffffbbbbbgffbbgffb', 'bbbbgffffffbbbgffffgffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lglllllllllllgllllllllll', 'ggggfgggggfgggggfgggggfg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'ewwwwwwwwwwwewwwwwwwwwww', 'eeewwwwwwwwweeewwwwwwwww', 'eeeewwwwwwweeeeewccwccwe', 'eeeccfcfcceeccefebbcfbce', 'eccbbfbfbbeebbcfcbbbfbbe', 'cbbbgffffbccbbgffbbgffbc', 'bbbbgffffbbbbbgffbbgffbb', 'bbbgffffffbbbgffffgffffb', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllllllglllllllllllg', 'ggfgggggfgggggfgggggfggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'ewwwwwwwwwwwewwwwwwwwwww', 'eeewwwwwwwwweeewwwwwwwww', 'eeeewwwwwwweeeeewccwccwe', 'eeecfcfccceeccfeebbfbbce', 'eccbfbfbbbeebbfecbbfbbbe', 'cbbgffffbbccbgffbbgffbbc', 'bbbgffffbbbbbgffbbgffbbb', 'bbgffffffbbbgffffgffffbb', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllllglllllllllllgll', 'fgggggfgggggfgggggfggggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'ewwwwwwwwwwwewwwwwwwwwww', 'eeewwwwwwwwweeewwwwwwwww', 'eeeewwwwwwweeeeeccwccwwe', 'eecfcfcccweccfeebbfbbcee', 'ccbfbfbbbeebbfecbbfbbbee', 'bbgffffbbccbgffbbgffbbcc', 'bbgffffbbbbbgffbbgffbbbb', 'bgffffffbbbgffffgffffbbb', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllglllllllllllgllll', 'ggggfgggggfgggggfgggggfg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'ewwwwwwwwwwwewwwwwwwwwww', 'eeewwwwwwwwweeewwwwwwwww', 'eeeewwwwwwweeeeeccwccwwe', 'eefcfccccwecfeeebfcbbcee', 'ccfbfbbbbeebfcecbfbbbbee', 'bgffffbbbccgffcbgffbbbcc', 'bgffffbbbbbgffbbgffbbbbb', 'gffffffbbbgffffgffffbbbb', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllglllllllllllgllllll', 'ggfgggggfgggggfgggggfggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwewwwwwwwwwwwe', 'eewwwwwwwwweeewwwwwwwwwe', 'eeewwwwwwweeeeeccwccwwee', 'efcfccccwecfeeebfcbbceee', 'cfbfbbbbeebfcecbfbbbbeec', 'gffffbbbccgffcbgffbbbccb', 'gffffbbbbbgffbbgffbbbbbb', 'ffffffbbbgffffgffffbbbbg', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllglllllllllllgllllllll', 'fgggggfgggggfgggggfggggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwewwwwwwwwwwwe', 'eewwwwwwwwweeewwwwwwwwwe', 'eeewwwwwwweeeeeccwccwwee', 'fcfcccccwefceeefbcbbceee', 'fbfbbbbbeefbcecfbbbbbeec', 'ffffbbbbcgffbcgffbbbbccg', 'ffffbbbbbgffbbgffbbbbbbg', 'fffffbbbgffffgffffbbbbgf', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lglllllllllllgllllllllll', 'ggggfgggggfgggggfgggggfg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwewwwwwwwwwwwe', 'eewwwwwwwwweeewwwwwwwwwe', 'eeewwwwwwweeeeccwccwwwee', 'cfcccccwwfceeefbcbbcweef', 'bfbbbbbwefbcecfbbbbbeecf', 'fffbbbbcgffbcgffbbbbccgf', 'fffbbbbbgffbbgffbbbbbbgf', 'ffffbbbgffffgffffbbbbgff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllllllglllllllllllg', 'ggfgggggfgggggfgggggfggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwewwwwwwwwwwwe', 'eewwwwwwwwweeewwwwwwwwwe', 'eeewwwwwwweeeeccwccwwwee', 'fccccccwfcceefbbcbbcwefe', 'fbbbbbbwfbbcefbbbbbbeefc', 'ffbbbbbgffbbgffbbbbbcgff', 'ffbbbbbgffbbgffbbbbbbgff', 'fffbbbgffffgffffbbbbgfff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllllglllllllllllgll', 'fgggggfgggggfgggggfggggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwewwwwwwwwwwwew', 'ewwwwwwwwweeewwwwwwwwwee', 'eewwwwwwweeeeccwccwwweee', 'ccccccwfcceefbbcbbcwefef', 'bbbbbbwfbbcefbbbbbbeefcf', 'fbbbbbgffbbgffbbbbbcgfff', 'fbbbbbgffbbgffbbbbbbgfff', 'ffbbbgffffgffffbbbbgffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllglllllllllllgllll', 'ggggfgggggfgggggfgggggfg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwewwwwwwwwwwwew', 'ewwwwwwwwweeewwwwwwwwwee', 'eewwwwwwweeeeccwccwwweee', 'ccccccfwccefebbcbbcwfefc', 'bbbbbbfebbcfcbbbbbbefcfb', 'bbbbbgffbbgffbbbbbbgffff', 'bbbbbgffbbgffbbbbbbgffff', 'fbbbgffffgffffbbbbgfffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllglllllllllllgllllll', 'ggfgggggfgggggfgggggfggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwewwwwwwwwwwwew', 'ewwwwwwwwweeewwwwwwwwwee', 'eewwwwwwweeeccwccwwwweee', 'cccccfwccefebbcbbcwfefcc', 'bbbbbfwbbcfcbbbbbbwfcfbb', 'bbbbgffbbgffbbbbbbgffffb', 'bbbbgffbbgffbbbbbbgffffb', 'bbbgffffgffffbbbbgffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllglllllllllllgllllllll', 'fgggggfgggggfgggggfggggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwewwwwwwwwwwwew', 'ewwwwwwwwweeewwwwwwwwwee', 'eewwwwwwweeeccwccwwwweee', 'ccccfwwccfeebbcbbcfwfecc', 'bbbbfwwbbfecbbbbbbfefcbb', 'bbbgffcbgffbbbbbbgffffbb', 'bbbgffbbgffbbbbbbgffffbb', 'bbgffffgffffbbbbgffffffb', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lglllllllllllgllllllllll', 'ggggfgggggfgggggfgggggfg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwewwwwwwwwwwweww', 'wwwwwwwwweeewwwwwwwwweee', 'ewwwwwwweeeccwccwwwweeee', 'cccfwwccfeebbcbbcfwfeccc', 'bbbfwwbbfecbbbbbbfefcbbb', 'bbgffcbgffbbbbbbgffffbbb', 'bbgffbbgffbbbbbbgffffbbb', 'bgffffgffffbbbbgffffffbb', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllllllglllllllllllg', 'ggfgggggfgggggfgggggfggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwewwwwwwwwwwweww', 'wwwwwwwwweeewwwwwwwwweee', 'ewwwwwwweeeccwccwwwweeee', 'ccfcwwcfeeebbcbbfwfeeccc', 'bbfbwwbfcecbbbbbfwfccbbb', 'bgffccgffcbbbbbgffffbbbb', 'bgffbbgffbbbbbbgffffbbbb', 'gffffgffffbbbbgffffffbbb', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllllglllllllllllgll', 'fgggggfgggggfgggggfggggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwewwwwwwwwwwweww', 'wwwwwwwwweeewwwwwwwwweee', 'ewwwwwwweecceccwwwwweeee', 'cfcwwcfeeebbcbbfwfwecccc', 'bfbwwbfcecbbbbbfwfccbbbb', 'gffccgffcbbbbbgffffbbbbb', 'gffbbgffbbbbbbgffffbbbbb', 'ffffgffffbbbbgffffffbbbg', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllglllllllllllgllll', 'ggggfgggggfgggggfgggggfg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwewwwwwwwwwwweww', 'wwwwwwwwweeewwwwwwwwweee', 'ewwwwwwweecceccwwwwweeee', 'fccwwfceeebbcbfcfwwecccc', 'fbbwwfbcecbbbbfbfwccbbbb', 'ffbcgffbcbbbbgffffbbbbbg', 'ffbbgffbbbbbbgffffbbbbbg', 'fffgffffbbbbgffffffbbbgf', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllglllllllllllgllllll', 'ggfgggggfgggggfgggggfggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwewwwwwwwwwwwewww', 'wwwwwwwweeewwwwwwwwweeew', 'wwwwwwweecceccwwwwweeeee', 'ccwwfceeebbcbfcfwweccccf', 'bbwwfbcecbbbbfbfwccbbbbf', 'fbcgffbcbbbbgffffbbbbbgf', 'fbbgffbbbbbbgffffbbbbbgf', 'ffgffffbbbbgffffffbbbgff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllglllllllllllgllllllll', 'fgggggfgggggfgggggfggggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwewwwwwwwwwwwewww', 'wwwwwwwweeewwwwwwwwweeew', 'wwwwwwweecceccwwwwweeeee', 'ccwfcceeebbcfbfwwwecccfc', 'bbwfbbcecbbbfbfwwccbbbfb', 'bbgffbbcbbbgffffcbbbbgff', 'bbgffbbbbbbgffffbbbbbgff', 'fgffffbbbbgffffffbbbgfff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lglllllllllllgllllllllll', 'ggggfgggggfgggggfgggggfg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwewwwwwwwwwwwewww', 'wwwwwwwweeewwwwwwwwweeew', 'wwwwwwwecceccwwwwwweeeee', 'cefccweebbcfbfwwwwcccfcc', 'befbbcecbbbfbfwwccbbbfbb', 'bgffbbcbbbgffffcbbbbgffb', 'bgffbbbbbbgffffbbbbbgffb', 'gffffbbbbgffffffbbbgffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllllllglllllllllllg', 'ggfgggggfgggggfgggggfggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwewwwwwwwwwwwewww', 'wwwwwwwweeewwwwwwwwweeew', 'wwwwwwwecceccwwwwwweeeee', 'cfwccweebbfbfcwwwwccfccc', 'bfwbbcecbbfbfbwwccbbfbbb', 'gffbbbcbbgffffccbbbgffbb', 'gffbbbbbbgffffbbbbbgffbb', 'ffffbbbbgffffffbbbgffffg', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllllglllllllllllgll', 'fgggggfgggggfgggggfggggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwewwwwwwwwwwwewwww', 'wwwwwwweeewwwwwwwwweeeww', 'wwwwwwecceccwwwwwweeeeew', 'fwccweebbfbfcwwwwccfcccc', 'fwbbcecbbfbfbwwccbbfbbbb', 'ffbbbcbbgffffccbbbgffbbg', 'ffbbbbbbgffffbbbbbgffbbg', 'fffbbbbgffffffbbbgffffgf', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllglllllllllllgllll', 'ggggfgggggfgggggfgggggfg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwewwwwwwwwwwwewwww', 'wwwwwwweeewwwwwwwwweeeww', 'wwwwwwecceccwwwwwweeeeew', 'ewccweebfcfbcwwwwcfccccf', 'ewbbcecbfbfbbwwccbfbbbbf', 'fcbbbcbgffffbccbbgffbbgf', 'fbbbbbbgffffbbbbbgffbbgf', 'ffbbbbgffffffbbbgffffgff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllglllllllllllgllllll', 'ggfgggggfgggggfgggggfggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwewwwwwwwwwwwewwww', 'wwwwwwweeewwwwwwwwweeeww', 'wwwwwwcceccwwwwwwweeeeew', 'eccwwebfcfbcewwwcfccccfe', 'ebbcecbfbfbbewccbfbbbbfe', 'cbbbcbgffffbccbbgffbbgff', 'bbbbbbgffffbbbbbgffbbgff', 'fbbbbgffffffbbbgffffgfff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllglllllllllllgllllllll', 'fgggggfgggggfgggggfggggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwewwwwwwwwwwwewwww', 'wwwwwwweeewwwwwwwwweeeww', 'wwwwwwcceccwwwwwwweeeeew', 'eccwwefbfbbcewwwfccccfce', 'ebbcecfbfbbbewccfbbbbfbe', 'cbbbcgffffbbccbgffbbgffc', 'bbbbbgffffbbbbbgffbbgffb', 'bbbbgffffffbbbgffffgffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lglllllllllllgllllllllll', 'ggggfgggggfgggggfgggggfg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwewwwwwwwwwwwewwwww', 'wwwwwweeewwwwwwwwweeewww', 'wwwwwcceccwwwwwwweeeeeww', 'ccwwefbfbbcewwwfccccfcee', 'bbcecfbfbbbewccfbbbbfbee', 'bbbcgffffbbccbgffbbgffcc', 'bbbbgffffbbbbbgffbbgffbb', 'bbbgffffffbbbgffffgffffb', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllllllglllllllllllg', 'ggfgggggfgggggfgggggfggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwewwwwwwwwwwwewwwww', 'wwwwwweeewwwwwwwwweeewww', 'wwwwwcceccwwwwwwweeeeeww', 'ccwwfbfcbbcewwfccccfccee', 'bbcefbfbbbbewcfbbbbfbbee', 'bbbgffffbbbccgffbbgffbcc', 'bbbgffffbbbbbgffbbgffbbb', 'bbgffffffbbbgffffgffffbb', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllllglllllllllllgll', 'fgggggfgggggfgggggfggggg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwewwwwwwwwwwwewwwww', 'wwwwwweeewwwwwwwwweeewww', 'wwwwcceccewwwwwwweeeeeww', 'cwwfbfcbbceewfccccfcceec', 'bcwfbfbbbbeecfbbbbfbbeeb', 'bbgffffbbbccgffbbgffbccb', 'bbgffffbbbbbgffbbgffbbbb', 'bgffffffbbbgffffgffffbbb', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllllglllllllllllgllll', 'ggggfgggggfgggggfgggggfg', 'gggggggggggggggggggggggg'],
    ['wwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwewwwwwwwwwwwewwwww', 'wwwwwweeewwwwwwwwweeewww', 'wwwwcceccewwwwwwweeeeeww', 'cwfwfbcbbceefwcccfccceec', 'bcfcfbbbbbeefcbbbfbbbeeb', 'bgffffbbbbcgffbbgffbbccb', 'bgffffbbbbbgffbbgffbbbbb', 'gffffffbbbgffffgffffbbbb', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'ffffffffffffffffffffffff', 'lllllglllllllllllgllllll', 'ggfgggggfgggggfgggggfggg', 'gggggggggggggggggggggggg'],
  ]"
/>

Guidelines:

- **Halve the speed** for each step back: 1×, 0.5×, 0.25×, 0.125× is a simple, believable set.
- The sky is often completely **static** (0×), or moves very slowly for drifting clouds.
- A **foreground** layer in front of the gameplay moves **faster** than 1× and should be sparse,
  dark and never cover important action.
- Speeds that are too similar flatten the effect; speeds that are too different feel nauseating.

::: warning Pixel snapping and jitter
A layer that moves 0.25 px per frame cannot be drawn at a quarter pixel. Engines either round
the position (the layer moves 1 px every 4 frames, which can look jittery at slow speeds) or
render it at a higher resolution, which breaks the pixel grid. Most pixel art games **snap every
layer to whole pixels**, and accept slight stepping on far layers, because it keeps pixels crisp.
You will set this up in [Crisp on every screen](/modules/13-workflow/02-scaling-for-screens).
:::

## Readability first

A background is decoration. If it makes the game harder to read, it is too strong. Before you
call a background done, place a character and some platforms on it and check:

- Can you instantly tell **what is solid** (walkable) and what is background?
- Does the character **pop** in every part of the background?
- Does anything in the background **look like** an enemy, a pickup or a platform when it is not?

If any answer is wrong, lower the contrast or saturation of the background layers, not of the
gameplay layer.

::: tip 🎮 In real games
Background layers are rarely tile-based in modern pixel games. They are often single wide images
(for example 320×180 px repeated horizontally) drawn like a painting, while the gameplay layer
uses tiles. Some games also tint all background layers with a color overlay to change the time of
day, which only works if the layers were painted with clear value steps.
:::

## 🎬 Watch (optional)

<VideoEmbed id="7_qw0tWR3yk" title="How to make Parallax Backgrounds (Pixel Art Tutorial)" author="Pixel Overload" />

## Try it

Paint a 32×24 background with at least four layers, back to front: sky, far mountains, middle
hills, near trees or buildings. Then add a ground strip at the bottom.

1. Pick a sky color. Paint far mountains just a little darker (or lighter) than the sky.
2. Paint each nearer layer a step further from the sky value and a bit more saturated.
3. Add the ground with the strongest contrast.
4. Squint. Can you see four clean bands? Fix any layer that pops out of order.

<PixelEditor :width="32" :height="24" palette="craft16" id="m10-l04-layers" title="Layered background" />

## Common pitfalls

::: warning Every layer at full contrast
Dark outlines and saturated colors on far mountains pull them forward and fight the gameplay.
Fade them toward the sky.
:::

::: warning Layers with the same value
Two neighboring layers with the same value merge into one shape. Keep a clear value step between
them.
:::

::: warning Seams in scrolling layers
A layer that does not tile horizontally shows a hard cut every time it repeats. Test each layer
side by side with itself.
:::

::: warning Busy backgrounds behind gameplay
Lots of small high-contrast details right behind the play area make enemies and platforms hard
to see. Simplify where the action happens.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which layer should scroll slowest?', options: ['The ground', 'The foreground grass', 'The near trees', 'The farthest mountains (or the sky)'], answer: 3, explain: 'Distant things move least as the camera moves, so far layers get the smallest speed factors.' },
  { q: 'How does atmospheric perspective change far objects?', options: ['They get closer to the sky color: lower contrast, less saturated', 'They get darker outlines', 'They get more saturated', 'They get more detail'], answer: 0, explain: 'Air scatters light, so distance pushes colors toward the atmosphere color and lowers contrast.' },
  { q: 'Which layer should have the strongest contrast?', options: ['The sky', 'The far mountains', 'The gameplay layer where the player acts', 'All layers equally'], answer: 2, explain: 'Contrast attracts attention; the playable layer and characters need it most.' },
  { q: 'With speed factors 1×, 0.5× and 0.25×, how far does the 0.25× layer move when the camera moves 16 px?', options: ['16 px', '4 px', '8 px', '0 px'], answer: 1, explain: '16 × 0.25 = 4 pixels.' },
]" />

## Key takeaways

- Build backgrounds from **layers painted back to front**: sky, far, middle, near, gameplay, foreground.
- **Atmospheric perspective**: farther = closer to the sky value, less saturated, lower contrast, less detail.
- **Parallax**: each layer scrolls at a fraction of the camera speed; halving per layer works well.
- Every scrolling layer must **tile horizontally** without seams.
- The **gameplay layer** keeps the strongest contrast; backgrounds never compete with it.
