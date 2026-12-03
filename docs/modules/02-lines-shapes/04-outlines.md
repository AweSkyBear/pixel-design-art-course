# Outlines that hold a shape

> After this lesson you can choose how thick and what color an outline should be, decide when to
> use inner lines, and use outlines to keep a sprite readable on any background.

## Why it matters

Put a green slime on green grass and it vanishes. Give it a thick black outline and it pops out, but
now it looks like a sticker from a coloring book, and all its detail is gone. Somewhere between
those two is the outline that makes a sprite readable **and** keeps it looking alive.

Outlines are the strongest lines in most sprites. They define the silhouette you worked so hard on,
separate a character from the world, and they use up a big share of your pixel budget: on a 16×16
sprite the outline can easily be a third of all pixels. Every choice you make about them shows.

## Outline weight: one pixel is usually enough

At small sizes, **1-pixel outlines** are the default. Each extra pixel of outline thickness is taken
from the inside of the sprite, where your colors, shading and details live. Compare the same slime
with a 1 px and a 2 px outline:

<div class="pixel-row">
<PixelArt verdict="good" caption="1 px outline: room for shading, a highlight and a mouth." :colors="{ e: '#1d3328', g: '#4d9b54', n: '#2e5c4b', l: '#a7d468', w: '#f4f1e8', k: '#1a1423' }" :rows="['................', '......eeee......', '....eeggggee....', '...egllggggge...', '..egwgggggggge..', '..elggggggggge..', '.eglgkggggkggge.', '.egggkggggkggge.', 'eggggggeegggggne', 'eggggggggggggnne', 'eggggnnnnnnnnnne', '.eeeeeeeeeeeeee.']" />
<PixelArt verdict="bad" caption="2 px outline: heavy, and the outline has eaten the shading." :colors="{ e: '#1d3328', g: '#4d9b54', n: '#2e5c4b', l: '#a7d468', w: '#f4f1e8', k: '#1a1423' }" :rows="['................', '......eeee......', '....eeeeeeee....', '...eeelgggeee...', '..eewgggggggee..', '..eeggggggggee..', '.eelgkggggkggee.', '.eeggkggggkggee.', 'eeggggggggggggee', 'eegggggggggggnee', 'eeeeeeeeeeeeeeee', '.eeeeeeeeeeeeee.']" />
</div>

Thicker outlines are not wrong; they are a **style**. They suit very bold, cartoony or chunky art,
and larger sprites (64 px and up) can afford them. A common middle ground is a 1 px outline that
becomes **2 px at the bottom** or on the shadow side, giving the sprite weight and grounding it.

## Black or colored?

The simplest outline is pure black (or near-black). It is easy and very readable, but it can look
harsh and flat, because real objects do not have black lines around them. Many pixel artists use a
**dark colored outline** instead: a very dark version of the color it surrounds, often shifted toward
a cool hue.

<div class="pixel-row">
<PixelArt caption="Pure black outline: maximum contrast, a bit harsh." :colors="{ z: '#000000', e: '#000000', g: '#4d9b54', n: '#2e5c4b', l: '#a7d468', w: '#f4f1e8', k: '#1a1423' }" :rows="['................', '......zzzz......', '....zzggggzz....', '...zgllgggggz...', '..zgwggggggggz..', '..zlgggggggggz..', '.zglgkggggkgggz.', '.zgggkggggkgggz.', 'zggggggzzgggggnz', 'zggggggggggggnnz', 'zggggnnnnnnnnnnz', '.zzzzzzzzzzzzzz.']" />
<PixelArt caption="Dark green outline: still readable, softer and more natural." :colors="{ e: '#1d3328', g: '#4d9b54', n: '#2e5c4b', l: '#a7d468', w: '#f4f1e8', k: '#1a1423' }" :rows="['................', '......eeee......', '....eeggggee....', '...egllggggge...', '..egwgggggggge..', '..elggggggggge..', '.eglgkggggkggge.', '.egggkggggkggge.', 'eggggggeegggggne', 'eggggggggggggnne', 'eggggnnnnnnnnnne', '.eeeeeeeeeeeeee.']" />
</div>

