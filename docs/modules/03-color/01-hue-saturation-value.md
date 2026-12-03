# Hue, saturation & value

> After this lesson you can describe any color with three numbers, change one of them on purpose
> without touching the others, and you will know which of the three does most of the work in a
> sprite.

## Why it matters

You open the color picker, drag the little circle around until something "looks green enough",
and click. Ten minutes later your sprite has six greens that almost match, a shadow that looks
muddy and a highlight that glows like a highlighter pen. Nothing is exactly wrong, yet nothing
fits together.

The problem is not taste. It is that "pick a color" is really **three separate decisions** made at
once, by accident. Every color you will ever use in pixel art can be described by three
properties: **hue**, **saturation** and **value**. Once you can pull them apart, choosing colors
stops being guesswork. You will say "same hue, one step darker, a bit less saturated" and get
exactly the shadow you wanted.

## The three dimensions of a color

Think of how you would describe a T-shirt to a friend over the phone. "It is **blue**" (hue). "A
**dull, greyish** blue, not a bright one" (saturation). "Quite **dark**, almost navy" (value). Those
three words are enough to pick the right shirt out of a pile. Color pickers work the same way.

| Property | Plain question | Range | What it does in a sprite |
| --- | --- | --- | --- |
| **Hue** | Which color family? | 0–360° around a wheel (red → yellow → green → cyan → blue → magenta → red) | Identity and mood: "this is a slime, it is poisonous" |
| **Saturation** | How intense or how grey? | 0% (grey) to 100% (pure, vivid) | Attention and material: vivid pops, greyish recedes |
| **Value** | How light or dark? | 0% (black) to 100% (brightest) | **Form and readability**: light, shadow, silhouette |

Most editors call this model **HSV** or **HSB** (B for brightness). Aseprite, LibreSprite,
Pixelorama and Piskel all have HSV sliders in their color picker, and the `+` button in this
course's practice editor opens your system picker, which has them too.

::: tip 🖌️ Studio tip
Get used to editing colors with the **HSV sliders**, not by dragging around the color square.
In Aseprite, switch the color picker tab to *HSV*. Moving one slider at a time is how you make
deliberate changes like "same color, but darker".
:::

## Hue: the color family

Hue is what most people mean by "color": red, orange, green. It is an angle on a wheel. Here are
six hues spaced 60° apart, all with the same saturation and value:

<PaletteSwatch title="Six hues, same saturation and value" :colors="['#cc5252', '#cccc52', '#52cc52', '#52cccc', '#5252cc', '#cc52cc']" />

Hue tells the viewer **what** something is and **how** to feel about it. The same little slime
reads as a friendly forest blob in green, a cold water creature in blue and an angry fire monster
in red. The shapes and the light-and-dark pattern did not change at all, only the hue.

<div class="pixel-row">
<PixelArt caption="Green: forest, poison, nature." :colors="{ k: '#1a1423', g: '#4d9b54', d: '#2e5c4b', l: '#a7d468', w: '#f4f1e8' }" :rows="['....kkkk....', '...kllggk...', '..klwlgggk..', '.klwlgggggk.', '.klgkggkgdk.', 'klggggggggdk', 'kgggggggggdk', 'kddgggggdddk', '.kkkkkkkkkk.']" />
<PixelArt caption="Blue: water, ice, calm." :colors="{ k: '#1a1423', g: '#3b7dd8', d: '#1f3f6e', l: '#7fd1e8', w: '#f4f1e8' }" :rows="['....kkkk....', '...kllggk...', '..klwlgggk..', '.klwlgggggk.', '.klgkggkgdk.', 'klggggggggdk', 'kgggggggggdk', 'kddgggggdddk', '.kkkkkkkkkk.']" />
<PixelArt caption="Red: fire, danger, anger." :colors="{ k: '#1a1423', g: '#c83f49', d: '#7a2e3a', l: '#f08a4b', w: '#f4f1e8' }" :rows="['....kkkk....', '...kllggk...', '..klwlgggk..', '.klwlgggggk.', '.klgkggkgdk.', 'klggggggggdk', 'kgggggggggdk', 'kddgggggdddk', '.kkkkkkkkkk.']" />
</div>

This is exactly how games make "enemy variants" cheaply, and you will do it yourself in
[lesson 04](/modules/03-color/04-limited-palettes).

## Saturation: intensity

Saturation is how far a color is from grey. At 0% every hue becomes the same grey; at 100% you get
the purest, most vivid version the screen can show. Here is one blue at five saturations:

<PaletteSwatch title="One hue, saturation 20% to 100%" :colors="['#a3b8cc', '#7aa3cc', '#528fcc', '#297acc', '#0066cc']" />

