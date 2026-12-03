# Selective outlining (sel-out)

> After this lesson you can replace a heavy black outline with a **selective outline** that follows
> the light, keep dark outlines where they do real work, and draw interior lines that separate parts
> without cutting a sprite into pieces.

## Why it matters

Black outlines are the first thing most beginners learn, and for good reason: they make a sprite
pop off any background. But look closely at a sprite with a solid black outline all the way round
and it can feel like a sticker, or a coloring-book page. The black line is the same weight on the
side facing the sun as on the side in shadow, and it flattens the form you worked so hard to shade.

**Selective outlining**, almost always called **sel-out**, keeps the outline but colors it
differently depending on where it is. Next to light colors and on the lit side, the outline becomes
a dark version of the fill. In shadow and at the bottom, it stays dark. The shape stays readable,
and it suddenly looks lit and solid instead of cut out of paper.

## Full outline vs sel-out

Here is the same slime twice. On the left, a pure ink outline all around. On the right, the top and
left (the side facing the light) use a deep green, a darker shade of the slime's own color, while
the right and bottom keep the ink.

<div class="pixel-row">
<PixelArt caption="Full ink outline: very readable, but flat and heavy on the lit side." :colors="{ k: '#1a1423', G: '#2e5c4b', n: '#4d9b54', l: '#a7d468', w: '#f4f1e8' }" :rows="['....kkkk....', '..kkllnnkk..', '.kllwlnnnnk.', '.klwlnnnnnk.', 'klnnknnknnGk', 'knnnknnknnGk', 'knnnnnnnnGGk', 'kGnnnnnnGGGk', '.kkkkkkkkkk.']" />
<PixelArt caption="Sel-out: the lit side outline turns deep green. The form reads rounder and softer." :colors="{ k: '#1a1423', G: '#2e5c4b', n: '#4d9b54', l: '#a7d468', w: '#f4f1e8' }" :rows="['....GGGG....', '..GGllnnGG..', '.GllwlnnnnG.', '.GlwlnnnnnG.', 'GlnnknnknnGk', 'GnnnknnknnGk', 'GnnnnnnnnGGk', 'kGnnnnnnGGGk', '.kkkkkkkkkk.']" />
</div>

Neither is "correct". The full outline is bolder and survives any background; sel-out is softer and
more painterly. Many artists mix them: sel-out on large sprites and illustrations, full outline on
tiny sprites and icons where every edge must shout.

### How to choose each outline pixel

Walk around the edge of your sprite one pixel at a time and ask two questions:

1. **What fill color is right next to this outline pixel?** The outline should be a **darker
   shade of that color**, usually the darkest step of the same ramp.
2. **Is this edge facing the light or turned away from it?** Facing the light: a lighter outline
   (a dark shade of the fill). Turned away, or touching the ground: the darkest color, often your
   ink.

| Edge position | Outline color |
| --- | --- |
| Lit side, next to a light fill | Darkest shade of that fill's ramp, or even the mid shade |
| Side, next to a mid tone | Dark shade of that ramp |
| Shadow side and bottom | Ink or the darkest palette color |
| Where the sprite touches the ground | Ink, always; it anchors the sprite |

::: tip 🔍 Zoom out
At 1× a sel-out edge should still read as a clean edge. If the outline on the lit side disappears
into the background at 1×, it is too light. Go one step darker.
:::

## Lighter outlines on the lit side

The further you push the lit-side outline toward the fill color, the more the sprite seems to glow
and the less it seems outlined. Pushed all the way, you get an **outline-less** style where only
the shadow side has a dark edge. That can be beautiful for soft subjects (clouds, slimes, plush
toys), but it has a cost: separation from the background now depends entirely on the background.

<div class="pixel-row">
<PixelArt verdict="bad" bg="#4d9b54" caption="Sel-out on a background of the same green: the lit side melts into the grass." :colors="{ k: '#1a1423', G: '#2e5c4b', n: '#4d9b54', l: '#a7d468', w: '#f4f1e8' }" :rows="['....nnGG....', '..nGllnnGG..', '.GllwlnnnnG.', '.GlwlnnnnnG.', 'GlnnknnknnGk', 'GnnnknnknnGk', 'GnnnnnnnnGGk', 'kGnnnnnnGGGk', '.kkkkkkkkkk.']" />
<PixelArt verdict="good" bg="#4d9b54" caption="The same slime with a full ink outline still pops on the green background." :colors="{ k: '#1a1423', G: '#2e5c4b', n: '#4d9b54', l: '#a7d468', w: '#f4f1e8' }" :rows="['....kkkk....', '..kkllnnkk..', '.kllwlnnnnk.', '.klwlnnnnnk.', 'klnnknnknnGk', 'knnnknnknnGk', 'knnnnnnnnGGk', 'kGnnnnnnGGGk', '.kkkkkkkkkk.']" />
</div>

