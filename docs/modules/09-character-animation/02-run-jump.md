# Runs & jumps

> After this lesson you can turn a walk into a run with lean and an airborne frame, and keyframe
> a jump with anticipation, hang time and a landing squash that gives it weight.

## Why it matters

Speed changes everything about a body. A runner leans forward, pumps bent arms and spends part
of every stride with **no foot on the ground**. A jumper crouches before leaving the floor and
squashes when landing. Skip these and your character does not run, it walks faster; it does not
jump, it floats up like a balloon.

These two animations are also where players *feel* your game. A jump that has a crisp
anticipation and a heavy landing feels responsive and satisfying, even with the same physics
code underneath.

## From walk to run: three changes

A run uses the same idea as the walk (two steps per cycle, legs swapped halfway) but changes
three things:

| | Walk | Run |
| --- | --- | --- |
| **Feet on the ground** | Always at least one | One frame per step with **none** (airborne) |
| **Body angle** | Upright | **Leaning forward**, head ahead of the hips |
| **Arms** | Loose swing | **Bent and pumping**, hands near the chest |
| **Stride** | Moderate | Longer, with higher knees |
| **Frames** | 4–8 | Usually 6–8, played faster (10–14 fps) |

### Lean forward

The quickest upgrade to any run is to push the head and chest a pixel or two **ahead** of the
hips. The lean says "momentum", and at 16 px it is the difference between a jog and a sprint.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Upright run: head stacked over the hips, it looks like a fast walk." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
  '................',
  '.....kkkkk......',
  '....krrrrrk.....',
  '...krrrrrrrk....',
  '...krdsssksk....',
  '...kdssssssk....',
  '....kdsssk......',
  '....kbbbbk......',
  '....kncbbk......',
  '....scbbbk......',
  '....knnbbk......',
  '....pp...uu.....',
  '...pp.....uu....',
  '..pp.......u....',
  '.pp........uu...',
  '.k.........ukk..',
]" />
<PixelArt verdict="good" caption="Leaning run: head and chest ahead of the hips, bent arms pumping." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
  '................',
  '.......kkkkk....',
  '......krrrrrk...',
  '.....krrrrrrrk..',
  '.....krdsssksk..',
  '.....kdssssssk..',
  '......kdsssk....',
  '.....kbbbbk.....',
  '.....kncbbk.....',
  '.....scbbbk.....',
  '.....knnbbk.....',
  '....pp...uu.....',
  '...pp.....uu....',
  '..pp.......u....',
  '.pp........uu...',
  '.k.........ukk..',
]" />
</div>

### Get both feet off the ground

The defining frame of a run is the **airborne** (or "flight") pose: the back leg has just pushed
off, the front knee is driving forward and nothing touches the floor. Lift the whole body a pixel
in that frame. Without it, the run looks like a fast shuffle.

A common 6-frame run is: **contact, push (down), airborne**, then the same with the other leg.

<PixelAnim
  title="6-frame run with lean"
  caption="Six frames: contact, push, airborne, then the other leg. The head leads the hips and one frame has no foot on the ground."
  :fps="12"
  :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }"
  :frames="[
    ['................', '.......kkkkk....', '......krrrrrk...', '.....krrrrrrrk..', '.....krdsssksk..', '.....kdssssssk..', '......kdsssk....', '.....kbbbbk.....', '.....kncbbk.....', '.....scbbbk.....', '.....knnbbk.....', '....pp...uu.....', '...pp.....uu....', '..pp.......u....', '.pp........uu...', '.k.........ukk..'],
    ['................', '................', '.......kkkkk....', '......krrrrrk...', '.....krrrrrrrk..', '.....krdsssksk..', '.....kdssssssk..', '......kdsssk....', '.....kbbbbk.....', '.....kncbbk.....', '.....scbbbk.....', '.....knnbbk.....', '.....ppuu.......', '....pp..uu......', '..ppp...uu......', '..k.....ukk.....'],
    ['.......kkkkk....', '......krrrrrk...', '.....krrrrrrrk..', '.....krdsssksk..', '.....kdssssssk..', '......kdsssk....', '.....kbbbbk.....', '.....kncbsk.....', '.....knbcbk.....', '.....knnbbk.....', '.....ppuuuu.....', '....pp....uu....', '...pp....uu.....', '.kkp.....kk.....', '................', '................'],
    ['................', '.......kkkkk....', '......krrrrrk...', '.....krrrrrrrk..', '.....krdsssksk..', '.....kdssssssk..', '......kdsssk....', '.....kbbbbk.....', '.....kncbsk.....', '.....knbcbk.....', '.....knnbbk.....', '....uu...pp.....', '...uu.....pp....', '..uu.......p....', '.uu........pp...', '.k.........pkk..'],
    ['................', '................', '.......kkkkk....', '......krrrrrk...', '.....krrrrrrrk..', '.....krdsssksk..', '.....kdssssssk..', '......kdsssk....', '.....kbbbbk.....', '.....kncbsk.....', '.....knbcbk.....', '.....knnbbk.....', '.....uupp.......', '....uu..pp......', '..uuu...pp......', '..k.....pkk.....'],
    ['.......kkkkk....', '......krrrrrk...', '.....krrrrrrrk..', '.....krdsssksk..', '.....kdssssssk..', '......kdsssk....', '.....kbbbbk.....', '.....kncbbk.....', '.....scbbbk.....', '.....knnbbk.....', '.....uupppp.....', '....uu....pp....', '...uu....pp.....', '.kku.....kk.....', '................', '................'],
  ]"
