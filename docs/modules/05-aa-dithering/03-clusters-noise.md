# Clusters, noise & clean pixel shapes

> After this lesson you can spot noise and orphan pixels, group your colors into clean, readable
> clusters, tell clusters from banding, and clean up a messy area of shading step by step.

## Why it matters

You shade a rock carefully, pixel by pixel, picking a lighter grey here and a darker one there.
Zoomed in, it looks detailed. At 1×, it looks like a dirty grey potato with static on it. The
problem is not your colors and not your light direction. The problem is that your pixels do not
form **shapes**.

The eye does not read single pixels; it reads **groups**. A group of touching pixels of the same
color is called a **cluster**. Clean clusters make an image calm and readable. Scattered single
pixels, called **noise**, make it busy and dirty. Learning to see clusters is one of the biggest
jumps in quality you can make, and it costs nothing but attention.

## What a cluster is

Look at a cartoon or a paper cut-out collage: every color area is a deliberate shape with a clear
outline. Pixel art works the same way. Each color in your sprite should form a few chunky shapes
whose outlines **describe something**: the lit top of a rock, the shadow under a ledge, a highlight
on a shiny spot.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Noise: the same five colors scattered pixel by pixel. No shape, no light direction." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', g: '#a8a0b8', w: '#f4f1e8' }" :rows="['....kkkkk...', '..kkgugwpk..', '.kgpwugwgpk.', '.kuwgpgugwpk', 'kgpgwgugpguk', 'kwgugpgwgupk', 'kugpgwgupguk', 'kpuwgpugupk.', '.kpgupwuppk.', '..kkkkkkkk..']" />
<PixelArt verdict="good" caption="Clusters: one light shape on the top left, one mid shape, one shadow shape. It reads as a solid rock." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', g: '#a8a0b8', w: '#f4f1e8' }" :rows="['....kkkkk...', '..kkgggguk..', '.kggwwggguk.', '.kgwwgggguuk', 'kggggggguuuk', 'kgggggguuupk', 'kuggggguuppk', 'kuuuguuuppk.', '.kpuuuupppk.', '..kkkkkkkk..']" />
</div>

Both rocks use exactly the same five colors and the same outline. The one on the right reads as a
solid object because each color occupies **one region** with a deliberate shape: a highlight
cluster, a large lit plane, a mid-tone band that wraps the form and a shadow crescent.

::: tip 🔍 Zoom out
A good test: squint at the 1× preview until it blurs. Clean clusters still show the light
direction and the form. Noise blurs into one flat grey.
:::

## Orphan pixels and noise

An **orphan pixel** is a single pixel whose color touches no other pixel of the same color. A few
orphans are fine and even necessary: a 1-pixel eye, a sparkle, a rivet. But orphans that do not
**mean** anything read as dust on the screen.

How to find and fix them:

1. **Scan for lonely pixels.** Look for any single pixel surrounded by different colors.
2. **Ask what it represents.** If you cannot name its job ("eye", "glint", "crack"), it is noise.
3. **Merge or remove.** Recolor it to match its biggest neighbor, or move it so it joins a cluster
   of its own color.

| Pixel | Keep it? |
| --- | --- |
| Single white glint on a shiny gem | Yes, it has a job |
| Single dark pixel for a pupil | Yes |
| Random light pixel inside a shadow area | No, merge into the shadow |
| A "texture" pixel every few pixels across a surface | Usually no; see texture in [Module 07](/modules/07-materials/) |

::: tip 🖌️ Studio tip
Make a habit of a **cleanup pass**: after shading, hide the outline layer (or squint) and look for
pixels that break up a cluster. In Aseprite, LibreSprite and Pixelorama, the **fill** tool with
contiguous mode on is a quick way to see clusters: click a color and watch which pixels belong to
the same region. In any editor, toggling between two nearby colors on a pixel shows you instantly
whether it helps.
:::

## Banding vs clusters

