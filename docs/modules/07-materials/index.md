# Module 07 — Textures & Materials

> Make things look like what they are made of: metal that shines, glass you can see through,
> wood that has grain, stone that feels heavy, and leaves, hair and cloth that read at a glance,
> all without drowning your sprites in noise.

<PixelArt caption="A cut ruby from this module: flat facets, an inner glow and two sparkles. Ten pixels of texture, no noise." :colors="{ k: '#1a1423', p: '#3d2b4a', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', w: '#f4f1e8' }" :rows="[
  '...kkkkkk...',
  '..kwoorrdk..',
  '.kwoorrrddk.',
  'kooorrrrdddk',
  'kddddddddddk',
  '.krroodddpk.',
  '..kroodddk..',
  '...krwdpk...',
  '....kodk....',
  '.....kk.....',
]" />

## What you'll learn

- Why texture should be **suggested**, not drawn, and how to tell texture from noise.
- How texture **follows form and light**, and how density and scale decide whether it reads.
- **Shiny materials**: metal reflections, specular highlights, transparent glass and faceted gems.
- **Rough materials**: wood grain, rock clusters, cracks, dirt and sand.
- **Organic materials**: foliage clumps, hair locks and cloth folds that start at tension points.

## Why it matters

Shape tells the viewer *what* something is; material tells them *how it would feel*: heavy,
sharp, soft, valuable, fragile. In games that is gameplay information. A shiny chest promises loot,
a cracked wall invites a bomb, a wooden crate can be broken, a stone one cannot. At small sizes you
have only a handful of pixels for all of that, so you need to know exactly which ones carry the
material, and which ones are just noise.

## Lessons

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | [Texture principles: suggest, don't draw](/modules/07-materials/01-texture-principles) | Clusters vs noise, texture follows form, density, scale and rest areas. |
| 2 | [Metal, glass & gems](/modules/07-materials/02-metal-glass-gems) | High contrast, reflections, specular highlights and transparency tricks. |
| 3 | [Wood, stone & ground](/modules/07-materials/03-wood-stone-ground) | Grain that flows, rocks in natural clusters, cracks, quiet dirt and sand. |
| 4 | [Foliage, hair & cloth](/modules/07-materials/04-foliage-hair-cloth) | Clumps, not strands: leaf clusters, hair locks and folds from tension points. |
| Lab | [A material swatch sheet](/modules/07-materials/lab) | One ball, four materials, side by side. |

## Prerequisites

- [Module 04 — Light & Shading](/modules/04-shading/): light direction and shading simple forms. Texture
  sits on top of shading, so this matters most.
- [Module 05 — Anti-aliasing, Clusters & Dithering](/modules/05-aa-dithering/), especially
  [Clusters, noise & clean pixel shapes](/modules/05-aa-dithering/03-clusters-noise).
- The craft16 palette (see [Course palettes](/reference/palettes)).

## The lab

In [the lab](/modules/07-materials/lab) you draw the same 16×16 ball four times on one 64×16
strip: polished metal, clear glass, wood and stone. Same silhouette, same light, four materials. It
is the fastest way to prove to yourself that material lives in value range, edges and a few
well-placed marks, and it gives you a reference card you can reuse in your own projects.

::: tip 🖌️ Studio tip
Keep a [sketchbook](/sketchbook) page for materials. Every time you see a convincing texture in a
game, write down *what* makes it work (contrast? highlight shape? cluster size?) instead of copying
the pixels.
:::