/>

::: tip 🔍 Zoom out
Watch the small 1× copy and drag the FPS slider. Runs are judged in motion at full speed: a pose
that looks awkward on its own (legs at odd angles, arms in strange spots) often reads perfectly
at 12 fps. Do not polish single frames before the cycle works in motion.
:::

## The four beats of a jump

A jump is not a cycle; it is a **sequence** with a beginning and an end. Break it into four
beats, the same beats you will use for attacks in the next lesson:

1. **Anticipation**: crouch down before going up. The body drops, the knees bend, the arms go
   back. It is the wind-up that tells the player (and the character) that a jump is coming.
2. **Action**: launch and rise. A stretched take-off frame, then the legs tuck. Big moves at
   first, because the character is fastest right after leaving the ground.
3. **Hang and fall**: at the top (the **apex**) the character barely moves, so hold that frame a
   little longer. Then the legs reach for the floor and the spacing grows again as it falls.
4. **Landing and recovery**: a squash (lower, wider, knees bent) absorbs the impact, then the
   body rises back to idle.

<PixelAnim
  title="Jump with anticipation and landing"
  caption="Crouch, stretch, rise, hang at the top, fall, squash on landing, recover. The holds do the timing."
  :fps="12"
  :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }"
  :frames="[
    { rows: ['................', '................', '................', '................', '................', '................', '................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kncbbk......', '....knsbbk......', '.....ppuu.......', '.....ppuu.......', '.....ppuu.......', '.....ppuu.......', '.....kkukk......'], hold: 4 },
    { rows: ['................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '...pp....uu.....', '..pp......uu....', '.kkk......ukk...'], hold: 3 },
    { rows: ['................', '................', '................', '................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '.....ppuu.......', '.....ppuu.......', '.....ppuu.......', '.....ppuu.......', '.....ppuu.......', '......kkkk......', '................', '................'], hold: 1 },
    { rows: ['................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '.....pp..uu.....', '......kk.kk.....', '................', '................', '................', '................', '................', '................', '................', '................', '................'], hold: 2 },
    { rows: ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kncbbk......', '....knsbbk......', '.....pp..uu.....', '......kk.kk.....', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................'], hold: 3 },
    { rows: ['................', '................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '....pp..uu......', '....pp..uu......', '....kk...kk.....', '................', '................', '................', '................', '................', '................', '................'], hold: 2 },
    { rows: ['................', '................', '................', '................', '................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '....pp..uu......', '....pp..uu......', '....kk...kk.....', '................', '................', '................', '................'], hold: 1 },
    { rows: ['................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '...pp....uu.....', '..pp......uu....', '.kkk......ukk...'], hold: 3 },
    { rows: ['................', '................', '................', '................', '................', '................', '................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kncbbk......', '....knsbbk......', '.....ppuu.......', '.....ppuu.......', '.....ppuu.......', '.....ppuu.......', '.....kkukk......'], hold: 4 },
  ]"
/>

Compare it with the same jump drawn without anticipation and landing:

<PixelAnim
  title="Jump without anticipation or landing"
  caption="Same height, no crouch, no squash, even timing. It floats up and pops back like a balloon."
  :fps="12"
  :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }"
  :frames="[
    { rows: ['................', '................', '................', '................', '................', '................', '................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kncbbk......', '....knsbbk......', '.....ppuu.......', '.....ppuu.......', '.....ppuu.......', '.....ppuu.......', '.....kkukk......'], hold: 4 },
    { rows: ['................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '.....pp..uu.....', '......kk.kk.....', '................', '................', '................', '................', '................', '................', '................', '................', '................'], hold: 2 },
    { rows: ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kncbbk......', '....knsbbk......', '.....pp..uu.....', '......kk.kk.....', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................'], hold: 2 },
    { rows: ['................', '................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '....pp..uu......', '....pp..uu......', '....kk...kk.....', '................', '................', '................', '................', '................', '................', '................'], hold: 2 },
    { rows: ['................', '................', '................', '................', '................', '................', '................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kncbbk......', '....knsbbk......', '.....ppuu.......', '.....ppuu.......', '.....ppuu.......', '.....ppuu.......', '.....kkukk......'], hold: 6 },
  ]"
/>

The heights are identical. The first one feels like a jump with weight; the second looks like
the character is pulled up on a string.

## Squash on landing

The landing squash is the single most effective frame you can add. It is the
**squash and stretch** principle from [Animation principles in pixels](/modules/08-animation/02-principles)
applied to a whole body: on impact the body gets shorter and wider, and the volume seems to
stay the same.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Landing straight into the idle pose: no weight, no impact." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '.....kkkkk......',
  '....krrrrrk.....',
  '...krrrrrrrk....',
  '...krdsssksk....',
  '...kdssssssk....',
  '....kdsssk......',
  '....kbbbbk......',
  '....kncbbk......',
  '....kncbbk......',
  '....knsbbk......',
  '.....ppuu.......',
  '.....ppuu.......',
  '.....ppuu.......',
  '.....ppuu.......',
  '.....kkukk......',
]" />
<PixelArt verdict="good" caption="Landing squash: knees bend, body drops two pixels, feet spread." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '.....kkkkk......',
  '....krrrrrk.....',
  '...krrrrrrrk....',
  '...krdsssksk....',
  '...kdssssssk....',
  '....kdsssk......',
  '....kbbbbk......',
  '....kncbbk......',
  '....knbcbk......',
  '....knnbsk......',
  '...pp....uu.....',
  '..pp......uu....',
  '.kkk......ukk...',
]" />
</div>

At this size, squash means: drop the head and torso one or two pixels, bend the knees outward,
spread the feet. Hold it for two or three ticks. A heavy character holds longer and squashes
more; a nimble one barely touches it and springs back up.

::: tip 🎮 In real games
In most games the **jump height is controlled by code**, not by the animation. The sprite
usually stays inside its frame and the game moves it. So artists often draw a jump as separate
small animations: *takeoff* (anticipation + launch), *rising*, *apex*, *falling* and *landing*.
The game picks the right one based on vertical speed. That also makes variable-height jumps
work for free.
:::

## Timing with holds

Frame-by-frame timing does most of the work in a jump. In the animation above every frame is
shown for a number of **ticks** (the `hold`), at 12 ticks per second:

| Beat | Frames | Ticks | Why |
| --- | --- | --- | --- |
| Crouch | 1 | 3 | Long enough to register, short enough to feel responsive |
| Launch stretch | 1 | 1 | A flash of speed |
| Rise | 1 | 2 | Fast |
| Apex | 1 | 3 | Hang time |
| Fall | 2 | 2 + 1 | Accelerating |
| Land squash | 1 | 3 | Weight |

::: warning Player-controlled jumps
For a jump the player triggers, keep the anticipation **very short** (1–3 ticks). A long
crouch feels like input lag. Long anticipation is for enemies and cutscenes, where it doubles as
a warning.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Keyframing a jump"
  :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }"
  :steps="[
    { label: 'Idle', rows: ['................', '................', '................', '................', '................', '................', '................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kncbbk......', '....knsbbk......', '.....ppuu.......', '.....ppuu.......', '.....ppuu.......', '.....ppuu.......', '.....kkukk......'], say: 'We start from the idle pose on the ground. The canvas is twenty four pixels tall so the character has room to rise.' },
    { label: 'Anticipation', rows: ['................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '...pp....uu.....', '..pp......uu....', '.kkk......ukk...'], say: 'Before going up, go down. The crouch drops the body two pixels and spreads the feet. This anticipation tells the player a jump is coming.' },
    { label: 'Launch stretch', rows: ['................', '................', '................', '................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '.....ppuu.......', '.....ppuu.......', '.....ppuu.......', '.....ppuu.......', '.....ppuu.......', '......kkkk......', '................', '................'], say: 'Launch: the body stretches tall, legs straight, toes pointed, already leaving the ground. Show it for just one tick.' },
    { label: 'Rise', rows: ['................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '.....pp..uu.....', '......kk.kk.....', '................', '................', '................', '................', '................', '................', '................', '................', '................'], say: 'Rising: the legs tuck up under the body. Big jumps in the first frames, because the character is fastest right after take off.' },
    { label: 'Apex', rows: ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kncbbk......', '....knsbbk......', '.....pp..uu.....', '......kk.kk.....', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................'], say: 'The apex is the top of the jump. Move only one pixel and hold this frame a little longer. This hang time makes jumps feel floaty and readable.' },
    { label: 'Fall', rows: ['................', '................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '....pp..uu......', '....pp..uu......', '....kk...kk.....', '................', '................', '................', '................', '................', '................', '................'], say: 'Falling: the legs reach down for the ground and the arms trail. Speed up again as it falls.' },
    { label: 'Faster fall', rows: ['................', '................', '................', '................', '................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '....pp..uu......', '....pp..uu......', '....kk...kk.....', '................', '................', '................', '................'], say: 'One more falling frame, now with a bigger gap. Spacing that grows means acceleration.' },
    { label: 'Landing squash', rows: ['................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '...pp....uu.....', '..pp......uu....', '.kkk......ukk...'], say: 'Landing: the body squashes into a crouch, two pixels lower, feet wide. Hold it so the weight lands.' },
    { label: 'Recover', rows: ['................', '................', '................', '................', '................', '................', '................', '................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kncbbk......', '....knsbbk......', '.....ppuu.......', '.....ppuu.......', '.....ppuu.......', '.....ppuu.......', '.....kkukk......'], say: 'Finally rise back to idle. Anticipation, action, landing, recovery: the same four beats you will use for attacks.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="Ja3JTNVwoas" title="Pixel Art Animation: From Walk to Run Cycles" author="Neon Dream Games" />

## Try it

Animate a hop for a simple character (a ball with feet, or a copy of your walk character) on a
16×24 canvas, so there is room above the head.

1. Frame 1: idle on the ground. Frame 2: anticipation crouch, 1–2 px lower.
2. Frame 3: stretched launch. Frames 4–5: rising and apex near the top.
3. Frames 6–7: falling, with bigger gaps. Frame 8: landing squash. Then back to idle.

Play it at 10–12 fps. Then remove the crouch and the squash frames and play again: feel the
difference.

<PixelEditor :width="16" :height="24" palette="craft16" id="m09-l02-hop" animate :fps="12" title="Your jump" />

## Common pitfalls

::: warning A run that is a fast walk
No airborne frame, no lean. Add a frame where both feet are off the ground and push the head a
pixel ahead of the hips.
:::

::: warning Even spacing in a jump
If the character moves the same distance every frame, the jump looks mechanical. Big gaps right
after takeoff and before landing, small gaps near the apex.
:::

::: warning Landing straight into idle
Without a squash the character has no weight. Even one squash frame held for two ticks is a
huge improvement.
:::

::: warning Stretching the art itself
Squash and stretch at low resolution means **changing the pose** (bent knees, spread feet,
tucked legs), not scaling the sprite. Scaling pixel art by non-whole amounts produces broken,
uneven pixels.
:::

## Quiz

<Quiz :questions="[
  { q: 'What frame makes a run different from a fast walk?', options: ['A frame with both arms up', 'A frame where no foot touches the ground', 'A frame with a bigger head', 'A frame with the character standing still'], answer: 1, explain: 'In a run the body is airborne for part of every stride.' },
  { q: 'What is the purpose of the crouch before a jump?', options: ['It saves frames', 'It is required by game engines', 'It is anticipation: it prepares and announces the action', 'It makes the jump higher in code'], answer: 2, explain: 'Anticipation winds up the motion so the jump reads clearly and feels powerful.' },
  { q: 'Which frame is usually held longest in the air?', options: ['The apex', 'The launch stretch', 'The first falling frame', 'None, all are equal'], answer: 0, explain: 'The character is slowest at the top, so holding the apex creates readable hang time.' },
  { q: 'For a jump the player triggers, the anticipation should be...', options: ['As long as possible for drama', 'Skipped entirely, always', 'Very short, about 1 to 3 ticks, to avoid feeling like input lag', 'Played after the landing'], answer: 2, explain: 'Players expect instant response; keep a tiny crouch so the weight is there without lag.' },
]" />

## Key takeaways

- A run = walk structure + **forward lean**, **pumping bent arms** and an **airborne frame**.
- A jump has four beats: **anticipation, action, hang/fall, landing/recovery**.
- Spacing tells speed: big moves after takeoff and before landing, tiny moves at the **apex**.
- The **landing squash** gives weight; at low res it means a lower, wider pose, not scaling.
- Timing lives in the **holds**; keep player-triggered anticipation short.
