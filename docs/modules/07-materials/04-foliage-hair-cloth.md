# Foliage, hair & cloth

> After this lesson you can draw trees, bushes, hair and fabric as a few shaded clumps and folds
> instead of thousands of leaves and strands, so they read clearly at small sizes.

## Why it matters

A tree has tens of thousands of leaves. A head has around a hundred thousand hairs. A shirt has
countless tiny wrinkles. If you try to draw any of these one element at a time, you get the same
result every time: noise. A tree turns into green static, hair turns into a striped helmet, and a
shirt looks crumpled for no reason.

These three materials share one solution: **group the many small things into a few big shapes,
shade those shapes, and only then add a few hints of the small things at the edges.** Leaves become
leaf clumps, hairs become locks, wrinkles become folds that start from a pull point. This lesson
shows how.

## The big idea: clumps, not strands

Look at a real bush from across the street. You do not see leaves. You see a few rounded masses,
each with a lit top and a shadowed underside, with dark gaps between them. Only along the edges, where
the silhouette meets the sky, do you notice individual leaves.

That is exactly the order to work in:

1. **Silhouette** of the whole mass.
2. **Clumps**: split it into 2 to 5 big sub-shapes.
3. **Shade each clump like a simple form** (usually a ball): light top, dark bottom, darkest where
   clumps overlap.
4. **Edge hints**: a few leaf tips, hair points or fold ends, mostly along the silhouette and the
   light-to-shadow boundary.

This is the "suggest, don't draw" rule from
[Texture principles](/modules/07-materials/01-texture-principles) applied to soft, organic materials.

::: tip 🔍 Zoom out
Squint at your foliage or hair. If you can count the clumps (three, four, five), it will read. If
it looks like an even grey-green texture, you have strands and no clumps.
:::

## Foliage: leaf clusters

Here is the same treetop made both ways, with the same three greens.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Every pixel a leaf: light, mid and dark scattered evenly. No volume, no light direction, pure noise at 1×." :colors="{ k: '#1a1423', G: '#2e5c4b', g: '#4d9b54', L: '#a7d468' }" :rows="[
  '......kkkk......',
  '....kkLgLGkk....',
  '...kgLGLgGLgk...',
  '.kkkLGgLGgLGkkk.',
  'kLGgLGLgGLgGLgGk',
  'kGLgGLgLGgLGgLLk',
  'kLgGLGgLgGLgGLgk',
  'kgLGgLGkLgGLgGLk',
  '.kLgGLk.kGLgLGk.',
  '..kkkk...kkkkk..',
]" />
<PixelArt verdict="good" caption="Three clumps, each lit on its top-left and dark underneath. Dark gaps between clumps give depth." :colors="{ k: '#1a1423', G: '#2e5c4b', g: '#4d9b54', L: '#a7d468' }" :rows="[
  '......kkkk......',
  '....kkLLLgkk....',
  '...kLLLggggGk...',
  '.kkkLLgggGGGkkk.',
  'kLLLGGGGGGGLLLgk',
  'kLLggGGGGGLLgggk',
  'kLgggGGGLLgggGGk',
  'kggGGGGkgggGGGGk',
  '.kGGGGk.kGGGGGk.',
  '..kkkk...kkkkk..',
]" />
</div>

Foliage tips:

- **Value tells the clumps apart.** The underside of an upper clump is dark, and the top of the
  clump below it is light. That light-against-dark edge is what separates them.
- **Bumpy silhouette.** A perfectly round tree looks like a lollipop. Break the outline with small
  bumps where clumps bulge, and maybe one or two leaf points.
- **Leaf shape at the edges only.** If your style has visible leaves, draw a few on the lit edge of
  each clump as tiny two- or three-pixel shapes. Inside the clump, flat color is fine.
- **Cool the shadows.** In craft16 the deepest green is a blue-green. Hue-shifted shadows (from
  [Module 03](/modules/03-color/)) make foliage feel alive instead of muddy.
- **Light through gaps.** In larger trees, one or two small holes showing the sky behind make the
  canopy feel airy.

## Hair: locks, not lines

Hair has the same problem in a smaller space. The instinct is to draw lines for hairs. Even with
just two colors, alternating light and dark lines create a stripy helmet. Instead, group hair into
**locks**: a few big, tapered shapes that flow from the parting, each shaded as a tube with a light
band where it faces the light.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Strands: alternating dark and mid lines. Stripy, flat and noisy, like a knitted cap." :colors="{ k: '#1a1423', d: '#7a2e3a', r: '#c83f49', t: '#d9a066' }" :rows="[
  '...kkkkkk...',
  '..krdrdrdk..',
  '.krdrdrdrdk.',
  'krdrdrdrdrdk',
  'krdrdrdrdrdk',
  'krdrdrdrdrdk',
  'krttttttttdk',
  'krttkttkttdk',
  'kdttttttttdk',
  '.kdttttttdk.',
  '..kkttttkk..',
  '....kttk....',
]" />
<PixelArt verdict="good" caption="Locks: a few tapered clumps, a shared highlight band near the top, dark splits between locks, pointed bangs." :colors="{ k: '#1a1423', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', t: '#d9a066' }" :rows="[
  '...kkkkkk...',
  '..kooorrrk..',
  '.korrooorrk.',
  'korrdrrrdrrk',
  'krrdrrdrrrdk',
  'krdtrdttrdrk',
  'krttttttttdk',
  'krttkttkttdk',
  'kdttttttttdk',
  '.kdttttttdk.',
  '..kkttttkk..',
  '....kttk....',
]" />
</div>

