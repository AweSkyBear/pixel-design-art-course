# Wood, stone & ground

> After this lesson you can draw wood grain that flows, rocks that sit together as a believable
> cluster, and dirt or sand that reads as ground without turning into noise.

## Why it matters

Wood, stone and earth are the "everyday" materials of pixel art. Every crate, door, fence, cliff,
path and dungeon wall is made of them, so you will draw them hundreds of times. They are also the
materials that most quickly turn into a mess: wood becomes ruled paper, rocks become a carton of
identical eggs, and dirt becomes static.

The principles from [Texture principles](/modules/07-materials/01-texture-principles) apply
directly: suggest instead of draw, clusters instead of noise, texture follows form. This lesson
turns them into concrete recipes for three matte, rough materials. Matte means **narrow value
range and soft-ish shading**, so here the texture itself carries more of the material than it did
for metal or glass.

## Wood: grain that flows

Wood grain is made of long fibers running along the length of a board. From the side you see them
as lines, but **not** as continuous, evenly spaced lines. Real grain:

- **Breaks and restarts.** Lines are long dashes of different lengths, not full-width stripes.
- **Varies in spacing.** Some lines bunch together, others leave wide calm areas.
- **Flows around knots.** A knot is a dark oval where a branch grew; nearby grain bends around it
  like water around a stone.
- **Follows the plank.** On a curved surface (a barrel) grain curves too.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Full-length, evenly spaced lines. It reads as stripes or a ruled notebook, not wood." :colors="{ k: '#1a1423', d: '#7a2e3a', t: '#d9a066' }" :rows="[
  'kkkkkkkkkkkkkkkk',
  'kttttttttttttttk',
  'kddddddddddddddk',
  'kttttttttttttttk',
  'kddddddddddddddk',
  'kttttttttttttttk',
  'kddddddddddddddk',
  'kkkkkkkkkkkkkkkk',
]" />
<PixelArt verdict="good" caption="Broken grain dashes in a soft mid color, a dark knot with grain bending around it, a lit top edge and a dark bottom edge." :colors="{ k: '#1a1423', d: '#7a2e3a', o: '#f08a4b', t: '#d9a066', y: '#ffd166' }" :rows="[
  'kkkkkkkkkkkkkkkk',
  'kyyyyyyyyyyyyyyk',
  'kttoooottoootttk',
  'ktttttttotddottk',
  'kooottttotddottk',
  'kttttoootoootook',
  'kddddddddddddddk',
  'kkkkkkkkkkkkkkkk',
]" />
</div>

Two details matter more than they look:

1. **Grain color is close to the base.** The dashes use a mid-tone just one step away from the
   plank color. The darkest color is saved for the knot and the shadowed edge. If grain lines are as
   dark as the outline, the plank shatters into strips.
2. **The plank is still a shaded form.** A light top edge and a dark bottom edge come first, exactly
   like the stone block in the last lesson. Grain sits on top of that.

::: tip 🖌️ Studio tip
For end grain (the cut end of a log or a post) draw two or three uneven rings, not perfect circles,
with a darker crack running from the center outward. One crack is enough to say "dry, old wood".
:::

## Stone: clusters, not eggs

A single stone is easy: a lumpy shape with a light top-left and a dark bottom-right, as you learned
in [Module 04](/modules/04-shading/). The challenge is a **group** of stones: a rock pile, a cliff,
a cobbled path. The common mistake is to draw identical rocks, evenly spaced. Nature does not do
that, and the eye spots it instantly.

Make rock groups like this:

- **Vary size dramatically.** One big rock, two or three medium ones, a few small pebbles. The
  classic ratio is *big, medium, small*: it reads as natural and gives the eye a place to start.
- **Overlap.** Rocks in front cover rocks behind. Overlap creates depth for free.
- **Share one light.** Every rock gets its light on the same side, its dark on the other.
- **Ground them.** A dark contact shadow where rock meets ground makes the pile sit instead of
  float.
- **Break the outline.** Rocks have flat facets and chipped corners, so use straight segments and a
  few corners, not smooth ovals.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Three identical rocks at equal spacing, no contact shadow. They look like eggs in a carton." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', l: '#a8a0b8', t: '#d9a066' }" :rows="[
  '..kk...kk...kk..',
  '.klpk.klpk.klpk.',
  '.kupk.kupk.kupk.',
  'ttkktttkktttkktt',
  'tttttttttttttttt',
]" />
<PixelArt verdict="good" caption="Big, medium and small, overlapping, all lit from the top-left, with a contact shadow tying them to the ground." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', l: '#a8a0b8', t: '#d9a066', d: '#7a2e3a' }" :rows="[
  '...kkkk.........',
  '..kllluk........',
  '.klluuupk.kkk...',
  '.kluuuppkklupk..',
  'tkuppppkdkuppkut',
  'tddddddddddddtdt',
]" />
</div>

### Cracks and chips

