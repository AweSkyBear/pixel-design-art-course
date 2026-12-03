# Side-view, top-down & three-quarter

> After this lesson you can choose a camera view for a game or scene, draw objects correctly in
> side-view, top-down and three-quarter view, and keep every object in a scene consistent with
> that one view.

## Why it matters

You draw a lovely treasure chest for your game: you can see its lid, its front and its lock. Then
you draw a table from straight above, a tree from the side and a character from a slight angle.
Put them together and the scene looks wrong, but it is hard to say why. Each object is fine on its
own; they just were not photographed by the same camera.

Pixel art games do not use real 3D perspective with vanishing points. Instead they use a few
simple, fixed **projections**: agreed-upon camera angles that every sprite and tile follows. Choose
one, learn its rules and apply it to everything, and your scenes will hang together instantly.

## Three cameras

Here is the same little scene, a crate and a tree, drawn for the three most common views.

<div class="pixel-row">
<PixelArt caption="Side view: we see only fronts. The ground is a strip with a horizon above it." :colors="{ x: '#3a1f2b', d: '#6e2f3a', e: '#1f3b2f', f: '#2f6145', g: '#4e8a52', l: '#8ab858', s: '#9ad7e6', h: '#8a5a44', j: '#d8a982' }" :rows="[
  'ssssssssssssssssssss',
  'sssssssssssssfffesss',
  'sssssssssssslggffess',
  'sssssssssssfgggfffes',
  'sssssssssssfgggfffes',
  'sssssssssssfffffffes',
  'ssxxxxxxxssefffffees',
  'ssxjjjjdxsssefffeess',
  'ssxhhddhxsssseeeesss',
  'ssxdddddxssssshxssss',
  'ssxdhhhhxssssshxssss',
  'ssxxxxxxxssssshxssss',
  'llllllllllllllllllll',
  'gggggggggggggggggggg',
  'hhhhhhhhhhhhhhhhhhhh',
  'hhhhhhhhhhhhhhhhhhhh',
]" />
<PixelArt caption="Top-down: we see only tops. The crate is a square of planks, the tree a round crown." :colors="{ x: '#3a1f2b', e: '#1f3b2f', f: '#2f6145', g: '#4e8a52', l: '#8ab858', h: '#8a5a44', j: '#d8a982' }" :rows="[
  'gggfggggggggggggfggg',
  'ggggglfggggfgggglggg',
  'fgglggggglfgggfggggg',
  'ggfgggggggglggggglgg',
  'gggxxxxxxxgggefeegfg',
  'gggxjhjhjxfgllgffegg',
  'gggxjhjhjxffgggfffeg',
  'gggxjhjhjxffgggfffef',
  'gggxjhjhjxffgggfffef',
  'gggxjhjhjxffffffffef',
  'gglxxxxxxxfefffffeef',
  'fgggffffffffeefeeeff',
  'ggllggllggfgfeeeefff',
  'gggglglggglggffffffg',
  'gggggggggggggllfgggg',
  'glgggfggggfgglgggfgg',
]" />
<PixelArt caption="Three-quarter: we see tops and fronts. The ground fills the frame; objects show a top face and a front face." :colors="{ x: '#3a1f2b', d: '#6e2f3a', e: '#1f3b2f', f: '#2f6145', g: '#4e8a52', l: '#8ab858', h: '#8a5a44', j: '#d8a982' }" :rows="[
  'gggfggggggggggggfggg',
  'ggggglfggggfgggglggg',
  'fgglggggglfggffeeggg',
  'ggfgggggggglgggffegg',
  'ggxxxxxxxggfglgffeeg',
  'ggxjhjhjxggfgggffeeg',
  'ggxjhjhjxggefffffeeg',
  'ggxxxxxxxfgefffffeef',
  'ggxhhhhhxfggeeeeeegg',
  'ggxdddddxfgggeeeeggg',
  'ggxhhhhhxfgggfhhffff',
  'fgxxxxxxxfgflfhxffff',
  'gglffffffffgglfffffg',
  'gggglglggglggggfgggg',
  'gggggggggggggllfgggg',
  'glgggfggggfgglgggfgg',
]" />
</div>

| View | Camera | You see | Typical games |
| --- | --- | --- | --- |
| **Side view** | Level with the ground, looking sideways | Fronts of things, sky above a ground line | Platformers, side-scrolling fighters and shooters |
| **Top-down** | Straight down | Tops of things only | Strategy maps, some racing and arcade games |
| **Three-quarter** (often called "top-down" too) | From above, tilted forward | Tops **and** fronts | Adventure and RPG overworlds, farming and life sims |
| **Isometric** | From above and from a corner | Tops and **two** sides | Strategy, tactics, city builders (next lesson) |

## Side view

