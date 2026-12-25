# Day, night & light that moves

> After this lesson you can take one scene through a full day: key palettes, believable steps in
> between, shadows that turn, and windows that light up one by one.

## Why it matters

In [Module 12](/modules/12-scenes/04-atmosphere-mood) you changed the time of day by swapping a palette. Now the clock runs. The first
attempt usually darkens the whole picture bit by bit, and the result looks like someone turning down a screen. A real evening is
different: the sky turns gold *before* it turns dark, shadows stretch, one window lights up, then another. The interesting part of a day is the change.

<PixelScene scene="harbor-day" caption="288 ticks are 24 hours, so 12 ticks (one second) are one hour. The loop starts at 05:00. Drag the slider to choose a time." />

## Start with a clock

Before you draw, decide how long an hour is. Here **12 ticks are 1 hour**. Now every event has an address. Sunset at 19:00 is
tick 168. A window at 20:12 is tick 182.4, so tick 183. Write the events as times and convert them once. That is far easier than moving frames
around by feel.

A second decision is the starting point. This loop starts at 05:00, in the calm before dawn. Loops that start in a quiet moment have a
seam nobody notices.

## Five key palettes

The drawing uses 39 **roles**, such as *sky top*, *cream wall, lit side*, *paving* or *shadow*. Each role has five key colors:

| Role | Night | Dawn | Day | Sunset | Dusk |
| --- | --- | --- | --- | --- | --- |
| Sky, top | near-black blue | deep blue | blue | purple | navy |
| Sky, horizon | deep blue | pale yellow | ice blue | pale yellow | brick red |
| Cream wall, lit | deep blue | pink | white | pale yellow | mauve |
| Sea, far | navy | pink | teal | orange | mauve |
| Shadow on the paving | dark navy | grey | light grey | mauve | dark purple |

That would be 195 colors if each were chosen freely. All of them come from **one shared set of 41**: a blue ramp, a purple one, warm,
green, teal, neutral and brown. Because dawn pink and the sunset wall use the same entries, the day holds together. No frame goes over the course limit of 48 colors for a scene.

Look down the columns as well. At night the wall is as blue as the sky. A white house is not white at night, and this is the most common thing beginners
get wrong.

### Hold, then change

Day and night are long **holds**. The palette stays at *day* from 09:00 to 16:00 and at *night* from 22:00 to 04:36. The rest is packed with change:

| Time | Palette |
| --- | --- |
| 04:36 → 06:36 | night to dawn |
| 06:36 → 09:00 | dawn to day |
| 16:00 → 18:24 | day to sunset, then a hold until 19:12 |
| 19:12 → 20:24 | sunset to dusk |
| 20:24 → 22:00 | dusk to night |

Even changes look mechanical. It is the same lesson as spacing in [Module 08](/modules/08-animation/02-principles): slow where nothing happens, quick where the drama is.

## The steps in between

Between two keys the scene takes **eight steps**, and each lasts 2 to 4 ticks. The obvious method is to mix the two colors evenly. Look at what that does:

<div class="pixel-row">
<PixelArt verdict="good" caption="Teal to gold by way of blue and pink. Every stop is a color a real evening sea can have." :colors="{ a: '#58b0b8', b: '#6fa3dc', c: '#d99aa0', d: '#ffd588', e: '#f8ac58' }" :rows="[
  'aaaaaabbbbbbccccccddddddeeeeee',
  'aaaaaabbbbbbccccccddddddeeeeee',
  'aaaaaabbbbbbccccccddddddeeeeee',
  'aaaaaabbbbbbccccccddddddeeeeee',
  'aaaaaabbbbbbccccccddddddeeeeee',
  'aaaaaabbbbbbccccccddddddeeeeee',
  'aaaaaabbbbbbccccccddddddeeeeee',
  'aaaaaabbbbbbccccccddddddeeeeee',
]" />
<PixelArt verdict="bad" caption="The straight mix of the same two ends. The middle turns to olive mud." :colors="{ a: '#58b0b8', b: '#80afa0', c: '#a8ae88', d: '#d0ad70', e: '#f8ac58' }" :rows="[
  'aaaaaabbbbbbccccccddddddeeeeee',
  'aaaaaabbbbbbccccccddddddeeeeee',
  'aaaaaabbbbbbccccccddddddeeeeee',
  'aaaaaabbbbbbccccccddddddeeeeee',
  'aaaaaabbbbbbccccccddddddeeeeee',
  'aaaaaabbbbbbccccccddddddeeeeee',
  'aaaaaabbbbbbccccccddddddeeeeee',
  'aaaaaabbbbbbccccccddddddeeeeee',
]" />
</div>

