# SPEC — Course site, platform & authoring guide

Scope: everything under `docs/` (the VitePress site) and how lessons are written.
Parent spec: [../SPEC.md](../SPEC.md).

## 1. Platform

* **VitePress 1.6**, `cleanUrls: true`, local search, `srcExclude: ['**/SPEC.md', '**/README.md']`.
* `docs/.vitepress/course.ts` is the **single source of truth** for modules and lessons. Sidebar,
  lesson header (module / position / minutes), "mark complete", "up next" and the progress dashboard
  are generated from it. Adding a lesson = add it to `course.ts` + create the `.md` file.
* `DOCS_BASE` env var sets the base path (GitHub Pages project site → `/<repo>/`).
* Progress is stored in `localStorage` (`pixelcraft-progress-v1`); practice canvases autosave under
  `pixelcraft-editor:<id>:<w>x<h>`. No accounts, no backend, works offline.
* Named palettes live in `docs/.vitepress/theme/palettes.ts` (`craft16` default, `ramp8`, `grey5`,
  `green4`, `onebit`, `dusk24`).

### Global components (registered in `theme/index.ts`)

| Component | Purpose |
| --- | --- |
| `<PixelArt :rows :colors caption verdict />` | Static pixel figure (zoomed + real-size 1× inset). `verdict="good"` / `"bad"` adds ✔ Do / ✘ Avoid. |
| `<PixelPlayer title :colors :steps />` | **The lesson "video"**: narrated, step-by-step pixel painting that highlights changed pixels. |
| `<PixelAnim title :colors :frames :fps />` | Looping animation preview with pause, step, FPS slider, onion skin, frame strip. |
| `<PixelScene scene caption :steps />` | Animated full scene from `.vitepress/scenes/` with layers, palettes, scrubbing; with `:steps` a narrated scene walkthrough. See [scenes/SPEC.md](.vitepress/scenes/SPEC.md). |
| `<PixelEditor :width :height palette id animate :fps title />` | Practice canvas (labs, exercises). Autosaves; exports PNG / sprite sheet / course text. |
| `<PaletteSwatch name />` or `<PaletteSwatch title :colors />` | Palette strip with hex codes, click-to-copy, `.hex`/`.gpl` download. |
| `<VideoEmbed id title author :start />` | Click-to-load YouTube (youtube-nocookie). |
| `<Quiz :questions />` | Multiple-choice quiz with explanations. |
| `<CourseProgress />` | Module dashboard with progress bars. |

`LessonMeta` (top) and `LessonFooter` (bottom) are injected automatically via layout slots — **don't
add them in markdown**.

## 2. Pixel data format (shared by PixelArt, PixelPlayer, PixelAnim)

Art is an array of **equal-length strings**, one per row, top to bottom. Each character is one
pixel. `.` (or space) = transparent. Every other character is looked up in `colors`:

```md
<PixelArt caption="A coin" :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b', w: '#f4f1e8' }" :rows="[
  '..kkkk..',
  '.kyyyyk.',
  'kywyyyok',
  'kywyyyok',
  'kyyyyyok',
  'kyyyyook',
  '.kyooook.',
  '..kkkk..',
]" />
```

Rules:

* **All rows the same length** (count them!). Keep art small: 8×8 to 32×32 for figures and
  walkthroughs, ≤ 24×24 for `PixelAnim`. Bigger art is hard to author and review.
* Use **mnemonic single letters** for colors (`k` ink/outline, `w` white/highlight, `r` red,
  `d` dark shade, `l` light, `s` skin, `g` green…). Prefer colors from `craft16` (see
  `palettes.ts`) so the course looks coherent; lessons about color may use their own.
* Inside the attribute use **single quotes** for strings; never double quotes; escape apostrophes
  as `\'` or avoid them. `caption` / `say` / quiz text may use `&lt;code&gt;`-style simple HTML in
  `caption` and quiz only.
* **No blank lines inside a component tag** (markdown-it ends the HTML block at a blank line).
  One row per line (as above) is fine and recommended for anything wider than ~12 px.
* Side-by-side figures: wrap them in `<div class="pixel-row">` … `</div>` with **no blank lines**
  between the components inside.
* Check that the art actually looks right in the browser (`npm run docs:dev`). The magenta color
  `#ff00ff` means you used a character that is missing from `colors`.

### PixelPlayer

```ts
colors: Record<string, string>
steps: {
  rows?: string[]          // full frame; omit to keep the previous frame (for "look at this" steps)
  label?: string           // short step name shown above the canvas, ≤ 32 chars
  say: string              // caption + narration: 1–3 sentences, PLAIN text (read aloud)
  mark?: [number, number][] // extra [x, y] pixels to highlight (0-based, top-left origin)
}[]
```

Changed pixels vs the previous step are highlighted automatically, so build images **incrementally**:
each step should change one idea (silhouette → fill → shadow → highlight → cleanup). 5–10 steps
per walkthrough. Every frame in a walkthrough should have the same width and height.
`say` must be **plain text** (no markdown/HTML — it is read aloud); write numbers as words when
they would read oddly ("1x" → "1 times").

