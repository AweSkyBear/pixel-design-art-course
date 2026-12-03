# Module 13 · Workflow, Export & Engines

> Your art is finished when it works somewhere else: in a game, on a web page, in a portfolio.
> This module covers the last mile.

<PixelAnim title="A sprite that is ready to ship" caption="Four 8×8 frames, one PNG strip, played at 8 fps. By the end of this module you will export, scale and load exactly this kind of asset." :fps="8" :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b', w: '#f4f1e8' }" :frames="[
  ['..kkkk..', '.kyyyyk.', 'kywyyyok', 'kyyyyyok', 'kyyyyyok', 'kyyyyook', '.kyoook.', '..kkkk..'],
  ['...kkk..', '..kyyyk.', '.kwyyyok', '.kyyyyok', '.kyyyyok', '.kyyyook', '..kyook.', '...kkk..'],
  ['...kk...', '..kyok..', '..kyok..', '..kyok..', '..kyok..', '..kyok..', '..kyok..', '...kk...'],
  ['..kkk...', '.kyyyk..', 'kwyyyok.', 'kyyyyok.', 'kyyyyok.', 'kyyyook.', '.kyook..', '..kkk...'],
]" />

## What you'll learn

- Pack animation frames into **sprite strips and sheets** with consistent frame sizes and padding.
- Keep a **layered source** file and export clean, transparent **PNGs** (and know why never JPG).
- Write and read **JSON metadata** for frames, durations and tags.
- Choose an **internal resolution** and scale it to any screen by **whole numbers**, with
  letterboxing for odd sizes.
- Keep pixel art sharp on the **web** (`image-rendering: pixelated`) and on **social media**.
- Set up **Godot 4**, **Unity** and an **HTML canvas** for crisp, shimmer-free pixel art.
- Present your work, **credit** resources, ask for **useful critique** and curate a **portfolio**.

## Why it matters

Up to now everything you drew lived inside an editor that understands pixel art. The rest of the
world does not: engines blur, browsers smooth, platforms compress and resize. A few settings and
habits make the difference between "why does my game look smeared?" and art that arrives exactly
as you drew it. They are not hard, but nobody tells you about them until something goes wrong.

## Lessons

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | [Sprite sheets, layers & export](/modules/13-workflow/01-sprite-sheets-export) | Strips, grids, padding, PNG vs GIF vs JPG, export dialogs and JSON data |
| 2 | [Crisp on every screen](/modules/13-workflow/02-scaling-for-screens) | Integer scaling, internal resolutions, letterboxing, CSS and social media |
| 3 | [Pixel art in Godot, Unity & the web](/modules/13-workflow/03-game-engines) | The four switches: filter, compression, scale, snap |
| 4 | [Sharing, critique & your portfolio](/modules/13-workflow/04-sharing-portfolio) | Presentation, crediting, getting feedback and curating your best work |
| Lab | [Ship a sprite sheet](/modules/13-workflow/lab) | Animate a coin, export it at 1× and 4×, load it in a game |

## Prerequisites

- Comfortable making a short loop with frames and timing ([Module 08](/modules/08-animation/)).
- A finished sprite or two you would like to use; anything from earlier modules works.
- Optional: [Godot](https://godotengine.org/) or Unity installed if you want to test in an engine.
  A web browser is enough for everything else.

## The lab

In [Ship a sprite sheet](/modules/13-workflow/lab) you draw a 4-frame 16×16 coin (or gem) spin,
export it as a 1× sprite sheet for the game and a 4× sheet for sharing, then load it into a tiny
HTML page (or Godot) and watch it play: crisp, transparent and pixel-perfect.

::: tip 🎮 In real games
Studios have whole pipelines for this: one command exports every character, sheets land in the
engine folder and the game reloads. You will build the small, manual version of that pipeline
here, and every step of it scales up.
:::
