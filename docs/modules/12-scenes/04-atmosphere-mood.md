# Atmosphere, depth & mood

> After this lesson you can make a scene feel deep with atmospheric perspective, use warm and cool
> color temperature for light and shadow, and change the time of day or the mood of a scene by
> swapping its palette.

## Why it matters

Two scenes can have the same composition, the same objects and the same pixels, yet one feels like
a sunny morning and the other like a haunted night. The difference is **atmosphere**: how air,
light and color behave across the whole picture.

Atmosphere is also how small pixel scenes get their sense of **depth**. You cannot rely on
perspective lines or detail in a 32-pixel-tall landscape, but you can make far things pale and
near things strong, and the viewer's brain fills in kilometres of distance.

## Atmospheric perspective

Look at real mountains on a clear day: the near ridge is dark and green, the next one bluish, the
farthest almost the color of the sky. The air between you and a distant object scatters light, so
with distance things become:

- **lighter** (closer to the sky value),
- **lower in contrast** (lights and darks squeeze together),
- **less saturated and bluer** (or tinted toward the sky color at sunset),
- **simpler** (no visible detail).

<div class="pixel-row">
<PixelArt verdict="good" caption="Far range pale and close to the sky, each nearer range darker and bluer, mist in the valleys, a dark foreground." :colors="{ 1: '#4fa3c7', 2: '#9ad7e6', 3: '#dfe3ee', A: '#a3aac4', B: '#6f7397', C: '#2a6f97', D: '#163a5c', H: '#dfe3ee', S: '#ffd48a', G: '#dfe3ee' }" :rows="[
  '11111111111111111111G1G1G1111111',
  '1111111111111111111G1GSG1G111111',
  '11111111111111111111GSSSG1111111',
  '1111111111111111111GSSSSSG111111',
  '111AAAA1111111111111GSSSG1111111',
  '22AAAAAA22222222222GAAAA2G222222',
  '2AAAAAAAA2222222222AAAAAAA222222',
  'AAAHAHAAAA2B222222AAAAAAAAAAAAAA',
  'BAHAHAHAAABBB2323AAAHABBBBAAAAAA',
  'BBAHAHAHABBBBBAAAAAHAHBBBBBAAAAA',
  'BBHAAAAABBBBBBBAAAHAHBBBBBBBHAHA',
  'BBBAAAAABBBBBBBBAHAHBBBBBBBBBHAH',
  'BBBBAAABBBBBBCCBHAHABBCCCBBBBBHA',
  'BBDCCCBBBBBBCCCCBHABBBCCCCBBBBBC',
  'CCDCCCCBBBBCCCCCCBBBBCCCCCBBDBBC',
  'CDDDCDCCCCCCCCCCCHBHCCCCCCCHDHCC',
  'CDDDCDCCCCCCCCCCCCCCCCCCCCCDDDDC',
  'DDDDDDDCCCCCCCCCCCCCCCCCCCCDDDDC',
  'DDDDDDDCCCCCCCCCCCCCCCCCCCDDDDDD',
  'DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD',
]" />
<PixelArt verdict="bad" caption="Every range in similar strong greens: the far mountains jump forward and the scene looks flat." :colors="{ 1: '#4fa3c7', 2: '#9ad7e6', 3: '#dfe3ee', A: '#2f6145', B: '#1f3b2f', C: '#2f6145', D: '#1f3b2f', S: '#ffd48a', G: '#dfe3ee' }" :rows="[
  '11111111111111111111G1G1G1111111',
  '1111111111111111111G1GSG1G111111',
  '11111111111111111111GSSSG1111111',
  '1111111111111111111GSSSSSG111111',
  '111AAAA1111111111111GSSSG1111111',
  '22AAAAAA22222222222GAAAA2G222222',
  '2AAAAAAAA2222222222AAAAAAA222222',
  'AAAAAAAAAA2B222222AAAAAAAAAAAAAA',
  'BAAAAAAAAABBB2323AAAAABBBBAAAAAA',
  'BBAAAAAAABBBBBAAAAAAAABBBBBAAAAA',
  'BBAAAAAABBBBBBBAAAAAABBBBBBBAAAA',
  'BBBAAAAABBBBBBBBAAAABBBBBBBBBAAA',
  'BBBBAAABBBBBBCCBAAAABBCCCBBBBBAA',
  'BBDCCCBBBBBBCCCCBAABBBCCCCBBBBBC',
  'CCDCCCCBBBBCCCCCCBBBBCCCCCBBDBBC',
  'CDDDCDCCCCCCCCCCCBBBCCCCCCCBDBCC',
  'CDDDCDCCCCCCCCCCCCCCCCCCCCCDDDDC',
  'DDDDDDDCCCCCCCCCCCCCCCCCCCCDDDDC',
  'DDDDDDDCCCCCCCCCCCCCCCCCCCDDDDDD',
  'DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD',
]" />
</div>

