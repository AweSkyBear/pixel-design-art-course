# Pixel art in Godot, Unity & the web

> After this lesson you can import pixel art into Godot 4, Unity or a plain HTML canvas so it
> stays sharp, scales by whole numbers and moves without shimmering.

## Why it matters

Game engines are built for every kind of art, and their defaults are chosen for smooth, high
resolution images. Drop a 16×16 sprite into a fresh project and the engine will helpfully blur it,
compress it, shrink it into mipmaps and move it half a pixel at a time. The result looks like a
watercolour of your sprite.

Every engine can display pixel art perfectly; it just needs four things switched the pixel-art
way. Once you know the four, you will recognise them in any engine, even ones not covered here.

| Problem | What you see | The setting that fixes it |
| --- | --- | --- |
| **Filtering** | Blurry, soft edges | Nearest / Point filtering |
| **Compression** | Wrong or blotchy colors | Lossless / no compression |
| **Scaling** | Pixels of different widths | Low internal resolution, integer scale |
| **Sub-pixel positions** | Sprites shimmer or wobble while moving | Snap positions to the pixel grid |

## Filtering: blurry vs crisp

When an engine draws a texture bigger than its real size, it has to decide what color goes
between two pixels. **Linear** (bilinear) filtering blends neighbours, which is lovely on photos
and terrible on pixel art. **Nearest** (called **Point** in Unity) just repeats the closest pixel.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Linear filtering: the outline melts into the sky and the coin looks out of focus." :colors="{ c: '#7fd1e8', m: '#a3a89a', y: '#ffd166' }" :rows="['cccccc', 'ccmmcc', 'cmyymc', 'cmyymc', 'cmyymc', 'ccmmcc']" />
<PixelArt verdict="good" caption="Nearest filtering: the exact pixels you drew, outline and highlight intact." :colors="{ c: '#7fd1e8', k: '#1a1423', y: '#ffd166', w: '#f4f1e8' }" :rows="['cccccc', 'cckkcc', 'ckyykc', 'ckwykc', 'ckyykc', 'cckkcc']" />
</div>

## Godot 4

Godot is free, open source and very friendly to pixel art. These settings are for Godot 4.3 or
later; open **Project → Project Settings** and switch on **Advanced Settings** (top right) to see
all of them.

### 1. Default texture filter

**Rendering → Textures → Canvas Textures → Default Texture Filter = Nearest.**

This makes every 2D node use nearest filtering unless you say otherwise. Individual nodes have the
same option under **CanvasItem → Texture → Filter** (leave it on *Inherit*).

### 2. Internal resolution and integer scaling

Under **Display → Window**:

| Setting | Value | Why |
| --- | --- | --- |
| Size → Viewport Width / Height | `320` / `180` | Your internal resolution |
| Size → Window Width / Height Override | `1280` / `720` | Starting window size (×4) |
| Stretch → Mode | `viewport` | Renders at 320×180, then scales the finished image |
| Stretch → Aspect | `keep` | Adds bars instead of stretching |
| Stretch → Scale Mode | `integer` | Only whole-number scales (Godot 4.2+) |

Stretch mode `viewport` gives true low-resolution rendering: everything, including rotation and
movement, lands on the 320×180 grid. Stretch mode `canvas_items` renders at window resolution
instead, which allows smoother movement and crisp high-resolution text, but rotated or scaled
sprites can show pixels smaller than your game pixels. Start with `viewport`; switch only if you
have a reason.

### 3. Snapping

Under **Rendering → 2D → Snap**, enable **Snap 2D Transforms to Pixel** (and optionally **Snap
2D Vertices to Pixel**). Positions are rounded to whole pixels when drawing, which removes most
shimmer from moving sprites and cameras.

The same settings, as they appear in `project.godot`:

```ini
[display]

window/size/viewport_width=320
window/size/viewport_height=180
window/size/window_width_override=1280
window/size/window_height_override=720
window/stretch/mode="viewport"
window/stretch/aspect="keep"
window/stretch/scale_mode="integer"

[rendering]

textures/canvas_textures/default_texture_filter=0
2d/snap/snap_2d_transforms_to_pixel=true
```

(`default_texture_filter=0` means *Nearest*; `1` is the default *Linear*.)

### 4. Import settings

Select a PNG in the FileSystem dock and open the **Import** tab. For 2D sprites the defaults are
already close: **Compress → Mode = Lossless** and **Mipmaps → Generate = off**. If a file was
detected as 3D, choose the **2D** preset and click **Reimport**. Use the **Preset** menu → *Set
as Default for Texture2D* to apply your choice to every future import.