There is a second way to get clusters wrong: making them all the **same shape**. When several
shades run parallel to each other and to the outline, each one pixel wide, you get **banding**. The
stripes compete with the outline, and the object looks like a target or a pillow instead of a
lit form. You met pillow shading in [Module 04](/modules/04-shading/03-pillow-shading-banding);
banding is its close relative.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Banding: concentric rings that hug the outline. Every band is the same width and shape." :colors="{ k: '#1a1423', D: '#7a2e3a', r: '#c83f49', o: '#f08a4b' }" :rows="['...kkkk...', '..kDDDDk..', '.kDrrrrDk.', 'kDrroorrDk', 'kDroooorDk', 'kDroooorDk', 'kDrroorrDk', '.kDrrrrDk.', '..kDDDDk..', '...kkkk...']" />
<PixelArt verdict="good" caption="Clusters with varied sizes: a big light shape top left, a shadow crescent bottom right." :colors="{ k: '#1a1423', D: '#7a2e3a', r: '#c83f49', o: '#f08a4b', w: '#f4f1e8' }" :rows="['...kkkk...', '..kooork..', '.kowoorrk.', 'koooorrrDk', 'koorrrrrDk', 'korrrrrDDk', 'krrrrrrDDk', '.krrrrDDk.', '..kDDDDk..', '...kkkk...']" />
</div>

How to avoid banding:

- **Vary cluster sizes.** One big area (usually the mid tone), smaller lights and shadows.
- **Let clusters follow the light, not the outline.** A shadow is thick on the side away from the
  light and thin or absent on the lit side.
- **Break up parallel steps.** If two color edges step at exactly the same place, shift one of
  them by a pixel.

## Readable cluster shapes

Even clean, single-color clusters can be shaped badly. A highlight drawn as a broken line of single
pixels, or a shadow full of one-pixel holes, reads as noise again. Good clusters tend to be:

- **Solid**: no holes, no single-pixel bridges.
- **Tapered**: thick in the middle, thinning toward the ends, like a brush stroke.
- **Meaningful**: the outline of the cluster follows a real thing (the curve of a tube, the edge
  of a plane, a fold in cloth).

<div class="pixel-row">
<PixelArt verdict="bad" caption="A shiny tube with a dotted highlight and checkered shading: it fizzes at 1×." :colors="{ k: '#1a1423', B: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', w: '#f4f1e8' }" :rows="['.kkkkkkkkkk.', 'kbwcwcwcwbbk', 'kcbcbccbcbBk', 'kbcbbcbbbBBk', 'kBbBbbBbBBBk', '.kkkkkkkkkk.']" />
<PixelArt verdict="good" caption="The same colors as solid clusters: one tapered highlight, a clean reflection band, a shadow along the bottom." :colors="{ k: '#1a1423', B: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', w: '#f4f1e8' }" :rows="['.kkkkkkkkkk.', 'kbcwwwwccbbk', 'kbccccccbbBk', 'kbbbbbbbbBBk', 'kBbbbbbbBBBk', '.kkkkkkkkkk.']" />
</div>

::: tip 🎮 In real games
Look closely at polished game sprites and you will find surprisingly few colors and very few
orphan pixels. Most surfaces are three or four clusters. Detail goes where the player looks (the
face, the weapon) and everything else stays calm.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Cleaning up a noisy rock"
  :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', g: '#a8a0b8', w: '#f4f1e8' }"
  :steps="[
    { label: 'The noisy start', rows: ['....kkkkk...', '..kkgugwpk..', '.kgpwugwgpk.', '.kuwgpgugwpk', 'kgpgwgugpguk', 'kwgugpgwgupk', 'kugpgwgupguk', 'kpuwgpugupk.', '.kpgupwuppk.', '..kkkkkkkk..'], say: 'Here is a rock shaded pixel by pixel. Every color is in the palette, the outline is fine, but at one times size it is just static. Let us fix it without adding a single color.' },
    { label: 'Shadow side first', rows: ['....kkkkk...', '..kkgugwpk..', '.kgpwugwgpk.', '.kuwgpgugwpk', 'kgpgwgugpguk', 'kwgugpgwgupk', 'kuggggguuppk', 'kuuuguuuppk.', '.kpuuuupppk.', '..kkkkkkkk..'], say: 'Decide the light comes from the top left. Start at the bottom: turn the lower rows into one mid tone band and a dark shadow cluster on the bottom right. No light pixels down here.' },
    { label: 'Mid tones', rows: ['....kkkkk...', '..kkgugwpk..', '.kgpwugwgpk.', '.kuwgpgugwpk', 'kggggggguuuk', 'kgggggguuupk', 'kuggggguuppk', 'kuuuguuuppk.', '.kpuuuupppk.', '..kkkkkkkk..'], say: 'In the middle rows, merge everything into one big light grey plane that fades into the mid tone on the right. Big, calm areas are what make the form readable.' },
    { label: 'Calm the top', rows: ['....kkkkk...', '..kkgggguk..', '.kggggggguk.', '.kggggggguuk', 'kggggggguuuk', 'kgggggguuupk', 'kuggggguuppk', 'kuuuguuuppk.', '.kpuuuupppk.', '..kkkkkkkk..'], say: 'Now the top rows: remove every stray dark and white pixel. The rock is now three clean clusters. It looks plain, and that is fine for a moment.' },
    { label: 'One highlight cluster', rows: ['....kkkkk...', '..kkgggguk..', '.kggwwggguk.', '.kgwwgggguuk', 'kggggggguuuk', 'kgggggguuupk', 'kuggggguuppk', 'kuuuguuuppk.', '.kpuuuupppk.', '..kkkkkkkk..'], say: 'Place the white as a single small cluster on the top left, shaped like a short diagonal stroke. One clear highlight says more than ten scattered ones.' },
    { label: 'Check for orphans', mark: [[4, 7]], say: 'Scan for lonely pixels. This light grey pixel in the bottom band touches the big plane above, so it is part of a cluster, not an orphan. It suggests a little bump. Keep it.' },
    { label: 'Judge at 1x', say: 'Compare the small preview with the first step. Same five colors, same outline. The only change is how the pixels are grouped, and now it reads as a solid rock lit from the top left.' },
  ]"
