# Composition & scene lighting

> After this lesson you can arrange a pixel-art scene so the eye goes where you want it: a clear
> focal point, a frame, three strong value groups and one consistent light source.

## Why it matters

You have drawn great sprites and tiles. You put them together into a scene, and it looks busy:
everything is equally detailed, equally bright and equally important, so nothing is. The viewer's
eye wanders and gives up.

Composition is the art of **deciding what matters most** and arranging everything else to support
it. In pixel art this is even more important than in painting, because the canvas is small and
every pixel of contrast pulls the eye. The tools are simple: placement, framing, value and light.

## The focal point

Every scene needs **one** place the eye goes first: the focal point. It might be a character, a
door, a glowing crystal or a lit window. The eye is pulled by:

- **the strongest contrast** (lightest light next to darkest dark),
- **the warmest or most saturated color** in a cool or muted scene,
- **detail** in an otherwise simple area,
- **faces and figures**, which humans always look at,
- **lines** that point toward it (paths, rivers, roof edges).

The trick is to give the focal point **all** of these and take them away from everything else.

<div class="pixel-row">
<PixelArt verdict="good" caption="One warm lit window, on the right third. Everything else is dark and calm. The eye lands on the house." :colors="{ 1: '#0d0b14', 2: '#1c1a2e', 3: '#2f2d4a', 4: '#6f7397', S: '#dfe3ee', G: '#6f7397', F: '#4a4a6e', M: '#2f2d4a', N: '#1c1a2e', T: '#0d0b14', W: '#4a4a6e', D: '#1c1a2e', R: '#0d0b14', L: '#ffd48a', P: '#d9733f', Q: '#a3aac4' }" :rows="[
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
<PixelArt verdict="bad" caption="Big moon and house in the dead centre, plus bright spots scattered everywhere. Where should you look?" :colors="{ 1: '#0d0b14', 2: '#1c1a2e', 3: '#2f2d4a', 4: '#6f7397', S: '#dfe3ee', G: '#6f7397', F: '#4a4a6e', M: '#2f2d4a', N: '#1c1a2e', W: '#4a4a6e', D: '#1c1a2e', R: '#0d0b14', L: '#ffd48a', P: '#d9733f', Q: '#a3aac4' }" :rows="[
  '11111111111111G1G1G1111111111111',
  '1111111111111G1GSG1G111111111111',
  '11111111111111GSSSG1111111111111',
  '1212121212121GSSSSSG121212121212',
  '22222222222222GSSSG2222222222222',
  '2222222222222G2GSG2G222222222222',
  '22222222222222GRR2G2222222222222',
  '23232323232323RRRR23232323232323',
  '3333333333333RRRRRR3333333333333',
  '33333333333FRRRRRRRR333333FFF333',
  '434343F343FFFQWWWDD343434FFFFF4F',
  '44444FFFFFFFFQLLWDD44444FFFFFFFF',
  'F444FFFFFFFFFWLLWDDFFF44FFLLFFFF',
  'FF4FFFFFFMMMMWWWWDDFFFFFFFFFFFFF',
  'FFFFFMMMMMMMPMPMPMPFFFFFFFFFFFFF',
  'FFMLLMMMMMMMMPMPMPMMMFFFFFFFFFFF',
  'MMMMMMMMMMMMMMPMPMMMMMMMLLFFFFMM',
  'MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM',
  'MMMMMMMMLLMMMMMMMMMMMMMMMMMMMMMM',
  'MMMMMMMMMMMMMNNNNNNNMMMMMMMMLLMM',
  'NNMMMMMMMNNNNNNNNNNLLNNMMMMMMMNN',
  'NNNNNLLNNNNNNNNNNNNNNNNNNNNNNNNN',
  'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN',
  'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN',
]" />
</div>

### Placement: avoid the dead centre

A focal point in the exact centre feels static, like a passport photo. Placing it roughly on a
**third** (one third or two thirds across, one third or two thirds down) usually feels more alive.
This is the "rule of thirds": not a law, but a reliable starting point. Symmetrical, centred
compositions are a deliberate choice for calm, formal or iconic images (a title screen logo, a
throne room).

Also keep the focal point **away from the edges**. Something important touching the border of the
canvas pulls the eye out of the picture.

## Framing