Opposite colors cancel out. Halfway between teal and orange you get olive mud. So **route** the change through a color that belongs in the sky: teal, blue, pink,
yellow, gold. In your editor, put the two key colors at the ends of a row, then *choose* the ones between from the palette you already have.

Two more habits help:

- **Do not change everything on the same frame.** One role may change on the first step, another only on the third. In your
  editor, let the sky go first and the ground last. Because the roles cross over at different moments, there is no visible *click*.
- **Shape stays, color moves.** The four bands of the sky gradient never shift. Only their colors do, so the dither pattern stays calm.

## Sun, moon and shadows

The sun rises behind the town at 06:00, stands highest at 12:30 and sinks into the open sea at 19:00. That is one arc in 156 ticks. Plan the arc by marking three
positions, rise, top and set, then add in-betweens. Near the horizon the disc grows a little and turns deeper yellow. The moon takes the same kind of route from 20:00 to 05:00.

<PixelAnim title="A shadow clock" caption="Five positions of the sun. The shadow always points away from it: long, short, almost nothing, short, long." :fps="6" :colors="{ a: '#f2b8a0', b: '#7fd1e8', c: '#f08a4b', g: '#d9a066', d: '#8a5a44', s: '#f4f1e8', k: '#3d2b4a' }" :frames="[
  { hold: 3, rows: [
    'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaakaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaakkkaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaakaaaaaaaaaaaaaaa',
    'aasssaaaaaaaaaakaaaaaaaaaaaaaaa',
    'aasssaaaaaaaaaakaaaaaaaaaaaaaaa',
    'aasssaaaaaaaaaakaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaakaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaakaaaaaaaaaaaaaaa',
    'gggggggggggggggkggggggggggggggg',
    'gggggggggggggggkdddgggggggggggg',
    'gggggggggggggggggggdddddddggggg',
    'ggggggggggggggggggggggggggddddd',
    'ggggggggggggggggggggggggggggggg',
    'ggggggggggggggggggggggggggggggg',
  ] },
  { hold: 3, rows: [
    'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
    'bbbbbbbsssbbbbbbbbbbbbbbbbbbbbb',
    'bbbbbbbsssbbbbbbbbbbbbbbbbbbbbb',
    'bbbbbbbsssbbbbbkbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbkkkbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbbbbbbbbbbb',
    'gggggggggggggggkggggggggggggggg',
    'gggggggggggggggkddggggggggggggg',
    'gggggggggggggggggddddgggggggggg',
    'ggggggggggggggggggggdddgggggggg',
    'ggggggggggggggggggggggggggggggg',
    'ggggggggggggggggggggggggggggggg',
  ] },
  { hold: 3, rows: [
    'bbbbbbbbbbbbbbsssbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbsssbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbsssbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbkkkbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbbbbbbbbbbb',
    'gggggggggggggggkggggggggggggggg',
    'gggggggggggggggkggggggggggggggg',
    'gggggggggggggggddgggggggggggggg',
    'ggggggggggggggggdgggggggggggggg',
    'ggggggggggggggggggggggggggggggg',
    'ggggggggggggggggggggggggggggggg',
  ] },
  { hold: 3, rows: [
    'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbbbbbbbsssbbbbbbb',
    'bbbbbbbbbbbbbbbbbbbbbsssbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbsssbbbbbbb',
    'bbbbbbbbbbbbbbkkkbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbkbbbbbbbbbbbbbbb',
    'gggggggggggggggkggggggggggggggg',
    'ggggggggggggggdkggggggggggggggg',
    'ggggggggggddddggggggggggggggggg',
    'ggggggggdddgggggggggggggggggggg',
    'ggggggggggggggggggggggggggggggg',
    'ggggggggggggggggggggggggggggggg',
  ] },
  { hold: 3, rows: [
    'ccccccccccccccccccccccccccccccc',
    'ccccccccccccccccccccccccccccccc',
    'ccccccccccccccccccccccccccccccc',
    'ccccccccccccccccccccccccccccccc',
    'ccccccccccccccckccccccccccccccc',
    'cccccccccccccckkkcccccccccccccc',
    'ccccccccccccccckccccccccccccccc',
    'ccccccccccccccckccccccccccssscc',
    'ccccccccccccccckccccccccccssscc',
    'ccccccccccccccckccccccccccssscc',
    'ccccccccccccccckccccccccccccccc',
    'ccccccccccccccckccccccccccccccc',
    'gggggggggggggggkggggggggggggggg',
    'ggggggggggggdddkggggggggggggggg',
    'gggggdddddddggggggggggggggggggg',
    'dddddgggggggggggggggggggggggggg',
    'ggggggggggggggggggggggggggggggg',
    'ggggggggggggggggggggggggggggggg',
  ] },
]" />

