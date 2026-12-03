# Pixel fonts & lettering

> After this lesson you can design your own readable pixel letters at 3×5 and 5×7, space them
> properly, and make text stay legible on top of busy game art.

## Why it matters

You finish a lovely pixel-art game screen, then type the score in your computer's default font.
It is smooth, anti-aliased and the wrong size, and suddenly the whole screen looks like a mock-up.
Or you shrink a regular font down to 8 pixels tall and every letter turns into a blurry smudge.

Text is part of the art. In a pixel-art game, letters must sit on the same pixel grid, use the same
palette and follow the same rules as everything else. The good news: a pixel font is just a small
set of tiny sprites, and you already know how to draw tiny sprites. This lesson shows you how to
design them so that they are **readable first** and stylish second.

## Two classic sizes: 3×5 and 5×7

Pixel fonts are described by the size of a capital letter in pixels: **width × height**. Two sizes
cover most needs.

| Size | Use it for | Trade-off |
| --- | --- | --- |
| **3×5** | Tiny HUD numbers, damage pop-ups, labels on small screens | Very compact, but some letters (M, N, W) do not fit in 3 pixels and need to be wider. Lowercase is hardly possible. |
| **5×7** | Dialogue, menus, item names | Readable even for long text. Enough room for curves, lowercase and accents. |

Here is a complete 3×5 alphabet with digits, designed for this course. Notice that **M, N and W
are wider**: forcing them into 3 pixels would make them unreadable. A font where letters have
different widths is called **proportional**.

<PixelArt caption="An original 3×5 font. Most letters are 3 wide; M and W are 5, N is 4. Each line has 1 pixel between letters." :colors="{ k: '#1a1423' }" :rows="[
  '.........................................',
  '..k..kk...kk.kk..kkk.kkk..kk.k.k.kkk.....',
  '.k.k.k.k.k...k.k.k...k...k...k.k..k......',
  '.kkk.kk..k...k.k.kk..kk..k.k.kkk..k......',
  '.k.k.k.k.k...k.k.k...k...k.k.k.k..k......',
  '.k.k.kk...kk.kk..kkk.k....kk.k.k.kkk.....',
  '.........................................',
  '...k.k.k.k...k...k.k..k..k..kk...k..kk...',
  '...k.k.k.k...kk.kk.kk.k.k.k.k.k.k.k.k.k..',
  '...k.kk..k...k.k.k.k.kk.k.k.kk..k.k.kk...',
  '.k.k.k.k.k...k...k.k..k.k.k.k...kk..k.k..',
  '..k..k.k.kkk.k...k.k..k..k..k....kk.k.k..',
  '.........................................',
  '..kk.kkk.k.k.k.k.k...k.k.k.k.k.kkk.......',
  '.k....k..k.k.k.k.k...k.k.k.k.k...k.......',
  '..k...k..k.k.k.k.k.k.k..k...k...k........',
  '...k..k..k.k.k.k.kk.kk.k.k..k..k.........',
  '.kk...k..kkk..k..k...k.k.k..k..kkk.......',
  '.........................................',
  '.kkk..k..kk..kk..k.k.kkk..kk.kkk.kkk.kkk.',
  '.k.k.kk....k...k.k.k.k...k.....k.k.k.k.k.',
  '.k.k..k...k...k..kkk.kk..kkk..k..kkk.kkk.',
  '.k.k..k..k.....k...k...k.k.k..k..k.k...k.',
  '.kkk.kkk.kkk.kk....k.kk..kkk..k..kkk.kk..',
  '.........................................',
]" />

Study a few design decisions in it:

- **O is round, 0 is square.** At 3×5 the only way to tell them apart is the corners.
- **I has a top and bottom bar, 1 has a flag.** Again one or two pixels decide everything.
- **B and D, P and R** share their top halves. Reusing parts keeps the font consistent.
- **S** is the hardest letter at every size: a diagonal through the middle is the only option at
  3 wide.

## Anatomy: cap height, x-height, baseline

Bigger fonts need a few typography words, because consistency is what makes a font look
professional:

- **Cap height**: how tall the capitals are (red marker below).
- **x-height**: how tall the small letters without ascenders are, like *a, e, o, x* (blue).
- **Baseline**: the line every letter sits on (green).
- **Descender**: how far letters like *g, p, y* drop below the baseline (purple).

<PixelArt caption="A 5×7 capital A next to lowercase a and g. Markers on the left: cap height (red), x-height (blue), baseline (green), descender (purple)." :colors="{ k: '#1a1423', m: '#6b4e71', r: '#c83f49', g: '#4d9b54', b: '#3b7dd8' }" :rows="[
  '.....................',
  'r..kkk...............',
  '..k...k..............',
  'b.k...k..kkk...kkkk..',
  '..kkkkk.....k.k...k..',
  '..k...k..kkkk.k...k..',
  '..k...k.k...k.k...k..',
  'g.k...k..kkkk..kkkk..',
  '..................k..',
  'm..............kkk...',
  '.....................',
]" />

