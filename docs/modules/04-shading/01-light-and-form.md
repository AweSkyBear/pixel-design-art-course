# Light, form & the light source

> After this lesson you can choose one light source, name the parts of light and shadow on any
> object, and shade a simple form so it looks solid instead of flat.

## Why it matters

You draw a ball, fill it red, and it looks like a red coin: a flat disc. You add a darker red
"somewhere" and a white dot "somewhere", and now it looks like a coin with a stain. Something is
missing, and it is not more colors.

What is missing is **light**. Shading is not decoration you sprinkle on a sprite. It is the visible
result of light hitting a shape. Once you decide **where the light comes from**, every shading
decision answers itself: this side faces the light, so it is lighter; that side turns away, so it is
darker; this object blocks the light, so the ground behind it is in shadow. This lesson gives you
that mental model; the rest of the module puts it to work.

## One light, one direction

Real scenes can have many lights, but for sprites you almost always pick **one main light** and
stick to it. The most common convention in pixel art is light from the **top-left**, slightly in
front of the object:

- It matches how most people read (left to right, top to bottom).
- It keeps the lit side toward the upper left and the shadow toward the lower right, which reads well
  for characters that face right.
- It is the default many games use, so your sprites will fit together.

Top-right, straight above or even from below (a campfire) are all fine choices. The rule is not
"top-left"; the rule is **pick one and keep it for every object in the image**.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Two balls in the same scene, lit from opposite sides. The eye senses something is wrong at once." :colors="{ k: '#1a1423', e: '#262b40', d: '#3f7260', m: '#4aa052', l: '#a7d468', w: '#f2f0a0' }" :rows="['....kkkk..........kkkk....', '..kkllllkk......kkllllkk..', '.kllwwllmmk....kmmllwwllk.', '.klwwllmmmk....kmmmllwwlk.', 'kllwllmmmmdk..kdmmmmllwllk', 'kllllmmmmmdk..kdmmmmmllllk', 'klmmmmmmmddk..kddmmmmmmmlk', 'kmmmmmmmddek..keddmmmmmmmk', '.kmmmmmddek....keddmmmmmk.', '.kmmddddeek....keeddddmmk.', '..kkdeeekk......kkeeedkk..', '....kkkk..........kkkk....']" />
<PixelArt verdict="good" caption="Same balls, one light from the top-left. They now share a world." :colors="{ k: '#1a1423', e: '#262b40', d: '#3f7260', m: '#4aa052', l: '#a7d468', w: '#f2f0a0' }" :rows="['....kkkk..........kkkk....', '..kkllllkk......kkllllkk..', '.kllwwllmmk....kllwwllmmk.', '.klwwllmmmk....klwwllmmmk.', 'kllwllmmmmdk..kllwllmmmmdk', 'kllllmmmmmdk..kllllmmmmmdk', 'klmmmmmmmddk..klmmmmmmmddk', 'kmmmmmmmddek..kmmmmmmmddek', '.kmmmmmddek....kmmmmmddek.', '.kmmddddeek....kmmddddeek.', '..kkdeeekk......kkdeeekk..', '....kkkk..........kkkk....']" />
</div>

::: tip 🖌️ Studio tip
Before shading, draw a tiny arrow or sun in a corner of your canvas (on its own layer in Aseprite,
LibreSprite or Pixelorama) pointing in the light's direction. Glance at it whenever you are unsure.
Hide the layer when you export.
:::

## The anatomy of light on a form

Light on a rounded object always falls into the same zones. Learn their names once and you can
shade anything, because every shape is just a variation on the ball.

