# Designing a character sprite

> After this lesson you can use shape language and color coding to give a character a clear
> personality, pick the few pixels that carry its identity, and keep it consistent between front
> and side views.

## Why it matters

Think of a famous game character you could recognize from a tiny icon on a menu screen. You know it
not because of fine detail, but because of **a few strong decisions**: a particular shape, a
signature color, one unmistakable accessory. At pixel-art sizes, those decisions are the whole
design. You cannot rely on a detailed face or a carefully rendered costume to carry personality.

This lesson is about making those decisions on purpose. You already know how to make a sprite
readable (silhouette) and how big to make its parts (proportions). Now you will make it
**memorable**: a character people can recognize, describe and tell apart from everyone else.

## Shape language

Shapes carry feelings, and people read them instantly, long before they notice color or detail.
Designers across animation, comics and games use a simple vocabulary:

| Shape | Reads as | Typical characters |
| --- | --- | --- |
| **Circle** | Friendly, soft, safe, cute | Helpers, mascots, slimes, kids |
| **Square** | Sturdy, reliable, stubborn, heavy | Tanks, guards, golems, mentors |
| **Triangle** | Dangerous, fast, sharp, sneaky | Villains, rogues, spiky enemies |

<div class="pixel-row">
<PixelArt caption="Circle: a round, soft blob. You expect it to be friendly." :colors="{ k: '#1a1423', G: '#2e5c4b', n: '#4d9b54', l: '#a7d468' }" :rows="['...kkkk...', '..klllnk..', '.kllllnnk.', 'kllkllknnk', 'kllkllknnk', 'knnnnnnnGk', 'knnnkknnGk', '.knnnnnGk.', '..kGGGGk..', '...kkkk...']" />
<PixelArt caption="Square: a stone block with a straight mouth. Heavy, reliable, stubborn." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', g: '#a8a0b8', y: '#ffd166' }" :rows="['kkkkkkkkkk', 'kggggggguk', 'kgggggguuk', 'kgyyggyyuk', 'kgggggguuk', 'kgkkkkkkuk', 'kgggggguuk', 'kuuuuuuupk', 'kuuuuuuppk', 'kkkkkkkkkk']" />
<PixelArt caption="Triangle: horns, a pointed chin and fangs. Clearly up to no good." :colors="{ k: '#1a1423', D: '#7a2e3a', r: '#c83f49', y: '#ffd166', w: '#f4f1e8' }" :rows="['k...kk...k', 'kk.kDDk.kk', '.kkDrrDkk.', '.kDrrrrDk.', '.kDyrryDk.', '..kDrrDk..', '..kkwwkk..', '...kDDk...', '....kk....', '..........']" />
</div>

Shape language works at every level: the overall silhouette, the head, even the eyes. A hero can
mix them: a rounded face (friendly) on a square body (dependable) with a triangular sword
(capable). The **dominant** shape sets the first impression; secondary shapes add nuance.

::: tip 🔍 Zoom out
Run the fill-black test from [lesson 1](/modules/06-sprites/01-silhouette-readability) on your
character and ask: which shape dominates the silhouette? If you designed a villain and the shadow is
a soft round blob, the shapes are working against you.
:::

## Color coding

Color is the second fastest read after shape. A strong character palette is usually:

- **One dominant color** that covers the biggest area and names the character ("the blue one").
- **One or two supporting colors**, usually calmer, for secondary areas.
- **One accent**: a small, high-contrast spot (a scarf, a gem, a feather) that becomes the
  character's signature.

Avoid giving every part its own hue. A rainbow costume makes the character harder to read, not
easier, because no color stands out as **the** color.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Every part a different hue: hair, scarf, shirt, sleeves, belt, pants and boots all compete." :colors="{ k: '#1a1423', o: '#f08a4b', s: '#d9a066', l: '#a7d468', r: '#c83f49', c: '#7fd1e8', y: '#ffd166', D: '#7a2e3a', n: '#4d9b54' }" :rows="['...kkkkkk...', '..kooooook..', '..kossssok..', '..kskssksk..', '..kssssssk..', '..kllllllk..', '.krrllccrrk.', '.krcclcccrk.', 'ksyyyyyyyysk', '.kDDnnnnDDk.', '.knnnkknnnk.', '.kkkk..kkkk.']" />
<PixelArt verdict="good" caption="Blue body, yellow hair, one red scarf as the accent. You would call it the hero with the red scarf." :colors="{ k: '#1a1423', y: '#ffd166', s: '#d9a066', r: '#c83f49', b: '#3b7dd8', B: '#1f3f6e' }" :rows="['...kkkkkk...', '..kyyyyyyk..', '..kyssssyk..', '..kskssksk..', '..kssssssk..', '..krrrrrrk..', '.kbbrrbbbbk.', '.kbbbrbbbbk.', 'ksbbbbbbbbsk', '.kBBBBBBBBk.', '.kBBBkkBBBk.', '.kkkk..kkkk.']" />
</div>