Hair tips:

- **Highlight band, not highlight dots.** Shiny hair has a light band that runs *across* the locks
  (around the curve of the head), broken where locks separate. Matte or curly hair has a softer,
  smaller highlight.
- **Taper the ends.** Locks end in points, which is what turns a blob into hair. Bangs that hang
  onto the forehead in two or three points read instantly.
- **Separate with dark splits**, not outlines everywhere. A short dark line between two locks is
  enough.
- **Hair is a silhouette tool.** Spiky, flowing or round hair is often the most recognizable part
  of a small character, as you saw in [Module 06](/modules/06-sprites/). Design it as a shape first.

## Cloth: folds start at tension points

Fabric is soft, so it hangs, bunches and stretches. Folds are not random: they **start where the
cloth is held or pulled** (a pin, a shoulder, a belt, an elbow, a knee) and **radiate away** from
that point. Between two pins, cloth sags in a U or V shape. Where cloth is compressed (inside of
an elbow), folds bunch up into short zig-zags.

Each fold is a ridge with a **lit side** and a **shadow side** next to each other, just like a
crack in stone or a grain line in wood, only softer and longer.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Random fold lines that ignore where the banner is held. It reads as dented or dirty, not draped." :colors="{ k: '#1a1423', B: '#1f3f6e', b: '#3b7dd8', s: '#7fd1e8' }" :rows="[
  'kkkkkkkkkkkk',
  'kbbbbbbbbbbk',
  'kbsBbbbBsbbk',
  'kbbbbsBbbbbk',
  'kBsbbbbbbBsk',
  'kbbbsBbbbbbk',
  'kbbbbbbsBbbk',
  'ksBbbbbbbbbk',
  'kbbbbsBbbsBk',
  'kbbBsbbbbbbk',
  'kBBBBBBBBBBk',
  'kkkkkkkkkkkk',
]" />
<PixelArt verdict="good" caption="Hung from the two top corners: folds radiate from each pin and meet in a V where the cloth sags." :colors="{ k: '#1a1423', B: '#1f3f6e', b: '#3b7dd8', s: '#7fd1e8' }" :rows="[
  'kkkkkkkkkkkk',
  'kbbbbbbbbbbk',
  'kBsbbbbbbsBk',
  'kbBsbbbbsBbk',
  'kbbBsbbsBbbk',
  'kbbbBssBbbbk',
  'kbbbbBBbbbbk',
  'kbbbbbbbbbbk',
  'kbbbbbbbbbbk',
  'kbbbbbbbbbbk',
  'kBBBBBBBBBBk',
  'kkkkkkkkkkkk',
]" />
</div>

Cloth tips:

- **Find the pins first.** Before drawing a fold, ask "what is holding or pulling this cloth?"
  Every fold should point back to an answer.
- **Fewer, longer folds.** On a 16 px character, a shirt needs one or two folds, if any. A cape
  might need three.
- **Material changes the folds.** Silk and thin fabric: many thin, long folds with bright
  highlights. Wool and leather: few, broad, rounded folds with a narrow value range. Stiff canvas:
  sharp angular folds.
- **The hem tells the story.** The bottom edge of a curtain or cape zig-zags in and out with the
  folds. A straight hem on folded cloth looks wrong.

::: tip 🎮 In real games
Small character sprites often show cloth only through silhouette and one shadow shape: a cape is a
flat color with a darker inner side, a skirt flares out at the hem. Folds appear mainly in larger
portraits and in animation, where a cape swinging behind a character becomes the follow-through
you will study in [Module 08](/modules/08-animation/).
:::

## ▶ Walkthrough

