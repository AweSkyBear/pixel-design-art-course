# Cast shadows, occlusion & reflected light

> After this lesson you can ground any object with a cast shadow and contact shadow, add subtle bounce
> light without breaking the form, and use rim light to separate a sprite from a dark background.

## Why it matters

Your ball is shaded perfectly: clear light, a crisp terminator, a neat highlight. Yet when you put it
on the floor, it looks pasted on, like a sticker floating a few millimeters above the ground. Or you
put your character in a night level and its dark outline melts into the background.

Shading the object itself is only half the story. Objects **interact** with light in their
surroundings: they block it (cast shadows), crowd it out of tight corners (occlusion), catch it
bouncing back from the ground (reflected light), and get outlined by light from behind (rim light).
These four effects are what make a sprite feel like it **belongs** in a place.

## Cast shadows

A **cast shadow** is the shadow an object throws onto another surface. It always falls on the side
**away from the light**, and its shape is a squashed, projected version of the object.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Cast shadow on the light side: the ball says top-left, the shadow says top-right. Confusing." :colors="{ k: '#1a1423', w: '#fff4d6', l: '#f08a4b', m: '#c83f49', c: '#5a2236', r: '#8e3a4a', s: '#3d2b4a' }" :rows="['.....kkkk.....', '...kkllllkk...', '..kllwwllmmk..', '..klwwllmmmk..', '.kllwllmmmmck.', '.kllllmmmmcck.', '.klmmmmmmccrk.', '.kmmmmmmccrrk.', '..kmmmmccrrk..', '..kmmcccrrrk..', '.sskkcrrrkk...', 'ssssskkkksss..', '.ssssssssss...', '...ssssss.....']" />
<PixelArt verdict="good" caption="Cast shadow away from the light, toward the lower right. Ball and shadow agree." :colors="{ k: '#1a1423', w: '#fff4d6', l: '#f08a4b', m: '#c83f49', c: '#5a2236', r: '#8e3a4a', s: '#3d2b4a' }" :rows="['.....kkkk.....', '...kkllllkk...', '..kllwwllmmk..', '..klwwllmmmk..', '.kllwllmmmmck.', '.kllllmmmmcck.', '.klmmmmmmccrk.', '.kmmmmmmccrrk.', '..kmmmmccrrk..', '..kmmcccrrrk..', '...kkcrrrkkss.', '..ssskkkksssss', '...ssssssssss.', '.....ssssss...']" />
</div>

Rules of thumb for cast shadows in pixel art:

| Question | Answer |
| --- | --- |
| Which direction? | Opposite the light. Top-left light → shadow to the lower right. |
| How long? | A high light gives short shadows; a low light (sunset) gives long ones. |
| What shape? | A flattened version of the object's silhouette, usually an ellipse for round things. |
| How dark? | Darker than the ground it falls on, but usually **lighter than the object's core shadow**. |
| Which color? | A darker, cooler, less saturated version of the **ground** color, not black. |
| Hard or soft edge? | Hard near the object, can soften (or break up) further away. |

::: tip 🎮 In real games
Many top-down and side-view games give every character a simple dark ellipse under its feet instead
of a "real" projected shadow. It is cheap, it never points the wrong way when the character turns,
and it instantly tells the player where the character touches the ground, which matters for jumping.
:::

## Contact shadows and ambient occlusion

Even with no direct light at all, places where surfaces meet or crowd together get darker, because
less of the surrounding light can reach into them. That is **ambient occlusion** (AO). The most
important case is the **contact shadow**: a thin, very dark line exactly where an object touches the
ground.

<div class="pixel-row">
<PixelArt verdict="bad" caption="No cast shadow, no contact shadow: the crate floats above the floor." :colors="{ k: '#141018', l: '#f2b37a', m: '#c46a4f', d: '#7a3b4a', f: '#5f97b8', c: '#2d4a6b', o: '#1c2538' }" :rows="['..................', '......kkkkkkkk....', '.....kllllllkk....', '....kkkkkkkkdk....', '....kmmmmmmkdk....', '....kmmmmmmkdk....', 'ffffkmmmmmmkdkffff', 'ffffkmmmmmmkdkffff', 'ffffkmmmmmmkdkffff', 'ffffkmmmmmmkkfffff', 'ffffkkkkkkkkffffff', 'ffffffffffffffffff']" />
<PixelArt verdict="good" caption="Cast shadow to the right, plus a darker contact line under the crate. It now sits on the floor." :colors="{ k: '#141018', l: '#f2b37a', m: '#c46a4f', d: '#7a3b4a', f: '#5f97b8', c: '#2d4a6b', o: '#1c2538' }" :rows="['..................', '......kkkkkkkk....', '.....kllllllkk....', '....kkkkkkkkdk....', '....kmmmmmmkdk....', '....kmmmmmmkdk....', 'ffffkmmmmmmkdkffff', 'ffffkmmmmmmkdkcfff', 'ffffkmmmmmmkdkccff', 'ffffkmmmmmmkkoccff', 'fffokkkkkkkkoocfff', 'ffffooooooooofffff']" />
</div>

