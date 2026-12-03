# Crisp on every screen

> After this lesson you can pick an internal resolution, scale it to any screen by whole numbers,
> handle the leftover space with letterboxing, and make pixel art stay sharp on websites and
> social media.

## Why it matters

Your sprite looks perfect in your editor. Then you put it on a web page and it is blurry. You make
the game window full screen on a laptop and some pixels become wider than others, so a clean
diagonal line suddenly wobbles. You post a GIF and the platform shrinks it into a smear.

The art is fine. The **scaling** is not. Pixel art is drawn tiny and shown big, and the way it gets
from tiny to big decides whether it looks crisp or broken. The good news: the rules are simple
enough to fit on a sticky note.

1. Scale by **whole numbers** (×2, ×3, ×4…).
2. Use **nearest-neighbour** scaling, never smooth or bilinear.
3. Fill any leftover space with **bars or extra background**, never by stretching.

## Whole numbers only

Nearest-neighbour scaling copies each source pixel into a block of screen pixels. At ×2 every
pixel becomes a 2×2 block; at ×3 a 3×3 block. Every block is the same size, so the art looks
exactly like it did in your editor, only bigger.

At ×1.5, a pixel cannot become one and a half screen pixels. Some pixels become 2 wide, others
1 wide, in a repeating pattern. Lines wobble, checkers turn into stripes, and faces look lopsided.

<div class="pixel-row">
<PixelArt verdict="good" caption="A 4×4 checker at ×2: every square is a 2×2 block." :colors="{ k: '#1a1423', w: '#f4f1e8' }" :rows="['kkwwkkww', 'kkwwkkww', 'wwkkwwkk', 'wwkkwwkk', 'kkwwkkww', 'kkwwkkww', 'wwkkwwkk', 'wwkkwwkk']" />
<PixelArt verdict="bad" caption="The same checker at ×1.5: blocks alternate between 2 and 1 pixels wide." :colors="{ k: '#1a1423', w: '#f4f1e8' }" :rows="['kkwkkw', 'kkwkkw', 'wwkwwk', 'kkwkkw', 'kkwkkw', 'wwkwwk']" />
</div>

::: tip 🔍 Zoom out
Non-integer scaling is easiest to spot on **diagonal lines and single-pixel details** like eyes.
If an eye looks two pixels wide in one frame and one pixel wide in the next as a character walks,
you are scaling by a fraction somewhere.
:::

## Internal resolution

Games solve this by drawing everything into a small, fixed **internal resolution** (also called
*base*, *native* or *virtual* resolution), then scaling that whole image up by a whole number.
You design your sprites, tiles and UI for the internal resolution and never worry about the
player's monitor again.

The magic of 16:9 resolutions like 320×180 is that they divide evenly into common screens:

| Internal resolution | 1280×720 | 1920×1080 | 2560×1440 | 3840×2160 (4K) | Feels like |
| --- | --- | --- | --- | --- | --- |
| **320×180** | ×4 | ×6 | ×8 | ×12 | Very chunky, 16 px tiles = 20×11 tiles on screen |
| **384×216** | — | ×5 | — | ×10 | Chunky with a bit more room |
| **480×270** | — | ×4 | — | ×8 | Roomy 16 px tiles, detailed characters |
| **640×360** | ×2 | ×3 | ×4 | ×6 | Detailed; 32 px characters fit comfortably |

A dash means it does not divide evenly; the engine then picks the largest whole number that fits
and adds bars (next section).

How to choose:

- **Small, readable games** (platformers, puzzle games, game-jam projects): 320×180. It forces
  bold shapes and scales perfectly to the most common screens.
- **More detail or more on screen** (RPG towns, strategy): 480×270 or 640×360.
- Pick your **tile size first**, then check how many tiles fit: 320 ÷ 16 = 20 tiles across.

::: tip 🎮 In real games
Many modern pixel-art games render at a small internal resolution like these and scale up the
whole frame at the end. Some render the world at low resolution but draw text and menus at full
resolution so small letters stay readable. Both are valid choices; the important thing is that
each layer is scaled by a whole number.
:::