The camera looks straight at the world from the side. There is a **horizon** or at least a clear
ground line, and gravity points down the screen. You never see the top of a crate, only its front.

Rules of thumb:

- Objects **stand on** the ground line. Their bottom edge is flat and horizontal.
- Depth comes from **layers** (foreground, middle, background) rather than from angles. Further
  layers are smaller, paler and often scroll slower (parallax).
- Characters are drawn in profile or a slight three-quarter turn, but their feet always meet the
  same ground line.

## Top-down

The camera looks straight down, like a map. You see roofs, treetops and the tops of heads.

- Shadows are short and fall to one side; they are the main clue that an object has height.
- Characters are hard to read in pure top-down (a head and shoulders), which is why most games
  that call themselves "top-down" actually use three-quarter.
- It is the easiest view for **tiles**, because every tile is a flat square.

## Three-quarter (the "RPG view")

The camera is above the world but tilted forward. Horizontal surfaces (floors, table tops, the
tops of crates) are seen **from above**, and vertical surfaces (walls, fronts of crates, faces of
characters) are seen **from the front**, slightly squashed.

This is the most popular view in pixel-art games, because it combines readable characters (you see
their faces) with readable maps (you see the floor plan).

Its rules:

- **Tops are shorter than fronts.** A cube shows a top face that is roughly half to two thirds as
  tall as its front face. Pick one ratio and use it for everything.
- **Vertical lines stay vertical**, horizontal lines stay horizontal. There is no slant in pure
  three-quarter view; that is what makes it tile on a square grid.
- **Tops are lighter.** With light from above, top faces catch the most light.
- **Height goes up the screen.** A taller object covers more of what is behind it, so draw from
  the back of the scene (top of the screen) to the front (bottom).

::: tip 🎮 In real games
Many three-quarter games cheat on purpose: characters are drawn almost from the front, while the
floor is drawn almost from above. The brain accepts this as long as every object cheats the
**same way**. Consistency matters more than geometric truth.
:::

## Consistency: one camera per scene

The golden rule of perspective in pixel art: **every object in a scene uses the same view.** Mixing
views is the most common reason a scene feels "off".

<div class="pixel-row">
<PixelArt verdict="good" caption="Crate, barrel and rock all show a top and a front, with shadows down-right." :colors="{ m: '#4a4a6e', a: '#a3aac4', w: '#dfe3ee', x: '#3a1f2b', d: '#6e2f3a', f: '#2f6145', g: '#4e8a52', l: '#8ab858', h: '#8a5a44', j: '#d8a982' }" :rows="[
  'gffggglglglggggggggggggl',
  'gggfgggffgggggglgggggggg',
  'gglgggglgggxxxxggfgggggg',
  'gxxxxxxxggxjjjjxggggfggg',
  'lxjhjhjxggxxxxxxflgggggg',
  'fxjhjhjxlfxhhhhxgggggggg',
  'gxxxxxxxfgxddddxgggflggg',
  'gxhhhhhxfgxhhhhxgggwaalg',
  'gxdddddxflxhhhhxggaaaaag',
  'lxhhhhhxflxddddxgmmaaamm',
  'gxxxxxxxfgxxxxxxggmmmmmg',
  'ggfffffffggffffffgfmmmfg',
  'ggggggggggggggggggglgglf',
  'llglgggggfgggggggfglgggg',
]" />
<PixelArt verdict="bad" caption="The crate is three-quarter, the barrel is side view (no top), the rock is top-down (shadow all round)." :colors="{ v: '#6f7397', a: '#a3aac4', x: '#3a1f2b', d: '#6e2f3a', f: '#2f6145', g: '#4e8a52', l: '#8ab858', h: '#8a5a44', j: '#d8a982' }" :rows="[
  'gffggglglglggggggggggggl',
  'gggfgggffgggggglgggggggg',
  'gglgggglgggglggggfgggggg',
  'gxxxxxxxggxxxxxxggggfggg',
  'lxjhjhjxggxhhhhxflgggggg',
  'fxjhjhjxlfxddddxgggfffgg',
  'gxxxxxxxfgxhhhhxggfvvvfg',
  'gxhhhhhxfgxhhhhxgfvaaavf',
  'gxdddddxflxddddxgfvaaavf',
  'lxhhhhhxflxhhhhxgfvaaavf',
  'gxxxxxxxfgxxxxxxggfvvvfg',
  'ggfffffffggggggfgggfffgg',
  'ggggggggggggggggggglgglf',
  'llglgggggfgggggggfglgggg',
]" />
</div>

A quick checklist to apply to every new sprite:

1. **Does it show the same faces?** (front only / top only / top and front)
2. **Is the top-to-front ratio the same** as other objects of similar size?
3. **Do shadows fall in the same direction** and have the same shape (an ellipse under objects in
   three-quarter, a side offset in top-down)?
