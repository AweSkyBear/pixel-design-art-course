# Lightning, beams & energy

> After this lesson you can build a lightning bolt from a main path and branches, give it a believable
> two-tick life with an afterimage, and paint charged beams, orbs and crawling electricity.

## Why it matters

Your first lightning bolt probably looked like a yellow Z. Everyone draws that one, because it is the
symbol from warning signs. Real lightning is a thin, crooked river of light that exists for a blink and
then haunts your eyes for a moment. Beams have the opposite problem: they stay on screen, and a bright
stripe that just sits there quickly looks like a painted pipe.

Both are made of energy, so nothing about them is solid. Their form comes from **thickness, rhythm and
the light around them**.

<PixelScene scene="storm-spire" caption="A tower that harvests lightning: one main strike, a weaker one later, and a lot of electricity crawling in between. Loop: 150 ticks at 15 per second." />

## Building a bolt

Work from big to small, and use the line tool only for short pieces.

1. **Main path.** Mark the start and the end. Push the middle sideways by about a fifth of the length.
   Then do the same with the middle of each half, and once more with the quarters. You get a path that
   wanders but still arrives.
2. **Uneven segments.** Mix pieces of 2 pixels with pieces of 7. Avoid the same angle twice in a row.
3. **Branches.** Add three to five. They leave at 25 to 50 degrees, keep travelling **onward** and are
   thinner and darker than the main path. Most are shorter than a third of it.
4. **Thickness.** White core, one pixel wide. A blue or violet pixel on both sides. On the biggest strike,
   add a pale second pixel next to the core. Branches get no white at all.

<div class="pixel-row">
<PixelArt verdict="good" caption="Long and short segments, uneven angles, thin branches that keep travelling down." :colors="{ k: '#1a1423', w: '#f4f1e8', b: '#3b7dd8', c: '#7fd1e8' }" :rows="[
  'kkkkkkkkkkkkkkkkkkbwbkkkkkkk',
  'kkkkkkkkkkkkkkkkkkbwbkkkkkkk',
  'kkkkkkkkkkkkkkkkkkbwbkkkkkkk',
  'kkkkkkkkkkkbcckkkbwbkkkkkkkk',
  'kkkkkkkkkkbkkkbwwwwbkkkkkkkk',
  'kkkkkkkkbbkkkbwbkkkkkkkkkkkk',
  'kkkkkkkbkkkbwwbkkkkkkkkkkkkk',
  'kkkkkkkkkbwwbkkkkkkkkkkkkkkk',
  'kkkkkkkkbwbckkkkkkkkkkkkkkkk',
  'kkkkkkkkbwbkckkkkkkkkkkkkkkk',
  'kkkkkkkkbwbkckkkkkkkkkkkkkkk',
  'kkkkkkkbwbkkbkkkkkkkkkkkkkkk',
  'kkkkkcbwbkkkkbkkkkkkkkkkkkkk',
  'kkbbbbkbwbkkkbbkkkkkkkkkkkkk',
  'kkkkkkkbwbkkkkbkkkkkkkkkkkkk',
  'kkkkkkkkbwbkkkbkkkkkkkkkkkkk',
  'kkkkkkkkbwbkkkbkkkkkkkkkkkkk',
  'kkkkkkkkkbwbkkkkkkkkkkkkkkkk',
  'kkkkkkkkkbwbkkkkkkkkkkkkkkkk',
  'kkkkkkkkkbwbkkkkkkkkkkkkkkkk',
  'kkkkkkkkkbwbbkkkkkkkkkkkkkkk',
  'kkkkkkkkkbwbbkkkkkkkkkkkkkkk',
  'kkkkkkkkkbwbbkkkkkkkkkkkkkkk',
  'kkkkkkkkkbwbkkkkkkkkkkkkkkkk',
  'kkkkkkkkkbwbkkkkkkkkkkkkkkkk',
  'kkkkkkccccckkkkkkkkkkkkkkkkk',
  'kkkbbbbbbbbbbbkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
]" />
<PixelArt verdict="bad" caption="Equal zigzags, one thickness, branches at right angles. It reads as a stair or a road sign." :colors="{ k: '#1a1423', w: '#f4f1e8' }" :rows="[
  'kkkkkkkkkkkkkkkkkkwwkkkkkkkk',
  'kkkkkkkkkkkkkkkkwwwkkkkkkkkk',
  'kkkkkkkkkkkkkkkwwkkkkkkkkkkk',
  'kkkkkkkkkkkkkwwwkkkkkkkkkkkk',
  'kkkkkwwwwwwwwwkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkwwwkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkwwkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkwwwkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkwwkkkkkkkk',
  'kkkkkkkkkkkkkkkkwwwkkkkkkkkk',
  'kkkkkkkkkkkkkkkwwkkkkkkkkkkk',
  'kkkkkkkkkkkkkwwwkkkkkkkkkkkk',
  'kkkkkwwwwwwwwwkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkwwwkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkwwkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkwwwkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkwwkkkkkkkk',
  'kkkkkkkkkkkkkkkkwwwkkkkkkkkk',
  'kkkkkkkkkkkkkkkwwkkkkkkkkkkk',
  'kkkkkkkkkkkkkwwwkkkkkkkkkkkk',
  'kkkkkwwwwwwwwwkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkwwwkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkwwkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkwwwkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkwwkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
]" />
</div>

