# Mountains, cliffs & forests

> After this lesson you can turn a grey triangle into a believable peak, put forests on its slopes
> without drawing every tree, and light the inside of a deep forest.

## Why it matters

Everyone's first mountain is a triangle with a white zigzag on top. Everyone's first forest is a row of
green lollipops. Both are symbols. They say "mountain" and "forest" the way an icon does, and they fall apart
as soon as they have to fill a big scene.

Real mountains are made of **planes**, and real forests are made of **masses**. Learn to see those two
things and you can draw places that feel kilometers deep.

<PixelScene scene="alpine-valley" caption="Alpine valley. Drag the camera slider from left to right and watch how far each plane travels." />

## Planes of a mountain

A mountain is a roof with many ridges. From the summit, two or three **main ridges** run down and outward.
Smaller ridges branch off them, and gullies lie in between. Each ridge has two sides. One faces the light
and one faces away. That is the whole secret.

<div class="pixel-row">
<PixelArt verdict="good" caption="Ridges wander down from the summit. One side of each is warm and lit, the other cool and dark." :colors="{ s: '#74acd8', 0: '#4f6388', 1: '#6f86a6', 2: '#97a7b6', 3: '#c9bfae', b: '#8fb0d6', W: '#fffaf0' }" :rows="['ssssssssssssssssssssssssssssssss',
  'sssssssssssssWWsssssssssssssssss',
  'sssssssssssWWbbWWbbbbsssssssssss',
  'ssssssssssWWWbbWWbbbbbbbbbbsssss',
  'sssssssssWWWWbbWWbbbbbWbWWbbssss',
  'sssssssWWWWWWbbbbbbbbWWbbWbbbsss',
  'ssssssWWWWWWbbbbbbbbbbbWbbbbbbss',
  'ssssssWWWWWWWbbbbWWWbbbWb1111bbs',
  'sssssWW322WWWWbbbWWWbbbb111111bb',
  'sss33W332222WWWb223WWbbb1111111b',
  'ss333322222222222333WWb111111111',
  's33333323221222223333W3111111111',
  '33333333321212322332233312111111',
  '33333333321122332333003322111111',
  '33333333321122233331003322121111',
  '33333323221122233320000222222222',
  '32232222211122333220000222222222',
  '12222222111222333110000222222222',
  '12222222112222222100000222222212',
  '22222222222211222100002222111111']" />
<PixelArt verdict="bad" caption="A symmetrical triangle, a straight split down the middle and a zigzag for snow. An icon, not a place." :colors="{ s: '#74acd8', 1: '#4f6388', 2: '#97a7b6', W: '#fffaf0' }" :rows="['ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'sssssssssssssssWWsssssssssssssss',
  'ssssssssssssssWWWWssssssssssssss',
  'sssssssssssssWWWWWWsssssssssssss',
  'sssssssssssssWWWWWWsssssssssssss',
  'ssssssssssssWWWWWWWWssssssssssss',
  'sssssssssss2WWW2WWW1Wsssssssssss',
  'ssssssssss222W221W111Wssssssssss',
  'sssssssssW222W221W111W1sssssssss',
  'ssssssss2222222211111111ssssssss',
  'sssssss222222222111111111sssssss',
  'ssssss22222222221111111111ssssss',
  'ssssss22222222221111111111ssssss',
  'sssss2222222222211111111111sssss',
  'ssss222222222222111111111111ssss',
  'sss22222222222221111111111111sss',
  'ss2222222222222211111111111111ss',
  's222222222222222111111111111111s']" />
</div>

Draw it in this order:

1. **Silhouette.** Asymmetrical. The highest point is off center, with one steep side, one long side, and
   lower shoulders.
2. **Main ridge line.** One wandering line from the summit to the foot. Never straight, never vertical.
3. **Light side and dark side.** Fill the areas left and right of the ridge with two colors.
4. **Secondary ridges.** Repeat the trick, smaller, inside each side: thin dark wedges in the lit side,
   thin lighter wedges in the dark side. All of them point back toward the summit.
