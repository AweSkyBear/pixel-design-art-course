# Module 03 · Color & Palettes

> Learn to see color as three separate decisions, build ramps that look lit instead of muddy, and
> design a small palette of your own that makes every sprite feel like part of one world.

<PixelAnim caption="One sprite, three palettes: a palette swap in action." :fps="4" :colors="{ k: '#1a1423', w: '#f4f1e8', l: '#a7d468', g: '#4d9b54', d: '#2e5c4b', L: '#7fd1e8', G: '#3b7dd8', D: '#1f3f6e', a: '#f08a4b', r: '#c83f49', e: '#7a2e3a' }" :frames="[
  { rows: ['....kkkk....', '...kllggk...', '..klwlgggk..', '.klwlgggggk.', '.klgkggkgdk.', 'klggggggggdk', 'kgggggggggdk', 'kddgggggdddk', '.kkkkkkkkkk.'], hold: 4 },
  { rows: ['....kkkk....', '...kLLGGk...', '..kLwLGGGk..', '.kLwLGGGGGk.', '.kLGkGGkGDk.', 'kLGGGGGGGGDk', 'kGGGGGGGGGDk', 'kDDGGGGGDDDk', '.kkkkkkkkkk.'], hold: 4 },
  { rows: ['....kkkk....', '...kaarrk...', '..kawarrrk..', '.kawarrrrrk.', '.karkrrkrek.', 'karrrrrrrrek', 'krrrrrrrrrek', 'keerrrrreeek', '.kkkkkkkkkk.'], hold: 4 },
]" />

## What you'll learn

- Describe any color by **hue, saturation and value**, and change one without the others.
- Put **value first**: run a greyscale check, fix contrast, keep sprites readable on any background.
- Build **color ramps** of 3–6 colors with **hue shifting**: warm lights, cool shadows, saturation
  peaking in the midtones.
- Understand **why limited palettes work**: coherence, clean clusters, shared ramps and palette swaps.
- **Build a palette from scratch**, test it on sprites, prune it, and use and credit community palettes.

## Why it matters

Color is where beginners spend the most time and get the least reward. You can tweak a green for
twenty minutes and the sprite still looks off, because the real problem was the value, or because
that green does not belong to any ramp. This module replaces guessing with a small set of habits
that professionals use every day. After it, choosing colors becomes fast, and your sprites start to
look like they come from the same game.

## Lessons

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | [Hue, saturation & value](/modules/03-color/01-hue-saturation-value) | The three dimensions of every color, and which one does the heavy lifting. |
| 2 | [Value first: contrast & readability](/modules/03-color/02-value-first) | The greyscale check, figure versus ground, and value range. |
| 3 | [Color ramps & hue shifting](/modules/03-color/03-color-ramps) | Build 3–6 step ramps that look sunlit instead of muddy. |
| 4 | [Why limited palettes work](/modules/03-color/04-limited-palettes) | Coherence, near-duplicates as noise, shared ramps and palette swaps. |
| 5 | [Building a palette from scratch](/modules/03-color/05-building-a-palette) | A repeatable process, testing on sprites, and using Lospec palettes. |
| Lab | [Your own 16-color palette](/modules/03-color/lab) | Design, test and prune a palette you will keep using. |

## Prerequisites

- [Module 01](/modules/01-pixels-canvas/): you can place pixels, use a palette and judge at 1×.
- [Module 02](/modules/02-lines-shapes/) helps (clean outlines and curves), but is not required.
- An editor with an HSV color picker: Aseprite, LibreSprite, Pixelorama or the in-browser practice
  editor (see [setup](/start/setup)).

## The lab

In [the lab](/modules/03-color/lab) you design a **16-color palette** for a small game world of your
choosing: three hue-shifted ramps, shared darks and lights, an ink and a neutral. Then you put it to
work on test sprites, run greyscale checks and prune until every color has a job. You will reuse this
palette in the shading, materials and capstone modules, so it is worth doing well.

::: tip 🔍 Zoom out
Keep the [course palettes](/reference/palettes) page open while you work through this module. Every
palette there was built with the process you are about to learn.
:::
