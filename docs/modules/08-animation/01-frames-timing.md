# Frames, timing & frame rate

> After this lesson you can choose a frame rate, give each frame its own duration (hold), and
> explain why the same drawings can feel smooth, snappy, lazy or nervous depending on timing alone.

## Why it matters

You draw four frames of a character blinking, press play, and it looks like the character is having
a seizure. You did nothing wrong with the drawings. The problem is **timing**: every frame was shown
for the same length of time.

Animation is an illusion made of still images shown one after another. *What* you draw (the
**poses**) is only half of it. *How long* each drawing stays on screen (the **timing**) and *how far*
things move between drawings (the **spacing**) decide whether motion feels heavy or light, calm or
frantic. Pixel art animation has very few frames, so each one's duration matters enormously. Good
pixel animators often spend more time adjusting durations than drawing.

## Frames and frame rate

A **frame** is one still image. **Frame rate** is how many images are shown per second, measured
in **fps** (frames per second).

| Frame rate | Where you see it | Feel |
| --- | --- | --- |
| 4–6 fps | Simple pixel loops, retro idles, blinking icons | Choppy, deliberate, very "pixel" |
| 8–12 fps | Most pixel art sprites and loops | The sweet spot: readable and smooth enough |
| 24 fps | Film and traditional animation (often drawn "on twos", see below) | Smooth |
| 60 fps | The game engine's refresh rate | The *engine* runs here; sprites usually change less often |

Here are the same seven drawings played at 4 fps and at 12 fps. Use the FPS slider under each
animation to try other speeds.

<div class="pixel-row">
<PixelAnim title="7 frames at 4 fps" caption="Slow and steppy. Each position is clearly visible." :fps="4" :colors="{ k: '#1a1423', r: '#c83f49', d: '#7a2e3a', w: '#f4f1e8' }" :frames="[
    ['.kk.............', 'kwrk............', 'krdk............', '.kk.............'],
    ['...kk...........', '..kwrk..........', '..krdk..........', '...kk...........'],
    ['.....kk.........', '....kwrk........', '....krdk........', '.....kk.........'],
    ['.......kk.......', '......kwrk......', '......krdk......', '.......kk.......'],
    ['.........kk.....', '........kwrk....', '........krdk....', '.........kk.....'],
    ['...........kk...', '..........kwrk..', '..........krdk..', '...........kk...'],
    ['.............kk.', '............kwrk', '............krdk', '.............kk.'],
  ]" />
<PixelAnim title="Same 7 frames at 12 fps" caption="Three times faster. The motion now reads as one smooth slide." :fps="12" :colors="{ k: '#1a1423', r: '#c83f49', d: '#7a2e3a', w: '#f4f1e8' }" :frames="[
    ['.kk.............', 'kwrk............', 'krdk............', '.kk.............'],
    ['...kk...........', '..kwrk..........', '..krdk..........', '...kk...........'],
    ['.....kk.........', '....kwrk........', '....krdk........', '.....kk.........'],
    ['.......kk.......', '......kwrk......', '......krdk......', '.......kk.......'],
    ['.........kk.....', '........kwrk....', '........krdk....', '.........kk.....'],
    ['...........kk...', '..........kwrk..', '..........krdk..', '...........kk...'],
    ['.............kk.', '............kwrk', '............krdk', '.............kk.'],
  ]" />
</div>

Faster is not automatically better. More fps for the same motion means **more drawings**, and each
drawing at pixel scale can only move whole pixels. A small sprite moving 2 pixels in 12 frames has
nothing to draw in most of those frames. Pick the slowest frame rate that still reads.

::: tip 🖌️ Studio tip
In Aseprite and LibreSprite you set the duration of each frame in milliseconds (right-click a frame,
*Frame Properties*). Pixelorama has an FPS setting plus per-frame duration. The in-browser
`PixelEditor` has a single FPS slider; to hold a frame longer, duplicate it.
:::

## Ticks and holds: frames don't all last the same

Here is the key idea of this lesson. In a game, a sprite rarely shows every drawing for the same
time. Instead, you think in **ticks**: a fixed small unit of time (for example 1/12 of a second),
and each drawing is **held** for a number of ticks.

