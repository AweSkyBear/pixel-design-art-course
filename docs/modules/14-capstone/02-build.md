# Build guide (milestones)

> Work through six milestones, from the hero to a full showcase scene, with a canvas, a checklist
> and hints for each, so the whole Tiny Quest pack gets finished and stays consistent.

## How to use this page

Each milestone is a small, finishable chunk of 1–3 hours. Do them in order: the hero sets the
detail level, the characters must match the hero, the tiles must make the characters readable,
and the scene tests everything together.

For every milestone:

1. Re-read your **style guide sheet** from the [previous lesson](/modules/14-capstone/01-art-direction).
2. Draw in the canvas below (or in Aseprite, LibreSprite or Pixelorama at the same size).
3. Tick the **checklist**. If something fails, fix it now; problems get more expensive later.
4. Open the **hints** only when you are stuck.

Every canvas on this page autosaves in your browser and can export PNGs and sprite sheets.

::: tip 🔍 Zoom out
After each milestone, put your new asset next to the earlier ones at 1× and ×2. Consistency
problems are obvious side by side and invisible one at a time.
:::

## ▶ Walkthrough: blocking the hero

Before the milestones, here is the order of work that keeps sprites clean: silhouette first,
then flat colors, then details, then animation.

<PixelPlayer
  title="Building the Tiny Quest hero in five passes"
  :colors="{ k: '#1a1423', d: '#7a2e3a', s: '#d9a066', b: '#3b7dd8', y: '#ffd166', n: '#1f3f6e' }"
  :steps="[
    { label: 'Silhouette', rows: ['................', '......nnnn......', '.....nnnnnn.....', '....nnnnnnnn....', '....nnnnnnnn....', '....nnnnnnnn....', '....nnnnnnnn....', '.....nnnnnn.....', '....nnnnnnnn....', '...nnnnnnnnnn...', '...nnnnnnnnnn...', '....nnnnnnnn....', '....nnnnnnnn....', '....nnnnnnnn....', '...nnnn..nnnn...', '................'], say: 'Start with a single-color silhouette. Big head, short body, feet apart. If you cannot tell it is a little adventurer from this shape alone, no amount of detail will fix it.' },
    { label: 'Outline and flats', rows: ['................', '......kkkk......', '.....kddddk.....', '....kddddddk....', '....kdsssssk....', '....kssssssk....', '....kssssssk....', '.....kssssk.....', '....kbbbbbbk....', '...ksbbbbbbsk...', '...ksbbbbbbsk...', '....kbbbbbbk....', '....knnkknnk....', '....knnkknnk....', '...kkkk..kkkk...', '................'], say: 'Add the ink outline and flat colors: hair, skin, tunic and legs. Use only palette colors and no shading yet. Check the value contrast between skin and tunic.' },
    { label: 'Face', rows: ['................', '......kkkk......', '.....kddddk.....', '....kddddddk....', '....kdsssssk....', '....kskssksk....', '....kssssssk....', '.....kssssk.....', '....kbbbbbbk....', '...ksbbbbbbsk...', '...ksbbbbbbsk...', '....kbbbbbbk....', '....knnkknnk....', '....knnkknnk....', '...kkkk..kkkk...', '................'], say: 'Two ink pixels for eyes, spaced so the face looks forward. At sixteen pixels, two well placed pixels are a whole expression.' },
    { label: 'Belt and boots', rows: ['................', '......kkkk......', '.....kddddk.....', '....kddddddk....', '....kdsssssk....', '....kskssksk....', '....kssssssk....', '.....kssssk.....', '....kbbbbbbk....', '...ksbbbbbbsk...', '...ksbyyyybsk...', '....kbbbbbbk....', '....knnkknnk....', '....kddkkddk....', '...kkkk..kkkk...', '................'], say: 'A yellow belt breaks up the tunic and draws the eye to the middle. Dark red boots repeat the hair color, which ties the design together.' },
    { label: 'Idle frame two', rows: ['................', '................', '......kkkk......', '.....kddddk.....', '....kddddddk....', '....kdsssssk....', '....kskssksk....', '....kssssssk....', '.....kssssk.....', '....kbbbbbbk....', '...ksbbbbbbsk...', '...ksbyyyybsk...', '....knnkknnk....', '....kddkkddk....', '...kkkk..kkkk...', '................'], say: 'For the idle, duplicate the frame and move the head and body down one pixel while the feet stay planted. Two frames at three frames per second read as calm breathing.' },
    { label: 'Check against the guide', say: 'Finally, compare with the style guide: ink outline, light from the top left, two or three tones per material. This hero now sets the detail level for every other asset.' },
  ]"