::: tip 🔍 Zoom out
At 1× the bolt must read as **one line with a few hairs**. If it looks like a net or a tree, delete half
of the branches.
:::

## The life of a bolt: two ticks, then a ghost

A bolt should not move. It appears complete, and then it is gone. What makes it feel electric is the
order of these seven ticks:

| Ticks | What you draw |
| --- | --- |
| 1–2 | The full bolt: white core, bright edges, all branches |
| 3 | A **different** path between the same two ends, thin, one color darker |
| 4–5 | The first path again, without white, broken into pieces |
| 6–7 | Fewer pieces, in the darkest energy color |

The broken pieces are the **afterimage**. Your eyes create one when they look at a real flash. Drawing it
yourself lets the bolt be extremely short without anyone missing it.

<PixelAnim title="Life of one bolt" caption="Two ticks bright, one tick on a new thin path, then a broken afterimage of the first path." :fps="15" :colors="{ k: '#1a1423', w: '#f4f1e8', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8' }" :frames="[
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkbwckkkkkkk',
    'kkkkkkkkkkkkkkkkkkbwckkkkkkk',
    'kkkkkkkkkkkkkkkkkkbwckkkkkkk',
    'kkkkkkkkkkkbcckkkbwckkkkkkkk',
    'kkkkkkkkkkbkkkbwwwwckkkkkkkk',
    'kkkkkkkkbbkkkbwckkkkkkkkkkkk',
    'kkkkkkkbkkkbwwckkkkkkkkkkkkk',
    'kkkkkkkkkbwwckkkkkkkkkkkkkkk',
    'kkkkkkkkbwcckkkkkkkkkkkkkkkk',
    'kkkkkkkkbwckckkkkkkkkkkkkkkk',
    'kkkkkkkkbwckckkkkkkkkkkkkkkk',
    'kkkkkkkbwckkbkkkkkkkkkkkkkkk',
    'kkkkkcbwckkkkbkkkkkkkkkkkkkk',
    'kkbbbbkbwckkkbbkkkkkkkkkkkkk',
    'kkkkkkkbwckkkkbkkkkkkkkkkkkk',
    'kkkkkkkkbwckkkbkkkkkkkkkkkkk',
    'kkkkkkkkbwckkkbkkkkkkkkkkkkk',
    'kkkkkkkkkbwckkkkkkkkkkkkkkkk',
    'kkkkkkkkkbwckkkkkkkkkkkkkkkk',
    'kkkkkkkkkbwckkkkkkkkkkkkkkkk',
    'kkkkkkkkkbwcbkkkkkkkkkkkkkkk',
    'kkkkkkkkkbwcbkkkkkkkkkkkkkkk',
    'kkkkkkkkkbwcbkkkkkkkkkkkkkkk',
    'kkkkkkkkkbwckkkkkkkkkkkkkkkk',
    'kkkkkkkkkbwckkkkkkkkkkkkkkkk',
    'kkkkkkkbwwckkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 1, rows: [
    'kkkkkkkkkkkkkkkkkkkckkkkkkkk',
    'kkkkkkkkkkkkkkkkkkckkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkckkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkckkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkckkkkkkkk',
    'kkkkkkkkkkkkkkkkkcckkkkkkkkk',
    'kkkkkkkkkkkkkkkkkckkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkckkkkkkkkkk',
    'kkkkkkkkkkkkkkkkcnkkkkkkkkkk',
    'kkkkkkkkkkkkkkccknkkkkkkkkkk',
    'kkkkkkkkkkkkkkkckkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkckkkkkkkkkkkk',
    'kkkkkkkkkkkkkcckkkkkkkkkkkkk',
    'kkkkkkkkkkkkckkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkckkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkckkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkckkkkkkkkkkkkkkk',
    'kkkkkkkkknbckkkkkkkkkkkkkkkk',
    'kkkkkkknncckkkkkkkkkkkkkkkkk',
    'kkkkkkkkckkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkckkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkckkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkckkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkckkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkckkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkckkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkbkkkkkkkkkkkkk',
    'kkkkkkkkkkkkbbkkkkkkkkkkkkkk',
    'kkkkkkkkkkbbkkkkkkkkkkkkkkkk',
    'kkkkkkkkkbkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkbkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkbkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkbkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkbkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkbkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkbkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkbkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkbkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkbkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkbkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkbkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkbkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkbkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkknkkkkkkkkkkkkkkk',
    'kkkkkkkkkknnkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkknkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkknkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkknkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkknkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkknkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkknkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkknkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkknkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 10, rows: [
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  ] },
]" />