Saturated colors **grab attention**. That is useful for the things that matter (the player, a
health potion, a glowing gem) and harmful when everything shouts at once. The most common beginner
color mistake is maxing out saturation on every color, because vivid looks "fun" in the picker.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Every color at 100% saturation: it buzzes, the highlight barely shows and the eye has nowhere to rest." :colors="{ k: '#1a1423', g: '#00ff00', d: '#00a000', l: '#80ff00', w: '#ffff00' }" :rows="['....kkkk....', '...kllggk...', '..klwlgggk..', '.klwlgggggk.', '.klgkggkgdk.', 'klggggggggdk', 'kgggggggggdk', 'kddgggggdddk', '.kkkkkkkkkk.']" />
<PixelArt verdict="good" caption="Moderate saturation, a little lower in the shadow: calm, readable, and it still looks green." :colors="{ k: '#1a1423', g: '#4d9b54', d: '#2e5c4b', l: '#a7d468', w: '#f4f1e8' }" :rows="['....kkkk....', '...kllggk...', '..klwlgggk..', '.klwlgggggk.', '.klgkggkgdk.', 'klggggggggdk', 'kgggggggggdk', 'kddgggggdddk', '.kkkkkkkkkk.']" />
</div>

A useful habit: keep most colors in the **middle** of the saturation range and save the most
saturated ones for small, important areas. You will see in [lesson 03](/modules/03-color/03-color-ramps)
that saturation usually peaks in the midtones of a ramp and drops off in the deepest shadows and
brightest highlights.

## Value: light and dark

Value is how light or dark a color is. Here is the same blue hue at five values:

<PaletteSwatch title="One hue, value 20% to 100%" :colors="['#142433', '#294766', '#3d6b99', '#528fcc', '#66b3ff']" />

Value is the quiet hero. It is what tells the eye where the light comes from, which side of the
slime is round, where the eyes are and where the sprite ends and the background starts. Strip all
hue and saturation away and a well-made sprite still reads perfectly:

<div class="pixel-row">
<PixelArt caption="The green slime..." :colors="{ k: '#1a1423', g: '#4d9b54', d: '#2e5c4b', l: '#a7d468', w: '#f4f1e8' }" :rows="['....kkkk....', '...kllggk...', '..klwlgggk..', '.klwlgggggk.', '.klgkggkgdk.', 'klggggggggdk', 'kgggggggggdk', 'kddgggggdddk', '.kkkkkkkkkk.']" />
<PixelArt verdict="good" caption="...in pure value (greys only). Form, light, eyes: all still there." :colors="{ k: '#111111', g: '#808080', d: '#4a4a4a', l: '#b6b6b6', w: '#eeeeee' }" :rows="['....kkkk....', '...kllggk...', '..klwlgggk..', '.klwlgggggk.', '.klgkggkgdk.', 'klggggggggdk', 'kgggggggggdk', 'kddgggggdddk', '.kkkkkkkkkk.']" />
</div>

That is the big idea of this whole module, and the next lesson is devoted to it: **value does the
structural work, hue and saturation add identity and mood.** If the values are right, you can get
away with surprising hues. If the values are wrong, no hue will save it.

::: tip 🔍 Zoom out
Value is also what survives at 1×. Look at the small real-size previews of the figures above: you
can barely tell the subtle hue differences, but the light-to-dark pattern jumps out immediately.
:::

## Changing one dimension at a time

Here is where the model pays off. When you need a new color, start from one you already have and
ask which of the three you want to change:

| You want... | Change | Keep |
| --- | --- | --- |
| A shadow for this color | Value down (and usually saturation a bit down, hue a bit toward blue or purple) | Mostly the same hue |
| A highlight | Value up (hue a bit toward yellow, saturation a bit down near white) | Mostly the same hue |
| A second enemy that is clearly different | Hue | Value and saturation |
| A background version of a prop | Saturation down and value closer to the background | Hue |
| A dangerous, important pickup | Saturation up | Value pattern |

The little nudges in the first two rows are called **hue shifting** and they are the secret behind
palettes that look rich instead of flat. You will build them properly in the ramps lesson.

## ▶ Walkthrough

