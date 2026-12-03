# Module 06 · Sprites & Readability

> Make sprites people can read in a split second: strong silhouettes, proportions that fit tiny
> canvases, memorable characters and clean, consistent items and icons.

<PixelAnim title="The wizard from lesson 1" :fps="4" caption="A readable silhouette, a dominant color and a glowing accent at the tip of the staff." :colors="{ k: '#1a1423', b: '#3b7dd8', B: '#1f3f6e', y: '#ffd166', o: '#f08a4b', s: '#d9a066', w: '#f4f1e8' }" :frames="[
  { rows: ['......k.....', '.....kbk....', '.....kbbk.y.', '....kbbbk.o.', '...kbbybbko.', '.kkkkkkkkko.', '...kssssk.o.', '...kskssk.o.', '...kwwwwk.o.', '..kbbwwbbks.', '..kbbbbbbko.', '..kbbbbbbko.', '.kbbbbbBBko.', '.kbbbbbBBko.', '.kbbbbBBBko.', '.kkkkkkkkko.'], hold: 3 },
  { rows: ['......k...w.', '.....kbk..y.', '.....kbbkywy', '....kbbbk.o.', '...kbbybbko.', '.kkkkkkkkko.', '...kssssk.o.', '...kskssk.o.', '...kwwwwk.o.', '..kbbwwbbks.', '..kbbbbbbko.', '..kbbbbbbko.', '.kbbbbbBBko.', '.kbbbbbBBko.', '.kbbbbBBBko.', '.kkkkkkkkko.'], hold: 2 },
]" />

## What you'll learn

- Test any sprite with the **fill-black test** and design silhouettes and poses that read as shadows.
- Keep sprites visible with **value contrast** against their real backgrounds.
- Choose **head-to-body proportions** for 8, 16 and 32 pixel sprites, and decide what details survive.
- Design characters with **shape language**, **color coding** and a signature accent, consistent from front and side.
- Draw **items, pickups and 16×16 icons** that work as a consistent set.

## Why it matters

Players do not study your sprites; they glance at them while jumping, fighting and scrolling
through menus. A sprite has a fraction of a second to say "that is me", "that is dangerous" or
"that is a health potion". Everything in this module serves that split second. It is also where
the fundamentals from earlier modules (lines, color, shading, clusters) start to come together into
real game art.

## Lessons

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | [Silhouette & readability](/modules/06-sprites/01-silhouette-readability) | The fill-black test, distinct poses and contrast against the background. |
| 2 | [Proportions at 8, 16 & 32 px](/modules/06-sprites/02-proportions-small-sprites) | Head-to-body ratios, chibi vs realistic, and which details survive. |
| 3 | [Designing a character sprite](/modules/06-sprites/03-character-design) | Shape language, color coding, identity in a few pixels, front and side views. |
| 4 | [Items, pickups & icons](/modules/06-sprites/04-items-icons) | Inventory icons, pickups that pop, and consistent icon sets. |
| Lab | [A 32×32 hero](/modules/06-sprites/lab) | Design and finish your own hero from brief to polished sprite. |

## Prerequisites

- [Module 03 · Color & Palettes](/modules/03-color/), especially value and contrast.
- [Module 04 · Light & Shading](/modules/04-shading/) for one consistent light direction.
- [Module 05 · Anti-aliasing, Clusters & Dithering](/modules/05-aa-dithering/) for outlines and clean clusters.

## The lab

In [the lab](/modules/06-sprites/lab) you design an original 32×32 hero with the `craft16` palette:
a one-line brief, a palette plan, proportion boxes, a silhouette in ink, color areas, a minimal
face, shading and a final cleanup. Your hero has to pass the silhouette, identity and background
tests before you call it done.

::: tip 🔍 Zoom out
Readability is always judged at the size players see. Keep the 1× preview open and, from time to
time, look at your sprite from across the room.
:::