The third tick matters more than it seems. One new path gives the flicker of a second discharge, without
flashing the whole picture again. In the scene, the clouds light up **once** when the bolt appears and
then only fade, over eleven ticks. Rapid flicker of large areas is unpleasant for many people and
dangerous for some. [Lesson 4](./04-screen-effects) has the rules.

### Light first, bolt second

Pause the scene at tick 48. The bolt itself covers few pixels. The clouds around its start, the crystal,
the copper rings, the pylons and the wet ground all react. Each moves up its own ramp, exactly as in
[lesson 1](./01-spell-anatomy). The small watcher only gets a violet rim of four pixels, and that is
enough to place the figure in the same light.

## Electricity that crawls

After the strike, the charge needs somewhere to go. Two kinds of small sparks do that work:

- **Crawlers** are short arcs, 3 to 8 pixels long, that stick to a surface. In the scene they hug the
  copper rings and step down to the next ring about every five ticks. They get a new shape every two ticks.
- **Jump arcs** connect two objects. Both **ends stay fixed**, and only the middle is redrawn every two
  ticks. The whole arc sags a little lower as it ages, then loses its white for the last two ticks.

Let them take turns. The scene has eight jump arcs in one loop, between 6 and 12 ticks long, with uneven
pauses. If all three pylons sparked at once, you would not know where to look.

::: tip 🖌️ Studio tip
Draw four different crawler shapes on one layer and reuse them everywhere: mirrored, rotated by 90
degrees, or shifted along the object. At two ticks each nobody will recognise the copies.
:::

## Beams: layers across, movement along

A beam is on screen for a long time, so it needs structure. Think of it in two directions.

<PixelScene scene="beam-cannon" caption="Charge, inhale, aiming line, fire, shield break, collapse. The Void palette turns a hot beam into a cold one." />

**Across the beam** you see five layers, from outside to inside: a dithered halo, a dark saturated edge,
a warm body, a pale band and a white core. In the Solar palette these are `#b0502e`, `#ee8f35`, `#ffd050`,
`#fff0a8` and `#fffdf0`. The white core is less than a third of the total width. Beams that are mostly
white look flat, because there is no color left to say how hot they are.

**Along the beam**, everything streams away from the muzzle. The outline has small waves, and the waves
move 8 pixels per tick. Little tongues peel off the edges. The muzzle flares wider over the first 14
pixels, so the energy seems to be squeezed out of the lens.

