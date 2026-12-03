# Color ramps & hue shifting

> After this lesson you can build a 3–6 step color ramp from a single base color, shift its hue so
> shadows feel cool and highlights feel warm, and shade a sphere with it that looks rich instead of
> muddy.

## Why it matters

You shaded your first ball by picking a green and then making it darker for the shadow and lighter
for the highlight. It works, sort of. But the shadow looks dirty, like someone smudged it with a
pencil, and the highlight looks like a plastic toy under a flashlight.

Look closely at pixel art you admire and you will notice the shadows on green grass are often
blue-ish, and the highlights on red cloth lean orange or yellow. That is not an accident and it is
not "artistic license". It is a technique called **hue shifting**, built into a structure called a
**color ramp**. Ramps are the basic building block of every palette you will make, so this is one
of the most important lessons in the course.

## What a ramp is

A **ramp** is an ordered set of colors for one material, from darkest to lightest. Every shaded
area of that material uses only colors from its ramp. Here is a five-step ramp for a green:

<PaletteSwatch ramp title="A five-step green ramp, dark to light" :colors="['#262b40', '#3f7260', '#4aa052', '#a7d468', '#f2f0a0']" />

Each step has a job:

| Step | Name | Job |
| --- | --- | --- |
| 1 | Deep shadow | Crevices, contact shadow, the darkest edge turning away |
| 2 | Shadow | The side facing away from the light |
| 3 | Base (midtone) | The "local color", what you would call the object's color |
| 4 | Light | The side facing the light |
| 5 | Highlight | A few pixels where the light reflects most strongly |

Ramps are usually **3 to 6 colors**. Fewer than three and you cannot show light, base and shadow.
More than six and the steps become too close to tell apart at 1×, which turns into noise and
banding (more on that in [Module 04](/modules/04-shading/03-pillow-shading-banding)).

