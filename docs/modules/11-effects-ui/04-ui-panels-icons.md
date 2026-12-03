# UI panels, 9-slices, buttons & HUDs

> After this lesson you can draw a UI panel that stretches to any size without distortion, give
> buttons clear states, design a health bar that reads at a glance, and make a set of HUD icons
> that belongs to the same game as your sprites.

## Why it matters

Players look at the interface more than at anything else: the health bar, the coin counter, the
pause menu, the dialogue box. Yet UI is often drawn last, in a hurry, and it shows. Panels have
stretched, blurry borders. Buttons give no feedback when clicked. The health bar disappears over a
bright background. Icons look like they were taken from three different games.

Good pixel-art UI follows the same rules as the rest of your art (same pixel size, same palette,
same light direction, same outline style) plus a few rules of its own, which are all about
**clarity** and **reuse**. This lesson covers both.

## Panels: frame, bevel, fill

A UI panel is a box with a border. The border does three jobs: it separates the panel from the
game behind it, it gives the UI a material (wood, stone, metal, glass) and it hints at depth.

A typical small panel has four layers from the outside in:

1. a **dark outline** (same as your sprite outlines) with the corner pixels removed to soften it,
2. a **bevel**: lighter on the top and left, darker on the bottom and right, as if lit from the top-left,
3. a **frame color** that carries the material,
4. an **inner line** and a calm, dark **fill** that makes text easy to read.

<PixelArt caption="A 12×12 source panel. Outline, light top-left bevel, dark bottom-right bevel, orange frame, inner line, dark fill." :colors="{ k: '#1a1423', p: '#3d2b4a', d: '#7a2e3a', o: '#f08a4b', s: '#d9a066' }" :rows="[
  '.kkkkkkkkkk.',
  'ksssssssssok',
  'ksoooooooodk',
  'ksokkkkkkodk',
  'ksokppppkodk',
  'ksokppppkodk',
  'ksokppppkodk',
  'ksokppppkodk',
  'ksokkkkkkodk',
  'ksoooooooodk',
  'kodddddddddk',
  '.kkkkkkkkkk.',
]" />

Keep the fill **quiet**. Patterns, gradients and textures inside a panel compete with the text and
icons that will sit on top of it. If you want texture, put it in the frame.

## 9-slice: one panel, any size

Your game needs panels of many sizes: a small tooltip, a wide dialogue box, a tall inventory. You
do not draw each one. Instead you draw **one** small panel and cut it into **nine slices**:

- **4 corners**: copied as they are, never stretched.
- **4 edges**: repeated (tiled) or stretched in one direction only: top and bottom horizontally,
  left and right vertically.
- **1 centre**: stretched or tiled in both directions.

<PixelArt caption="The same 12×12 panel cut into nine slices (pulled apart with gaps). The corners are 4×4, matching the full border thickness." :colors="{ k: '#1a1423', p: '#3d2b4a', d: '#7a2e3a', o: '#f08a4b', s: '#d9a066' }" :rows="[
  '.kkk.kkkk.kkk.',
  'ksss.ssss.ssok',
  'ksoo.oooo.oodk',
  'ksok.kkkk.kodk',
  '..............',
  'ksok.pppp.kodk',
  'ksok.pppp.kodk',
  'ksok.pppp.kodk',
  'ksok.pppp.kodk',
  '..............',
  'ksok.kkkk.kodk',
  'ksoo.oooo.oodk',
  'kodd.dddd.dddk',
  '.kkk.kkkk.kkk.',
]" />

Here is what happens when you need a 28×12 panel:

<div class="pixel-row">
<PixelArt verdict="good" caption="9-slice: corners untouched, edges extended. The border is exactly as thick as in the source." :colors="{ k: '#1a1423', p: '#3d2b4a', d: '#7a2e3a', o: '#f08a4b', s: '#d9a066' }" :rows="[
  '.kkkkkkkkkkkkkkkkkkkkkkkkkk.',
  'ksssssssssssssssssssssssssok',
  'ksoooooooooooooooooooooooodk',
  'ksokkkkkkkkkkkkkkkkkkkkkkodk',
  'ksokppppppppppppppppppppkodk',
  'ksokppppppppppppppppppppkodk',
  'ksokppppppppppppppppppppkodk',
  'ksokppppppppppppppppppppkodk',
  'ksokkkkkkkkkkkkkkkkkkkkkkodk',
  'ksoooooooooooooooooooooooodk',
  'kodddddddddddddddddddddddddk',
  '.kkkkkkkkkkkkkkkkkkkkkkkkkk.',
]" />
<PixelArt verdict="bad" caption="Scaled the whole image by 2.33: some border columns doubled, some tripled. Uneven, lumpy, wrong." :colors="{ k: '#1a1423', p: '#3d2b4a', d: '#7a2e3a', o: '#f08a4b', s: '#d9a066' }" :rows="[
  '...kkkkkkkkkkkkkkkkkkkkkkk..',
  'kkksssssssssssssssssssssookk',
  'kkkssoooooooooooooooooooddkk',
  'kkkssookkkkkkkkkkkkkkoooddkk',
  'kkkssookkkpppppppppkkoooddkk',
  'kkkssookkkpppppppppkkoooddkk',
  'kkkssookkkpppppppppkkoooddkk',
  'kkkssookkkpppppppppkkoooddkk',
  'kkkssookkkkkkkkkkkkkkoooddkk',
  'kkkssoooooooooooooooooooddkk',
  'kkkoodddddddddddddddddddddkk',
  '...kkkkkkkkkkkkkkkkkkkkkkk..',
]" />
</div>

Rules that make 9-slicing painless:

- Make the **edges uniform** along their length (or design them to tile seamlessly). A highlight
  pixel in the middle of the top edge would be stretched into a long line.
- Make the **corners exactly as thick as the border** so the slices line up.
- Keep panel sizes in **whole pixels** of your game resolution; never scale a panel by a fraction.

::: tip 🖌️ Studio tip
Game engines (Godot, Unity, GameMaker and most UI libraries) have 9-slice support built in: you
import the small panel and type the four slice margins (here 4, 4, 4, 4). In Aseprite you can
mark them with the Slice tool and its 9-slices option. Draw the source panel at the smallest size
that shows every detail, usually 8×8 to 24×24.
:::

## Buttons need states

A button that looks the same before and after you click it feels broken. Every interactive
element needs visible **states**:

| State | What changes | Why |
| --- | --- | --- |
| **Normal** | Raised: light top, thick dark base | Says "I can be pressed" |
| **Hover / focus** | Brighter face, highlighted outline | Says "you are on me" (also for gamepad selection) |
| **Pressed** | Face moves **down** 1 pixel, base shrinks, darker | Feels physical: the button sinks |
| **Disabled** | Greys, low contrast, no highlight | Says "not available now" without hiding it |

<div class="pixel-row">
<PixelArt caption="Normal" :colors="{ k: '#1a1423', w: '#f4f1e8', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8' }" :rows="[
  '.kkkkkkkkkkkkkkkk.',
  'kcccccccccccccccck',
  'kbbbbbbwbbwbwbbbbk',
  'kbbbbbwbwbwbwbbbbk',
  'kbbbbbwbwbwwbbbbbk',
  'kbbbbbwbwbwbwbbbbk',
  'kbbbbbbwbbwbwbbbbk',
  'kbbbbbbbbbbbbbbbbk',
  'knnnnnnnnnnnnnnnnk',
  'knnnnnnnnnnnnnnnnk',
  '.kkkkkkkkkkkkkkkk.',
]" />
<PixelArt caption="Hover / focus" :colors="{ w: '#f4f1e8', y: '#ffd166', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8' }" :rows="[
  '.yyyyyyyyyyyyyyyy.',
  'ywwwwwwwwwwwwwwwwy',
  'yccccccnccncnccccy',
  'ycccccncncncnccccy',
  'ycccccncncnncccccy',
  'ycccccncncncnccccy',
  'yccccccnccncnccccy',
  'yccccccccccccccccy',
  'ybbbbbbbbbbbbbbbby',
  'ybbbbbbbbbbbbbbbby',
  '.yyyyyyyyyyyyyyyy.',
]" />
<PixelArt caption="Pressed: shifted down 1 pixel" :colors="{ k: '#1a1423', n: '#1f3f6e', c: '#7fd1e8' }" :rows="[
  '..................',
  '.kkkkkkkkkkkkkkkk.',
  'knnnnnnnnnnnnnnnnk',
  'knnnnnncnncncnnnnk',
  'knnnnncncncncnnnnk',
  'knnnnncncnccnnnnnk',
  'knnnnncncncncnnnnk',
  'knnnnnncnncncnnnnk',
  'knnnnnnnnnnnnnnnnk',
  'knnnnnnnnnnnnnnnnk',
  '.kkkkkkkkkkkkkkkk.',
]" />
<PixelArt caption="Disabled" :colors="{ m: '#6b4e71', a: '#a8a0b8' }" :rows="[
  '.mmmmmmmmmmmmmmmm.',
  'maaaaaaaaaaaaaaaam',
  'maaaaaamaamamaaaam',
  'maaaaamamamamaaaam',
  'maaaaamamammaaaaam',
  'maaaaamamamamaaaam',
  'maaaaaamaamamaaaam',
  'maaaaaaaaaaaaaaaam',
  'mmmmmmmmmmmmmmmmmm',
  'mmmmmmmmmmmmmmmmmm',
  '.mmmmmmmmmmmmmmmm.',
]" />
</div>

