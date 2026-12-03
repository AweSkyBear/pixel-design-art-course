# Items, pickups & icons

> After this lesson you can draw clear 16×16 item icons, make in-world pickups that catch the eye,
> and keep a whole icon set consistent in lighting, outline and size.

## Why it matters

Open the inventory of almost any game and you see a grid of tiny pictures: potions, keys, swords,
coins, scrolls. Players scan that grid in a second and find what they need, without reading a
word. That only works when every icon is **instantly readable** and the whole set looks like it
belongs together.

Items are also the best way to practice everything you have learned so far. They are small, they
do not need to animate much, and you can finish one in fifteen minutes. A finished set of twelve
consistent icons looks far more professional than a single complicated character, and it is great
portfolio material.

## Inventory icons

An inventory icon is a **label in picture form**. It needs to say "what is this?" faster than text
would. That leads to a few conventions:

- **One object, centered, as big as the frame allows.** No backgrounds, no scenes.
- **A recognizable angle.** Show the object from the side that identifies it best: a potion from
  the side, a ring at a slight angle, a sword on the diagonal.
- **Exaggerated features.** A key with a big round bow and chunky teeth, a potion with an oversized
  cork. The defining part gets the extra pixels.
- **Strong silhouette and outline.** Icons sit on panels, slots and highlights of many colors; a
  dark outline keeps them readable on all of them.

### The 16×16 conventions

Sixteen by sixteen is the most common icon size in pixel art. These habits make icons sit well in
any interface:

| Convention | Why |
| --- | --- |
| Leave a **1-pixel margin** on all sides | Slots, frames and selection highlights do not cover the icon |
| Use the **diagonal** for long objects | A sword on the diagonal is about 40% longer than one standing upright |
| Keep the **visual center** in the middle | Icons look misplaced when their weight sits off-center |
| Same **outline** color and weight for all icons | The set reads as one family |
| Same **light direction** for all icons | Inconsistent highlights look like mistakes |

<div class="pixel-row">
<PixelArt verdict="good" caption="Diagonal blade, 1-pixel margin on every side: the sword uses the whole frame." :colors="{ k: '#1a1423', w: '#f4f1e8', g: '#a8a0b8', y: '#ffd166', D: '#7a2e3a' }" :rows="['................', '............kkk.', '...........kwgk.', '..........kwgk..', '.........kwgk...', '........kwgk....', '.......kwgk.....', '...k..kwgk......', '...kykwgk.......', '....kyygk.......', '....kDkyyk......', '...kDk..kyk.....', '..kDk....k......', '.kyk............', '..k.............', '................']" />
<PixelArt verdict="bad" caption="Upright and touching the top edge: shorter, cramped, and a slot frame would cut off the tip." :colors="{ k: '#1a1423', w: '#f4f1e8', g: '#a8a0b8', y: '#ffd166', D: '#7a2e3a' }" :rows="['.......kk.......', '......kwgk......', '......kwgk......', '......kwgk......', '......kwgk......', '......kwgk......', '......kwgk......', '......kwgk......', '......kwgk......', '....kkyyyykk....', '....kyyyyyyk....', '.....kkDDkk.....', '......kDDk......', '......kDDk......', '......kyyk......', '......kkkk......']" />
</div>

::: tip 🔍 Zoom out
Icons are judged at the size the player sees them, often 1× or 2× inside a slot. Draw a quick
dark square around your icon (or look at it on a dark panel) and squint. If you cannot name the
item in under a second, simplify the shape.
:::

## Consistency across an icon set

One great icon is easy. Twenty icons that look like they were made by the same hand on the same
day is the real skill. The two things that break sets most often are **light direction** and
**outline style**.

<div class="pixel-row">
<PixelArt verdict="good" caption="Potion: light from the top left, ink outline." :colors="{ k: '#1a1423', s: '#d9a066', D: '#7a2e3a', w: '#f4f1e8', g: '#a8a0b8', r: '#c83f49', o: '#f08a4b' }" :rows="['...kkkk...', '...ksDk...', '...kwgk...', '..kwgggk..', '.kwrrrrDk.', '.korrrrDk.', '.krrrrDDk.', '.krrrDDDk.', '..kDDDDk..', '...kkkk...']" />
<PixelArt verdict="good" caption="Gem: same light, same outline, same margin." :colors="{ k: '#1a1423', c: '#7fd1e8', w: '#f4f1e8', b: '#3b7dd8', B: '#1f3f6e' }" :rows="['..........', '..kkkkkk..', '.kcwccbbk.', 'kcwccccbBk', 'kcccccbbBk', '.kccbbbBk.', '..kcbbBk..', '...kbBk...', '....kk....', '..........']" />
<PixelArt verdict="good" caption="Coin: same rules. The three icons read as one family." :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b', w: '#f4f1e8' }" :rows="['..........', '...kkkk...', '..kwyyyk..', '.kwyyyyok.', '.kyyoyyok.', '.kyyoyyok.', '.kyyyyook.', '..kyoook..', '...kkkk...', '..........']" />
</div>