Cracks in stone follow the same rule as in the last lesson: a **connected** dark line, with light
pixels on the edge that faces the light. Make cracks start at an edge or corner (where stress
happens), branch at most once, and get thinner as they go. A chip is a missing corner: cut the
outline inward and give the new little face a lighter value. One crack and one chip per stone is
usually plenty.

::: tip 🔍 Zoom out
At 1× rocks read by their **light-dark split**, not their texture. If your rock pile looks flat,
increase the contrast between each rock's light and shadow side before adding a single crack.
:::

## Ground: dirt, pebbles and sand

Ground covers huge areas and sits behind everything important. Its job is to be **quiet**. Noisy
ground fights your characters and items for attention; a calm ground makes them pop.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Specks everywhere at equal density. Reads as static, and any sprite on top would be hard to see." :colors="{ t: '#d9a066', o: '#f08a4b', d: '#7a2e3a' }" :rows="[
  'tottdtotttdtotdt',
  'dttotttdtotttdto',
  'ttdtotdttotdttot',
  'otttdttottdtotdt',
  'tdtottdtotttdtto',
  'ttotdttotdtottdt',
  'dttottotdtttottd',
  'tottdtttodtottot',
]" />
<PixelArt verdict="good" caption="Mostly flat dirt. Two small pebble groups with a light top and dark bottom, and one dent. Calm, but clearly ground." :colors="{ t: '#d9a066', o: '#f08a4b', d: '#7a2e3a', y: '#ffd166' }" :rows="[
  'tttttttttttttttt',
  'tttyottttttttttt',
  'tttddtyttttttttt',
  'ttttttdttttttttt',
  'tttttttttttttttt',
  'tttttttttttyyott',
  'tttttttttttddddt',
  'totttttttttttttt',
]" />
</div>

Recipes:

- **Dirt**: one base color covering most of the area. Add pebbles as tiny two-value clusters
  (light top, dark bottom) and dents as the reverse (dark top, light bottom). Group them, then leave
  big empty gaps.
- **Sand**: smoother than dirt. Suggest wind ripples with short, slightly curved light dashes, each
  with a shadow dash one pixel below and shifted. Very few pebbles.
- **Mud or wet ground**: darker, slightly more saturated, with one or two small bright specular
  pixels where water catches the light (the metal lesson, in miniature).
- **Tiling ground** (covered properly in [Module 10](/modules/10-tiles/)): avoid any one feature that
  stands out, or the repeat becomes obvious.

<PixelArt caption="Sand: short light ripple dashes, each with a shadow dash just below and offset. No outlines, no specks." :colors="{ t: '#d9a066', o: '#f08a4b', y: '#ffd166' }" :rows="[
  'tttyyyyttttttttt',
  'ttttoooottttyyyt',
  'ttttttttttttooot',
  'yyyttttttttttttt',
  'tooottttyyyyyttt',
  'tttttttttooooott',
]" />

::: tip 🎮 In real games
Many top-down games keep the main walkable ground almost flat and put texture into the **borders**:
where grass meets dirt, where a path meets a wall. Those transitions are where the eye expects
detail, and they help the player read the walkable area at a glance.
:::

## ▶ Walkthrough

