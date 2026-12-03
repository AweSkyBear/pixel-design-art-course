# Silhouette & readability

> After this lesson you can test any sprite with the fill-black test, design poses and shapes that
> read as a solid shadow, and check that your sprite stands out against the backgrounds it lives on.

## Why it matters

You spend an hour on a character: a nice face, a belt buckle, a detailed boot. You drop it into a
game scene and... it disappears. Players can not tell which way it faces, whether it is holding a
weapon, or even that it is a character at all. Everything you drew is there, yet nothing reads.

The reason is almost always the **silhouette**, the outer shape you would see if the sprite were a
shadow on a wall. At the sizes pixel art is seen (a 32×32 sprite might be a thumbnail on a phone),
the silhouette is often the **only** thing the eye has time to read. Details are a bonus; the shape
is the message. Good sprite artists design the silhouette first and decorate it second.

## The fill-black test

The quickest readability check in all of pixel art: **fill every pixel of your sprite with one
dark color** and look at the result at 1×. If you can still tell what it is, what it is doing and
which way it faces, the silhouette works. If you see a blob, a rectangle or a potato, no amount of
shading will save it.

<div class="pixel-row">
<PixelArt caption="A wizard in color." :colors="{ k: '#1a1423', b: '#3b7dd8', B: '#1f3f6e', y: '#ffd166', o: '#f08a4b', s: '#d9a066', w: '#f4f1e8' }" :rows="['......k.....', '.....kbk....', '.....kbbk.y.', '....kbbbk.o.', '...kbbybbko.', '.kkkkkkkkko.', '...kssssk.o.', '...kskssk.o.', '...kwwwwk.o.', '..kbbwwbbks.', '..kbbbbbbko.', '..kbbbbbbko.', '.kbbbbbBBko.', '.kbbbbbBBko.', '.kbbbbBBBko.', '.kkkkkkkkko.']" />
<PixelArt verdict="good" caption="Filled black: pointed hat, brim, staff and flared robe. Still clearly a wizard." :colors="{ k: '#1a1423' }" :rows="['......k.....', '.....kkk....', '.....kkkk.k.', '....kkkkk.k.', '...kkkkkkkk.', '.kkkkkkkkkk.', '...kkkkkk.k.', '...kkkkkk.k.', '...kkkkkk.k.', '..kkkkkkkkk.', '..kkkkkkkkk.', '..kkkkkkkkk.', '.kkkkkkkkkk.', '.kkkkkkkkkk.', '.kkkkkkkkkk.', '.kkkkkkkkkk.']" />
<PixelArt caption="A generic hero in color." :colors="{ k: '#1a1423', b: '#3b7dd8', B: '#1f3f6e', s: '#d9a066' }" :rows="['............', '............', '...kkkkkk...', '...kbbbbk...', '...kbbbbk...', '...kssssk...', '...kskssk...', '...kssssk...', '...kbbbbk...', '...kbbbbk...', '...kbbbbk...', '...kbbbbk...', '...kBBBBk...', '...kBBBBk...', '...kkkkkk...', '............']" />
<PixelArt verdict="bad" caption="Filled black: a plain rectangle. It could be a door, a crate or a bottle." :colors="{ k: '#1a1423' }" :rows="['............', '............', '...kkkkkk...', '...kkkkkk...', '...kkkkkk...', '...kkkkkk...', '...kkkkkk...', '...kkkkkk...', '...kkkkkk...', '...kkkkkk...', '...kkkkkk...', '...kkkkkk...', '...kkkkkk...', '...kkkkkk...', '...kkkkkk...', '............']" />
</div>

What makes the wizard's silhouette work?

- **A unique top**: the pointed hat breaks the rectangle at the most visible spot.
- **A prop that sticks out**: the staff adds a vertical line away from the body.
- **A changing width**: narrow hat, wide brim, narrow face, flared robe. The outline has rhythm.
- **Negative space**: the gap between the staff and the face lets light through, so the staff reads
  as a separate object.