## Odd screen sizes and letterboxing

Not every screen is a nice multiple. A 1366×768 laptop, a 1280×800 handheld or a 2560×1080
ultrawide monitor will not divide evenly. The rule: **use the largest whole-number scale that
fits, then fill the rest.**

| Screen | 320×180 fits at | Scaled image | Leftover |
| --- | --- | --- | --- |
| 1366×768 | ×4 (4.27 would fit) | 1280×720 | 43 px left/right, 24 px top/bottom |
| 1280×800 | ×4 | 1280×720 | 40 px top and bottom |
| 2560×1080 | ×6 (height limits it) | 1920×1080 | 320 px left and right |

The formula is: `scale = floor(min(screenWidth / gameWidth, screenHeight / gameHeight))`.

You have three ways to fill what is left:

- **Letterboxing / pillarboxing:** black (or themed) bars. Simple and always correct.
- **Expand the view:** show a little more of the world in the spare space. The game must cope
  with slightly different view sizes.
- **Decorate the border:** a frame or wallpaper around the game, as many handheld-style games do.

<div class="pixel-row">
<PixelArt verdict="good" caption="Letterboxed: the game keeps whole-number pixels; the spare screen becomes dark bars." :colors="{ x: '#0d0b14', c: '#7fd1e8', g: '#4d9b54', k: '#1a1423', y: '#ffd166', w: '#f4f1e8' }" :rows="['xxxxxxxxxxxxxxxxxxxxxxxx', 'xxxxxxxxxxxxxxxxxxxxxxxx', 'xxccccccccccccccccccccxx', 'xxccccccccccccccccccccxx', 'xxccccccccccccccccccccxx', 'xxccccccccccccccccccccxx', 'xxccccccccckkcccccccccxx', 'xxcccccccckyykccccccccxx', 'xxcccccccckwykccccccccxx', 'xxcccccccckyykccccccccxx', 'xxccccccccckkcccccccccxx', 'xxggggggggggggggggggggxx', 'xxggggggggggggggggggggxx', 'xxggggggggggggggggggggxx', 'xxxxxxxxxxxxxxxxxxxxxxxx', 'xxxxxxxxxxxxxxxxxxxxxxxx']" />
<PixelArt verdict="bad" caption="Stretched to fill: the coin turns into an egg and the pixels are no longer square." :colors="{ c: '#7fd1e8', g: '#4d9b54', k: '#1a1423', y: '#ffd166', w: '#f4f1e8' }" :rows="['cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccccccccccccccccc', 'cccccccccckkkkcccccccccc', 'ccccccccckyyyykccccccccc', 'ccccccccckyyyykccccccccc', 'ccccccccckwyyykccccccccc', 'ccccccccckyyyykccccccccc', 'ccccccccckyyyykccccccccc', 'cccccccccckkkkcccccccccc', 'gggggggggggggggggggggggg', 'gggggggggggggggggggggggg', 'gggggggggggggggggggggggg', 'gggggggggggggggggggggggg']" />
</div>

::: warning Phones and high-DPI screens
On phones and many laptops, one CSS pixel is 2 or 3 physical pixels (the *device pixel ratio*).
"×3 in CSS" may really be ×6 or ×7.5 on the hardware. For perfectly even pixels on the web,
compute your scale in **device pixels** (see the code below), or accept that tiny unevenness on
very dense screens is nearly invisible.
:::

## Pixel art on the web

Browsers smooth images when they scale them. For a photo that is kind; for pixel art it is a
blur filter. One CSS property turns it off:

```css
/* Any <img> or <canvas> showing pixel art */
.pixel {
  image-rendering: pixelated; /* nearest-neighbour when scaled */
}

/* A 64×64 sprite shown at ×4: always set a whole-number multiple */
img.sprite {
  width: 256px;
  height: 256px;
}
```

`image-rendering: pixelated` is supported in all current major browsers. You may still see
`image-rendering: crisp-edges` in older tutorials; it was used for older Firefox versions.

Rules for web pages:

- Set the displayed width to a **whole multiple** of the image width (64 → 128, 192, 256…).
  `width: 100%` almost never lands on a whole number.