<PixelPlayer
  title="Coloring a slime one property at a time"
  :colors="{ k: '#1a1423', g: '#4d9b54', d: '#2e5c4b', l: '#a7d468', w: '#f4f1e8' }"
  :steps="[
    { label: 'Outline', rows: ['....kkkk....', '...k....k...', '..k......k..', '.k........k.', '.k........k.', 'k..........k', 'k..........k', 'k..........k', '.kkkkkkkkkk.'], say: 'A twelve by nine slime outline in our darkest ink. The outline is the lowest value in the image, which is why it separates the shape from anything around it.' },
    { label: 'Base hue', rows: ['....kkkk....', '...kggggk...', '..kggggggk..', '.kggggggggk.', '.kggggggggk.', 'kggggggggggk', 'kggggggggggk', 'kggggggggggk', '.kkkkkkkkkk.'], say: 'First decision: hue. A medium green says forest slime. We pick a middle value and a moderate saturation, so there is room to go lighter and darker later.' },
    { label: 'Eyes', rows: ['....kkkk....', '...kggggk...', '..kggggggk..', '.kggggggggk.', '.kggkggkggk.', 'kggggggggggk', 'kggggggggggk', 'kggggggggggk', '.kkkkkkkkkk.'], say: 'Two eye pixels reuse the outline color. They read because they are far darker than the green around them. That is value contrast at work.' },
    { label: 'Shadow: value down', rows: ['....kkkk....', '...kggggk...', '..kggggggk..', '.kggggggggk.', '.kggkggkgdk.', 'kgggggggggdk', 'kgggggggggdk', 'kddgggggdddk', '.kkkkkkkkkk.'], say: 'Light comes from the top left, so the right side and the bottom turn away from it. The shadow green is darker, a little less saturated, and nudged toward blue.' },
    { label: 'Light: value up', rows: ['....kkkk....', '...kllggk...', '..kllggggk..', '.kllggggggk.', '.klgkggkgdk.', 'klggggggggdk', 'kgggggggggdk', 'kddgggggdddk', '.kkkkkkkkkk.'], say: 'The lit side gets a lighter green, nudged toward yellow. Now we have three values of one hue, and the slime already looks round.' },
    { label: 'Highlight', rows: ['....kkkk....', '...kllggk...', '..klwlgggk..', '.klwlgggggk.', '.klgkggkgdk.', 'klggggggggdk', 'kgggggggggdk', 'kddgggggdddk', '.kkkkkkkkkk.'], say: 'Two near white pixels make it glossy. The highlight is the highest value and almost no saturation, so we use it very sparingly.' },
    { label: 'Judge at 1x', say: 'Five colors, each one a deliberate change of value with small shifts in hue and saturation. Look at the small preview: the slime reads as round, glossy and green.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="lCv-HAEHMVE" title="1 must-know tip when coloring pixel art! | Brandon James Greer" author="CLIP STUDIO PAINT" />

A short, practical tip on choosing colors. Notice how much of it is really about value.

## Try it

Draw a 12×12 blob, ball or fruit of your own, then color it **three times** side by side on the
canvas below:

1. Pick one base color. Make a shadow by moving **only the value** slider down.
2. Copy the drawing. Now make the shadow by lowering value **and** saturation a little.
3. Copy again. Lower value, lower saturation **and** move the hue 15–30° toward blue.

Use the `+` button to add each new color. Compare the three versions at 1×: which shadow looks
most natural?

<PixelEditor :width="40" :height="16" palette="craft16" id="m03-l01-hsv" title="Three shadows, one base color" />

## Common pitfalls

::: warning Picking colors by dragging in the square
Dragging diagonally changes saturation and value at the same time, and often hue too. You end up
with colors that are "close" but unrelated. Use the HSV sliders and change one thing at a time.
:::

::: warning Maximum saturation everywhere
Pure, 100% saturated colors look exciting in the picker and exhausting in a sprite. Keep them for
small focal points.
:::

::: warning Trusting hue to separate things
Red and green look very different, but if they have the same value they melt together in a
greyscale check, and for many color-blind players. The next lesson shows how to test for it.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which property answers the question how light or dark is it?', options: ['Hue', 'Saturation', 'Value', 'Opacity'], answer: 2, explain: 'Value (also called brightness in HSB) is the light-to-dark axis.' },
  { q: 'You want a blue enemy variant of a green slime that keeps exactly the same shading. What do you change?', options: ['Hue only', 'Value only', 'Saturation only', 'All three, randomly'], answer: 0, explain: 'Changing only the hue keeps the light-and-dark structure, so the shading still works.' },
  { q: 'Which property does most of the work of showing form and making a sprite readable?', options: ['Saturation', 'Value', 'Hue', 'The outline color'], answer: 1, explain: 'Value carries light, shadow and silhouette. A sprite with good values reads even in greyscale.' },
  { q: 'Why is setting every color to maximum saturation usually a mistake?', options: ['Editors cannot export saturated colors', 'Saturated colors are always darker', 'Everything competes for attention and highlights stop standing out', 'It changes the hue'], answer: 2, explain: 'Saturation attracts the eye. If everything is vivid, nothing is special and the image buzzes.' },
]" />

## Key takeaways

- Every color is three decisions: **hue** (family), **saturation** (intensity) and **value** (light/dark).
- Use the **HSV sliders** and change one property at a time.
- **Value** carries form and readability; **hue** carries identity and mood.
- Keep most colors moderately saturated; save the most vivid ones for focal points.
- Shadows and highlights are mostly value changes, with small nudges of hue and saturation.
