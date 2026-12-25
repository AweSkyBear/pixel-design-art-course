# SPEC — Pixel Craft: Pixel art from first pixel to finished game assets

> Master specification for the whole course. Every part of the course has its own `SPEC.md`.
> When a part's SPEC conflicts with this file, **this file wins**.

## 1. Goal

Take a complete beginner (no drawing background needed) and make them **productive and confident
as a pixel artist**: able to choose a canvas and palette, draw clean lines and shapes, shade with a
consistent light, polish with anti-aliasing and clusters, design readable sprites, animate
characters, build tilesets, effects, UI and scenes, and export assets that work in a game engine —
using free tools.

## 2. Audience & assumptions

| They already know | They probably don't know (yet) |
| --- | --- |
| Games, emoji, app icons — they have *seen* lots of pixel art | Why some pixel art reads and some is mush |
| How to use a mouse/trackpad and install an app | Pixel-perfect lines, jaggies, clusters, AA |
| Colors by name | Value, hue shifting, building a palette |
| Flipbooks / GIFs | Timing, keyframes, walk cycles |

Every concept is bridged from something familiar (mosaics, cross-stitch, LEGO, flipbooks, phone
photos) and **shown with real pixels**.

## 3. Learning format (per lesson)

1. **Why it matters** — the visual problem this solves.
2. **Concept** — prose plus zoomed `<PixelArt>` figures with real-size insets and Do/Avoid pairs.
3. **▶ Walkthrough** — `<PixelPlayer>`: a narrated, step-by-step painting that highlights the pixels
   changed in each step (captions + optional voice via the browser Speech API). The built-in "video".
4. **🎬 Watch** — optional curated YouTube video, **only** with IDs verified via oEmbed.
5. **Try it** — a 5–10 minute exercise in an inline `<PixelEditor>`.
6. **Common pitfalls**. 7. **Quiz** (3–5 questions). 8. **Key takeaways** + mark complete.

Animation lessons add `<PixelAnim>` previews. Each module ends with a **lab**: a guided practice
brief with a pre-configured `<PixelEditor>`, reference solution, checklist and stretch goals.

## 4. Curriculum (progression)

**canvas → line → color → light → polish → sprites → texture → motion → characters in motion →
worlds → effects & UI → scenes → shipping → capstone**, then Part 2 (★ advanced): **sceneries → living worlds → advanced
animation → cinematic effects → living diorama.** See `docs/.vitepress/course.ts`.

| # | Module | Lab |
| --- | --- | --- |
| 00 | Start Here | — |
| 01 | Pixels & Canvas | 16×16 icon set |
| 02 | Lines & Shapes | clean shapes sheet |
| 03 | Color & Palettes | your own 16-color palette |
| 04 | Light & Shading | shade the primitives |
| 05 | Anti-aliasing, Clusters & Dithering | polish a rough sprite |
| 06 | Sprites & Readability | a 32×32 hero |
| 07 | Textures & Materials | material swatch sheet |
| 08 | Animation Fundamentals | bouncing ball & breathing idle |
| 09 | Character Animation | walk cycle |
| 10 | Tiles & Environments | grass-and-dirt tileset |
| 11 | Effects & UI | explosion and HUD |
| 12 | Perspective & Scenes | isometric room |
| 13 | Workflow, Export & Engines | ship a sprite sheet |
| 14 | Capstone: Tiny Quest | cohesive mini asset pack |
| 15 | ★ Grand Sceneries: skies, mountains, forests, water, cities, interiors | a 128×72 landscape |
| 16 | ★ Living Worlds: ambient loops, palette cycling, weather, day-night | bring a scene to life |
| 17 | ★ Advanced Character Animation: capes, combos, creatures, bosses | a three-hit combo |
| 18 | ★ Cinematic Effects: spells, lightning, explosions, screen effects | a summoning spell |
| 19 | ★ Final Project: **Living Diorama** | portfolio centerpiece |

Plus **Reference**: decision guides, cheat sheets, course palettes, glossary, resources; and a
**Sketchbook** page with free canvases, and a **Gallery** of all animated scenes. Estimated effort:
~45–55 hours for Part 1, ~40–50 for Part 2.

## 5. Tools

| Concern | Choice | Reason |
| --- | --- | --- |
| Course site | **VitePress 1.6** | Markdown + Vue components, static → free hosting |
| Animated scenes | Built-in `<PixelScene>` + TypeScript scene files | One source renders in the browser and to PNG for review; see `docs/.vitepress/scenes/SPEC.md` |
| Practice | Built-in `<PixelEditor>` | Zero install, works on any device, autosaves |
| Desktop editors | **LibreSprite**, **Pixelorama**, **Piskel** (free); **Aseprite** (paid, industry standard) | Lessons give steps for these |
| Engines (module 13) | Godot 4, Unity, plain HTML canvas | Free, common |

## 6. Repository layout

```
SPEC.md  README.md  package.json
docs/
  SPEC.md                 ← platform + authoring guide (lesson template, pixel data format)
  .vitepress/             ← config, course manifest, theme, components, palettes
  index.md progress.md sketchbook.md
  start/  modules/NN-slug/  reference/
scripts/                  ← verify-lessons.mjs, verify-videos.mjs
.github/workflows/        ← GitHub Pages deploy
```

## 7. Definition of done

- [ ] Every lesson in `course.ts` exists and follows the lesson template.
- [ ] Every module has `SPEC.md`, `index.md`, lessons and `lab.md` with a `<PixelEditor>`.
- [ ] All pixel figures are original and their rows are rectangular (`npm run verify:lessons`).
- [ ] Every `<VideoEmbed>` ID is verified (`npm run verify:videos`).
- [ ] `npm run docs:build` succeeds with no dead links.
