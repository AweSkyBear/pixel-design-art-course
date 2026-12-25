# Concept, composition & palette

> Decide the story, the big shapes, the colors and the motion on one page, before you paint the first
> real pixel.

## Why it matters

A 160×100 canvas holds 16,000 pixels. If you discover on day five that the house should be on the
left, you repaint a third of them. The same change in a thumbnail takes ten seconds. This lesson is
where you are allowed to change your mind.

## Step 1: one sentence of story

Write one sentence with **a place, a someone and a something**:

- "Someone fishes for stars from the edge of a floating island while a whale passes."
- "A lighthouse keeper waters plants on the balcony during a storm."
- "A night train stops at a station where only a cat is waiting."

The place becomes the scenery. The someone gives it scale. The something becomes your rare event. If
the sentence is dull, the picture will be too, so write five and keep the best.

**Do** choose a story that fits one picture. **Avoid** stories that need a before and after; a loop has
no beginning.

## Step 2: three thumbnails

Draw three tiny versions, 30×20 pixels or so, using only **three values**: dark, middle, light. No
details, no color. For each one, change something big: camera height, the side the focal point is on,
or which layer is the dark one.

<PixelEditor :width="96" :height="64" palette="grey5" id="m19-thumbs" title="Six thumbnails, about 30×20 each" />

Then squint at each and ask:

1. What do I look at first? Is that the *someone* or the place where they live?
2. Can I name the foreground, the middle and the background?
3. Is there a quiet area where the eye can rest? The reference keeps the whole upper left sky empty, and
   that is where the whale swims.

## Step 3: the value comp

Take the winner to a larger canvas and place every big shape in four or five greys. This **value comp**
is the real design. Here is how the reference handles it:

<PixelScene scene="sky-observatory" title="Values first" :steps="[
  { show: ['Sky', 'Moon'], grey: true, tick: 0, label: 'Brightest shape', say: 'The moon is the lightest thing in the picture. It sits off center, where you want the eye to land.' },
  { show: ['Sky', 'Moon', 'Rock', 'Grass'], grey: true, tick: 0, label: 'Darkest shape', say: 'The rock is the darkest mass. Its right end stops just under the moon, so light and dark meet at one spot.' },
  { show: ['Sky', 'Moon', 'Cloud sea', 'Rock', 'Grass', 'Near clouds'], grey: true, tick: 0, label: 'Light base', say: 'Bright clouds close the bottom. The island now floats between a dark sky and a light floor.' },
  { grey: true, tick: 0, label: 'Everything', say: 'With all details added, the three big groups are still there. If yours fall apart at this point, the details have too much contrast.' },
  { tick: 0, label: 'Color', say: 'Color comes last and follows the values. The warm windows and lanterns are small, because warm light on a cool picture is loud.' },
]" />

<PixelEditor :width="128" :height="72" palette="grey5" id="m19-comp" title="Your value comp" />

## Step 4: a palette by role

Do not pick "a nice blue". List the **jobs** first, then give each job a color:

| Role | Colors | Notes |
| --- | --- | --- |
| Sky, top to horizon | 4–5 | Neighbors close enough to dither |
| Light source and glow | 2–3 | The lightest colors you own |
| Far shapes | 2–3 | Close to the horizon color |
| Main mass (rock, building) | 4 | Shadow, middle, light, rim |
| Plants | 3–4 | Shadow pulled toward the sky color |
| Focal accents | 2–3 | Used nowhere else |
| Darkest ink | 1 | Eyes, window frames, nothing larger |

This is what makes the second palette cheap: at sunrise the *role* "rock rim light" is still there, only
its color changes. If two objects share a color by accident, give them separate palette entries now, or
you cannot separate them later. In Aseprite, work in **Indexed** mode so each entry can be edited for
the whole picture at once.

## Step 5: the layer list

Write down the layers from back to front, and next to each: still, moving, or swapped between frames.

<PixelScene scene="sky-observatory" title="Layer list, back to front" :steps="[
  { show: ['Sky', 'Stars', 'Moon'], label: 'Backdrop', say: 'Never moves, apart from blinking stars. It can be exported as a single frame.' },
  { show: ['Sky', 'Stars', 'Moon', 'Sky whale', 'Far islets', 'Cloud sea'], label: 'Far world', say: 'Slow movement, low contrast. The whale crosses here once per loop.' },
  { show: ['Sky', 'Stars', 'Moon', 'Far islets', 'Cloud sea', 'Rock', 'Waterfall', 'Grass', 'Observatory'], label: 'The stage', say: 'Everything on the island shares one slow bob, so it can live in one layer group.' },
  { show: ['Sky', 'Stars', 'Moon', 'Far islets', 'Cloud sea', 'Rock', 'Waterfall', 'Grass', 'Observatory', 'Tree', 'Lanterns', 'Angler'], label: 'Actors', say: 'Tree, lanterns and character get their own layers because each has its own timing.' },
  { label: 'Front', say: 'Petals and near clouds pass in front of everything and tie the depth together.' },
]" />

## Step 6: the motion plan

Choose one **master loop** first, then give every moving part a cycle that divides it exactly. The
reference uses 192 ticks at 12 fps, which is 16 seconds:

| Part | Cycles per loop | One cycle | Role |
| --- | --- | --- | --- |
| Island bob | 2 | 96 ticks | Main motion |
| Tree sway | 3 | 64 ticks | Main motion |
| Far clouds | 1 trip | 192 ticks | Ambient |
| Near clouds | 2 trips | 96 ticks | Ambient |
| Lanterns | 3, a little late | 64 ticks | Secondary, follows the tree |
| Breathing | 6 | 32 ticks | Character |
| Scarf | 8 | 24 ticks | Character |
| Waterfall texture | 24 | 8 ticks | Texture |
| Whale | 1 crossing | about 119 ticks | Rare event |

Two things to copy. Nearly every number is different, so parts drift in and out of step and the picture never
pulses as one. And big things are slow while small things are fast, which is what gives them weight.

**Do** decide what may move at the focal point and calm down everything near it. **Avoid** 7 ticks in a
192-tick loop: 192 ÷ 7 is not whole, so it jumps at the restart.

## Checklist

- [ ] My story fits in one sentence with a place, a someone and a something.
- [ ] I drew at least three thumbnails that differ in a big way.
- [ ] The comp reads in greyscale at 1×.
- [ ] Every palette entry has a job.
- [ ] Every cycle divides the master loop.

## Key takeaways

- Thumbnails are cheap and repainting is not: decide the big shapes at 30×20.
- Values carry the composition. Color follows them.
- Name palette entries by role and the second palette is almost free.
- Pick the master loop first, then only cycles that divide it.

**Next:** [Build guide (milestones)](/modules/19-diorama/02-build)
