# Skies, clouds & celestial light

> After this lesson you can paint skies without ugly stripes, build cumulus and stratus clouds from
> clusters, and use a sun, light rays or an aurora as the star of a scene.

## Why it matters

In most landscapes the sky covers half the picture or more. It sets the color of everything below it. It
is also where beginners show themselves first: five equal stripes, a white disc and three cotton balls.

This lesson has two skies. The first is a warm noon with one enormous cloud. The second is a night in
which the light itself moves.

<PixelScene scene="cumulus-plain" caption="Cumulus over the plain. Turn off Great cumulus to see how empty the sky becomes, then try Golden hour and Before the storm." />

## Gradients that do not band

A gradient bands when the eye can count the stripes. That happens when all stripes have the same height
and perfectly straight borders. There are two good cures.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Five equal stripes with ruler-straight borders. The eye counts them." :colors="{ a: '#2c6fb0', b: '#4590c8', c: '#6db2da', d: '#9dd0e6', e: '#cfe9ee' }" :rows="['aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  'cccccccccccccccccccccccccccccccc',
  'cccccccccccccccccccccccccccccccc',
  'cccccccccccccccccccccccccccccccc',
  'cccccccccccccccccccccccccccccccc',
  'dddddddddddddddddddddddddddddddd',
  'dddddddddddddddddddddddddddddddd',
  'dddddddddddddddddddddddddddddddd',
  'dddddddddddddddddddddddddddddddd',
  'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee',
  'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee',
  'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee',
  'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee']" />
<PixelArt verdict="good" caption="Clean version: uneven heights, thinner toward the horizon, borders that wander by a pixel or two." :colors="{ a: '#2c6fb0', b: '#4590c8', c: '#6db2da', d: '#9dd0e6', e: '#cfe9ee' }" :rows="['aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaabbbbbaaaaaa',
  'bbbbbbbbbbbaaaaabbbbbbbbbbbbbbbb',
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  'bbbbbbbbbccccbbbbbbbbbbbbbbccccb',
  'bbbccccccccccccccccccccccccccccc',
  'cccccccccccccccccccccccccccccccc',
  'cccccccccccccccccccccccccccccccc',
  'dddccccccccccccccddddccccccccccc',
  'dddddddddddddddddddddddddddddddd',
  'ddddddddddddeeeedddddddddddddddd',
  'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee',
  'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee']" />
<PixelArt caption="Dithered version: softer, but it adds texture everywhere. Good behind dark silhouettes, noisy behind detailed clouds." :colors="{ a: '#2c6fb0', b: '#4590c8', c: '#6db2da', d: '#9dd0e6', e: '#cfe9ee' }" :rows="['aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'babababababababababababababababa',
  'abababababababababababababababab',
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  'cbcbcbcbcbcbcbcbcbcbcbcbcbcbcbcb',
  'bcbcbcbcbcbcbcbcbcbcbcbcbcbcbcbc',
  'cccccccccccccccccccccccccccccccc',
  'ccbcccbcccbcccbcccbcccbcccbcccbc',
  'ccdcccdcccdcccdcccdcccdcccdcccdc',
  'cccccccccccccccccccccccccccccccc',
  'dcdcdcdcdcdcdcdcdcdcdcdcdcdcdcdc',
  'cdcdcdcdcdcdcdcdcdcdcdcdcdcdcdcd',
  'dddddddddddddddddddddddddddddddd',
  'dddddddddddddddddddddddddddddddd',
  'edededededededededededededededed',
  'dededededededededededededededede',
  'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee',
  'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee']" />
</div>

- **Uneven bands.** Make the top band the tallest and let the bands shrink toward the horizon. In our noon
  scene the borders sit at rows 15, 30, 44 and 56 of a 67-row sky. Each border moves up or down by one
  to three pixels in long, lazy steps.
