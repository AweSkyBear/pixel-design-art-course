# Thinking in pixels

> After this lesson you will work like a pixel artist: big shapes before details, value before
> color, judging at 1×, iterating quickly, studying other art ethically and practicing a little
> every day.

## Why it matters

Most beginners start a sprite the same way: they zoom in to the maximum, pick a bright color and
start drawing an eye. An hour later the eye is beautiful, the head is lopsided, the body does not
fit on the canvas and the whole thing looks like mush at real size.

Nothing about that is a talent problem. It is a **process** problem. Experienced pixel artists are
not faster at placing pixels; they are better at deciding *which* pixels to place *when*. This page
gives you the habits they use. Every later module assumes them, and you will see them again in
every walkthrough.

## Every pixel is a decision

On a 16×16 canvas there are only 256 pixels. A character's eye might be one of them. That means
each pixel carries a huge share of the image, and a random pixel is not harmless: it is a small
lie the viewer has to work around.

Here are two rocks with **the same outline, the same three colors and almost the same number of
pixels of each**. The only difference is where the pixels went.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Scattered: every color everywhere. It reads as gravel, and there is no light direction." :colors="{ k: '#1a1423', a: '#a8a0b8', b: '#6b4e71', c: '#3d2b4a' }" :rows="['..kkkkk...', '.kabacbk..', 'kbacbabbk.', 'kabcbacbbk', 'kcbabcbabk', 'kbcbacbcbk', '.kbcbcbck.', '..kkkkkk..']" />
<PixelArt verdict="good" caption="Decided: light top-left, shadow bottom-right, clean groups of color. It reads as one solid rock." :colors="{ k: '#1a1423', a: '#a8a0b8', b: '#6b4e71', c: '#3d2b4a' }" :rows="['..kkkkk...', '.kaaabbk..', 'kaaabbbbk.', 'kaabbbbbck', 'kabbbbbcck', 'kbbbbbccck', '.kbbcccck.', '..kkkkkk..']" />
</div>

When you place a pixel, you should be able to answer **why it is there and why it is that color**.
"It is the edge of the light", "it is the corner of the mouth" and "it separates the arm from the
body" are good answers. "It looked empty" is not. You will not manage this for every pixel on day
one, but asking the question is the habit that makes you improve.

## Work small, big shapes first

Painters say "work from general to specific". In pixel art that turns into a concrete order:

1. **Silhouette**: the overall shape in one flat color. Does it read as the thing at all?
2. **Big value areas**: where is it light, where is it dark?
3. **Color**: choose hues for those areas from your palette.
4. **Details**: eyes, buttons, highlights, texture.
5. **Cleanup**: stray pixels, jaggies, anti-aliasing.

Details come *last* because they are the most expensive to change. If you discover in step 1 that
the head is too big, fixing it costs ten seconds. If you discover it after drawing a detailed face,
you redraw the face.

A great way to start is with **thumbnails**: tiny silhouettes, drawn in seconds, to test ideas
before committing. If the silhouette is clear, the finished sprite will be too.

<div class="pixel-row">
<PixelArt caption="Thumbnail A: a round tree. Clear at a glance." :colors="{ k: '#1a1423' }" :rows="['..kkkk..', '.kkkkkk.', 'kkkkkkkk', 'kkkkkkkk', '.kkkkkk.', '...kk...', '...kk...', '..kkkk..']" />
<PixelArt caption="Thumbnail B: a pine. The stacked shape says it instantly." :colors="{ k: '#1a1423' }" :rows="['...kk...', '..kkkk..', '...kk...', '..kkkk..', '.kkkkkk.', 'kkkkkkkk', '...kk...', '...kk...']" />
<PixelArt caption="Thumbnail C: a sword. Readable from the shape alone, no color needed." :colors="{ k: '#1a1423' }" :rows="['.......k', '......k.', '.....k..', 'k...k...', '.k.k....', '..k.....', '.k.k....', 'k.......']" />
</div>