Where to add occlusion:

- **Under objects** where they touch the ground: the single most effective grounding trick.
- **In creases and corners**: where an arm meets the body, between fingers, under a hat brim, where
  a wall meets the floor.
- **Between close objects**: two crates stacked side by side darken the gap between them.

Keep AO small: one or two pixels of your darkest ground or object color. It is a **darkening of what
is already there**, not a new shape.

::: tip 🖌️ Studio tip
Paint cast shadows and AO on **their own layer** in Aseprite, LibreSprite or Pixelorama. You can
then move the shadow when the object moves, or test how the scene looks without it. In the practice
editor, add them last.
:::

## Reflected (bounce) light

Light that hits the ground bounces back up and faintly lights the **shadow side** of nearby objects,
especially their undersides. That is **reflected light** or **bounce light**. You met it as the
lighter rim at the edge of the shadow in [lesson 01](/modules/04-shading/01-light-and-form).

Two things to get right:

1. **It is weak.** Bounce light lifts the shadow by about **one ramp step**. It must stay clearly
   darker than the halftone and lit side, or the object looks lit from two directions.
2. **It picks up the color of the surface it bounced from.** On green grass, the underside of a red
   ball gets a slightly greener, muddier shadow; near a fire, it gets warmer.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Reflected light as bright as the lit side: now there seem to be two lights, and the form flattens." :colors="{ k: '#1a1423', w: '#fff4d6', l: '#f08a4b', m: '#c83f49', c: '#5a2236', r: '#f08a4b', s: '#3d2b4a' }" :rows="['.....kkkk.....', '...kkllllkk...', '..kllwwllmmk..', '..klwwllmmmk..', '.kllwllmmmmck.', '.kllllmmmmcck.', '.klmmmmmmccrk.', '.kmmmmmmccrrk.', '..kmmmmccrrk..', '..kmmcccrrrk..', '...kkcrrrkkss.', '..ssskkkksssss', '...ssssssssss.', '.....ssssss...']" />
<PixelArt verdict="good" caption="Reflected light one step above the core shadow: subtle, and the ball feels even rounder." :colors="{ k: '#1a1423', w: '#fff4d6', l: '#f08a4b', m: '#c83f49', c: '#5a2236', r: '#8e3a4a', s: '#3d2b4a' }" :rows="['.....kkkk.....', '...kkllllkk...', '..kllwwllmmk..', '..klwwllmmmk..', '.kllwllmmmmck.', '.kllllmmmmcck.', '.klmmmmmmccrk.', '.kmmmmmmccrrk.', '..kmmmmccrrk..', '..kmmcccrrrk..', '...kkcrrrkkss.', '..ssskkkksssss', '...ssssssssss.', '.....ssssss...']" />
</div>

At small sizes (under about 12 px) you can often skip bounce light entirely; there simply is not room
for it. On larger sprites and important objects it is one of the cheapest ways to add volume.

## Rim light

