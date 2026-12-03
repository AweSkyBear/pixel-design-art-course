# Decision guides

Pixel art is full of choices that are cheap to make at the start and expensive to change later:
canvas size, palette size, outlines, perspective. These tables give you a **sensible default** for
common scenarios and point to the lesson that explains the trade-offs. When in doubt, choose the
**smaller, simpler** option: you can always add, but removing is painful.

## Which canvas size?

Start from the question: *how big will this appear on screen, and how much has to read in it?*

| Scenario | Recommendation | Why | Read |
| --- | --- | --- | --- |
| Your first sprites, daily warm-ups, inventory items | **16×16** | Big enough for a recognizable object, small enough to finish in one sitting | [Canvas size](/modules/01-pixels-canvas/02-canvas-resolution) |
| Tiny icons, map markers, minimal UI, game-jam enemies | **8×8** to **12×12** | Pure silhouette and 2–4 colors; great constraint practice | [Items & icons](/modules/06-sprites/04-items-icons) |
| A player character with a readable face and an animated walk | **24×24** to **32×32** | Room for eyes, hands and clear poses without huge animation cost | [Proportions](/modules/06-sprites/02-proportions-small-sprites) |
| Bosses, portraits, detailed characters | **48×48** to **64×64** | More detail, but every animation frame costs far more | [Proportions](/modules/06-sprites/02-proportions-small-sprites) |
| A full game screen at "chunky" retro resolution | **320×180** (16:9) | Scales by ×6 to 1080p and ×12 to 4K | [Scaling & display](/modules/01-pixels-canvas/03-scaling-display) |
| A full game screen with finer detail | **480×270** or **640×360** | Both scale cleanly to 1080p (×4, ×3) and 4K (×8, ×6) | [Crisp on every screen](/modules/13-workflow/02-scaling-for-screens) |
| A standalone illustration or scene | **64×64** to **256×144** | Large enough for composition, small enough to stay pixel art | [Composition](/modules/12-scenes/03-composition-lighting) |

::: tip Default
For learning: **16×16** for objects, **32×32** for characters. For a game: decide the **screen
resolution first**, then size sprites relative to it (a 16 px character on a 320×180 screen is
about 1/11 of the screen height).
:::

## How many colors?

| Scenario | Recommendation | Read |
| --- | --- | --- |
| Practicing shape and silhouette | **1-bit** (2 colors) or **4 colors** | [Limited palettes](/modules/03-color/04-limited-palettes) |
| Practicing value and shading | **4–5 greys** (Value 5), then recolor | [Value first](/modules/03-color/02-value-first) |
| A single small sprite or icon | **4–8 colors** (outline + 2–3 ramps of 2–3 steps) | [Color ramps](/modules/03-color/03-color-ramps) |
| A whole small game or asset pack | **16–32 colors** shared by everything | [Building a palette](/modules/03-color/05-building-a-palette) |
| Detailed scenes with atmosphere and depth | **24–64 colors**, organized in ramps | [Atmosphere & mood](/modules/12-scenes/04-atmosphere-mood) |

::: tip Default
Use a **shared palette** for everything that appears together on screen. One palette per project
makes all assets look like they belong to the same world.
:::

## Outline or no outline?

| Scenario | Recommendation | Read |
| --- | --- | --- |
| Small sprites (≤ 32 px) that must pop against busy backgrounds | **Full dark outline** | [Outlines](/modules/02-lines-shapes/04-outlines) |
| Characters where you want a softer, more lit look | **Selective outline (sel-out)**: darker on the shadow side, lighter or none on the lit side | [Sel-out](/modules/05-aa-dithering/02-selective-outlining) |
| Environment tiles and backgrounds | **No outline**; separate shapes by value instead | [Tile basics](/modules/10-tiles/01-tile-basics) |
| Interactive objects in a scene (pickups, doors, enemies) | **Outline** them so they stand out from non-interactive scenery | [Items & icons](/modules/06-sprites/04-items-icons) |
| Large illustrations | Mostly **no outline**, with sel-out where forms overlap | [Sel-out](/modules/05-aa-dithering/02-selective-outlining) |

## Which perspective?

| Scenario | Recommendation | Read |
| --- | --- | --- |
| Platformers, fighting games, side-scrolling shooters | **Side view** | [Perspectives](/modules/12-scenes/01-perspectives) |
| Classic adventure and RPG exploration | **Top-down / three-quarter** (see the front of objects and the top of the ground) | [Perspectives](/modules/12-scenes/01-perspectives) |
| Strategy, city builders, tactics, cozy room dioramas | **Isometric** (2:1 lines) | [Isometric](/modules/12-scenes/02-isometric) |
| Icons and inventory items | **Front or slightly angled three-quarter** view | [Items & icons](/modules/06-sprites/04-items-icons) |

