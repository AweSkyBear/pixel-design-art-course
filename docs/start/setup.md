# Set up your tools

> After this lesson you will have a working pixel-art setup: the in-browser canvas ready to go,
> optionally a free desktop editor configured with the settings that matter, and the course
> palettes loaded.

## Why it matters

Open a normal painting app, pick the default brush, draw a short diagonal stroke and zoom in: you
will find a fuzzy edge of half-transparent pixels and little L-shaped clumps where your hand
wobbled. Nothing is "wrong" with you; the tool is simply built to hide pixels. Pixel art needs the
opposite: a hard pencil that paints exactly one pixel, exactly the color you picked.

The good news is that setting this up takes ten minutes and costs nothing. The even better news:
you do not need to install anything to start this course.

## Option 1: the built-in canvas (no install)

Every lesson has a practice canvas right in the page, and the [Sketchbook](/sketchbook) has free
canvases from 16×16 to 64×64. It already has the right settings: a hard 1-pixel pencil, no
smoothing, a grid and live 1× and 2× previews. It saves your work automatically in your browser
and can export PNGs and sprite sheets.

| Key | Tool / action |
| --- | --- |
| <kbd>B</kbd> | Pencil |
| <kbd>E</kbd> | Eraser (right-click also erases) |
| <kbd>G</kbd> | Fill bucket |
| <kbd>L</kbd> | Line |
| <kbd>I</kbd> | Color picker (eyedropper) |
| <kbd>M</kbd> | Toggle horizontal mirror (symmetry) |
| <kbd>#</kbd> | Toggle grid |
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Y</kbd> | Undo / redo (<kbd>Cmd</kbd> on a Mac) |

The letters B, E, G, L and I are the same ones Aseprite and LibreSprite use, so the habit carries
over if you move to a desktop editor later. Click on the canvas first so it receives the keys.

Test it right now: draw anything, then reload the page. Your drawing should still be there.

<PixelEditor :width="16" :height="16" palette="craft16" id="m00-setup-test" title="Setup test canvas" />

::: tip 🖌️ Studio tip
Keep **Pixel-perfect** ticked. It removes the L-shaped corners (called *doubles*) that appear when
you draw freehand strokes. You will see exactly what it does in the walkthrough below.
:::

The built-in canvas is enough for every lesson and lab in this course. A desktop editor adds layers,
a full animation timeline, bigger canvases and files you own on disk, which matters once you
start making assets for a game.

## Option 2: a desktop editor

There are many pixel-art editors. These four are well known, actively used and enough for
anything in this course. Lessons give steps that work in all of them, and always in the built-in
canvas too.

### LibreSprite (free)