**Rim light** is a thin line of light along the edge of an object, coming from a light **behind** it:
the moon behind a character, a bright window, a glowing portal. In pixel art it has a very practical
use: separating dark sprites from dark backgrounds.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Night scene: the dark outline vanishes into the dark background." :colors="{ k: '#1a1423', g: '#4d9b54', d: '#2e5c4b', l: '#a7d468', w: '#f4f1e8', b: '#1c1828' }" :rows="['bbbbbbbbbbbbbb', 'bbbbbkkkkbbbbb', 'bbbbkllggkbbbb', 'bbbklwlgggkbbb', 'bbklwlgggggkbb', 'bbklgkggkgdkbb', 'bklggggggggdkb', 'bkgggggggggdkb', 'bkddgggggdddkb', 'bbkkkkkkkkkkbb', 'bbbbbbbbbbbbbb']" />
<PixelArt verdict="good" caption="A cool rim light on the right edge, from a light behind. The silhouette pops back out." :colors="{ k: '#1a1423', g: '#4d9b54', d: '#2e5c4b', l: '#a7d468', w: '#f4f1e8', b: '#1c1828', r: '#7fd1e8' }" :rows="['bbbbbbbbbbbbbb', 'bbbbbkkkkbbbbb', 'bbbbkllgrkbbbb', 'bbbklwlggrkbbb', 'bbklwlggggrkbb', 'bbklgkggkgrkbb', 'bklggggggggrkb', 'bkgggggggggrkb', 'bkddgggggdddkb', 'bbkkkkkkkkkkbb', 'bbbbbbbbbbbbbb']" />
</div>

Rim light tips:

- Keep it **one pixel wide** and on the side facing the back light, usually opposite the key light.
- Give it the **color of the back light** (cool moonlight, warm firelight, magic purple), not the
  object's own highlight color. That is what sells it as a second, separate light.
- Use it sparingly: a few edge segments, not a full glowing outline (unless the object is in front of
  a very bright source).

::: tip 🔍 Zoom out
Test sprites on the background they will actually appear on. A rim light that looks like overkill on
the editor's checkerboard can be exactly right on a dark cave tileset.
:::

## Putting it together

| Effect | Where | Strength | Color |
| --- | --- | --- | --- |
| Cast shadow | On surfaces, away from the light | Medium dark | Darker, cooler ground color |
| Contact shadow / AO | Where things touch or crowd | Darkest, but tiny | Darkest ground or object color |
| Reflected light | Shadow side, near the ground | Weak: about one step | Tinted by the bouncing surface |
| Rim light | Edges facing a back light | Thin and bright | The back light's color |

## ▶ Walkthrough

<PixelPlayer
  title="Grounding a ball: cast shadow, contact and bounce"
  :colors="{ k: '#1a1423', e: '#3b2440', d: '#7a3b4a', m: '#c46a4f', l: '#f2b37a', w: '#e8eef2', f: '#4d9b54', c: '#2e5c4b', o: '#1a2a22', r: '#8a6a4a' }"
  :steps="[
    { label: 'A shaded ball', rows: ['.....kkkk.......', '...kkllllkk.....', '..kllwwllmmk....', '..klwwllmmmk....', '.kllwllmmmmdk...', '.kllllmmmmmdk...', '.klmmmmmmmddk...', '.kmmmmmmmddek...', '..kmmmmmddek....', '..kmmddddeek....', '...kkdeeekk.....', '.....kkkk.......', '................', '................'], say: 'A ball lit from the top left, already shaded. On its own it floats in empty space.' },
    { label: 'Add the ground', rows: ['.....kkkk.......', '...kkllllkk.....', '..kllwwllmmk....', '..klwwllmmmk....', '.kllwllmmmmdk...', '.kllllmmmmmdk...', '.klmmmmmmmddk...', '.kmmmmmmmddek...', 'ffkmmmmmddekffff', 'ffkmmddddeekffff', 'fffkkdeeekkfffff', 'fffffkkkkfffffff', 'ffffffffffffffff', 'ffffffffffffffff'], say: 'We add a grassy ground plane. Notice the ball still looks pasted on. Nothing connects it to the grass.' },
    { label: 'Cast shadow', rows: ['.....kkkk.......', '...kkllllkk.....', '..kllwwllmmk....', '..klwwllmmmk....', '.kllwllmmmmdk...', '.kllllmmmmmdk...', '.klmmmmmmmddk...', '.kmmmmmmmddek...', 'ffkmmmmmddekffff', 'ffkmmddddeekcccf', 'fffkkdeeekkccccf', 'fffffkkkkcccccff', 'ffffffcccccfffff', 'ffffffffffffffff'], say: 'The ball blocks the light, so a shadow falls on the grass toward the lower right, away from the light. Its color is a darker, cooler green, not black.' },
    { label: 'Contact shadow', rows: ['.....kkkk.......', '...kkllllkk.....', '..kllwwllmmk....', '..klwwllmmmk....', '.kllwllmmmmdk...', '.kllllmmmmmdk...', '.klmmmmmmmddk...', '.kmmmmmmmddek...', 'ffkmmmmmddekffff', 'ffkmmddddeekcccf', 'fffkkdeeekkccccf', 'ffffokkkkoccccff', 'fffffooooccfffff', 'ffffffffffffffff'], say: 'Right where the ball touches the grass, almost no light gets in. A few pixels of the darkest color make the contact. Now the ball has weight.' },
    { label: 'Bounce light', rows: ['.....kkkk.......', '...kkllllkk.....', '..kllwwllmmk....', '..klwwllmmmk....', '.kllwllmmmmdk...', '.kllllmmmmmdk...', '.klmmmmmmmddk...', '.kmmmmmmmddek...', 'ffkmmmmmddekffff', 'ffkmmdddrrekcccf', 'fffkkdrrekkccccf', 'ffffokkkkoccccff', 'fffffooooccfffff', 'ffffffffffffffff'], say: 'Sunlight bounces off the grass into the underside of the ball. Four muted, slightly green pixels lift the shadow by about one step. Subtle is the point.' },
    { label: 'Check the strengths', say: 'Compare the darks. The contact shadow is darkest, the cast shadow is medium, the bounce light is barely lighter than the core shadow, and the lit side stays clearly brightest.' },
    { label: 'Judge at 1x', say: 'Look at the small preview and compare it with step one. Same ball, but now it sits on the grass in sunlight. That is what grounding does.' },
  ]"