<PixelPlayer
  title="A small wooden crate"
  :colors="{ k: '#1a1423', d: '#7a2e3a', o: '#f08a4b', t: '#d9a066', y: '#ffd166' }"
  :steps="[
    { label: 'Box outline', rows: ['kkkkkkkkkkkk', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'kkkkkkkkkkkk'], say: 'A twelve by twelve box. Crates are simple shapes, so the material has to do the work.' },
    { label: 'Frame', rows: ['kkkkkkkkkkkk', 'kyyyyyyyyyok', 'ky........ok', 'ky........ok', 'ky........ok', 'ky........ok', 'ky........ok', 'ky........ok', 'ky........ok', 'ky........ok', 'kooooooooook', 'kkkkkkkkkkkk'], say: 'A frame of thicker boards. The top and left boards face the light and get the pale yellow, the right and bottom ones get orange. The form comes first.' },
    { label: 'Planks', rows: ['kkkkkkkkkkkk', 'kyyyyyyyyyok', 'kyttttttttok', 'kyttttttttok', 'kyttttttttok', 'kyttttttttok', 'kyttttttttok', 'kyttttttttok', 'kyttttttttok', 'kyttttttttok', 'kooooooooook', 'kkkkkkkkkkkk'], say: 'Fill the inside with the base wood color. This sand tone will cover most of the crate.' },
    { label: 'Gaps between planks', rows: ['kkkkkkkkkkkk', 'kyyyyyyyyyok', 'kyttttttttok', 'kyttttttttok', 'kyddddddddok', 'kyttttttttok', 'kyttttttttok', 'kyddddddddok', 'kyttttttttok', 'kyttttttttok', 'kooooooooook', 'kkkkkkkkkkkk'], say: 'Two dark lines split the inside into three planks. These are the darkest marks inside the crate, because the gaps are deep.' },
    { label: 'Diagonal brace', rows: ['kkkkkkkkkkkk', 'kyyyyyyyyyok', 'kytttttttook', 'kyttttttotok', 'kydddddoddok', 'kyttttotttok', 'kytttottttok', 'kyddodddddok', 'kytottttttok', 'kyotttttttok', 'kooooooooook', 'kkkkkkkkkkkk'], say: 'A diagonal brace from bottom left to top right, one even pixel step per row. It crosses the gaps, which shows it sits in front of the planks.' },
    { label: 'Light the brace', rows: ['kkkkkkkkkkkk', 'kyyyyyyyyyok', 'kyttttttyook', 'kytttttyotok', 'kyddddyoddok', 'kytttyotttok', 'kyttyottttok', 'kydyodddddok', 'kyyottttttok', 'kyotttttttok', 'kooooooooook', 'kkkkkkkkkkkk'], say: 'A pale pixel on the upper left of each brace step. Now the brace has a lit side and a shaded side, so it reads as a raised board.' },
    { label: 'A little grain', rows: ['kkkkkkkkkkkk', 'kyyyyyyyyyok', 'kyttttttyook', 'kytoottyotok', 'kyddddyoddok', 'kytttyotoook', 'kyttyottttok', 'kydyodddddok', 'kyyotttootok', 'kyotttttttok', 'kooooooooook', 'kkkkkkkkkkkk'], say: 'Three short grain dashes in orange, one per plank, at different positions. Short, broken and close in value to the base. That is all the grain we need.' },
    { label: 'Judge at 1x', say: 'At real size the frame, gaps and brace say crate, and the few dashes say wood. Most of each plank is still flat color.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="STg1P7sEfEw" title="Pixel Art Wood Texture Tutorial" author="Mislav | 1 Bit Studio" />

Watch how the grain lines are broken and spaced unevenly, and how much flat color is left between them.

## Try it

On a 16×16 canvas, draw a patch of ground with a small rock cluster: one big rock, one medium rock
and one or two pebbles, all lit from the top-left, with a contact shadow. Keep at least half of the
ground completely flat. Then check at 1×: do the rocks read as a group sitting on the ground?

<PixelEditor :width="16" :height="16" palette="craft16" id="m07-l03-rocks" title="Rocks on the ground" />

::: details Hint
Draw the rocks back to front: the biggest one first, then the medium one overlapping its lower
right, then the pebbles. Use the sand color for the ground and dark red for the contact shadow so
the stone greys stand out.
:::

## Common pitfalls

::: warning Ruled-paper wood
Full-length, evenly spaced, dark grain lines read as stripes. Break them into dashes of varied
length, vary the spacing and keep them close in value to the base.
:::

::: warning Egg-carton rocks
Same size, same shape, same spacing. Vary the sizes (big, medium, small), overlap them and give
the group one shared contact shadow.
:::

::: warning Ground louder than the character
If your ground has more contrast than the sprite standing on it, the sprite gets lost. Flatten the
ground and lower its contrast first.
:::

::: warning Smooth, oval stones
Rocks are faceted and chipped. Use straight outline segments and a couple of corners, and split
light and shadow sides along a clear edge.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which grain reads most like wood?', options: ['Full-width dark lines at equal spacing', 'Random single dark pixels', 'Broken dashes of varied length, close in value to the base, bending around a knot', 'No grain, only an outline'], answer: 2, explain: 'Real grain is long but broken, unevenly spaced and flows around knots. Keeping it close in value to the base stops the plank from shattering.' },
  { q: 'You draw a rock pile and it looks artificial. What is the most likely cause?', options: ['The rocks are all the same size and evenly spaced', 'The rocks overlap', 'The rocks share one light direction', 'There is a contact shadow'], answer: 0, explain: 'Identical, evenly spaced elements look manufactured. Vary size (big, medium, small), overlap them and keep the light consistent.' },
  { q: 'What does a contact shadow do for a rock?', options: ['Adds texture', 'Makes it sit on the ground instead of floating', 'Makes it look shiny', 'Replaces the outline'], answer: 1, explain: 'A dark band where an object meets the ground anchors it. Without it, objects seem to hover.' },
  { q: 'What is the main job of ground texture in a game scene?', options: ['To show off as much detail as possible', 'To stay quiet so characters and items stand out', 'To use every color in the palette', 'To be darker than the outline'], answer: 1, explain: 'Ground covers large areas behind everything important. Keep it calm and low contrast so the important things pop.' },
]" />

## Key takeaways

- **Wood**: broken, unevenly spaced grain dashes, close in value to the base, flowing around knots, on a shaded plank.
- **Stone groups**: big, medium, small; overlapping; one shared light; a contact shadow.
- **Cracks and chips**: connected, starting from edges, dark paired with light; one or two per stone.
- **Ground**: mostly flat, with a few grouped pebbles and big rest areas. Sand gets offset ripple dashes.
- Matte materials keep a **narrow value range**: save your darkest darks for gaps, knots and contact shadows.