::: tip 🖌️ Studio tip
In Aseprite, duplicate your sprite layer and paint over it with the **Lock Alpha** ink, which only
touches pixels that are already there, so a big brush fills the sprite black in seconds; toggle
the layer on and off. In LibreSprite, Pixelorama and Piskel, duplicate the layer or frame and
bucket-fill each color region with ink until it is one color. In the in-browser editor, redraw
the shape filled with ink next to your sprite.
:::

## Distinct poses

Silhouettes are not only about costume; they are about **pose**. The same character with arms
pressed to its sides and with an arm raised holding a sword makes two very different shadows. For
action sprites (attacks, jumps, idle poses) the pose must read in silhouette, because the player
sees it for a fraction of a second.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Arms and sword in front of the body: the silhouette shows nothing about the action." :colors="{ k: '#1a1423' }" :rows="['....kkk.....', '....kkk.....', '....kkk.....', '...kkkkk....', '...kkkkk....', '...kkkkk....', '...kkkkk....', '....kkk.....', '....k.k.....', '....k.k.....', '....k.k.....', '...kk.kk....']" />
<PixelArt verdict="good" caption="Sword arm out, legs apart, free arm away from the body: the action reads as a shadow." :colors="{ k: '#1a1423' }" :rows="['....kkk.....', '....kkk....k', '....kkk...k.', '...kkkkk.k..', '..kkkkkkk...', '..k.kkk.....', '..k.kkk.....', '....kkk.....', '...k...k....', '..k.....k...', '..k.....k...', '.kk.....kk..']" />
</div>

Guidelines for readable poses:

- **Pull limbs away from the body.** An arm in front of the torso disappears in silhouette. An arm
  out to the side reads instantly.
- **Show weapons and tools against the sky.** Place them where they break the outline, not where
  they overlap the body.
- **Exaggerate.** At 16 or 32 pixels, a "natural" pose looks stiff. Wider stances, bigger reaches
  and stronger lean read better.
- **Keep the direction clear.** Feet, nose, hat brim and weapon should all agree which way the
  character faces.

::: tip 🔍 Zoom out
Line up your character's idle, attack and jump frames as black silhouettes at 1×. If two of them
look the same, the player will not be able to tell them apart either. Change the pose, not the
details.
:::

## Contrast against the background

A perfect silhouette can still vanish if the sprite is the same **value** (lightness) as the
background behind it. Readability is not a property of the sprite alone; it is a relationship
between sprite and scene. You learned value in [Module 03](/modules/03-color/02-value-first); here is
what it means for sprites.

<div class="pixel-row">
<PixelArt verdict="bad" bg="#1f3f6e" caption="Blue wizard on a deep blue night: the outline and robe sink into the background." :colors="{ k: '#1a1423', b: '#3b7dd8', B: '#1f3f6e', y: '#ffd166', o: '#f08a4b', s: '#d9a066', w: '#f4f1e8' }" :rows="['......k.....', '.....kbk....', '.....kbbk.y.', '....kbbbk.o.', '...kbbybbko.', '.kkkkkkkkko.', '...kssssk.o.', '...kskssk.o.', '...kwwwwk.o.', '..kbbwwbbks.', '..kbbbbbbko.', '..kbbbbbbko.', '.kbbbbbBBko.', '.kbbbbbBBko.', '.kbbbbBBBko.', '.kkkkkkkkko.']" />
<PixelArt verdict="good" bg="#d9a066" caption="The same wizard on warm sand: strong value contrast, the silhouette pops." :colors="{ k: '#1a1423', b: '#3b7dd8', B: '#1f3f6e', y: '#ffd166', o: '#f08a4b', s: '#d9a066', w: '#f4f1e8' }" :rows="['......k.....', '.....kbk....', '.....kbbk.y.', '....kbbbk.o.', '...kbbybbko.', '.kkkkkkkkko.', '...kssssk.o.', '...kskssk.o.', '...kwwwwk.o.', '..kbbwwbbks.', '..kbbbbbbko.', '..kbbbbbbko.', '.kbbbbbBBko.', '.kbbbbbBBko.', '.kbbbbBBBko.', '.kkkkkkkkko.']" />
</div>

