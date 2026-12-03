# Value first: contrast & readability

> After this lesson you can run a greyscale check on any sprite, spot colors that "look different
> but read the same", and fix a sprite that disappears into its background.

## Why it matters

You finish a little mushroom: red cap, green spots, purple shadow. In the editor it looks lively.
Then you drop it into your game scene and it turns into a blob. You can see there is *something*
there, but not what it is. Friends squint and ask, "Is that a strawberry?"

Almost always, the cause is **value**: the light-to-dark pattern of the colors, not the colors
themselves. In the previous lesson you saw that value carries form and readability. This lesson
turns that into a habit you will use on every sprite for the rest of the course: **get the values
right first, then worry about hue.**

## Why value wins

Your eyes are far more sensitive to differences in lightness than to differences in hue. Light
and dark is what tells you where an edge is, which side of an object faces the light, and what is
in front of what. That is why a black-and-white photo of a friend is still obviously your friend,
and why a color photo with all the values flattened to the same grey would be unrecognizable.

It matters even more in pixel art, because the images are tiny. At 1× there are only a few pixels
for an eye or a handle. Hue differences between neighboring pixels blur together at that size,
but a strong light-dark jump survives. It also matters for **color-blind players** (roughly 1 in
12 men): red and green of the same value can look identical to them. A sprite that works in
greyscale works for everyone.

## The greyscale check

The test is simple: **remove all color and look at what is left.**

Here is a mushroom painted with hue contrast only. The cap is red, the spots are green, the shadow
is purple and the light side is orange, and they all happen to have about the same value. Next to
it is the same mushroom in greyscale.

<div class="pixel-row">
<PixelArt caption="Colorful... in the editor." :colors="{ k: '#1a1423', r: '#c83f49', d: '#8a4f9a', l: '#b0602a', w: '#3f8a3f', s: '#d9a066', t: '#c9905a' }" :rows="['...kkkk...', '.kkllrrkk.', 'klrwrrrrdk', 'krrrrwdddk', 'kkkkkkkkkk', '..kttttk..', '..kssstk..', '..kssstk..', '..kkkkkk..']" />
<PixelArt verdict="bad" caption="Greyscale: the cap is one flat grey. No light, no spots, no shadow under the cap." :colors="{ k: '#151515', r: '#696969', d: '#696969', l: '#6e6e6e', w: '#6b6b6b', s: '#ababab', t: '#9b9b9b' }" :rows="['...kkkk...', '.kkllrrkk.', 'klrwrrrrdk', 'krrrrwdddk', 'kkkkkkkkkk', '..kttttk..', '..kssstk..', '..kssstk..', '..kkkkkk..']" />
</div>

Now the same pixels, but with colors chosen for value first: a darker red for shadow, a lighter
orange for light, near-white spots and a clearly darker shadow under the cap.

<div class="pixel-row">
<PixelArt caption="Same pixels, colors chosen by value." :colors="{ k: '#1a1423', r: '#c83f49', d: '#7a2e3a', l: '#f08a4b', w: '#f4f1e8', s: '#d9a066', t: '#6b4e71' }" :rows="['...kkkk...', '.kkllrrkk.', 'klrwrrrrdk', 'krrrrwdddk', 'kkkkkkkkkk', '..kttttk..', '..kssstk..', '..kssstk..', '..kkkkkk..']" />
<PixelArt verdict="good" caption="Greyscale: light, shadow and spots all survive." :colors="{ k: '#151515', r: '#696969', d: '#464646', l: '#a2a2a2', w: '#f1f1f1', s: '#ababab', t: '#5b5b5b' }" :rows="['...kkkk...', '.kkllrrkk.', 'klrwrrrrdk', 'krrrrwdddk', 'kkkkkkkkkk', '..kttttk..', '..kssstk..', '..kssstk..', '..kkkkkk..']" />
</div>

How to run the check in your tool:

| Tool | Greyscale check |
| --- | --- |
| Aseprite | Add a new layer on top, fill it with black, set its blend mode to *Saturation* (or *Color*). Toggle it on and off. |
| LibreSprite | Duplicate the sprite, then *Edit → Adjustments → Hue/Saturation* with saturation at minimum. |
| Pixelorama | *Image → Desaturation* on a copy, or a desaturating layer effect. |
| Any tool | Take a screenshot and view it with your phone's black-and-white filter. |
| This course | Paint the first pass with the `grey5` palette, then recolor. |

::: tip 🔍 Zoom out
The low-tech version is the **squint test**. Step back from the screen and squint until details
blur. What you still see are the big value shapes. If the sprite turns into one blob when you
squint, it will turn into one blob in the game.
:::

## Figure and ground