- A drawing held for **1 tick** flashes by: good for fast in-between positions.
- A drawing held for **6 to 12 ticks** is a pose the eye can read: good for key poses, impacts and
  rests.
- A drawing held for **24 ticks or more** is a resting state, like open eyes before a blink.

The animations in this course write this as `{ rows, hold }`. A hold of 3 means "show this drawing for
three ticks". Compare these blinks: same four drawings, different holds.

<div class="pixel-row">
<PixelAnim title="Every frame 1 tick" caption="Evenly timed: a constant flutter. Nobody blinks like this." :fps="12" :colors="{ k: '#1a1423', G: '#2e5c4b', g: '#4d9b54', L: '#a7d468' }" :frames="[
    { rows: ['...kkkk...', '.kkggggkk.', 'kLLggggggk', 'kgkkggkkgk', 'kgkkggkkgk', 'kgkkggkkgk', 'kggggggggk', 'kGggggggGk', '.kkkkkkkk.'], hold: 1 },
    { rows: ['...kkkk...', '.kkggggkk.', 'kLLggggggk', 'kggggggggk', 'kgkkggkkgk', 'kgkkggkkgk', 'kggggggggk', 'kGggggggGk', '.kkkkkkkk.'], hold: 1 },
    { rows: ['...kkkk...', '.kkggggkk.', 'kLLggggggk', 'kggggggggk', 'kggggggggk', 'kgkkggkkgk', 'kggggggggk', 'kGggggggGk', '.kkkkkkkk.'], hold: 1 },
    { rows: ['...kkkk...', '.kkggggkk.', 'kLLggggggk', 'kggggggggk', 'kgkkggkkgk', 'kgkkggkkgk', 'kggggggggk', 'kGggggggGk', '.kkkkkkkk.'], hold: 1 },
  ]" />
<PixelAnim title="Open eyes held 24 ticks" caption="Open for two seconds, then a quick blink. Exactly the same drawings." :fps="12" :colors="{ k: '#1a1423', G: '#2e5c4b', g: '#4d9b54', L: '#a7d468' }" :frames="[
    { rows: ['...kkkk...', '.kkggggkk.', 'kLLggggggk', 'kgkkggkkgk', 'kgkkggkkgk', 'kgkkggkkgk', 'kggggggggk', 'kGggggggGk', '.kkkkkkkk.'], hold: 24 },
    { rows: ['...kkkk...', '.kkggggkk.', 'kLLggggggk', 'kggggggggk', 'kgkkggkkgk', 'kgkkggkkgk', 'kggggggggk', 'kGggggggGk', '.kkkkkkkk.'], hold: 1 },
    { rows: ['...kkkk...', '.kkggggkk.', 'kLLggggggk', 'kggggggggk', 'kggggggggk', 'kgkkggkkgk', 'kggggggggk', 'kGggggggGk', '.kkkkkkkk.'], hold: 2 },
    { rows: ['...kkkk...', '.kkggggkk.', 'kLLggggggk', 'kggggggggk', 'kgkkggkkgk', 'kgkkggkkgk', 'kggggggggk', 'kGggggggGk', '.kkkkkkkk.'], hold: 1 },
  ]" />
</div>

::: tip 🔍 Zoom out
Tick **Frame strip** under an animation to see the frames side by side. A good animation often looks
boring as a strip: a few repeated or near-identical drawings. The life is in the timing, which a
strip cannot show.
:::

## Smooth vs snappy

Timing also sets the **personality** of a motion. Imagine moving a block from left to right.

- **Smooth**: evenly spaced positions, each held the same short time. It floats. Good for
  machinery, gliding, water, floating platforms.
- **Snappy**: the block **holds** in one pose, **zips** to the next pose in one or two quick frames,
  and **holds** again. Good for characters, attacks, UI, anything with energy or intention.