Godot 3 had a "2D Pixel" import preset with a filter checkbox. In Godot 4 filtering moved to the
project setting and the nodes, so do not look for it in the import dock.

### 5. Playing a sprite sheet

For a quick test, a `Sprite2D` can show one frame of a strip:

```gdscript
extends Sprite2D

const FPS := 8.0
var time := 0.0

func _ready() -> void:
	hframes = 4  # the strip has 4 frames side by side

func _process(delta: float) -> void:
	time += delta
	frame = int(time * FPS) % hframes
```

For real characters, use an **AnimatedSprite2D**: create a new *SpriteFrames* resource, click
**Add frames from sprite sheet**, set the horizontal and vertical frame counts, select the frames
and set the animation speed in FPS.

## Unity

Unity needs a few more switches, but the same four ideas apply.

### 1. Texture import settings

Select your PNG in the Project window and set, in the Inspector:

| Setting | Value |
| --- | --- |
| Texture Type | Sprite (2D and UI) |
| Sprite Mode | Single (one image) or Multiple (a sheet) |
| **Pixels Per Unit** | Your tile size, e.g. `16`, the same for every asset |
| **Filter Mode** | Point (no filter) |
| **Compression** | None |
| Advanced → Generate Mip Maps | Off |

Click **Apply**. For a sheet, open the **Sprite Editor**, choose **Slice → Type: Grid By Cell
Size**, enter the frame size (e.g. 16×16) and any padding, then **Slice** and **Apply**.

**Pixels Per Unit (PPU)** decides how many texture pixels make one Unity unit. If tiles are
16×16 and PPU is 16, one tile is exactly one unit, which makes grids and physics easy. If two
assets have different PPU values, their pixels end up different sizes on screen.

To stop setting this by hand, an editor script (save it in a folder named `Editor`) can apply the
settings to every texture in a folder:

```csharp
using UnityEditor;
using UnityEngine;

public class PixelArtImporter : AssetPostprocessor
{
    void OnPreprocessTexture()
    {
        if (!assetPath.Contains("/PixelArt/")) return;

        var importer = (TextureImporter)assetImporter;
        importer.textureType = TextureImporterType.Sprite;
        importer.spritePixelsPerUnit = 16;
        importer.filterMode = FilterMode.Point;
        importer.textureCompression = TextureImporterCompression.Uncompressed;
        importer.mipmapEnabled = false;
    }
}
```

### 2. Pixel Perfect Camera

Add the **Pixel Perfect Camera** component to your main camera. In a project using the Universal
Render Pipeline (URP) with the 2D Renderer it is built in; for the built-in render pipeline,
install the **2D Pixel Perfect** package from the Package Manager.

| Property (URP) | Value |
| --- | --- |
| Assets Pixels Per Unit | Same as your sprites, e.g. `16` |
| Reference Resolution | `320` × `180` |
| Crop Frame | Letterbox, Pillarbox or Windowbox to add bars on odd screens |
| Grid Snapping | Upscale Render Texture (true low-res) or Pixel Snapping |

The component sets the camera size for you and only allows whole-number zoom. **Upscale Render
Texture** renders at 320×180 and scales up the finished image, the same idea as Godot's
`viewport` mode. **Pixel Snapping** keeps full resolution but snaps sprites to the pixel grid.

## The web: HTML canvas

A plain `<canvas>` is the smallest possible engine. Two lines matter: CSS
`image-rendering: pixelated` for the scaled display, and `imageSmoothingEnabled = false` for
drawing scaled images inside the canvas.

```html
<canvas id="game" width="320" height="180"></canvas>
<style>
  body { margin: 0; background: #0d0b14; display: grid; place-items: center; height: 100vh; }
  #game { width: 1280px; height: 720px; image-rendering: pixelated; }
</style>
<script>
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false; // set again after any change to canvas.width/height

  const sheet = new Image();
  sheet.src = 'coin-sheet.png'; // 4 frames of 16×16 in a strip
  const FRAME = 16, FRAMES = 4, FPS = 8;
  let x = 40.0; // positions may be fractional...

  function draw(time) {
    const f = Math.floor((time / 1000) * FPS) % FRAMES;
    x += 0.3;
    if (x > 320) x = -FRAME;
    ctx.fillStyle = '#7fd1e8';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // ...but draw at whole pixels
    ctx.drawImage(sheet, f * FRAME, 0, FRAME, FRAME, Math.round(x), 80, FRAME, FRAME);
    requestAnimationFrame(draw);
  }
  sheet.onload = () => requestAnimationFrame(draw);
</script>
```