A sprite never lives alone. It sits on a background, and readability depends on **the value
difference between the two**, not on how nice the sprite looks on the editor's checkerboard.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Dark slime on a dark background: the outline vanishes and the silhouette is lost." :colors="{ k: '#1a1423', g: '#4d9b54', d: '#2e5c4b', l: '#a7d468', w: '#f4f1e8', b: '#2a3d34' }" :rows="['bbbbbbbbbbbbbb', 'bbbbbkkkkbbbbb', 'bbbbkllggkbbbb', 'bbbklwlgggkbbb', 'bbklwlgggggkbb', 'bbklgkggkgdkbb', 'bklggggggggdkb', 'bkgggggggggdkb', 'bkddgggggdddkb', 'bbkkkkkkkkkkbb', 'bbbbbbbbbbbbbb']" />
<PixelArt verdict="good" caption="Same slime on a light, low-saturation background: the shape pops at once." :colors="{ k: '#1a1423', g: '#4d9b54', d: '#2e5c4b', l: '#a7d468', w: '#f4f1e8', b: '#c9c3d4' }" :rows="['bbbbbbbbbbbbbb', 'bbbbbkkkkbbbbb', 'bbbbkllggkbbbb', 'bbbklwlgggkbbb', 'bbklwlgggggkbb', 'bbklgkggkgdkbb', 'bklggggggggdkb', 'bkgggggggggdkb', 'bkddgggggdddkb', 'bbkkkkkkkkkkbb', 'bbbbbbbbbbbbbb']" />
</div>

Games handle this with a simple division of labor: **backgrounds use a narrow, usually
mid-to-light or mid-to-dark range of values with low saturation; characters and interactive things
get the strongest contrast and the most saturation.** You can push this further with a dark
outline (dark against light) or a light rim (light against dark), which you will meet in
[Module 04](/modules/04-shading/04-shadows-reflected-light).

::: tip 🎮 In real games
Many side-scrolling games draw the background layers paler and greyer the farther away they are,
and keep the darkest darks and brightest lights for the player and enemies. Pause any game you like
and do a squint test: the character is almost always the highest-contrast thing on screen.
:::

## Value range and value groups

Two more value ideas help every sprite.

**Use the full range.** If all your colors sit in the middle of the value scale, the sprite looks
foggy and flat, no matter how many colors it has. A sprite needs a real dark, a real light and
something in between.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Compressed range: five colors, but all mid greys. Flat and foggy." :colors="{ k: '#4a4a4a', g: '#787878', d: '#6a6a6a', l: '#868686', w: '#949494' }" :rows="['....kkkk....', '...kllggk...', '..klwlgggk..', '.klwlgggggk.', '.klgkggkgdk.', 'klggggggggdk', 'kgggggggggdk', 'kddgggggdddk', '.kkkkkkkkkk.']" />
<PixelArt verdict="good" caption="Full range: near black to near white. Clear form and a crisp edge." :colors="{ k: '#111111', g: '#808080', d: '#4a4a4a', l: '#b6b6b6', w: '#eeeeee' }" :rows="['....kkkk....', '...kllggk...', '..klwlgggk..', '.klwlgggggk.', '.klgkggkgdk.', 'klggggggggdk', 'kgggggggggdk', 'kddgggggdddk', '.kkkkkkkkkk.']" />
</div>

**Group values.** You do not need many values per object. Most good small sprites use **three to
five values per material**: shadow, base, light, plus maybe a deep shadow and a highlight. Each
value step should be big enough to see at 1×. Two greys that are only a few percent apart do not
add detail; they add noise.

<PaletteSwatch name="grey5" />

The `grey5` palette above has five evenly spaced values. It is a perfect tool for planning: if you
can paint the sprite convincingly with only these five greys, coloring it later is easy.

## ▶ Walkthrough