**Work small** also means canvas size. Start with 16×16 or 32×32, not 128×128. Small canvases force
the important decisions and finish in one sitting. Bigger canvases come later, once your process is
solid. [Module 01](/modules/01-pixels-canvas/02-canvas-resolution) covers choosing a size.

## Value before color

**Value** means how light or dark a color is, ignoring its hue. Our eyes read shapes mostly through
value: a black-and-white photo still makes sense, but a photo where every color has the same
brightness turns into soup. Beginners pick colors because they look nice side by side; experienced
artists first make sure the **lights and darks** are in the right places.

Below, the left gem uses red, green and blue that are all about equally bright. In color it looks
lively. Remove the color and the facets disappear. The right gem uses one hue in three clearly
different values, and it reads in color *and* in grey.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Three hues, one value: colorful, but the form is unclear." :colors="{ k: '#1a1423', a: '#c0504d', b: '#5f8f4f', c: '#6c78c8' }" :rows="['..kkkk..', '.kabbck.', 'kaabbcck', 'kabbbcck', '.kbbcck.', '..kbck..', '...kk...', '........']" />
<PixelArt verdict="bad" caption="The same gem in greyscale: the facets almost vanish." :colors="{ k: '#181818', a: '#717171', b: '#7a7a7a', c: '#7d7d7d' }" :rows="['..kkkk..', '.kabbck.', 'kaabbcck', 'kabbbcck', '.kbbcck.', '..kbck..', '...kk...', '........']" />
<PixelArt verdict="good" caption="One hue, three values: light, mid and dark facets." :colors="{ k: '#1a1423', a: '#7fd1e8', b: '#3b7dd8', c: '#1f3f6e' }" :rows="['..kkkk..', '.kabbck.', 'kaabbcck', 'kabbbcck', '.kbbcck.', '..kbck..', '...kk...', '........']" />
<PixelArt verdict="good" caption="In greyscale it still reads: value carries the form." :colors="{ k: '#181818', a: '#bbbbbb', b: '#737373', c: '#3a3a3a' }" :rows="['..kkkk..', '.kabbck.', 'kaabbcck', 'kabbbcck', '.kbbcck.', '..kbck..', '...kk...', '........']" />
</div>

A practical trick: start a sprite with the [Value 5](/reference/palettes) greyscale palette, get it
reading, and only then recolor it. Module 03 is all about this:
[Value first](/modules/03-color/02-value-first).

## Read at 1×

You draw zoomed in at 800% or more. Nobody else will ever see it that way. Players see your sprite
at its real size, or scaled up a few times. Things that look fine zoomed in, such as a tiny
one-pixel detail or a subtle color change, often vanish or turn into noise at 1×. Things that look
crude zoomed in, such as a single bold pixel for an eye, often read perfectly.

So build the habit of **constantly checking the small preview**. Every figure in this course has a
1× inset for exactly this reason, and the practice canvases show 1× and 2× next to the drawing.

::: tip 🔍 Zoom out
Three quick tests professionals use: **squint** at your sprite (blurring your eyes shows only the
big value shapes), **flip it horizontally** (a fresh view reveals lopsided shapes your brain had
stopped seeing), and **look away for a minute** before judging. All three show you the art the way
a stranger sees it.
:::

## Iterate: drafts are cheap

Pixel art is very forgiving: undo is unlimited and a 16×16 sprite can be redrawn in minutes. Use
that. Instead of polishing your first idea for an hour, make **three quick versions** and keep the
best. Then improve that one in passes: shape, then value, then color, then details. After each
pass, look at 1× and ask: *what is the biggest problem now?* Fix only that.

Two rules keep iteration healthy:

- **Do not polish early.** Anti-aliasing and texture on a shape you will change is wasted time.
- **Duplicate before big changes.** Copy the layer, frame or file and experiment on the copy. Comparing
  side by side tells you instantly which version is better.

## Study real art, ethically

The fastest way to learn is to look closely at good pixel art and ask how it works. Where did the
artist put the highlights? How many colors? How are the eyes built at that size? This is how
painters have always learned, by making **studies**.