So before choosing sel-out, ask: **where will this sprite live?** If you know the backgrounds and
they contrast well with your sprite, sel-out shines. If the sprite will be on many unknown
backgrounds (an enemy that appears in every level), keep at least the shadow side and bottom dark,
and test it on your darkest and lightest backgrounds.

::: tip 🎮 In real games
A common compromise is a full dark outline for characters the player must track in action, and
sel-out or no outline for backgrounds and props. The outline itself becomes a signal: "this is
something you can interact with."
:::

## Interior lines

Outlines are not only around the outside. Wherever one part of a sprite overlaps another (an arm
in front of a body, a hat brim over a face, a mushroom cap over its stem) you need a line to
separate them. These are **interior lines**.

Beginners draw interior lines in pure black, with the same weight as the outer outline. The sprite
then looks chopped into pieces, like a stained-glass window. Instead, draw interior lines with a
**dark shade of the color on the top part**, or let a cast shadow do the job.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Black interior line under the cap: the mushroom looks cut into two stickers." :colors="{ k: '#1a1423', r: '#c83f49', D: '#7a2e3a', w: '#f4f1e8', s: '#d9a066' }" :rows="['....kkkk....', '..kkrrrrkk..', '.krrwwrrrrk.', 'krrrwwrrwrrk', 'krrrrrrrrDDk', 'kDrrrrrrDDDk', '.kkkkkkkkkk.', '...kwwwsk...', '...kwwwsk...', '...kwwwsk...', '...kwwssk...', '...kkkkkk...']" />
<PixelArt verdict="good" caption="Interior line in dark red plus a skin-tone shadow on the stem: the cap overhangs and the parts stay connected." :colors="{ k: '#1a1423', r: '#c83f49', D: '#7a2e3a', w: '#f4f1e8', s: '#d9a066' }" :rows="['....kkkk....', '..kkrrrrkk..', '.krrwwrrrrk.', 'krrrwwrrwrrk', 'krrrrrrrrDDk', 'kDrrrrrrDDDk', '.kDDDDDDDDk.', '...kssssk...', '...kwwwsk...', '...kwwwsk...', '...kwwssk...', '...kkkkkk...']" />
</div>

Rules of thumb for interior lines:

- Use the **darkest shade of the part in front**, not the global ink.
- Make them **thinner or broken** where the light hits, and solid where parts are deep in shadow.
- If a **cast shadow** already separates the parts, you may not need a line at all.
- Keep pure ink for the **outer silhouette** and for the darkest gaps (between legs, under arms).

::: tip 🖌️ Studio tip
Sel-out is much faster as a **cleanup pass** than while drawing. Draw the whole sprite with a plain
ink outline, then go around it with the pencil and recolor outline pixels. Put each ramp's
darkest shade right next to the ink in your palette so switching is one click. In Aseprite, turn on
**pixel-perfect** mode on the pencil so you do not create doubles while recoloring. LibreSprite,
Pixelorama, Piskel and the in-browser editor work the same way: pick, click, repeat.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Turning a black outline into sel-out"
  :colors="{ k: '#1a1423', G: '#2e5c4b', n: '#4d9b54', l: '#a7d468', w: '#f4f1e8' }"
  :steps="[
    { label: 'Ink outline', rows: ['....kkkk....', '..kk....kk..', '.k........k.', '.k........k.', 'k..........k', 'k..........k', 'k..........k', 'k..........k', '.kkkkkkkkkk.'], say: 'Start with a simple slime shape in plain ink. A flat bottom, a round top. Get the silhouette right before you worry about outline colors.' },
    { label: 'Flat fill', rows: ['....kkkk....', '..kknnnnkk..', '.knnnnnnnnk.', '.knnnnnnnnk.', 'knnnnnnnnnnk', 'knnnnnnnnnnk', 'knnnnnnnnnnk', 'knnnnnnnnnnk', '.kkkkkkkkkk.'], say: 'Fill it with the mid green. This is the base color every outline decision will relate to.' },
    { label: 'Shade and face', rows: ['....kkkk....', '..kkllnnkk..', '.kllwlnnnnk.', '.klwlnnnnnk.', 'klnnknnknnGk', 'knnnknnknnGk', 'knnnnnnnnGGk', 'kGnnnnnnGGGk', '.kkkkkkkkkk.'], say: 'Light comes from the top left. Add a light green cluster and a white shine there, a deep green shadow on the lower right, and two eyes. Notice how heavy the ink feels on the lit side.' },
    { label: 'Recolor the lit side', rows: ['....GGGG....', '..GGllnnkk..', '.Gllwlnnnnk.', '.Glwlnnnnnk.', 'GlnnknnknnGk', 'GnnnknnknnGk', 'GnnnnnnnnGGk', 'kGnnnnnnGGGk', '.kkkkkkkkkk.'], say: 'Go around the top and left edge and swap each ink pixel for deep green, the darkest shade of the slime itself. The form already looks softer.' },
    { label: 'Upper right', rows: ['....GGGG....', '..GGllnnGG..', '.GllwlnnnnG.', '.GlwlnnnnnG.', 'GlnnknnknnGk', 'GnnnknnknnGk', 'GnnnnnnnnGGk', 'kGnnnnnnGGGk', '.kkkkkkkkkk.'], say: 'The upper right still catches some light, so it gets deep green too. From the middle of the right side down, the edge turns away from the light and keeps the ink.' },
    { label: 'Keep the anchor', mark: [[0, 7], [1, 8], [5, 8], [10, 8], [11, 6]], say: 'The bottom row and the shadow side stay ink. This dark base anchors the slime to the ground and keeps it readable on light backgrounds.' },
    { label: 'Brightest edge', rows: ['....nnGG....', '..nGllnnGG..', '.GllwlnnnnG.', '.GlwlnnnnnG.', 'GlnnknnknnGk', 'GnnnknnknnGk', 'GnnnnnnnnGGk', 'kGnnnnnnGGGk', '.kkkkkkkkkk.'], say: 'Optional: where the light hits hardest, push the outline one step lighter still, to the mid green. Use this only if the backgrounds will contrast with the slime.' },
    { label: 'Judge at 1x', say: 'Compare the small preview with the ink version from step three. Same shape, same fill, but now the edge itself tells you where the light is.' },
  ]"