/>

## Try it

Draw a simple object of your choice (a crate, a pot, a rock, a slime) about 14 px wide, standing on
a ground strip. Light it from the top-left. Then add, in this order: a cast shadow, a contact shadow,
and two to four pixels of bounce light. Finally, fill the background above the ground with a dark
color and add a one-pixel rim light on the right edge. Toggle your attention between the zoomed canvas
and the 1× preview after each step.

<PixelEditor :width="24" :height="24" palette="ramp8" id="m04-l04-shadows" title="Ground it, then rim it" />

## Common pitfalls

::: warning Pure black shadows
Black cast shadows look like holes. Use a darker, cooler, less saturated version of the ground color.
:::

::: warning Bounce light that competes with the key light
If the reflected light is as bright as the lit side, the object appears lit from two sides and flattens.
Keep it about one step above the core shadow.
:::

::: warning Shadows pointing different ways
Every cast shadow in a scene comes from the same light, so all of them point the same way.
:::

::: warning Rim light everywhere
A full bright outline looks like a glow effect or a selection marquee. Use short segments on the side
facing the back light.
:::

## Quiz

<Quiz :questions="[
  { q: 'Light comes from the top-left. Where should a ball cast its shadow?', options: ['To the upper left', 'Directly under the light', 'To the lower right, on the ground', 'Behind the ball, invisible'], answer: 2, explain: 'Shadows fall away from the light: lower right for a top-left light.' },
  { q: 'What is a contact shadow?', options: ['A shadow cast by a second light', 'A small, very dark area exactly where an object touches another surface', 'The darkest band on the object', 'A shadow that follows the outline'], answer: 1, explain: 'Contact shadows (a form of ambient occlusion) are where almost no light can reach, and they make objects feel grounded.' },
  { q: 'How bright should reflected (bounce) light be?', options: ['About one ramp step above the core shadow, clearly darker than the lit side', 'As bright as the highlight', 'The same as the halftone', 'Brighter than the lit side, to show off'], answer: 0, explain: 'Bounce light is weak. Too bright and the object reads as lit from two sides.' },
  { q: 'What is rim light most useful for in pixel art?', options: ['Making highlights larger', 'Separating a sprite from a dark background', 'Replacing the outline entirely in daylight', 'Shading cubes'], answer: 1, explain: 'A thin edge of back light restores the silhouette when the outline blends into a dark scene.' },
  { q: 'Which color is best for a cast shadow on blue tiles?', options: ['Pure black', 'The object color, darker', 'A darker, cooler, less saturated blue', 'White'], answer: 2, explain: 'Cast shadows darken the surface they fall on, so they are a darker version of that surface.' },
]" />

## Key takeaways

- **Cast shadows** fall away from the light and are a darker, cooler version of the **ground**, not black.
- **Contact shadows / ambient occlusion** are tiny, very dark touches where things meet; they ground objects.
- **Reflected light** is weak (about one step), stays darker than the lit side and picks up the ground's color.
- **Rim light** is a thin edge of back light in the back light's color; great for dark scenes.
- Every shadow in a scene comes from the **same light** and points the same way.
