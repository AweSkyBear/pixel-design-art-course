# Ambient loops & layered timing

> After this lesson you can turn a still scene into a place with wind in it: loops of different
> lengths that restart together, motion that ripples, and one small surprise.

## Why it matters

You animate a flag, a chimney and some grass. Each one looks good alone. Together they look like a
shop window full of clockwork: everything starts, stops and turns around on the same beat.

Real places do not have a beat. The flag is quick, the clouds are slow, the grass answers the wind
late. **Ambient animation** (motion that describes the place instead of telling a story) is mostly
the craft of arranging many small loops so nobody notices that they are loops.

<PixelScene scene="windmill-hill" caption="A 240-tick loop at 12 ticks per second, so 20 seconds. Switch layers off to hear each instrument alone, then wait for the gust." />

In this module a **tick** is the smallest step of time in a scene, the same thing as one frame in
your editor. Holding a drawing for 2 ticks is what [Module 08](/modules/08-animation/01-frames-timing)
called holding a frame.

## Three kinds of motion

Sort everything that moves into three groups before you draw a single frame:

| Group | In the windmill scene | How it moves |
| --- | --- | --- |
| **Background** | Drifting clouds | Under 1 pixel per tick. You notice it only when you look away and back. |
| **Middle** | Light bands on the grass, laundry, smoke | Steady, soft, 40 to 48 ticks per loop. This is the wind itself. |
| **Accent** | Sails and flag | Large or quick, close to the focal point. |

The groups have different jobs. The background proves that time passes. The middle sets the weather.
Accents pull the eye, so you can afford one or two, placed where you want people to look. In this scene
the sails are the biggest movement, and they turn on top of the tower with the strongest contrast.

Then there is the fourth group, the largest one: **things that do not move**. The sky, the big cloud
bank, the hills, the tower and the cottage are single drawings. A flag looks windy because the wall
beside it is still.

## Loop lengths that fit together

Give each layer its own loop length, then choose one **master loop** that every length divides
evenly. After one master loop all layers are back at their first drawing at the same moment, and the
whole file can repeat without a jump.

| Layer | Loop | Times per 240 ticks |
| --- | --- | --- |
| Flag | 16 ticks | 15 |
| Laundry | 40 ticks | 6 |
| Smoke, grass | 48 ticks | 5 |
| Sails (a quarter turn) | 60 ticks | 4 |
| Clouds, birds, gust | 240 ticks | 1 |

For a small piece, 24 frames is a friendly master loop, because 4, 6, 8 and 12 all divide it. A
4-frame waterfall runs six times, a 6-frame banner four times, 8-frame steam three times and a
12-frame tree twice.

What happens with lengths that do not fit? Take 5, 7 and 9 frames. They share no common factor (they are
**coprime**), so they first line up again after 5 × 7 × 9 = 315 frames. In a game engine, where each
sprite runs on its own clock, that is wonderful: the scene hardly ever repeats. In a GIF or a video,
where one file must hold everything, it means 315 exported frames, or a visible jump.

::: tip 🖌️ Studio tip
Decide the master loop first and write its divisors on a note: 24 has 2, 3, 4, 6, 8 and 12. Every new
moving thing must pick a number from the note.
:::

One more trick hides in the table. The windmill needs 240 ticks for a full turn, but its four blades are
identical, so after a **quarter turn** the picture is already the same. Only 60 ticks have to be
drawn, as 20 drawings held for 3 ticks each. Look for that kind of symmetry in wheels, gears and fans.

## Phase offsets: how wind travels

Wind is a wave that moves across the picture. Things on the left feel it first. So give every blade, cloth and
branch the **same** loop, but start each one slightly later than its neighbor. That delay is the
**phase offset**.