An open-source fork of an older, GPL-licensed version of Aseprite. It feels very similar to
Aseprite: same layout, same core shortcuts, layers and an animation timeline. Download it from
[libresprite.github.io](https://libresprite.github.io/). A great choice if you want the Aseprite
workflow without paying.

### Pixelorama (free)

An open-source editor built with the Godot game engine, available for Windows, macOS and Linux,
with a version that runs in the browser. It has layers, animation with onion skinning, a
pixel-perfect pencil option, mirroring and a tile mode for checking seamless tiles. Get it from
[orama-interactive.itch.io/pixelorama](https://orama-interactive.itch.io/pixelorama).

### Piskel (free, in the browser)

A simple, open-source editor that runs in the browser at
[piskelapp.com](https://www.piskelapp.com/). Very quick to start, with a live animation preview,
onion skin and easy GIF and sprite-sheet export. Ideal for small animated sprites; less suited to
large scenes.

### Aseprite (paid, the de-facto standard)

The editor most professional pixel artists and indie studios use. It is a one-time purchase
(around US $20) from [aseprite.org](https://www.aseprite.org/) and stores such as Steam and itch.io.
Its source code is public, and its license allows you to **compile it yourself for personal use**
for free; the build instructions are in the project's repository. Compiling takes some technical
patience, so many people simply buy it once they are sure they enjoy pixel art.

### Comparison

| Editor | Cost | Runs on | Animation | Best for |
| --- | --- | --- | --- | --- |
| Built-in canvas | Free | Any modern browser | Simple frames, onion skin | Lessons, labs, quick studies |
| Piskel | Free, open source | Browser | Yes, live preview | Small animated sprites, GIFs |
| Pixelorama | Free, open source | Windows, macOS, Linux, browser | Yes, timeline | A full free editor |
| LibreSprite | Free, open source | Windows, macOS, Linux | Yes, timeline | Aseprite-style workflow for free |
| Aseprite | Paid (or compile yourself) | Windows, macOS, Linux | Yes, full timeline, tags | The industry standard, game assets |

::: tip 🖌️ Studio tip
Do not spend a week choosing. Pick one, learn its five most important shortcuts, and switch later
if you need to. Your skills transfer completely; only the menus change.
:::

## Essential settings

Whatever editor you use, check these once. Menu names differ between editors, so look for the
idea, not the exact label.

1. **Pencil, size 1.** Use the pencil tool, not a brush, at 1 pixel. Larger sizes are fine for
   blocking big areas, but finish with 1 pixel.
2. **No anti-aliasing, no smoothing.** Dedicated pixel editors do this by default. In
   general-purpose painting programs, use the hard-edged *Pencil* tool rather than the brush, and
   when you resize images choose **Nearest Neighbor** (sometimes called "None" or "Hard edges").
3. **Pixel-perfect mode on** for freehand strokes. In Aseprite it is a checkbox in the pencil's
   toolbar; Pixelorama has a *Pixel Perfect* toggle in the tool options; the built-in canvas has a
   checkbox under the canvas.
4. **Grid on** when you zoom in, so you can count pixels. Most editors also have a pixel grid that
   appears automatically at high zoom.
5. **A 1× preview always visible.** Aseprite and Pixelorama have a preview panel; you can also open
   a second view of the same file at 100% or 200%. The built-in canvas shows 1× and 2× next to the
   canvas.
6. **Tiled mode** for later, when you draw tiles (Module 10): it repeats your canvas around itself so
   you can see seams. Aseprite and Pixelorama both have one in the View menu.
7. **Transparent background and RGB color mode** for new files. You can switch to indexed color later
   when you work with fixed palettes.
8. **Zoom in whole steps** (200%, 400%, 800%) so every pixel stays the same size on screen.

The universal shortcuts worth learning on day one: pencil, eraser, fill, eyedropper, undo and redo.
A full list for the common editors is in the [cheat sheets](/reference/cheatsheets).

## Mouse, trackpad or tablet?

- **Mouse**: the best all-round choice. Pixel art is mostly single, precise clicks, which a mouse
  does perfectly.
- **Trackpad**: workable, especially if you zoom in far and use the line tool for longer strokes.
- **Drawing tablet**: lovely for long flowing curves and sketching, but not required. If you use
  one, turn off pressure affecting brush size, so every stroke stays exactly 1 pixel.
- **Touchscreen tablet**: the built-in canvas works with a finger or stylus; zoom the page so cells
  are big enough to hit.

## Load the course palettes

The course uses a small set of named palettes. The default is **Craft 16**: sixteen colors with
hue-shifted ramps for skin, foliage, water, wood, metal and fire. Click a swatch to copy its hex
code, or download the whole palette.

<PaletteSwatch name="craft16" />

- **`.gpl`** is the GIMP palette format. It is the safest choice: GIMP, Aseprite, LibreSprite and
  Pixelorama can all load it.
- **`.hex`** is a plain list of hex codes, one per line, the same format Lospec offers. Handy for
  tools that accept a hex list, or for pasting colors by hand.

In Aseprite and LibreSprite you load a palette from the menu above the palette panel; in Pixelorama,
from the palette panel's import option; in Piskel, from the palette section. If an editor refuses a
file, copy the hex codes in by hand: sixteen colors take two minutes. All course palettes are on the
[Course palettes](/reference/palettes) page.

## Organize your files

You will make a lot of small files. A little order now saves real frustration in Module 13.

```
pixelcraft/
  01-pixels-canvas/
    lab-icons.aseprite        ← source file (layers, frames)
    lab-icons.png             ← export at 1×
    lab-icons_x4.png          ← scaled copy for sharing
  02-lines-shapes/
  sketchbook/
    2026-12-03_potion.png
  palettes/
    craft16.gpl
```

- **Keep the source file** in your editor's own format (`.aseprite`, `.pxo` for Pixelorama,
  `.piskel` for Piskel). It keeps layers and frames.
- **Export PNG, never JPEG.** JPEG compression smears pixels into blotchy noise.
- **Export at 1×** for game engines; make separate **whole-number scaled copies** (×4, ×8) with
  nearest-neighbor scaling for sharing online.
- **Date your sketchbook files.** Looking back at month-old drawings is the best motivation there is.
- In the built-in canvas, use the export buttons to save PNGs; browser storage can be cleared.

## Setup checklist

Tick these off once, and you are ready for Module 01:

- ☐ I drew on the built-in test canvas above, reloaded the page and my drawing was still there.
- ☐ (Optional) I installed or opened a desktop editor: LibreSprite, Pixelorama, Piskel or Aseprite.
- ☐ My pencil is 1 pixel, with no anti-aliasing, and pixel-perfect mode is on.
- ☐ The grid shows when I zoom in, and I can see a 1× preview while I draw.
- ☐ I know the keys for pencil, eraser, fill, eyedropper, undo and redo.
- ☐ Craft 16 is loaded as a palette (or I can copy its hex codes).
- ☐ I have a `pixelcraft/` folder, and I know how to export a PNG at 1× and a scaled copy.

## ▶ Walkthrough

<PixelPlayer
  title="Setting up a 16×16 canvas and drawing a first test sprite"
  :colors="{ k: '#1a1423', n: '#d9a066', g: '#a8a0b8', r: '#c83f49', d: '#7a2e3a', w: '#f4f1e8' }"
  :steps="[
    { label: 'New 16×16 canvas', rows: ['................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................'], say: 'Create a new sprite sixteen pixels wide and sixteen tall, with a transparent background and RGB color mode. Turn on the grid and zoom in to a whole step, like eight hundred percent.' },
    { label: 'Freehand test, no fix', rows: ['................', '......k.........', '.....kk.........', '....kk..........', '...kk...........', '..kk............', '.kk.............', '................', '................', '................', '................', '................', '................', '................', '................', '................'], say: 'Draw a quick diagonal stroke with the pencil and pixel perfect turned off. See the little L shaped corners? Those extra pixels are called doubles. They make lines look thick and jagged.', mark: [[2, 6], [3, 5], [4, 4], [5, 3], [6, 2]] },
    { label: 'Pixel-perfect on', rows: ['................', '......k.........', '.....k..........', '....k...........', '...k............', '..k.............', '.k..............', '................', '................', '................', '................', '................', '................', '................', '................', '................'], say: 'Now the same stroke with pixel perfect turned on. The editor removes the corner pixels as you draw, leaving a clean line exactly one pixel wide.' },
    { label: 'Outline a potion', rows: ['................', '......kkkk......', '......k..k......', '......kkkk......', '......k..k......', '......k..k......', '.....k....k.....', '....k......k....', '...k........k...', '...k........k...', '...k........k...', '...k........k...', '....k......k....', '.....kkkkkk.....', '................', '................'], say: 'Clear the test and draw a real sprite: a small potion bottle. Start with the outline in the darkest color of the palette: a cork, a narrow neck and a round belly.' },
    { label: 'Flat colors', rows: ['................', '......kkkk......', '......knnk......', '......kkkk......', '......kggk......', '......kggk......', '.....kggggk.....', '....kggggggk....', '...krrrrrrrrk...', '...krrrrrrrrk...', '...krrrrrrrrk...', '...krrrrrrrrk...', '....krrrrrrk....', '.....kkkkkk.....', '................', '................'], say: 'Fill with flat colors picked from the course palette: sand for the cork, a pale grey for the empty glass, and red for the liquid. Use the fill bucket here; it is faster and leaves no gaps.' },
    { label: 'Shadow and shine', rows: ['................', '......kkkk......', '......knnk......', '......kkkk......', '......kggk......', '......kggk......', '.....kwgggk.....', '....kggggggk....', '...krrrrrrrdk...', '...kwrrrrrrdk...', '...kwrrrrrrdk...', '...krrrrrrddk...', '....krrrrddk....', '.....kkkkkk.....', '................', '................'], say: 'Add a darker red on the lower right, away from the light, and a few white pixels on the left for the shine of the glass. Six colors in total.' },
    { label: 'Judge at 1x and save', say: 'Look at the small preview: it reads as a potion even at its real size. Save the source file, export a PNG at 1 times, and your setup is done.' },
  ]"
/>

## Try it

Use the setup test canvas above (it keeps your drawing) or your desktop editor:

1. Draw a diagonal stroke freehand with **Pixel-perfect** off, then undo and draw it again with it on.
   Compare the two.
2. Draw the potion from the walkthrough, or any small object on your desk, in at most six colors.
3. Export it as a PNG. In a desktop editor, also save the source file into your new folder structure.

## Common pitfalls

::: warning Using a brush instead of a pencil
Brushes in most programs are soft and anti-aliased, leaving half-transparent edge pixels you cannot
see until you zoom in. If you see faint fringes around your strokes, switch to the pencil.
:::

::: warning Resizing with smoothing
Scaling an image with the default (bilinear or bicubic) setting blurs every edge. Always scale by
whole numbers with **nearest neighbor**.
:::

::: warning Saving as JPEG
JPEG is built for photos. It adds color noise around every hard edge. Use PNG for everything.
:::

::: warning Tool-hopping
Switching editors every week feels productive but is not. The skills in this course are the same in
every tool; settle on one and practice.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which tool should you draw pixel art with?', options: ['A soft round brush at size 1', 'A hard pencil at size 1 with no anti-aliasing', 'The smudge tool'], answer: 1, explain: 'Brushes add half-transparent edge pixels. The hard pencil paints exactly one pixel in exactly the chosen color.' },
  { q: 'What does pixel-perfect mode do?', options: ['Removes L-shaped corner pixels (doubles) from freehand strokes', 'Scales your sprite to fit the screen', 'Limits you to 16 colors'], answer: 0, explain: 'It cleans up the extra corner pixels that freehand strokes create, so lines stay one pixel thin.' },
  { q: 'You want to post your 32×32 sprite online. How should you enlarge it?', options: ['Bicubic resize to 500×500', 'Save as JPEG at maximum quality', 'Nearest-neighbor resize by a whole number, such as ×8'], answer: 2, explain: 'Whole-number nearest-neighbor scaling keeps every pixel a crisp, equal-sized square.' },
  { q: 'Which palette file format is the most widely supported by pixel-art editors?', options: ['.gpl (GIMP palette)', '.docx', '.jpg'], answer: 0, explain: 'The GIMP palette format is read by GIMP, Aseprite, LibreSprite, Pixelorama and many more.' },
]" />

## Key takeaways

- You can do the **whole course in the browser**: the built-in canvas is already set up correctly
  and autosaves.
- Free desktop editors: **LibreSprite**, **Pixelorama**, **Piskel**. **Aseprite** is the paid
  industry standard and can be compiled from source for personal use.
- The essentials: **1-pixel pencil, no anti-aliasing, pixel-perfect on, grid on, a 1× preview**.
- Load the course palettes from the `.gpl` or `.hex` downloads.
- Keep **source files plus 1× PNG exports**, never JPEG, and enlarge only by whole numbers with
  nearest neighbor.