Studying well, and fairly:

- **Study, do not trace.** Look at a piece and redraw it by eye on your own canvas. Tracing (copying
  pixel by pixel over the original) trains your hand, not your eye, and teaches you almost nothing
  about *why* it works.
- **Copies are for practice only.** A study of someone else's sprite stays in your sketchbook. Never
  publish it as your own work, never use it in your game, never sell it. If you share a study, label
  it clearly ("study of a sprite by [artist]") and credit and link the original.
- **Then make it yours.** The real test of a study is applying what you learned to an original
  piece: same technique, your own subject.
- **Respect licenses.** Free assets online still come with licenses. Read them before using anything
  in a project.

The art in this course is original for exactly this reason. When lessons talk about shipped games,
they describe techniques; they do not reproduce the art.

## Practice a little, every day

Pixel art skills grow from **repetition with attention**. Fifteen focused minutes a day beats a
three-hour session once a week, because you get many more cycles of "try, look, fix".

- Keep a **daily warm-up**: one 16×16 object from the room you are in, in four colors or fewer.
- Use the [Sketchbook](/sketchbook) and **date your drawings**. In a month, compare: your progress
  will surprise you.
- **Limit the time.** Ten minutes per doodle forces the big-shapes-first habit.
- **Finish things.** A finished small sprite teaches more than an abandoned large one.

::: tip 🖌️ Studio tip
Stuck for ideas? Pick a random object, a random palette from the [course palettes](/reference/palettes)
and a random size from 8×8, 16×16 or 32×32. Constraints make starting easier, not harder.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Thinking in pixels: a mushroom, big shapes first"
  :colors="{ p: '#6b4e71', m: '#808080', n: '#4a4a4a', q: '#b6b6b6', h: '#eeeeee', o: '#f08a4b', r: '#c83f49', d: '#7a2e3a', u: '#3d2b4a', w: '#f4f1e8', g: '#a8a0b8' }"
  :steps="[
    { label: 'Small canvas', rows: ['............', '............', '............', '............', '............', '............', '............', '............', '............', '............', '............', '............'], say: 'We start small: twelve by twelve pixels. A small canvas forces us to decide what really matters about a mushroom.' },
    { label: 'Silhouette', rows: ['............', '....pppp....', '..pppppppp..', '.pppppppppp.', 'pppppppppppp', 'pppppppppppp', '.pppppppppp.', '....pppp....', '....pppp....', '...pppppp...', '...pppppp...', '............'], say: 'First the silhouette in one flat color: a wide round cap and a short stem. Look at the small preview. If it already reads as a mushroom, the shape is right.' },
    { label: 'Value plan in grey', rows: ['............', '....mmmm....', '..mmmmmmmm..', '.mmmmmmmmmm.', 'mmmmmmmmmmmm', 'mmmmmmmmmmmm', '.nnnnnnnnnn.', '....hhhh....', '....hhhh....', '...hhhhhh...', '...hhhhhh...', '............'], say: 'Now values, still in grey. The cap is a mid tone, the stem is light, and the underside of the cap is dark because it is in shadow. No color yet.' },
    { label: 'Light and shadow', rows: ['............', '....qqmm....', '..qqqmmmmm..', '.qqmmmmmmmn.', 'qqmmmmmmmmnn', 'mmmmmmmmmnnn', '.nnnnnnnnnn.', '....hhhq....', '....hhhq....', '...hhhhqq...', '...hhhqqq...', '............'], say: 'Light comes from the top left. The cap gets a lighter area there and a darker area on the lower right. The stem gets a soft shadow on its right side.' },
    { label: 'Add color', rows: ['............', '....oorr....', '..ooorrrrr..', '.oorrrrrrrd.', 'oorrrrrrrrdd', 'rrrrrrrrrddd', '.uuuuuuuuuu.', '....wwwg....', '....wwwg....', '...wwwwgg...', '...wwwggg...', '............'], say: 'Only now we pick colors, matching each grey with a color of similar value. Orange for the lit cap, red for the middle, dark red for the shadow, and a deep purple underside.' },
    { label: 'Details last', rows: ['............', '....oorr....', '..ooorrwrr..', '.oorrrrrwrd.', 'oowrrrrrrrdd', 'rrrrrrrrrddd', '.uuuuuuuuuu.', '....wwwg....', '....wwwg....', '...wwwwgg...', '...wwwggg...', '............'], say: 'Details come last: three white spots on the cap. Notice how few pixels they need. The big shapes did most of the work.' },
    { label: 'Judge at 1x', say: 'Finally judge it at real size. Squint at the preview. Is the light direction clear? Does it read as a mushroom? If yes, it is done. If not, fix the biggest problem first.' },
  ]"