| Outline | Strengths | Weaknesses | Good for |
| --- | --- | --- | --- |
| Pure black | Maximum readability, simple, consistent | Harsh, flattens color, can look dated | Tiny sprites, UI icons, bold cartoon styles |
| Near-black ink (like `#1a1423`) | Almost as readable, slightly warmer | Same color everywhere | Most course figures, general use |
| Dark colored per material | Softer, more natural, richer color | More colors to manage | Characters, organic shapes, larger sprites |

There is no single right answer. What matters is **consistency** across everything in the same game:
pick a rule and apply it to every sprite. The next step, outlines that change color depending on
the light (*selective outlining*), is covered in
[Module 05](/modules/05-aa-dithering/02-selective-outlining).

::: tip 🎮 In real games
Look closely at modern pixel-art games and you will find all three approaches. Fast action games
often use dark outlines so characters never get lost in busy levels; calm exploration games often
use colored or partial outlines for a softer, painterly look. Some games use outlines only on
characters and items, and none on backgrounds, so the interactive things stand out.
:::

## Inner lines

**Inner lines** are lines inside the silhouette that separate parts: the ribs of a pumpkin, the
fold of a sleeve, the line between a head and a hat. Drawn in the full outline color, they turn a
sprite into a coloring book page. Drawn in a darker shade of the **local color**, they separate the
parts while keeping the form soft:

<div class="pixel-row">
<PixelArt verdict="bad" caption="Inner lines in outline black: looks like separate pieces glued together." :colors="{ k: '#1a1423', o: '#f08a4b', r: '#c83f49', y: '#ffd166', n: '#4d9b54', d: '#7a2e3a' }" :rows="['.......nn.......', '.......nn.......', '...kkkkkkkkkk...', '..kookooookork..', '.koyokooookorrk.', 'koyokooooookrrrk', 'koyokooooookrrrk', 'koookooooookrrrk', 'koookooooookrrrk', '.koookooookorrk.', '..kookooookork..', '...kkkkkkkkkk...']" />
<PixelArt verdict="good" caption="Inner lines in a dark local shade: one solid pumpkin with grooves." :colors="{ k: '#1a1423', o: '#f08a4b', r: '#c83f49', y: '#ffd166', n: '#4d9b54', d: '#7a2e3a' }" :rows="['.......nn.......', '.......nn.......', '...kkkkkkkkkk...', '..koodoooodork..', '.koyodoooodorrk.', 'koyodoooooodrrrk', 'koyodoooooodrrrk', 'kooodoooooodrrrk', 'kooodoooooodrrrk', '.kooodoooodorrk.', '..koodoooodork..', '...kkkkkkkkkk...']" />
</div>

Use inner lines **only where the form really breaks**: overlapping parts, deep grooves, places where
two areas have the same color and would otherwise merge. If two parts already have different
values, they do not need a line between them at all.

## Outlines for readability

The main job of an outline is to make a sprite readable against **whatever is behind it**. That
matters most when the background is busy or has similar colors:

<div class="pixel-row">
<PixelArt verdict="bad" caption="No outline on a grass background: the slime nearly disappears." :colors="{ e: '#1d3328', g: '#4d9b54', n: '#2e5c4b', l: '#a7d468', w: '#f4f1e8', k: '#1a1423' }" :rows="['nglggggnglggggnglggg', 'lggggnglggggnglggggn', 'gggnglgggggglggggngl', 'gnglgggggggggggnglgg', 'glgggggllgggggglgggg', 'ggggggwgggggggggggng', 'ggngglggggggggggnglg', 'nglgglgkggggkggggggg', 'lggggggkggggkggggggn', 'ggggggggggggggggnggl', 'gngggggggggggggnnggg', 'glgggggnnnnnnnnnnggg', 'ggggggggggggggggggng', 'ggnglggggnglggggnglg']" />
<PixelArt verdict="good" caption="Dark outline: the slime separates cleanly from the grass." :colors="{ e: '#1d3328', g: '#4d9b54', n: '#2e5c4b', l: '#a7d468', w: '#f4f1e8', k: '#1a1423' }" :rows="['nglggggnglggggnglggg', 'lggggnglggggnglggggn', 'gggnglggeeeelggggngl', 'gnglggeeggggeegnglgg', 'glgggegllgggggelgggg', 'ggggegwggggggggeggng', 'ggngelgggggggggenglg', 'ngleglgkggggkgggeggg', 'lggegggkggggkgggeggn', 'ggeggggggeegggggnegl', 'gneggggggggggggnnegg', 'gleggggnnnnnnnnnnegg', 'gggeeeeeeeeeeeeeegng', 'ggnglggggnglggggnglg']" />
</div>