Ways to keep contrast:

- **Plan the value split.** Common game approach: backgrounds are lower contrast and slightly
  desaturated; characters and interactive objects are higher contrast and more saturated.
- **Use the outline.** A dark outline (or a light rim) separates the sprite from almost anything.
  This is why so many game characters keep a full outline even when props use sel-out.
- **Test on your real backgrounds.** Put the sprite on the darkest, lightest and busiest
  backgrounds of your game before you call it done.

::: tip 🎮 In real games
Many action games keep backgrounds noticeably darker or lower in contrast than the playfield, so
characters and enemies always pop. Some even add a faint light rim to the player character so it is
never lost in dark areas. Notice it next time you play.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Designing a wizard silhouette first"
  :colors="{ k: '#1a1423', b: '#3b7dd8', B: '#1f3f6e', y: '#ffd166', o: '#f08a4b', s: '#d9a066', w: '#f4f1e8' }"
  :steps="[
    { label: 'Body block', rows: ['............', '............', '............', '............', '............', '...kkkkkk...', '...kkkkkk...', '...kkkkkk...', '...kkkkkk...', '..kkkkkkk...', '..kkkkkkk...', '..kkkkkkk...', '..kkkkkkk...', '..kkkkkkk...', '..kkkkkkk...', '..kkkkkkk...'], say: 'We design in pure silhouette. Start with a simple block for the head and body. Right now it could be anything; that is the problem we are about to fix.' },
    { label: 'Hat breaks the top', rows: ['......k.....', '.....kkk....', '.....kkkk...', '....kkkkk...', '...kkkkkkk..', '.kkkkkkkkk..', '...kkkkkk...', '...kkkkkk...', '...kkkkkk...', '..kkkkkkk...', '..kkkkkkk...', '..kkkkkkk...', '..kkkkkkk...', '..kkkkkkk...', '..kkkkkkk...', '..kkkkkkk...'], say: 'Add a tall pointed hat that leans slightly, and a wide brim. The top of a sprite is where the eye looks first, so this one change already says wizard.' },
    { label: 'Staff sticks out', rows: ['......k.....', '.....kkk....', '.....kkkk.k.', '....kkkkk.k.', '...kkkkkkkk.', '.kkkkkkkkkk.', '...kkkkkk.k.', '...kkkkkk.k.', '...kkkkkk.k.', '..kkkkkkk.k.', '..kkkkkkk.k.', '..kkkkkkk.k.', '..kkkkkkk.k.', '..kkkkkkk.k.', '..kkkkkkk.k.', '..kkkkkkk.k.'], say: 'Next a staff, standing one pixel away from the body. The gap of empty pixels next to the face is important: it lets the staff read as its own object.' },
    { label: 'Hand and robe', rows: ['......k.....', '.....kkk....', '.....kkkk.k.', '....kkkkk.k.', '...kkkkkkkk.', '.kkkkkkkkkk.', '...kkkkkk.k.', '...kkkkkk.k.', '...kkkkkk.k.', '..kkkkkkkkk.', '..kkkkkkkkk.', '..kkkkkkkkk.', '.kkkkkkkkkk.', '.kkkkkkkkkk.', '.kkkkkkkkkk.', '.kkkkkkkkkk.'], say: 'Connect the hand to the staff and flare the robe at the bottom. The width now changes all the way down: narrow, wide, narrow, wide. That rhythm makes a shape interesting.' },
    { label: 'Fill-black test', say: 'Look at the small preview. Hat, staff and robe are all readable in pure black. The silhouette passes the test before we have spent a single pixel on color.' },
    { label: 'Color it in', rows: ['......k.....', '.....kbk....', '.....kbbk.y.', '....kbbbk.o.', '...kbbybbko.', '.kkkkkkkkko.', '...kssssk.o.', '...kskssk.o.', '...kwwwwk.o.', '..kbbwwbbks.', '..kbbbbbbko.', '..kbbbbbbko.', '.kbbbbbBBko.', '.kbbbbbBBko.', '.kbbbbBBBko.', '.kkkkkkkkko.'], say: 'Now fill the shapes: a blue hat and robe, a yellow star, skin, a white beard and a wooden staff with a glowing tip. The details sit inside a shape that already works.' },
    { label: 'Check the background', say: 'Last, imagine the sprite on its real backgrounds. A blue robe on a deep blue night sky would vanish, so either the background or the robe has to change value.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="fVzsZAWsJ-E" title="Silhouette in Pixel Art (A Step-by-Step Tutorial with Exercise) | Part 2 to Shapes" author="Hanapix" />

## Try it

Pick a simple character idea (a knight, a chef, a robot, a ghost). On a 16×16 canvas:

1. Draw it **only in ink**, as a silhouette. Give it one unique top shape and one prop that sticks out.
2. Check the 1× preview: can you name it? If not, change the shape, not the details.
3. Only then, color it in on a second area of the canvas (or redraw it beside the silhouette).

<PixelEditor :width="32" :height="16" palette="craft16" id="m06-l01-silhouette" title="Silhouette first" />

## Common pitfalls

::: warning Starting with the face
Faces and details are fun, so beginners start there. But a perfect face inside a rectangle still
reads as a rectangle. Shape first, face last.
:::

::: warning Everything inside the outline
Weapons, arms and tools drawn on top of the body disappear in silhouette. Move them outward.
:::

::: warning Symmetric, front-facing statues
Perfectly symmetric front views are calm but often hard to read in motion. A slight turn, a lean or
an asymmetric prop adds a lot of readability.
:::

::: warning Testing only on a blank canvas
The editor's checkerboard or white background is not your game. Test against the real backgrounds.
:::

## Quiz

<Quiz :questions="[
  { q: 'What is the fill-black test?', options: ['Exporting the sprite as a black-and-white PNG', 'Filling the whole sprite with one dark color to check if the shape still reads', 'Drawing the outline in black', 'Using black for every shadow'], answer: 1, explain: 'If the solid shadow still tells you what and who it is, the silhouette works.' },
  { q: 'Which change improves a silhouette the most?', options: ['A more detailed belt buckle', 'An extra shade on the face', 'A prop or limb that breaks the outer shape', 'A brighter highlight'], answer: 2, explain: 'Details inside the outline do not change the silhouette. Shapes that stick out do.' },
  { q: 'Your attack and idle silhouettes look almost the same. What should you change?', options: ['The pose: move the weapon and limbs away from the body', 'The color of the weapon', 'The outline color', 'Nothing, players will read the details'], answer: 0, explain: 'Poses must differ as shapes. Players read the shadow faster than any detail.' },
  { q: 'A sprite has a great silhouette but disappears in one level. Most likely cause?', options: ['The canvas is too small', 'The sprite has too few colors', 'It uses sel-out', 'Its value is too close to the background'], answer: 3, explain: 'Readability depends on value contrast with what is behind the sprite.' },
]" />

## Key takeaways

- The **silhouette** is what reads first at small sizes; design it before details.
- Use the **fill-black test**: if the solid shadow is recognizable, the sprite works.
- Give characters a **unique top**, a **prop that sticks out**, **changing widths** and some **negative space**.
- Make **poses** read as shapes: pull limbs and weapons away from the body and exaggerate.
- Check **value contrast** against the real backgrounds; outlines and rim light help.