- **Dither only at the borders.** Three rows are enough: a quarter, a half, then three quarters of the
  pixels in the next color. Leave the inside of each band flat. See
  [Dithering](/modules/05-aa-dithering/04-dithering) for the patterns.

Keep neighboring colors close in value and shift the hue as you go down. A noon sky moves from deep blue
toward pale green-blue. An evening sky moves from violet through red to yellow.

## Cumulus: big balls, then small ones

A cumulus cloud is a heap of rising bubbles with a flat floor. Paint it in that order.

1. **Silhouette.** Stack 8 to 12 large circles: a wide base, a narrow waist, a head that is wider than the
   waist. Fill them with one middle color.
2. **Flat base.** Cut the bottom off on one line. All clouds in the picture share a similar base height.
3. **Small bubbles.** Add circles of a third of the size along the upper edge of each large one. This bumpy
   edge is what says cumulus. Without it you have painted a mountain.
4. **Light.** Choose one direction. Each ball gets its own light side and its own shadow side.
5. **Whole form.** Darken the lower third of the entire cloud by one step, whatever the single balls do.

<div class="pixel-row">
<PixelArt verdict="good" caption="Every ball is lit from the upper left, small balls sit on the edge, and the base is flat and dark." :colors="{ s: '#4590c8', d: '#6f8fb8', m: '#a9bfd6', l: '#e3ecf0', w: '#fffdf2' }" :rows="['ssssssssssssssssssssssssssssssss',
  'sssssssssssssllllmssssssssssssss',
  'sssssssssssswwwwllmlllssssssssss',
  'ssssssssssslwwwwllmmwllmssssssss',
  'ssssssssssslwwwwllmmwllmssssssss',
  'sssssssslllmlwwwllmmwllmmsssssss',
  'ssssssslwwwlmlllllmllllmmsssssss',
  'ssssssswwwwllmllllwwllmmwllsssss',
  'sssssslwwwwmmmdmlwwwwllmmwlmssss',
  'ssssssmlwwmwwmmmdwwwwwllmwlmmsss',
  'ssssssmllmwwwwmmmdwwwwllmllmmsss',
  'sssmmmdmlmwwwwwmmdwwmdllmmmmdsss',
  'sssmmmmdmmwwwwwmmdmmmmmdmmmmmdss',
  'ssmmmmmddmwwwwmmmdmmmmmmdmmmmdds',
  'ssdmmmmddmmmmmmmmdmmmmmmdmmmmdds',
  'ssddddddddddddddddddddddddddddds',
  'sssdddddsdddddddddddddddddddddss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss']" />
<PixelArt verdict="bad" caption="Three equal bumps with light in the middle and a dark rim. That is pillow shading, and it reads as cotton wool." :colors="{ s: '#4590c8', d: '#6f8fb8', m: '#a9bfd6', l: '#c0d3e2', w: '#fffdf2' }" :rows="['ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssdddddsssssssssssss',
  'ssssssssssssddddlddddsssssssssss',
  'sssssssssssddlllllllddssssssssss',
  'ssssssssssddlllwwwlllddsssssssss',
  'ssssssdddddlllwwwwwllldddddsssss',
  'sssssddllllllwwwwwwwllllllddssss',
  'ssssdlllwwwllwwwwwwwllwwwllldsss',
  'ssssdllwwwwwlwwwwwwwlwwwwwlldsss',
  'ssssdllwwwwwllwwwwwllwwwwwlldsss',
  'ssssdllwwwwwlllwwwlllwwwwwlldsss',
  'ssssdlllwwwlllllllllllwwwllldsss',
  'sssssddlllllddddlddddlllllddssss',
  'ssssssdddddddsdddddsdddddddsssss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss']" />
</div>

Our big cloud uses five steps from `#6f8fb8` to `#fffdf2`. The lightest one covers only the tops that face
the sun. The rule of [clusters](/modules/05-aa-dithering/03-clusters-noise) applies: each patch of color
is at least three or four pixels wide. If a single light pixel sits inside a shadow, remove it.

