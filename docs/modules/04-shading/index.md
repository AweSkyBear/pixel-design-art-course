# Module 04 · Light & Shading

> Turn flat shapes into solid objects: choose a light, shade the basic forms, avoid the two classic
> shading mistakes, and ground everything with shadows and bounce light.

<PixelAnim caption="Same ball, same six colors: only the light direction changes." :fps="2" :colors="{ k: '#141018', e: '#3b2440', d: '#7a3b4a', m: '#c46a4f', l: '#f2b37a', w: '#e8eef2' }" :frames="[
  { rows: ['.....kkkkkk.....', '...kkllllmmkk...', '..kllllllmmmmk..', '.klllwwllmmmmmk.', '.kllwwwllmmmmdk.', 'klllwllmmmmmmddk', 'klllllmmmmmmmddk', 'klllmmmmmmmmdddk', 'klmmmmmmmmmddddk', 'kmmmmmmmmmddddek', 'kmmmmmmmdddddeek', '.kmmmmdddddeedk.', '.kmmmdddddeeddk.', '..kmdddddeeddk..', '...kkddeeddkk...', '.....kkkkkk.....'], hold: 2 },
  { rows: ['.....kkkkkk.....', '...kkmmllllkk...', '..kmmmmllllllk..', '.kmmmmmllwwlllk.', '.kdmmmmllwwwllk.', 'kddmmmmmmllwlllk', 'kddmmmmmmmlllllk', 'kdddmmmmmmmmlllk', 'kddddmmmmmmmmmlk', 'keddddmmmmmmmmmk', 'keedddddmmmmmmmk', '.kdeedddddmmmmk.', '.kddeedddddmmmk.', '..kddeedddddmk..', '...kkddeeddkk...', '.....kkkkkk.....'], hold: 2 },
]" />

## What you'll learn

- Pick **one light source** and keep it consistent across every object.
- Name and place the zones of light: **highlight, light, halftone, core shadow, reflected light,
  cast shadow**, and think in **planes**.
- Shade the four **primitives** (sphere, cube, cylinder, cone) that almost every object is built from.
- Recognize and fix **pillow shading** and **banding**, and know when breaking the rule is fine.
- Ground objects with **cast shadows** and **ambient occlusion**, and add **bounce** and **rim light**.

## Why it matters

Shading is where a sprite stops being a colored shape and becomes a thing you could pick up. It is
also where beginners get the most confusing feedback ("pillow shading!", "where is your light?").
The good news: shading is not a talent, it is a short chain of logical decisions that all start with
one question, *where is the light?* This module teaches that chain with the smallest possible
examples, so you can apply it to every sprite afterward.

## Lessons

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | [Light, form & the light source](/modules/04-shading/01-light-and-form) | One light, the zones of light on a form, and thinking in planes. |
| 2 | [Shading spheres, cubes & cylinders](/modules/04-shading/02-shading-primitives) | The four primitives and how light follows each surface. |
| 3 | [Pillow shading & banding (and fixes)](/modules/04-shading/03-pillow-shading-banding) | The two classic mistakes, why they fail and how to fix them. |
| 4 | [Cast shadows, occlusion & reflected light](/modules/04-shading/04-shadows-reflected-light) | Grounding objects and separating them from the background. |
| Lab | [Shade the primitives](/modules/04-shading/lab) | Sphere, cube, cylinder and cone on one canvas, with shadows. |

## Prerequisites

- [Module 03 · Color & Palettes](/modules/03-color/), especially
  [value first](/modules/03-color/02-value-first) and [color ramps](/modules/03-color/03-color-ramps):
  shading is mostly placing the steps of a ramp.
- [Module 02 · Lines & Shapes](/modules/02-lines-shapes/) for clean circles and outlines (helpful,
  not required).

## The lab

In [the lab](/modules/04-shading/lab) you shade all four primitives side by side on a 48×32 canvas with
the `ramp8` palette, lit from one light, standing on a ground line with cast and contact shadows. It
is the classic exercise every pixel artist does, and you will come back to it whenever a sprite's
lighting feels off.

::: tip 🔍 Zoom out
Keep the [cheat sheets](/reference/cheatsheets) handy for this module: the zones of light and the
primitive band shapes fit on one card.
:::