<div class="pixel-row">
<PixelArt verdict="good" caption="Dark edge, warm body, pale band, thin white core. The muzzle flares and the outline ripples." :colors="{ k: '#1a1423', w: '#f4f1e8', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :rows="[
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkrrkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkorrrrrrkkkrrkkkkkkkkkkkkkkr',
  'kkoooooooooorkkrrrrrkrrrkkrrrrrr',
  'kooyyyyyooooorrooorrrrrrrroorroo',
  'ooyyyyyyyooyooooyooooooooooooooo',
  'oyyywwwyyyooyooyyyyoooyyooyyyyyy',
  'yyywwwwwyyyoyyywwyyyyyyyyyywyyyw',
  'yywwwwwwwyyowywwwwwwywwwywwwwwww',
  'yywwwwwwwyyoowwwwwwwwwwwwwwwwwww',
  'yywwwwwwwyyowywwwwwwywwwywwwwwww',
  'yyywwwwwyyyoyyywwyyyyyyyyyywyyyw',
  'oyyywwwyyyooyooyyyyoooyyooyyyyyy',
  'ooyyyyyyyooyooooyooooooooooooooo',
  'kooyyyyyooooorrooorrrrrrrroorroo',
  'kkoooooooooorkkrrrrrkrrrkkrrrrrr',
  'kkkkkorrrrrrkkkrrkkkkkkkkkkkkkkr',
  'kkkkkrrkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
]" />
<PixelArt verdict="bad" caption="Two flat stripes with ruler-straight borders. Bright, but it could be a painted pipe." :colors="{ k: '#1a1423', o: '#f08a4b', y: '#ffd166' }" :rows="[
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkooooooooooooooooooooooooooo',
  'kkkkkooooooooooooooooooooooooooo',
  'kkkkkooooooooooooooooooooooooooo',
  'kkkkkyyyyyyyyyyyyyyyyyyyyyyyyyyy',
  'kkkkkyyyyyyyyyyyyyyyyyyyyyyyyyyy',
  'kkkkkyyyyyyyyyyyyyyyyyyyyyyyyyyy',
  'kkkkkyyyyyyyyyyyyyyyyyyyyyyyyyyy',
  'kkkkkyyyyyyyyyyyyyyyyyyyyyyyyyyy',
  'kkkkkooooooooooooooooooooooooooo',
  'kkkkkooooooooooooooooooooooooooo',
  'kkkkkooooooooooooooooooooooooooo',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
]" />
</div>

### The thickness curve

A beam tells its story with one number: its thickness. These are the values from the scene, measured
from the center line to the edge:

| Moment | Ticks | Half thickness |
| --- | --- | --- |
| Aiming line, dashed, one pixel | 4 | 0 |
| Opening | 3 | 1.5, then 5, then 9 |
| Settle | 1 | 7.5 |
| Sustain, pulsing | 38 | between 5 and 7, one pulse every 6 ticks |
| Collapse | 4 | 4, 2, 1, 0.5 |
| Afterimage, broken dashes | 9 | 0 |

The beam opens **too wide**, then settles. It never sits at one thickness, and it dies by getting thin,
not by fading. You can paint the sustain with three drawings (thin, medium, thick) in the order 1, 2, 3, 2
and two ticks each.

### Where the beam ends

A beam that simply stops at the target looks cut off with scissors. Draw a **splash**: a bright oval at
the contact point, a few rays pointing **back** toward the cannon, and streams that run around the
surface. In the scene they wrap around the shield like water around a stone. Sparks fly off, slow down
and fall in arcs. When the shield breaks at tick 106, the beam passes through, and that change alone tells
the story.

The sea helps too. The beam gets a second, broken copy in the water, one color darker. If your scene has
water or a polished floor, use it: it doubles the light for little work.

## Energy orbs

An orb is a beam that has not decided where to go. Build it from four discs: edge, body, pale, white.
Then break the perfection:

- Shift the white core one pixel off the center, toward the direction of the coming shot.
- Pulse the size by half a pixel or one pixel every two or three ticks.
- Add one thin feature that belongs to the element: a cross-shaped flare, small needles, short arcs.
- Let streaks run **into** it while it charges. Longer streaks mean more speed.

## ▶ Walkthrough