Always test a sprite on the backgrounds it will actually appear on. A sprite that looks perfect on
the editor's grey checkerboard can vanish on a forest floor.

::: tip 🖌️ Studio tip
Draw the outline on its **own layer**. Then you can recolor it in one step (lock transparency, fill
with a new color), hide it to check the shapes inside, and try black vs colored in seconds. Aseprite,
LibreSprite, Pixelorama and Piskel all support layers; in the in-browser `PixelEditor`, try the
outline color early, before you shade.
:::

## Clean outlines use everything you have learned

An outline is just a line, so all the rules from this module apply:

* **Straight parts** use clean ratios (1:1, 2:1…), [lesson 1](/modules/02-lines-shapes/01-pixel-perfect-lines).
* **Curved parts** use smooth segment sequences, [lesson 2](/modules/02-lines-shapes/02-curves-circles).
* **No accidental doubles or jaggies**, [lesson 3](/modules/02-lines-shapes/03-jaggies-doubles).

Because the outline traces the silhouette, any jaggy in it is a dent in the whole shape. It is worth
being picky here.

## ▶ Walkthrough

<PixelPlayer
  title="Outlining a slime"
  :colors="{ z: '#000000', e: '#1d3328', g: '#4d9b54', n: '#2e5c4b', l: '#a7d468', w: '#f4f1e8', k: '#1a1423' }"
  :steps="[
    { label: 'Flat shape', rows: ['................', '......gggg......', '....gggggggg....', '...gggggggggg...', '..gggggggggggg..', '..gggggggggggg..', '.gggggggggggggg.', '.gggggggggggggg.', 'gggggggggggggggg', 'gggggggggggggggg', 'gggggggggggggggg', '.gggggggggggggg.'], say: 'We start from a flat green slime shape, sixteen by twelve. Without an outline, the edge is only as clear as the background behind it allows.' },
    { label: 'Black outline', rows: ['................', '......zzzz......', '....zzggggzz....', '...zggggggggz...', '..zggggggggggz..', '..zggggggggggz..', '.zggggggggggggz.', '.zggggggggggggz.', 'zggggggggggggggz', 'zggggggggggggggz', 'zggggggggggggggz', '.zzzzzzzzzzzzzz.'], say: 'First a one pixel outline in pure black, tracing the silhouette. The curve uses smooth segments, and the bottom is a straight flat line.' },
    { label: 'Eyes', rows: ['................', '......zzzz......', '....zzggggzz....', '...zggggggggz...', '..zggggggggggz..', '..zggggggggggz..', '.zgggkggggkgggz.', '.zgggkggggkgggz.', 'zggggggggggggggz', 'zggggggggggggggz', 'zggggggggggggggz', '.zzzzzzzzzzzzzz.'], say: 'Two eyes, each two pixels tall, set a little apart. Eyes in a very dark color read clearly against the green.' },
    { label: 'Shade and light', rows: ['................', '......zzzz......', '....zzggggzz....', '...zgllgggggz...', '..zgwggggggggz..', '..zlgggggggggz..', '.zglgkggggkgggz.', '.zgggkggggkgggz.', 'zgggggggggggggnz', 'zggggggggggggnnz', 'zggggnnnnnnnnnnz', '.zzzzzzzzzzzzzz.'], say: 'A darker green along the bottom and right side, and a light green and white highlight at the top left. The slime now has volume.' },
    { label: 'Colored outline', rows: ['................', '......eeee......', '....eeggggee....', '...egllggggge...', '..egwgggggggge..', '..elggggggggge..', '.eglgkggggkggge.', '.egggkggggkggge.', 'egggggggggggggne', 'eggggggggggggnne', 'eggggnnnnnnnnnne', '.eeeeeeeeeeeeee.'], say: 'Now we swap the black outline for a very dark green. It still separates the slime from any background, but it feels softer and belongs to the slime.' },
    { label: 'Inner line', rows: ['................', '......eeee......', '....eeggggee....', '...egllggggge...', '..egwgggggggge..', '..elggggggggge..', '.eglgkggggkggge.', '.egggkggggkggge.', 'eggggggeegggggne', 'eggggggggggggnne', 'eggggnnnnnnnnnne', '.eeeeeeeeeeeeee.'], say: 'A tiny two pixel mouth in the outline color. Inner lines are best kept short and only used where they carry meaning, like a face.' },
    { label: 'Judge at 1x', say: 'At real size the outline holds the shape, the eyes read, and nothing looks harsh. Try picturing it on grass, then on a dark cave floor.' },
  ]"
