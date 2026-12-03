# Module 02: Lines & Shapes

Every sprite is built from lines: outlines, edges, folds, curves. In pixel art a line cannot hide
behind soft brushes, so each one is either clean or visibly broken. This module teaches you the
small set of rules that make lines straight, curves smooth and outlines confident, and how to clean
up the little mistakes that make art look messy.

<PixelAnim title="A circle, segment by segment" caption="Flats, corners, connectors, then fill and light." :fps="2" :colors="{ k: '#1a1423', c: '#3b7dd8', b: '#1f3f6e', s: '#7fd1e8', w: '#f4f1e8' }" :frames="[
  ['................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................'],
  ['.....kkkkkk.....', '................', '................', '................', '................', 'k..............k', 'k..............k', 'k..............k', 'k..............k', 'k..............k', 'k..............k', '................', '................', '................', '................', '.....kkkkkk.....'],
  ['.....kkkkkk.....', '................', '..k..........k..', '................', '................', 'k..............k', 'k..............k', 'k..............k', 'k..............k', 'k..............k', 'k..............k', '................', '................', '..k..........k..', '................', '.....kkkkkk.....'],
  ['.....kkkkkk.....', '...kk......kk...', '..k..........k..', '.k............k.', '.k............k.', 'k..............k', 'k..............k', 'k..............k', 'k..............k', 'k..............k', 'k..............k', '.k............k.', '.k............k.', '..k..........k..', '...kk......kk...', '.....kkkkkk.....'],
  ['.....kkkkkk.....', '...kkcccccckk...', '..kcccccccccck..', '.kcccccccccccck.', '.kcccccccccccck.', 'kcccccccccccccck', 'kcccccccccccccck', 'kcccccccccccccck', 'kcccccccccccccck', 'kcccccccccccccck', 'kcccccccccccccck', '.kcccccccccccck.', '.kcccccccccccck.', '..kcccccccccck..', '...kkcccccckk...', '.....kkkkkk.....'],
  ['.....kkkkkk.....', '...kkcccccckk...', '..kcccccccccck..', '.kcccccccccccbk.', '.kcccccccccccck.', 'kcccccccccccccbk', 'kcccccccccccccbk', 'kcccccccccccccbk', 'kccccccccccccbbk', 'kccccccccccccbbk', 'kcccccccccccbbbk', '.kcccccccccbbbk.', '.kccccccccbbbbk.', '..kcccccbbbbbk..', '...kkbbbbbbkk...', '.....kkkkkk.....'],
  { rows: ['.....kkkkkk.....', '...kkcccccckk...', '..kcccccccccck..', '.kccswcccccccbk.', '.kcswccccccccck.', 'kccsccccccccccbk', 'kcccccccccccccbk', 'kcccccccccccccbk', 'kccccccccccccbbk', 'kccccccccccccbbk', 'kcccccccccccbbbk', '.kcccccccccbbbk.', '.kccccccccbbbbk.', '..kcccccbbbbbk..', '...kkbbbbbbkk...', '.....kkkkkk.....'], hold: 4 },
]" />

## What you'll learn

- Draw straight lines at clean slopes (**1:1, 2:1, 3:1, 1:2**) with consistent segments.
- Build **smooth curves and circles** from segments that grow and shrink gradually, and reuse
  small-circle templates.
- Spot and fix **jaggies, doubles and orphan pixels**, and use pixel-perfect mode.
- Choose **outline weight and color**, use inner lines sparingly, and keep sprites readable on any
  background.

## Why it matters

Clean lines are the difference between art that looks *intentional* and art that looks *almost
right*. Viewers rarely know why a sprite looks off, but they notice a wobbly blade, a lumpy head or
a fuzzy outline instantly. The good news: line quality is the most **rule-based** part of pixel art.
Learn the rules here and every later module (shading, animation, tiles) gets easier.

## Lessons

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | [Pixel-perfect lines & slopes](/modules/02-lines-shapes/01-pixel-perfect-lines) | Lines as segment recipes; clean ratios and consistent rhythm. |
| 2 | [Curves & circles](/modules/02-lines-shapes/02-curves-circles) | Segments that grow and shrink smoothly; circle templates from 4 to 16 px. |
| 3 | [Jaggies, doubles & orphan pixels](/modules/02-lines-shapes/03-jaggies-doubles) | Naming, spotting and fixing the three most common mistakes. |
| 4 | [Outlines that hold a shape](/modules/02-lines-shapes/04-outlines) | Weight, black vs colored, inner lines and readability. |
| Lab | [A clean shapes sheet](/modules/02-lines-shapes/lab) | A 32×32 sheet of slopes, circles and shapes, cleaned to perfection. |

## Prerequisites

[Module 01: Pixels & Canvas](/modules/01-pixels-canvas/), especially
[Your first sprite, start to finish](/modules/01-pixels-canvas/04-first-sprite). You should be
comfortable placing pixels, using the line tool and judging art at 1×.

## The lab

You will fill a 32×32 canvas with a **shapes sheet**: a fan of slopes from one point, a few circles
from the templates, a roof-shaped triangle, a rounded box and a small shaded ball. Then you will run
a full cleanup pass. It is the pixel-art version of practicing scales on an instrument, and a sheet
you can keep as a personal reference.

::: tip 🖌️ Studio tip
Keep the lab sheet. Many pixel artists keep a "templates" file of clean circles, slopes and
rounded corners to copy from. Yours starts here.
:::