<PixelScene scene="beam-cannon" title="Building a charged beam" :steps="[
  { show: ['Sky', 'Clouds', 'Islands', 'Sea', 'Cliff'], tick: 0, label: 'A calm, cool stage', say: 'Blue and grey-green everywhere. The beam will be warm, so nothing in the background may be.' },
  { show: ['Sky', 'Clouds', 'Islands', 'Fortress', 'Shield', 'Sea', 'Cliff', 'Cannon', 'Crew'], tick: 0, label: 'Cannon and target', say: 'One stands at the left edge, one at the right. The empty strip between them is as long as the beam. Two tiny people give the scale.' },
  { tick: 58, label: 'Charge', say: 'Streaks run into the lens, the orb grows, and the gauge on top fills up. The metal near the lens is already catching the light.' },
  { tick: 70, label: 'Inhale and aim', say: 'The orb goes small and a dashed line of one pixel shows where the shot will go. The viewer has time to think: oh no.' },
  { tick: 74, label: 'Opening', say: 'Wider than it will ever be again. The cannon is pushed back by four pixels, and a ring leaves the muzzle.' },
  { show: ['Sky', 'Beam'], tick: 90, label: 'Only the beam', say: 'Dark edge, warm body, pale band, white core. The outline is wavy, and the waves travel toward the target.' },
  { show: ['Sky', 'Clouds', 'Islands', 'Fortress', 'Shield', 'Beam glow', 'Beam', 'Splash'], tick: 90, label: 'Glow and splash', say: 'The dithered halo softens the edge. The splash bends around the shield and shows that it is solid.' },
  { tick: 90, label: 'The world answers', say: 'Clouds, cliff, crew and sea take the color of the beam. This is what makes it feel hot.' },
  { tick: 108, label: 'The shield breaks', say: 'Rim pieces fly outward, the ring expands, and the beam goes through. The fortress drops by a few pixels.' },
  { tick: 119, label: 'Afterimage', say: 'The core falls apart into thin dashes for nine ticks. The energy is gone, but your eye still sees where it was.' },
]" />

## Try it

Draw the seven-tick life of a bolt on a 32×48 canvas: full bolt, new thin path, two steps of afterimage,
then an empty frame. Hold the full bolt for two frames.

<PixelEditor :width="32" :height="48" palette="craft16" animate :fps="15" id="m18-l02-bolt" title="One lightning bolt (32×48)" />

If you have time, add a ground line and light it for the first three frames.

## Common pitfalls

::: warning The bolt slides
Moving the same bolt a few pixels per frame turns it into a stick. Lightning appears, is replaced, and
disappears. Only its afterimage remains, and that does not move either.
:::

::: warning Yellow lightning with a black outline
It reads as an icon. Use a white core and a colored edge, and let the dark sky be the outline.
:::

::: warning Flicker as a shortcut
Switching a full-screen flash on and off for ten frames does not look powerful. It looks broken, and it
can hurt people. One flash, then a fade.
:::

::: warning The beam is wider than its story
If the beam covers the target, nobody sees the hit. Keep some of the target visible above and below.
:::

## Quiz

<Quiz :questions="[
  { q: 'How long is the full, bright bolt visible in the scene?', options: ['Two ticks', 'Ten ticks', 'Half a second', 'Until the charge is used up'], answer: 0, explain: 'Two ticks of full brightness, one tick on a new path, four ticks of broken afterimage.' },
  { q: 'What changes in a jump arc from drawing to drawing?', options: ['Only its color', 'Both of its ends', 'Its middle, while the ends stay fixed', 'Nothing, it is one drawing'], answer: 2, explain: 'Fixed ends show what it connects. A new middle every two ticks gives the nervous energy.' },
  { q: 'A beam opens in the scene by ...', options: ['fading in over ten ticks', 'becoming too wide first, then settling', 'growing slowly to its full width', 'starting at the target'], answer: 1, explain: 'Half thickness 1.5, 5, 9, then 7.5 and finally about 6. The overshoot gives the kick.' },
  { q: 'Which layer should be the thinnest in a cross-section of a beam?', options: ['The halo', 'The colored body', 'None, all are equal', 'The white core'], answer: 3, explain: 'Color shows the energy. Too much white leaves no room for it and flattens the beam.' },
]" />

## Key takeaways

- Build a bolt by pushing middles sideways, with **uneven segments** and thinner branches that travel on.
- Its life is **two bright ticks, one new thin path, four ticks of afterimage**. Bolts never slide.
- Crawlers hug surfaces. Jump arcs keep their **ends fixed** and redraw their middle.
- Beams have layers **across** (halo, edge, body, pale band, core) and movement **along**.
- A beam opens too wide, pulses, and dies by getting **thin**. It needs a splash at the end.
- One flash, then a fade. Never flicker the whole screen.
