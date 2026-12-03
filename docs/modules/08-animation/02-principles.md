# Animation principles in pixels

> After this lesson you can use squash and stretch, anticipation, follow-through, arcs and ease
> in/out in tiny sprites, where every principle has to fit into a handful of pixels and frames.

## Why it matters

Hand-drawn animators developed a set of tricks in the 1930s, later collected as the "12 principles
of animation", that make drawings feel
alive instead of mechanical. These principles are still the backbone of every
animated thing you have seen, including the best pixel art sprites.

The challenge in pixel art is scale. A film animator can stretch a ball by 7 percent. On a 6 px
ball, the smallest possible change is one pixel, which is already 17 percent. So pixel animators
use the same principles, but **exaggerated, simplified and held**. This lesson covers the five that
matter most at low resolution: squash and stretch, anticipation, follow-through, arcs, and ease in
and out.

## Squash and stretch

When a soft object moves, it changes shape: it **stretches** along the direction of fast motion and
**squashes** on impact. This tells the viewer the object is flexible, how heavy it is and how hard
it hit. The golden rule: **keep the volume roughly the same**. A squash gets wider as it gets
shorter; a stretch gets thinner as it gets taller.

<div class="pixel-row">
<PixelAnim title="Avoid: rigid ball" caption="Never changes shape. It feels like a hard marble glued to a string." :fps="12" :colors="{ k: '#1a1423', r: '#c83f49', d: '#7a2e3a', w: '#f4f1e8', u: '#6b4e71' }" :frames="[
    { rows: ['....kkkk....', '...kwrrrk...', '...krrrrk...', '...krrrrk...', '...krrrdk...', '....kkkk....', '............', '............', '............', '............', '............', '............', '............', '............', '............', 'uuuuuuuuuuuu'], hold: 3 },
    { rows: ['............', '............', '....kkkk....', '...kwrrrk...', '...krrrrk...', '...krrrrk...', '...krrrdk...', '....kkkk....', '............', '............', '............', '............', '............', '............', '............', 'uuuuuuuuuuuu'], hold: 1 },
    { rows: ['............', '............', '............', '............', '............', '....kkkk....', '...kwrrrk...', '...krrrrk...', '...krrrrk...', '...krrrdk...', '....kkkk....', '............', '............', '............', '............', 'uuuuuuuuuuuu'], hold: 1 },
    { rows: ['............', '............', '............', '............', '............', '............', '............', '............', '............', '....kkkk....', '...kwrrrk...', '...krrrrk...', '...krrrrk...', '...krrrdk...', '....kkkk....', 'uuuuuuuuuuuu'], hold: 2 },
    { rows: ['............', '............', '............', '............', '............', '....kkkk....', '...kwrrrk...', '...krrrrk...', '...krrrrk...', '...krrrdk...', '....kkkk....', '............', '............', '............', '............', 'uuuuuuuuuuuu'], hold: 1 },
    { rows: ['............', '............', '....kkkk....', '...kwrrrk...', '...krrrrk...', '...krrrrk...', '...krrrdk...', '....kkkk....', '............', '............', '............', '............', '............', '............', '............', 'uuuuuuuuuuuu'], hold: 1 },
  ]" />
<PixelAnim title="Do: squash and stretch" caption="Stretched when falling fast, squashed on contact, round at the top. Same timing." :fps="12" :colors="{ k: '#1a1423', r: '#c83f49', d: '#7a2e3a', w: '#f4f1e8', u: '#6b4e71' }" :frames="[
    { rows: ['....kkkk....', '...kwrrrk...', '...krrrrk...', '...krrrrk...', '...krrrdk...', '....kkkk....', '............', '............', '............', '............', '............', '............', '............', '............', '............', 'uuuuuuuuuuuu'], hold: 3 },
    { rows: ['............', '............', '....kkkk....', '...kwrrrk...', '...krrrrk...', '...krrrrk...', '...krrrdk...', '....kkkk....', '............', '............', '............', '............', '............', '............', '............', 'uuuuuuuuuuuu'], hold: 1 },
    { rows: ['............', '............', '............', '............', '............', '.....kk.....', '....kwrk....', '....krrk....', '....krrk....', '....krrk....', '....krrk....', '....krdk....', '.....kk.....', '............', '............', 'uuuuuuuuuuuu'], hold: 1 },
    { rows: ['............', '............', '............', '............', '............', '............', '............', '............', '............', '............', '............', '...kkkkkk...', '..kwrrrrrk..', '..krrrrrdk..', '...kkkkkk...', 'uuuuuuuuuuuu'], hold: 2 },
    { rows: ['............', '............', '............', '............', '............', '.....kk.....', '....kwrk....', '....krrk....', '....krrk....', '....krrk....', '....krrk....', '....krdk....', '.....kk.....', '............', '............', 'uuuuuuuuuuuu'], hold: 1 },
    { rows: ['............', '............', '....kkkk....', '...kwrrrk...', '...krrrrk...', '...krrrrk...', '...krrrdk...', '....kkkk....', '............', '............', '............', '............', '............', '............', '............', 'uuuuuuuuuuuu'], hold: 1 },
  ]" />