5. **Two in-between tones** where a slope turns.

The rock in our scene has four steps, from cool `#4f6388` to warm `#c9bfae`. The snow has three of its own,
from blue `#8fb0d6` to nearly white. Shadow snow is still snow: it is blue, never grey, and it is lighter
than the shadow rock next to it.

### The snow line

Snow stays where it is high enough **and** flat enough. So the lower limit is not a zigzag. It wanders, it
climbs on steep walls and it runs down into gullies. Place the snow in three passes: solid at the top,
broken by bare rock in the middle, and only a few tongues in the gullies below.

### Cliffs

A cliff is a mountain seen from close up. Build it from **leaning blocks** instead of ridges. Each block has
a thin light top edge, a lit side, a face, a dark side and a crack around it. Vary the widths and let the
cracks break off. You saw this in the sea cliff of [lesson 1](/modules/15-sceneries/01-planning-scenes), and
the details are in [Wood, stone & ground](/modules/07-materials/03-wood-stone-ground).

## Atmospheric steps, with numbers

You know from [Atmosphere, depth & mood](/modules/12-scenes/04-atmosphere-mood) that far things are paler. For
a deep valley, turn that into a plan. Decide the number of planes and give each a small family of colors:

| Plane | Steps | Contrast inside | Camera factor |
| --- | --- | --- | --- |
| Sky | 4 | very low | 0 |
| Far range | 3 | very low | 0.2 |
| Great peak | 7 (rock and snow) | high, it is a landmark | 0.4 |
| Forest ridge | 4 | low | 0.6 |
| Meadows and village | 4, plus house colors | medium | 0.8 |
| Dark forest | 4 | medium | 0.9 |
| Rock ledge | 4 | dark | 1.4 |
| Hero pines | 3 | darkest | 1.6 |

One plane, the peak, may break the rule because it is a star of the picture. It keeps its place in the
distance because its shadows are blue and never darker than the forest in front of it.

**Mist** does the rest. Long flat banks with soft ends lie between the forest ridge and the meadow. They
hide the place where two planes meet, which is usually the hardest place to paint.

## Parallax with a camera

The **camera factor** says how far a plane moves when the camera moves by one pixel. In this scene the
camera travels 48 pixels. The far range moves about 10, the meadow 38 and the hero pines 77. This is the
parallax you know from [Backgrounds & parallax](/modules/10-tiles/04-backgrounds-parallax), with two additions:

- Planes that touch each other, like the ridge and the meadow, need **factors that are close together**.
  Otherwise they visibly slide apart.
- Anything **closer than the subject** gets a factor above 1. That is why the pines sweep past so fast.

By hand, draw each plane wider than the picture. The extra width is the camera travel times the factor. For
the meadow that is 160 + 48 × 0.8, about 199 pixels. For the pines you need 160 + 77, or 237.

## Tree masses and hero trees

You will never draw a thousand trees. Draw one **mass** and a few **heroes**.

<div class="pixel-row">
<PixelArt verdict="good" caption="A dark mass with many small tips, lighter where the sun reaches it, and one large tree in front." :colors="{ s: '#a9d0e4', 0: '#1f4a4c', 1: '#2f6656', 2: '#4f8a56', 3: '#8fb45c' }" :rows="['ssssssssssssssssssssssssssssssss',
  'sssssssssssssssssssssssss0ssssss',
  'sssssssssssssssssssssssss0ssssss',
  'ssssssssssssssssssssssss000sssss',
  'sssssssssssssssssssssss00000ssss',
  'sssssssss2sss2sssssssssss0ssssss',
  'sssssssss2sss2ssss2sssss300sssss',
  'ssssssss210s210sss2ssss00000ss1s',
  's2ssssss22sss2sss210ss0000000s1s',
  '22ss2ss2210s2202s12ssss23000s110',
  '210s2ss2210s22021211ss133000ss1s',
  '100220022300212102110s0000000110',
  '21021021230002021211000000000010',
  '12022022210021210011011330000111',
  '12221210230222211011013300000101',
  '21021022100210001001000000000001',
  '21021220210210011011000000000001',
  '21002212100210011111003300000101']" />