A frame is a darker or simpler shape near the edges that surrounds the focal area: tree trunks,
an archway, a window, overhanging leaves, the walls of a cave. It does two things: it **pushes the
eye back toward the centre**, and it adds a **foreground layer**, which instantly adds depth.

<div class="pixel-row">
<PixelArt caption="Without a frame: the scene is open; the eye can drift off the sides." :colors="{ 1: '#0d0b14', 2: '#1c1a2e', 3: '#2f2d4a', 4: '#6f7397', S: '#dfe3ee', G: '#6f7397', F: '#4a4a6e', M: '#2f2d4a', N: '#1c1a2e', W: '#4a4a6e', D: '#1c1a2e', R: '#0d0b14', L: '#ffd48a', P: '#d9733f', Q: '#a3aac4' }" :rows="[
  '11111111111111111111111111111111',
  '11111111111111111111111G1G111111',
  '1111111111111111111111G1G1G11111',
  '121212121212121212121G1SSS1G1212',
  '2222222222222222222222GSSSG22222',
  '222222222222222222222G2SSS2G2222',
  '2222222222222222222222G2G2G22222',
  '23232323232323232323232G2G232323',
  '333333333333333333333RR333333333',
  '33333333333FFF333333RRRR33FFF333',
  '434343F343FFFFF3434RRRRRRFFFFF4F',
  '44444FFFFFFFFFF444RRRRRRRRFFFFFF',
  'F444FFFFFFFFFFFFFFFQWWWDDFFFFFFF',
  'FF4FFFFFFMMMMMFFFFFQLLWDDFFFFFFF',
  'FFFFFMMMMMMMMMMMMMFWLLWDDFFFFFFF',
  'FFMMMMMMMMMMMMMMMMMWWWWDDFFFFFFF',
  'MMMMMMMMMMMMMMMMMMPMPMPMPFFFFFMM',
  'MMMMMMMMMMMMMMMMMMMPMPMPMMMMMMMM',
  'MMMMMMMMMMMMMMMMMMMMPMPMMMMMMMMM',
  'MMMMMMMMMMMMMNNNNNNNMMMMMMMMMMMM',
  'NNMMMMMMMNNNNNNNNNNNNNNMMMMMMMNN',
  'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN',
  'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN',
  'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN',
]" />
<PixelArt caption="Framed by two dark trees at the edges: the eye stays inside and the house feels further away." :colors="{ 1: '#0d0b14', 2: '#1c1a2e', 3: '#2f2d4a', 4: '#6f7397', S: '#dfe3ee', G: '#6f7397', F: '#4a4a6e', M: '#2f2d4a', N: '#1c1a2e', T: '#0d0b14', W: '#4a4a6e', D: '#1c1a2e', R: '#0d0b14', L: '#ffd48a', P: '#d9733f', Q: '#a3aac4' }" :rows="[
  '11111111111111111111111111111111',
  '11111111111111111111111G1G111111',
  '1111111111111111111111G1G1G11111',
  '121212121212121212121G1SSS1G1212',
  '2222222222222222222222GSSSG22222',
  'TT2222222222222222222G2SSS2G2222',
  'TT22222222222222222222G2G2G22222',
  'TTT32323232323232323232G2G232323',
  'TTT333333333333333333RR3333333TT',
  'TTTT3333333FFF333333RRRR33FFF3TT',
  'TTTT43F343FFFFF3434RRRRRRFFFFTTT',
  'TTTT4FFFFFFFFFF444RRRRRRRRFFFTTT',
  'TTTTFFFFFFFFFFFFFFFQWWWDDFFFFTTT',
  'TTTTFFFFFMMMMMFFFFFQLLWDDFFFFTTT',
  'TTTTFMMMMMMMMMMMMMFWLLWDDFFFFTTT',
  'TTTTMMMMMMMMMMMMMMMWWWWDDFFFFTTT',
  'TTTTMMMMMMMMMMMMMMPMPMPMPFFFFTTT',
  'TTTTMMMMMMMMMMMMMMMPMPMPMMMMMTTT',
  'TTTTMMMMMMMMMMMMMMMMPMPMMMMMMTTT',
  'TTTTMMMMMMMMMNNNNNNNMMMMMMMMMTTT',
  'TTTTMMMMMNNNNNNNNNNNNNNMMMMMMTTT',
  'TTTTNNNNNNNNNNNNNNNNNNNNNNNNNTTT',
  'TTTTNNNNNNNNNNNNNNNNNNNNNNNNNTTT',
  'TTTTNNNNNNNNNNNNNNNNNNNNNNNNNTTT',
]" />
</div>