<PixelPlayer
  title="A bush built from clumps"
  :colors="{ k: '#1a1423', G: '#2e5c4b', g: '#4d9b54', L: '#a7d468' }"
  :steps="[
    { label: 'Bumpy silhouette', rows: ['...kkk..kkk...', '..k...kk...k..', '.k..........k.', 'k............k', 'k............k', 'k............k', '.k....k.....k.', '..kkkk.kkkkk..'], say: 'Start with the outline of the whole bush. Two bumps on top and a notch at the bottom already hint that it is made of several masses.' },
    { label: 'Flat mid green', rows: ['...kkk..kkk...', '..kgggkkgggk..', '.kggggggggggk.', 'kggggggggggggk', 'kggggggggggggk', 'kggggggggggggk', '.kggggkgggggk.', '..kkkk.kkkkk..'], say: 'Fill everything with the middle green. This will remain the most common color.' },
    { label: 'Clump shadows', rows: ['...kkk..kkk...', '..kgggkkgggk..', '.kgggGGgggGGk.', 'kggggggggggGGk', 'kgggggGgggGGGk', 'kgggGGGggGGGGk', '.kGGGGkGGGGGk.', '..kkkk.kkkkk..'], say: 'Now think in clumps: two on top, one wide one in front. Each clump gets a dark underside, and the darkest areas sit where clumps overlap and at the bottom.' },
    { label: 'Clump lights', rows: ['...kkk..kkk...', '..kLLgkkLLgk..', '.kLggGGLggGGk.', 'kLLLggLLLggGGk', 'kLggggGgggGGGk', 'kgggGGGggGGGGk', '.kGGGGkGGGGGk.', '..kkkk.kkkkk..'], say: 'Light comes from the top left. Each clump gets a light green patch on its upper left. Light next to the dark of the clump above is what separates them.' },
    { label: 'Leaf hints', rows: ['...kkk..kkk...', '..kLLgkkLLgk..', '.kLggGGLggGGk.', 'kLLLggLLLggGGk', 'kLggggGgLgGGGk', 'kgLgGGGggGGGGk', '.kGGGGkGGGGGk.', '..kkkk.kkkkk..'], say: 'Two single light pixels near the lit edges suggest individual leaves catching the light. We stop at two. More would turn back into noise.' },
    { label: 'Judge at 1x', say: 'At real size you see three rounded masses, lit from one side. Nobody counts leaves, yet it clearly reads as a leafy bush.' },
  ]"
/>

## Try it

Pick one: a small tree canopy, a head of hair, or a cape hanging from a character's shoulders.
Draw it on a 16×16 canvas in this order: silhouette, clumps (or locks, or pins and folds), shading,
then at most four edge hints. Squint at the 1× preview: can you count the clumps?

<PixelEditor :width="16" :height="16" palette="craft16" id="m07-l04-clumps" title="Clumps, locks or folds" />

::: details Hint
Use three values of one hue plus the outline. For foliage, the craft16 greens; for hair, dark red,
red and orange; for cloth, deep blue, blue and sky. If you reach for a fourth value inside a clump,
you are probably adding noise.
:::

## Common pitfalls

::: warning Drawing every leaf or hair
Single-pixel leaves and one-pixel hair lines become noise and stripes. Group them into clumps and
locks, then hint at a few individual elements on the edges.
:::

::: warning One flat blob
The opposite mistake: a tree that is one green circle with a single highlight. Split it into
several clumps, each with its own light and shadow.
:::

::: warning Folds with no cause
Every fold should start at a point that holds, pulls or compresses the cloth. If you cannot name
the pin, delete the fold.
:::

::: warning Stripy highlights on hair
A highlight on every lock at a different height reads as stripes. Line the highlights up into one
band that wraps around the head.
:::

## Quiz

<Quiz :questions="[
  { q: 'What is the best first step after the silhouette of a tree?', options: ['Draw individual leaves along the outline', 'Split the mass into a few clumps and shade each like a ball', 'Dither the whole canopy', 'Add a bright highlight in the center'], answer: 1, explain: 'Clumps first, shaded as simple forms. Individual leaves are optional hints added last, mostly on the edges.' },
  { q: 'Why does hair drawn as alternating light and dark lines look wrong?', options: ['It uses too few colors', 'Hair should always be black', 'Hair lines must be diagonal', 'Lines read as stripes and destroy the volume of the head'], answer: 3, explain: 'Strands become a stripy pattern. Locks with a shared highlight band show volume and flow.' },
  { q: 'Where do cloth folds start?', options: ['Anywhere you need more detail', 'At the hem', 'At points where the cloth is held, pulled or compressed', 'In the center of the cloth'], answer: 2, explain: 'Folds radiate from tension points like pins, shoulders and belts. Folds without a cause read as dents or dirt.' },
  { q: 'What separates two overlapping foliage clumps most clearly?', options: ['A black outline around every clump', 'The light top of the lower clump against the dark underside of the upper one', 'A different hue for each clump', 'Noise between them'], answer: 1, explain: 'Value contrast at the overlap does the job without extra outlines: light against dark.' },
  { q: 'How should a silk scarf differ from a wool coat?', options: ['Silk: many thin folds with bright highlights; wool: few broad folds, narrow value range', 'They should look the same', 'Wool needs more highlights', 'Silk should have no folds'], answer: 0, explain: 'Thin, shiny fabric folds often and catches sharp light. Thick, matte fabric folds broadly and softly.' },
]" />

## Key takeaways

- Organic materials are **many small things**: draw them as **a few big clumps** instead.
- Work in order: **silhouette, clumps, shading, edge hints**.
- **Foliage**: clumps shaded like balls, light against dark where they overlap, a bumpy outline.
- **Hair**: tapered locks, a highlight band that wraps the head, pointed ends.
- **Cloth**: folds radiate from **tension points**, each fold a lit ridge next to a shadow; fabric type sets fold count and contrast.