Rules that make it work in pixels:

- **One plane, one value.** Each depth layer gets its own value, stepping from light (far) to dark
  (near). Three to five planes is plenty.
- **Shift hue toward the sky** as things recede. Under a blue sky, far hills go blue; under an
  orange sunset, they go purple-orange.
- **Detail decreases with distance.** Leaves in the foreground, tree shapes in the middle, flat
  silhouettes in the distance.
- **Mist and haze** between layers (a dithered band of the sky color) separate the planes and
  emphasise depth.

::: tip 🎮 In real games
Side-scrolling games split their backgrounds into parallax layers that scroll at different speeds.
Each layer is painted with atmospheric perspective: the slowest, farthest layer is the palest. The
combination of motion and color makes a flat screen feel deep.
:::

## Color temperature: warm light, cool shadow

Light has a color, and shadows are usually the **opposite** temperature. Under warm sunlight,
shadows are filled by the cool blue sky, so they lean blue or purple. Under cool moonlight, a warm
lamp's light looks even warmer by contrast.

This is the same hue-shifting you learned for sprites, applied to a whole scene:

<div class="pixel-row">
<PixelArt verdict="good" caption="Warm orange light, cool purple shadow and a blue cast shadow. The rock glows in the evening sun." :colors="{ Z: '#163a5c', S: '#4a4a6e', M: '#d9733f', L: '#f2a65a', H: '#ffd48a' }" :rows="[
  '................',
  '................',
  '................',
  '.....MMMMSS.....',
  '....HHLLLMMS....',
  '...LLLLLLMMMS...',
  '..MLLLLLLMMMSS..',
  '..MMLLLLMMMMSS..',
  '..MMMMMMMMMSSS..',
  '..SMMMMMMMSSSS..',
  '...SSSMMSSSSS...',
  '....SSSSSSSSZZ..',
  '..ZZZSSSSSSZZZZZ',
  '....ZZZZZZZZZZ..',
]" />
<PixelArt verdict="bad" caption="Shadows are only darker browns and black. Correct values, but the rock looks dirty and lifeless." :colors="{ Z: '#0d0b14', S: '#3a1f2b', M: '#8a5a44', L: '#d8a982', H: '#dfe3ee' }" :rows="[
  '................',
  '................',
  '................',
  '.....MMMMSS.....',
  '....HHLLLMMS....',
  '...LLLLLLMMMS...',
  '..MLLLLLLMMMSS..',
  '..MMLLLLMMMMSS..',
  '..MMMMMMMMMSSS..',
  '..SMMMMMMMSSSS..',
  '...SSSMMSSSSS...',
  '....SSSSSSSSZZ..',
  '..ZZZSSSSSSZZZZZ',
  '....ZZZZZZZZZZ..',
]" />
</div>

Rules of thumb:

| Light | Lit side | Shadow side |
| --- | --- | --- |
| Midday sun | Warm, slightly yellow | Cool, blue-tinted |
| Sunset | Strong orange and pink | Deep purple, blue |
| Moonlight | Cool, pale blue | Very dark blue-purple |
| Torch or lamp | Orange, yellow | Takes the ambient color of the scene |
| Overcast | Neutral, soft | Slightly darker neutral, weak shadows |