::: tip Default
If you are new, start with **side view**: it needs the fewest drawings per object (no back views,
no four directions).
:::

## Which editor?

| Scenario | Recommendation | Read |
| --- | --- | --- |
| Following this course, any device, zero install | **Built-in canvas** (every lesson + [Sketchbook](/sketchbook)) | [Setup](/start/setup) |
| Quick animated sprites in the browser, GIF export | **Piskel** | [Setup](/start/setup) |
| A full free desktop editor with layers, animation and tile mode | **Pixelorama** or **LibreSprite** | [Setup](/start/setup) |
| Serious game asset production, sprite sheets with tags | **Aseprite** (paid, or compile from source) | [Setup](/start/setup) |

## How many frames, how fast?

These are starting points for a character around 16–32 px tall. Use **holds** (showing a frame for
longer) for timing, rather than adding frames.

| Animation | Frames | Speed | Read |
| --- | --- | --- | --- |
| Blink | 2 (open, closed) | Closed frame for ~80–120 ms, open for 2–4 s, irregular | [Frames & timing](/modules/08-animation/01-frames-timing) |
| Idle / breathing | 2–4 | 4–6 fps, or 150–250 ms per frame | [Idle animations](/modules/08-animation/03-idle-animation) |
| Walk cycle | 4–8 | 8–12 fps | [Walk cycle](/modules/09-character-animation/01-walk-cycle) |
| Run cycle | 6–8 | 10–14 fps | [Runs & jumps](/modules/09-character-animation/02-run-jump) |
| Jump | 3–5 poses (crouch, rise, apex, fall, land) | Hold the apex; land fast | [Runs & jumps](/modules/09-character-animation/02-run-jump) |
| Melee attack | 3–6 (anticipation, smear, impact, recovery) | Long anticipation, 1–2 very fast frames, slower recovery | [Attacks & smears](/modules/09-character-animation/03-attacks-smears) |
| Coin / pickup spin | 4–8 | 8–12 fps | [Frames & timing](/modules/08-animation/01-frames-timing) |
| Fire / torch loop | 3–6 | 8–12 fps | [Fire, water & magic](/modules/11-effects-ui/02-fire-water-magic) |
| Explosion | 6–10 | 12–15 fps, slowing as it dissipates | [VFX basics](/modules/11-effects-ui/01-vfx-basics) |

::: tip Default
Draw the **fewest frames that read**, at **8–12 fps**, and fix timing with holds. Low frame counts are
a style, not a shortcut: many beloved games animate walks in 4 frames.
:::

## Which tile size?

| Scenario | Recommendation | Read |
| --- | --- | --- |
| Retro-style platformer or top-down game at 320×180 / 256×224 | **16×16** tiles | [Tile basics](/modules/10-tiles/01-tile-basics) |
| Very small, minimal or jam games | **8×8** tiles (often combined in 2×2 meta-tiles) | [Tile basics](/modules/10-tiles/01-tile-basics) |
| Larger characters (32 px+), more detailed environments, 480×270 or 640×360 screens | **32×32** tiles | [Tile basics](/modules/10-tiles/01-tile-basics) |
| Isometric floors | **2:1 diamonds**, e.g. 32×16 or 64×32 | [Isometric](/modules/12-scenes/02-isometric) |
| Terrain that blends (grass to dirt, water edges) | Same size as your base tiles, with **autotile / blob** sets | [Autotiling](/modules/10-tiles/03-autotiling-transitions) |

::: tip Default
Match tile size to your **character size**: a 16 px character on 16 px tiles, a 32 px character on
16 or 32 px tiles. Keep **one tile size** per project.
:::

## Dither or not?

| Scenario | Recommendation | Read |
| --- | --- | --- |
| Very few colors (1-bit, 4 colors) and you need a gradient | **Yes**, ordered or checker dithering | [Dithering](/modules/05-aa-dithering/04-dithering) |
| Texture on rough materials (stone, sand, fur) | **A little**, as texture, not as gradient | [Wood, stone & ground](/modules/07-materials/03-wood-stone-ground) |
| Small animated sprites | **Usually no**: dither patterns flicker when they move | [Dithering](/modules/05-aa-dithering/04-dithering) |
| You have enough colors to make a smooth ramp | **No**: add a ramp step instead | [Color ramps](/modules/03-color/03-color-ramps) |
