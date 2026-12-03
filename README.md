# Pixel Craft — pixel art from first pixel to finished game assets

A free, hands-on course that takes complete beginners from "what is a pixel?" to designing,
animating and shipping cohesive game art.

**15 modules · ~70 lessons · 14 hands-on labs · a portfolio capstone.**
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

## Run the site locally

```bash
npm install
npm run docs:dev        # http://localhost:5173
```

Other scripts: `npm run docs:build`, `npm run docs:preview`, `npm run verify:lessons`
(checks every lesson exists, has its walkthrough, quiz and takeaways, and that pixel rows are
rectangular), `npm run verify:videos` (checks every embedded YouTube ID still exists).

## Deploy for free

1. Push to a **public** GitHub repository (branch `main`).
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. Push to `main`; [`.github/workflows/deploy-docs.yml`](.github/workflows/deploy-docs.yml)
   builds with the correct base path and publishes to `https://<user>.github.io/<repo>/`.

Alternatives: Netlify ([`netlify.toml`](netlify.toml) included), Cloudflare Pages or Vercel
(build `npm run docs:build`, output `docs/.vitepress/dist`).

## Specs & contributing

The course is spec-driven: [SPEC.md](SPEC.md) (master), [docs/SPEC.md](docs/SPEC.md) (components,
pixel data format, lesson template), and one `SPEC.md` per module. The curriculum's single source
of truth is [`docs/.vitepress/course.ts`](docs/.vitepress/course.ts).