<PixelArt verdict="bad" caption="Equal round trees at equal distances. The gaps make a stronger pattern than the trees." :colors="{ s: '#a9d0e4', 0: '#1f4a4c', 2: '#4f8a56', 3: '#8fb45c', t: '#5a3a30' }" :rows="['ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'ss222sssss222sssss222sssss222sss',
  's22222sss22222sss22222sss22222ss',
  '2233322s2233322s2233322s2233322s',
  '2233322s2233322s2233322s2233322s',
  '2233322s2233322s2233322s2233322s',
  's22222sss22222sss22222sss22222ss',
  'ss222sssss222sssss222sssss222sss',
  'ssstssssssstssssssstssssssstssss',
  'ssstssssssstssssssstssssssstssss',
  'ssstssssssstssssssstssssssstssss',
  '00000000000000000000000000000000',
  '00000000000000000000000000000000',
  '00000000000000000000000000000000']" />
</div>

- **Far forest:** a texture. In our ridge each tree is about three pixels wide and four to six tall. Paint a
  flat dark base first. Then stamp rows of tiny triangles from the back row to the front, and brighten the
  left side of those that stand in the sun.
- **Light in patches.** Large areas of the forest are lit and large areas are not. Do not alternate from
  tree to tree, or the slope starts to flicker.
- **Hero trees:** two or three near ones with real branches. A pine is a stack of skirts. Each skirt starts
  narrow, flares out and steps back in. Make left and right unequal. They are almost black, because they are
  your foreground frame.

::: tip 🖌️ Studio tip
Make a brush from three different small trees, 4×7 pixels each. Stamp them row by row, starting with the row
that is farthest away. In Aseprite, select a tree and press Ctrl+B to use it as a brush.
:::

## Inside the forest

<PixelScene scene="forest-shafts" caption="Forest at first light. Hide Light shafts, then Motes, to see what each adds. The camera slider works here too." />

Inside a forest the logic turns around. There is no horizon and hardly any sky. The brightest thing is the
**opening** between the trees, and everything else is a silhouette in front of it.

- **Trunks as planes.** Far trunks are thin, close together and almost the color of the air. Middle trunks
  are 4 to 6 pixels wide and darker. The giant trunks in front are about 20 pixels wide, nearly black, with bark
  and moss. Every trunk has its lit edge on the side that faces the opening, so left trunks are lit on the
  right, and right trunks on the left.
- **Light shafts.** Six slanted bands, all parallel: one pixel to the left for every two pixels down. Each has
  a weaker border and a stronger core. They are tints: whatever lies under them moves one or two steps toward
  the light color. Each widens and fades one to three times per 40-second loop.
- **Motes.** Dust is visible only in the light. The dots drift all the time, but they are drawn only while they
  are inside a shaft. They seem to appear and vanish by themselves, for free.
- **The stag.** A warm dark shape in front of the pale opening. Every ten seconds one ear flicks twice, for 3 ticks each
  time. The tail follows a slower rhythm of its own. Stillness is what makes the forest quiet.

## ▶ Walkthrough