/>

## Try it

Draw a simple creature or item at 16×16 (a slime, a fruit, a rock) with a **1 px outline**:

1. First outline it in ink black and shade it.
2. Then recolor the outline to a dark version of the main color.
3. Add one inner line in a dark local shade where two parts meet.
4. Compare both versions at 1×. Which fits the mood you want?

<PixelEditor :width="16" :height="16" palette="craft16" id="m02-l04-outline" title="Outline practice" />

## Common pitfalls

::: warning Outlining every detail
Every internal feature does not need a line. Separating parts with value (light vs dark) is usually
cleaner than drawing more lines.
:::

::: warning Thick outlines on tiny sprites
At 16×16, a 2 px outline leaves almost no room inside. Keep it 1 px and add weight with a darker
bottom edge if needed.
:::

::: warning Mixing outline styles in one game
A black-outlined hero next to colored-outlined enemies and unoutlined items looks like three games.
Pick a rule and apply it everywhere.
:::

::: warning Forgetting the background
An outline color that works on white may disappear on a dark level. Test sprites on their real
backgrounds.
:::

## Quiz

<Quiz :questions="[
  { q: 'Why are 1 px outlines the default at small sizes?', options: ['Thicker outlines are not allowed', 'Every extra pixel of outline is taken from the inside, where shading and detail live', 'Game engines cannot render 2 px outlines', 'They use fewer colors'], answer: 1, explain: 'At 16×16 the outline already uses a large share of the pixel budget. Doubling it leaves little room for anything else.' },
  { q: 'What is a dark colored outline?', options: ['A black outline with a glow', 'An outline that changes thickness', 'An outline made of the brightest color', 'A very dark version of the color it surrounds instead of pure black'], answer: 3, explain: 'Colored outlines keep readability while looking softer and more natural than black.' },
  { q: 'When are inner lines most useful?', options: ['Where the form really breaks or two same-colored parts would merge', 'Around every single detail', 'Only on backgrounds', 'Never, they are always a mistake'], answer: 0, explain: 'Inner lines separate overlapping parts or deep grooves. Elsewhere, value differences do the job more cleanly.' },
  { q: 'Your green slime vanishes on a grass level. What is the most direct fix?', options: ['Make the sprite bigger', 'Add more highlights', 'Give it a dark outline so its silhouette separates from the background', 'Use dithering on the grass'], answer: 2, explain: 'Outlines exist to separate a sprite from what is behind it, especially when colors are similar.' },
]" />

## Key takeaways

- Default to **1 px outlines** at small sizes; thicker outlines are a deliberate style.
- **Black** outlines are bold and simple; **dark colored** outlines are softer and more natural.
- Draw **inner lines** in a dark local shade, and only where the form really breaks.
- Outlines exist for **readability**: test sprites on their real backgrounds.
- Outlines are lines: keep their slopes clean, their curves smooth and their pixels free of doubles.
- Choose an outline rule and apply it **consistently** to everything in the same game.
