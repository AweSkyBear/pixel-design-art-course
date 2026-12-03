# Idle animations that breathe

> After this lesson you can make a standing character or creature feel alive with a 2–4 frame idle
> loop: a one-pixel breathing bob with planted feet, good timing, and a touch of secondary motion.

## Why it matters

The idle is the animation players see **most**. Every time they stop pressing buttons, every time
they read a dialog, every time they think, the character is idling. A sprite that stands perfectly
still feels like a cardboard cutout; one that bobs frantically is tiring to look at. A good idle
sits in between: barely moving, but clearly alive.

Idles are also the perfect first real animation. They are short, they loop, they need only two to
four drawings, and they teach the three things every animation needs: **small, deliberate
movement**, **good timing**, and **parts that move at different times**.

## Breathing: the smallest useful motion

A living thing at rest is breathing. Its chest rises and falls, its shoulders lift and drop, and
everything attached to them goes along for the ride. In pixel art the simplest version is: **the
upper body moves down one pixel and back up**.

For a soft creature like a slime, "breathing" means gently squashing and stretching:

<PixelAnim title="Slime breathing: 2 frames" caption="Tall, then a little wider and shorter. Each held 6 ticks. Two drawings are enough." :fps="8" :colors="{ k: '#1a1423', G: '#2e5c4b', g: '#4d9b54', L: '#a7d468' }" :frames="[
    { rows: ['............', '............', '....kkkk....', '...kLLggk...', '..kggggggk..', '..kgkggkgk..', '..kggggggk..', '.kggggggggk.', '.kGGGGGGGGk.', '.kkkkkkkkkk.'], hold: 6 },
    { rows: ['............', '............', '............', '....kkkk....', '..kkLLggkk..', '.kggggggggk.', '.kggkggkggk.', 'kggggggggggk', 'kGGGGGGGGGGk', 'kkkkkkkkkkkk'], hold: 6 },
  ]" />

Notice that the slime's bottom never leaves the ground and the volume stays about the same: it gets
wider as it gets shorter. That is squash and stretch from the
[previous lesson](/modules/08-animation/02-principles), used very gently.

## Planted feet

The single most common idle mistake is moving the **whole** sprite up and down. It saves time
(select all, move one pixel), but the feet leave the ground, and the character looks like it is
hovering or bouncing on a trampoline.

Instead, keep the feet and lower legs **exactly** where they are and move only what is above them.
When the upper body sinks by one pixel, it covers the top row of the legs, which reads as slightly
bending knees.

