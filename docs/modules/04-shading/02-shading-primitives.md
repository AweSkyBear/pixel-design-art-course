# Shading spheres, cubes & cylinders

> After this lesson you can shade the four basic forms (sphere, cube, cylinder and cone) at 12–16 px
> with one small ramp, and you will see those forms hiding inside every sprite you draw.

## Why it matters

Ask an experienced pixel artist how they shade a sword hilt, a tree trunk, a character's arm or a
barrel, and you will hear the same answer: "It's a cylinder." A head is a sphere. A treasure chest is
a box. A wizard hat is a cone. Almost every object breaks down into a handful of **primitive forms**,
and once you can shade the primitives, you can shade almost anything by assembling them.

This lesson uses one warm ramp from the course palette `ramp8` for all four forms, lit from the
top-left, at sizes you will actually use in sprites. Each form teaches a different lesson about how
light follows a surface.

<PaletteSwatch ramp title="The shading ramp used in this lesson (from ramp8)" :colors="['#141018', '#3b2440', '#7a3b4a', '#c46a4f', '#f2b37a', '#e8eef2']" />

## The sphere: light turns in every direction

A sphere curves both left-to-right and top-to-bottom, so its shading changes in **both directions**:
the terminator is a curve, and each band of value is a crescent. It is the hardest primitive and the
most useful, because heads, fruit, rocks, slimes and eyes are all spheres.

<div class="pixel-row">
<PixelArt verdict="good" caption="16 px sphere: crescent-shaped bands, core shadow inside the edge, a small highlight a third of the way in." :colors="{ k: '#141018', e: '#3b2440', d: '#7a3b4a', m: '#c46a4f', l: '#f2b37a', w: '#e8eef2' }" :rows="['.....kkkkkk.....', '...kkllllmmkk...', '..kllllllmmmmk..', '.klllwwllmmmmmk.', '.kllwwwllmmmmdk.', 'klllwllmmmmmmddk', 'klllllmmmmmmmddk', 'klllmmmmmmmmdddk', 'klmmmmmmmmmddddk', 'kmmmmmmmmmddddek', 'kmmmmmmmdddddeek', '.kmmmmdddddeedk.', '.kmmmdddddeeddk.', '..kmdddddeeddk..', '...kkddeeddkk...', '.....kkkkkk.....']" />
</div>

What to look for:

- The **light area** is roughly a third of the ball, the **halftone** another third, the **shadow**
  the rest. Moving the terminator changes how far the light is to the side.
- The **core shadow** (darkest) sits just inside the lower-right edge; a thin band of the next value
  outside it reads as bounce light.
- The **highlight** is a small cluster in the lit area, shaped roughly like the light: a few pixels,
  not a single dot and not a big blob.

## The cube: one value per plane

A cube has flat faces, so each face gets **one flat value**. No gradients, no crescents. With light
from the top-left, the top is lightest, the front is mid and the right side is darkest.

<div class="pixel-row">
<PixelArt verdict="good" caption="16 px cube: three planes, three values. Flat faces stay flat." :colors="{ k: '#141018', l: '#f2b37a', m: '#c46a4f', d: '#7a3b4a', w: '#e8eef2' }" :rows="['....kkkkkkkkkkkk', '...kllllllllllkk', '..kllllllllllkdk', '.kwwwwwwwwwwkddk', 'kkkkkkkkkkkkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkddk.', 'kmmmmmmmmmmkdk..', 'kmmmmmmmmmmkk...', 'kkkkkkkkkkkk....']" />
</div>

One refinement is visible above: the **front edge of the top face** gets a line of the highlight
color. Edges that face the light catch a little extra brightness, which makes the box look crisp and
solid. Use this on the lit edges of crates, buildings and blocks. Keep it to one pixel wide.

::: tip 🖌️ Studio tip
For cubes and other flat-faced objects, use the **fill bucket** per face (G in this editor, also in
Aseprite, LibreSprite and Pixelorama). If you are tempted to add a gradient inside a face, stop: it
is a flat plane and wants one value.
:::

## The cylinder: shading runs along the form

A cylinder is round in one direction and straight in the other. So its shading changes **across**
it (left to right) and stays the same **along** it (top to bottom). The bands are vertical stripes,
following the axis of the cylinder. Its top is a flat ellipse, which shades like a cube face.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Bands stacked top to bottom: reads as a striped stack of discs, not a round tube." :colors="{ k: '#141018', e: '#3b2440', d: '#7a3b4a', m: '#c46a4f', l: '#f2b37a' }" :rows="['...kkkkkk...', '.kkllllllkk.', 'kllllllllllk', 'kkkllllllkkk', 'kllkkkkkkllk', 'kllllllllllk', 'kllllllllllk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kddddddddddk', 'kddddddddddk', 'kddddddddddk', 'keeeeeeeeeek', 'kkeeeeeeeekk', '..kkkkkkkk..']" />
<PixelArt verdict="good" caption="Bands run along the axis: light, highlight stripe, halftone, core shadow, bounce. Round at once." :colors="{ k: '#141018', e: '#3b2440', d: '#7a3b4a', m: '#c46a4f', l: '#f2b37a', w: '#e8eef2' }" :rows="['...kkkkkk...', '.kkllllllkk.', 'kllllllllllk', 'kkkllllllkkk', 'kllkkkkkkedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kklwlmmmdekk', '..kkkkkkkk..']" />
</div>