Color also codes **roles** across a cast. Many games use warm, saturated colors for the player and
allies, and cooler or sickly colors (purple, toxic green) for enemies. Whatever system you choose,
keep it consistent so players learn it without being told.

::: tip 🎮 In real games
Party-based games often give each character a dominant color so you can tell them apart in a crowd
of sprites or in a tiny portrait. Enemies of the same type frequently share a silhouette and differ
only by **palette swap**: the red version is tougher than the blue one. That only works because
color is read so quickly.
:::

## Identity in a few pixels

Ask yourself: **if this character were 8 pixels tall, what would remain?** That leftover is the
character's identity. It is usually:

1. **One silhouette feature**: a hat, ears, a hairstyle, a cape, a weapon.
2. **One dominant color**.
3. **One accent**: the red scarf, a glowing eye, a gold badge.

Design these first, at small size, and make sure they survive in every pose and every view. Then
spend the rest of your pixels on supporting detail. If you later need to shrink the character to an
icon, a minimap marker or a lives counter, you will already know what to keep.

## Front and side views

Games need characters from several angles: front for menus and dialogue, side for platformers,
and four directions for top-down games. The views must clearly be **the same character**. Keep
these consistent between views:

- **Color areas**: the same parts keep the same colors and roughly the same proportions.
- **Height**: the top of the head and the feet line up across views.
- **Signature features**: the accent must be visible in every view, even if it changes shape. A
  scarf seen from the side can flutter behind the character.
- **Outline style**: the same outline color and weight.

<div class="pixel-row">
<PixelArt caption="Front view: symmetric, two eyes, scarf knot in the middle." :colors="{ k: '#1a1423', y: '#ffd166', s: '#d9a066', r: '#c83f49', b: '#3b7dd8', B: '#1f3f6e' }" :rows="['...kkkkkk...', '..kyyyyyyk..', '..kyssssyk..', '..kskssksk..', '..kssssssk..', '..krrrrrrk..', '.kbbrrbbbbk.', '.kbbbrbbbbk.', 'ksbbbbbbbbsk', '.kBBBBBBBBk.', '.kBBBkkBBBk.', '.kkkk..kkkk.']" />
<PixelArt caption="Side view: one eye, hair falls behind, scarf flies back, legs in stride. Same height, same colors." :colors="{ k: '#1a1423', y: '#ffd166', s: '#d9a066', r: '#c83f49', b: '#3b7dd8', B: '#1f3f6e' }" :rows="['...kkkkk....', '..kyyyyyk...', '..kyyssssk..', '..kyssksk...', '...kssssk...', '..krrrrrk...', '.krrkbbbbk..', '....kbbsbk..', '....kbbbbk..', '....kBBBBk..', '...kBk.kBk..', '...kkk.kkkk.']" />
</div>

