# SPEC — Module 00: Start Here

Parent: [../../SPEC.md](../../SPEC.md) · Authoring rules: [../SPEC.md](../SPEC.md)

## Objectives

The learner knows how the course works, has a working drawing setup (the built-in canvas at
minimum, optionally a free desktop editor configured for pixel art), and has the core habits of a
pixel artist: every pixel is a decision, big shapes first, value before color, judge at 1×,
iterate, study ethically and practice daily.

## Pages

| File | Content |
| --- | --- |
| `index.md` | Welcome; who it is for (beginners, no drawing background); what you will be able to do; how every lesson works (table: Why it matters, Concepts with zoomed figures + 1× insets, ▶ Walkthrough with narration, 🎞️ Animation previews, 🎬 Watch, Try it canvases, pitfalls, quiz, takeaways, mark complete); progress in `localStorage`; labs; demo `<PixelPlayer>` (8×8, 6 steps), demo `<PixelAnim>` (blink), demo `<Quiz>` (2 Qs); `<CourseProgress compact />`; suggested schedule; before you start; getting help. |
| `setup.md` | The built-in `PixelEditor` (no install); LibreSprite, Pixelorama, Piskel (free) and Aseprite (paid, source available); comparison table; essential settings (1 px pencil, no AA, pixel-perfect, grid, tiled mode / preview window, shortcuts); mouse vs tablet; importing course palettes (`.hex` / `.gpl`); file organization; setup checklist. `<PixelPlayer>` setting up a 16×16 canvas; `<PixelEditor>` test canvas; quiz; takeaways. |
| `mindset.md` | Thinking in pixels: every pixel is a decision; small → big shapes first; value before color; read at 1×; iterate; study and copy-for-practice ethics (never trace or publish others' work as yours); daily practice. `<PixelArt>` figures, `<PixelPlayer>`, Try-it `<PixelEditor>`, quiz, takeaways. |

`setup.md` and `mindset.md` are lessons → follow the lesson template (walkthrough + quiz + key
takeaways, ≥ 900 words). `index.md` is the welcome page (no word minimum, but keep it rich).

## Must cover

| Page | Must cover |
| --- | --- |
| index | Lesson anatomy table; narration toggle; 1× insets; progress is local only; labs at module end; schedule (~45–55 h). |
| setup | Only tool facts we are confident about; every instruction also works in the built-in canvas; palette import via `<PaletteSwatch>`. |
| mindset | Ethics of studies (credit, do not publish copies, never trace); one Do/Avoid pair; a value-before-color figure. |

## Acceptance

- All three pages exist; `node scripts/verify-lessons.mjs` reports no problems for module 00.
- Links only to pages in `course.ts`, `/progress`, `/sketchbook` and `/reference/*`.
- All pixel art original; rows rectangular; every color letter defined.
