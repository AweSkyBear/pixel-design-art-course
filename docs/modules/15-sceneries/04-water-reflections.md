# Water, reflections & waterfalls

> After this lesson you can paint still, moving and falling water, build a correct reflection, and loop
> waterfalls, foam, light nets and beach waves.

## Why it matters

Water has no color and no shape of its own. It shows you what is around it, what is below it and how it
moves. That is why flat blue with white squiggles never looks like water, and why a few correct dashes do.

This lesson has three waters: a lake that copies the sky, a waterfall that never stops, and a warm cove seen
from above.

<PixelScene scene="jungle-falls" caption="Jungle waterfall. Show only Waterfall and step through single ticks to see the streaks stretch as they fall." />

## Reflection rules

Still water is a mirror lying on the ground. Four rules cover almost every scene:

1. **Flip at the waterline.** The reflection starts exactly where the object touches the water and hangs
   straight down from there.
2. **Same x, always.** Reflections do not slide to the side, whatever the light does. Shadows do that.
3. **Less contrast.** Lights get a little darker, darks a little lighter. Mix everything toward the color of the
   water by about a third.
4. **Break it more, the closer it is.** Near the shore the mirror is clean. Toward us each row shifts sideways a
   bit more, and horizontal dashes of water color cut through it.

<div class="pixel-row">
<PixelArt verdict="good" caption="Flipped at the waterline, directly below the hut, dimmer, with rows pulled apart." :colors="{ s: '#f2a65a', a: '#4a4a6e', b: '#6f7397', k: '#1c1a2e', w: '#8a5a44', y: '#ffd48a', K: '#2f2d4a', W: '#6e2f3a', Y: '#d9733f' }" :rows="['ssssssssssssssssssssssss',
  'ssssssssssssssssssssssss',
  'ssssssssssssssssssssssss',
  'ssssssssssksssssssssssss',
  'ssssssssskkkssssssssssss',
  'sssssssskwwwksssssssssss',
  'sssssssskwwwksssssssssss',
  'sssssssskwywksssssssssss',
  'sssssssskwwwksssssssssss',
  'aaaaaaaaKWWWKaaaaaaaaaaa',
  'aaaaaaaaKWYWKaaaaaaaaaaa',
  'aaaaaaaaaKWWWKaaaaaaaaaa',
  'aabbbbbKWWWKaaaaaaaaaaaa',
  'aaaaaaaaaaKKKaaaaaaaaaaa',
  'aaaaaaaaaKaaaaaaabbbbaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaa',
  'aaaabbbbbbaaaaaaaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaa']" />
<PixelArt verdict="bad" caption="Copied, not flipped, moved to the right, with a gap and the full contrast of the real hut." :colors="{ s: '#f2a65a', a: '#4a4a6e', k: '#1c1a2e', w: '#8a5a44', y: '#ffd48a' }" :rows="['ssssssssssssssssssssssss',
  'ssssssssssssssssssssssss',
  'ssssssssssssssssssssssss',
  'ssssssssssksssssssssssss',
  'ssssssssskkkssssssssssss',
  'sssssssskwwwksssssssssss',
  'sssssssskwwwksssssssssss',
  'sssssssskwywksssssssssss',
  'sssssssskwwwksssssssssss',
  'aaaaaaaaaaaaaaaaaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaa',
  'aaaaaaaaaaaaakaaaaaaaaaa',
  'aaaaaaaaaaaakkkaaaaaaaaa',
  'aaaaaaaaaaakwwwkaaaaaaaa',
  'aaaaaaaaaaakwwwkaaaaaaaa',
  'aaaaaaaaaaakwywkaaaaaaaa',
  'aaaaaaaaaaakwwwkaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaa']" />
</div>

Look at the course's lake with this list in hand. Hide the layers one by one:

<PixelScene scene="lakeside" caption="Lakeside cabin. Show Sky, Sun and Lake first. Then add Cabin and find its reflection." />

The row shift in this lake grows from less than one pixel at the shore to about three pixels at the bottom.
It swings six times in a 240-tick loop, and each row is a little behind the row above. That small delay
turns a shaking picture into a wave.

By hand: copy everything above the waterline, flip it vertically, and recolor it one step toward the water.
Then select single rows and nudge them by one or two pixels. Four drawings with different nudges, held for 5
or 6 ticks each, make a calm lake.

