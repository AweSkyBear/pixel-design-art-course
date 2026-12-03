# Module 01: Pixels & Canvas

Every great pixel artist starts in the same place: one square, one color, one decision. This module
teaches you what pixel art really is, how to choose a canvas that fits your idea, how to show your
work big and crisp, and a step-by-step process you will reuse for every sprite in this course.

<PixelAnim title="From silhouette to sprite" caption="The pipeline from lesson 4, one step per frame." :fps="2" :colors="{ p: '#3d2b4a', k: '#1a1423', t: '#d9a066', o: '#f08a4b', a: '#a8a0b8', w: '#f4f1e8', g: '#4d9b54', n: '#2e5c4b', l: '#a7d468' }" :frames="[
  { rows: ['......pppp......', '......pppp......', '......pppp......', '.....pppppp.....', '......pppp......', '......pppp......', '....pppppppp....', '...pppppppppp...', '..pppppppppppp..', '.pppppppppppppp.', '.pppppppppppppp.', '.pppppppppppppp.', '.pppppppppppppp.', '..pppppppppppp..', '...pppppppppp...', '................'], hold: 2 },
  ['......kkkk......', '......k..k......', '......k..k......', '.....kkkkkk.....', '......k..k......', '......k..k......', '....kk....kk....', '...k........k...', '..k..........k..', '.k............k.', '.k............k.', '.k............k.', '.k............k.', '..k..........k..', '...kkkkkkkkkk...', '................'],
  ['......kkkk......', '......kttk......', '......kttk......', '.....kkkkkk.....', '......kaak......', '......kaak......', '....kkaaaakk....', '...kaaaaaaaak...', '..kggggggggggk..', '.kggggggggggggk.', '.kggggggggggggk.', '.kggggggggggggk.', '.kggggggggggggk.', '..kggggggggggk..', '...kkkkkkkkkk...', '................'],
  ['......kkkk......', '......kttk......', '......ktok......', '.....kkkkkk.....', '......kaak......', '......kaak......', '....kkaaaakk....', '...kaaaaaaaak...', '..kllllllllllk..', '.kglggggggggnnk.', '.kggggngggggnnk.', '.kgggggggggnnnk.', '.knggggggnnnnnk.', '..knnggggnnnnk..', '...kkkkkkkkkk...', '................'],
  ['......kkkk......', '......kttk......', '......ktok......', '.....kkkkkk.....', '......kwak......', '......kwak......', '....kkwaaakk....', '...kawaaaaaak...', '..klwllllllllk..', '.kglwgggggggnnk.', '.kggggngggggnnk.', '.kgggggggggnnnk.', '.knggggggnnnnnk.', '..knnggggnnnnk..', '...kkkkkkkkkk...', '................'],
  { rows: ['......kkkk......', '......kttk......', '......ktok......', '.....kkkkkk.....', '......kwak......', '......kwak......', '....kkwaaakk....', '...kawaaaaaak...', '..klwllllllllk..', '.kglwgggggggnnk.', '.kggggggggggnnk.', '.kggggglgggnnnk.', '.knggggggnnnnnk.', '..knnggggnnnnk..', '...kkkkkkkkkk...', '................'], hold: 4 },
]" />

## What you'll learn

- Tell real pixel art from a pixelated image, and explain why **every pixel is a decision**.
- Choose a **canvas size** (8, 16, 32, 64) that matches the detail you need and the screen it will
  live on.
- **Scale and display** pixel art correctly: whole-number scaling, nearest-neighbor, no mixels.
- Draw a complete sprite with a **repeatable pipeline**: silhouette → flat colors → shading →
  highlights → cleanup.
- Make a small **icon set** that looks consistent because it shares rules and a palette.

## Why it matters

Most of the frustrations beginners have with pixel art are not about talent. They come from a canvas
that is too big, a blurry export, a sprite rotated by a tool, or starting with details before the
shape works. This module removes those problems at the root, so that from Module 02 on you can
spend your energy on lines, color and light instead of fighting your setup.

## Lessons

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | [What makes it pixel art](/modules/01-pixels-canvas/01-what-is-pixel-art) | Intent, limits, and the three building blocks: placement, color and clusters. |
| 2 | [Canvas size & resolution](/modules/01-pixels-canvas/02-canvas-resolution) | Canvas size is a detail budget; fit sprites to the game's resolution and aspect. |
| 3 | [Scaling & displaying pixel art](/modules/01-pixels-canvas/03-scaling-display) | Whole-number scaling, nearest-neighbor, avoiding mixels and rotated mush. |
| 4 | [Your first sprite, start to finish](/modules/01-pixels-canvas/04-first-sprite) | The pipeline: silhouette, outline, flat colors, shading, highlights, cleanup. |
| Lab | [A 16×16 icon set](/modules/01-pixels-canvas/lab) | Four icons that look like they belong together. |

## Prerequisites

None. You need a browser; every exercise has a built-in canvas that saves your work locally. If you
want to use a desktop editor (Aseprite, LibreSprite, Pixelorama or Piskel), see
[Set up your tools](/start/setup).

## The lab

You will design a **heart, a coin, a key and a potion** at 16×16, the kind of icons you see in
every inventory screen. The challenge is not any single icon; it is making all four look like one
set: same outline, same light direction, same palette, same level of detail.

::: tip 🔍 Zoom out
Throughout the course, figures show the art zoomed in with a tiny real-size copy in the corner.
Train yourself now to glance at that small copy first. It is how everyone else will see your work.
:::