<PixelPlayer
  title="Paint values first, then add color"
  :colors="{ k: '#1a1423', m: '#808080', n: '#4a4a4a', o: '#b6b6b6', e: '#eeeeee', p: '#c8c8c8', q: '#5e5e5e', r: '#c83f49', d: '#7a2e3a', l: '#f08a4b', w: '#f4f1e8', s: '#d9a066', t: '#6b4e71' }"
  :steps="[
    { label: 'Outline', rows: ['...kkkk...', '.kk....kk.', 'k........k', 'k........k', 'kkkkkkkkkk', '..k....k..', '..k....k..', '..k....k..', '..kkkkkk..'], say: 'A ten by nine mushroom. We will not touch a single color until the values work.' },
    { label: 'Two base values', rows: ['...kkkk...', '.kkmmmmkk.', 'kmmmmmmmmk', 'kmmmmmmmmk', 'kkkkkkkkkk', '..kppppk..', '..kppppk..', '..kppppk..', '..kkkkkk..'], say: 'The cap gets a middle grey and the stem a light grey. Already the two parts separate, because their values are clearly different.' },
    { label: 'Shadows', rows: ['...kkkk...', '.kkmmmmkk.', 'kmmmmmmmnk', 'kmmmmmnnnk', 'kkkkkkkkkk', '..kqqqqk..', '..kpppqk..', '..kpppqk..', '..kkkkkk..'], say: 'Light comes from the top left. The lower right of the cap gets a dark grey, and the top of the stem gets a dark band, because the cap shades it.' },
    { label: 'Lights and spots', rows: ['...kkkk...', '.kkoommkk.', 'komemmmmnk', 'kmmmmennnk', 'kkkkkkkkkk', '..kqqqqk..', '..kpppqk..', '..kpppqk..', '..kkkkkk..'], say: 'A lighter grey on the top left of the cap, and two near white spots. In greys, every element already reads.' },
    { label: 'Squint test', say: 'Look at the small preview and squint. Cap, stem, shadow and spots are four distinct value shapes. The structure is done.' },
    { label: 'Color the cap', rows: ['...kkkk...', '.kkllrrkk.', 'klrwrrrrdk', 'krrrrwdddk', 'kkkkkkkkkk', '..kqqqqk..', '..kpppqk..', '..kpppqk..', '..kkkkkk..'], say: 'Now we swap each grey for a color of about the same value. Middle grey becomes red, dark grey becomes dark red, light grey becomes orange, near white stays near white.' },
    { label: 'Color the stem', rows: ['...kkkk...', '.kkllrrkk.', 'klrwrrrrdk', 'krrrrwdddk', 'kkkkkkkkkk', '..kttttk..', '..kssstk..', '..kssstk..', '..kkkkkk..'], say: 'The stem becomes sand, and its shadow a dusky purple. The hue is new, but the value matches the grey we planned.' },
    { label: 'Compare', say: 'Because every color was matched to a planned value, the colored mushroom reads just as clearly as the grey one. Hue added mood, value did the work.' },
  ]"
/>

## Try it

Paint a 16×16 object of your choice (a potion, a key, a fish) using **only the five greys** of
`grey5`. Give it a clear light side, a shadow side and one highlight. Then squint at the 1× preview.
If it reads, take a screenshot: in the next lessons you will recolor it with real ramps.

<PixelEditor :width="16" :height="16" palette="grey5" id="m03-l02-value" title="Values only" />

## Common pitfalls

::: warning Separating things by hue alone
Red cap, green spots, same value: it looks fine to you and becomes mush in greyscale, at 1×, and
for color-blind players. Always make sure neighboring areas differ in value.
:::

::: warning Judging on the checkerboard
The editor's grey checkerboard is not your game's background. Test the sprite on the real
background color, or at least on a dark and a light one.
:::

::: warning Too many tiny value steps
Ten greens that are 3% apart do not look smoother at 1×, they look dirty. Fewer, bigger value
steps read better.
:::

::: warning Forgetting the outline counts
The outline is usually your darkest value. On a dark background it disappears, so consider a
lighter outline or a light rim when the background is dark.
:::

## Quiz

<Quiz :questions="[
  { q: 'What does a greyscale check reveal?', options: ['Whether the value pattern carries the form and separates the parts', 'Whether your hues are harmonious', 'Whether your file has too many colors', 'Whether your outline is one pixel wide'], answer: 0, explain: 'Removing hue and saturation leaves only value, which is what does the structural work of a sprite.' },
  { q: 'A red cap with green spots looks clear in color but the spots vanish in greyscale. Why?', options: ['Red and green are complementary', 'The spots are too saturated', 'The sprite has no outline', 'The spots and cap have about the same value'], answer: 3, explain: 'Different hues of the same value collapse to the same grey. Make the spots clearly lighter or darker.' },
  { q: 'Your dark-outlined character disappears in a night scene. What is the most direct fix?', options: ['Add more hues to the character', 'Raise the value contrast between character and background, for example with a lighter rim or lighter background', 'Make the character larger', 'Use more dithering'], answer: 1, explain: 'Figure-ground readability is about value difference. Increase it on the edges where they meet.' },
  { q: 'How many values per material does a small sprite usually need?', options: ['One', 'Ten or more for smoothness', 'Three to five', 'As many as the palette allows'], answer: 2, explain: 'Shadow, base and light, plus maybe a deep shadow and highlight. More steps tend to add noise.' },
  { q: 'Which is the quickest perception test you can do without any tool?', options: ['Counting colors', 'The squint test', 'Zooming to 3200%', 'Exporting a GIF'], answer: 1, explain: 'Squinting blurs details and leaves only big value shapes, just like a sprite at small size.' },
]" />

## Key takeaways

- **Value first**: plan light and dark before choosing hues.
- Run a **greyscale check** (or squint) on every sprite. If it reads in grey, it reads in color.
- Neighboring areas must differ in **value**, not just in hue.
- Readability is about **figure versus ground**: test on the real background.
- Use the **full value range** and group it into 3–5 clear steps per material.