## Rippling water

When the surface is rough, the mirror is gone and only light survives.

- Draw **horizontal dashes**, never wavy lines. Short and close together far away, long and far apart near us.
- Use three values: the water, one step lighter and a rare highlight.
- Under a light source the highlights form a **glitter path**. It is narrow at the horizon and wider toward us.
- A thrown stone or a waterfall sends out **rings**. Seen at a low angle they are flat ellipses, two to three
  times wider than tall.

In the jungle pool the rings leave the foot of the fall every 17 ticks or so. They are clean near the
impact and break up on the way out.

## Falling water

A waterfall is a conveyor belt of streaks. The naive version slides a stripe texture down at one speed, and it
looks like a rolling curtain. Real water **accelerates**.

<PixelAnim title="Looping streaks" :fps="8" :colors="{ m: '#3f8fae', l: '#a8dee0', w: '#ffffff' }" caption="Four drawings. Every streak moves three pixels per drawing and repeats after twelve, so the last drawing leads back into the first. Streaks are longer near the bottom." :frames="[
  ['wmlmmwmlmlmm',
  'wmlmmlmmwlmm',
  'lmmwmlmmwlmm',
  'lmmwmlmmlmmw',
  'lmmlmmwmlmmw',
  'lwmlmmwmlmmw',
  'mwmlmmwmlmwl',
  'mwmlwmlmmmwl',
  'mlmmwmlwmmwl',
  'mlwmwmlwmmlm',
  'mlwmwmlwmwlm',
  'mlwmlwmwmwlm',
  'wmwmlwmlmwlm',
  'wmlmlwmlwwmm',
  'wmlwmwmlwlmm',
  'wmlwmwmlwlmw',
  'wmlwmlwmwlmw',
  'lwmwmlwmwlmw',
  'lwmwmlwmlmww',
  'lwmlwmwmlmww',
  'lwmlwmwwlmww',
  'wlwwllwwlwwl',
  'wllwwlwwllww',
  'wwlwwllwwlww'],
  ['mlwmlmmwmmlm',
  'mmwmlmmlmwlm',
  'mmlmlwmlmwmm',
  'wmlmmwmlmlmm',
  'wmlmmlmmwlmm',
  'wmlwmlmmwlmm',
  'lmmwmlmmwlmw',
  'lmmwmlwmlmmw',
  'lwmlmmwmlmmw',
  'mwmlmmwmlmwl',
  'mwmlwmwmlmwl',
  'mwmlwmlwmmwl',
  'mlwmwmlwmmwl',
  'mlwmwmlwmwlm',
  'mlwmlwmwmwlm',
  'wlwmlwmwmwlm',
  'wmwmlwmlwwlm',
  'wmlwlwmlwwmm',
  'wmlwmwmlwlmw',
  'wmlwmlwmwlmw',
  'wwlwmlwmwlmw',
  'wwllwwlwwllw',
  'lwwlwwllwwlw',
  'lwwllwwlwwll'],
  ['mwmlmmlmmmwl',
  'mlmmwmlmmmwl',
  'mlmmwmlwmmlm',
  'mlwmlmmwmmlm',
  'mmwmlmmlmwlm',
  'mmwmlwmlmwlm',
  'wmlmlwmlmwmm',
  'wmlmmwmlwlmm',
  'wmlwmlmmwlmm',
  'lmmwmlmmwlmw',
  'lmmwmlwmwlmw',
  'lwmwmlwmlmmw',
  'lwmlmmwmlmww',
  'mwmlwmwmlmwl',
  'mwmlwmlwmmwl',
  'mwwlwmlwmmwl',
  'mlwmwmlwmwwl',
  'mlwmwwlwmwlm',
  'wlwmlwmwmwlm',
  'wmwmlwmlwwlm',
  'wmwwlwmlwwlm',
  'llwwlwwllwwl',
  'wlwwllwwlwwl',
  'wllwwlwwllww'],
  ['lmmwmlmmlmmw',
  'lmmlmmwmlmmw',
  'mwmlmmwmlmml',
  'mwmlmmlmmmwl',
  'mlmmwmlmmmwl',
  'mlmmwmlwmmwl',
  'mlwmwmlwmmlm',
  'mlwmlmmwmwlm',
  'mmwmlwmlmwlm',
  'wmlmlwmlmwmm',
  'wmlmlwmlwwmm',
  'wmlwmwmlwlmm',
  'wmlwmlmmwlmw',
  'lmmwmlwmwlmw',
  'lwmwmlwmlmmw',
  'lwmwmlwmlmww',
  'lwmlwmwmlmww',
  'mwmlwmwwlmwl',
  'mwwlwmlwmmwl',
  'mlwmwmlwmwwl',
  'mlwmwwlwmwwl',
  'wwlwwllwwlww',
  'wwllwwlwwllw',
  'lwwlwwllwwlw']
]" />