<PixelArt caption="Zones of light on a ball lit from the top-left: highlight (pale), light (orange), halftone (red), core shadow (darkest band), reflected light (slightly lighter rim at the bottom-right), and the cast shadow on the ground." :colors="{ k: '#1a1423', w: '#fff4d6', l: '#f08a4b', m: '#c83f49', c: '#5a2236', r: '#8e3a4a', s: '#3d2b4a' }" :rows="['.....kkkk.....', '...kkllllkk...', '..kllwwllmmk..', '..klwwllmmmk..', '.kllwllmmmmck.', '.kllllmmmmcck.', '.klmmmmmmccrk.', '.kmmmmmmccrrk.', '..kmmmmccrrk..', '..kmmcccrrrk..', '...kkcrrrkkss.', '..ssskkkksssss', '...ssssssssss.', '.....ssssss...']" />

| Zone | What it is | How to paint it |
| --- | --- | --- |
| **Highlight** | Where the light bounces straight to your eye | A few pixels of the lightest color, inside the lit area, never on the edge |
| **Light** | Surfaces facing the light | The light step of the ramp |
| **Halftone** | Surfaces turning away, still lit at an angle | The base (local) color |
| **Core shadow** | Where the surface turns fully away; the darkest part of the object | The darkest step, as a band, not at the very edge |
| **Reflected light** | Light bouncing back from the ground or nearby objects into the shadow | One step lighter than the core shadow, **never as light as the lit side** |
| **Cast shadow** | The shadow the object throws onto other surfaces | On the side away from the light, darkest right under the object |

The line where light turns into shadow is called the **terminator**. On a ball lit from the
top-left it is a curve running from the top-right to the bottom-left. Where you put the terminator
decides how much of the object is lit, and that is the single most important shading decision.

## Thinking in planes

Rounded forms are hard to reason about. Boxes are easy. Every surface that faces a different
direction catches a different amount of light, so a box lit from the top-left has three clearly
different values: a light top, a medium front, a dark side.

<div class="pixel-row">
<PixelArt verdict="bad" caption="One color for all faces: it reads as a flat hexagon, not a box." :colors="{ k: '#141018', m: '#c46a4f' }" :rows="['....kkkkkkkkkkkk', '...kmmmmmmmmmmkk', '..kmmmmmmmmmmkmk', '.kmmmmmmmmmmkmmk', 'kkkkkkkkkkkkmmmk', 'kmmmmmmmmmmkmmmk', 'kmmmmmmmmmmkmmmk', 'kmmmmmmmmmmkmmmk', 'kmmmmmmmmmmkmmmk', 'kmmmmmmmmmmkmmmk', 'kmmmmmmmmmmkmmmk', 'kmmmmmmmmmmkmmmk', 'kmmmmmmmmmmkmmk.', 'kmmmmmmmmmmkmk..', 'kmmmmmmmmmmkk...', 'kkkkkkkkkkkk....']" />
<PixelArt verdict="good" caption="Three planes, three values: top light, front mid, side dark. Instantly solid." :colors="{ k: '#141018', l: '#f2b37a', m: '#c46a4f', d: '#7a3b4a' }" :rows="['....kkkkkkkkkkkk', '...kllllllllllkk', '..kllllllllllkdk', '.kllllllllllkddk', 'kkkkkkkkkkkkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkddk.', 'kmmmmmmmmmmkdk..', 'kmmmmmmmmmmkk...', 'kkkkkkkkkkkk....']" />
</div>

Now the trick: **a ball is a box with a lot of tiny planes**. Each ring of pixels from the light
side to the shadow side faces slightly more away from the light, so it gets one step darker. When you
shade anything, from a nose to a tree trunk, ask: *which way does this little plane face, and how
much of the light does it catch?*

::: tip 🔍 Zoom out
Squint at your sprite. If you can name where the light comes from within one second, the shading
works. If you cannot, the values of the light side and shadow side are probably too close.
:::

## Light and value

Shading is mostly a **value** job, which is why [Module 03](/modules/03-color/02-value-first) put
value first. A typical shading ramp for one material has four or five steps:

<PaletteSwatch ramp title="A five-step shading ramp (red, hue-shifted)" :colors="['#5a2236', '#8e3a4a', '#c83f49', '#f08a4b', '#fff4d6']" />

