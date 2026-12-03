# Module 08 — Animation Fundamentals

> Make your pixels move with weight and personality: frames and timing, the classic principles of
> animation at low resolution, idle loops that breathe, and a reliable pose-to-pose workflow with
> onion skinning.

<PixelAnim title="Idle with secondary motion" caption="Four drawings, one pixel of movement, feet planted and a scarf that lags a frame behind. You will build this in Lesson 3." :fps="10" :colors="{ k: '#1a1423', o: '#f08a4b', t: '#d9a066', r: '#c83f49', b: '#3b7dd8', B: '#1f3f6e', u: '#6b4e71' }" :frames="[
    { rows: ['............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk..', '.kbbbbbbbbkr', '.kbbbbbbbbkr', '.ktbbbbbbtk.', '..kbbbbbbk..', '..kBBkkBBk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], hold: 5 },
    { rows: ['............', '............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk.r', '.kbbbbbbbbkr', '.kbbbbbbbbk.', '.ktbbbbbbtk.', '..kbbbbbbk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], hold: 2 },
    { rows: ['............', '............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk..', '.kbbbbbbbbkr', '.kbbbbbbbbkr', '.ktbbbbbbtk.', '..kbbbbbbk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], hold: 5 },
    { rows: ['............', '............', '....kkkk....', '...kooook...', '..kooooook..', '..kotttttk..', '..ktkttktk..', '..kttttttk..', '...kkkkkk...', '..krrrrrrk..', '.kbbbbbbbbk.', '.kbbbbbbbbkr', '.ktbbbbbbtkr', '..kbbbbbbk..', '..kBBkkBBk..', '..kBBkkBBk..', '..kkkkkkkk..', 'uuuuuuuuuuuu'], hold: 2 },
  ]" />

## What you'll learn

- What **frames, frame rate, ticks and holds** are, and why timing matters more than drawing count.
- The difference between **smooth** and **snappy** motion, and animating **on ones and twos**.
- **Squash and stretch, anticipation, follow-through, arcs and ease in/out**, adapted to sprites
  where the smallest change is one whole pixel.
- How to build **idle animations** with planted feet, uneven timing and secondary motion.
- A **pose-to-pose workflow** (keys, breakdowns, in-betweens) with **onion skinning** in Aseprite,
  LibreSprite, Pixelorama and the course editor.

## Why it matters

Animation is where pixel art comes alive, and where much of a game's personality lives. A
well-animated 16 px sprite with three frames can feel more alive than a detailed one with twenty,
because animation is mostly about **timing and spacing**, not drawing more. The principles in this
module apply to everything that moves: characters, enemies, effects, UI and backgrounds.

## Lessons

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | [Frames, timing & frame rate](/modules/08-animation/01-frames-timing) | fps, ticks, holds, smooth vs snappy, ones vs twos, spacing. |
| 2 | [Animation principles in pixels](/modules/08-animation/02-principles) | Squash and stretch, anticipation, follow-through, arcs, easing at low resolution. |
| 3 | [Idle animations that breathe](/modules/08-animation/03-idle-animation) | One-pixel breathing, planted feet, uneven holds, secondary motion. |
| 4 | [Keyframes, in-betweens & onion skinning](/modules/08-animation/04-onion-skin-workflow) | Pose to pose, breakdowns, spacing, onion skin in every tool. |
| Lab | [A bouncing ball & a breathing idle](/modules/08-animation/lab) | The two classic animation exercises, start to finish. |

## Prerequisites

- [Module 06 — Sprites & Readability](/modules/06-sprites/): you will animate small sprites, so you
  should be able to draw a readable one.
- Helpful: [Module 04 — Light & Shading](/modules/04-shading/), so your frames stay consistently lit.
- An editor with frames: the in-browser editor works for everything here; see
  [Set up your tools](/start/setup) for Aseprite, LibreSprite and Pixelorama.

## The lab

In [the lab](/modules/08-animation/lab) you animate a bouncing ball (timing, spacing, squash and
stretch, arcs) and a breathing idle for your own character (planted feet, holds, secondary motion)
on 32×32 canvases with onion skin. They are the two exercises animators return to whenever they
want to test a new tool or warm up, and they lead straight into the walk cycles and attacks of
[Module 09](/modules/09-character-animation/).

::: tip 🔍 Zoom out
Every animation in this module has pause and step buttons, an FPS slider, onion skin and a frame
strip. Use them: step through the frames slowly, then watch at full speed. Animation is judged in
motion, but learned one frame at a time.
:::