Shadows are the best clock in the picture:

- They always point **away** from the sun: to the right in the morning, to the left in the afternoon.
- Low sun gives long shadows. The lamp posts reach more than 2 pixels sideways per pixel of height early and late, and almost none at noon.
- They need a **screen**. The paving here is flat and nearly empty so that the shadows can be read.
- The dim strip on every house jumps to the other side at noon. It is just 4 pixels wide, and it turns flat walls into boxes.
- After sunset there are no sun shadows at all. Remove them; do not just let them fade into odd shapes.

You do not need a new drawing for each tick. Six or seven shadow drawings in the morning and the same number in the afternoon are plenty.

## Windows, one by one

The evening belongs to the lights. There are eighteen windows, and each has its own time to go on and off:

- The first one lights up at **18:36**, in the last sun. The last one follows at **21:24**.
- They go off between 21:30 and 01:24. No two neighbors share a time.
- Two early risers light up at 04:24 and 04:48, while the rest of the town sleeps.
- The three street lamps are the exception. They come on 12 minutes apart, from left to right, at 19:30, 19:42 and 19:54, as if someone walked along with a taper.

By hand, number the windows on a guide layer and shuffle the numbers. Turn on one every few frames. If you light them in reading order it looks like a
scoreboard; if you light them all together it looks like a switch.

Lights have a color rule as well: lamp and window colors are **not** part of the day palette. They keep the same warm yellow at any hour. They only look bright because everything around them went blue.

## Small stories

A day needs something to happen. A fisher walks to the boat at 05:36, and the boat leaves at 06:36, with a slow start as in
[easing](/modules/08-animation/02-principles). Gulls circle from 07:30 until 18:00. The boat comes home for sunset, and a small figure walks back past the lamps
after 19:00. Fog creeps in at 04:00, is thickest at 06:00 and has lifted by 08:30. Each story is a few drawings on a schedule, and together they make people watch the loop a
second time.

::: tip 🎮 In real games
Games with a day cycle seldom paint every hour. They store a handful of key palettes and let the engine pick the steps. Some freeze time at the
pretty hours for longer than real life would. You may do that too: this harbor holds its sunset colors for 48 minutes.
:::

## ▶ Walkthrough