</div>

At pixel scale:

- **One or two frames are enough.** A single stretched frame while falling and a single squashed
  frame on impact carry the whole effect. Hold the squash a tick longer than the frames around it.
- **Make it obvious.** A ball 6 px wide might squash to 8 wide and 4 tall. Subtle changes of one
  pixel often just look like a drawing error.
- **Do not squash everything.** Hard objects (a metal ball, a rock) barely deform; that is how the
  viewer knows they are hard. Squash and stretch is a way to show *material* in motion, linking back
  to [Module 07](/modules/07-materials/).

## Anticipation

Before a big action, there is a small opposite action: you crouch before you jump, pull your arm
back before you throw, squint before you sneeze. **Anticipation** prepares the viewer's eye, so the
main action reads even when it is very fast.

<div class="pixel-row">
<PixelAnim title="Avoid: no anticipation" caption="The slime just pops into the air. Hard to read, and it feels weightless." :fps="12" :colors="{ k: '#1a1423', g: '#4d9b54', L: '#a7d468', u: '#6b4e71' }" :frames="[
    { rows: ['............', '............', '............', '............', '............', '............', '............', '............', '............', '............', '...kkkkkk...', '..kLgggggk..', '..kgkggkgk..', '..kggggggk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], hold: 6 },
    { rows: ['............', '............', '............', '............', '............', '............', '............', '....kkkk....', '...kLgggk...', '...kkggkk...', '...kggggk...', '...kggggk...', '...kggggk...', '....kkkk....', '............', 'uuuuuuuuuuuu'], hold: 1 },
    { rows: ['............', '...kkkkkk...', '..kLgggggk..', '..kgkggkgk..', '..kggggggk..', '..kkkkkkkk..', '............', '............', '............', '............', '............', '............', '............', '............', '............', 'uuuuuuuuuuuu'], hold: 4 },
    { rows: ['............', '............', '............', '............', '............', '............', '....kkkk....', '...kLgggk...', '...kkggkk...', '...kggggk...', '...kggggk...', '...kggggk...', '....kkkk....', '............', '............', 'uuuuuuuuuuuu'], hold: 1 },
    { rows: ['............', '............', '............', '............', '............', '............', '............', '............', '............', '............', '...kkkkkk...', '..kLgggggk..', '..kgkggkgk..', '..kggggggk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], hold: 3 },
  ]" />
<PixelAnim title="Do: crouch first" caption="A held crouch, a stretched launch, a pause at the top, a squash on landing." :fps="12" :colors="{ k: '#1a1423', g: '#4d9b54', L: '#a7d468', u: '#6b4e71' }" :frames="[
    { rows: ['............', '............', '............', '............', '............', '............', '............', '............', '............', '............', '...kkkkkk...', '..kLgggggk..', '..kgkggkgk..', '..kggggggk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], hold: 6 },
    { rows: ['............', '............', '............', '............', '............', '............', '............', '............', '............', '............', '............', '..kkkkkkkk..', '.kLgggggggk.', '.kggkggkggk.', '.kkkkkkkkkk.', 'uuuuuuuuuuuu'], hold: 5 },
    { rows: ['............', '............', '............', '............', '............', '............', '............', '....kkkk....', '...kLgggk...', '...kkggkk...', '...kggggk...', '...kggggk...', '...kggggk...', '....kkkk....', '............', 'uuuuuuuuuuuu'], hold: 1 },
    { rows: ['............', '...kkkkkk...', '..kLgggggk..', '..kgkggkgk..', '..kggggggk..', '..kkkkkkkk..', '............', '............', '............', '............', '............', '............', '............', '............', '............', 'uuuuuuuuuuuu'], hold: 4 },
    { rows: ['............', '............', '............', '............', '............', '............', '....kkkk....', '...kLgggk...', '...kkggkk...', '...kggggk...', '...kggggk...', '...kggggk...', '....kkkk....', '............', '............', 'uuuuuuuuuuuu'], hold: 1 },
    { rows: ['............', '............', '............', '............', '............', '............', '............', '............', '............', '............', '............', '..kkkkkkkk..', '.kLgggggggk.', '.kggkggkggk.', '.kkkkkkkkkk.', 'uuuuuuuuuuuu'], hold: 3 },
  ]" />
</div>

Anticipation is mostly a **timing** decision. The crouch above is held for five ticks, while the
launch lasts one. A long anticipation and a fast action is the most common rhythm in game animation.
In games, though, anticipation competes with responsiveness: a player who presses jump wants to jump
*now*. That is why many games keep the anticipation to one or two frames for player actions, and
use long, readable anticipation for **enemies**, so the player has time to react.

::: tip 🎮 In real games
An enemy that flashes, crouches or pulls back before attacking is "telegraphing" the attack. That
is anticipation used as gameplay: it is how the player learns when to dodge.
:::

## Follow-through and overlapping action

When a moving thing stops, not all of it stops at once. Loose parts (hair, a tail, a cape, an
antenna, a scarf) keep going, swing past, and settle a few frames later. **Follow-through** is that
continued motion after the main body stops; **overlapping action** is the general idea that
different parts move on slightly different timings.

<PixelAnim title="Follow-through on an antenna" caption="The antenna trails behind while the robot moves, swings past when it stops, then settles." :fps="12" :colors="{ k: '#1a1423', g: '#4d9b54', u: '#6b4e71', y: '#ffd166' }" :frames="[
    { rows: ['................', '...y............', '...u............', '...u............', '.kkkkk..........', '.kgggk..........', '.kgkgk..........', '.kkkkk..........'], hold: 4 },
    { rows: ['................', '.....y..........', '......u.........', '.......u........', '.....kkkkk......', '.....kgggk......', '.....kgkgk......', '.....kkkkk......'], hold: 1 },
    { rows: ['................', '.........y......', '..........u.....', '...........u....', '.........kkkkk..', '.........kgggk..', '.........kgkgk..', '.........kkkkk..'], hold: 1 },
    { rows: ['................', '..............y.', '.............u..', '............u...', '..........kkkkk.', '..........kgggk.', '..........kgkgk.', '..........kkkkk.'], hold: 2 },
    { rows: ['................', '...........y....', '............u...', '............u...', '..........kkkkk.', '..........kgggk.', '..........kgkgk.', '..........kkkkk.'], hold: 2 },
    { rows: ['................', '............y...', '............u...', '............u...', '..........kkkkk.', '..........kgggk.', '..........kgkgk.', '..........kkkkk.'], hold: 4 },
    { rows: ['................', '.........y......', '........u.......', '.......u........', '.....kkkkk......', '.....kgggk......', '.....kgkgk......', '.....kkkkk......'], hold: 1 },
    { rows: ['................', '.y..............', '..u.............', '...u............', '.kkkkk..........', '.kgggk..........', '.kgkgk..........', '.kkkkk..........'], hold: 2 },
  ]" />

The recipe for any loose part:

1. While the body moves, the loose part **trails behind** (leans opposite to the motion).
2. When the body stops, the part **overshoots** forward.
3. Then it **settles**, often with a smaller swing back, and holds.

At pixel scale, one or two pixels of lean is plenty. Even a single pixel that moves one frame late
makes a sprite feel softer and more alive, which you will use for idle animations in
[the next lesson](/modules/08-animation/03-idle-animation).

## Arcs

Living things rarely move in straight lines. A thrown ball follows a curve, a head turns on an arc,
an arm swings around the shoulder. When your positions are on an arc, motion looks natural; when
they zig-zag along straight lines, motion looks robotic.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Straight up, straight down: evenly spaced positions in a sharp V. Looks like a robot path." :colors="{ r: '#c83f49' }" :rows="['.........rr.........', '.........rr.........', '....................', '......rr....rr......', '......rr....rr......', '....................', '....................', '...rr..........rr...', '...rr..........rr...', '....................', 'rr................rr', 'rr................rr']" />
<PixelArt verdict="good" caption="A real throw: a smooth arc, with positions bunching near the top where the ball slows down." :colors="{ r: '#c83f49' }" :rows="['.........rr.........', '......rr.rr.rr......', '......rr....rr......', '....................', '...rr..........rr...', '...rr..........rr...', '....................', '....................', '....................', '....................', 'rr................rr', 'rr................rr']" />
</div>

To check arcs, turn on **onion skin** (in the course animations, the editor, Aseprite, LibreSprite
or Pixelorama): you see several frames at once, and the path should form a clean curve. You will
use onion skinning properly in [Lesson 4](/modules/08-animation/04-onion-skin-workflow).

## Ease in and ease out

Real objects speed up and slow down: a pendulum slows at the ends of its swing, a ball slows at the
top of its bounce, a door slows as it closes. In animation terms:

- **Ease out** (or slow out): leaving a pose slowly, then speeding up.
- **Ease in** (or slow in): arriving at a pose slowly.

You create easing with **spacing**: put more drawings, closer together, near the pose you want to
linger on. Look at the good arc above: the positions near the top are closer together vertically,
so the ball seems to hang in the air.

At low resolution there is a catch: you cannot move less than one pixel. If the slow part of your
motion needs half-pixel steps, you have two options:

- **Hold instead of move**: keep the same drawing for an extra tick or two. A hold *is* the slowest
  possible spacing.
- **Change shape instead of position**: on the round ball at the top of a bounce, it does not need to
  move much; going from stretched to round already reads as slowing down. (Sub-pixel tricks follow in
  [Module 09](/modules/09-character-animation/04-subpixel-animation).)

| Principle | What it says | Pixel-scale version |
| --- | --- | --- |
| Squash and stretch | Soft things deform with speed and impact | One stretched and one squashed frame, exaggerated, volume kept |
| Anticipation | Small opposite move before a big action | A held crouch or wind-up, then a 1-tick action |
| Follow-through | Loose parts keep moving after the body stops | A pixel or two of lag and overshoot on hair, tails, capes |
| Arcs | Natural motion follows curves | Check paths with onion skin |
| Ease in / out | Slow near poses, fast between | Close spacing or extra holds near poses |

## ▶ Walkthrough

<PixelPlayer
  title="Planning a bouncing ball with keys and spacing"
  :colors="{ k: '#1a1423', r: '#c83f49', d: '#7a2e3a', w: '#f4f1e8', u: '#6b4e71', l: '#a8a0b8' }"
  :steps="[
    { label: 'Key 1: the top', rows: ['....kkkk....', '...kwrrrk...', '...krrrrk...', '...krrrrk...', '...krrrdk...', '....kkkk....', '............', '............', '............', '............', '............', '............', '............', '............', '............', 'uuuuuuuuuuuu'], say: 'Start with the first key pose: the ball at the top of its bounce, perfectly round, because it is moving slowest here.' },
    { label: 'Key 2: the contact', rows: ['....llll....', '...llllll...', '...llllll...', '...llllll...', '...llllll...', '....llll....', '............', '............', '............', '............', '............', '...kkkkkk...', '..kwrrrrrk..', '..krrrrrdk..', '...kkkkkk...', 'uuuuuuuuuuuu'], say: 'The second key: the ball hitting the ground, squashed wide and flat. The grey ghost shows the previous key. The squash is wider but shorter, so it keeps roughly the same amount of ball.' },
    { label: 'Breakdown: falling fast', rows: ['....llll....', '...llllll...', '...llllll...', '...llllll...', '...llllll...', '....lkkl....', '....kwrk....', '....krrk....', '....krrk....', '....krrk....', '....krrk....', '...lkrdkl...', '..lllkklll..', '..llllllll..', '...llllll...', 'uuuuuuuuuuuu'], say: 'Between the keys the ball falls fast, so it stretches along its path: tall and thin. This breakdown tells us how the ball gets from one key to the other.' },
    { label: 'Ease near the top', rows: ['....llll....', '...llllll...', '...lkkkkl...', '...kwrrrk...', '...krrrrk...', '...krrrrk...', '...krrrdk...', '....kkkk....', '....llll....', '....llll....', '....llll....', '...llllll...', '..llllllll..', '..llllllll..', '...llllll...', 'uuuuuuuuuuuu'], say: 'Near the top the ball slows down, so we add a drawing only two pixels below the top key. Close spacing means slow, wide spacing means fast. That is ease in and ease out.' },
    { label: 'All drawings together', rows: ['....llll....', '...llllll...', '...llllll...', '...llllll...', '...llllll...', '...llllll...', '...llllll...', '....llll....', '....llll....', '....llll....', '....llll....', '...kkkkkk...', '..kwrrrrrk..', '..krrrrrdk..', '...kkkkkk...', 'uuuuuuuuuuuu'], say: 'Here are all the positions at once. Tight spacing at the top, a big gap in the middle, and a squash at the bottom. The way back up reuses the same drawings in reverse.' },
    { label: 'Timing', say: 'Hold the top for three ticks, the squash for two, and everything else for one. Press play on the animations above to compare it with a rigid ball that never changes shape.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="Pww2ZTxurzw" title="Animation Concepts - Squash and Stretch with Aseprite Pixel Art" author="Maxwell Vador" />

## Try it

Animate a ball bouncing in place in about six frames: top (hold it), falling stretch, squash on the
ground (hold one extra tick), rising stretch, and a drawing just below the top. Keep the ball's
volume roughly the same in every drawing. Turn on onion skin to check the spacing.

<PixelEditor :width="16" :height="24" palette="craft16" animate :fps="12" id="m08-l02-bounce" title="Bouncing ball" />

::: details Hint
Draw the top and squash frames first (the keys), then the stretch in between. To hold a frame
longer in this editor, duplicate it. Compare your result with the "Do" animation above, and use the
pause and step buttons there to go through it frame by frame.
:::

## Common pitfalls

::: warning Changing the volume
A squash that is shorter but not wider makes the ball shrink, not squash. Wider when shorter,
thinner when taller.
:::

::: warning One-pixel squash
Too subtle at pixel scale: it reads as a mistake. Exaggerate it, then hold it for a tick.
:::

::: warning Endless anticipation on player actions
A long wind-up makes controls feel laggy. Keep player anticipation short; give the long wind-ups
to enemies.
:::

::: warning Even spacing everywhere
Evenly spaced drawings look mechanical. Bunch drawings near poses (ease) and spread them in the
middle of fast moves.
:::

## Quiz

<Quiz :questions="[
  { q: 'A ball squashes on impact. What should happen to its width?', options: ['It stays the same', 'It gets narrower', 'It gets wider, to keep its volume', 'It disappears for one frame'], answer: 2, explain: 'Squash and stretch keep the volume roughly constant: shorter means wider, taller means thinner.' },
  { q: 'Why do enemies often have long anticipation while player characters have short anticipation?', options: ['Enemies are bigger', 'Long anticipation telegraphs enemy attacks, while players need responsive controls', 'Players cannot see anticipation', 'It saves memory'], answer: 1, explain: 'Anticipation gives viewers time to read an action. For enemies that is fair gameplay; for the player it would feel like input lag.' },
  { q: 'A character stops running, and its scarf swings forward past the body before settling. This is...', options: ['Follow-through', 'Anticipation', 'Squash', 'A timing error'], answer: 0, explain: 'Loose parts continue moving after the main body stops, overshoot and settle: follow-through.' },
  { q: 'At pixel scale, how can you show something slowing down when you cannot move less than one pixel?', options: ['Use a higher frame rate', 'Hold the drawing for extra ticks', 'Blur the sprite', 'Remove the outline'], answer: 1, explain: 'A hold is the slowest possible spacing. Holding a pose an extra tick or two reads as easing in.' },
  { q: 'What is the easiest way to check that motion follows an arc?', options: ['Play it very fast', 'Look at the 1× preview only', 'Turn on onion skin to see several frames at once', 'Count the colors'], answer: 2, explain: 'Onion skin overlays neighboring frames, so you can see the path and check that it is a smooth curve.' },
]" />

## Key takeaways

- **Squash and stretch**: deform with speed and impact, keep the volume, exaggerate at pixel scale.
- **Anticipation**: a held, opposite move before a fast action; long for enemies, short for players.
- **Follow-through**: loose parts trail, overshoot and settle a frame or two after the body.
- **Arcs**: natural motion curves; check paths with onion skin.
- **Ease in and out**: close spacing or extra holds near poses, wide spacing in between.