/>

## Try it

Draw a simple round shape (a ball, a slime, a bun) at about 12×10 with a full ink outline and
basic two-tone shading. Then copy it next to itself and convert the copy to sel-out:

1. Lit side: replace ink with the darkest shade of the neighboring fill.
2. Shadow side and bottom: keep ink.
3. Add one interior line (a leaf, a hat, an arm) using a dark shade of the part in front.

Compare both versions at 1×. Which one would you use for a character, and which for a prop?

<PixelEditor :width="24" :height="16" palette="craft16" id="m05-l02-selout" title="Sel-out practice" />

## Common pitfalls

::: warning Sel-out with too little contrast
If the lit-side outline is only one step darker than a mid fill, the edge vanishes at 1×. Sel-out
should still be the **darkest** color in its neighborhood.
:::

::: warning Rainbow outlines
Each outline pixel should belong to the ramp of the fill next to it. Picking random dark colors
makes the edge flicker. Stick to the darkest shade of each ramp plus ink.
:::

::: warning Lightening the bottom edge
The ground contact is where the sprite needs the most weight. A light outline at the bottom makes
sprites look like they float.
:::

::: warning Black interior lines everywhere
Pure ink inside a sprite chops it into pieces. Save ink for the silhouette and the deepest gaps;
use dark shades for everything inside.
:::

## Quiz

<Quiz :questions="[
  { q: 'In sel-out, what color usually replaces the ink outline on the lit side?', options: ['A dark shade of the fill color next to it', 'Pure white', 'The background color', 'A random bright accent color'], answer: 0, explain: 'The outline takes the darkest shade of the ramp it borders, so it still separates but feels lit.' },
  { q: 'Which part of a sel-out sprite should almost always keep the darkest outline?', options: ['The top edge', 'The edge closest to the light', 'The bottom, where it touches the ground', 'The highlight'], answer: 2, explain: 'The dark base anchors the sprite and keeps it readable on light ground.' },
  { q: 'Your enemy sprite will appear on many different, unknown backgrounds. What is the safest choice?', options: ['Remove the outline completely', 'Keep a dark outline at least on the shadow side and bottom, and test on light and dark backgrounds', 'Use a white outline', 'Outline only the top'], answer: 1, explain: 'Sel-out depends on background contrast. On unknown backgrounds keep enough dark edge to separate the sprite.' },
  { q: 'How should an interior line between a hat brim and a face usually be drawn?', options: ['Thick pure black, two pixels wide', 'With the background color', 'With the lightest color of the hat', 'With a dark shade of the hat, or as a cast shadow on the face'], answer: 3, explain: 'Interior lines use the darkest shade of the part in front, or a shadow, so the sprite does not look chopped into pieces.' },
]" />

## Key takeaways

- **Sel-out** colors each outline pixel by its neighbor fill and by the light: dark shades on the lit side, ink in shadow and at the base.
- Sel-out looks softer and more solid; a **full outline** reads better on unknown or busy backgrounds.
- Always keep the **ground contact** dark to anchor the sprite.
- **Interior lines** use the dark shade of the part in front, or a cast shadow, never heavy ink everywhere.
- Do sel-out as a **cleanup pass** after the sprite is drawn, and judge it at 1× on real backgrounds.