/>

## Try it

Draw a 12×12 rock or blob with an outline and shade it **badly on purpose**: scatter all your greys
randomly. Then clean it up in four passes, judging at 1× after each:

1. Shadow cluster on the side away from the light.
2. One big mid-tone plane.
3. One small, tapered highlight cluster.
4. Hunt orphans: merge every pixel you cannot name a job for.

<PixelEditor :width="16" :height="16" palette="craft16" id="m05-l03-clusters" title="Cluster cleanup" />

## Common pitfalls

::: warning Adding detail by adding noise
More pixels of more colors does not mean more detail. Detail comes from clear shapes. If an area
feels empty, try a better cluster shape before adding new pixels.
:::

::: warning Every cluster the same width
Equal-width bands that follow the outline read as banding. Vary the sizes: one dominant cluster,
smaller supporting ones.
:::

::: warning Holes and bridges
A cluster with single-pixel holes or connected only by a one-pixel diagonal bridge reads as broken.
Fill the hole or thicken the bridge.
:::

::: warning Removing meaningful single pixels
Not every orphan is a mistake. Eyes, glints and rivets are single pixels with a job. Remove noise,
keep signals.
:::

## Quiz

<Quiz :questions="[
  { q: 'What is a cluster?', options: ['A layer in your editor', 'A group of touching pixels of the same color that forms a shape', 'Any single pixel', 'A dithering pattern'], answer: 1, explain: 'Clusters are the shapes the eye reads. Good pixel art is built from deliberate clusters.' },
  { q: 'Which single pixel is most likely noise that should be merged?', options: ['A one-pixel pupil in an eye', 'A white glint on a gem', 'A light pixel alone in the middle of a shadow area', 'A rivet on a metal plate'], answer: 2, explain: 'A light pixel inside a shadow has no job and breaks the shadow cluster. The others carry meaning.' },
  { q: 'Several one-pixel-wide shades run parallel to the outline. What is this called?', options: ['Sel-out', 'Anti-aliasing', 'Dithering', 'Banding'], answer: 3, explain: 'Banding is when shade edges line up in parallel stripes. It flattens the form and competes with the outline.' },
  { q: 'How do you best fix banding?', options: ['Vary cluster sizes and let them follow the light, not the outline', 'Add more colors to each band', 'Make all bands two pixels wide', 'Remove the outline'], answer: 0, explain: 'Clusters should have different sizes and be shaped by the light direction.' },
]" />

## Key takeaways

- The eye reads **clusters**, not single pixels. Group each color into a few deliberate shapes.
- **Orphan pixels** without a job are **noise**; merge or remove them. Keep single pixels that mean something.
- **Banding** comes from parallel, equal-width shades. Vary cluster sizes and follow the light.
- Good clusters are **solid, tapered and meaningful**.
- Always end with a **cleanup pass** at 1×.