### PixelAnim

```ts
frames: (string[] | { rows: string[]; hold?: number })[]   // hold = repeat for N ticks (timing)
fps?: number            // default 8
caption?: string
```

### PixelEditor (labs)

Give each editor a **unique, stable `id`** like `m04-lab-sphere` (changing it loses learners' work).
Use `animate` for animation labs. Sizes: 16×16 to 64×64.

## 3. Lesson template (copy this)

Lesson files live at `docs/modules/NN-slug/NN-lesson-slug.md`.
The exemplar is [modules/01-pixels-canvas/01-what-is-pixel-art.md](modules/01-pixels-canvas/01-what-is-pixel-art.md).

````md
# Lesson title

> One-sentence promise: what the learner will be able to do after this lesson.

## Why it matters

Start from something the learner has seen ("You draw a sword and it looks like a broken zipper…").

## <Concept sections>

Prose + PixelArt figures (Do / Avoid pairs are very effective) + tables.
Callouts: `::: tip 🖌️ Studio tip` (practical tool/workflow advice), `::: tip 🔍 Zoom out`
(perception, judging at 1×), `::: tip 🎮 In real games` (how it is used in shipped games — describe,
never reproduce, copyrighted game art). `::: warning` for pitfalls, `::: details Solution` for answers.

## ▶ Walkthrough

<PixelPlayer title="..." :colors="{...}" :steps="[...]" />

## 🎬 Watch (optional)

<VideoEmbed id="VERIFIED_ID" title="Exact title from YouTube" author="Channel" />

## Try it

A short exercise (5–10 min) with an inline `<PixelEditor>` (small, e.g. 16×16, unique id).

## Common pitfalls

## Quiz

<Quiz :questions="[
  { q: 'Question?', options: ['A', 'B', 'C'], answer: 1, explain: 'Why B is right.' },
]" />

## Key takeaways

- 4–6 bullets.
````

Animation lessons add one or more `<PixelAnim>` next to (not instead of) the walkthrough.

### Quiz format

`{ q, options, answer (0-based index), explain }`. 3–5 questions per lesson. `q`, `options`
and `explain` may contain simple inline HTML (`<code>`). Same quoting rule as above. Vary which
option index is correct.

## 4. Curated videos (`<VideoEmbed>`)

* Only real, embeddable videos. **Every ID must pass** `node scripts/verify-videos.mjs <id>`
  (YouTube oEmbed). Use the exact title/author returned by the script.
* Prefer well-known pixel-art educators (e.g. AdamCYounis, MortMort, Brandon James Greer,
  Saultoons, Pixel Pete) and official tool channels. 0–2 per lesson; optional.
* If no verified video fits, **omit the section** — the walkthrough is the lesson's video.

## 5. Writing style

* Audience: complete beginners to pixel art (no drawing background needed), curious, motivated.
  Bridge every new idea from something they already see (game sprites, emoji, mosaics, cross-stitch,
  LEGO, photos on a phone).
* Second person, direct, concrete. Short paragraphs. Show real pixels, not just words: every concept
  section should have a figure.
* Lesson length: ~1,000–2,000 words of prose (excluding component data).
* Show trade-offs; avoid dogma. Rules like "no pillow shading" are guidelines with reasons — say
  when it is fine to break them.
* Tool instructions should name the free tools (LibreSprite, Pixelorama, Piskel) and Aseprite
  (paid, the de-facto standard), and always work with the in-browser `PixelEditor` too.
* Headings: `#` title once, then `##` sections. No emojis in headings except the `▶ Walkthrough`,
  `🎬 Watch` conventions.
* Never reproduce or trace art, characters or logos from existing games or artists. All pixel
  figures must be original.

## 6. Module pages

* `index.md` — overview: what you'll learn (bullets), why it matters, lesson table with one-liners,
  prerequisites, the lab teaser, and one showcase `<PixelArt>` or `<PixelAnim>`.
* `lab.md` — the guided lab: goal, time, the `<PixelEditor>` (sized and paletted for the task, unique
  id), numbered steps with what to look for, a reference solution shown with `<PixelArt>` /
  `<PixelAnim>` inside `::: details Reference solution`, a self-review checklist, exercises,
  "stretch goals" (including doing it in Aseprite/LibreSprite/Pixelorama), and a "what you
  practiced" recap.
* `SPEC.md` — objectives, per-lesson "must cover" table, lab outline (not published).

## 7. Advanced modules (15–19)

Learners have finished modules 01–14, so do not re-teach basics; link back to them. Every lesson has at
least one `<PixelScene>` of its own and explains **how it was made** (layers, timing in ticks, colors) so
it can be repeated by hand in an editor. Lessons talk about drawing, never about the scene code. The
walkthrough may be a `<PixelScene :steps>` instead of a `<PixelPlayer>`. Practice canvases go up to 128×72.

## 8. Acceptance

`npm run verify:lessons`, `npm run verify:scenes` and `npm run verify:videos` pass; `npm run docs:build` succeeds.
