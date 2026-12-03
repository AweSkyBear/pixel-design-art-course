# Texture principles: suggest, don't draw

> After this lesson you can make a surface read as rough, smooth or worn with a handful of
> deliberate pixels, and you can tell texture apart from noise at a glance.

## Why it matters

You finish a stone block, it looks too plain, so you sprinkle dark and light pixels all over it.
Zoomed in it feels "detailed". At 1× it looks like a TV with bad reception: grey static, no stone.
Add more pixels and it only gets worse.

Texture is where beginners spend the most pixels and get the least back. The good news is that the
fix is mostly **subtraction**. Real surfaces are covered in detail, but your viewer does not need all
of it. They need a few clear clues, placed where the form and the light say they belong, and their
brain does the rest. This lesson gives you four principles that apply to every material in this
module: suggest instead of draw, texture vs noise, texture follows form, and density and scale.

## Suggest, don't draw

Think of how a comic artist draws a brick wall: three or four bricks near a corner, a crack, and
then flat color. You never doubt that the whole wall is brick. Your brain is a pattern-completion
machine; give it a sample and it fills in the rest.

Pixel art leans on this harder than any other medium, because you have so few pixels. A 16×16 tile
has 256 pixels. If every one of them carries texture, nothing stands out, and the eye has no place
to rest. If thirty of them carry texture and the rest are calm, those thirty become loud and clear.

Rules of thumb for suggesting:

- **Pick a sample spot.** Put the most texture where the eye already goes: edges, corners, the
  transition from light to shadow.
- **Leave rest areas.** Flat patches between details are not "unfinished". They make the details
  readable. Large flat areas in the light are especially useful, because strong light washes out
  texture in real life too.
- **Make each mark mean something.** A crack, a knot, a pebble, a scratch. If you cannot name what
  a pixel cluster is, it is probably noise.

::: tip 🔍 Zoom out
Check texture at 1× more often than anything else. Zoomed in, every pixel looks intentional. At 1×,
scattered pixels melt into grey fuzz, while a few deliberate clusters still read.
:::

## Texture vs noise

**Noise** is pixels that do not form clusters: single, isolated dots of different colors, scattered
evenly. **Texture** is pixels organized into small, meaningful clusters that follow a rule (crack,
grain, clump), with a light side and a dark side.

Here is the same 12×12 stone block, made both ways. Both use the same four colors.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Noise: single light and dark pixels scattered evenly. At 1× it reads as grey static, not stone." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', l: '#a8a0b8' }" :rows="[
  'kkkkkkkkkkkk',
  'klllllllllpk',
  'klupuuluupuk',
  'kluuluupulpk',
  'klpuuupuluuk',
  'kluluuuupupk',
  'klupuluuulpk',
  'kluuupuluupk',
  'klluupuuplpk',
  'kluulupuuppk',
  'kppppppppppk',
  'kkkkkkkkkkkk',
]" />
<PixelArt verdict="good" caption="Texture: one crack with a lit edge, one pit, a darker corner. The flat areas let them read." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', l: '#a8a0b8' }" :rows="[
  'kkkkkkkkkkkk',
  'klllllllllpk',
  'kluuuuuuuupk',
  'kluuuuuplupk',
  'kluuuupluupk',
  'kluuupluuupk',
  'kluuuuuuuupk',
  'klupluuuuupk',
  'kluuuuuuuupk',
  'kluuuuuuuppk',
  'kppppppppppk',
  'kkkkkkkkkkkk',
]" />
</div>

Notice what makes the crack read: it is a **cluster** (four dark pixels in a connected diagonal),
and every dark pixel has a light pixel right next to it. That pairing of shadow and highlight is
the secret of almost every pixel texture. A dent is a dark pixel above a light one; a bump is a
light pixel above a dark one (with light from the top-left). A lone dark pixel with no partner is
just a speck of dirt.

| Noise | Texture |
| --- | --- |
| Isolated single pixels | Small connected clusters |
| Spread evenly everywhere | Concentrated, with rest areas |
| Random light and dark | Dark paired with light, consistent light direction |
| Ignores the form | Bends and thins with the form |
| Gets worse when you add more | Gets clearer when you remove the weakest marks |