For a canvas that fills any window with whole-number scaling and letterbox bars, reuse the `fit()`
function from the [previous lesson](/modules/13-workflow/02-scaling-for-screens) instead of the
fixed `1280px` width. Remember that changing `canvas.width` or `canvas.height` resets the context,
including `imageSmoothingEnabled`, so set it again afterwards.

::: tip 🖌️ Studio tip
Web game libraries have the same switches under different names. In Phaser it is the `pixelArt:
true` game config option; in PixiJS it is setting a texture's scale mode to nearest. Look for
"nearest", "point" or "pixel art" in any engine's docs.
:::

## Snapping to the pixel grid

Even with perfect filtering and scaling, motion can ruin pixel art. A sprite at x = 40.3 does not
exist on a pixel grid. Depending on the engine it will be blurred across two pixels, or it will
jump between 40 and 41 on different frames while the camera jumps differently, which reads as
**shimmer** or **jitter**.

The cure is to keep your **logic** precise but **draw** on whole pixels:

- **Godot:** *Snap 2D Transforms to Pixel*, plus `viewport` stretch mode.
- **Unity:** Pixel Perfect Camera with *Pixel Snapping* or *Upscale Render Texture*.
- **Canvas / custom engines:** `Math.round()` the draw position (as in the code above), and round
  the camera position the same way.

::: warning Smooth cameras
Camera smoothing and easing produce fractional positions every frame. Snap the camera after
smoothing, or the whole world shimmers while the player stands still.
:::

## ▶ Walkthrough