The pressed state is the most satisfying when the **whole face, label included, moves down one
pixel** and the thick base becomes thin. All four states keep the same outer size, so the layout
never jumps.

::: tip 🎮 In real games
Console games are played with a gamepad, so the "hover" state is really a **focus** state: the
button the cursor is on. Many games make it unmistakable with a bright outline, a small arrow or a
gentle pulse animation, because it is the only way the player knows where they are in the menu.
:::

## Health bars: readable at a glance

The player reads a health bar out of the corner of the eye while dodging enemies. It needs to
work without being looked at directly:

- a **frame** that always shows the maximum,
- an **empty well** that is clearly darker than the fill but still visible,
- a fill color that contrasts with **both** the empty well and the game behind it,
- optional **segments** so damage can be counted,
- an **icon** instead of a text label.

<div class="pixel-row">
<PixelArt verdict="good" caption="Framed, dark empty well, lit fill, segments and a matching heart icon." :colors="{ k: '#1a1423', p: '#3d2b4a', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b' }" :rows="[
  '.kk...kk............................',
  'kwrk.krrk.kkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kwrrkrrdk.kooooooooooooooooopppppppk',
  'krrrrrrdk.krrrrrdrrrrrdrrrrrkpppppkk',
  'krrrrrrdk.krrrrrdrrrrrdrrrrrkpppppkk',
  '.krrrrdk..krrrrrdrrrrrdrrrrrkpppppkk',
  '..krrdk...kdddddddddddddddddkkkkkkkk',
  '...kdk....kkkkkkkkkkkkkkkkkkkkkkkkkk',
  '....k...............................',
]" bg="#4d9b54" />
<PixelArt verdict="bad" caption="No frame, no empty part, a green fill over green grass. How full is it? What is it?" :colors="{ l: '#a7d468' }" :rows="[
  '....................................',
  '....................................',
  '....................................',
  '....llllllllllllllllllll............',
  '....llllllllllllllllllll............',
  '....llllllllllllllllllll............',
  '....................................',
  '....................................',
  '....................................',
]" bg="#4d9b54" />
</div>

## HUD icons: a family, not a collection

Icons for hearts, coins, keys and potions are tiny sprites, usually 8×8 to 16×16. Draw them as a
**set**, side by side, so you can compare them as you go. They should share:

- the **same outline** color and thickness,
- the **same light direction** (if your game is lit from the top-left, so are the icons),
- the **same palette** and similar amount of detail,
- a similar **visual weight**: no icon much bigger or busier than the others.

<div class="pixel-row">
<PixelArt verdict="good" caption="Heart, coin, key, potion: one outline, top-left light, one palette. A family." :colors="{ k: '#1a1423', a: '#a8a0b8', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166', s: '#d9a066' }" :rows="[
  '.kk...kk.....kkkkk..................kkk...',
  'kwrk.krrk...kyyyyyk....kkk..........ksk...',
  'kwrrkrrdk..kyywyyyok..kywyk.........kak...',
  'krrrrrrdk..kywyyyyok..ky.ykkkkk....kaaak..',
  'krrrrrrdk..kyyyyyyok..kyyyyyyok...kawrrrk.',
  '.krrrrdk...kyyyyyook...kkkkokok..kawrrrrdk',
  '..krrdk....kyyyyoook.......k.k...karrrrrdk',
  '...kdk......koooook...............krrrrdk.',
  '....k........kkkkk.................kkkkk..',
]" />
<PixelArt verdict="bad" caption="Heart without outline, coin lit from below, key as a thin grey line drawing. Three styles in one row." :colors="{ k: '#1a1423', a: '#a8a0b8', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166', s: '#d9a066' }" :rows="[
  '.rr...rr.....kkkkk..................kkk...',
  'rrrr.rrrr...koooook....aaa..........ksk...',
  'rrrrrrrrr..kooooyyyk..a...a.........kak...',
  'rrrrrrrrr..koyyyyyyk..a...aaaaa....kaaak..',
  'drrrrrrrd..koyyyyyyk..a...a..a....kawrrrk.',
  '.drrrrrd...koyyyyywk...aaa...a...kawrrrrdk',
  '..drrrd....koyyyyywk.............karrrrrdk',
  '...drd......kyyyywk...............krrrrdk.',
  '....d........kkkkk.................kkkkk..',
]" />
</div>