The recipe:

1. **Lip.** Where the water leaves the rock, one or two smooth bright rows. No streaks yet.
2. **Streaks.** Each column has its own start offset. Streaks are short near the lip and long near the bottom.
3. **Middle and edges.** The middle of the sheet is lightest. The edges fall apart into the two darkest steps.
4. **Obstacles.** One ledge and a few stones split the sheet. White appears where the water hits, and the
   streaks start short again below it.
5. **Repeat length.** If the pattern repeats every 12 pixels and moves by 3, you need exactly 4 drawings.
   Movement per drawing times number of drawings must equal the repeat length.

Our fall uses five colors from `#3f8fae` to white. The pattern repeats every 24 ticks. The thin side falls never
use the two lightest steps, so the main fall stays the star. The rock next to the water is wet, so it is
two steps darker. That dark border does more for the brightness of the water than any extra white.

::: tip 🎮 In real games
Waterfalls are often small tiles that repeat vertically, with a separate lip on top and a separate splash at the
bottom. Only those two end pieces have a special shape.
:::

## Foam and mist

**Foam** is thick at the point of impact and thin everywhere else. Draw overlapping white lumps along the
landing line. Each one swells and shrinks in 18 to 24 ticks, never two in step. From there thin white dashes
travel outward. They get shorter and one step darker until they disappear.

**Mist** rises from the same place. A clump starts small, grows to twice its size or more, drifts with the wind
and thins out. Use a loose dither for it, because it must stay lighter than a cloud. It also has a job: it hides
the hard line where the fall meets the pool.

## Shallow water: caustics and shoreline

<PixelScene scene="sunlit-cove" caption="Sunlit cove from above. Solo Caustics over Seabed, then watch only Waves over Beach." />

**Caustics** are the nets of light that the surface throws on a shallow bottom. Think of soap bubbles
pressed flat: irregular cells with thin borders. The borders are light and the cells stay in the base color.

- Bright, thin lines where the water is shallow. One dim step in deeper water, and none at all where it is deep.
- Cells differ in size, about 8 to 14 pixels here, and are a little wider than tall.
- They wobble in place and do not travel. Move the crossing points on tiny circles, each on its own beat.

By hand, draw the net once, then make 6 to 8 drawings in which every crossing point moves by one pixel.

**Beach waves** live from uneven timing. In the cove each wave takes 60 ticks:

| Phase | Ticks | What you draw |
| --- | --- | --- |
| Rush up | 18 | fast start, slowing down; thick white edge, torn foam behind it |
| Pause | 5 | the edge stops and gets thinner |
| Drain | 37 | starts slowly and ends slowly; a thin edge that leaves dark wet sand |

The **wet sand** is the detail people remember. A strip one or two steps darker stays behind when the water
goes and slowly narrows as it dries. The next wave must already be visible farther out while the last one
drains. Different parts of the beach run a few ticks ahead or behind, so the edge is never one straight line.

::: tip 🔍 Zoom out
Watch your water at 1× without looking straight at it. You should notice that it moves, but no single spot
should catch your eye. If one does, it blinks too regularly or has too much contrast.
:::

## ▶ Walkthrough

