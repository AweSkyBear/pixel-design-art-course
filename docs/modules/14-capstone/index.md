# Capstone: Tiny Quest

> Design and finish a small, cohesive game asset pack: a hero, a few enemies, a tileset, items,
> UI, an effect and one scene that shows it all working together.

<div class="pixel-row">
<PixelArt caption="A Tiny Quest mock-up at 32×24: hero, slime, coin and a grass tile, all in one palette, one outline style and one light direction." :colors="{ c: '#7fd1e8', w: '#f4f1e8', k: '#1a1423', d: '#7a2e3a', s: '#d9a066', b: '#3b7dd8', y: '#ffd166', n: '#1f3f6e', o: '#f08a4b', g: '#4d9b54', l: '#a7d468', m: '#6b4e71', e: '#3d2b4a' }" :rows="['cccccccccccccccccccccccckkkkcccc', 'cccwwcccccccccccccccccckyyyykccc', 'ccwwwwcccccccccccccccckywyyyokcc', 'cwwwwwwccccckkkkcccccckyyyyyokcc', 'ccccccccccckddddkccccckyyyyyokcc', 'cccccccccckddddddkcccckyyyyookcc', 'cccccccccckdssssskccccckyoookccc', 'ccccccccccksksskskcccccckkkkcccc', 'ccccccccccksssssskcccccccccccccc', 'cccccccccccksssskccccccccccccccc', 'cccccccccckbbbbbbkcccccckkkccccc', 'cccccccccksbbbbbbskcccckgggkcccc', 'cccccccccksbyyyybskccckgwgggkccc', 'cccccccccckbbbbbbkcccckgkggkkccc', 'ccccccccccknnkknnkccckggggggkccc', 'cccccccccckddkkddkccckgggggekccc', 'llglllgllkkkklgkkkklllkkkkkkllgl', 'gggggggggggggggggggggggggggggggg', 'mgmmgmmmmgmmgmmmmgmmgmmmmgmmgmmm', 'mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm', 'mmmemmmmmmmemmmmmmmemmmmmmmemmmm', 'mmmmmmemmmmmmmemmmmmmmemmmmmmmem', 'memmmmmmmemmmmmmmemmmmmmmemmmmmm', 'mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm']" />
<PixelAnim title="Hero idle" caption="Two frames, the body dips one pixel. Small and simple is enough for a capstone." :fps="3" :colors="{ k: '#1a1423', d: '#7a2e3a', s: '#d9a066', b: '#3b7dd8', y: '#ffd166', n: '#1f3f6e' }" :frames="[['................', '......kkkk......', '.....kddddk.....', '....kddddddk....', '....kdsssssk....', '....kskssksk....', '....kssssssk....', '.....kssssk.....', '....kbbbbbbk....', '...ksbbbbbbsk...', '...ksbyyyybsk...', '....kbbbbbbk....', '....knnkknnk....', '....kddkkddk....', '...kkkk..kkkk...', '................'], ['................', '................', '......kkkk......', '.....kddddk.....', '....kddddddk....', '....kdsssssk....', '....kskssksk....', '....kssssssk....', '.....kssssk.....', '....kbbbbbbk....', '...ksbbbbbbsk...', '...ksbyyyybsk...', '....knnkknnk....', '....kddkkddk....', '...kkkk..kkkk...', '................']]" />
</div>

## What you will make

Tiny Quest is an imaginary top-down or side-view adventure game. You are its only artist. Your job
is not to make the game; it is to make an **asset pack** that a programmer could drop into an
engine, and that looks like it belongs to **one** game.

| Asset | Contents | Size (suggested) |
| --- | --- | --- |
| **Hero** | Idle (2–4 frames) + walk (4–6 frames), one direction minimum | 16×16 per frame |
| **Characters** | 3 total: 2 enemies + 1 NPC (or 3 enemies), each with a 2-frame idle | 16×16 |
| **Tileset** | Ground, path or water edge, a wall or cliff, 2–3 decorations | 16×16 tiles, 9–20 tiles |
| **Items / icons** | 6 pickups or inventory icons (coin, key, potion, …) | 16×16 (or 8×8) |
| **UI / HUD** | Health display, a dialog or menu panel (9-slice), one button | Built at game resolution |
| **Effect** | One animated effect: hit spark, dust puff, pickup sparkle or magic | 16×16 to 32×32, 4–6 frames |
| **Showcase scene** | A mock-up screen using everything above | 320×180 (or a 64×64 vignette) |