The cylinder's **highlight is a stripe**, not a dot, because the curve is the same all the way down.
Arms, legs, tree trunks, pipes, sword hilts, candles and barrels all shade this way: find the axis,
and run your value bands parallel to it.

## The cone: bands converge to the tip

A cone is a cylinder that narrows to a point, so its vertical bands **converge toward the tip**. The
light, highlight and shadow stripes all get thinner as the cone gets narrower, until near the tip
there is room only for one light and one dark pixel.

<div class="pixel-row">
<PixelArt verdict="good" caption="12×16 cone: the same column structure as the cylinder, squeezed toward the apex." :colors="{ k: '#141018', e: '#3b2440', d: '#7a3b4a', m: '#c46a4f', l: '#f2b37a', w: '#e8eef2' }" :rows="['.....kk.....', '....klmk....', '....klmk....', '...klwmdk...', '...klwmdk...', '..klwmmdek..', '..klwmmdek..', '.kllwmmdedk.', '.kllwmmdedk.', '.kllwmmdedk.', 'kllwmmmddedk', 'kllwmmmddedk', 'kllwmmmddedk', 'kllwmmmddedk', 'kklwmmmdedkk', '..kkkkkkkk..']" />
</div>

Hats, spikes, horns, carrots, mountain peaks and tree tops are cones. When the cone tilts, tilt the
bands with it.

## Comparing the four

| Form | Shape of the value bands | Highlight | Common in sprites |
| --- | --- | --- | --- |
| Sphere | Crescents around the light | Small cluster | Heads, fruit, rocks, slimes, eyes |
| Cube | One flat value per face | Lit edges | Crates, buildings, blocks, books |
| Cylinder | Stripes parallel to the axis | Stripe | Limbs, trunks, pipes, barrels, hilts |
| Cone | Stripes converging to the tip | Narrowing stripe | Hats, horns, spikes, peaks |

## Primitives build objects

Now look at an object you shaded in Module 03 with new eyes. The mushroom is a **half sphere** (the
cap, lit on the upper left) sitting on a **cylinder** (the stem, darker at the top where the cap
blocks the light and on the right side away from the light).

<PixelArt caption="Mushroom = half sphere + cylinder, both lit from the top-left, in the same ramp." :colors="{ k: '#141018', r: '#c46a4f', l: '#f2b37a', d: '#7a3b4a', w: '#e8eef2', t: '#3b2440', s: '#f2b37a', u: '#c46a4f' }" :rows="['...kkkk...', '.kkllrrkk.', 'klrwrrrrdk', 'krrrrwdddk', 'kkkkkkkkkk', '..kttttk..', '..ksssuk..', '..ksssuk..', '..kkkkkk..']" />

::: tip 🔍 Zoom out
When a part of your sprite looks wrong, name its primitive. "This forearm is a cylinder, so why are
my shadow bands horizontal?" The fix is usually obvious once you say it out loud.
:::

