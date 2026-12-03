# Lab: ship a sprite sheet

> Draw a 4-frame 16×16 coin (or gem) spin, export it as a game-ready sprite sheet and a
> share-ready preview, then watch it play in a real page or engine.

**Time:** about 60 minutes (plus 15 optional minutes for the engine step).
**You need:** this page. Optional: a text editor and a browser for the HTML test, or Godot 4.

## Goal

By the end you will have three files that together form a tiny, real asset:

| File | Size | Purpose |
| --- | --- | --- |
| `m13-lab-coin-sheet-1x.png` | 64×16 | The game file: 4 frames of 16×16 in a strip |
| `m13-lab-coin-sheet-4x.png` | 256×64 | The preview for sharing and your portfolio |
| `coin-test.html` (optional) | — | A test page that plays the 1× strip, scaled ×4, crisp |

## The canvas

This editor is in animation mode: use **＋ Frame** or **⧉ Duplicate** to add frames, **▶ Play** to
preview, and the **Sprite sheet 1×** / **Sprite sheet 4×** buttons to export. Your work is saved
in this browser.

<PixelEditor :width="16" :height="16" palette="craft16" animate :fps="8" id="m13-lab-coin" title="Coin spin (4 frames)" />

## Steps

### 1. Frame 1: the full face (15 min)

1. Draw a round coin about 12–13 px wide, centred, with a dark outline (ink `#1a1423`). Use the
   circle techniques from [Curves & circles](/modules/02-lines-shapes/02-curves-circles): even
   steps, no lumps.
2. Fill with yellow `#ffd166`. Add orange `#f08a4b` along the lower right as shading (light from
   the top-left).
3. Add a simple emblem: a smaller ring or a symbol in orange. Keep it bold; it must read at 1×.
4. One or two white `#f4f1e8` highlight pixels at the top-left.

**Look for:** the coin is centred, round at 1×, and the top row and bottom row of the canvas are
empty so nothing gets cut off.

### 2. Frame 2: three-quarter turn (10 min)

1. Click **⧉ Duplicate** to copy frame 1.
2. Make the coin narrower: about 9–10 px wide, keeping the **same height** and the **same
   vertical centre**. Redraw the outline as a tall oval.
3. Squash the emblem horizontally too, and keep the shading on the right.

**Look for:** turn on onion skin if your tool has it. Top and bottom edges should line up with
frame 1 exactly.

### 3. Frame 3: edge-on (5 min)

1. Duplicate frame 2 and reduce the coin to a thin vertical bar 2–4 px wide: outline, one column
   of yellow, one of orange.
2. Keep it centred on the same vertical axis as the other frames.

### 4. Frame 4: back to three-quarter (5 min)

1. Duplicate frame 2 and move it to the end with **▶** (move frame right).
2. Shift it 1 px so it sits on the other side of the centre line, as if the coin keeps turning.
   Keep the light from the top-left: shading stays on the right side.

### 5. Test the loop (5 min)

Press **▶ Play**. Try 8 fps, then 10–12 fps. Watch for:

- **Hopping:** the coin moves up/down or left/right. Fix the frame that is off-centre.
- **Size pulsing:** a frame is taller or shorter than the others.
- **Muddy emblem:** simplify it until it reads in the 1× preview while spinning.

### 6. Export (5 min)

1. Click **Sprite sheet 1×**. Open the file: it must be **64×16**, four frames side by side,
   transparent background.
2. Click **Sprite sheet 4×**: **256×64**, same layout, crisp blocks.
3. Optional: in Aseprite, LibreSprite or Pixelorama, recreate the export with the dialogs from
   [Sprite sheets, layers & export](/modules/13-workflow/01-sprite-sheets-export), including a JSON
   data file.

### 7. Play it in a page (optional, 10 min)

Save this as `coin-test.html` in the same folder as your 1× sheet and open it in a browser:

```html
<!doctype html>
<meta charset="utf-8">
<title>Coin test</title>
<style>
  body { margin: 0; height: 100vh; display: grid; place-items: center; background: #3d2b4a; }
  canvas { width: 256px; height: 256px; image-rendering: pixelated; }
</style>
<canvas id="c" width="64" height="64"></canvas>
<script>
  const ctx = document.getElementById('c').getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const sheet = new Image();
  sheet.src = 'm13-lab-coin-sheet-1x.png';
  const SIZE = 16, FRAMES = 4, FPS = 8;
  function draw(t) {
    const f = Math.floor((t / 1000) * FPS) % FRAMES;
    ctx.clearRect(0, 0, 64, 64);
    ctx.drawImage(sheet, f * SIZE, 0, SIZE, SIZE, 24, 24, SIZE, SIZE); // 1× in a 64×64 scene
    requestAnimationFrame(draw);
  }
  sheet.onload = () => requestAnimationFrame(draw);
</script>
```

The canvas is 64×64 game pixels, shown at 256×256 CSS pixels: a ×4 integer scale. Change
`width: 256px; height: 256px` to `320px` (×5) and it stays crisp; try `300px` and watch the coin
become uneven.

::: tip 🖌️ Studio tip
Some browsers block images loaded from `file://` pages for canvases that later read pixels, but
simple drawing like this works. If the coin does not appear, check that the file name matches
exactly and that both files are in the same folder.
:::

### 8. Or play it in Godot 4 (optional, 15 min)

1. New project. In **Project Settings** (Advanced on): *Default Texture Filter* = **Nearest**,
   *Viewport Width/Height* = **320/180**, *Stretch Mode* = **viewport**, *Scale Mode* =
   **integer**.
2. Drag `m13-lab-coin-sheet-1x.png` into the FileSystem dock.
3. Create a scene with a **Node2D** root and add an **AnimatedSprite2D** child.
4. In *Sprite Frames*, choose **New SpriteFrames**, open it, click **Add frames from sprite
   sheet**, pick your PNG, set **Horizontal = 4, Vertical = 1**, select all frames, **Add**.
5. Set the animation speed to 8 FPS, enable **Autoplay on Load** and loop, place the coin
   somewhere on screen and press **F6** to run the scene.

## Reference solution

::: details Reference solution
One possible coin. Notice that the height and the vertical centre never change, the shading
stays on the lower right in every frame, and the edge frame is the same height as the others.

<PixelAnim title="Coin spin, 4 frames" caption="16×16 per frame, 8 fps. Full face, three-quarter, edge, three-quarter." :fps="8" :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b', w: '#f4f1e8' }" :frames="[
  ['................', '.....kkkkkk.....', '...kkyyyyyykk...', '..kyywyyyyyyok..', '..kywyyyyyyyok..', '.kywyyoooyyyyok.', '.kyyyoyyyoyyyok.', '.kyyyoyyyoyyyok.', '.kyyyoyyyoyyyok.', '.kyyyyoooyyyook.', '.kyyyyyyyyyyook.', '..kyyyyyyyyook..', '..koyyyyyyoook..', '...kkooooookk...', '.....kkkkkk.....', '................'],
  ['................', '......kkkkk.....', '.....kyyyyyk....', '....kywyyyyok...', '....kwyyyyyok...', '...kwyyooyyyok..', '...kyyoyyoyyok..', '...kyyoyyoyyok..', '...kyyoyyoyyok..', '...kyyyooyyook..', '...kyyyyyyyook..', '....kyyyyyyok...', '....koyyyyook...', '.....kooooook...', '......kkkkk.....', '................'],
  ['................', '.......kk.......', '......kwyk......', '......kwyk......', '......kyok......', '......kyok......', '......kyok......', '......kyok......', '......kyok......', '......kyok......', '......kyok......', '......kyok......', '......kyok......', '......kook......', '.......kk.......', '................'],
  ['................', '.....kkkkk......', '....kyyyyyk.....', '...kywyyyyok....', '...kwyyyyyok....', '..kwyyooyyyok...', '..kyyoyyoyyok...', '..kyyoyyoyyok...', '..kyyoyyoyyok...', '..kyyyooyyook...', '..kyyyyyyyook...', '...kyyyyyyok....', '...koyyyyook....', '....kooooook....', '.....kkkkk......', '................'],
]" />

