# The walk cycle

> After this lesson you can break a walk into its four key poses, build a looping 4- or 8-frame
> cycle with a head bob and opposite arm swing, and judge whether it reads at game speed.

## Why it matters

Walking is the animation players see more than any other. Your character walks to the first
door, walks between every fight, walks back to the shop. If the walk is stiff, floaty or
confusing, players feel it hundreds of times per session, even if they cannot say why.

The good news: a walk is a solved problem. Animators have broken it into a handful of poses that
repeat, and those poses work at 16×16 pixels just as well as in a feature film. Once you know
them, you are not guessing frame by frame anymore; you are filling in a recipe.

Here is the character we will use in this module, an original little adventurer called Pip,
walking in place at 16×16 pixels:

<PixelAnim
  title="Pip walking (8 frames)"
  caption="An original 16×16 walk cycle: contact, down, passing, up, then the same four with the other leg."
  :fps="10"
  :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }"
  :frames="[
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '....pp..uu......', '...pp....uu.....', '...p......u.....', '..pp......uu....', '..kk......ukk...'],
    ['................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '.....pp.uu......', '....pp...uu.....', '....p....uu.....', '...kk....ukk....'],
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kncbbk......', '....knsbbk......', '.....ppuu.......', '....pp.uu.......', '...pp..uu.......', '..kk...uu.......', '.......ukk......'],
    ['.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '.....uupp.......', '.....uu.pp......', '....uu...pp.....', '....uu...pkk....', '...uu...........', '...kk...........'],
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '....uu..pp......', '...uu....pp.....', '...u......p.....', '..uu......pp....', '..kk......pkk...'],
    ['................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '.....uu.pp......', '....uu...pp.....', '....u....pp.....', '...kk....pkk....'],
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kncbbk......', '....knsbbk......', '.....uupp.......', '....uu.pp.......', '...uu..pp.......', '..kk...pp.......', '.......pkk......'],
    ['.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '.....ppuu.......', '.....pp.uu......', '....pp...uu.....', '....pp...ukk....', '...pp...........', '...kk...........'],
  ]"
/>

## A walk is controlled falling

Try this: stand up and walk slowly across the room. Notice that each step starts with you
leaning forward and almost falling, then catching yourself with the front foot. Your body rises
when one leg is straight under you, and drops when your weight lands on the bent front leg. That
up-and-down rhythm is what makes a walk look heavy and alive.

Animators describe one **step** (one foot moving forward) with four poses. Two steps make a full
**cycle** that loops forever.

<div class="pixel-row">
<PixelArt caption="Contact: both feet touch the ground, the stride is widest." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
  '................',
  '.....kkkkk......',
  '....krrrrrk.....',
  '...krrrrrrrk....',
  '...krdsssksk....',
  '...kdssssssk....',
  '....kdsssk......',
  '....kbbbbk......',
  '....kncbbk......',
  '....kcbbbk......',
  '....snnbbk......',
  '....pp..uu......',
  '...pp....uu.....',
  '...p......u.....',
  '..pp......uu....',
  '..kk......ukk...',
]" />
<PixelArt caption="Down: the front leg takes the weight; the body drops one pixel." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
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
  '....kcbbbk......',
  '....snnbbk......',
  '.....pp.uu......',
  '....pp...uu.....',
  '....p....uu.....',
  '...kk....ukk....',
]" />
<PixelArt caption="Passing: the free leg swings past the support leg." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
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
  '....pp.uu.......',
  '...pp..uu.......',
  '..kk...uu.......',
  '.......ukk......',
]" />
<PixelArt caption="Up: the back leg pushes off; the body rises one pixel." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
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
  '.....uupp.......',
  '.....uu.pp......',
  '....uu...pp.....',
  '....uu...pkk....',
  '...uu...........',
  '...kk...........',
]" />
</div>