/>

## Try it

Draw your own mushroom, tree or potion on a 16×16 canvas using the **Value 5** grey palette only:
silhouette first, then light and dark areas. Check the 1× preview after each pass. When it reads
in grey, redraw it in color in the [Sketchbook](/sketchbook), matching each grey to a color of
similar lightness.

<PixelEditor :width="16" :height="16" palette="grey5" id="m00-mindset-value" title="Value first: draw in grey" />

## Common pitfalls

::: warning Starting with the eye
Detailing one area before the whole shape exists almost always leads to wrong proportions. Block in
the full silhouette first, even if it looks crude.
:::

::: warning Living at maximum zoom
At 2000% every sprite looks like a mosaic and you lose all sense of how it reads. Zoom out, or watch
the 1× preview, every few minutes.
:::

::: warning Choosing colors by hue alone
Colors that look different side by side can have the same value and blur together. Check your sprite
in greyscale (or with the Value 5 palette) before trusting it.
:::

::: warning Tracing to learn
Tracing feels productive but skips the part that teaches you: deciding where things go. Study by
eye, and keep copies private and credited.
:::

## Quiz

<Quiz :questions="[
  { q: 'What should you draw first on a new sprite?', options: ['The eyes, because they matter most', 'The overall silhouette in one flat color', 'The anti-aliasing on the outline', 'The highlights'], answer: 1, explain: 'Big shapes first. The silhouette decides whether the sprite reads at all, and it is the cheapest thing to change.' },
  { q: 'Two colors look very different, but your sprite still reads as mush. What is the likely cause?', options: ['The colors have almost the same value', 'The canvas is too small', 'You used too few layers', 'Pixel-perfect mode is on'], answer: 0, explain: 'Form is read through value. Different hues with the same lightness blur together, especially at small sizes.' },
  { q: 'You made a pixel-by-pixel study of a sprite from a game you love. What is fine to do with it?', options: ['Use it in your own game', 'Sell it as a print', 'Keep it in your sketchbook, or share it labeled as a study with credit to the original artist', 'Post it as your original art'], answer: 2, explain: 'Studies are for learning. Never publish, use or sell copies as your own work; if you share one, label it and credit the original.' },
  { q: 'Where should you judge whether a sprite works?', options: ['At the highest zoom', 'At 1× and 2×, plus a squint and a horizontal flip', 'Only after exporting', 'Only in color'], answer: 1, explain: 'Players see your art small. The 1× view, squinting and flipping all show it the way a fresh viewer would.' },
  { q: 'Which practice routine builds skill fastest?', options: ['One long session a month', 'A short, focused drawing every day', 'Watching tutorials without drawing', 'Only drawing large scenes'], answer: 1, explain: 'Frequent short practice gives you many more cycles of trying, looking and fixing.' },
]" />

## Key takeaways

- **Every pixel is a decision**: know why each pixel is there and why it has that color.
- Work **small** and **big shapes first**: silhouette, values, color, details, cleanup.
- **Value before color**: if it does not read in grey, color will not save it.
- **Judge at 1×**, squint and flip; the zoomed view lies.
- **Iterate** with quick drafts and duplicates; do not polish early.
- **Study by eye, never trace**, keep copies private and credited, and **practice a little every day**.