## Texture follows form

Texture sits **on** a surface, so it has to obey that surface. Stripes on a ball curve around it.
Planks on a barrel bend. Grain on a cylinder bunches together near the edges where the surface turns
away from you. If your texture is flat while the object is round, the texture visually "floats" in
front of the object like a sticker.

<div class="pixel-row">
<PixelArt verdict="bad" caption="The stripe runs straight across. The ball now looks like a flat disc." :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b', r: '#c83f49', d: '#7a2e3a', w: '#f4f1e8' }" :rows="[
  '...kkkk...',
  '.kkwyyykk.',
  '.kwyyyyok.',
  'kyyyyyyyok',
  'krrrrrrrdk',
  'krrrrrrrdk',
  'kyyyyyyook',
  '.kyyyyook.',
  '.kkooookk.',
  '...kkkk...',
]" />
<PixelArt verdict="good" caption="The stripe curves down in the middle and up at the sides. Same pixels, now it wraps around a sphere." :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b', r: '#c83f49', d: '#7a2e3a', w: '#f4f1e8' }" :rows="[
  '...kkkk...',
  '.kkwyyykk.',
  '.kwyyyyok.',
  'kryyyyyydk',
  'krryyyyrdk',
  'kyrrrrrdok',
  'kyyrrrdook',
  '.kyyyyook.',
  '.kkooookk.',
  '...kkkk...',
]" />
</div>

Texture also follows the **light**. On the shadow side, texture marks get darker and often fewer
(details are lost in shadow). In the brightest light they fade out too (details are washed out).
The richest texture usually sits in the **mid-tones**, around the edge between light and shadow,
which is also where real surfaces show their bumps most clearly when light grazes them.

::: tip 🖌️ Studio tip
Shade the plain form first, then add texture on a separate layer (Aseprite, LibreSprite and
Pixelorama all have layers; in the in-browser editor just save a copy first). If the texture fights
the form, hide the layer and compare. Most of the time you will end up deleting a third of it.
:::

## Density and scale

Two questions decide whether texture reads: **how big** are the marks, and **how many** are there?

**Scale.** A mark must be big enough to read at 1×. A brick that is two pixels wide stops looking
like a brick and becomes a stripe pattern. A stone that is a single pixel is a speck. When in
doubt, make fewer, larger texture elements. Scale also tells the viewer how big the object is:
huge bricks on a small crate make the crate look like a building; tiny bricks on a castle wall make
the wall look enormous.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Bricks two pixels wide with mortar on every row. At 1× this is a striped pattern, not a wall." :colors="{ r: '#c83f49', d: '#7a2e3a' }" :rows="[
  'rrdrrdrrdrrdrrdr',
  'dddddddddddddddd',
  'rdrrdrrdrrdrrdrr',
  'dddddddddddddddd',
  'rrdrrdrrdrrdrrdr',
  'dddddddddddddddd',
  'rdrrdrrdrrdrrdrr',
  'dddddddddddddddd',
]" />
<PixelArt verdict="good" caption="Fewer, larger bricks with a lit top edge. Each brick reads as an object, and the wall reads as a wall." :colors="{ r: '#c83f49', d: '#7a2e3a', o: '#f08a4b' }" :rows="[
  'ooooooodoooooood',
  'rrrrrrrdrrrrrrrd',
  'rrrrrrrdrrrrrrrd',
  'dddddddddddddddd',
  'oooodooooooodooo',
  'rrrrdrrrrrrrdrrr',
  'rrrrdrrrrrrrdrrr',
  'dddddddddddddddd',
]" />
</div>

**Density.** Even spacing looks mechanical and turns into a pattern; real wear gathers where
things touch, bend and get handled: corners, edges, the bottom near the ground. Vary the spacing:
a small group of marks, then a gap, then a single mark. A good test is to squint: you should see
one or two **areas** of texture, not an even coat.