## Time of day

The fastest way to understand atmosphere is to keep a scene **identical** and change only the
colors. Here is one scene, the same rows of pixels, with four different palettes:

<div class="pixel-row">
<PixelArt caption="Day: light blue sky, green hills, bright and low contrast between planes." :colors="{ 1: '#4fa3c7', 2: '#4fa3c7', 3: '#9ad7e6', 4: '#dfe3ee', S: '#ffd48a', G: '#dfe3ee', F: '#a3aac4', M: '#8ab858', N: '#4e8a52', T: '#2f6145', W: '#d8a982', D: '#8a5a44', R: '#a8463e', L: '#2f2d4a' }" :rows="[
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
  'TTTTFFFFFFFFFFFFFFFFWWWWDDFFFTTT',
  'TTTTFFFFFMMMMMFFFFFFWLLWDDFFFTTT',
  'TTTTFMMMMMMMMMMMMMFFWLLWDDFFFTTT',
  'TTTTMMMMMMMMMMMMMMMMWWWWDDFFFTTT',
  'TTTTMMMMMMMMMMMMMMMMMMMMFFFFFTTT',
  'TTTTMMMMMMMMMMMMMMMMMMMMMMMMMTTT',
  'TTTTMMMMMMMMMMMMMMMMMMMMMMMMMTTT',
  'TTTTMMMMMMMMMNNNNNNNMMMMMMMMMTTT',
  'TTTTMMMMMNNNNNNNNNNNNNNMMMMMMTTT',
  'TTTTNNNNNNNNNNNNNNNNNNNNNNNNNTTT',
  'TTTTNNNNNNNNNNNNNNNNNNNNNNNNNTTT',
  'TTTTNNNNNNNNNNNNNNNNNNNNNNNNNTTT',
]" />
<PixelArt caption="Sunset: warm sky gradient, dark purple-brown land, the window starts to glow." :colors="{ 1: '#4a4a6e', 2: '#a8463e', 3: '#d9733f', 4: '#f2a65a', S: '#ffd48a', G: '#f2a65a', F: '#6f7397', M: '#6e2f3a', N: '#3a1f2b', T: '#0d0b14', W: '#8a5a44', D: '#3a1f2b', R: '#6e2f3a', L: '#ffd48a', P: '#8a5a44', Q: '#f2a65a' }" :rows="[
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
</div>
<div class="pixel-row">
<PixelArt caption="Night: deep blues, a pale moon, and the warm window becomes the focal point." :colors="{ 1: '#0d0b14', 2: '#1c1a2e', 3: '#2f2d4a', 4: '#6f7397', S: '#dfe3ee', G: '#6f7397', F: '#4a4a6e', M: '#2f2d4a', N: '#1c1a2e', T: '#0d0b14', W: '#4a4a6e', D: '#1c1a2e', R: '#0d0b14', L: '#ffd48a', P: '#d9733f', Q: '#a3aac4' }" :rows="[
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
<PixelArt caption="Eerie: everything tinted sickly green, no warm color anywhere. Same scene, new story." :colors="{ 1: '#1f3b2f', 2: '#2f6145', 3: '#4e8a52', 4: '#8ab858', S: '#cde37a', G: '#8ab858', F: '#2f6145', M: '#1f3b2f', N: '#0d0b14', T: '#0d0b14', W: '#1f3b2f', D: '#0d0b14', R: '#0d0b14', L: '#cde37a', P: '#2f6145', Q: '#8ab858' }" :rows="[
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
</div>

What changes with the time of day:

- **Sky gradient**: light blue at noon, warm bands at sunset, deep blue at night.
- **Overall value**: high at noon, low at night. Night scenes are mostly dark, with few lights.
- **Contrast between planes**: hazy and low in the morning, crisp at noon, silhouette-like at dusk.
- **Local lights**: invisible by day, the focal point by night.