The exported 1× sheet (64×16):

<PixelArt caption="The 1× sprite strip exactly as Sprite sheet 1× exports it: frame N starts at x = N × 16." :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b', w: '#f4f1e8' }" :rows="[
  '................................................................',
  '.....kkkkkk...........kkkkk............kk............kkkkk......',
  '...kkyyyyyykk........kyyyyyk..........kwyk..........kyyyyyk.....',
  '..kyywyyyyyyok......kywyyyyok.........kwyk.........kywyyyyok....',
  '..kywyyyyyyyok......kwyyyyyok.........kyok.........kwyyyyyok....',
  '.kywyyoooyyyyok....kwyyooyyyok........kyok........kwyyooyyyok...',
  '.kyyyoyyyoyyyok....kyyoyyoyyok........kyok........kyyoyyoyyok...',
  '.kyyyoyyyoyyyok....kyyoyyoyyok........kyok........kyyoyyoyyok...',
  '.kyyyoyyyoyyyok....kyyoyyoyyok........kyok........kyyoyyoyyok...',
  '.kyyyyoooyyyook....kyyyooyyook........kyok........kyyyooyyook...',
  '.kyyyyyyyyyyook....kyyyyyyyook........kyok........kyyyyyyyook...',
  '..kyyyyyyyyook......kyyyyyyok.........kyok.........kyyyyyyok....',
  '..koyyyyyyoook......koyyyyook.........kyok.........koyyyyook....',
  '...kkooooookk........kooooook.........kook..........kooooook....',
  '.....kkkkkk...........kkkkk............kk............kkkkk......',
  '................................................................',
]" />
:::

## Self-review checklist

- [ ] All four frames are 16×16 and the coin keeps the **same height and vertical centre**.
- [ ] The loop plays without hopping, and the edge frame does not "blink" out of existence.
- [ ] Light direction is consistent: highlight top-left, shading lower right, in every frame.
- [ ] The 1× sheet is **64×16**, PNG, transparent background, no stray pixels.
- [ ] The 4× sheet is **256×64** with crisp, square blocks (no blur when zoomed in).
- [ ] Optional: the test page or Godot scene plays the coin crisp at a whole-number scale.

## Exercises

1. **Timing:** add a 5th frame by duplicating the full face so the coin pauses briefly facing
   the viewer. Does it feel more like a pickup now?
2. **Gem variant:** recolor the coin as a gem with blues from Craft 16 and a faceted highlight.
   Export it as a second sheet.
3. **Shine sweep:** instead of spinning, keep the coin still and move a 2-pixel diagonal
   highlight across it over 4 frames.

## Stretch goals

- Rebuild the animation in **Aseprite**, **LibreSprite** or **Pixelorama**. Tag it `spin`,
  export a sheet **with JSON data**, and open the JSON to find the frame rectangles.
- Export with **1 px spacing** and update the HTML snippet so `drawImage` reads frame N from
  `x = N * (SIZE + 1)`.
- Use the `fit()` function from [Crisp on every screen](/modules/13-workflow/02-scaling-for-screens)
  so your test page scales to any window by whole numbers, with letterbox bars.
- Make a presentation card from [Sharing, critique & your portfolio](/modules/13-workflow/04-sharing-portfolio)
  and post the 4× version with a caption and palette credit.

## What you practiced

- Keeping a **consistent frame size and anchor** across an animation.
- Exporting a **1× PNG strip** for games and a **4× copy** for sharing.
- Reading a sheet with **frame arithmetic** (frame N at x = N × width).
- Displaying pixel art crisply with **`image-rendering: pixelated`**, **`imageSmoothingEnabled = false`**
  and whole-number scaling, in a browser or in Godot.
