# Module 05 · Anti-aliasing, Clusters & Dithering

> The polishing toolkit: smooth edges by hand, outline with light in mind, keep your pixels in
> clean groups and mix colors with patterns, and know when to leave all of it out.

<PixelArt caption="A slime polished with this module: sel-out on the lit side, clean clusters, one highlight." :colors="{ k: '#1a1423', G: '#2e5c4b', n: '#4d9b54', l: '#a7d468', w: '#f4f1e8' }" :rows="['....nnGG....', '..nGllnnGG..', '.GllwlnnnnG.', '.GlwlnnnnnG.', 'GlnnknnknnGk', 'GnnnknnknnGk', 'GnnnnnnnnGGk', 'kGnnnnnnGGGk', '.kkkkkkkkkk.']" />

## What you'll learn

- Smooth curves and slopes with **manual anti-aliasing**, and decide how many in-between colors a line needs.
- Keep sprites clean on **any background** by anti-aliasing inside the outline, not outside.
- Replace heavy black outlines with **selective outlining** (sel-out) and draw softer **interior lines**.
- See your art as **clusters**: remove orphan pixels and noise, and avoid banding.
- Use **dithering** for gradients and texture, and recognize when it hurts (small sprites, animation, scaling, compression).

## Why it matters

By now you can draw clean lines, pick colors and shade a form. Yet your sprites may still look a
little rough next to polished game art. Most of that gap is not talent; it is a handful of
finishing techniques. Professionals spend a large part of their time on exactly this pass: smoothing
a curve with two pixels, recoloring an outline, merging a stray pixel into its cluster. This module
teaches you to see those problems and fix them with the fewest pixels possible.

## Lessons

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | [Manual anti-aliasing](/modules/05-aa-dithering/01-anti-aliasing) | Soften steps with a few chosen in-between pixels, and know when not to. |
| 2 | [Selective outlining (sel-out)](/modules/05-aa-dithering/02-selective-outlining) | Outlines that follow the light, and interior lines that do not chop sprites apart. |
| 3 | [Clusters, noise & clean pixel shapes](/modules/05-aa-dithering/03-clusters-noise) | Group pixels into readable shapes; kill orphans and banding. |
| 4 | [Dithering: patterns, gradients & restraint](/modules/05-aa-dithering/04-dithering) | Checkerboards, ordered gradients, texture dithering, and its traps. |
| Lab | [Polish a rough sprite](/modules/05-aa-dithering/lab) | Turn a deliberately messy 24×24 potion into finished pixel art. |

## Prerequisites

- [Module 02 · Lines & Shapes](/modules/02-lines-shapes/), especially jaggies and outlines.
- [Module 03 · Color & Palettes](/modules/03-color/) for color ramps.
- [Module 04 · Light & Shading](/modules/04-shading/) for light direction and banding.

## The lab

In [the lab](/modules/05-aa-dithering/lab) you get a 24×24 potion with every classic beginner
problem: a lumpy outline, doubled pixels, noisy liquid, banded shading and a heavy outline. You copy
it, then fix one problem at a time (steps, doubles, clusters, sel-out, interior anti-aliasing),
judging at 1× after each pass, and compare your result with a reference solution.

::: tip 🔍 Zoom out
Everything in this module is judged at **1× and 2×**. Keep the small preview open the whole time:
AA, sel-out and dithering are all effects that only exist when the pixels are small.
:::