/>

## M1 · Hero: idle + walk (2–3 h)

The hero is the most-seen asset and the reference for everything else. Spend time here.

**Idle (2–4 frames)**

<PixelEditor :width="16" :height="16" palette="craft16" animate :fps="4" id="m14-m1-hero-idle" title="M1 · Hero idle" />

**Walk (4–6 frames)**: duplicate your idle frame 1 as the starting point.

<PixelEditor :width="16" :height="16" palette="craft16" animate :fps="8" id="m14-m1-hero-walk" title="M1 · Hero walk" />

Checklist:

- [ ] Silhouette reads at 1× on both a light and a dark background.
- [ ] Follows the style guide: palette, outline rule, light from the chosen side.
- [ ] Idle loops without popping; feet stay planted.
- [ ] Walk: contact and passing poses, head bobs 1 px, feet do not slide oddly.
- [ ] Same frame size and anchor (feet at the same row) in every frame of both animations.

::: details Hints: hero
- Revisit [Designing a character sprite](/modules/06-sprites/03-character-design) and
  [The walk cycle](/modules/09-character-animation/01-walk-cycle).
- Keep the head big (about a third to half of the height at 16 px). Faces need room.
- One accent color (scarf, belt, hat) makes the hero easy to find on screen. Use it sparingly
  elsewhere so it stays special.
- For a 4-frame walk: contact, passing, contact (other leg), passing. Arms swing opposite to legs.
- Running out of time? A 2-frame "shuffle" walk is acceptable; a broken 6-frame walk is not.
:::

## M2 · Enemies & NPC (2 h)

Three characters with a 2-frame idle each. They must look like they live in the hero's world and
be instantly distinguishable from the hero and from each other.

<PixelEditor :width="16" :height="16" palette="craft16" animate :fps="4" id="m14-m2-enemy-1" title="M2 · Enemy 1" />

<PixelEditor :width="16" :height="16" palette="craft16" animate :fps="4" id="m14-m2-enemy-2" title="M2 · Enemy 2" />

<PixelEditor :width="16" :height="16" palette="craft16" animate :fps="4" id="m14-m2-npc" title="M2 · NPC (or enemy 3)" />

Checklist:

- [ ] Each character has a **distinct silhouette** (round, tall, winged, flat…).
- [ ] Enemies are distinguishable from the hero in **greyscale** and in color.
- [ ] Same outline rule, light direction and shading depth as the hero.
- [ ] Sizes feel right relative to the hero (a slime smaller, a shopkeeper similar).
- [ ] 2-frame idles loop smoothly at the same rhythm as the hero idle.

::: details Hints: enemies & NPC
- Shape language helps: **round** shapes feel friendly or harmless, **spiky** shapes dangerous,
  **square** shapes sturdy.
- Give enemies a color family the hero does not use much (for example greens or purples if the
  hero is blue and red).
- A slime idle can be a pure squash: 1 px lower and 1 px wider on frame 2.
- An NPC should look approachable: face the camera, open pose, warm colors.
:::

## M3 · Tileset (2–3 h)

A small set of 16×16 tiles that can build the showcase scene. This canvas holds a 3×3 grid of
tiles; for a bigger set, use a desktop tool with a 16 px grid.

<PixelEditor :width="48" :height="48" palette="craft16" id="m14-m3-tileset" title="M3 · Tileset (3×3 tiles of 16×16)" />

Minimum set:

| Tile | Purpose |
| --- | --- |
| Ground (2 variants) | Main floor; variants break up repetition |
| Edge / transition (4 sides or a 3×3 block) | Path, water or cliff edges |
| Wall or obstacle | Blocks movement; must read as solid |
| 2–3 decorations | Flowers, stones, a bush; placed on top of ground tiles |

Checklist:

- [ ] Ground tiles are **seamless** when repeated in a 3×3 block.
- [ ] Tiles are **lower contrast** than characters, so actors pop.
- [ ] Ground has no outline (per the style guide); obstacles have clear top and front faces.
- [ ] Light direction matches the characters.

::: details Hints: tileset
- Revisit [Seamless tiles without visible repeats](/modules/10-tiles/02-seamless-tiles) and
  [Autotiling & terrain transitions](/modules/10-tiles/03-autotiling-transitions).
- Test tiling by copying a tile into all nine cells of this canvas. Seams and repeating blobs
  jump out immediately.
- Keep texture marks small and few. Texture is the first thing that makes tiles noisy.
- Use the middle and darker values of a ramp for ground; save the lightest values for actors
  and items.