- For responsive layouts, swap between fixed sizes with media queries instead of using
  percentages.
- When in doubt, **export a pre-scaled PNG** (×4 or ×8) and show it at its natural size. That
  works everywhere, even where you cannot control CSS.

For a canvas that fills the window, compute the scale yourself:

```js
const GAME_W = 320, GAME_H = 180;
const canvas = document.querySelector('canvas');
canvas.width = GAME_W;   // drawing resolution stays tiny
canvas.height = GAME_H;

function fit() {
  const dpr = window.devicePixelRatio || 1;
  // largest whole-number scale in *device* pixels
  const scale = Math.max(1, Math.floor(Math.min(
    (innerWidth * dpr) / GAME_W,
    (innerHeight * dpr) / GAME_H,
  )));
  canvas.style.width = (GAME_W * scale) / dpr + 'px';
  canvas.style.height = (GAME_H * scale) / dpr + 'px';
}
addEventListener('resize', fit);
fit();
```

Add `image-rendering: pixelated` to the canvas in CSS and center it on a dark background: that
background is your letterbox. You will draw into this canvas in the next lesson.

## Upscaling for social media and portfolios

Social platforms and image hosts resize everything you upload, almost always with a smooth
filter. Upload a 64×64 sprite and it gets stretched to a few hundred pixels with blur. Upload it
already scaled up with nearest-neighbour, and their resize has little left to ruin.

| You have | Upload | Why |
| --- | --- | --- |
| 16×16 to 64×64 sprite | **×8** or more (e.g. 64 → 512) | Small images are blown up the most by platforms |
| 128×128 to 320×180 scene | **×4** (320×180 → 1280×720) | Matches a common video and screen size |
| Large scene (480 px wide or more) | **×2 or ×3** | Keeps the file under upload limits |

How to upscale without blur:

- **Aseprite:** File → Export As, set *Resize* to 400% or 800%.
- **Pixelorama:** File → Export as…, set *Resize* to 400% or 800%.
- **LibreSprite:** Sprite → Sprite Size, enter 400% with the *Nearest-neighbor* method, export,
  then undo.
- **GIMP:** Image → Scale Image, *Interpolation: None*.
- **Command line (ImageMagick):** `magick coin.png -filter point -resize 800% coin-8x.png`
- **This course's editor:** the **PNG 8×** and **Sprite sheet 4×** buttons.

