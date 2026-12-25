# Lab: a 128×72 landscape

> Paint a complete landscape with a sky, distance, water, a focal building and a dark foreground, in nine
> milestones. Stop after any of them and you still have a picture.

**Time:** about 3 hours for the still picture; one more for the animation.
**Palette:** `dusk24`.
**You will use:** thumbnails and value groups (lesson 1), uneven sky bands and clouds (lesson 2), planes and masses
(lesson 3), dashes and glitter (lesson 4), one star light (lesson 5).

## Goal

A landscape of 128×72 pixels with one focal building on a hill, one light source, at least four depth planes and
one scale cue. The reference shows a windmill at sunset. You can copy its structure, but choose your **own
building**: a lighthouse, a temple, an observatory, a tree house, a tiny castle.

<PixelEditor :width="128" :height="72" palette="dusk24" id="m15-lab-landscape" title="Landscape (128×72)" />

::: tip 🖌️ Studio tip
This canvas is large. The editor saves in your browser by itself, but export a PNG after every milestone. If you
work in Aseprite, LibreSprite or Pixelorama, make one layer per milestone. You will need them for the animation.
:::

## Before you start: ten minutes of planning

1. Make four thumbnails of 32×18 on another canvas, with three greys.
2. Choose one. Mark the horizon, the sun and the focal building. In the reference the horizon is at row 45 of 72, the
   sun one third from the left, and the mill almost three quarters across.
3. Assign colors to roles. Ours: five warm sky colors from `#2f2d4a` to `#f2a65a`, greens for the land, two browns and
   a cream for the mill, near-black for the foreground.

## Milestones

1. **Sky** (15 min). Five bands with uneven heights. In the reference they start at rows 0, 9, 19, 29 and 38. Put three
   rows of dither at each border and leave the rest flat.
   *Look for:* at 1× you see a glow, not five stripes.
2. **Sun** (5 min). A disc of 11 pixels in the lightest warm color, half behind the future hills, with a loose dither glow.
   *Look for:* nothing else in the sky is as light as the disc.
3. **Clouds** (20 min). Two or three flat-bottomed heaps in three steps. The sun is low, so they are lit from
   **below**.
   *Look for:* different sizes, and none of them exactly above the building.
4. **Far hills** (10 min). Two flat shapes. The far one is close to the sky color, the nearer one a step darker. Add
   short pieces of a lighter line along the top edge.
   *Look for:* two clear planes in grey.
5. **Fields and river** (25 min). Horizontal patches that get taller toward us. Then a river that starts narrow under the
   sun and widens. Add dashes of sun color in it.
   *Look for:* the river leads from the lower left to the sun.
6. **The hill** (15 min). One big curved shape that rises to the building. Lit side toward the sun, dark side away from it,
   and a path that climbs in one bend.
   *Look for:* the hill is one mass, and the path points at the door.
7. **The building** (45 min). Silhouette first, one flat color. Then three vertical zones: light, middle, dark. Then
   the door, windows, beams and one lit window. Add a small neighbor for scale.
   *Look for:* it is still recognizable when you fill it with black.
8. **Dark foreground** (15 min). A nearly black shape in both lower corners with grass and two or three posts.
   *Look for:* the picture suddenly gets deeper. If it does not, your foreground is too light.
9. **Life** (10 min). Birds, a thread of smoke, perhaps a person. Three things at most.
   *Look for:* you could remove them and the picture would still work.

Finish with a **value check** in grey and a look at 1×. Then leave it for a day and look again.

::: details Reference solution

<PixelScene scene="windmill-dusk" caption="Windmill at dusk, 128×72. The layers are numbered like the milestones. Hide 9, then 8, then 7 and so on." />

It uses 17 of the 24 palette colors. Step through the milestones:

<PixelScene scene="windmill-dusk" title="Nine milestones" :steps="[
  { show: ['1 Sky', '2 Sun'], tick: 0, label: 'Milestones 1 and 2', say: 'Uneven bands and a disc with a loose glow. The light source is fixed before anything else exists.' },
  { show: ['1 Sky', '2 Sun', '3 Clouds'], tick: 0, label: 'Milestone 3', say: 'Three steps per cloud. The warm light touches their undersides, because the sun is lower than they are.' },
  { show: ['1 Sky', '2 Sun', '3 Clouds', '4 Far hills'], tick: 0, label: 'Milestone 4', say: 'Two flat planes. They hide the lower half of the sun, and suddenly there is distance.' },
  { show: ['1 Sky', '2 Sun', '3 Clouds', '4 Far hills', '5 Fields and river'], tick: 0, label: 'Milestone 5', say: 'Patches of field and a river that carries the color of the sun toward us.' },
  { show: ['1 Sky', '2 Sun', '3 Clouds', '4 Far hills', '5 Fields and river', '6 Mill hill'], tick: 0, label: 'Milestone 6', say: 'The hill is a stage. Its path tells you where to look before the building is there.' },
  { show: ['1 Sky', '2 Sun', '3 Clouds', '4 Far hills', '5 Fields and river', '6 Mill hill', '7 Windmill'], tick: 0, label: 'Milestone 7', say: 'Light, middle and dark in vertical zones make the tower round. The sails are the lightest cool color in a warm picture.' },
  { show: ['1 Sky', '2 Sun', '3 Clouds', '4 Far hills', '5 Fields and river', '6 Mill hill', '7 Windmill', '8 Dark foreground'], tick: 0, label: 'Milestone 8', say: 'Near-black corners with grass and a fence. Everything behind them moves back.' },
  { label: 'Milestone 9, and motion', say: 'Birds and smoke. Now everything moves: the clouds slowly, the sails with held drawings, the grass from the tips.' },
  { grey: true, label: 'Value check', say: 'Dark corners, a middle-dark land and a lighter sky. The mill keeps its light edge against all of them.' },
]" />

:::

## Bring it to life (optional)

You need fewer drawings than you think. In the reference:

- **Sails:** six drawings make a quarter turn, each held for 5 ticks. The four sails look alike, so after a quarter turn the
  loop starts again. That is 30 ticks, or two and a half seconds.
- **Clouds:** no new drawings. The strip slides sideways, three or four pixels every five ticks.
- **River:** the dashes of light switch on and off in two or three groups with different rhythms.
- **Grass:** the tips move by one pixel. The roots never do.
- **Smoke:** six puffs on one path. Each one grows, drifts to the side and disappears.

## Self-review checklist

- [ ] In grey I see **three value groups** and at least **four depth planes**.
- [ ] The sky has **uneven bands**, with no countable stripes.
- [ ] **One light source**: clouds, hill, building and river agree with it.
- [ ] The **building** has the strongest contrast and a readable black silhouette.
- [ ] Something with a **known size** gives the scene its scale.
- [ ] The **foreground** is the darkest plane and stays in the corners.
- [ ] No area is filled with **single-pixel noise**.
- [ ] At 1× the picture reads in one second.

## Exercises

1. **Daylight version.** Recolor the scene for noon without moving a pixel. The palette "Dusk 24, daylight" of the reference
   shows one solution. Which edges stop working when the sky becomes light?
2. **Weather.** Remove the sun and paint an overcast sky with stratus clouds. Where does the focal contrast come from now?
3. **Mirror test.** Flip the picture horizontally. Weak spots in the composition become obvious at once. Fix one of them.

## Stretch goals

- Widen the hills, fields and foreground, and give every plane a **camera factor** as in
  [lesson 3](/modules/15-sceneries/03-mountains-forests).
- Rebuild the scene in Aseprite, LibreSprite or Pixelorama with one layer per milestone and export an animated GIF at
  5×, which gives 640×360.
- Paint a **night version** with a lit window as the only warm color.

## What you practiced

- **Planning** a large picture with thumbnails and roles before color.
- Working **from back to front and from large to small**, with a finished state after each milestone.
- Combining **sky, distance, water, architecture and frame** under one light.
- Turning a still picture into a **living loop** with very few drawings.