:::

## M4 · Items & icons (1–1.5 h)

Six 16×16 items, laid out in a 3×2 grid on this canvas.

<PixelEditor :width="48" :height="32" palette="craft16" id="m14-m4-items" title="M4 · Six items (3×2 grid of 16×16)" />

<PixelArt caption="Example at target detail: an ink-outlined potion, light from the top-left, three tones of red plus a highlight." :colors="{ k: '#1a1423', d: '#7a2e3a', r: '#c83f49', w: '#f4f1e8' }" :rows="['..kkkk..', '..kddk..', '..kwwk..', '.kkrrkk.', 'krwrrrrk', 'krrrrrrk', 'krrrrrdk', '.kkkkkk.']" />

Checklist:

- [ ] Each item is recognisable at 1× **without** color (greyscale check).
- [ ] Items share one outline rule and light direction with the characters.
- [ ] Each item has a different silhouette: no two "round blobs".
- [ ] Items are more saturated or brighter than tiles, so pickups stand out.

::: details Hints: items
- Classic set: coin, key, potion, heart, gem, scroll (or food, sword, shield…).
- Revisit [Items, pickups & icons](/modules/06-sprites/04-items-icons).
- Leave a 1–2 px margin inside each 16×16 cell so items do not touch.
- If two items read alike, change one silhouette (tall vs wide) before changing colors.
:::

## M5 · UI / HUD and one effect (1.5–2 h)

**HUD:** a health display (hearts or a bar), a dialog or menu panel built as a 9-slice, and one
button. Draw at the game resolution.

<PixelEditor :width="64" :height="32" palette="craft16" id="m14-m5-hud" title="M5 · HUD pieces" />

**Effect:** one 4–6 frame effect: hit spark, dust puff, pickup sparkle or a small magic burst.

<PixelEditor :width="32" :height="32" palette="craft16" animate :fps="12" id="m14-m5-effect" title="M5 · Effect" />

Checklist:

- [ ] Panel corners and edges work as a **9-slice** (edges can repeat without seams).
- [ ] UI text or numbers (if any) are readable at 1×.
- [ ] UI uses the same palette but feels like a separate layer (frame, contrast or shape).
- [ ] Effect has a clear **anticipation → peak → dissipation**, and the last frame fades to
      nothing.
- [ ] Effect timing is quick (often 10–15 fps) and does not linger.

::: details Hints: UI & effect
- Revisit [UI panels, 9-slices, buttons & HUDs](/modules/11-effects-ui/04-ui-panels-icons) and
  [VFX basics](/modules/11-effects-ui/01-vfx-basics).
- Reuse your heart or coin item, simplified, as the HUD icon. Consistency for free.
- For a 9-slice panel, draw a 24×24 panel with 8×8 corners; the middle row and column must
  repeat cleanly.
- Effects read best with 2–3 bright colors and big early shapes that break into small pieces.
:::

## M6 · Showcase scene (1 h)

A mock-up "screenshot" of Tiny Quest that uses the tiles, the hero, at least one enemy, a few
items, the HUD and the effect. The real target is **320×180** in a desktop tool. If you work in
the browser, make a **64×64 vignette** (a 4×4-tile corner of the world) here.

<PixelEditor :width="64" :height="64" palette="craft16" id="m14-m6-scene" title="M6 · Showcase vignette" />

Checklist:

- [ ] The hero is the **first** thing you notice; enemies second; tiles last.
- [ ] Everything sits on the 16 px grid (actors may be offset, tiles may not).
- [ ] Nothing looks pasted in: same outline, palette and light everywhere.
- [ ] HUD does not cover the action.
- [ ] Passes the greyscale check (see [Polish, present & ship](/modules/14-capstone/03-polish-ship)).

::: details Hints: scene
- Revisit [Composition & scene lighting](/modules/12-scenes/03-composition-lighting).
- Place the hero roughly on a third of the screen, not in the exact centre.
- Use the effect as a story moment: the hero just hit the slime, or just picked up a coin.
- If the scene is busy, remove decorations before touching characters.
:::

## Key takeaways

- Build in order: **hero → characters → tiles → items → UI & effect → scene**. Each step is
  checked against the ones before it.
- Every asset follows the **style guide**: palette, outline rule, light direction, shading depth.
- Use the **checklists** honestly; fixing early is cheap, fixing late is not.
- Cut **quantity** when time runs short, never **consistency**.
- Judge every new asset **next to the earlier ones** at 1× and ×2.