Icons also have a **readability** test of their own: show them to someone at 1× for one second.
If they cannot name each icon, simplify the silhouette. A coin is a circle with a highlight; a key
is a ring and teeth; a potion is a round bottle with a neck. Iconic means reduced to the idea.

## Consistency with the game art

The UI and the game world should feel like one product:

- **Pixel size**: UI drawn at the same pixel scale as the sprites. A HUD with pixels half the size
  of the world pixels looks like a different game.
- **Palette**: the UI uses the game palette. Often the UI gets its own small sub-palette (e.g. the
  wood ramp plus one accent) so it stands apart from the world while still belonging to it.
- **Material**: a fantasy game gets wood, parchment and gold; a sci-fi game gets dark glass and
  cyan lines. The frame of your panel is where the world's material shows.
- **Fonts**: the pixel font from the previous lesson, on the same grid.

## ▶ Walkthrough

<PixelPlayer
  title="Building a health bar with an icon"
  :colors="{ k: '#1a1423', p: '#3d2b4a', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b' }"
  :steps="[
    { label: 'Empty HUD slot', say: 'A health bar is a tiny piece of UI with a big job: the player must read it in a split second without looking at it directly.', rows: [
      '....................................',
      '....................................',
      '....................................',
      '....................................',
      '....................................',
      '....................................',
      '....................................',
      '....................................',
      '....................................',
    ] },
    { label: 'Frame', say: 'First a dark frame. The frame shows the maximum, so the player can always judge how full the bar is.', rows: [
      '....................................',
      '..........kkkkkkkkkkkkkkkkkkkkkkkkkk',
      '..........k........................k',
      '..........k........................k',
      '..........k........................k',
      '..........k........................k',
      '..........k........................k',
      '..........kkkkkkkkkkkkkkkkkkkkkkkkkk',
      '....................................',
    ] },
    { label: 'Empty well', say: 'Inside it, the empty part in a dark purple. Empty must be clearly darker than full, but still visible.', rows: [
      '....................................',
      '..........kkkkkkkkkkkkkkkkkkkkkkkkkk',
      '..........kppppppppppppppppppppppppk',
      '..........kppppppppppppppppppppppppk',
      '..........kppppppppppppppppppppppppk',
      '..........kppppppppppppppppppppppppk',
      '..........kppppppppppppppppppppppppk',
      '..........kkkkkkkkkkkkkkkkkkkkkkkkkk',
      '....................................',
    ] },
    { label: 'Fill', say: 'The red fill, about seventy percent. Red reads as health in many games, but any color works if it contrasts with the empty well.', rows: [
      '....................................',
      '..........kkkkkkkkkkkkkkkkkkkkkkkkkk',
      '..........krrrrrrrrrrrrrrrrrpppppppk',
      '..........krrrrrrrrrrrrrrrrrpppppppk',
      '..........krrrrrrrrrrrrrrrrrpppppppk',
      '..........krrrrrrrrrrrrrrrrrpppppppk',
      '..........krrrrrrrrrrrrrrrrrpppppppk',
      '..........kkkkkkkkkkkkkkkkkkkkkkkkkk',
      '....................................',
    ] },
    { label: 'Light and shade', say: 'A light top row and a dark bottom row on the fill make it look like a tube of liquid, lit from above like the rest of the game.', rows: [
      '....................................',
      '..........kkkkkkkkkkkkkkkkkkkkkkkkkk',
      '..........kooooooooooooooooopppppppk',
      '..........krrrrrrrrrrrrrrrrrpppppppk',
      '..........krrrrrrrrrrrrrrrrrpppppppk',
      '..........krrrrrrrrrrrrrrrrrpppppppk',
      '..........kdddddddddddddddddkkkkkkkk',
      '..........kkkkkkkkkkkkkkkkkkkkkkkkkk',
      '....................................',
    ] },
    { label: 'Segments', say: 'Thin dividers every six pixels split the bar into chunks. Now the player can count damage: one hit, one chunk.', rows: [
      '....................................',
      '..........kkkkkkkkkkkkkkkkkkkkkkkkkk',
      '..........kooooooooooooooooopppppppk',
      '..........krrrrrdrrrrrdrrrrrkpppppkk',
      '..........krrrrrdrrrrrdrrrrrkpppppkk',
      '..........krrrrrdrrrrrdrrrrrkpppppkk',
      '..........kdddddddddddddddddkkkkkkkk',
      '..........kkkkkkkkkkkkkkkkkkkkkkkkkk',
      '....................................',
    ] },
    { label: 'Icon', say: 'A heart icon on the left labels the bar without any text. It uses the same outline, light direction and reds as the bar.', rows: [
      '.kk...kk............................',
      'kwrk.krrk.kkkkkkkkkkkkkkkkkkkkkkkkkk',
      'kwrrkrrdk.kooooooooooooooooopppppppk',
      'krrrrrrdk.krrrrrdrrrrrdrrrrrkpppppkk',
      'krrrrrrdk.krrrrrdrrrrrdrrrrrkpppppkk',
      '.krrrrdk..krrrrrdrrrrrdrrrrrkpppppkk',
      '..krrdk...kdddddddddddddddddkkkkkkkk',
      '...kdk....kkkkkkkkkkkkkkkkkkkkkkkkkk',
      '....k...............................',
    ] },
    { label: 'Judge at 1x', say: 'At real size, the bar should read as mostly full at a glance, and the heart should be recognisable without zooming in.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="r_yjgSZ9i7s" title="How to make Pixel Art Buttons!" author="Pixel Overload" />

## Try it

Design a mini HUD on a 48×16 canvas:

1. Draw a heart or shield icon (9×9) at the left.
2. Next to it, a framed bar with an empty well and a fill about two thirds full. Add light and
   shade rows and segment dividers.
3. On the right, a coin icon of the same size and style.
4. Check that both icons share outline, light direction and palette.

<PixelEditor :width="48" :height="16" palette="craft16" id="m11-l04-hud" title="Mini HUD" />

## Common pitfalls

::: warning Scaling UI by a fraction
Scaling a panel by 1.5 or 2.33 creates uneven pixel widths. Use 9-slicing or whole-number scales.
:::

::: warning Details on 9-slice edges
A unique detail in the middle of an edge gets stretched or repeated. Put details in the corners.
:::

::: warning Buttons without feedback
If the pressed state is missing, players click twice and wonder if the game froze.
:::

::: warning UI from another game
Icons in different styles, or a smooth vector font over pixel art, break the illusion. Draw the UI
with the same rules as the sprites.
:::

## Quiz

<Quiz :questions="[
  { q: 'In a 9-slice panel, what happens to the corners when the panel is resized?', options: ['They are stretched in both directions', 'They are copied unchanged', 'They are removed', 'They are scaled by the same factor as the panel'], answer: 1, explain: 'Corners never stretch. Only edges (in one direction) and the centre change size.' },
  { q: 'What is the most physical-feeling pressed state for a button?', options: ['Change the label text', 'Make the button bigger', 'Move the face down one pixel and shrink the base', 'Add a sparkle'], answer: 2, explain: 'Sinking by a pixel mimics a real button being pushed.' },
  { q: 'Why does a health bar need a visible empty part?', options: ['So the player can judge how full it is', 'To use more colors', 'Because engines require it', 'It does not need one'], answer: 0, explain: 'The empty well and frame show the maximum, so the fill reads as a proportion at a glance.' },
  { q: 'Which is NOT a rule for a consistent icon set?', options: ['Same outline style', 'Same light direction', 'Same palette', 'Each icon in its own unique style'], answer: 3, explain: 'Icons should look like one family. Unique styles per icon is exactly what to avoid.' },
]" />

## Key takeaways

- Panels: **outline, bevel, frame, quiet fill**, lit like the rest of the game.
- **9-slice** one small panel to get any size: corners fixed, edges in one direction, centre in both.
- Buttons need **normal, hover/focus, pressed and disabled** states of the same size.
- Health bars: **frame, empty well, contrasting fill, segments, icon**.
- Draw icons as a **family** and keep UI **consistent** with the game art: pixel size, palette,
  material and font.