<div class="pixel-row">
<PixelArt verdict="bad" caption="Potion lit from the right." :colors="{ k: '#1a1423', s: '#d9a066', D: '#7a2e3a', w: '#f4f1e8', g: '#a8a0b8', r: '#c83f49', o: '#f08a4b' }" :rows="['...kkkk...', '...kDsk...', '...kgwk...', '..kgggwk..', '.kDrrrrwk.', '.kDrrrrok.', '.kDDrrrrk.', '.kDDDrrrk.', '..kDDDDk..', '...kkkk...']" />
<PixelArt verdict="bad" caption="Gem with no outline, lit from below." :colors="{ c: '#7fd1e8', w: '#f4f1e8', b: '#3b7dd8', B: '#1f3f6e' }" :rows="['..........', '..BBBBBB..', '.BbbbbbbB.', 'BbbbbbbccB', 'bbbbbcccwc', '.bbbccwcc.', '..bccwcc..', '...cwcc...', '....cc....', '..........']" />
<PixelArt verdict="bad" caption="Coin with a red outline and a random highlight." :colors="{ D: '#7a2e3a', y: '#ffd166', w: '#f4f1e8' }" :rows="['..........', '...DDDD...', '..DyyyyD..', '.DyyyyyyD.', '.DyyyyyyD.', '.DyyywyyD.', '.DyyyyyyD.', '..DyyyyD..', '...DDDD...', '..........']" />
</div>

Each bad icon might look fine alone. Side by side they look like three different games. Before you
draw a set, write a tiny **style guide** and stick to it:

- Light direction (for example: top left, always).
- Outline: ink, full outline, or sel-out with ink at the bottom.
- Canvas and margin: 16×16 with 1-pixel margin.
- Number of shades per material: for example 3 for metal, 3 for liquids, 2 for wood.
- Highlight: one small white or near-white cluster on shiny items only.

::: tip 🖌️ Studio tip
Draw icons as a **sheet**: one large canvas divided into a 16×16 grid. Aseprite, LibreSprite and
Pixelorama can show a custom grid (set it to 16×16), and Piskel lets you keep each icon as a frame.
Seeing all icons at once makes inconsistencies jump out. In the in-browser editor, use a 32×32 or
48×48 canvas as a 2×2 or 3×3 sheet.
:::

## Pickups in the world

An inventory icon sits still on a neat panel. A **pickup** lies on the ground in a busy level, and
it has to say "grab me!" against grass, stone and enemies. Pickups usually push readability further:

- **Higher contrast and saturation** than the background tiles around them.
- **A light edge or glow** so they do not merge into the floor.
- **Motion**: a slow bob, a spin or a sparkle. The eye notices movement long before color.
- **Same shape as the inventory icon**, so the player connects the two.

<PixelAnim title="Pickup bob and sparkle" :fps="8" caption="Two pixels of movement and one sparkle pixel are enough to make a coin say: collect me." :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b', w: '#f4f1e8' }" :frames="[
  { rows: ['..........', '..........', '...kkkk...', '..kwyyyk..', '.kwyyyyok.', '.kyyoyyok.', '.kyyoyyok.', '.kyyyyook.', '..kyoook..', '...kkkk...'], hold: 3 },
  { rows: ['..........', '...kkkk...', '..kwyyyk..', '.kwyyyyok.', '.kyyoyyok.', '.kyyoyyok.', '.kyyyyook.', '..kyoook..', '...kkkk...', '..........'], hold: 2 },
  { rows: ['........w.', '...kkkk...', '..kwyyyk..', '.kwyyyyok.', '.kyyoyyok.', '.kyyoyyok.', '.kyyyyook.', '..kyoook..', '...kkkk...', '..........'], hold: 2 },
  { rows: ['..........', '...kkkk...', '..kwyyyk..', '.kwyyyyok.', '.kyyoyyok.', '.kyyoyyok.', '.kyyyyook.', '..kyoook..', '...kkkk...', '..........'], hold: 1 },
]" />