| Pose | What the legs do | Body height |
| --- | --- | --- |
| **Contact** | Both feet on the ground, widest stride, front heel just landing | Middle |
| **Down** | Front leg bends and takes the weight, back foot peels off | Lowest (−1 px) |
| **Passing** | Support leg straight under the body, free leg swings past it | Middle |
| **Up** | Support leg pushes off from the toe, free leg reaches forward | Highest (+1 px) |

Then the same four poses repeat with the other leg in front. That second half costs you almost
nothing: same shapes, swapped colors.

::: tip 🖌️ Studio tip
Draw the **contact** pose first, then **passing**. Those two are the "keys" that define the
stride; down and up are in-betweens that add weight. If you only have time for four frames, use
contact, passing, contact (other leg), passing (other leg).
:::

## Reading the legs: near and far

At 16×16 the two legs are only a few pixels apart. If they share a color, a walking character
turns into a pair of scissors and nobody can tell which leg is in front. The fix is the same one
you used for depth in [Light & Shading](/modules/04-shading/): the **far leg and far arm get a
darker color**, the near ones stay lighter.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Both legs the same color, arms glued to the body: you cannot tell which leg is in front." :colors="{ k: '#1a1423', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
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
  '....uu..uu......',
  '...uu....uu.....',
  '...u......u.....',
  '..uu......uu....',
  '..kk......ukk...',
]" />
<PixelArt verdict="good" caption="Far leg and far arm darker, arms swing opposite to the legs: the pose reads instantly." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
  '................',
  '.....kkkkk......',
  '....krrrrrk.....',
  '...krrrrrrrk....',
  '...krdsssksk....',
  '...kdssssssk....',
  '....kdsssk......',
  '....kbbbbk......',
  '....kncbbk......',
  '....kcbbbk......',
  '....snnbbk......',
  '....pp..uu......',
  '...pp....uu.....',
  '...p......u.....',
  '..pp......uu....',
  '..kk......ukk...',
]" />
</div>

The second thing to notice in the good example: the **arms swing opposite to the legs**. When the
near leg is forward, the near arm is back. This counter-swing balances the body in real life,
and in pixel art it adds a second rhythm that makes the motion read even when the legs are tiny.
At this size an arm is just three pixels (two for the sleeve, one for the hand), and moving the
hand two pixels forward or back is plenty.

## The head bob: one pixel that sells the weight

Compare these two versions of the same eight frames. The legs and arms are identical. The only
difference is that the right one moves the whole upper body down one pixel on the down poses and
up one pixel on the up poses.

<div class="pixel-row">
<PixelAnim
  title="8-frame walk with head bob"
  caption="Eight frames: down and up poses add weight and a one-pixel head bob."
  :fps="10"
  :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }"
  :frames="[
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '....pp..uu......', '...pp....uu.....', '...p......u.....', '..pp......uu....', '..kk......ukk...'],
    ['................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '.....pp.uu......', '....pp...uu.....', '....p....uu.....', '...kk....ukk....'],
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kncbbk......', '....knsbbk......', '.....ppuu.......', '....pp.uu.......', '...pp..uu.......', '..kk...uu.......', '.......ukk......'],
    ['.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '.....uupp.......', '.....uu.pp......', '....uu...pp.....', '....uu...pkk....', '...uu...........', '...kk...........'],
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '....uu..pp......', '...uu....pp.....', '...u......p.....', '..uu......pp....', '..kk......pkk...'],
    ['................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '.....uu.pp......', '....uu...pp.....', '....u....pp.....', '...kk....pkk....'],
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kncbbk......', '....knsbbk......', '.....uupp.......', '....uu.pp.......', '...uu..pp.......', '..kk...pp.......', '.......pkk......'],
    ['.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '.....ppuu.......', '.....pp.uu......', '....pp...uu.....', '....pp...ukk....', '...pp...........', '...kk...........'],
  ]"
/>
<PixelAnim
  title="8-frame walk without bob"
  caption="Same legs, but the body never moves up or down. It glides like it is on a rail."
  :fps="10"
  :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }"
  :frames="[
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '....pp..uu......', '...pp....uu.....', '...p......u.....', '..pp......uu....', '..kk......ukk...'],
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '................', '.....pp.uu......', '....pp...uu.....', '....p....uu.....', '...kk....ukk....'],
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kncbbk......', '....knsbbk......', '.....ppuu.......', '....pp.uu.......', '...pp..uu.......', '..kk...uu.......', '.......ukk......'],
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '.....uu.pp......', '....uu...pp.....', '....uu...pkk....', '...uu...........', '...kk...........'],
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '....uu..pp......', '...uu....pp.....', '...u......p.....', '..uu......pp....', '..kk......pkk...'],
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '................', '.....uu.pp......', '....uu...pp.....', '....u....pp.....', '...kk....pkk....'],
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kncbbk......', '....knsbbk......', '.....uupp.......', '....uu.pp.......', '...uu..pp.......', '..kk...pp.......', '.......pkk......'],
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '.....pp.uu......', '....pp...uu.....', '....pp...ukk....', '...pp...........', '...kk...........'],
  ]"