<PixelScene scene="harbor-day" title="Twenty-four hours in eight stops" :steps="[
  { tick: 0, label: '05:00, before dawn', say: 'The street lamps are still on and two windows are already lit. Walls, sea and sky are all close to one dark blue and purple.' },
  { tick: 14, label: '06:10, fog', say: 'The horizon turns pink before the sun shows. Two flat banks of fog lie on the water and the quay. The fisher is on the way.' },
  { tick: 48, label: '09:00, morning', say: 'The palette reaches full day. The sun is on the left, so every house has its dim strip on the right and shadows point right.' },
  { tick: 90, label: '12:30, noon', say: 'The sun is at the top and shadows are only a small dark patch. This palette holds until sixteen hundred.' },
  { tick: 150, label: '17:30, between keys', say: 'Halfway from day to sunset. The change passes through pink and pale yellow, never through grey green. Shadows now point left.' },
  { tick: 164, label: '18:40, sunset', say: 'Walls glow orange, the sea carries a broken path of light, the boat is nearly home and the first window is on.' },
  { tick: 186, label: '20:30, dusk', say: 'A last red band at the horizon. Lamps and windows take over as the brightest things in the picture.' },
  { tick: 222, label: '23:30, night', say: 'Everything except the lights is blue. Most windows are dark again, and the moon has a path on the water.' },
  { label: 'The whole day', say: 'Now let it run. Look for the two long holds, noon and night, and for the fast changes around them.' },
]" />

## Try it

Paint one day in 24 frames on this 48×32 canvas, one frame per hour:

1. Draw a tiny still: sky in two bands, a ground strip, one house with two windows and one tree. Use at most 8 colors, one for each role.
2. Make four keys by recoloring with the fill tool: night, dawn, day, sunset.
3. Set them out: night 7 frames, dawn 2, day 9, sunset 3, dusk 3. Dusk is a mix of sunset and night that you choose yourself.
4. Move the sun along an arc and redraw the shadow of the tree in each daylight frame.
5. Switch on the two windows in different frames.

<PixelEditor :width="48" :height="32" palette="dusk24" id="m16-l04-day" title="A day in 24 frames" animate :fps="6" />

## Common pitfalls

::: warning Night as a dark filter
Everything only got darker. Change hue as well: at night walls move toward blue and lose their own color.
:::

::: warning Shadows that ignore the sun
The sun has crossed the sky, and the shadows still point right. Check three frames: morning, noon, evening.
:::

::: warning One long, even fade
If each frame changes by the same amount, no moment is special. Hold day and night, and speed up the edges.
:::

::: warning Too many new colors
Fresh colors for each hour fall apart into separate pictures. Take every step from one shared set.
:::

## Quiz

<Quiz :questions="[
  { q: 'The sun stands low on the left. Where does the shadow of a lamp post fall?', options: ['To the left, short', 'Straight down', 'To the right, long', 'To the right, very short'], answer: 2, explain: 'Shadows point away from the light, and low light makes them long.' },
  { q: 'Why is an even mix between teal and orange a poor in-between?', options: ['The middle turns to dull olive', 'It needs too many frames', 'It is too bright', 'Editors cannot mix colors'], answer: 0, explain: 'Opposite hues cancel each other. Route the change through blue and pink instead.' },
  { q: 'How should the windows of a town come on?', options: ['All at sunset', 'From left to right in even steps', 'From the top floor down', 'One by one, in a shuffled order'], answer: 3, explain: 'Separate timers suggest separate people. Patterns look like machinery.' },
  { q: 'Which parts of a day cycle deserve the longest holds?', options: ['Dawn and dusk', 'Day and night', 'Only sunset', 'None, change should be constant'], answer: 1, explain: 'The long calm stretches make the quick changes around dawn and sunset feel dramatic.' },
]" />

## Key takeaways

- Fix a **clock** first: here 12 ticks are one hour, and each event gets a time.
- Use **key palettes by role**, all taken from **one shared set** of colors.
- **Route** in-between colors through hues the sky really has, and stagger the roles.
- Shadows turn, stretch and shrink with the sun; after sunset they are gone.
- Lights keep their color and come on **one by one**.