<div class="pixel-row">
<PixelAnim title="Avoid: everything moves" caption="The feet lift off the ground on every other frame. It hovers." :fps="8" :colors="{ k: '#1a1423', o: '#f08a4b', t: '#d9a066', r: '#c83f49', b: '#3b7dd8', B: '#1f3f6e', u: '#6b4e71' }" :frames="[
    { rows: ['............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk..', '.kbbbbbbbbk.', '.kbbbbbbbbk.', '.ktbbbbbbtk.', '..kbbbbbbk..', '..kBBkkBBk..', '..kBBkkBBk..', '..kkkkkkkk..', '............', 'uuuuuuuuuuuu'], hold: 6 },
    { rows: ['............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk..', '.kbbbbbbbbk.', '.kbbbbbbbbk.', '.ktbbbbbbtk.', '..kbbbbbbk..', '..kBBkkBBk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], hold: 6 },
  ]" />
<PixelAnim title="Do: feet planted" caption="Only the head, arms and body sink one pixel. The feet stay on the ground." :fps="8" :colors="{ k: '#1a1423', o: '#f08a4b', t: '#d9a066', r: '#c83f49', b: '#3b7dd8', B: '#1f3f6e', u: '#6b4e71' }" :frames="[
    { rows: ['............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk..', '.kbbbbbbbbk.', '.kbbbbbbbbk.', '.ktbbbbbbtk.', '..kbbbbbbk..', '..kBBkkBBk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], hold: 6 },
    { rows: ['............', '............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk..', '.kbbbbbbbbk.', '.kbbbbbbbbk.', '.ktbbbbbbtk.', '..kbbbbbbk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], hold: 6 },
  ]" />
</div>

::: tip 🖌️ Studio tip
In Aseprite, LibreSprite and Pixelorama, use a rectangle selection around everything above the
knees, then nudge it down with the arrow keys: one press moves one pixel. In the in-browser editor,
**Duplicate** the frame and redraw the upper body one row lower. Either way, toggle between the two
frames and look only at the feet: they must not flicker.
:::

## How much movement, how fast

Idles are about restraint.

- **One pixel** of movement is usually enough for sprites up to about 32 px tall. Two pixels on a
  small sprite looks like bouncing.
- **Two frames** (up, down) make a basic breathing loop. **Four frames** (up, in-between, down,
  in-between) make it smoother; at one pixel of travel, the in-betweens usually come from secondary
  motion, as shown below, not from half-pixel positions.
- **Slow timing**: the whole loop should take roughly one to two seconds. At 8 fps, a two-frame loop
  with each frame held for 6 ticks lasts 1.5 seconds.
- **Uneven holds** add life: hold the "in" pose a little longer than the "out" pose, like a real breath.

| Loop | Drawings | Typical holds (8–12 fps) | Feel |
| --- | --- | --- | --- |
| Minimal | 2 (up, down) | 5–8 ticks each | Calm, retro |
| Smooth | 4 (up, mid, down, mid) | 5, 2, 5, 2 | Soft, modern |
| Nervous / tired | 2–4 | 2–3 ticks each | Panting, alert |
| Big creature | 4–6 | long holds, bigger travel | Heavy, slow |

Speed is a storytelling tool: a calm hero breathes slowly; an exhausted one pants; a boss breathes
heavily with long holds and a big chest motion.

## Secondary motion

Now the magic ingredient. When the body drops, loose parts (hair, ears, a scarf, a tail, a feather,
a backpack strap) should not drop at the **same** time. They drop **one frame later**, and they rise
one frame later too. This delay is the follow-through and overlap from the
[previous lesson](/modules/08-animation/02-principles), in miniature.

It also solves the "four frames from one pixel" problem: the body has only two positions, but with
a lagging scarf you get four distinct drawings:

| Frame | Body | Scarf tail | Hold |
| --- | --- | --- | --- |
| 1 | Up | Up | 5 |
| 2 | Down | Still up (lags) | 2 |
| 3 | Down | Down | 5 |
| 4 | Up | Still down (lags) | 2 |

<PixelAnim title="Idle with secondary motion" caption="The body moves first; the red scarf tail follows a frame later. Four drawings, one pixel of travel." :fps="10" :colors="{ k: '#1a1423', o: '#f08a4b', t: '#d9a066', r: '#c83f49', b: '#3b7dd8', B: '#1f3f6e', u: '#6b4e71' }" :frames="[
    { rows: ['............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk..', '.kbbbbbbbbkr', '.kbbbbbbbbkr', '.ktbbbbbbtk.', '..kbbbbbbk..', '..kBBkkBBk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], hold: 5 },
    { rows: ['............', '............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk.r', '.kbbbbbbbbkr', '.kbbbbbbbbk.', '.ktbbbbbbtk.', '..kbbbbbbk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], hold: 2 },
    { rows: ['............', '............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk..', '.kbbbbbbbbkr', '.kbbbbbbbbkr', '.ktbbbbbbtk.', '..kbbbbbbk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], hold: 5 },
    { rows: ['............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk..', '.kbbbbbbbbk.', '.kbbbbbbbbkr', '.ktbbbbbbtkr', '..kbbbbbbk..', '..kBBkkBBk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], hold: 2 },
  ]" />

Other secondary details that work well in idles:

- **Hair or ears** that lag the head by a frame.
- **A blink** every few loops (see [Frames, timing & frame rate](/modules/08-animation/01-frames-timing)).
  In a game this is often a separate, random animation so it does not repeat like clockwork.
- **A held object** (a sword, a staff) that dips with the hands, one frame late.
- **Something independent**: a flickering torch flame, a floating crystal, a twitching tail tip.

::: tip 🎮 In real games
Many games play a second, longer "fidget" idle after the player has been idle for a while:
stretching, looking around, tapping a foot. The basic breathing idle stays short and loops forever;
the fidget is the reward for watching.
:::

## ▶ Walkthrough

<PixelPlayer
  title="A four-frame idle with planted feet and a lagging scarf"
  :colors="{ k: '#1a1423', o: '#f08a4b', t: '#d9a066', r: '#c83f49', b: '#3b7dd8', B: '#1f3f6e', u: '#6b4e71' }"
  :steps="[
    { label: 'The base pose', rows: ['............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk..', '.kbbbbbbbbk.', '.kbbbbbbbbk.', '.ktbbbbbbtk.', '..kbbbbbbk..', '..kBBkkBBk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], say: 'Our original character, standing on the ground. A good idle starts from a relaxed, readable standing pose.' },
    { label: 'Breathe out: body down', rows: ['............', '............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk..', '.kbbbbbbbbk.', '.kbbbbbbbbk.', '.ktbbbbbbtk.', '..kbbbbbbk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], say: 'For the second drawing, select everything above the legs and move it down one pixel. The head, scarf and arms sink; the feet stay exactly where they were.' },
    { label: 'Feet stay planted', rows: ['............', '............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk..', '.kbbbbbbbbk.', '.kbbbbbbbbk.', '.ktbbbbbbtk.', '..kbbbbbbk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], say: 'Look at the bottom rows: the shoes did not move, and the top row of the legs is now hidden behind the body. That reads as bending knees, not as floating.', mark: [[3,16],[4,16],[7,16],[8,16]] },
    { label: 'Add a scarf tail', rows: ['............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk..', '.kbbbbbbbbkr', '.kbbbbbbbbkr', '.ktbbbbbbtk.', '..kbbbbbbk..', '..kBBkkBBk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], say: 'Back on the first drawing, add a two pixel scarf tail hanging at the side. This is the part that will move a little later than the body.' },
    { label: 'Tail lags behind', rows: ['............', '............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk.r', '.kbbbbbbbbkr', '.kbbbbbbbbk.', '.ktbbbbbbtk.', '..kbbbbbbk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], say: 'When the body drops, the tail stays where it was for a moment. Compared to the body it is now one pixel higher.' },
    { label: 'Tail catches up', rows: ['............', '............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk..', '.kbbbbbbbbkr', '.kbbbbbbbbkr', '.ktbbbbbbtk.', '..kbbbbbbk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], say: 'One frame later the tail drops too. This delay is called secondary motion or overlap, and it makes the idle feel soft and alive.' },
    { label: 'Body rises, tail lags', rows: ['............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk..', '.kbbbbbbbbk.', '.kbbbbbbbbkr', '.ktbbbbbbtkr', '..kbbbbbbk..', '..kBBkkBBk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], say: 'On the way up the same thing happens in reverse: the body rises first and the tail follows a frame later. Four drawings from two poses.' },
    { label: 'Timing', say: 'Hold the up and down poses for about five ticks each and the in-between frames for two. Slow, even breathing reads as calm; faster breathing reads as tired or nervous.' },
  ]"
/>

## Try it

Draw a small standing character or creature (or reuse one from [Module 06](/modules/06-sprites/))
and give it a breathing idle. Start with two frames: duplicate the first, then move everything above
the knees down one pixel. Play it. Then add a loose part (hair, ears, scarf, tail) that lags one
frame behind, for a four-frame loop.

<PixelEditor :width="16" :height="24" palette="craft16" animate :fps="8" id="m08-l03-idle" title="Breathing idle" />

::: details Hint
This editor has one FPS for all frames, so to make the up and down poses last longer than the
in-betweens, duplicate them: for example up, up, up, mid, down, down, down, mid at 8 fps.
:::

## Common pitfalls

::: warning Floating feet
Moving the whole sprite makes it hover. Keep the feet pixel-identical in every frame.
:::

::: warning Too much movement
Two or three pixels of bob on a small sprite reads as bouncing, not breathing. Start with one.
:::

::: warning Too fast
A loop shorter than about a second looks anxious. Slow it down unless the character is meant to be
tired or nervous.
:::

::: warning Everything in sync
If every part moves on the same frame, the idle feels stiff. Delay at least one loose part by a frame.
:::

::: warning Changing the design
Each frame must be the same character. Redrawn faces or shifting colors between frames cause
"boiling": pixels that flicker for no reason. Copy frames and change only what moves.
:::

## Quiz

<Quiz :questions="[
  { q: 'What usually goes wrong if you move the whole sprite up and down for an idle?', options: ['The colors change', 'The feet leave the ground and it looks like hovering', 'The file gets bigger', 'Nothing, it is the standard approach'], answer: 1, explain: 'Feet should stay planted. Moving only the upper body reads as breathing with slightly bent knees.' },
  { q: 'How much should a 24 px tall character move in a basic breathing idle?', options: ['About one pixel', 'Four pixels', 'Half its height', 'It should not move at all'], answer: 0, explain: 'One pixel is usually enough at this size. More looks like bouncing.' },
  { q: 'How can you get four distinct frames when the body only has two positions?', options: ['Use sub-pixel colors on every frame', 'Make a loose part such as a scarf move one frame after the body', 'Shift the whole sprite sideways', 'Add more colors'], answer: 1, explain: 'Secondary motion that lags the body creates in-between drawings and makes the idle feel soft.' },
  { q: 'Roughly how long should a calm breathing loop take?', options: ['About a tenth of a second', 'About one to two seconds', 'About ten seconds', 'It does not matter'], answer: 1, explain: 'Around one to two seconds per loop reads as calm breathing. Much faster reads as panting or nervous.' },
  { q: 'Pixels that flicker between frames even though nothing should move there are called...', options: ['Dithering', 'Anti-aliasing', 'Banding', 'Boiling'], answer: 3, explain: 'Boiling happens when unchanged parts are redrawn slightly differently in each frame. Copy frames and only change what moves.' },
]" />

## Key takeaways

- The idle is the most-seen animation: aim for **barely moving, clearly alive**.
- **Breathing** = the upper body moves about **one pixel**; soft creatures squash and stretch gently.
- **Keep the feet planted**; move only what is above the knees.
- **Slow, uneven timing**: about one to two seconds per loop, longer holds on the main poses.
- **Secondary motion**: loose parts lag one frame behind, turning two poses into four drawings.