| Ramp length | Good for |
| --- | --- |
| 3 | Tiny sprites (8–16 px), UI icons, materials that matter little |
| 4–5 | The default for most sprites and tiles |
| 6 | Large sprites, important materials (skin, the hero's main color) |

## Straight ramps vs hue-shifted ramps

The obvious way to build a ramp is to keep the hue and saturation fixed and only slide the value up
and down. That is called a **straight ramp**. It is a fine starting point and it is how most
people begin, but it has two problems: the shadows look dead, and the light end shoots into neon.

<PaletteSwatch ramp title="Straight ramp: same hue and saturation, only value changes" :colors="['#1d4020', '#357339', '#4aa052', '#62d46b', '#6ff27a']" />

<PaletteSwatch ramp title="Hue-shifted ramp: shadows lean blue, lights lean yellow" :colors="['#262b40', '#3f7260', '#4aa052', '#a7d468', '#f2f0a0']" />

Same middle color, same number of steps. Put them on a ball and compare:

<div class="pixel-row">
<PixelArt verdict="bad" caption="Straight ramp: the shadow is just darker green and the highlight is a neon blob." :colors="{ k: '#1a1423', e: '#1d4020', d: '#357339', m: '#4aa052', l: '#62d46b', w: '#6ff27a' }" :rows="['....kkkk....', '..kkllllkk..', '.kllwwllmmk.', '.klwwllmmmk.', 'kllwllmmmmdk', 'kllllmmmmmdk', 'klmmmmmmmddk', 'kmmmmmmmddek', '.kmmmmmddek.', '.kmmddddeek.', '..kkdeeekk..', '....kkkk....']" />
<PixelArt verdict="good" caption="Hue-shifted ramp: cool, deep shadow and a warm, soft highlight. It feels lit by sunlight." :colors="{ k: '#1a1423', e: '#262b40', d: '#3f7260', m: '#4aa052', l: '#a7d468', w: '#f2f0a0' }" :rows="['....kkkk....', '..kkllllkk..', '.kllwwllmmk.', '.klwwllmmmk.', 'kllwllmmmmdk', 'kllllmmmmmdk', 'klmmmmmmmddk', 'kmmmmmmmddek', '.kmmmmmddek.', '.kmmddddeek.', '..kkdeeekk..', '....kkkk....']" />
</div>

## Why hue shifting works

In the real world, light is rarely white. Sunlight is warm (yellowish), and the parts of an object
it does not reach are lit by the sky instead, which is cool (bluish). So lit areas pick up warmth
and shadowed areas pick up coolness. Painters have known this for centuries; pixel artists turned
it into a simple rule of thumb:

- **As you go lighter, shift the hue toward yellow** (the warm "light" hue, around 60°).
- **As you go darker, shift the hue toward blue or purple** (the cool "shadow" hue, around
  230–270°).

On the hue wheel, that means a green ramp rotates *down* toward yellow in the lights and *up* toward
teal and blue in the shadows. A red ramp rotates toward orange and yellow in the lights and toward
crimson and purple in the shadows.

<PaletteSwatch ramp title="Hue-shifted red: purple shadows, orange and yellow lights" :colors="['#3d2b4a', '#7a2e3a', '#c83f49', '#f08a4b', '#ffd166']" />

How much to shift? A good starting point is **10–20° per step**, more for stylized and cheerful art,
less for realistic or gloomy art. The exact direction is a choice, not a law: under a red sunset,
lights might shift toward orange; in a cave lit by green crystals, they might shift toward green.
What matters is that **every ramp in an image shifts the same way**, because they are all lit by
the same light.

::: tip 🖌️ Studio tip
Build ramps with the HSV sliders: start from the base color, then for each lighter step raise value,
nudge hue toward yellow and adjust saturation; for each darker step lower value and nudge hue toward
blue. Aseprite also has *Palette → Gradient* to fill in steps between two colors, which is handy for
a first draft that you then hand-tune.
:::

## Saturation peaks in the midtones

Here is the second half of the trick. Look at the saturation of the hue-shifted green ramp:

| Step | Color | Hue | Saturation | Value |
| --- | --- | --- | --- | --- |
| Deep shadow | `#262b40` | 228° | 41% | 25% |
| Shadow | `#3f7260` | 159° | 45% | 45% |
| Base | `#4aa052` | 125° | **54%** | 63% |
| Light | `#a7d468` | 85° | 51% | 83% |
| Highlight | `#f2f0a0` | 59° | 34% | 95% |

Saturation rises toward the middle and falls off at both ends. That mimics what you see in real
objects: the most intense color is in the well-lit midtones; deep shadows go greyish and dark, and
strong highlights get washed out toward white. A ramp that keeps saturation at maximum all the way
to the ends gives you exactly the "neon highlight, black-hole shadow" problem from the straight ramp.

::: tip 🔍 Zoom out
Hue shifting is subtle at the zoomed-in size and obvious at 1×. Compare the two spheres in their
small previews: the shifted one looks like a lit object, the straight one looks like a gradient.
:::

## Even value steps

The last rule for a ramp is that its values should be **clearly and fairly evenly spaced**. Two
neighboring steps that are almost the same value waste a palette slot and create noise, because
your eye cannot decide whether they are one shape or two.

<PaletteSwatch ramp title="Avoid: steps 3 and 4 are nearly identical, and the jump to step 5 is huge" :colors="['#262b40', '#3f7260', '#4aa052', '#55a85c', '#f2f0a0']" />

Check spacing with the greyscale trick from the [previous lesson](/modules/03-color/02-value-first):
desaturate the ramp, and the greys should step evenly from dark to light.

## ▶ Walkthrough

<PixelPlayer
  title="Building a hue-shifted ramp on a sphere"
  :colors="{ k: '#1a1423', e: '#262b40', d: '#3f7260', m: '#4aa052', l: '#a7d468', w: '#f2f0a0' }"
  :steps="[
    { label: 'Base color', rows: ['....kkkk....', '..kkmmmmkk..', '.kmmmmmmmmk.', '.kmmmmmmmmk.', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', '.kmmmmmmmmk.', '.kmmmmmmmmk.', '..kkmmmmkk..', '....kkkk....'], say: 'Start from the base: a medium green with healthy saturation. This is the midtone of the ramp and the color you would call the object color.' },
    { label: 'Shadow step', rows: ['....kkkk....', '..kkmmmmkk..', '.kmmmmmmmmk.', '.kmmmmmmmmk.', 'kmmmmmmmmmdk', 'kmmmmmmmmmdk', 'kmmmmmmmmddk', 'kmmmmmmmdddk', '.kmmmmmdddk.', '.kmmddddddk.', '..kkddddkk..', '....kkkk....'], say: 'One step darker for the side away from the light. We lowered value, lowered saturation a little, and rotated the hue toward teal.' },
    { label: 'Deep shadow', rows: ['....kkkk....', '..kkmmmmkk..', '.kmmmmmmmmk.', '.kmmmmmmmmk.', 'kmmmmmmmmmdk', 'kmmmmmmmmmdk', 'kmmmmmmmmddk', 'kmmmmmmmddek', '.kmmmmmddek.', '.kmmddddeek.', '..kkdeeekk..', '....kkkk....'], say: 'The deepest step goes further toward blue and loses more saturation. It hugs the bottom right edge, where the ball turns furthest from the light.' },
    { label: 'Light step', rows: ['....kkkk....', '..kkllllkk..', '.kllllllmmk.', '.klllllmmmk.', 'klllllmmmmdk', 'kllllmmmmmdk', 'klmmmmmmmddk', 'kmmmmmmmddek', '.kmmmmmddek.', '.kmmddddeek.', '..kkdeeekk..', '....kkkk....'], say: 'Now one step lighter, rotated toward yellow. Notice how the lit area feels warm against the cool shadow. That temperature contrast is what makes it look like sunlight.' },
    { label: 'Highlight', rows: ['....kkkk....', '..kkllllkk..', '.kllwwllmmk.', '.klwwllmmmk.', 'kllwllmmmmdk', 'kllllmmmmmdk', 'klmmmmmmmddk', 'kmmmmmmmddek', '.kmmmmmddek.', '.kmmddddeek.', '..kkdeeekk..', '....kkkk....'], say: 'The highlight is a pale, almost yellow white with low saturation. Five pixels are enough. More would make the ball look wet or plastic.' },
    { label: 'Read the ramp', say: 'Five colors: hue goes from blue to green to yellow, saturation peaks in the middle, and value steps evenly. That is a complete hue shifted ramp.' },
    { label: 'Judge at 1x', say: 'Look at the small preview. The sphere reads as round and sunlit even though it is only twelve pixels wide.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="PNtMAxYaGyg" title="Hue Shifting in Pixel Art (Color Tutorial)" author="Brandon James Greer" />

A clear, visual explanation of hue shifting. Pause and try to predict each new color before it
appears.

## Try it

The canvas below starts with only ink and one red. Use the `+` button to add colors and build a
**five-step hue-shifted red ramp**: two darker steps leaning toward purple, two lighter steps
leaning toward orange and yellow. Paint a swatch strip of the five colors along the top, then shade
a 12×12 ball below it. Check your ramp in greyscale: are the steps evenly spaced?

<PixelEditor :width="24" :height="24" :palette="['#1a1423', '#c83f49']" id="m03-l03-ramp" title="Your first hue-shifted ramp" />

::: details One possible solution
<PaletteSwatch ramp title="A hue-shifted red ramp" :colors="['#3d2b4a', '#7a2e3a', '#c83f49', '#f08a4b', '#ffd166']" />
:::

## Common pitfalls

::: warning Mixing with black and white
Darkening by blending toward black and lightening toward white gives grey, chalky ramps. Move the
HSV sliders instead and shift the hue.
:::

::: warning Shifting in opposite directions
If the grass shadows go blue and the skin shadows go green, the image looks like it has two light
sources. Every ramp in a scene should shift the same way.
:::

::: warning Overdoing it
Shift too far and the ramp stops reading as one material: a green with a bright purple shadow
looks like two objects. If a step looks like a different color at 1×, pull it back.
:::

::: warning Saturation at maximum on every step
Peak saturation belongs in the midtones. Over-saturated darks look like ink stains; over-saturated
lights look like neon.
:::

## Quiz

<Quiz :questions="[
  { q: 'What is a color ramp?', options: ['A gradient tool in your editor', 'An ordered set of colors for one material, from dark to light', 'Every color in your palette sorted by hue', 'A dithering pattern'], answer: 1, explain: 'A ramp is the set of shades one material uses: deep shadow, shadow, base, light, highlight.' },
  { q: 'In the common hue-shifting convention, which way do the lighter steps of a ramp move?', options: ['Toward blue', 'Toward purple', 'Toward yellow (warmer)', 'They do not change hue'], answer: 2, explain: 'Lights lean warm, toward yellow; shadows lean cool, toward blue or purple.' },
  { q: 'Where in a good ramp is saturation usually highest?', options: ['In the midtones', 'In the deepest shadow', 'In the highlight', 'It should be equal on every step'], answer: 0, explain: 'Saturation peaks around the base color and drops off toward the darkest and lightest ends.' },
  { q: 'Two neighboring ramp steps are almost the same value. What is the problem?', options: ['The file gets larger', 'They read as noise and waste a palette slot', 'Hue shifting stops working', 'Nothing, more steps is smoother'], answer: 1, explain: 'Steps must be clearly distinct at 1×. Near-duplicates add noise and banding instead of detail.' },
  { q: 'How many colors does a typical sprite ramp have?', options: ['1–2', '3–6', '10–12', '16 or more'], answer: 1, explain: 'Three to six steps covers almost everything; four or five is the usual default.' },
]" />

## Key takeaways

- A **ramp** is 3–6 colors for one material, ordered dark to light.
- **Hue shift**: lights lean warm (toward yellow), shadows lean cool (toward blue or purple).
- **Saturation peaks in the midtones** and falls off at both ends.
- Keep **value steps clear and even**; check them in greyscale.
- Every ramp in an image should shift **the same way**, because one light lights them all.