Frames work best when they are **dark, simple and low in detail**. A detailed frame competes with
the focal point. In games, foreground framing elements are often drawn as plain silhouettes on a
separate parallax layer.

## Value grouping

Here is the most important idea in this lesson. Squint at any strong scene and you will see that
it is made of **a few big areas of similar value** (light, middle, dark), not of thousands of
small light and dark specks. This is **value grouping**.

A classic landscape uses three groups:

1. **Light**: the sky (the light source is there).
2. **Middle**: the middle ground and distant hills.
3. **Dark**: the foreground.

The focal point then breaks the pattern: a light accent inside a dark group, or a dark accent in
a light one.

<div class="pixel-row">
<PixelArt verdict="good" caption="The same scene in greys: three clean value groups plus one light accent, the window." :colors="{ 1: '#4a4a4a', 2: '#4a4a4a', 3: '#808080', 4: '#b6b6b6', S: '#eeeeee', G: '#b6b6b6', F: '#808080', M: '#4a4a4a', N: '#111111', T: '#111111', W: '#4a4a4a', D: '#111111', R: '#111111', L: '#eeeeee', P: '#808080', Q: '#808080' }" :rows="[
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
<PixelArt verdict="bad" caption="Light and dark specks sprinkled through every plane: the groups dissolve into noise." :colors="{ 1: '#4a4a4a', 2: '#4a4a4a', 3: '#808080', 4: '#b6b6b6', S: '#eeeeee', G: '#b6b6b6', F: '#808080', M: '#4a4a4a', N: '#111111', T: '#111111', W: '#4a4a4a', D: '#111111', R: '#111111', L: '#eeeeee', P: '#808080', Q: '#808080' }" :rows="[
  'F1111F1111F1111F1111F1111F1111F1',
  '1F1111F11G1F1111F1111F1111F1111F',
  '11F1111FG1G1F1111F1111F1111F1111',
  '121M121GSSSG1M1212F2121M1212F212',
  '2222M2G2SSS2G2M2222M2222M2222M22',
  'MT222M2GSSSG222M2222M2222M2222M2',
  'TM2222M2G2GM2222M2222M2222M2222M',
  'TTM3232N2G23M3232N2323M3232N2323',
  'TTTN3333N3333N3333N333RR3333N3TT',
  'TTTTN3333N3FFFN3333N3RRRR3FFFNTT',
  'MTTT4NF343TFFFFN4343RRRRRRFFFTMT',
  'TMTT4FTFFFFTFFF4444RRRRRRRRFFTTM',
  'TTMTFFFTFFFFTFFFFTFFQWWWDDFTFTTT',
  'TTTMFFFFTMMMM4FFFFTFQLLWDDFFTTTT',
  'TTTTTMMMM4MMMM4MMMFTWLLWDDFFFMTT',
  'MTTTM4MMMM4MMMM4MMMMWWWWDDFFFTMT',
  'TMTTMM4MMMM4MMMM4MPMP4PMPFTFFTTM',
  'TTMTMMM4MMMM4MMMM4MPMP4PMMM4MTTT',
  'TTTMMMMM4MMMM4MMMM4MPMP4MMMM4TTT',
  'TTTT4MMMM4MMMNFNNNNFMMMM4MMMMMTT',
  'MTTTM4MMMNFNNNNFNNNNFNNMM4MMMTMT',
  'TMTTNNFNNNNFNNNNFNNNNFNNNNFNNTTM',
  'TTMTNNNFNNNNFNNNNFNNNNFNNNNFNTTT',
  'TTTMNNNNFNNNNFNNNNFNNNNFNNNNFTTT',
]" />
</div>

::: tip 🔍 Zoom out
The **squint test**: look at your scene at 1× and half-close your eyes, or convert it to greys.
Detail and hue disappear; only value groups remain. If you cannot see three or four big shapes and
a clear focal accent, fix the values before touching anything else. Many editors can show a
greyscale preview (in Aseprite, a grey palette swap or a Saturation adjustment works well).
:::

Practical value rules:

- **Small details stay inside their group.** A brick texture on a dark wall uses two dark values,
  not a dark and a light.
- **Save your extremes.** Pure white and pure black (or your lightest and darkest palette colors)
  belong to the focal point and the frame.
- **Characters must read against the background.** A dark-outlined character with mid-value
  colors works on a light or dark backdrop; test both.

## One light source

A scene feels real when everything in it agrees about **where the light comes from**. Choose the
light source before you shade anything: the sun, the moon, a torch, a window. Then for every
object:

- the side facing the light is lighter,
- the side facing away is darker,
- cast shadows fall away from the light, all in the same direction.

<div class="pixel-row">
<PixelArt verdict="good" caption="Sun top-left: both blocks are lit on the left and cast shadows to the right." :colors="{ x: '#3a1f2b', y: '#ffd48a', e: '#1f3b2f', f: '#2f6145', g: '#4e8a52', h: '#8a5a44', j: '#d8a982' }" :rows="[
  'yyyggggggggggggggggggggggggg',
  'yyyfffffffffffffffffffffffff',
  'yyyffxxxxxxxfffffxxxxxxxffff',
  'fffffxyyyyyxfffffxyyyyyxffff',
  'fffffxyyyyyxfffffxyyyyyxffff',
  'fffffxjjjhhxeeeffxjjjhhxeeef',
  'fffffxjjjhhxeeeffxjjjhhxeeef',
  'fffffxjjjhhxeeeffxjjjhhxeeef',
  'fffffxjjjhhxeeeffxjjjhhxeeef',
  'fffffxjjjhhxeeeffxjjjhhxeeef',
  'fffffxjjjhhxeeeffxjjjhhxeeef',
  'fffffxxxxxxxeeeffxxxxxxxeeef',
  'ffffffffffffffffffffffffffff',
  'ffffffffffffffffffffffffffff',
]" />
<PixelArt verdict="bad" caption="The second block is lit from the right and casts its shadow left. Two suns?" :colors="{ x: '#3a1f2b', y: '#ffd48a', e: '#1f3b2f', f: '#2f6145', g: '#4e8a52', h: '#8a5a44', j: '#d8a982' }" :rows="[
  'yyyggggggggggggggggggggggggg',
  'yyyfffffffffffffffffffffffff',
  'yyyffxxxxxxxfffffxxxxxxxffff',
  'fffffxyyyyyxfffffxyyyyyxffff',
  'fffffxyyyyyxfffffxyyyyyxffff',
  'fffffxjjjhhxeeeeexhhhjjxffff',
  'fffffxjjjhhxeeeeexhhhjjxffff',
  'fffffxjjjhhxeeeeexhhhjjxffff',
  'fffffxjjjhhxeeeeexhhhjjxffff',
  'fffffxjjjhhxeeeeexhhhjjxffff',
  'fffffxjjjhhxeeeeexhhhjjxffff',
  'fffffxxxxxxxeeeeexxxxxxxffff',
  'ffffffffffffffffffffffffffff',
  'ffffffffffffffffffffffffffff',
]" />
</div>

### Local light sources

Night scenes and interiors often have a **local** light, like a lamp, a fire or a window, in
addition to the ambient light from the sky. Local lights:

- are **warmer** (yellow, orange) in a cool scene, or cooler in a warm one,
- **fall off** quickly: a pool of light around the source, fading with dithering or a short ramp,
- light only the sides of objects that **face them**, which can be opposite to the main light.

A local light is the perfect focal point: it is bright, warm and naturally surrounded by darkness.

::: tip 🎮 In real games
Many pixel-art games bake a soft vignette (slightly darker corners) into backgrounds, or place
dark foreground silhouettes at the edges of the screen. Both are framing devices that keep the
player's eye near the centre, where the action is.
:::

## A simple composition recipe

When you start a scene, work from big to small:

1. **Thumbnail** the scene at a tiny size (for example 32×24) using only three or four values.
2. Decide the **focal point** and put it on a third.
3. Block in **value groups**: sky, middle, foreground.
4. Add a **frame** at the edges if it helps.
5. Pick the **light source** and shade the big shapes.
6. Only now add **detail**, mostly near the focal point.
7. **Squint test** at 1× and in greys.

## ▶ Walkthrough