::: tip 🎮 In real games
Character artists often sketch a sprite as stacked primitives (a sphere for the head, a box or
cylinder for the torso, cylinders for limbs) before drawing any detail. It keeps the lighting
consistent across dozens of animation frames.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Shading a cylinder"
  :colors="{ k: '#141018', e: '#3b2440', d: '#7a3b4a', m: '#c46a4f', l: '#f2b37a', w: '#e8eef2' }"
  :steps="[
    { label: 'Silhouette', rows: ['...kkkkkk...', '.kk......kk.', 'k..........k', 'kkk......kkk', 'k..kkkkkk..k', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'k..........k', 'kk........kk', '..kkkkkkkk..'], say: 'A twelve by sixteen cylinder. The top is an ellipse, and its front edge curves down, which tells us we look at it from slightly above.' },
    { label: 'Flat base', rows: ['...kkkkkk...', '.kkmmmmmmkk.', 'kmmmmmmmmmmk', 'kkkmmmmmmkkk', 'kmmkkkkkkmmk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kkmmmmmmmmkk', '..kkkkkkkk..'], say: 'Everything in the base color. The silhouette is clear, but it could be a flat label.' },
    { label: 'Top plane', rows: ['...kkkkkk...', '.kkllllllkk.', 'kllllllllllk', 'kkkllllllkkk', 'kmmkkkkkkmmk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kmmmmmmmmmmk', 'kkmmmmmmmmkk', '..kkkkkkkk..'], say: 'The top is a flat plane facing up, toward the light. Like the top of a cube, it gets one light value.' },
    { label: 'Light and shadow', rows: ['...kkkkkk...', '.kkllllllkk.', 'kllllllllllk', 'kkkllllllkkk', 'kllkkkkkkddk', 'kllllmmmdddk', 'kllllmmmdddk', 'kllllmmmdddk', 'kllllmmmdddk', 'kllllmmmdddk', 'kllllmmmdddk', 'kllllmmmdddk', 'kllllmmmdddk', 'kllllmmmdddk', 'kklllmmmddkk', '..kkkkkkkk..'], say: 'Now the body. The light is on the left, so the left columns are light, the middle columns halftone, the right columns shadow. The bands run top to bottom, along the axis.' },
    { label: 'Core and bounce', rows: ['...kkkkkk...', '.kkllllllkk.', 'kllllllllllk', 'kkkllllllkkk', 'kllkkkkkkedk', 'kllllmmmdedk', 'kllllmmmdedk', 'kllllmmmdedk', 'kllllmmmdedk', 'kllllmmmdedk', 'kllllmmmdedk', 'kllllmmmdedk', 'kllllmmmdedk', 'kllllmmmdedk', 'kklllmmmdekk', '..kkkkkkkk..'], say: 'One column inside the right edge becomes the darkest value, the core shadow. The last column stays a step lighter: light bouncing back from the surroundings.' },
    { label: 'Highlight stripe', rows: ['...kkkkkk...', '.kkllllllkk.', 'kllllllllllk', 'kkkllllllkkk', 'kllkkkkkkedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kklwlmmmdekk', '..kkkkkkkk..'], say: 'A single highlight stripe in the lit area, one column in from the light edge. On a cylinder the highlight is a line, because the curve is the same all the way down.' },
    { label: 'Judge at 1x', say: 'Look at the small preview. Five values in vertical bands, a flat light top, and it reads as a solid tube. Every pipe, trunk, limb and barrel starts here.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="P8a5E6iPWGg" title="Pixel Art Sphere Drawing & Shading Tutorial" author="Pixels By DealtSoul" />

A step-by-step sphere in a free browser editor. Compare where the terminator and highlight go with
the sphere above.

## Try it

On the canvas below, shade a **sphere** on the left half and a **cube** on the right half, both
about 14 px, lit from the top-left with `ramp8`'s warm colors. Then, if you have time, squeeze a
small cylinder between them. Check: do all three forms agree on where the light is?

<PixelEditor :width="40" :height="20" palette="ramp8" id="m04-l02-primitives" title="Sphere, cube and cylinder" />

## Common pitfalls

::: warning Shading every form like a sphere
Gradients on a cube face and crescents on a cylinder make everything look like a pillow. Ask what
the primitive is and use its band shape.
:::

::: warning Horizontal bands on vertical cylinders
The value changes **across** a cylinder, not along it. Run bands parallel to the axis.
:::

::: warning Too many values on a small form
At 12–16 px, four or five values is plenty. More steps become one-pixel stripes that read as noise
or banding (next lesson).
:::

::: warning Forgetting the top plane
The flat top of a cylinder or box needs its own value. Shading it the same as the body flattens it.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which way do the value bands run on an upright cylinder?', options: ['Horizontally, top to bottom', 'Vertically, parallel to its axis', 'In rings around the center', 'Diagonally, always at 45 degrees'], answer: 1, explain: 'A cylinder curves across its width and is straight along its length, so its bands run along the axis.' },
  { q: 'How should a single face of a cube be shaded?', options: ['With a smooth gradient', 'With dithering', 'With one flat value', 'With a highlight in the middle'], answer: 2, explain: 'A flat plane faces one direction, so it catches one amount of light: one value.' },
  { q: 'What happens to the bands on a cone?', options: ['They become horizontal', 'They disappear', 'They form crescents', 'They converge toward the tip'], answer: 3, explain: 'A cone is a narrowing cylinder; its stripes get thinner and meet near the apex.' },
  { q: 'A character forearm looks flat. Which primitive should you shade it as?', options: ['Cylinder', 'Cube', 'Cone', 'Sphere'], answer: 0, explain: 'Limbs are cylinders: light, highlight stripe, halftone, core shadow and bounce, all along the limb.' },
]" />

## Key takeaways

- Most objects are built from **spheres, cubes, cylinders and cones**.
- **Sphere**: crescent bands and a small highlight cluster. **Cube**: one flat value per plane.
- **Cylinder**: bands **parallel to the axis** and a highlight stripe. **Cone**: bands converge to the tip.
- Use **4–5 values** at sprite sizes; keep the core shadow just inside the shadow edge.
- When something looks wrong, **name its primitive** and shade it that way.