**Stratus** clouds are the opposite: flat sheets, long horizontal shapes, low contrast, almost no internal
form. Draw them as lens-shaped streaks, wide in the middle and thin at the ends, with two steps at most.
High **cirrus** wisps need only one color: combed lines of broken pixels, a little curved.

| Cloud | Shape | Steps | Edge | Speed |
| --- | --- | --- | --- | --- |
| Cumulus | heap with a flat base | 4 to 5 | bumpy, hard | slow, changes form |
| Far cumulus row | small heaps on one line | 3 | soft bumps | slower |
| Stratus | long flat sheets | 2 | tapered | medium |
| Cirrus | combed thin lines | 1 | broken | hardly moves |

### Moving a cloud

A big cloud should not slide. It **re-forms**. Ours has 40 drawings in a 480-tick loop, one per second. From
one drawing to the next each bubble swells or shrinks by a fraction of a pixel, on its own beat, so only
a few edge clusters change. By hand, 6 to 8 drawings held for about a second each already look alive: copy
the cloud and move a few edge clusters by one pixel each time. Meanwhile the far row drifts sideways, and
the shadows on the fields travel with the wind. A shadow on the ground convinces people more than any
detail inside the cloud.

## Sun, moon and rays

A sun is a flat disc in the lightest color. The glow does the work. Use two or three rings of dither or
flat color around it, and make the disc touch the lightest band of the sky. A moon gets a much smaller
glow, and its light has a cool color. Do not outline either of them.

**God rays** are shafts of light through a gap in the clouds or trees. The rules:

- All rays point back to the same source. From a far sun they are almost parallel.
- Each ray is one step lighter than whatever it crosses. It tints the background, it does not cover it.
- Rays have different widths and gaps. Two or three wide ones beat eight thin ones.
- They fade before they reach the ground, or end in a pool of light.
- They move by changing strength and width, not by sweeping like a searchlight.

You will find six of them in the forest scene of [the next lesson](/modules/15-sceneries/03-mountains-forests).

## An aurora: light as cloth

<PixelScene scene="aurora-snow" caption="Aurora over the frozen lake. Show only Night sky and Aurora, then step through single ticks and follow one fold." />

Think of an aurora as a curtain hanging from the top of the sky:

- The **lower edge** is a long wavy line and the brightest part. It is crisp.
- **Rays** rise from that edge as vertical columns of different heights. They fade upward: green, dark
  green, then violet at the top.
- Where the curtain **folds** over itself, two layers of light add up. Those folds become the near-white
  columns. Have only two to four of them on screen.

The scene uses five greens and three violets, all flat, with no dithering. Every column is one pixel wide
and steps down through the ramp. Two curtains overlap: a tall front one, and a smaller, dimmer one behind
it that flows the other way.

By hand, draw the lower edge first as a curve. Then pull columns up from it with varied lengths. For the
motion, slide the rays along the curve while the curve itself bends slowly. Twelve drawings held for 4
ticks each make a good loop. The rest of the picture stays calm, because the sky is already loud: four
nearly equal dark blues, still trees and two small figures. The orange tent is the only warm color.

Finally, let the light touch the world. The snow on the peaks is green on its lit side. The frozen lake
repeats the sky upside down, about three and a half times shorter, broken into dashes.

## ▶ Walkthrough