<PixelPlayer
  title="Composing a night scene"
  :colors="{ 1: '#0d0b14', 2: '#1c1a2e', 3: '#2f2d4a', 4: '#6f7397', S: '#dfe3ee', G: '#6f7397', F: '#4a4a6e', M: '#2f2d4a', N: '#1c1a2e', T: '#0d0b14', W: '#4a4a6e', D: '#1c1a2e', R: '#0d0b14', L: '#ffd48a', P: '#d9733f', Q: '#a3aac4' }"
  :steps="[
    { label: 'Sky', say: 'A scene is built from big to small. First the sky in four bands, darkest at the top. The moon sits in the upper left third, out of the way.', rows: [
      '11111111111111111111111111111111',
      '111111111G1111111111111111111111',
      '11111111G1G111111111111111111111',
      '1212121GSSSG12121212121212121212',
      '222222G2SSS2G2222222222222222222',
      '2222222GSSSG22222222222222222222',
      '22222222G2G222222222222222222222',
      '232323232G2323232323232323232323',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
      '43434343434343434343434343434343',
      '44444444444444444444444444444444',
      '44444444444444444444444444444444',
      '44444444444444444444444444444444',
      '44444444444444444444444444444444',
      '44444444444444444444444444444444',
      '44444444444444444444444444444444',
      '44444444444444444444444444444444',
      '44444444444444444444444444444444',
      '44444444444444444444444444444444',
      '44444444444444444444444444444444',
      '44444444444444444444444444444444',
      '44444444444444444444444444444444',
      '44444444444444444444444444444444',
    ] },
    { label: 'Far hills', say: 'Far hills, only a little darker than the sky near the horizon. Distant things have low contrast.', rows: [
      '11111111111111111111111111111111',
      '111111111G1111111111111111111111',
      '11111111G1G111111111111111111111',
      '1212121GSSSG12121212121212121212',
      '222222G2SSS2G2222222222222222222',
      '2222222GSSSG22222222222222222222',
      '22222222G2G222222222222222222222',
      '232323232G2323232323232323232323',
      '33333333333333333333333333333333',
      '33333333333FFF333333333333FFF333',
      '434343F343FFFFF3434343434FFFFF4F',
      '44444FFFFFFFFFF444444444FFFFFFFF',
      'F444FFFFFFFFFFFFFFFFFF44FFFFFFFF',
      'FF4FFFFFFFFFFFFFFFFFFFFFFFFFFFFF',
      'FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF',
      'FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF',
      'FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF',
      'FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF',
      'FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF',
      'FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF',
      'FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF',
      'FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF',
      'FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF',
      'FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF',
    ] },
    { label: 'Middle ground', say: 'The middle ground is darker. Each plane is one value group: a large, simple shape in one color.', rows: [
      '11111111111111111111111111111111',
      '111111111G1111111111111111111111',
      '11111111G1G111111111111111111111',
      '1212121GSSSG12121212121212121212',
      '222222G2SSS2G2222222222222222222',
      '2222222GSSSG22222222222222222222',
      '22222222G2G222222222222222222222',
      '232323232G2323232323232323232323',
      '33333333333333333333333333333333',
      '33333333333FFF333333333333FFF333',
      '434343F343FFFFF3434343434FFFFF4F',
      '44444FFFFFFFFFF444444444FFFFFFFF',
      'F444FFFFFFFFFFFFFFFFFF44FFFFFFFF',
      'FF4FFFFFFMMMMMFFFFFFFFFFFFFFFFFF',
      'FFFFFMMMMMMMMMMMMMFFFFFFFFFFFFFF',
      'FFMMMMMMMMMMMMMMMMMMMFFFFFFFFFFF',
      'MMMMMMMMMMMMMMMMMMMMMMMMFFFFFFMM',
      'MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM',
      'MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM',
      'MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM',
      'MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM',
      'MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM',
      'MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM',
      'MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM',
    ] },
    { label: 'Foreground', say: 'The foreground is the darkest plane. Light sky, middle hills, dark ground: three clear value groups.', rows: [
      '11111111111111111111111111111111',
      '111111111G1111111111111111111111',
      '11111111G1G111111111111111111111',
      '1212121GSSSG12121212121212121212',
      '222222G2SSS2G2222222222222222222',
      '2222222GSSSG22222222222222222222',
      '22222222G2G222222222222222222222',
      '232323232G2323232323232323232323',
      '33333333333333333333333333333333',
      '33333333333FFF333333333333FFF333',
      '434343F343FFFFF3434343434FFFFF4F',
      '44444FFFFFFFFFF444444444FFFFFFFF',
      'F444FFFFFFFFFFFFFFFFFF44FFFFFFFF',
      'FF4FFFFFFMMMMMFFFFFFFFFFFFFFFFFF',
      'FFFFFMMMMMMMMMMMMMFFFFFFFFFFFFFF',
      'FFMMMMMMMMMMMMMMMMMMMFFFFFFFFFFF',
      'MMMMMMMMMMMMMMMMMMMMMMMMFFFFFFMM',
      'MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM',
      'MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM',
      'MMMMMMMMMMMMMNNNNNNNMMMMMMMMMMMM',
      'NNMMMMMMMNNNNNNNNNNNNNNMMMMMMMNN',
      'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN',
      'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN',
      'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN',
    ] },
    { label: 'The house', say: 'The house goes roughly on the right third line, not in the centre. Its shadow side faces away from the moon.', rows: [
      '11111111111111111111111111111111',
      '111111111G1111111111111111111111',
      '11111111G1G111111111111111111111',
      '1212121GSSSG12121212121212121212',
      '222222G2SSS2G2222222222222222222',
      '2222222GSSSG22222222222222222222',
      '22222222G2G222222222222222222222',
      '232323232G2323232323232323232323',
      '3333333333333333333333RR33333333',
      '33333333333FFF3333333RRRR3FFF333',
      '434343F343FFFFF34343RRRRRRFFFF4F',
      '44444FFFFFFFFFF4444RRRRRRRRFFFFF',
      'F444FFFFFFFFFFFFFFFFWWWWDDFFFFFF',
      'FF4FFFFFFMMMMMFFFFFFWWWWDDFFFFFF',
      'FFFFFMMMMMMMMMMMMMFFWWWWDDFFFFFF',
      'FFMMMMMMMMMMMMMMMMMMWWWWDDFFFFFF',
      'MMMMMMMMMMMMMMMMMMMMMMMMFFFFFFMM',
      'MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM',
      'MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM',
      'MMMMMMMMMMMMMNNNNNNNMMMMMMMMMMMM',
      'NNMMMMMMMNNNNNNNNNNNNNNMMMMMMMNN',
      'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN',
      'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN',
      'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN',
    ] },
    { label: 'Focal light', say: 'One lit window. It is the brightest, warmest spot in the picture, so the eye goes there first. This is the focal point.', rows: [
      '11111111111111111111111111111111',
      '111111111G1111111111111111111111',
      '11111111G1G111111111111111111111',
      '1212121GSSSG12121212121212121212',
      '222222G2SSS2G2222222222222222222',
      '2222222GSSSG22222222222222222222',
      '22222222G2G222222222222222222222',
      '232323232G2323232323232323232323',
      '3333333333333333333333RR33333333',
      '33333333333FFF3333333RRRR3FFF333',
      '434343F343FFFFF34343RRRRRRFFFF4F',
      '44444FFFFFFFFFF4444RRRRRRRRFFFFF',
      'F444FFFFFFFFFFFFFFFFWWWWDDFFFFFF',
      'FF4FFFFFFMMMMMFFFFFFWLLWDDFFFFFF',
      'FFFFFMMMMMMMMMMMMMFFWLLWDDFFFFFF',
      'FFMMMMMMMMMMMMMMMMMMWWWWDDFFFFFF',
      'MMMMMMMMMMMMMMMMMMMMMMMMFFFFFFMM',
      'MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM',
      'MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM',
      'MMMMMMMMMMMMMNNNNNNNMMMMMMMMMMMM',
      'NNMMMMMMMNNNNNNNNNNNNNNMMMMMMMNN',
      'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN',
      'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN',
      'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN',
    ] },
    { label: 'Light pool and rim', say: 'Warm light spills onto the ground below the window in a dithered pool, and the moonlit edge of the house gets a cool rim.', rows: [
      '11111111111111111111111111111111',
      '111111111G1111111111111111111111',
      '11111111G1G111111111111111111111',
      '1212121GSSSG12121212121212121212',
      '222222G2SSS2G2222222222222222222',
      '2222222GSSSG22222222222222222222',
      '22222222G2G222222222222222222222',
      '232323232G2323232323232323232323',
      '3333333333333333333333RR33333333',
      '33333333333FFF3333333RRRR3FFF333',
      '434343F343FFFFF34343RRRRRRFFFF4F',
      '44444FFFFFFFFFF4444RRRRRRRRFFFFF',
      'F444FFFFFFFFFFFFFFFFQWWWDDFFFFFF',
      'FF4FFFFFFMMMMMFFFFFFQLLWDDFFFFFF',
      'FFFFFMMMMMMMMMMMMMFFWLLWDDFFFFFF',
      'FFMMMMMMMMMMMMMMMMMMWWWWDDFFFFFF',
      'MMMMMMMMMMMMMMMMMMPMPMPMPFFFFFMM',
      'MMMMMMMMMMMMMMMMMMMPMPMPMMMMMMMM',
      'MMMMMMMMMMMMMMMMMMMMPMPMMMMMMMMM',
      'MMMMMMMMMMMMMNNNNNNNMMMMMMMMMMMM',
      'NNMMMMMMMNNNNNNNNNNNNNNMMMMMMMNN',
      'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN',
      'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN',
      'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN',
    ] },
    { label: 'Frame it', say: 'Dark trees at both edges frame the scene and push the eye back toward the middle. They are the darkest value, so they stay in the background of our attention.', rows: [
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
    ] },
    { label: 'Squint test', say: 'Squint at the small preview. You should see three big value groups and one bright warm spot. If anything else catches your eye first, tone it down.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="E93xbEKFY1E" title="How to Draw Pixel Art Backgrounds" author="Pixel Vix" />

## Try it

Compose a small scene on a 48×32 canvas with the dusk palette:

1. Block in three value groups: light sky, middle ground, dark foreground.
2. Place one focal point (a lit window, a campfire, a glowing crystal) on a third.
3. Add a dark frame on at least one side.
4. Decide where the main light comes from and make every object agree.
5. Do the squint test. Does the eye go to your focal point first?

<PixelEditor :width="48" :height="32" palette="dusk24" id="m12-l03-scene" title="Composition study" />

## Common pitfalls

::: warning Everything is detailed
Detail attracts attention. Spread evenly, it becomes noise. Concentrate detail near the focal point.
:::

::: warning Several focal points
Two equally bright, equally saturated spots split the viewer's attention. Demote one.
:::

::: warning Values chosen color by color
Picking pretty colors without checking their value leads to scenes with no structure. Check in
greys.
:::

::: warning Inconsistent shadows
Shadows that fall in different directions break the scene faster than any other lighting error.
:::

## Quiz

<Quiz :questions="[
  { q: 'What pulls the eye most strongly to a focal point?', options: ['Being in the exact centre', 'The strongest contrast and warmest color in the scene', 'A thick outline', 'Being at the edge of the canvas'], answer: 1, explain: 'Contrast, saturation and detail attract the eye. Give them to the focal point and take them from the rest.' },
  { q: 'What does a dark frame at the edges of a scene do?', options: ['Makes the scene look smaller', 'Hides mistakes', 'Pushes the eye back toward the centre and adds a foreground layer', 'Replaces the need for a focal point'], answer: 2, explain: 'Framing keeps attention inside the picture and adds depth.' },
  { q: 'What is value grouping?', options: ['Organising a scene into a few large areas of similar lightness', 'Using one value for everything', 'Sorting palette colors by hue', 'Dithering between all values'], answer: 0, explain: 'Strong scenes read as a few big light, middle and dark shapes when you squint.' },
  { q: 'In a scene lit by the sun from the top-left, where do cast shadows fall?', options: ['Toward the top-left', 'In random directions', 'Directly under every object only', 'Toward the bottom-right'], answer: 3, explain: 'Shadows fall away from the light, all in the same direction.' },
]" />

## Key takeaways

- Every scene needs **one focal point**; give it the most contrast, warmth and detail.
- Place the focal point **off-centre** (thirds) and away from the edges.
- **Frame** the scene with dark, simple shapes to hold the eye and add depth.
- Build scenes from **three or four value groups**; check with the **squint test**.
- Choose **one light source**; local lights are warm, fall off quickly and make great focal points.