Decide these four numbers **before** you draw any letter, then never break them. A single letter
that sits one pixel too low makes a whole line of text look drunk. A typical 5×7 font uses an
x-height of 5 and a descender of 2, so a line of mixed text needs 9 or 10 pixels plus spacing.

::: tip 🖌️ Studio tip
Draw your font on a grid where each cell is one glyph plus spacing (for example 6×10 for a 5×7
font with descenders). In Aseprite, LibreSprite and Pixelorama you can set a custom grid size in
the view settings. Write a test word like "Hamburgefonts" (it contains the most typical letter
shapes) and compare letters side by side as you go.
:::

## Readability: one or two pixels decide everything

At these sizes there is no room for doubt. The most common readability problems are pairs of
characters that look identical: **O and 0**, **I, l and 1**, **5 and S**, **8 and B**. Players read
numbers fast (health, gold, timers), so numbers must be unmistakable.

<div class="pixel-row">
<PixelArt verdict="good" caption="O round, 0 square; I with bars, 1 with a flag. Each one is unmistakable." :colors="{ k: '#1a1423' }" :rows="[
  '.................',
  '..k..kkk....kkk..',
  '.k.k.k.k.....k..k',
  '.k.k.k.k.....k...',
  '.k.k.k.k.....k...',
  '..k..kkk....kkk.k',
  '.................',
]" />
<PixelArt verdict="bad" caption="O and 0 are the same shape, I and 1 are both a plain stick. Is it O-zero or zero-O?" :colors="{ k: '#1a1423' }" :rows="[
  '.................',
  '.kkk.kkk.....k...',
  '.k.k.k.k.....k...',
  '.k.k.k.k.....k...',
  '.k.k.k.k.....k...',
  '.kkk.kkk.....k...',
  '.................',
]" />
</div>

More readability rules:

- **Keep stroke width at 1 pixel** for small fonts. A bold 2-pixel stroke in a 5×7 cell closes up
  the holes in letters like e, a and B.
- **Keep the holes open** (the counters inside O, A, e). A closed counter is a blob.
- **Avoid anti-aliasing on small text.** Every in-between pixel makes a 5-pixel letter blurrier.
  Anti-aliasing is a tool for large titles only.
- **Test real words**, not single letters. Letters that look fine alone can merge in a word.

## Spacing and kerning

The empty space between letters is as important as the letters. Two ideas:

- **Proportional spacing**: each glyph is only as wide as it needs to be, then gets a fixed gap
  (usually 1 pixel). A narrow I should not sit in a 5-pixel box.
- **Kerning**: adjusting the gap for specific **pairs** of letters whose shapes leave too much air,
  such as L followed by T, or A followed by V.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Monospaced: every letter in a 5-wide cell. The I floats with big holes around it." :colors="{ k: '#1a1423' }" :rows="[
  '...................',
  '.k......kkk..kkkkk.',
  '.k.......k.....k...',
  '.k.......k.....k...',
  '.k.......k.....k...',
  '.k.......k.....k...',
  '.k.......k.....k...',
  '.kkkk...kkk....k...',
  '...................',
]" />
<PixelArt verdict="good" caption="Proportional: each letter takes its own width plus 1 pixel. The word holds together." :colors="{ k: '#1a1423' }" :rows="[
  '...................',
  '..k....kkk.kkkkk...',
  '..k.....k....k.....',
  '..k.....k....k.....',
  '..k.....k....k.....',
  '..k.....k....k.....',
  '..k.....k....k.....',
  '..kkkk.kkk...k.....',
  '...................',
]" />
</div>

<div class="pixel-row">
<PixelArt caption="L then T with the standard 1-pixel gap: the open corners leave a visible hole." :colors="{ k: '#1a1423' }" :rows="[
  '.............',
  '.k....kkkkk..',
  '.k......k....',
  '.k......k....',
  '.k......k....',
  '.k......k....',
  '.k......k....',
  '.kkkk...k....',
  '.............',
]" />
<PixelArt caption="Kerned: the T moves one pixel closer. The space now looks even." :colors="{ k: '#1a1423' }" :rows="[
  '.............',
  '.k...kkkkk...',
  '.k.....k.....',
  '.k.....k.....',
  '.k.....k.....',
  '.k.....k.....',
  '.k.....k.....',
  '.kkkk..k.....',
  '.............',
]" />
</div>

Kerning is about **visual** evenness, not measured evenness. Squint at a word: if one gap looks
like a hole, close it a pixel; if two letters seem to touch, open it. Monospaced fonts still have
their place (score counters, where digits should not jump around as the number changes), so
choose deliberately.