<PixelScene scene="jungle-falls" title="Building a waterfall" :steps="[
  { show: ['Sky and far jungle', 'Rock walls'], label: 'Stage for the water', say: 'A light notch at the top and dark rock on both sides. The rock next to the future waterfall is the darkest, because it is wet.' },
  { show: ['Sky and far jungle', 'Rock walls', 'Side falls', 'Waterfall'], label: 'The falling sheet', say: 'A smooth lip, short streaks that grow longer, a ledge that splits the water, and longer streaks again. The middle is lighter than the edges.' },
  { show: ['Sky and far jungle', 'Rock walls', 'Side falls', 'Waterfall', 'Hanging green'], label: 'Green masses', say: 'Leaves in five steps, lit from the opening above. They cover the straight edges of the rock, and a few vines hang into the picture.' },
  { show: ['Sky and far jungle', 'Rock walls', 'Side falls', 'Waterfall', 'Hanging green', 'Pool'], label: 'The pool', say: 'Rings spread from the point of impact as flat ellipses. A pale broken column below the fall is its reflection.' },
  { show: ['Sky and far jungle', 'Rock walls', 'Side falls', 'Waterfall', 'Hanging green', 'Pool', 'Foam', 'Mist'], label: 'Foam and mist', say: 'White lumps boil along the landing line. Dashes ride outward and fade. Mist rises, spreads and drifts to the right.' },
  { show: ['Sky and far jungle', 'Rock walls', 'Side falls', 'Waterfall', 'Hanging green', 'Pool', 'Foam', 'Mist', 'Pool rocks and heron', 'Parrots'], label: 'Slow and fast life', say: 'The heron stands still for eight seconds before it dips its head. The parrots cross in front of the white water, where red is strongest.' },
  { label: 'Dark leaves in front', say: 'Large leaves with a light half, a dark half and a black rim. They put the viewer at the edge of the pool.' },
  { variant: 'Glowing night', label: 'Another world', say: 'The same drawing at night. The water is now the lamp of the scene, and everything else sinks back.' },
]" />

## Try it

Make a small waterfall loop on 24×48: four drawings, a repeat of 12 pixels and 3 pixels of movement per drawing. Paint
the lip and the splash separately.

<PixelEditor :width="24" :height="48" palette="dusk24" id="m15-l04-fall" animate :fps="8" title="Four-frame waterfall" />

## Common pitfalls

::: warning Mirroring the wrong part
The reflection of a hill behind the shore starts at the waterline, not at the foot of the hill. The strip of land
in between hides part of it, so the reflection shows less of the hill than you see above.
:::

::: warning Wavy outlines
Water drawn with little S-curves looks like a child's drawing. Use horizontal dashes and let their length and
spacing do the work.
:::

::: warning White falls from top to bottom
If the whole sheet is white, there is no room for streaks. Keep pure white for impacts and a few strands.
:::

::: warning Waves that go up and down at one speed
A wave with equal phases looks like a machine. Fast up, short stop, slow back.
:::

## Quiz

<Quiz :questions="[
  { q: 'A tower stands exactly at the shore. Where is its reflection?', options: ['Shifted away from the sun', 'Straight below it, starting at the waterline', 'Straight below it with a small gap', 'Shifted toward the viewer'], answer: 1, explain: 'A mirror image keeps the same x position and touches the object at the waterline.' },
  { q: 'Your streak pattern repeats every 12 pixels and moves 3 pixels per drawing. How many drawings close the loop?', options: ['3', '12', '6', '4'], answer: 3, explain: '4 × 3 = 12, so the fifth drawing would be identical to the first.' },
  { q: 'Why are the streaks longer at the bottom of the fall?', options: ['Because the water speeds up as it falls', 'Because the bottom is closer to the viewer', 'Because foam covers them', 'To save drawings'], answer: 0, explain: 'Faster water covers more distance in the same time, so each streak is stretched.' },
  { q: 'What tells the viewer that a wave has just gone back?', options: ['A brighter sand color', 'A second foam line', 'A strip of darker wet sand that slowly dries', 'Larger caustics'], answer: 2, explain: 'Wet sand is darker than dry sand, and its fading edge shows where the water was.' },
]" />

## Key takeaways

- Reflections are **flipped at the waterline, at the same x, with less contrast**, and break up toward us.
- Rough water is **horizontal dashes** that grow in length and spacing with nearness.
- Falling water **accelerates**: short streaks at the lip, long ones below, white only at impacts.
- Movement per drawing × number of drawings = **repeat length**.
- Caustics **wobble in place** and fade with depth.
- A beach wave is **fast up, short pause, slow back**, and leaves wet sand.