4. **Is the light from the same side?** Top faces lightest, the same side face darker everywhere.
5. **Do round things match?** A barrel in three-quarter shows an elliptical top, as does a cup,
   a well or a tree stump.

::: tip 🖌️ Studio tip
Keep a "style board" file next to your project: one canvas with a reference cube, a reference
cylinder and a reference character in your chosen view. Before you draw a new object, copy the
closest reference in as a guide layer. Aseprite, LibreSprite and Pixelorama all support reference
layers that you can lower in opacity.
:::

## Choosing a view

Pick the view for the game, not for one picture:

- **Is jumping or falling important?** Side view shows gravity best.
- **Is exploring a map important?** Three-quarter or top-down show where you can walk.
- **Is building or tactics important?** Isometric shows space and stacking best.
- **How much time do you have?** Side view and three-quarter need fewer sprite directions than
  isometric (a side-view character often needs only left and right).

## ▶ Walkthrough

<PixelPlayer
  title="A crate in three-quarter view"
  :colors="{ x: '#3a1f2b', d: '#6e2f3a', y: '#ffd48a', f: '#2f6145', g: '#4e8a52', l: '#8ab858', h: '#8a5a44', j: '#d8a982' }"
  :steps="[
    { label: 'Choose the ground', say: 'In a three quarter view the ground fills the whole picture, like a table seen from above at an angle. There is no horizon line.', rows: [
      'gggggggggggggggg',
      'gfggggggggfggggg',
      'ggggggggfggfgglg',
      'gglgggglglggfggf',
      'ggglgggggglggggg',
      'gggggggggggggggg',
      'ggggglggglfglggg',
      'gflgggggggfggggg',
      'gggggggflggggggg',
      'gggglggggggggggg',
      'gggggggggggglggg',
      'ggfggggggggggfgg',
      'gggllggggggflggg',
      'gggggggggggggggg',
      'ggggggggggggfggg',
      'gggggfggfggggggg',
    ] },
    { label: 'Shadow first', say: 'Place the shadow first. With the light from the top left, the shadow falls below and to the right. It anchors the object to the ground.', rows: [
      'gggggggggggggggg',
      'gfggggggggfggggg',
      'ggggggggfggfgglg',
      'gglgggglglggfggf',
      'ggglgggggglggggg',
      'gggggggggggggggg',
      'ggggglggglfglggg',
      'gflgggggggfgfggg',
      'gggggggflgggfggg',
      'gggglgggggggfggg',
      'ggggggggggggfggg',
      'ggfgggggggggffgg',
      'gggllffffffffggg',
      'gggggggggggggggg',
      'ggggggggggggfggg',
      'gggggfggfggggggg',
    ] },
    { label: 'Front face', say: 'Now the front face: in this view, vertical surfaces facing us are squashed but still visible.', rows: [
      'gggggggggggggggg',
      'gfggggggggfggggg',
      'ggggggggfggfgglg',
      'gglgggglglggfggf',
      'ggglgggggglggggg',
      'gggggggggggggggg',
      'ggggglggglfglggg',
      'gflghhhhhhhhfggg',
      'gggghhhhhhhhfggg',
      'gggghhhhhhhhfggg',
      'gggghhhhhhhhfggg',
      'ggfghhhhhhhhffgg',
      'gggllffffffffggg',
      'gggggggggggggggg',
      'ggggggggggggfggg',
      'gggggfggfggggggg',
    ] },
    { label: 'Top face', say: 'Above it, the top face. It is shorter than the front, here three pixels against five, because we look down at it at a slant.', rows: [
      'gggggggggggggggg',
      'gfggggggggfggggg',
      'ggggggggfggfgglg',
      'gglgggglglggfggf',
      'gggljjjjjjjjgggg',
      'ggggjjjjjjjjgggg',
      'ggggjjjjjjjjlggg',
      'gflghhhhhhhhfggg',
      'gggghhhhhhhhfggg',
      'gggghhhhhhhhfggg',
      'gggghhhhhhhhfggg',
      'ggfghhhhhhhhffgg',
      'gggllffffffffggg',
      'gggggggggggggggg',
      'ggggggggggggfggg',
      'gggggfggfggggggg',
    ] },
    { label: 'Outline', say: 'A dark outline around the shape, and a line where top and front meet. Both faces share the same width and the same edges.', rows: [
      'gggggggggggggggg',
      'gfggggggggfggggg',
      'ggggggggfggfgglg',
      'gglgggglglggfggf',
      'ggglxxxxxxxxgggg',
      'ggggxjjjjjjxgggg',
      'ggggxjjjjjjxlggg',
      'gflgxxxxxxxxfggg',
      'ggggxhhhhhhxfggg',
      'ggggxhhhhhhxfggg',
      'ggggxhhhhhhxfggg',
      'ggfgxxxxxxxxffgg',
      'gggllffffffffggg',
      'gggggggggggggggg',
      'ggggggggggggfggg',
      'gggggfggfggggggg',
    ] },
    { label: 'Planks', say: 'Plank lines run along each face: on the top they run toward us, on the front they run across. Details follow the face they sit on.', rows: [
      'gggggggggggggggg',
      'gfggggggggfggggg',
      'ggggggggfggfgglg',
      'gglgggglglggfggf',
      'ggglxxxxxxxxgggg',
      'ggggxjhjjhjxgggg',
      'ggggxjhjjhjxlggg',
      'gflgxxxxxxxxfggg',
      'ggggxhhhhhhxfggg',
      'ggggxddddddxfggg',
      'ggggxhhhhhhxfggg',
      'ggfgxxxxxxxxffgg',
      'gggllffffffffggg',
      'gggggggggggggggg',
      'ggggggggggggfggg',
      'gggggfggfggggggg',
    ] },
    { label: 'Light', say: 'A highlight on the top edge of the front face and a bright corner on the top. The top is lightest because it faces the sky.', rows: [
      'gggggggggggggggg',
      'gfggggggggfggggg',
      'ggggggggfggfgglg',
      'gglgggglglggfggf',
      'ggglxxxxxxxxgggg',
      'ggggxyhjjhjxgggg',
      'ggggxjhjjhjxlggg',
      'gflgxxxxxxxxfggg',
      'ggggxjjjjjjxfggg',
      'ggggxddddddxfggg',
      'ggggxhhhhhhxfggg',
      'ggfgxxxxxxxxffgg',
      'gggllffffffffggg',
      'gggggggggggggggg',
      'ggggggggggggfggg',
      'gggggfggfggggggg',
    ] },
    { label: 'Judge at 1x', say: 'At real size the crate should read as a solid box sitting on grass, seen from slightly above. The top face and the shadow tell the viewer the camera angle.' },
  ]"