## Text on top of game art

HUD text sits on top of grass, water, explosions and night skies. A plain white letter disappears
the moment it crosses a light patch. Two classic fixes:

- **A 1-pixel dark outline** around every letter (needs 2 pixels between letters, or the outlines
  merge into a solid plate, which can also be fine).
- **A drop shadow** one pixel down and to the right. Lighter than an outline, but still separates
  text from the background.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Plain white text on grass: it breaks up wherever the light green touches it." :colors="{ w: '#f4f1e8', e: '#2e5c4b', g: '#4d9b54', l: '#a7d468' }" :rows="[
  'eegellegeegglgllggegelegll',
  'elggegegggeegllgllelllllgg',
  'ggggeegeglgeeeeeggglllellg',
  'gllewlwewwlglleewelwwwegll',
  'glelwgwgwewlelgwwggwgweelg',
  'glelwwwewwglglggwggwewgggg',
  'leglwlwewellellgwegwgwlggg',
  'glelwgweweglgelwwwgwwwlllg',
  'llgeglgegglggeegegeglgggeg',
  'llglgggegglglggggggggegege',
  'gggegeggglllglgeglellgllel',
]" />
<PixelArt verdict="good" caption="Same text with a dark outline and 2-pixel spacing: readable on any background." :colors="{ k: '#1a1423', w: '#f4f1e8', e: '#2e5c4b', g: '#4d9b54', l: '#a7d468' }" :rows="[
  'eegellegeegglgllggegelegll',
  'elggegegggeegllgllelllllgg',
  'gkkkkkkkkkgeeeeekkklkkkkkg',
  'gkwkwkkwwkkgllekkwklkwwwkl',
  'gkwkwkkwkwklelgkwwkekwkwkg',
  'gkwwwkkwwkklglgkkwkgkwkwkg',
  'lkwkwkkwkkllellkkwkkkwkwkg',
  'gkwkwkkwkeglgelkwwwkkwwwkg',
  'lkkkkkkkkglggeekkkkkkkkkkg',
  'llglgggegglglggggggggegege',
  'gggegeggglllglgeglellgllel',
]" />
</div>

::: tip 🎮 In real games
Many games use two fonts: a tiny numeric font for the HUD (health, coins, timer) and a larger,
friendlier font for dialogue boxes, which sit on a plain panel and do not need outlines. Some add
a third, hand-lettered style just for the title screen.
:::

## Designing original letterforms

Every font you see in a game was designed by someone, and many are protected. Copying the letters
of a famous game font is no more acceptable than copying its characters. Fortunately, at 3×5 and
5×7 you have plenty of freedom to make your own:

- **Corners**: cut (round letters) or square (techy, blocky letters).
- **Terminals**: plain, or with a 1-pixel foot or flag (serif-like).
- **Proportions**: wide and squat, or narrow and tall (5×8, 4×7).
- **Personality details**: a slanted stroke on A, a curl on g, a high or low crossbar on e.

Pick two or three of those decisions for your font and apply them **everywhere**. Consistency is
what turns 26 little drawings into a typeface.

## ▶ Walkthrough