<div class="pixel-row">
<PixelAnim title="✔ One frame later per blade" caption="Eight frames. Each blade plays the same swing, one frame after its left neighbor. The wind travels." :fps="8" :colors="{ d: '#2e5c4b', g: '#4d9b54', l: '#a7d468' }" :frames="[
  [
    '........................',
    '........................',
    '...ll..l..l....l...l..l.',
    '..l.l..l..l...l...l..l..',
    '..g.g..g..g...g..g..g..g',
    '.g..g..g..g..g...g..g..g',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    'dgddgddgddgddgddgddgddgd',
    'dddddddddddddddddddddddd',
  ],
  [
    '........................',
    '........................',
    '....l.ll..l..l....l...l.',
    '...l.l.l..l..l...l...l..',
    '..g..g.g..g..g...g..g..g',
    '..g.g..g..g..g..g...g..g',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    'dgddgddgddgddgddgddgddgd',
    'dddddddddddddddddddddddd',
  ],
  [
    '........................',
    '........................',
    '....l..l.ll..l..l....l..',
    '...l..l.l.l..l..l...l...',
    '..g..g..g.g..g..g...g..g',
    '..g..g.g..g..g..g..g...g',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    'dgddgddgddgddgddgddgddgd',
    'dddddddddddddddddddddddd',
  ],
  [
    '........................',
    '........................',
    '....l..l..l.ll..l..l....',
    '...l..l..l.l.l..l..l...l',
    '..g..g..g..g.g..g..g...g',
    '..g..g..g.g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    'dgddgddgddgddgddgddgddgd',
    'dddddddddddddddddddddddd',
  ],
  [
    '........................',
    '........................',
    '...l...l..l..l.ll..l..l.',
    '..l...l..l..l.l.l..l..l.',
    '..g..g..g..g..g.g..g..g.',
    '.g...g..g..g.g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    'dgddgddgddgddgddgddgddgd',
    'dddddddddddddddddddddddd',
  ],
  [
    '........................',
    '........................',
    '.l....l...l..l..l.ll..l.',
    '.l...l...l..l..l.l.l..l.',
    '.g...g..g..g..g..g.g..g.',
    '.g..g...g..g..g.g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    'dgddgddgddgddgddgddgddgd',
    'dddddddddddddddddddddddd',
  ],
  [
    '........................',
    '........................',
    '.l..l....l...l..l..l.ll.',
    '.l..l...l...l..l..l.l.l.',
    '.g..g...g..g..g..g..g.g.',
    '.g..g..g...g..g..g.g..g.',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    'dgddgddgddgddgddgddgddgd',
    'dddddddddddddddddddddddd',
  ],
  [
    '........................',
    '........................',
    '.l..l..l....l...l..l..l.',
    '.l..l..l...l...l..l..l.l',
    '.g..g..g...g..g..g..g..g',
    '.g..g..g..g...g..g..g.g.',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    'dgddgddgddgddgddgddgddgd',
    'dddddddddddddddddddddddd',
  ],
]" />
<PixelAnim title="✘ All together" caption="The same eight frames without offsets. The lawn does gymnastics." :fps="8" :colors="{ d: '#2e5c4b', g: '#4d9b54', l: '#a7d468' }" :frames="[
  [
    '........................',
    '........................',
    '...l..l..l..l..l..l..l..',
    '..l..l..l..l..l..l..l..l',
    '..g..g..g..g..g..g..g..g',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    'dgddgddgddgddgddgddgddgd',
    'dddddddddddddddddddddddd',
  ],
  [
    '........................',
    '........................',
    '....l..l..l..l..l..l..l.',
    '...l..l..l..l..l..l..l..',
    '..g..g..g..g..g..g..g..g',
    '..g..g..g..g..g..g..g..g',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    'dgddgddgddgddgddgddgddgd',
    'dddddddddddddddddddddddd',
  ],
  [
    '........................',
    '........................',
    '....l..l..l..l..l..l..l.',
    '...l..l..l..l..l..l..l..',
    '..g..g..g..g..g..g..g..g',
    '..g..g..g..g..g..g..g..g',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    'dgddgddgddgddgddgddgddgd',
    'dddddddddddddddddddddddd',
  ],
  [
    '........................',
    '........................',
    '....l..l..l..l..l..l..l.',
    '...l..l..l..l..l..l..l..',
    '..g..g..g..g..g..g..g..g',
    '..g..g..g..g..g..g..g..g',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    'dgddgddgddgddgddgddgddgd',
    'dddddddddddddddddddddddd',
  ],
  [
    '........................',
    '........................',
    '...l..l..l..l..l..l..l..',
    '..l..l..l..l..l..l..l..l',
    '..g..g..g..g..g..g..g..g',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    'dgddgddgddgddgddgddgddgd',
    'dddddddddddddddddddddddd',
  ],
  [
    '........................',
    '........................',
    '.l..l..l..l..l..l..l..l.',
    '.l..l..l..l..l..l..l..l.',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    'dgddgddgddgddgddgddgddgd',
    'dddddddddddddddddddddddd',
  ],
  [
    '........................',
    '........................',
    '.l..l..l..l..l..l..l..l.',
    '.l..l..l..l..l..l..l..l.',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    'dgddgddgddgddgddgddgddgd',
    'dddddddddddddddddddddddd',
  ],
  [
    '........................',
    '........................',
    '.l..l..l..l..l..l..l..l.',
    '.l..l..l..l..l..l..l..l.',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    '.g..g..g..g..g..g..g..g.',
    'dgddgddgddgddgddgddgddgd',
    'dddddddddddddddddddddddd',
  ],
]" />
</div>