<PixelScene scene="cumulus-plain" title="Building a tall sky" :steps="[
  { show: ['Sky'], label: 'Uneven bands', say: 'Five blues. The top band is the tallest, and each border wanders a little. There is no dithering here, because the clouds will bring enough texture.' },
  { show: ['Sky', 'High wisps', 'Far cloud row'], label: 'Far clouds first', say: 'Thin wisps up high and a row of small pale clouds near the horizon. Their bases share one line. They are the ruler for the giant that comes next.' },
  { show: ['Sky', 'High wisps', 'Far cloud row', 'Great cumulus'], label: 'The giant', say: 'A wide base, a narrow waist and a head that is wider than the waist. Every ball has its own light side, and small balls sit along the crown.' },
  { show: ['Sky', 'High wisps', 'Far cloud row', 'Great cumulus', 'Hills', 'Fields'], label: 'A low horizon', say: 'The land takes only a quarter of the height. Field strips get taller toward us, and the borders run to one point on the horizon.' },
  { show: ['Sky', 'High wisps', 'Far cloud row', 'Great cumulus', 'Hills', 'Fields', 'Cloud shadow'], label: 'Shadow on the land', say: 'Large patches of the fields drop by one step in value and drift with the wind. Now the sky and the ground belong together.' },
  { show: ['Sky', 'High wisps', 'Far cloud row', 'Great cumulus', 'Hills', 'Fields', 'Cloud shadow', 'Birds', 'Airship'], label: 'Scale cues', say: 'Birds of three pixels and an airship of thirty. Against them the cloud becomes kilometers tall. The red hull is the only strong warm color in the sky.' },
  { label: 'Frame it', say: 'A dark tree and a grassy hill close the left side. A child waves at the airship, twice, and then waits.' },
  { variant: 'Before the storm', label: 'New weather, same drawing', say: 'Only the palette has changed. The shadow steps of the cloud are now darker than the sky, and the picture turns from holiday to warning.' },
]" />

## Try it

Paint one cumulus cloud on 48×32. Use three sky bands, one middle cloud color for the silhouette, then a
light and a dark step. Finish with a crown of small bubbles on the lit side and a flat base.

<PixelEditor :width="48" :height="32" palette="dusk24" id="m15-l02-cumulus" title="One good cumulus" />

## Common pitfalls

::: warning Clouds like mountains
Pointed tops and long diagonal shadows turn a cloud into rock. Make the head wider than the waist and
round every edge.
:::

::: warning White everywhere
If half the cloud is pure white, it has no volume. Keep the lightest step for about a tenth of the area.
:::

::: warning Dithered glow on top of dithered sky
Two dither patterns on top of each other flicker and crawl. Use one of them, and make the other flat.
:::

::: warning All clouds at one speed
A single sheet of clouds looks like wallpaper being pulled. Use at least two layers. The far one is slower.
:::

## Quiz

<Quiz :questions="[
  { q: 'What makes a gradient band visibly?', options: ['Too many colors', 'Equal stripes with perfectly straight borders', 'A hue shift between the steps', 'A tall top band'], answer: 1, explain: 'Regularity is what the eye counts. Vary the heights and let the borders wander, or dither a few rows.' },
  { q: 'Which detail separates a cumulus from a snowy mountain?', options: ['Its light color', 'The shadow on its right side', 'A crown of small round bubbles and a flat base', 'Its size'], answer: 2, explain: 'Rounded clusters along the edge, a head wider than the waist and a flat floor all say cloud.' },
  { q: 'Where is an aurora brightest?', options: ['Along the lower edge and where the curtain folds', 'At the top', 'Evenly over the whole curtain', 'Around each star'], answer: 0, explain: 'The lower edge is crisp and bright, and light adds up where the curtain overlaps itself.' },
  { q: 'How should god rays move?', options: ['They sweep across the picture like a searchlight', 'They fall downward', 'They do not change at all', 'They slowly change in strength and width'], answer: 3, explain: 'The sun hardly moves. What changes is the gap that the light passes through.' },
]" />

## Key takeaways

- Avoid banding with **uneven bands and wandering borders**, or dither **only a few rows** at each border.
- Build cumulus from **large balls, small bubbles on the edge, one light direction and a flat base**.
- Keep **stratus and cirrus** simple: one or two steps, long horizontal shapes.
- Big clouds **re-form** slowly; small and far ones drift. Their **shadows** tie the sky to the land.
- An aurora is a **curtain**: crisp lower edge, fading rays, near-white folds, calm surroundings.