/>
</div>

The version without the bob glides as if it were mounted on a rail. The bobbing version has
weight: you can feel each foot land. Note the rhythm: the head goes level, down, level, up,
**twice per cycle**, once per step. If your bob happens only once per cycle, one of the poses is
in the wrong place.

::: warning Do not overdo it
At 16 px tall, a 1-pixel bob is a 6% change in height. A 2-pixel bob looks like hopping. Save
bigger bobs for heavy or cartoony characters, and remember that the head, torso and arms all move
together: moving only the head makes the neck stretch.
:::

## 4, 6 or 8 frames?

How many frames you need depends on how big the character is on screen and how much attention
it gets.

| Frames | Poses | Good for |
| --- | --- | --- |
| **4** | contact, passing ×2 | Tiny sprites (8–16 px), NPCs, crowds, retro look |
| **6** | contact, down, passing ×2 (or contact, passing, up ×2) | Most 16–24 px heroes |
| **8** | contact, down, passing, up ×2 | Main characters 24 px and up, smooth modern look |

<PixelAnim
  title="4-frame walk: contact and passing only"
  caption="Four frames: the minimum that still reads as walking. Fine for small or background characters."
  :fps="6"
  :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }"
  :frames="[
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '....pp..uu......', '...pp....uu.....', '...p......u.....', '..pp......uu....', '..kk......ukk...'],
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kncbbk......', '....knsbbk......', '.....ppuu.......', '....pp.uu.......', '...pp..uu.......', '..kk...uu.......', '.......ukk......'],
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '....uu..pp......', '...uu....pp.....', '...u......p.....', '..uu......pp....', '..kk......pkk...'],
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kncbbk......', '....knsbbk......', '.....uupp.......', '....uu.pp.......', '...uu..pp.......', '..kk...pp.......', '.......pkk......'],
  ]"
/>

Four frames read surprisingly well at small sizes, especially at a slower frame rate (about 6
fps). Eight frames look smoother but need a faster rate (10–12 fps) or the walk feels like slow
motion. The total time for one cycle (two steps) is usually around **0.7 to 1 second**: 8 frames
at 10 fps is 0.8 s. Keep that number in mind and choose frame count and fps together, as you
learned in [Frames, timing & frame rate](/modules/08-animation/01-frames-timing).