The lit side uses the top of the ramp, the shadow side the bottom, and the jump between the
halftone and the core shadow should be **the biggest value jump on the object**. That jump is what
makes the form turn.

::: tip 🎮 In real games
Many games light sprites from a fixed direction regardless of where lamps are in the level, because
sprites are reused everywhere. It is a convention players accept without noticing, as long as every
sprite follows the same one.
:::

## ▶ Walkthrough

<PixelPlayer
  title="The anatomy of light, one zone at a time"
  :colors="{ k: '#1a1423', w: '#fff4d6', l: '#f08a4b', m: '#c83f49', c: '#5a2236', r: '#8e3a4a', s: '#3d2b4a' }"
  :steps="[
    { label: 'Silhouette', rows: ['.....kkkk.....', '...kk....kk...', '..k........k..', '..k........k..', '.k..........k.', '.k..........k.', '.k..........k.', '.k..........k.', '..k........k..', '..k........k..', '...kk....kk...', '.....kkkk.....', '..............', '..............'], say: 'A twelve pixel circle. Before any shading, decide where the light comes from. Here it comes from the top left and slightly in front.' },
    { label: 'Halftone base', rows: ['.....kkkk.....', '...kkmmmmkk...', '..kmmmmmmmmk..', '..kmmmmmmmmk..', '.kmmmmmmmmmmk.', '.kmmmmmmmmmmk.', '.kmmmmmmmmmmk.', '.kmmmmmmmmmmk.', '..kmmmmmmmmk..', '..kmmmmmmmmk..', '...kkmmmmkk...', '.....kkkk.....', '..............', '..............'], say: 'Fill with the base color. This is the halftone, the color of a surface that is lit at an angle. On its own it reads as a flat coin.' },
    { label: 'Shadow side', rows: ['.....kkkk.....', '...kkmmmmkk...', '..kmmmmmmmmk..', '..kmmmmmmmmk..', '.kmmmmmmmmmck.', '.kmmmmmmmmcck.', '.kmmmmmmmccck.', '.kmmmmmmcccck.', '..kmmmmcccck..', '..kmmcccccck..', '...kkcccckk...', '.....kkkk.....', '..............', '..............'], say: 'Everything past the terminator turns away from the light. It gets the darkest step. The terminator curves from the upper right to the lower left, following the round form.' },
    { label: 'Reflected light', rows: ['.....kkkk.....', '...kkmmmmkk...', '..kmmmmmmmmk..', '..kmmmmmmmmk..', '.kmmmmmmmmmck.', '.kmmmmmmmmcck.', '.kmmmmmmmccrk.', '.kmmmmmmccrrk.', '..kmmmmccrrk..', '..kmmcccrrrk..', '...kkcrrrkk...', '.....kkkk.....', '..............', '..............'], say: 'Light bouncing off the ground lifts the very edge of the shadow a little. Now the darkest part is a band inside the shadow, the core shadow. Keep the bounce much darker than the lit side.' },
    { label: 'Light side', rows: ['.....kkkk.....', '...kkllllkk...', '..kllllllmmk..', '..klllllmmmk..', '.klllllmmmmck.', '.kllllmmmmcck.', '.klmmmmmmccrk.', '.kmmmmmmccrrk.', '..kmmmmccrrk..', '..kmmcccrrrk..', '...kkcrrrkk...', '.....kkkk.....', '..............', '..............'], say: 'The planes facing the light get the light step, warmer and brighter. Four values now, and the ball already turns.' },
    { label: 'Highlight', rows: ['.....kkkk.....', '...kkllllkk...', '..kllwwllmmk..', '..klwwllmmmk..', '.kllwllmmmmck.', '.kllllmmmmcck.', '.klmmmmmmccrk.', '.kmmmmmmccrrk.', '..kmmmmccrrk..', '..kmmcccrrrk..', '...kkcrrrkk...', '.....kkkk.....', '..............', '..............'], say: 'A small highlight inside the lit area, not touching the outline. Its position tells the viewer exactly where the light is.' },
    { label: 'Cast shadow', rows: ['.....kkkk.....', '...kkllllkk...', '..kllwwllmmk..', '..klwwllmmmk..', '.kllwllmmmmck.', '.kllllmmmmcck.', '.klmmmmmmccrk.', '.kmmmmmmccrrk.', '..kmmmmccrrk..', '..kmmcccrrrk..', '...kkcrrrkkss.', '..ssskkkksssss', '...ssssssssss.', '.....ssssss...'], say: 'The ball blocks the light, so it throws a shadow onto the ground, away from the light, toward the lower right. Now it sits on something.' },
    { label: 'Judge at 1x', say: 'Six zones: highlight, light, halftone, core shadow, reflected light and cast shadow. Check the small preview. You can tell where the light is in a single glance.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="u7v4uEDwW9o" title="Pixel Art Class - Lighting & Shading Basics" author="AdamCYounis" />

A short explanation of light and shading for pixel art. Listen for the same zones you just painted.

## Try it

Draw a 12–14 px ball and a 12 px box side by side, both lit from the **top-left**. Give the ball at
least four zones (light, halftone, core shadow, highlight) and the box three planes. Then add a small
light-direction arrow in the corner. Finally, ask yourself: would a stranger know where the light is?

<PixelEditor :width="32" :height="16" palette="ramp8" id="m04-l01-light" title="One light, two forms" />

## Common pitfalls

::: warning No decision about the light
Shading "where it looks nice" leads to mixed directions. Decide first, draw the arrow, then shade.
:::

::: warning Highlight on the edge
A highlight touching the outline flattens the form and fights the outline. Move it inside the lit
area, about a third of the way in from the edge.
:::

::: warning Darkest value at the very edge
The very edge of the shadow side often receives bounce light. Put the darkest band slightly inside
(the core shadow), especially on larger sprites.
:::

::: warning Every plane the same value
A box with one color for all faces is a hexagon. Different directions need different values.
:::

## Quiz

<Quiz :questions="[
  { q: 'What is the most important rule about light in a sprite or scene?', options: ['Always light from the top-left', 'Pick one main light direction and keep it for every object', 'Use at least two lights for depth', 'Light should come from the front'], answer: 1, explain: 'Top-left is a common convention, but consistency is the real rule.' },
  { q: 'What is the core shadow?', options: ['The shadow on the ground', 'The darkest band on the object, where the surface turns fully away from the light', 'The outline', 'The lightest part of the shadow side'], answer: 1, explain: 'The core shadow sits just past the terminator, slightly inside the edge, which may get reflected light.' },
  { q: 'How bright should reflected light be?', options: ['As bright as the highlight', 'Brighter than the halftone', 'A little lighter than the core shadow, but clearly darker than the lit side', 'Exactly the same as the core shadow'], answer: 2, explain: 'Bounce light is weak. If it is too bright, the object looks lit from two sides.' },
  { q: 'Light comes from the top-left. Where does the cast shadow fall?', options: ['Top-left of the object', 'Directly above', 'Toward the lower right, away from the light', 'Nowhere, sprites do not have cast shadows'], answer: 2, explain: 'Shadows fall on the side away from the light.' },
  { q: 'A box lit from the top-left: which face is usually lightest?', options: ['The top', 'The right side', 'The bottom', 'They are all equal'], answer: 0, explain: 'The top faces the light most directly, the front gets a medium value, and the side facing away is darkest.' },
]" />

## Key takeaways

- **Decide the light first**, and use one direction for every object in the image.
- Light on a form has zones: **highlight, light, halftone, core shadow, reflected light, cast shadow**.
- The **terminator** (light-to-shadow edge) and its value jump are what make a form turn.
- Think in **planes**: each surface facing a new direction gets a new value.
- Reflected light is always **darker than the lit side**.