::: tip 🎮 In real games
Look at the ground tiles in a well-made top-down game. Most of each tile is a single flat color.
A few pebbles or tufts appear on some tiles but not others. When the whole map is assembled, the
eye reads "grassy field", and the characters standing on it stay easy to see. Busy ground would
compete with the characters, which is why game artists keep floors quiet.
:::

## Material is mostly value and edges

Before you add any texture at all, the material is already decided by two things you learned in
[Module 04](/modules/04-shading/):

- **Contrast range.** Shiny materials (metal, glass, wet stone) jump from very dark to very light
  in a few pixels. Matte materials (cloth, wood, dirt) stay in a narrow middle range.
- **Edge sharpness.** Hard materials have crisp, sharp transitions between light and shadow. Soft
  materials have broad, gradual ones.

Texture is the third, smaller clue. If your metal does not look like metal, the problem is almost
never "not enough scratches". It is too little contrast. Keep this order in mind for the rest of
the module: **form and value first, texture last**.

## ▶ Walkthrough

<PixelPlayer
  title="Texturing a stone block with a few pixels"
  :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', l: '#a8a0b8' }"
  :steps="[
    { label: 'Outline', rows: ['kkkkkkkkkkkk', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'kkkkkkkkkkkk'], say: 'A twelve by twelve block with a dark outline. We will make it read as stone using only four colors.' },
    { label: 'Flat fill', rows: ['kkkkkkkkkkkk', 'kuuuuuuuuuuk', 'kuuuuuuuuuuk', 'kuuuuuuuuuuk', 'kuuuuuuuuuuk', 'kuuuuuuuuuuk', 'kuuuuuuuuuuk', 'kuuuuuuuuuuk', 'kuuuuuuuuuuk', 'kuuuuuuuuuuk', 'kuuuuuuuuuuk', 'kkkkkkkkkkkk'], say: 'A single mid-tone fill. This is the color most of the block will keep. Resist the urge to texture it yet.' },
    { label: 'Form: lit and shaded edges', rows: ['kkkkkkkkkkkk', 'klllllllllpk', 'kluuuuuuuupk', 'kluuuuuuuupk', 'kluuuuuuuupk', 'kluuuuuuuupk', 'kluuuuuuuupk', 'kluuuuuuuupk', 'kluuuuuuuupk', 'kluuuuuuuupk', 'kppppppppppk', 'kkkkkkkkkkkk'], say: 'Light comes from the top left, so the top and left edges get the light color and the right and bottom edges get the dark one. Now it is a solid block.' },
    { label: 'One crack', rows: ['kkkkkkkkkkkk', 'klllllllllpk', 'kluuuuuuuupk', 'kluuuuuupupk', 'kluuuupuuupk', 'kluuupuuuupk', 'kluuuuuuuupk', 'kluuuuuuuupk', 'kluuuuuuuupk', 'kluuuuuuuupk', 'kppppppppppk', 'kkkkkkkkkkkk'], say: 'A single diagonal crack in the dark color, starting near the edge where wear happens. One connected cluster, not scattered dots.' },
    { label: 'Light the crack edge', rows: ['kkkkkkkkkkkk', 'klllllllllpk', 'kluuuuuuuupk', 'kluuuuuplupk', 'kluuuupluupk', 'kluuupluuupk', 'kluuuuuuuupk', 'kluuuuuuuupk', 'kluuuuuuuupk', 'kluuuuuuuupk', 'kppppppppppk', 'kkkkkkkkkkkk'], say: 'Each crack pixel gets a light partner on its lower right side, the edge that faces the light. Dark paired with light is what turns a line into a groove.' },
    { label: 'A pit and a worn corner', rows: ['kkkkkkkkkkkk', 'klllllllllpk', 'kluuuuuuuupk', 'kluuuuuplupk', 'kluuuupluupk', 'kluuupluuupk', 'kluuuuuuuupk', 'klupluuuuupk', 'kluuuuuuuupk', 'kluuuuuuuppk', 'kppppppppppk', 'kkkkkkkkkkkk'], say: 'One small pit on the left, again a dark pixel with a light partner, and one extra shadow pixel in the bottom right corner. That is all the texture this block needs.' },
    { label: 'Judge at 1x', say: 'Look at the small preview. The middle of the block is still flat, and that is why the crack and the pit read so clearly. Fewer than ten texture pixels.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="nbGROzxIv6k" title="8 Pixel Art Textures - Tutorial" author="TutsByKai" />

As you watch, count how many pixels in each texture are flat base color. You will be surprised how
much of every good texture is "nothing".

## Try it

Draw a 16×16 stone or concrete block. First shade it as a plain block (light top-left, dark
bottom-right). Then add **at most 12 texture pixels**: one crack with lit edges, one pit, and a
darker worn corner. Check at 1× after every two pixels. If you go over 12, delete the weakest
mark before adding a new one.

<PixelEditor :width="16" :height="16" palette="craft16" id="m07-l01-stone" title="Suggest a stone texture" />

::: details Hint
Use four values from craft16: ink `#1a1423`, deep purple `#3d2b4a`, dusk `#6b4e71` and grey-lilac
`#a8a0b8`. Keep the dusk fill as the dominant color: if more than a quarter of the block is texture,
you are drawing, not suggesting.
:::

## Common pitfalls

::: warning Texture everywhere
An even coat of texture flattens the form and competes with everything around it. Pick one or two
areas (usually near edges and the light-shadow boundary) and leave the rest calm.
:::

::: warning Single orphan pixels
A single dark pixel with nothing next to it reads as dirt on your screen. Make marks into small
clusters, and pair dark with light so they read as dents, cracks or bumps.
:::

::: warning Texture before form
Texturing a flat, unshaded shape never works: the marks have nothing to sit on. Shade the form
first; if it does not look solid without texture, texture will not save it.
:::

::: warning Too small to read
Marks of one or two pixels disappear at 1×, and tiny repeating patterns read as stripes. Enlarge
the texture elements and reduce their number.
:::

## Quiz

<Quiz :questions="[
  { q: 'What turns a dark line on a surface into a readable crack?', options: ['Making it longer', 'Pairing it with light pixels on the edge that faces the light', 'Using pure black', 'Repeating it evenly across the surface'], answer: 1, explain: 'A groove has a shadowed side and a lit side. Dark paired with light, in a consistent light direction, is what reads as depth.' },
  { q: 'Where should most texture usually go?', options: ['Spread evenly over the whole object', 'Only in the brightest highlight', 'Near edges, corners and the transition between light and shadow', 'In the outline'], answer: 2, explain: 'Wear gathers at edges and corners, and grazing light shows bumps best near the light-shadow boundary. Strong light and deep shadow both hide detail.' },
  { q: 'Your 16×16 wall has bricks two pixels wide. At 1× it looks like stripes. Best fix?', options: ['Add more mortar lines', 'Use fewer, larger bricks', 'Add noise to each brick', 'Use more colors'], answer: 1, explain: 'Texture marks must be big enough to read at the final size. Fewer, larger elements read as objects; tiny repeats read as a pattern.' },
  { q: 'Which describes noise rather than texture?', options: ['Isolated single pixels spread evenly', 'Small connected clusters with rest areas', 'Marks that curve with the form', 'Dark pixels paired with light ones'], answer: 0, explain: 'Noise is unclustered, evenly scattered pixels. It reads as static, not as a surface.' },
  { q: 'Your metal object does not look shiny. What should you check first?', options: ['Add scratches', 'Add more texture layers', 'The contrast range and edge sharpness of the shading', 'The outline color'], answer: 2, explain: 'Material is decided mostly by value range and edge hardness. Texture is the last and smallest clue.' },
]" />

## Key takeaways

- **Suggest, don't draw**: a few clear samples of texture let the viewer fill in the rest.
- **Texture is clusters, noise is scatter**. Pair dark marks with light ones, in your light direction.
- **Texture follows form and light**: it curves with the surface and fades in deep shadow and full light.
- **Scale and density**: make marks large enough to read at 1×, vary their spacing, and keep rest areas.
- **Form and value first, texture last**. Contrast and edge sharpness decide the material before any scratch does.