::: tip 🖌️ Studio tip
Draw all views **side by side on one canvas** (or as frames next to each other in Aseprite,
LibreSprite, Pixelorama or Piskel) and draw a few horizontal guide lines: top of head, eyes, belt,
feet. Everything should line up. The in-browser editor works the same way: make the canvas wider
and keep the views next to each other.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Designing a hero with a signature scarf"
  :colors="{ k: '#1a1423', y: '#ffd166', s: '#d9a066', r: '#c83f49', b: '#3b7dd8', B: '#1f3f6e' }"
  :steps="[
    { label: 'Silhouette', rows: ['...kkkkkk...', '..kkkkkkkk..', '..kkkkkkkk..', '..kkkkkkkk..', '..kkkkkkkk..', '..kkkkkkkk..', '.kkkkkkkkkk.', '.kkkkkkkkkk.', 'kkkkkkkkkkkk', '.kkkkkkkkkk.', '.kkkkkkkkkk.', '.kkkk..kkkk.'], say: 'Start with a compact, square-ish silhouette: a big head on a sturdy body, arms slightly out. Square says dependable, a good base for a hero.' },
    { label: 'Big color areas', rows: ['...kkkkkk...', '..kyyyyyyk..', '..kyssssyk..', '..kssssssk..', '..kssssssk..', '..kbbbbbbk..', '.kbbbbbbbbk.', '.kbbbbbbbbk.', 'kbbbbbbbbbbk', '.kBBBBBBBBk.', '.kBBBkkBBBk.', '.kkkk..kkkk.'], say: 'Block in the big color areas: yellow hair, skin, a blue tunic and deep blue trousers. Blue is the dominant color. This character is now the blue one.' },
    { label: 'Signature accent', rows: ['...kkkkkk...', '..kyyyyyyk..', '..kyssssyk..', '..kssssssk..', '..kssssssk..', '..krrrrrrk..', '.kbbrrbbbbk.', '.kbbbrbbbbk.', 'kbbbbbbbbbbk', '.kBBBBBBBBk.', '.kBBBkkBBBk.', '.kkkk..kkkk.'], say: 'Now the accent: a red scarf wrapped at the neck with one end hanging down. Red against blue is the highest contrast on the sprite, so it becomes the signature.' },
    { label: 'Face', rows: ['...kkkkkk...', '..kyyyyyyk..', '..kyssssyk..', '..kskssksk..', '..kssssssk..', '..krrrrrrk..', '.kbbrrbbbbk.', '.kbbbrbbbbk.', 'kbbbbbbbbbbk', '.kBBBBBBBBk.', '.kBBBkkBBBk.', '.kkkk..kkkk.'], say: 'Two eye pixels, nothing else. At twelve pixels the face only needs to tell us where the character is looking.' },
    { label: 'Hands', rows: ['...kkkkkk...', '..kyyyyyyk..', '..kyssssyk..', '..kskssksk..', '..kssssssk..', '..krrrrrrk..', '.kbbrrbbbbk.', '.kbbbrbbbbk.', 'ksbbbbbbbbsk', '.kBBBBBBBBk.', '.kBBBkkBBBk.', '.kkkk..kkkk.'], say: 'Skin colored hands at the ends of the arms. Notice we did not add a single new color: the design is four colors plus ink and skin.' },
    { label: 'Turn to the side', rows: ['...kkkkk....', '..kyyyyyk...', '..kyyssssk..', '..kyssksk...', '...kssssk...', '..krrrrrk...', '.krrkbbbbk..', '....kbbsbk..', '....kbbbbk..', '....kBBBBk..', '...kBk.kBk..', '...kkk.kkkk.'], say: 'Now the side view on the same canvas. The head top, belt and feet stay on the same rows. Hair falls behind, one eye remains, and the scarf flies backwards so the accent stays visible.' },
    { label: 'Identity check', say: 'Imagine both views at half the size. Yellow hair, blue body, red scarf. If those three survive, the character is recognizable anywhere, from a dialogue portrait to a minimap dot.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="mdoycEGHye0" title="Pixel Art Class - Create More Engaging Character Sprites" author="AdamCYounis" />

## Try it

Design your own character on the canvas below:

1. Pick a **dominant shape** (circle, square or triangle) that matches its personality.
2. Choose **one dominant color**, **one supporting color** and **one accent** from `craft16`.
3. Draw the **front view** on the left, then the **side view** on the right, with the head, belt and
   feet on the same rows.
4. Describe your character in five words using only shape and color ("round green guy with a
   yellow hat"). If you can, the design is working.

<PixelEditor :width="32" :height="16" palette="craft16" id="m06-l03-character" title="Front and side view" />

## Common pitfalls

::: warning Shapes that contradict the role
A villain built from soft circles and pastel colors reads as harmless. Make the dominant shape and
palette agree with the personality, or break the rule only on purpose (a cute but dangerous enemy).
:::

::: warning No dominant color
If four colors cover equal areas, the character has no "name". Let one color clearly dominate.
:::

::: warning Accent too small or hidden
A signature accent that disappears in the side view or the attack pose is not a signature. Make
sure it is visible in every frame.
:::

::: warning Views that drift
Different heights, different colors or a different outline between views make them look like two
characters. Use guide lines across all views.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which shape is most often used to signal a friendly, harmless character?', options: ['Triangle', 'Square', 'Circle', 'Diamond'], answer: 2, explain: 'Round shapes read as soft and safe. Triangles read as dangerous, squares as sturdy.' },
  { q: 'What is a good structure for a character palette?', options: ['Every body part a different hue', 'One dominant color, one or two supporting colors and one accent', 'Only greys', 'As many colors as possible for detail'], answer: 1, explain: 'A dominant color names the character, and a small accent becomes its signature.' },
  { q: 'Your hero has a red scarf as a signature. What should happen in the side view?', options: ['Hide it to save pixels', 'Change it to blue', 'Make it one pixel', 'Keep it visible, for example flowing behind the character'], answer: 3, explain: 'Signature features must survive in every view and pose.' },
  { q: 'Which should stay identical between front and side views?', options: ['The head height, feet line, colors and outline style', 'The number of visible eyes', 'The exact silhouette', 'The position of the arms'], answer: 0, explain: 'Views change shape, but key heights, colors and outline style must match so it reads as one character.' },
]" />

## Key takeaways

- **Shape language**: circles read friendly, squares sturdy, triangles dangerous. Pick a dominant shape that fits the role.
- **Color coding**: one dominant color, one or two supporting colors, one high-contrast **accent**.
- A character's **identity** is what remains at 8 pixels: a silhouette feature, a color and an accent. Design those first.
- Keep **front and side views** consistent in height, colors, outline and signature features.
- Work on **one canvas with guide lines** so every view lines up.