<div class="pixel-row">
<PixelAnim title="Smooth: even spacing" caption="Six positions, each held 2 ticks. Calm and mechanical." :fps="12" :colors="{ k: '#1a1423', r: '#c83f49', d: '#7a2e3a', w: '#f4f1e8' }" :frames="[
    { rows: ['.kk.............', 'kwrk............', 'krdk............', '.kk.............'], hold: 2 },
    { rows: ['.....kk.........', '....kwrk........', '....krdk........', '.....kk.........'], hold: 2 },
    { rows: ['.........kk.....', '........kwrk....', '........krdk....', '.........kk.....'], hold: 2 },
    { rows: ['.............kk.', '............kwrk', '............krdk', '.............kk.'], hold: 2 },
    { rows: ['.........kk.....', '........kwrk....', '........krdk....', '.........kk.....'], hold: 2 },
    { rows: ['.....kk.........', '....kwrk........', '....krdk........', '.....kk.........'], hold: 2 },
  ]" />
<PixelAnim title="Snappy: hold, zip, hold" caption="Two long holds and two 1-tick in-betweens. Fewer drawings, much more energy." :fps="12" :colors="{ k: '#1a1423', r: '#c83f49', d: '#7a2e3a', w: '#f4f1e8' }" :frames="[
    { rows: ['.kk.............', 'kwrk............', 'krdk............', '.kk.............'], hold: 8 },
    { rows: ['.........kk.....', '........kwrk....', '........krdk....', '.........kk.....'], hold: 1 },
    { rows: ['.............kk.', '............kwrk', '............krdk', '.............kk.'], hold: 8 },
    { rows: ['.....kk.........', '....kwrk........', '....krdk........', '.....kk.........'], hold: 1 },
  ]" />
</div>

The snappy version uses **four** drawings instead of six and still feels faster and more alive. This
is one of the biggest secrets of pixel animation: **fewer drawings, held longer, with fast
transitions**. Many great game sprites have attacks made of just three or four frames: a long
anticipation pose, a one-tick smear, and a long hold on the impact pose.

::: tip 🎮 In real games
Players need to *read* what a character is doing, often in a fraction of a second. That is why game
animation favors clear held poses and very short transitions. A long, smooth wind-up looks pretty but
makes controls feel sluggish; a held pose plus a snap feels responsive.
:::

## On ones and on twos

Traditional animators describe timing with "ones" and "twos":

- **On ones**: a new drawing every tick. Smoothest, most work.
- **On twos**: each drawing held for 2 ticks. Half the drawings, slightly choppier, and often
  *better looking* because each pose has time to register.
- **On threes and fours**: even fewer drawings; stylized and steppy.

You can mix them in one animation: fast actions on ones, slower moments on twos or longer holds.

<div class="pixel-row">
<PixelAnim title="On ones: 8 drawings" caption="A new drawing every tick at 12 fps." :fps="12" :colors="{ k: '#1a1423', r: '#c83f49', d: '#7a2e3a', w: '#f4f1e8', u: '#6b4e71' }" :frames="[
    ['..kk..', '.kwrk.', '.krdk.', '..kk..', '......', '......', '......', '......', '......', '......', '......', '......', 'uuuuuu'],
    ['......', '..kk..', '.kwrk.', '.krdk.', '..kk..', '......', '......', '......', '......', '......', '......', '......', 'uuuuuu'],
    ['......', '......', '......', '..kk..', '.kwrk.', '.krdk.', '..kk..', '......', '......', '......', '......', '......', 'uuuuuu'],
    ['......', '......', '......', '......', '......', '..kk..', '.kwrk.', '.krdk.', '..kk..', '......', '......', '......', 'uuuuuu'],
    ['......', '......', '......', '......', '......', '......', '......', '......', '..kk..', '.kwrk.', '.krdk.', '..kk..', 'uuuuuu'],
    ['......', '......', '......', '......', '......', '..kk..', '.kwrk.', '.krdk.', '..kk..', '......', '......', '......', 'uuuuuu'],
    ['......', '......', '......', '..kk..', '.kwrk.', '.krdk.', '..kk..', '......', '......', '......', '......', '......', 'uuuuuu'],
    ['......', '..kk..', '.kwrk.', '.krdk.', '..kk..', '......', '......', '......', '......', '......', '......', '......', 'uuuuuu'],
  ]" />