::: tip 🖌️ Studio tip
Draw scenes with a **limited set of colors used consistently by role** (sky top, sky horizon, far
hills, near ground, light, shadow…). Then a time-of-day change is just a palette swap. Aseprite,
LibreSprite and Pixelorama can all replace palette colors across the whole image; in a game engine
the same idea is done with palette-swap shaders or color lookup tables.
:::

## Palette mood shifts

Mood is mostly color. A few levers you can pull without moving a single pixel:

| Lever | Calm / safe | Tense / uneasy |
| --- | --- | --- |
| Temperature | Warm, golden | Cold, or an unnatural tint (green, magenta) |
| Saturation | Moderate | Very low (bleak) or very high (feverish) |
| Contrast | Soft, close values | Harsh, very dark darks |
| Value key | High key (mostly light) | Low key (mostly dark) |
| Warm accents | Present (lamps, fires) | Absent, or a single red warning light |

A cozy tavern is warm, mid-contrast and full of small warm lights. A haunted swamp is green-tinted,
low-key and has no warm color at all. A cheerful meadow is high-key and saturated. Decide the mood
**before** you choose the palette, then choose colors that serve it.

## ▶ Walkthrough

<PixelPlayer
  title="Building depth with atmosphere"
  :colors="{ 1: '#4fa3c7', 2: '#9ad7e6', 3: '#dfe3ee', A: '#a3aac4', B: '#6f7397', C: '#2a6f97', D: '#163a5c', H: '#dfe3ee', S: '#ffd48a', G: '#dfe3ee' }"
  :steps="[
    { label: 'Sky gradient', say: 'Atmosphere starts in the sky. Three bands, darkest at the top and palest at the horizon, because we look through more air near the horizon.', rows: [
      '11111111111111111111111111111111',
      '11111111111111111111111111111111',
      '11111111111111111111111111111111',
      '11111111111111111111111111111111',
      '11111111111111111111111111111111',
      '22222222222222222222222222222222',
      '22222222222222222222222222222222',
      '22222222222222222222222222222222',
      '32323232323232323232323232323232',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
    ] },
    { label: 'Sun and glow', say: 'A pale sun with a dithered glow. It sets the direction and the color of the light for everything below.', rows: [
      '11111111111111111111G1G1G1111111',
      '1111111111111111111G1GSG1G111111',
      '11111111111111111111GSSSG1111111',
      '1111111111111111111GSSSSSG111111',
      '11111111111111111111GSSSG1111111',
      '2222222222222222222G2GSG2G222222',
      '22222222222222222222G2G2G2222222',
      '22222222222222222222222222222222',
      '32323232323232323232323232323232',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
      '33333333333333333333333333333333',
    ] },
    { label: 'Far range', say: 'The farthest mountains are pale and bluish, close to the sky color. Distance washes out both contrast and saturation.', rows: [
      '11111111111111111111G1G1G1111111',
      '1111111111111111111G1GSG1G111111',
      '11111111111111111111GSSSG1111111',
      '1111111111111111111GSSSSSG111111',
      '111AAAA1111111111111GSSSG1111111',
      '22AAAAAA22222222222GAAAA2G222222',
      '2AAAAAAAA2222222222AAAAAAA222222',
      'AAAAAAAAAA22222222AAAAAAAAAAAAAA',
      'AAAAAAAAAAAA32323AAAAAAAAAAAAAAA',
      'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
      'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
      'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
      'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
      'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
      'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
      'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
      'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
      'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
      'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
      'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
    ] },
    { label: 'Middle range', say: 'The middle range is a step darker and a little more saturated.', rows: [
      '11111111111111111111G1G1G1111111',
      '1111111111111111111G1GSG1G111111',
      '11111111111111111111GSSSG1111111',
      '1111111111111111111GSSSSSG111111',
      '111AAAA1111111111111GSSSG1111111',
      '22AAAAAA22222222222GAAAA2G222222',
      '2AAAAAAAA2222222222AAAAAAA222222',
      'AAAAAAAAAA2B222222AAAAAAAAAAAAAA',
      'BAAAAAAAAABBB2323AAAAABBBBAAAAAA',
      'BBAAAAAAABBBBBAAAAAAAABBBBBAAAAA',
      'BBAAAAAABBBBBBBAAAAAABBBBBBBAAAA',
      'BBBAAAAABBBBBBBBAAAABBBBBBBBBAAA',
      'BBBBAAABBBBBBBBBAAAABBBBBBBBBBAA',
      'BBBBAABBBBBBBBBBBAABBBBBBBBBBBBB',
      'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
      'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
      'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
      'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
      'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
      'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB',
    ] },
    { label: 'Near range', say: 'The nearest range is darker still and the most saturated blue. Each step forward gains contrast.', rows: [
      '11111111111111111111G1G1G1111111',
      '1111111111111111111G1GSG1G111111',
      '11111111111111111111GSSSG1111111',
      '1111111111111111111GSSSSSG111111',
      '111AAAA1111111111111GSSSG1111111',
      '22AAAAAA22222222222GAAAA2G222222',
      '2AAAAAAAA2222222222AAAAAAA222222',
      'AAAAAAAAAA2B222222AAAAAAAAAAAAAA',
      'BAAAAAAAAABBB2323AAAAABBBBAAAAAA',
      'BBAAAAAAABBBBBAAAAAAAABBBBBAAAAA',
      'BBAAAAAABBBBBBBAAAAAABBBBBBBAAAA',
      'BBBAAAAABBBBBBBBAAAABBBBBBBBBAAA',
      'BBBBAAABBBBBBCCBAAAABBCCCBBBBBAA',
      'BBBCCCBBBBBBCCCCBAABBBCCCCBBBBBC',
      'CCCCCCCBBBBCCCCCCBBBBCCCCCBBBBBC',
      'CCCCCCCCCCCCCCCCCBBBCCCCCCCBBBCC',
      'CCCCCCCCCCCCCCCCCCCCCCCCCCCCBCCC',
      'CCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCC',
      'CCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCC',
      'CCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCC',
    ] },
    { label: 'Mist in the valleys', say: 'Dithered bands of mist at the foot of each range separate the layers and add depth. Mist collects low, in valleys.', rows: [
      '11111111111111111111G1G1G1111111',
      '1111111111111111111G1GSG1G111111',
      '11111111111111111111GSSSG1111111',
      '1111111111111111111GSSSSSG111111',
      '111AAAA1111111111111GSSSG1111111',
      '22AAAAAA22222222222GAAAA2G222222',
      '2AAAAAAAA2222222222AAAAAAA222222',
      'AAAHAHAAAA2B222222AAAAAAAAAAAAAA',
      'BAHAHAHAAABBB2323AAAHABBBBAAAAAA',
      'BBAHAHAHABBBBBAAAAAHAHBBBBBAAAAA',
      'BBHAAAAABBBBBBBAAAHAHBBBBBBBHAHA',
      'BBBAAAAABBBBBBBBAHAHBBBBBBBBBHAH',
      'BBBBAAABBBBBBCCBHAHABBCCCBBBBBHA',
      'BBBCCCBBBBBBCCCCBHABBBCCCCBBBBBC',
      'CCCCCCCBBBBCCCCCCBBBBCCCCCBBBBBC',
      'CCCCCCCCCCCCCCCCCHBHCCCCCCCHBHCC',
      'CCCCCCCCCCCCCCCCCCCCCCCCCCCCHCCC',
      'CCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCC',
      'CCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCC',
      'CCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCC',
    ] },
    { label: 'Dark foreground', say: 'Finally the foreground trees in the darkest value. A dark frame in front makes everything behind it feel far away.', rows: [
      '11111111111111111111G1G1G1111111',
      '1111111111111111111G1GSG1G111111',
      '11111111111111111111GSSSG1111111',
      '1111111111111111111GSSSSSG111111',
      '111AAAA1111111111111GSSSG1111111',
      '22AAAAAA22222222222GAAAA2G222222',
      '2AAAAAAAA2222222222AAAAAAA222222',
      'AAAHAHAAAA2B222222AAAAAAAAAAAAAA',
      'BAHAHAHAAABBB2323AAAHABBBBAAAAAA',
      'BBAHAHAHABBBBBAAAAAHAHBBBBBAAAAA',
      'BBHAAAAABBBBBBBAAAHAHBBBBBBBHAHA',
      'BBBAAAAABBBBBBBBAHAHBBBBBBBBBHAH',
      'BBBBAAABBBBBBCCBHAHABBCCCBBBBBHA',
      'BBDCCCBBBBBBCCCCBHABBBCCCCBBBBBC',
      'CCDCCCCBBBBCCCCCCBBBBCCCCCBBDBBC',
      'CDDDCDCCCCCCCCCCCHBHCCCCCCCHDHCC',
      'CDDDCDCCCCCCCCCCCCCCCCCCCCCDDDDC',
      'DDDDDDDCCCCCCCCCCCCCCCCCCCCDDDDC',
      'DDDDDDDCCCCCCCCCCCCCCCCCCCDDDDDD',
      'DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD',
    ] },
    { label: 'Read the depth', say: 'Look at the small preview. You should read five planes from front to back without any outline at all. Value and color alone create the distance.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="BgPYNyIJ4s8" title="Pixel Art Background Tutorial - (Aseprite)" author="Saultoons" />

## Try it

On a 48×32 canvas with the dusk palette, paint a landscape with at least four depth planes:

1. A sky gradient in three bands.
2. A far range very close to the horizon color.
3. A middle range one step darker.
4. A near range or ground, darker again.
5. A dark foreground silhouette (trees, rocks or a fence).
6. Optional: a band of dithered mist between two planes.

Then duplicate the canvas in your own editor and recolor it for another time of day.

<PixelEditor :width="48" :height="32" palette="dusk24" id="m12-l04-depth" title="Depth and mood" />

## Common pitfalls

::: warning Far objects too dark or too saturated
Distant hills in the same strong color as the foreground jump forward. Pale and cool them toward
the sky.
:::

::: warning Shadows that are only darker
Black or grey-brown shadows look muddy. Shift them toward the ambient color (usually cooler).
:::

::: warning Night that is just a dark filter
Darkening everything equally loses all structure. Night needs value groups too, plus local lights.
:::

::: warning Too many moods at once
A warm cozy window in an otherwise eerie green scene can be a great contrast, or a confused mess.
Decide which mood leads.
:::

## Quiz

<Quiz :questions="[
  { q: 'What happens to distant objects in atmospheric perspective?', options: ['They get darker and more saturated', 'They get lighter, lower in contrast and closer to the sky color', 'They get more detailed', 'They keep the same colors as the foreground'], answer: 1, explain: 'Air between the viewer and the object washes out contrast and tints it toward the sky.' },
  { q: 'Under warm sunlight, what color do shadows usually lean toward?', options: ['Cool, blue or purple', 'Pure black', 'The same warm color, darker', 'Green'], answer: 0, explain: 'Shadows are filled by the cool sky light, so they lean cool.' },
  { q: 'What is the most efficient way to show the same scene at a different time of day?', options: ['Redraw it from scratch', 'Add a dark transparent layer', 'Use colors consistently by role and swap the palette', 'Add more detail'], answer: 2, explain: 'If each color has a role, a palette swap changes the lighting of the whole scene at once.' },
  { q: 'Which combination best suits a tense, uneasy mood?', options: ['Warm, high key, saturated', 'Golden light with soft contrast', 'Many warm lamps', 'Cold or unnatural tint, low key, harsh contrast'], answer: 3, explain: 'Cold or odd tints, darkness and harsh contrast read as tension.' },
]" />

## Key takeaways

- **Atmospheric perspective**: far things are lighter, lower in contrast, closer to the sky color
  and simpler.
- Build depth with **one value per plane**, stepping from light (far) to dark (near), plus mist.
- **Warm light, cool shadow** (or the reverse) keeps scenes alive.
- **Time of day** changes the sky, the overall value, plane contrast and local lights.
- Use colors **by role** so you can **swap palettes** for time of day and mood.