::: warning Animated posts
Many platforms convert GIFs to video, which adds compression blur. Upscale **before** exporting the
GIF (or export an MP4 from an upscaled sheet) so the compression works on big, flat blocks of
color, which it handles well.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Scaling a tiny mushroom the right way"
  :colors="{ r: '#c83f49', w: '#f4f1e8', s: '#d9a066' }"
  :steps="[
    { label: 'The sprite at 1x', rows: ['.rr.........', 'rwrr........', '.ss.........', '.ss.........', '............', '............', '............', '............', '............', '............', '............', '............'], say: 'Here is a four by four mushroom at its real size in the top left corner. This is the source; we never edit it to make it bigger.' },
    { label: 'Times 2', rows: ['..rrrr......', '..rrrr......', 'rrwwrrrr....', 'rrwwrrrr....', '..ssss......', '..ssss......', '..ssss......', '..ssss......', '............', '............', '............', '............'], say: 'At two times, every source pixel becomes a two by two block. The white spot is still one source pixel, just bigger.' },
    { label: 'Times 3', rows: ['...rrrrrr...', '...rrrrrr...', '...rrrrrr...', 'rrrwwwrrrrrr', 'rrrwwwrrrrrr', 'rrrwwwrrrrrr', '...ssssss...', '...ssssss...', '...ssssss...', '...ssssss...', '...ssssss...', '...ssssss...'], say: 'At three times, three by three blocks. The shape is identical to the original, only larger. This is integer scaling.' },
    { label: 'Times 2.5: uneven', rows: ['...rrrrr....', '...rrrrr....', '...rrrrr....', 'rrrwwrrrrr..', 'rrrwwrrrrr..', '...sssss....', '...sssss....', '...sssss....', '...sssss....', '...sssss....', '............', '............'], say: 'Now two and a half times. Each pixel must become either two or three screen pixels, so columns and rows alternate in width. The cap looks lopsided and the white spot shrank.' },
    { label: 'Pick the whole number', rows: ['...rrrrrr...', '...rrrrrr...', '...rrrrrr...', 'rrrwwwrrrrrr', 'rrrwwwrrrrrr', 'rrrwwwrrrrrr', '...ssssss...', '...ssssss...', '...ssssss...', '...ssssss...', '...ssssss...', '...ssssss...'], say: 'The fix is to round down to the largest whole number that fits, here three, and leave the remaining space empty. A little empty space beats uneven pixels.' },
    { label: 'Fill the gap', say: 'In a game that empty space becomes letterbox bars or extra background. On a web page, it is simply margin. The pixels themselves stay perfectly square.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="THUJehSuWa0" title="How to set up a low resolution project in Godot 4.3" author="Nayel" />

A practical example of an internal resolution scaled up by whole numbers. You will set this up
yourself in the next lesson.

## Try it

Draw a small sprite (12×12 or smaller) in this 16×16 canvas. Export it with **PNG 1×** and
**PNG 8×**. Upload both to any image viewer or chat app and compare: the 1× file usually comes back
blurry when shown large, the 8× file stays crisp.

<PixelEditor :width="16" :height="16" palette="craft16" id="m13-l02-scale" title="Scale test sprite" />

## Common pitfalls

::: warning Scaling to "fit the window"
Stretching to the exact window size is the most common cause of wobbly pixels. Always floor the
scale to a whole number and handle the leftover space separately.
:::

::: warning Scaling in your editor, then again in the engine
Draw and export at 1×. Let the engine, CSS or export dialog do the scaling once, at the end.
Scaling twice (×4 art in an engine that also scales) wastes memory and breaks consistency with
other assets.
:::

::: warning Mixing pixel sizes
A 16×16 character drawn at ×2 next to tiles drawn at ×1 means two different pixel sizes on
screen. Keep every asset at the same internal resolution so one game pixel is always one size.
:::

## Quiz

<Quiz :questions="[
  { q: 'What scale should a 320×180 game use on a 1920×1080 monitor?', options: ['×5.5', '×5', '×6', '×4, to be safe'], answer: 2, explain: '1920 ÷ 320 = 6 and 1080 ÷ 180 = 6, so ×6 fills the screen exactly.' },
  { q: 'A 320×180 game on a 1366×768 laptop: what is the best approach?', options: ['Stretch to 1366×768', 'Scale ×4 to 1280×720 and fill the rest with bars or background', 'Scale ×4.27', 'Shrink to ×3 to be sure it fits'], answer: 1, explain: 'Use the largest whole-number scale that fits (×4) and fill the leftover space.' },
  { q: 'Which CSS property keeps a scaled pixel-art image sharp?', options: ['<code>filter: sharpen</code>', '<code>object-fit: cover</code>', '<code>transform: scale(2.5)</code>', '<code>image-rendering: pixelated</code>'], answer: 3, explain: '<code>image-rendering: pixelated</code> makes the browser use nearest-neighbour scaling.' },
  { q: 'Why upload a 64×64 sprite to social media at ×8?', options: ['Platform resizing would otherwise blur it; pre-scaled blocks survive', 'Platforms reject small images', 'It changes the palette', 'GIFs require it'], answer: 0, explain: 'Sites resize with smooth filters. Big nearest-neighbour blocks survive that with almost no visible blur.' },
]" />

## Key takeaways

- Scale pixel art by **whole numbers** with **nearest-neighbour** only.
- Design for a fixed **internal resolution** (320×180, 480×270, 640×360) and scale the whole frame.
- On odd screens use the **largest whole scale that fits** and **letterbox** or extend the view;
  never stretch.
- On the web, use `image-rendering: pixelated` and whole-number display sizes.
- For sharing, **pre-scale ×4–×8** before uploading so platform resizing cannot blur it.