In the scene, four pieces of laundry play one 40-tick swing, and each cloth is 5 ticks behind the one before
it. The bright bands on the hill work the same way: each grass mark lights up and lies flat a moment
after the one to its left.

To do this by hand, draw one blade as a clean 8-frame loop. Copy the finished loop to the next blade and
shift its frames by one: the second blade shows frame 8 while the first shows frame 1. You draw eight
frames and get a whole meadow.

The same thinking works inside a single object. A flag is a ripple running from the pole to the tip. Column
by column the up-and-down is delayed, and it **grows** with distance: zero at the pole, about 2 pixels
at the tip. The roots of the grass, the pole and the clothesline pegs never move. Pin one end and
the other end looks light.

## Rare events

A loop is found out by its most recognizable moment. The fix is to add something that happens **once** per
master loop, surrounded by a lot of nothing:

- Five birds cross between ticks 20 and 130. They flap in a short burst, then glide for 16 ticks.
- One sheep raises its head from tick 60 to 100, the other from 160 to 214.
- At tick 150 a gust arrives. For 60 ticks the laundry flies higher, the grass bends lower and petals cross
  the picture.

Rare events are cheap. The sheep has two drawings. A blink, a fish ring on a pond, a light that goes off, a cat's tail:
each is one or two drawings, held for a while. Keep them apart in time, so that they
do not gang up into one busy second, and keep them away from the seam of the loop.

## How much should move?

Less than you think. Three checks:

1. **Cover test.** Hide the focal point with your thumb. If your eye is still pulled around by
   other motion, calm that motion down: fewer drawings, longer holds or a smaller distance.
2. **Pixel budget.** Background: under 1 px per tick. Middle: parts travel 1 to 3 px. Accent: as much as it needs.
3. **Hold on twos.** Grass, smoke, cloth and flag here change only every second tick. Slow things on
   twos look calm; the same things on ones look nervous.

## ▶ Walkthrough