::: tip 🎮 In real games
Most side-scrolling games animate the walk **in place** (the sprite never moves inside its
frame) and let the game code slide the sprite across the level. Match the two: if the feet slide
over the ground, change the movement speed in the game or the stride length in the art until
the planted foot stays still for a frame or two.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Building the four key poses of a walk"
  :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }"
  :steps="[
    { label: 'A 2 by 2 sprite sheet', rows: ['................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................'], say: 'We plan four poses on one sheet, each sixteen by sixteen pixels. Top left is contact, top right is down, bottom left is passing and bottom right is up.' },
    { label: 'Contact: legs first', rows: ['................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '....pp..uu......................', '...pp....uu.....................', '...p......u.....................', '..pp......uu....................', '..kk......ukk...................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................'], say: 'Always start a walk with the legs. In contact both feet touch the ground and the stride is at its widest. The far leg is darker so it sits behind.' },
    { label: 'Contact: body on top', rows: ['................................', '.....kkkkk......................', '....krrrrrk.....................', '...krrrrrrrk....................', '...krdsssksk....................', '...kdssssssk....................', '....kdsssk......................', '....kbbbbk......................', '....kncbbk......................', '....kcbbbk......................', '....snnbbk......................', '....pp..uu......................', '...pp....uu.....................', '...p......u.....................', '..pp......uu....................', '..kk......ukk...................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................'], say: 'Now the body and head go on top. The near arm swings back while the near leg is forward. Arms always move opposite to the legs.' },
    { label: 'Down', rows: ['................................', '.....kkkkk......................', '....krrrrrk..........kkkkk......', '...krrrrrrrk........krrrrrk.....', '...krdsssksk.......krrrrrrrk....', '...kdssssssk.......krdsssksk....', '....kdsssk.........kdssssssk....', '....kbbbbk..........kdsssk......', '....kncbbk..........kbbbbk......', '....kcbbbk..........kncbbk......', '....snnbbk..........kcbbbk......', '....pp..uu..........snnbbk......', '...pp....uu..........pp.uu......', '...p......u.........pp...uu.....', '..pp......uu........p....uu.....', '..kk......ukk......kk....ukk....', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................', '................................'], say: 'In the down pose the front leg bends to take the weight. The whole upper body drops by one pixel. That single pixel is the head bob.' },
    { label: 'Passing', rows: ['................................', '.....kkkkk......................', '....krrrrrk..........kkkkk......', '...krrrrrrrk........krrrrrk.....', '...krdsssksk.......krrrrrrrk....', '...kdssssssk.......krdsssksk....', '....kdsssk.........kdssssssk....', '....kbbbbk..........kdsssk......', '....kncbbk..........kbbbbk......', '....kcbbbk..........kncbbk......', '....snnbbk..........kcbbbk......', '....pp..uu..........snnbbk......', '...pp....uu..........pp.uu......', '...p......u.........pp...uu.....', '..pp......uu........p....uu.....', '..kk......ukk......kk....ukk....', '................................', '.....kkkkk......................', '....krrrrrk.....................', '...krrrrrrrk....................', '...krdsssksk....................', '...kdssssssk....................', '....kdsssk......................', '....kbbbbk......................', '....kncbbk......................', '....kncbbk......................', '....knsbbk......................', '.....ppuu.......................', '....pp.uu.......................', '...pp..uu.......................', '..kk...uu.......................', '.......ukk......................'], say: 'Passing: the support leg is straight under the body and the free leg swings past it with a lifted foot. Arms hang near the middle.' },
    { label: 'Up', rows: ['................................', '.....kkkkk......................', '....krrrrrk..........kkkkk......', '...krrrrrrrk........krrrrrk.....', '...krdsssksk.......krrrrrrrk....', '...kdssssssk.......krdsssksk....', '....kdsssk.........kdssssssk....', '....kbbbbk..........kdsssk......', '....kncbbk..........kbbbbk......', '....kcbbbk..........kncbbk......', '....snnbbk..........kcbbbk......', '....pp..uu..........snnbbk......', '...pp....uu..........pp.uu......', '...p......u.........pp...uu.....', '..pp......uu........p....uu.....', '..kk......ukk......kk....ukk....', '.....................kkkkk......', '.....kkkkk..........krrrrrk.....', '....krrrrrk........krrrrrrrk....', '...krrrrrrrk.......krdsssksk....', '...krdsssksk.......kdssssssk....', '...kdssssssk........kdsssk......', '....kdsssk..........kbbbbk......', '....kbbbbk..........kncbbk......', '....kncbbk..........knbcbk......', '....kncbbk..........knnbsk......', '....knsbbk...........uupp.......', '.....ppuu............uu.pp......', '....pp.uu...........uu...pp.....', '...pp..uu...........uu...pkk....', '..kk...uu..........uu...........', '.......ukk.........kk...........'], say: 'Up: the support leg pushes off from the toe and the body rises one pixel above the contact height. The free leg reaches forward.' },
    { label: 'Second half for free', say: 'The second half of the cycle is the same four poses with the legs and arms swapped. Swap which leg is dark and which arm is in front, and you have eight frames.' },
    { label: 'Check the rhythm', say: 'Play it back. Head height goes level, down, level, up, twice per cycle. If the bob happens once per cycle instead of twice, a pose is in the wrong place.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="7T6yOk5n-zk" title="Easy Pixel Art Walk Cycle Tutorial" author="Saultoons" />

Watch for the order in which the poses are drawn: keys first, in-betweens second.

## Try it

Make a 4-frame walk for a simple 16×16 character (a blob with two stick legs is fine). Use the
animation controls in the editor and turn on onion skinning.

1. Frame 1: contact, near leg forward, far leg back (darker).
2. Frame 2: passing, near leg straight under the body, far leg lifted.
3. Frames 3 and 4: copy frames 1 and 2 and swap which leg is forward.
4. Add a 1-pixel bob to the passing frames, or to an extra down frame if you go for 6 frames.

Play it at 6 fps, then 10 fps. Which feels right for your character?

<PixelEditor :width="16" :height="16" palette="craft16" id="m09-l01-walk" animate :fps="6" title="Your 4-frame walk" />

## Common pitfalls

::: warning Scissor legs
Both legs the same color, moving symmetrically, no knee bend. Give the far leg a darker color and
make the passing pose clearly different from contact: one leg straight, one lifted.
:::

::: warning Arms and legs swinging together
If the near arm goes forward with the near leg, the walk looks robotic (try it yourself, it
feels wrong). Arms counter the legs.
:::

::: warning Sliding feet
In a looping cycle the foot on the ground should move backward at a steady speed, like a
treadmill. If the planted foot jumps around between frames, the character looks like it is
skating. Check one foot through the whole cycle with onion skin.
:::

::: warning Bob on the wrong frames
The lowest point is the **down** pose right after contact, not the contact itself, and the
highest point is the up pose. Swapping them makes the character bounce on its heels.
:::

## Quiz

<Quiz :questions="[
  { q: 'In which pose are both feet on the ground with the widest stride?', options: ['Passing', 'Up', 'Contact', 'Down'], answer: 2, explain: 'Contact is the moment the front heel lands while the back foot is still down: the widest stride.' },
  { q: 'Where is the body lowest in a walk cycle?', options: ['In the down pose, right after contact', 'In the passing pose', 'In the up pose', 'It never changes height'], answer: 0, explain: 'The front leg bends to absorb the weight just after contact, so the body dips one pixel there.' },
  { q: 'How do the arms move relative to the legs?', options: ['Same side forward together', 'Opposite: near leg forward means near arm back', 'They should stay still at 16 px', 'Only the far arm moves'], answer: 1, explain: 'The counter-swing balances the body and adds a readable second rhythm.' },
  { q: 'How many times does the head bob (down and up) in one full 8-frame cycle?', options: ['Once', 'Four times', 'Never', 'Twice, once per step'], answer: 3, explain: 'A cycle has two steps, and each step has one down and one up.' },
  { q: 'Why is the far leg drawn darker?', options: ['So the viewer can tell which leg is in front', 'To save colors', 'Because it is in shadow from the sun', 'Engines require it'], answer: 0, explain: 'Value separation tells near from far, so the legs do not merge into scissors.' },
]" />

## Key takeaways

- A walk step is **contact → down → passing → up**; a cycle is two steps with the legs swapped.
- Draw **contact and passing** first; they are the keys. Down and up add weight.
- **Far limbs darker**, near limbs lighter, and **arms swing opposite** to the legs.
- A **1-pixel head bob**, twice per cycle, turns gliding into walking.
- Pick frames and fps together: 4 frames at ~6 fps for tiny sprites, 8 frames at ~10 fps for heroes.