<PixelPlayer
  title="Lettering GO! in a 5×7 font"
  :colors="{ p: '#3d2b4a', o: '#f08a4b', y: '#ffd166' }"
  :steps="[
    { label: 'A 5 by 7 cell', say: 'We will letter the word GO with an exclamation mark, in a font where capitals are five pixels wide and seven tall. That is the classic size for readable game text.', rows: [
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ] },
    { label: 'Start with C', say: 'Many letters share parts. G starts as a C: a round top and bottom made of three pixels, with the corners cut off so the letter looks curved, not boxy.', rows: [
      '................',
      '..yyy...........',
      '.y...y..........',
      '.y..............',
      '.y..............',
      '.y..............',
      '.y...y..........',
      '..yyy...........',
      '................',
      '................',
    ] },
    { label: 'Finish the G', say: 'A short bar and a stub on the right turn the C into a G. The bar sits just below the middle so the letter does not look top heavy.', rows: [
      '................',
      '..yyy...........',
      '.y...y..........',
      '.y..............',
      '.y.yyy..........',
      '.y...y..........',
      '.y...y..........',
      '..yyy...........',
      '................',
      '................',
    ] },
    { label: 'O reuses the curve', say: 'The O reuses the same rounded corners. Reusing parts is what makes a font feel like one family. One pixel of space between letters.', rows: [
      '................',
      '..yyy...yyy.....',
      '.y...y.y...y....',
      '.y.....y...y....',
      '.y.yyy.y...y....',
      '.y...y.y...y....',
      '.y...y.y...y....',
      '..yyy...yyy.....',
      '................',
      '................',
    ] },
    { label: 'A narrow mark', say: 'The exclamation mark is only one pixel wide. Narrow glyphs should not sit in a five pixel box, or they leave holes in the word. This is proportional spacing.', mark: [[12,1],[12,7]], rows: [
      '................',
      '..yyy...yyy..y..',
      '.y...y.y...y.y..',
      '.y.....y...y.y..',
      '.y.yyy.y...y.y..',
      '.y...y.y...y.y..',
      '.y...y.y...y....',
      '..yyy...yyy..y..',
      '................',
      '................',
    ] },
    { label: 'Drop shadow', say: 'A dark drop shadow, one pixel down and right. It separates the text from any background and adds weight without making the strokes thicker.', rows: [
      '................',
      '..yyy...yyy..y..',
      '.y.ppy.y.ppy.yp.',
      '.yp...pyp..ypyp.',
      '.ypyyy.yp..ypyp.',
      '.yp.pypyp..ypyp.',
      '.yp..ypyp..yp.p.',
      '..yyy.p.yyy.py..',
      '...ppp...ppp..p.',
      '................',
    ] },
    { label: 'Two-tone fill', say: 'Finally a second, warmer color on the lower half of each letter. It is the simplest kind of lettering polish and works at any size.', rows: [
      '................',
      '..yyy...yyy..y..',
      '.y.ppy.y.ppy.yp.',
      '.yp...pyp..ypyp.',
      '.ypyyy.yp..ypyp.',
      '.op.popop..opop.',
      '.op..opop..op.p.',
      '..ooo.p.ooo.po..',
      '...ppp...ppp..p.',
      '................',
    ] },
    { label: 'Read it at 1x', say: 'Check the 1 times preview. Every letter should be recognisable on its own, and the word should read as one unit, not three separate shapes.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="v79XJNYMQuY" title="How to Make a Pixelart Font! | Pixelart Tutorials" author="CG Smoothie" />

## Try it

Design five glyphs of your own 5×7 font: **H, A, P, Y** and **!**, then write the word *HAPPY!*
on the canvas below.

1. Decide your cap height (7), stroke width (1) and corner style (cut or square) first.
2. Draw H, then reuse its sides for A. Reuse the top of P from your A or H decisions.
3. Write the word with 1 pixel between letters. Do any pairs need kerning (look at P and Y)?
4. Add a drop shadow in a dark purple. Check the 1× preview.

<PixelEditor :width="48" :height="16" palette="craft16" id="m11-l03-happy" title="Your lettering" />

## Common pitfalls

::: warning Shrinking a regular font
A vector font rendered at 7 pixels tall gets blurry anti-aliased edges and uneven strokes. Draw
pixel fonts pixel by pixel, or use a font that was designed on a pixel grid.
:::

::: warning Mixing pixel sizes
Text scaled up by 2 next to art scaled up by 3 creates pixels of different sizes on the same
screen. Keep text on the same pixel grid as the art.
:::

::: warning Inconsistent baseline or cap height
One letter one pixel too tall or too low is visible immediately in a word. Guide lines save you.
:::

::: warning Decoration before legibility
Fancy terminals and two-tone fills are nice, but only after every letter reads clearly at 1×.
:::

## Quiz

<Quiz :questions="[
  { q: 'Why are M and W wider than the other letters in a 3×5 font?', options: ['To look more decorative', 'Their diagonal strokes do not fit in 3 pixels and stay readable', 'Fonts must be monospaced', 'It is a historical rule'], answer: 1, explain: 'A proportional font lets each letter take the width it needs to read.' },
  { q: 'At 3×5, how can O and 0 be told apart?', options: ['They cannot', 'Different colors', 'Round corners on O, square corners on 0', 'Make 0 taller'], answer: 2, explain: 'Cut corners read as round, full corners as square. One pixel per corner makes the difference.' },
  { q: 'What does kerning adjust?', options: ['The gap between specific pairs of letters', 'The height of capitals', 'The stroke width', 'The color of the text'], answer: 0, explain: 'Kerning fixes pairs like L and T whose shapes leave visually uneven spacing.' },
  { q: 'What is the most reliable way to keep HUD text readable over busy art?', options: ['Make it bigger', 'Use anti-aliasing', 'Use a lighter color', 'A 1-pixel dark outline or a drop shadow'], answer: 3, explain: 'A dark edge separates light letters from any background.' },
]" />

## Key takeaways

- A pixel font is a set of tiny sprites on one grid: **3×5** for compact HUD numbers, **5×7** for
  readable text.
- Fix **cap height, x-height, baseline and descender** before drawing, and never break them.
- Readability first: distinct **O/0, I/1, S/5**, 1-pixel strokes, open counters, no anti-aliasing
  at small sizes.
- Use **proportional spacing** and **kern** awkward pairs; keep digits monospaced for counters.
- Over busy art, add a **dark outline or drop shadow**.
- Design **original** letterforms from a few consistent decisions.