/>

## Try it

Draw a small three-quarter scene on a 32×32 canvas: grass ground, a crate (top and front), a
barrel (elliptical top and round body) and a small rock. Keep the same top-to-front ratio, light
from the top-left and shadows down-right on all three.

<PixelEditor :width="32" :height="32" palette="dusk24" id="m12-l01-views" title="Three-quarter scene" />

## Common pitfalls

::: warning Mixing views
One top-down object in a side-view level (or the reverse) breaks the scene. Decide the view first
and check every sprite against it.
:::

::: warning Tops as tall as fronts
If the top face of a crate is as tall as its front, the camera seems to look down at 45 degrees
for that object only. Keep the ratio consistent.
:::

::: warning Slanted lines in three-quarter
Three-quarter view uses straight horizontal and vertical edges. Diagonal edges belong to isometric
view or to real perspective, not here.
:::

::: warning Shadows in every direction
Shadows are one of the strongest view clues. Different directions or shapes per object look like
several suns.
:::

## Quiz

<Quiz :questions="[
  { q: 'In side view, which faces of a crate do you see?', options: ['Only the top', 'Only the front', 'Top and front', 'Top and two sides'], answer: 1, explain: 'The camera is level with the ground, so only fronts are visible.' },
  { q: 'What defines three-quarter view?', options: ['Two sides and a top, with 2:1 diagonal edges', 'Only tops, like a map', 'Tops and fronts, with straight horizontal and vertical edges', 'Real perspective with a vanishing point'], answer: 2, explain: 'Three-quarter shows tops and fronts on a square grid without slanted edges.' },
  { q: 'What is the golden rule of perspective in a pixel-art scene?', options: ['Every object uses the same view', 'Characters use a different view from objects', 'Big objects use isometric, small ones side view', 'Use as many views as possible for variety'], answer: 0, explain: 'Mixing views is the most common cause of scenes that feel off.' },
  { q: 'Why do many games described as top-down actually use three-quarter view?', options: ['It is cheaper to render', 'Characters are much easier to read when you see their fronts', 'True top-down is not allowed on square tiles', 'Three-quarter needs fewer colors'], answer: 1, explain: 'Pure top-down shows only heads and shoulders; three-quarter shows faces and bodies while keeping a readable map.' },
]" />

## Key takeaways

- Pixel art uses fixed **projections**, not vanishing points: side view, top-down, three-quarter
  and isometric.
- **Side view**: fronts only, a ground line, depth through layers.
- **Top-down**: tops only, short shadows, easy tiles, hard characters.
- **Three-quarter**: tops and fronts, tops shorter and lighter, straight edges.
- **One camera per scene**: same faces, ratio, shadows and light for every object.
