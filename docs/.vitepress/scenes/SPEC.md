# SPEC — Scenes

Scenes are complete, animated pixel-art pictures written as code. `<PixelScene>` plays them in the
browser; `scripts/render-scene.mjs` renders them to PNG; `scripts/verify-scenes.mjs` checks them.
**Exemplar: [`lakeside.ts`](lakeside.ts).** Read it and `_painter.ts` (the whole drawing API) first.

## File format

One scene per file, `docs/.vitepress/scenes/<id>.ts`, default export `satisfies SceneDef`:
`title, w, h, fps, loop, palettes, layers` (+ optional `camera` = max x offset, read as `f.cam`).

* **Palettes are by role** (`sky0`, `lamp`, `ink`…), not by color. Every variant defines the same
  roles. Draw only with `f.c.role`; tint with `snap(mix(...), Object.values(f.c))`. Max 48 colors.
* **Layers** go back to front and have a unique `name` and a one-line `note` that teaches something.
  Aim for 6–14 layers: learners switch them on and off, and walkthroughs build the scene from them.
* **Everything is a pure function of `f.t`.** No `Math.random`, no stored state: use `hash(i, salt)`.
  `t = loop` must look exactly like `t = 0`: use `wave(f, wholeNumber)`, `cycle(f, wholeNumber)` or
  `timeline(t, keys)` whose total divides the loop. Drifting things wrap by a whole width per loop.
* The first layer paints the full background. No transparency exists; use `dither`.
* Sizes: 96×64 to 192×108 for scenes, 320×180 at most. Character showcases can be about 96×72.
  Pages show scenes at a whole-number zoom about 640 px wide, so 160×90 is ideal.
* Under 40 ms per frame. Precompute static things outside `draw` if a scene gets slow.
* Erasable TypeScript only (no enums, namespaces or parameter properties). Imports end in `.ts`.
* Shared drawing helpers for one module go in `_<module>.ts` (files starting with `_` are not scenes).

## Quality bar: it must look like finished pixel art

Look at renders and iterate **at least three times per scene**. Ask at each look:

1. Does it read at 1×? Is there one clear focal point with the strongest contrast?
2. Three clear value groups (`--grey`)? Far things paler and lower in contrast?
3. One light source, and every form lit from that side?
4. Clean clusters: no speckle noise, no accidental single pixels, no stick-like or blobby placeholders?
   Characters and creatures need real anatomy and a strong silhouette. Hand-draw key sprites as rows.
5. Motion: arcs, easing, overlap and held frames, not things sliding at constant speed?
6. Does nothing pop or jump over the loop? (Render consecutive ticks, not only spread-out ones.)

## `<PixelScene>` in lessons

```md
<PixelScene scene="lakeside" caption="Switch layers off, try the Night palette." />
<PixelScene scene="lakeside" title="Building the lake" :steps="[
  { show: ['Sky'], label: 'Sky', say: 'Plain text, one to three sentences.' },
  { show: ['Sky', 'Sun'], label: 'Light source', say: '...' },
  { grey: true, label: 'Value check', say: 'Without show, every layer is visible.' },
]" />
```

Steps also take `variant: 'Night'` and `tick: 40` (freeze). Without `:steps` learners get play, scrub,
speed, palette, camera, value check, layers and PNG export. Same quoting rules as `docs/SPEC.md`.

## Tools

```bash
node scripts/render-scene.mjs <id> --scale 5 --ticks 0,40 --cols 1 --out <scratch>/x.png   # then open the PNG
node scripts/render-scene.mjs <id> --ticks 0,1,2,3,4,5,6,7 --cols 4 --scale 3 --out ...     # motion check
node scripts/render-scene.mjs --md docs/modules/.../01-x.md --out ...                       # inline figures of a lesson
node scripts/verify-scenes.mjs <id>
```