<PixelScene scene="windmill-hill" title="Layering the wind" :steps="[
  { show: ['Sky', 'Cloud bank', 'Far hills', 'Hill', 'Windmill', 'Cottage'], tick: 0, label: 'The still', say: 'Start with a finished still. If the picture does not work without motion, motion will not save it.' },
  { show: ['Sky', 'Cloud bank', 'Drifting clouds', 'Far hills', 'Hill', 'Windmill', 'Cottage'], label: 'Background motion', say: 'Three small clouds make one trip in 240 ticks, and bands of light cross the hill every 48. The place now has air.' },
  { show: ['Sky', 'Cloud bank', 'Drifting clouds', 'Far hills', 'Hill', 'Windmill', 'Cottage', 'Smoke', 'Laundry'], label: 'Middle motion', say: 'Smoke loops in 48 ticks and laundry in 40. Follow the four cloths: each one swings a little after its neighbor.' },
  { show: ['Sky', 'Cloud bank', 'Drifting clouds', 'Far hills', 'Hill', 'Windmill', 'Sails', 'Cottage', 'Smoke', 'Laundry', 'Flag'], label: 'Accents', say: 'The sails need only a quarter turn of drawings. The flag is the fastest loop, 16 ticks, and it waves more at the tip than at the pole.' },
  { grey: true, label: 'Where does the eye go?', say: 'In grey the white sails against the dark tower are the strongest contrast. The biggest motion sits on the focal point.' },
  { label: 'Rare events', say: 'All layers together. Wait for the birds, the sheep that looks up, and the gust with petals that comes once every 20 seconds.' },
]" />

## Try it

Animate a windy corner on this 48×32 canvas with a **master loop of 24 frames**:

1. Draw a still: ground, a pole and five or six tall blades of grass. Duplicate it to 24 frames.
2. Flag: 3 drawings held for 2 frames each, a 6-frame loop that runs four times.
3. Grass: a 12-frame loop. Offset each blade by one or two frames from its left neighbor.
4. One rare event in frames 14 to 18: a bird, a leaf or a blink.

<PixelEditor :width="48" :height="32" palette="craft16" id="m16-l01-wind" title="A windy corner (24 frames)" animate :fps="8" />

In Aseprite, LibreSprite or Pixelorama put each moving thing on its own layer. You can then finish a short
loop once and copy its frames along the timeline until it fills all 24.

## Common pitfalls

::: warning Everything turns around together
Flag, grass and smoke all reach their far end on the same frame. Offset them, or give them different loop lengths.
:::

::: warning Winds that disagree
Smoke drifts right while the flag points left. Draw one arrow on a guide layer and check every layer against it.
:::

::: warning Sliding instead of bending
Moving a whole blade of grass sideways cuts it off its root. Shift only the upper pixels, the tip most.
:::

::: warning A length that does not divide
A 10-frame loop inside 24 frames jumps at the seam. Make it 8 or 12 by changing holds, not by redrawing.
:::

## Quiz

<Quiz :questions="[
  { q: 'Your export is 24 frames long. Which loop length will jump at the seam?', options: ['6', '8', '9', '12'], answer: 2, explain: '24 divided by 9 is not a whole number, so the third repeat is cut off.' },
  { q: 'What makes a row of grass look like wind is moving across it?', options: ['All blades play the same loop, each starting a little later', 'Every blade gets its own random motion', 'All blades bend on the same frame', 'The roots slide sideways'], answer: 0, explain: 'A small, steady delay from blade to blade is what a travelling wave looks like.' },
  { q: 'A wheel has six identical spokes. How much of a turn do you need to draw?', options: ['A full turn', 'Half a turn', 'A quarter turn', 'One sixth of a turn'], answer: 3, explain: 'After one sixth every spoke sits where its neighbor was, so the picture repeats.' },
  { q: 'Which layer should usually have the largest motion?', options: ['The far background', 'The layer at the focal point', 'The sky', 'The frame in the foreground'], answer: 1, explain: 'Motion attracts the eye, so spend it where you want people to look.' },
]" />

## Key takeaways

- Sort motion into **background, middle and accent**, and keep most of the picture still.
- Pick a **master loop** first; every layer's length must divide it.
- **Phase offsets** make wind travel: same loop, slightly later for each neighbor.
- Pin one end, and let the movement **grow** toward the free end.
- **Rare events** hide the loop. One or two drawings are enough.