<PixelAnim title="On twos: 4 drawings" caption="Every other drawing, each held 2 ticks. Same total length, half the work." :fps="12" :colors="{ k: '#1a1423', r: '#c83f49', d: '#7a2e3a', w: '#f4f1e8', u: '#6b4e71' }" :frames="[
    { rows: ['..kk..', '.kwrk.', '.krdk.', '..kk..', '......', '......', '......', '......', '......', '......', '......', '......', 'uuuuuu'], hold: 2 },
    { rows: ['......', '......', '......', '..kk..', '.kwrk.', '.krdk.', '..kk..', '......', '......', '......', '......', '......', 'uuuuuu'], hold: 2 },
    { rows: ['......', '......', '......', '......', '......', '......', '......', '......', '..kk..', '.kwrk.', '.krdk.', '..kk..', 'uuuuuu'], hold: 2 },
    { rows: ['......', '......', '......', '..kk..', '.kwrk.', '.krdk.', '..kk..', '......', '......', '......', '......', '......', 'uuuuuu'], hold: 2 },
  ]" />
</div>

At pixel scale, twos are often the better choice: with only a few pixels of travel, drawings on ones
tend to move by one pixel at a time and look like they are crawling.

## Spacing: how far between drawings

Timing is *how long*; **spacing** is *how far*. Spacing is what makes things speed up and slow down:

- **Close spacing** (small moves between drawings) = slow.
- **Wide spacing** (big jumps) = fast.

Look at the falling ball above: it moves 1 pixel, then 2, then 2, then 3. It accelerates as it
falls, the way gravity works. You will use spacing a lot in the next lesson, where it becomes
**ease in and ease out**.

## Planning timing with a chart

Before you draw, it helps to write a tiny **timing chart**: the list of drawings and how many ticks
each one is held. For the blink above:

| Drawing | Pose | Hold (ticks at 12 fps) | Time |
| --- | --- | --- | --- |
| 1 | Eyes open | 24 | 2.0 s |
| 2 | Half closed | 1 | 0.08 s |
| 3 | Closed | 2 | 0.17 s |
| 4 | Half open (reuse 2) | 1 | 0.08 s |

Writing it down forces you to decide where the **holds** are, which is where the character's
personality lives.

## ▶ Walkthrough