::: tip 🎮 In real games
Many games reuse one bob or sparkle animation for every pickup, then vary only the item sprite.
Players learn the motion as a signal: anything that bobs can be collected. Rare items often get a
stronger effect (a bigger glow or a longer sparkle) so they stand out from common ones.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Drawing a potion icon that fits the set"
  :colors="{ k: '#1a1423', s: '#d9a066', D: '#7a2e3a', w: '#f4f1e8', g: '#a8a0b8', r: '#c83f49', o: '#f08a4b' }"
  :steps="[
    { label: 'Outline', rows: ['...kkkk...', '...k..k...', '...k..k...', '..k....k..', '.k......k.', '.k......k.', '.k......k.', '.k......k.', '..k....k..', '...kkkk...'], say: 'Start with the outline in ink: a narrow neck, a round body. The cork and neck are a little oversized on purpose; they are what say potion and not ball.' },
    { label: 'Flat colors', rows: ['...kkkk...', '...kssk...', '...kggk...', '..kggggk..', '.krrrrrrk.', '.krrrrrrk.', '.krrrrrrk.', '.krrrrrrk.', '..krrrrk..', '...kkkk...'], say: 'Fill with flat colors: sand for the cork, lilac grey for the empty glass, red for the liquid. Check the 1 times preview; the object already reads.' },
    { label: 'Shadow side', rows: ['...kkkk...', '...ksDk...', '...kggk...', '..kggggk..', '.krrrrrDk.', '.krrrrrDk.', '.krrrrDDk.', '.krrrDDDk.', '..kDDDDk..', '...kkkk...'], say: 'The set style guide says light comes from the top left. So the dark red shadow grows toward the bottom right, as one clean crescent cluster. The cork gets one shadow pixel too.' },
    { label: 'Highlights', rows: ['...kkkk...', '...ksDk...', '...kwgk...', '..kwgggk..', '.kwrrrrDk.', '.korrrrDk.', '.krrrrDDk.', '.krrrDDDk.', '..kDDDDk..', '...kkkk...'], say: 'A white streak runs down the left side of the glass, and one orange pixel continues it into the liquid. One highlight cluster, on the lit side, just like every other icon in the set.' },
    { label: 'Check the margin', mark: [[0, 4], [9, 4], [4, 0], [4, 9]], say: 'In a sixteen by sixteen slot this ten by ten potion leaves room on all sides. Never let the outline touch the edge of the icon frame.' },
    { label: 'Compare with the set', say: 'Put the potion next to the gem and the coin from this lesson. Same ink outline, same top left light, one white highlight each. They now look like one family.' },
  ]"
/>

## Try it

Draw a **set of three icons** on a 32×32 canvas used as a 2×2 grid of 16×16 cells (the fourth cell
is a bonus). Pick from: a key, an apple, a shield, a scroll, a bomb, a ring.

1. Write your mini style guide first: light direction, outline, margin.
2. Draw each icon with a 1-pixel margin inside its cell.
3. Compare all three at 1×. Fix anything that breaks the style guide.

<PixelEditor :width="32" :height="32" palette="craft16" id="m06-l04-icons" title="Icon set practice" />

## Common pitfalls

::: warning Drawing a scene instead of an object
Grass under the sword, a table under the potion: backgrounds make icons harder to read. One object,
transparent background.
:::

::: warning Touching the edge
An icon that fills all sixteen pixels gets cut off by slot frames and selection outlines. Keep a
1-pixel margin.
:::

::: warning Mixed light directions
Icons drawn on different days often end up with different light. Check the whole sheet against
your style guide before you call it done.
:::

::: warning Pickups that blend into the floor
A pickup drawn with the same colors and contrast as the ground tiles disappears. Raise contrast,
add an outline or glow, and use motion.
:::

## Quiz

<Quiz :questions="[
  { q: 'Why are long items like swords often drawn on the diagonal in 16×16 icons?', options: ['Diagonal lines are easier to draw', 'The diagonal is the longest line in the square, so the item can be bigger', 'Engines rotate icons anyway', 'It is required by most game engines'], answer: 1, explain: 'The diagonal of a square is about 40% longer than a side, giving long objects more room.' },
  { q: 'Which choice best keeps an icon set consistent?', options: ['A different highlight color for each icon', 'Drawing each icon at a different size', 'The same light direction and outline style for every icon', 'Using every color in the palette on every icon'], answer: 2, explain: 'Light direction and outline style are what make icons look like one family.' },
  { q: 'Why leave a 1-pixel margin around a 16×16 icon?', options: ['So slot frames and selection highlights do not cover it', 'Because engines cannot draw the edge pixels', 'To save memory', 'To make the icon look smaller on purpose'], answer: 0, explain: 'Interfaces often draw borders or highlights on the edge pixels of a slot.' },
  { q: 'What makes an in-world pickup stand out most quickly?', options: ['More detailed shading', 'A darker color than the floor', 'A longer name', 'Motion such as a bob or sparkle, plus higher contrast'], answer: 3, explain: 'The eye notices motion first, then contrast. Detail comes last.' },
]" />

## Key takeaways

- An **icon** is a picture label: one object, centered, exaggerated, with a strong outline.
- **16×16 conventions**: 1-pixel margin, diagonal for long items, centered visual weight.
- A set stays consistent through one **light direction**, one **outline style** and a written **style guide**.
- **Pickups** need extra contrast, a light edge or glow, and **motion** to stand out in a level.
- Work on an **icon sheet** so inconsistencies are visible at a glance.