<PixelScene scene="alpine-valley" title="A valley in planes" :steps="[
  { show: ['Sky', 'Clouds', 'Far range'], label: 'The palest planes', say: 'Sky, clouds and a far range in three steps that are close to the sky color. Nothing here may be darker than the peak that comes next.' },
  { show: ['Sky', 'Clouds', 'Far range', 'Great peak'], label: 'The great peak', say: 'Follow the ridges down from the summit. Warm on the left, blue on the right. The snow line wanders, and bare rock breaks through on the steep walls.' },
  { show: ['Sky', 'Clouds', 'Far range', 'Great peak', 'Summit cloud', 'Forest ridge'], label: 'Forest as texture', say: 'Hundreds of trees, each about three pixels wide. The right half of the ridge catches the sun, the left half stays in shade. The thin cloud at the summit gives height.' },
  { show: ['Sky', 'Clouds', 'Far range', 'Great peak', 'Summit cloud', 'Forest ridge', 'Valley mist', 'Meadows'], label: 'Mist and meadow', say: 'Mist hides the seam between forest and grass. The river bends toward us and gets wider with every bend.' },
  { show: ['Sky', 'Clouds', 'Far range', 'Great peak', 'Summit cloud', 'Forest ridge', 'Valley mist', 'Meadows', 'Village'], label: 'The focal point', say: 'A village with the only reds and the only straight lines. The church is twelve pixels tall, and now you know how big the mountain is.' },
  { show: ['Sky', 'Clouds', 'Far range', 'Great peak', 'Summit cloud', 'Forest ridge', 'Valley mist', 'Meadows', 'Village', 'Dark forest', 'Eagle'], label: 'Closing the sides', say: 'Two dark wedges of forest form a letter V. They push the eye toward the village.' },
  { label: 'Ledge and heroes', say: 'The nearest plane is almost black. An ibex and two hero pines tell us where we are standing.' },
  { variant: 'Alpenglow', label: 'Evening', say: 'Same drawing, new palette. The lit rock turns orange first, because the last sun reaches only the high places. The valley is already cold.' },
]" />

## Try it

On 64×36, paint one mountain: silhouette, one wandering ridge line, two sides, then two or three secondary
ridges. Add snow in three passes and a dark strip of forest along the foot.

<PixelEditor :width="64" :height="36" palette="dusk24" id="m15-l03-peak" title="One peak with real planes" />

## Common pitfalls

::: warning Ridges that do not come from the summit
Random dark stripes look like a tiger. Every ridge must start at the summit or branch off another ridge.
:::

::: warning Same texture everywhere
If the far forest has as much contrast as the near one, the depth is gone. Use fewer steps and smaller tips
as you go back.
:::

::: warning Light shafts painted white
A white ray covers the picture. Move the colors under it one or two steps lighter instead.
:::

::: warning Trunks at equal distances
Even spacing turns a forest into a fence. Group two or three trunks, then leave a wide gap.
:::

## Quiz

<Quiz :questions="[
  { q: 'What gives a mountain its volume?', options: ['A dark outline', 'A zigzag snow line', 'Ridges with one lit side and one shadow side', 'Dithering over the whole face'], answer: 2, explain: 'Each ridge is a small roof. The change from lit to dark at the ridge line creates the form.' },
  { q: 'The camera moves 48 pixels. How far does a plane with factor 0.2 move?', options: ['About 10 pixels', '48 pixels', 'About 77 pixels', 'It does not move'], answer: 0, explain: '48 × 0.2 is 9.6. Far planes move a little, near planes a lot.' },
  { q: 'In the forest, which side of a trunk is lit?', options: ['Always the left side', 'Always the right side', 'No side, trunks are flat', 'The side that faces the opening'], answer: 3, explain: 'The opening is the light source, so trunks on its left and right are lit on opposite sides.' },
  { q: 'Why are the dust motes drawn only inside the light shafts?', options: ['To save colors', 'Because dust is visible only where light hits it', 'Because they would hide the stag', 'So the loop is shorter'], answer: 1, explain: 'It is physically right, and it makes the shafts feel like volumes of lit air.' },
]" />

## Key takeaways

- A mountain is **ridges with a lit and a dark side**, all running from the summit.
- Snow follows **height and steepness**: solid, then broken, then tongues in the gullies.
- Plan **depth planes** with a fixed number of steps and a **camera factor** for each.
- Paint forests as **one textured mass plus two or three hero trees**.
- Inside a forest the **opening is the light source**; shafts tint, motes appear only inside them.