<PixelPlayer
  title="A coin on a low-resolution game screen"
  :colors="{ c: '#7fd1e8', g: '#4d9b54', k: '#1a1423', y: '#ffd166', w: '#f4f1e8', m: '#a3a89a' }"
  :steps="[
    { label: 'The game screen', rows: ['cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'gggggggggggggggggggggggg', 'gggggggggggggggggggggggg', 'gggggggggggggggggggggggg'], say: 'Think of this grid as a tiny game screen at its internal resolution. Every cell is one game pixel, and the engine will scale the whole screen up by a whole number at the end.' },
    { label: 'Place the sprite', rows: ['cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'ccccccckkccccccccccccccc', 'cccccckyykcccccccccccccc', 'cccccckwykcccccccccccccc', 'cccccckyykcccccccccccccc', 'ccccccckkccccccccccccccc', 'gggggggggggggggggggggggg', 'gggggggggggggggggggggggg', 'gggggggggggggggggggggggg'], say: 'A small coin sprite is placed at a whole pixel position, x six, y six. Every sprite pixel lines up with exactly one screen pixel.' },
    { label: 'Linear filter: blur', rows: ['cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccmmccccccccccccccc', 'ccccccmyymcccccccccccccc', 'ccccccmyymcccccccccccccc', 'ccccccmyymcccccccccccccc', 'cccccccmmccccccccccccccc', 'gggggggggggggggggggggggg', 'gggggggggggggggggggggggg', 'gggggggggggggggggggggggg'], say: 'With the default linear filter, the engine blends the dark outline with the sky, and the white highlight disappears into the yellow. This is the blurry look of a fresh project.' },
    { label: 'Nearest filter: crisp', rows: ['cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'ccccccckkccccccccccccccc', 'cccccckyykcccccccccccccc', 'cccccckwykcccccccccccccc', 'cccccckyykcccccccccccccc', 'ccccccckkccccccccccccccc', 'gggggggggggggggggggggggg', 'gggggggggggggggggggggggg', 'gggggggggggggggggggggggg'], say: 'Switch the texture filter to nearest, or point in Unity, and the outline and highlight come back exactly as drawn.' },
    { label: 'Half-pixel position', rows: ['cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'ccccccckkkcccccccccccccc', 'cccccckyyykccccccccccccc', 'cccccckwyykccccccccccccc', 'cccccckyyykccccccccccccc', 'ccccccckkkcccccccccccccc', 'gggggggggggggggggggggggg', 'gggggggggggggggggggggggg', 'gggggggggggggggggggggggg'], say: 'Now the coin moves to x six and a half without snapping, on a screen rendered at a higher resolution. One column gets drawn twice, so the coin looks fat for a frame. While it moves, it wobbles between thin and fat.' },
    { label: 'Snap to the grid', rows: ['cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccckkcccccccccccccc', 'ccccccckyykccccccccccccc', 'ccccccckwykccccccccccccc', 'ccccccckyykccccccccccccc', 'cccccccckkcccccccccccccc', 'gggggggggggggggggggggggg', 'gggggggggggggggggggggggg', 'gggggggggggggggggggggggg'], say: 'With snapping on, the engine rounds the drawing position to x seven. The logic can keep its fraction, but the sprite is always drawn whole, so its shape never changes.' },
    { label: 'Scale the screen', say: 'Last step: the engine scales this whole screen by the largest whole number that fits the window and adds bars for the rest. Filter, compression, scale and snap: four switches, and the art arrives exactly as you drew it.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="0bgux-JWnRQ" title="Unity 2D Tutorial: Pixel Perfect Rendering" author="Pixel Packet Studio" />

If you use Unity, watch the import settings and Pixel Perfect Camera being set up step by step,
and compare each switch with the table at the top of this lesson.

## Try it

Draw a 16×16 ground tile and a 16×16 character or item in two frames of this editor, then export
**Sprite sheet 1×**. Import the sheet into the engine you want to use (or the HTML snippet above,
with the file name changed) and check the four switches: filter, compression, integer scale,
snapping. Move the sprite slowly and watch for shimmer.

<PixelEditor :width="16" :height="16" palette="craft16" animate :fps="4" id="m13-l03-engine-test" title="Engine test sprites" />

## Common pitfalls

::: warning Fixing blur in the art instead of the engine
If a sprite looks blurry in the engine, do not redraw it or export it at ×4. The art is fine;
find the filter setting. Exporting bigger only hides the problem and wastes memory.
:::

::: warning Mismatched Pixels Per Unit
In Unity, a hero at PPU 32 next to tiles at PPU 16 has pixels half the size of the tiles'.
Pick one PPU for the whole project and stick to it.
:::

::: warning Compression on small textures
Lossy texture compression (the default on some platforms) groups pixels into blocks and invents
colors, just like JPG. Pixel-art textures are tiny, so turn compression off; the memory cost is
negligible.
:::

::: warning Forgetting the canvas reset
In HTML canvas, resizing the canvas by changing its `width` or `height` resets every context
setting. If sprites suddenly blur after a resize, set `imageSmoothingEnabled = false` again.
:::

## Quiz

<Quiz :questions="[
  { q: 'In Godot 4, where do you make all 2D textures use nearest filtering?', options: ['In each PNG import tab under Filter', 'Project Settings: Rendering, Textures, Canvas Textures, Default Texture Filter = Nearest', 'In the Sprite2D Region settings', 'It is the default; nothing to change'], answer: 1, explain: 'Godot 4 moved filtering to the project setting (and per-node CanvasItem Filter). The default is Linear.' },
  { q: 'What does Unity Filter Mode = Point do?', options: ['Compresses the texture', 'Uses nearest-neighbour sampling so pixels stay sharp', 'Snaps sprites to whole units', 'Generates mipmaps'], answer: 1, explain: 'Point is Unity name for nearest filtering: no blending between pixels.' },
  { q: 'Your tiles are 16×16. What Pixels Per Unit makes one tile exactly one Unity unit?', options: ['1', '100', '16', '32'], answer: 2, explain: 'PPU = 16 means 16 texture pixels per unit, so a 16×16 tile is one unit square.' },
  { q: 'A sprite at x = 40.3 shimmers while moving. What is the fix?', options: ['Draw it at a rounded position (pixel snapping)', 'Export it at ×4', 'Turn on linear filtering', 'Use JPG instead of PNG'], answer: 0, explain: 'Keep precise logic, but draw at whole pixels: Godot snap settings, Unity Pixel Perfect Camera, or <code>Math.round()</code> on canvas.' },
  { q: 'Which line stops an HTML canvas from smoothing scaled sprites when drawing?', options: ['<code>canvas.style.filter = none</code>', '<code>ctx.imageSmoothingEnabled = false</code>', '<code>ctx.globalAlpha = 1</code>', '<code>canvas.pixelated = true</code>'], answer: 1, explain: 'imageSmoothingEnabled controls drawImage sampling inside the canvas; CSS image-rendering controls how the browser scales the canvas element.' },
]" />

## Key takeaways

- Every engine needs the same four switches: **nearest filtering**, **no lossy compression**,
  **low internal resolution with integer scaling**, and **pixel snapping**.
- **Godot 4:** Default Texture Filter = Nearest, Stretch Mode `viewport`, Scale Mode `integer`,
  Snap 2D Transforms to Pixel.
- **Unity:** Filter Mode Point, Compression None, one **Pixels Per Unit** for all assets, and the
  **Pixel Perfect Camera**.
- **Web:** `image-rendering: pixelated` on the element and `imageSmoothingEnabled = false` in the
  canvas context; draw at rounded positions.
- If it looks blurry, fix the **setting**, never the art.