<PixelPlayer
  title="Four drawings of a blink"
  :colors="{ k: '#1a1423', G: '#2e5c4b', g: '#4d9b54', L: '#a7d468' }"
  :steps="[
    { label: 'Frame 1: eyes open', rows: ['...kkkk...', '.kkggggkk.', 'kLLggggggk', 'kgkkggkkgk', 'kgkkggkkgk', 'kgkkggkkgk', 'kggggggggk', 'kGggggggGk', '.kkkkkkkk.'], say: 'Frame one is the resting pose: a slime with its eyes open. This is the drawing the player will see most of the time.' },
    { label: 'Frame 2: half closed', rows: ['...kkkk...', '.kkggggkk.', 'kLLggggggk', 'kggggggggk', 'kgkkggkkgk', 'kgkkggkkgk', 'kggggggggk', 'kGggggggGk', '.kkkkkkkk.'], say: 'Frame two: the top row of each eye disappears. The lids are coming down. Only the changed pixels are highlighted, and there are just four of them.' },
    { label: 'Frame 3: closed', rows: ['...kkkk...', '.kkggggkk.', 'kLLggggggk', 'kggggggggk', 'kggggggggk', 'kgkkggkkgk', 'kggggggggk', 'kGggggggGk', '.kkkkkkkk.'], say: 'Frame three: only the bottom row of each eye is left, which reads as closed eyes. That is the extreme of the blink.' },
    { label: 'Frame 4: half open', rows: ['...kkkk...', '.kkggggkk.', 'kLLggggggk', 'kggggggggk', 'kgkkggkkgk', 'kgkkggkkgk', 'kggggggggk', 'kGggggggGk', '.kkkkkkkk.'], say: 'Frame four reuses frame two. Reusing drawings is normal in animation and saves a lot of work.' },
    { label: 'Back to frame 1', rows: ['...kkkk...', '.kkggggkk.', 'kLLggggggk', 'kgkkggkkgk', 'kgkkggkkgk', 'kgkkggkkgk', 'kggggggggk', 'kGggggggGk', '.kkkkkkkk.'], say: 'Then the loop starts over with the open eyes. Four drawings in total, and three of them are almost identical.' },
    { label: 'Timing is the secret', say: 'The drawings do not make it a blink, the timing does. Hold the open frame for about two seconds, then play the other three very quickly. Shown at equal durations, the same four drawings look like a nervous twitch.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="5S2-dGYg5RE" title="How to Animate Pixel Art: Timing &amp; Spacing (Beginner Tutorial)" author="Urzan Prod" />

## Try it

Animate a blink for your own small character or a slime. Turn on frame mode below, draw the open
pose, **Duplicate** it, remove the top row of the eyes for "half", duplicate again for "closed",
then add a copy of "half". To hold the open eyes longer, duplicate the open frame several times
(this editor has one FPS for all frames). Play it at 12 fps and adjust until it feels like a natural
blink.

<PixelEditor :width="16" :height="16" palette="craft16" animate :fps="12" id="m08-l01-blink" title="Blink timing" />

::: details Hint
At 12 fps, around 20 to 30 ticks of open eyes followed by 3 or 4 ticks of blinking looks natural.
In this editor that means about 20 copies of the open frame. In Aseprite, LibreSprite or Pixelorama
you would instead set one open frame to about 2000 ms.
:::

## Common pitfalls

::: warning Every frame the same duration
Evenly timed frames make everything feel mechanical or twitchy. Decide which drawings are poses to
hold and which are fast transitions.
:::

::: warning Too high a frame rate
Twenty-four drawings per second of a 16 px sprite moving three pixels means most drawings are
identical or move by one pixel. Lower the frame rate or animate on twos.
:::

::: warning Too many drawings
More frames is not more quality. Remove a frame and replay; if you cannot see the difference, keep
it removed.
:::

::: warning Ignoring the loop point
In a loop, the last frame flows into the first. Watch several loops in a row and check that the seam
does not hitch or double a pose.
:::

## Quiz

<Quiz :questions="[
  { q: 'What does a hold of 6 mean in a timing chart?', options: ['The drawing is 6 pixels tall', 'The drawing is shown for 6 ticks', 'The animation has 6 frames', 'The drawing is repeated in 6 places'], answer: 1, explain: 'A hold is how many ticks a drawing stays on screen. At 12 fps, 6 ticks is half a second.' },
  { q: 'Your blink looks like a twitch. What is the most likely fix?', options: ['Add more in-between drawings', 'Raise the frame rate to 60 fps', 'Use more colors', 'Hold the open-eyes frame much longer and keep the blink frames short'], answer: 3, explain: 'A blink is mostly a long rest with a very quick motion. Uneven timing, not more drawings, makes it natural.' },
  { q: 'Animating on twos means...', options: ['Using two colors', 'The animation has exactly two frames', 'Each drawing is held for two ticks', 'Drawing at double resolution'], answer: 2, explain: 'On twos, each drawing lasts two ticks. You need half the drawings, and poses get more time to register.' },
  { q: 'Which description fits a snappy motion?', options: ['Many evenly spaced drawings, all held the same time', 'Long holds on poses with very short, fast transitions', 'A very slow frame rate with no holds', 'Smooth ease in on every frame'], answer: 1, explain: 'Snappy motion holds poses and zips between them. It reads as energetic and responsive.' },
  { q: 'Wide spacing between drawings means the object is...', options: ['Moving fast', 'Moving slowly', 'Standing still', 'Getting bigger'], answer: 0, explain: 'Spacing is distance per drawing. Big jumps read as fast, small steps read as slow.' },
]" />

## Key takeaways

- **Frame rate** (fps) is how many drawings per second; 8–12 fps suits most pixel art.
- Think in **ticks and holds**: each drawing gets its own duration.
- **Timing** decides personality: smooth (even) vs **snappy** (hold, zip, hold).
- **On twos** halves the drawings and often looks better at pixel scale.
- **Spacing** is how far things move between drawings: close = slow, wide = fast.
