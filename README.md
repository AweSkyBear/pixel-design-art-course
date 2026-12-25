# Pixel Craft — pixel art from first pixel to finished game assets

A free, hands-on course that takes complete beginners from "what is a pixel?" to designing,
animating and shipping cohesive game art.

**Two parts · 20 modules · ~100 pages · 17 hands-on labs · two portfolio projects.**
Every lesson combines **text with zoomed pixel figures**, a **narrated step-by-step pixel
walkthrough** (the course's built-in video), optional **curated YouTube videos**, an **in-browser
practice canvas**, a **quiz** and progress tracking.

| # | Module | Lab |
| --- | --- | --- |
| 00 | Start Here — tools & thinking in pixels | — |
| 01 | Pixels & Canvas — what pixel art is, canvas size, crisp scaling | 16×16 icon set |
| 02 | Lines & Shapes — pixel-perfect lines, curves, jaggies, outlines | clean shapes sheet |
| 03 | Color & Palettes — HSV, value, ramps, hue shifting, palettes | your own 16-color palette |
| 04 | Light & Shading — form, pillow shading, banding, shadows | shade the primitives |
| 05 | Anti-aliasing, Clusters & Dithering | polish a rough sprite |
| 06 | Sprites & Readability — silhouettes, proportions, characters, icons | a 32×32 hero |
| 07 | Textures & Materials — metal, glass, wood, stone, foliage, hair | material swatch sheet |
| 08 | Animation Fundamentals — timing, principles, idles, onion skin | bounce & idle |
| 09 | Character Animation — walk, run, jump, attacks, sub-pixel | walk cycle |
| 10 | Tiles & Environments — seamless tiles, autotiling, parallax | terrain tileset |
| 11 | Effects & UI — VFX, pixel fonts, 9-slices, HUDs | explosion & HUD |
| 12 | Perspective & Scenes — side, top-down, isometric, composition | isometric room |
| 13 | Workflow, Export & Engines — sprite sheets, scaling, Godot/Unity | ship a sprite sheet |
| 14 | Capstone — **Tiny Quest** asset pack | portfolio piece |
| 15 | ★ Grand Sceneries — skies, mountains, forests, water, cities, interiors | a 128×72 landscape |
| 16 | ★ Living Worlds — ambient loops, palette cycling, weather, day-night | bring a scene to life |
| 17 | ★ Advanced Character Animation — capes, combos, creatures, bosses | a three-hit combo |
| 18 | ★ Cinematic Effects — spells, lightning, explosions, screen effects | a summoning spell |
| 19 | ★ Final Project — **Living Diorama** | portfolio centerpiece |

## Run the site locally

```bash
npm install
npm run docs:dev        # http://localhost:5173
```

Other scripts: `npm run docs:build`, `npm run docs:preview`, `npm run verify:lessons`
(checks every lesson exists, has its walkthrough, quiz and takeaways, and that pixel rows are
rectangular), `npm run verify:scenes` (animated scenes loop without a
jump, stay in their palette and render fast), `npm run scene -- <id> --out x.png` (renders a scene to
PNG), `npm run verify:videos` (checks every embedded YouTube ID still exists).

## Deploy for free

1. Push to a **public** GitHub repository (branch `main`).
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. Push to `main`; [`.github/workflows/deploy-docs.yml`](.github/workflows/deploy-docs.yml)
   builds with the correct base path and publishes to `https://<user>.github.io/<repo>/`.

Alternatives: Netlify ([`netlify.toml`](netlify.toml) included), Cloudflare Pages or Vercel
(build `npm run docs:build`, output `docs/.vitepress/dist`).

## Specs & contributing

The course is spec-driven: [SPEC.md](SPEC.md) (master), [docs/SPEC.md](docs/SPEC.md) (components,
pixel data format, lesson template), [docs/.vitepress/scenes/SPEC.md](docs/.vitepress/scenes/SPEC.md)
(animated scenes), and one `SPEC.md` per module. The curriculum's single source
of truth is [`docs/.vitepress/course.ts`](docs/.vitepress/course.ts).