## Why a capstone

Each module so far trained one skill in isolation. Real projects ask for all of them at once, and
the hard part is not any single sprite: it is **consistency**. Same palette, same outline rules,
same light, same level of detail, from the hero to the smallest icon. Finishing a coherent pack
also gives you the best possible portfolio piece (see
[Sharing, critique & your portfolio](/modules/13-workflow/04-sharing-portfolio)).

## Scope and timeline

Plan for **8–12 hours** spread over one to three weeks. Short sessions with fresh eyes beat one
marathon.

| Phase | Lesson | Time | Output |
| --- | --- | --- | --- |
| 1. Direction | [Brief, art direction & style guide](/modules/14-capstone/01-art-direction) | 1–1.5 h | Brief, constraints, moodboard, style guide sheet |
| 2. Hero | [Build guide](/modules/14-capstone/02-build) M1 | 2–3 h | Hero idle + walk |
| 3. Cast & world | Build guide M2–M3 | 2–3 h | 3 characters, tileset |
| 4. Details | Build guide M4–M5 | 1.5–2 h | 6 items, HUD, effect |
| 5. Scene | Build guide M6 | 1 h | Showcase mock-up |
| 6. Polish & ship | [Polish, present & ship](/modules/14-capstone/03-polish-ship) | 1–1.5 h | Consistency pass, exports, presentation sheet, post |

::: tip 🖌️ Studio tip
Scope is a skill. If you are running out of time, cut **quantity** (two enemies instead of three,
four walk frames instead of six), never **consistency**. A small pack that clearly belongs
together beats a big pack that does not.
:::

## Tools

Everything can be done in the course's in-page editors: each milestone has one, sized for the
task, and they autosave in your browser. For the tileset and the 320×180 scene a desktop tool is
more comfortable: **Aseprite** (paid), or the free **LibreSprite** or **Pixelorama**. See
[Set up your tools](/start/setup).

## Rubric

Use this to judge your own pack (or ask a friend to). Aim for "Solid" everywhere and "Strong" in
two or three rows.

| Criterion | Getting there | Solid | Strong |
| --- | --- | --- | --- |
| **Readability** | Some sprites hard to read at 1× | Every sprite reads at 1× on the game background | Clear silhouettes; enemies, items and hero are instantly distinguishable |
| **Consistency** | Mixed outline styles, palettes or detail levels | One palette, one outline rule, one light direction | Pack looks like one artist made it for one game on one day |
| **Color & value** | Values merge in greyscale | Hero and items stand out from tiles in greyscale | Deliberate value hierarchy guides the eye in the scene |
| **Animation** | Frames hop or pop | Smooth loops, steady anchor, sensible timing | Appeal: anticipation, overlap or squash used where it helps |
| **Tiles** | Visible seams | Tiles connect seamlessly; repetition not distracting | Transitions and decorations make the scene feel designed |
| **Technical** | JPG, wrong sizes, blurry previews | PNG sheets at 1×, consistent frame sizes, clear file names | Sheets + JSON or engine-ready setup, tested in an engine or canvas |
| **Presentation** | Raw files only | Presentation sheet at integer scale with palette and credits | Animated previews, process shots and a clear caption |

## Prerequisites

You should have worked through Modules 01–13, or at least: shapes and outlines
([Module 02](/modules/02-lines-shapes/)), color ([Module 03](/modules/03-color/)), shading
([Module 04](/modules/04-shading/)), sprites ([Module 06](/modules/06-sprites/)), animation
([Module 08](/modules/08-animation/)), tiles ([Module 10](/modules/10-tiles/)), effects and UI
([Module 11](/modules/11-effects-ui/)) and export ([Module 13](/modules/13-workflow/)).

## Start here

Begin with [Brief, art direction & style guide](/modules/14-capstone/01-art-direction). Twenty
minutes of decisions there will save you hours of redrawing later.
