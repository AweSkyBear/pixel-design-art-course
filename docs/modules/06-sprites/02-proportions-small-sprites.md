# Proportions at 8, 16 & 32 px

> After this lesson you can choose head-to-body proportions that fit your sprite size, decide
> between chibi and realistic styles, and know which details will survive at 8, 16 and 32 pixels.

## Why it matters

Draw a person with "correct" proportions (a head about one-seventh of the body) on a 16-pixel-tall
canvas, and the head is just over two pixels tall. There is no room for eyes, no room for
expression, nothing to recognize. The character is a stick with a dot on top.

This is why so many small game characters have big heads and short bodies. It is not just a cute
style; it is a **readability decision**. At small sizes the head and face carry most of the
personality, so they get most of the pixels. Learning how proportions shift with canvas size lets
you pick the right style on purpose instead of fighting the grid.

## Heads, bodies and pixel budgets

Artists measure proportions in **heads**: how many head-heights tall is the whole figure? Real
adults are about 7 to 8 heads tall. Cartoon and game characters are often 2 to 4. In pixel art the
canvas size pushes you strongly in one direction:

| Sprite height | Typical proportion | Head height | What the face can hold |
| --- | --- | --- | --- |
| 8 px | 1 to 2 heads (head ≈ half) | 3–4 px | Two 1-px eyes, maybe hair color |
| 16 px | 2 to 2.5 heads (chibi) | 6–8 px | Eyes, a hint of mouth, hairstyle |
| 32 px | 2.5 to 4 heads | 8–12 px | Eyes with whites, eyebrows, mouth shapes, accessories |
| 48 px and up | 4 to 7 heads | 8–12 px | Realistic anatomy becomes possible |

<div class="pixel-row">
<PixelArt caption="8×8: head and body share the space half and half. Two pixels are the eyes." :colors="{ D: '#7a2e3a', s: '#d9a066', k: '#1a1423', b: '#3b7dd8' }" :rows="['..DDDD..', '.DDDDDD.', '.DksskD.', '..ssss..', '.bbbbbb.', 'sbbbbbbs', '..b..b..', '..k..k..']" />
<PixelArt caption="16×16 chibi: the head is about half the height, so eyes, hair and face shape all fit." :colors="{ k: '#1a1423', D: '#7a2e3a', s: '#d9a066', b: '#3b7dd8', B: '#1f3f6e', y: '#ffd166' }" :rows="['.....kkkkkk.....', '....kDDDDDDk....', '...kDDDDDDDDk...', '...kDsssssDDk...', '...kssksskssk...', '...kssssssssk...', '....kssssssk....', '.....kkkkkk.....', '....kbbbbbbk....', '...kbbbybbbbk...', '...kbbbbbbbbk...', '...ksbbbbbbsk...', '....kBBBBBBk....', '....kBBkkBBk....', '....kBk..kBk....', '....kkk..kkk....']" />
<PixelArt caption="12×24, about 5 heads: arms, legs and shoulders read, but the face is down to one eye pixel." :colors="{ k: '#1a1423', D: '#7a2e3a', s: '#d9a066', b: '#3b7dd8', B: '#1f3f6e', y: '#ffd166', p: '#3d2b4a' }" :rows="['....kkkk....', '...kDDDDk...', '...kDssDk...', '...kskssk...', '....kssk....', '.....ss.....', '..kkbbbbkk..', '.kbbbbbbbbk.', '.kbbbybbbbk.', '.kbkbbbbkbk.', '.kbkbbbbkbk.', '.kbkbbbbkbk.', '.kskBBBBksk.', '.kkkBBBBkkk.', '...kBBBBk...', '...kBBBBk...', '...kBkkBk...', '...kBkkBk...', '...kBkkBk...', '...kBkkBk...', '...kBkkBk...', '...kpkkpk...', '..kppkkppk..', '..kkkkkkkk..']" />
</div>

Notice the trade: the taller figure gains limbs and posture but loses the face. The chibi gains a
face but its arms and legs become stubs. Neither is better; they say different things. Chibi says
"cute, expressive, readable at a glance". Taller proportions say "grounded, athletic, serious".

::: tip 🔍 Zoom out
Look at the three figures at 1× in their corner previews. Which one would you recognize as "the
same character" across a busy game screen? At small sizes, the big-headed one usually wins.
:::

## Chibi vs realistic

**Chibi** (or "super-deformed") proportions use a huge head, short body and tiny limbs. They are
the default for 16×16 and many 32×32 characters because:

- The face is big enough for **expressions**, which make characters likable.
- Short limbs need **fewer animation frames** to read; a two-frame walk works.
- The silhouette stays **compact**, which fits tile grids neatly.

**Realistic** (or "heroic") proportions use a smaller head and longer limbs. Use them when:

- The sprite is **tall enough** (roughly 48 pixels or more) to keep a readable face.
- **Movement** matters more than expression: fighting games, platformers with acrobatics.
- The tone is serious, and the art direction calls for it.

Most games sit in between: 2.5 to 4 heads, a slightly enlarged head, hands and feet. Enlarging
**hands, feet and weapons** is a common trick at every size, because those are what the player
needs to track during action.

::: tip 🎮 In real games
Compare the hero of a top-down adventure with the fighters in a side-view fighting game. The
adventure hero is often 2 to 3 heads tall so its face and direction read on a small map tile. The
fighters are often 5 to 7 heads tall and fill a large part of the screen. The canvas size and the
camera decide the proportions as much as the style does.
:::

## What details survive

At every size, ask one question for each detail: **is it still readable at 1×?** A one-pixel
nostril, a two-pixel earring or a one-pixel eyebrow often reads as noise, not information. The
rule: **fewer, bigger details**. Pick the two or three that carry the character and drop the rest.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Too many tiny details: strands, brows, eye whites, nose, mouth corners and stubble. At 1× it is noise." :colors="{ k: '#1a1423', D: '#7a2e3a', s: '#d9a066', w: '#f4f1e8' }" :rows="['..kkkkkk..', '.kDDDDDDk.', 'kDsDsDsDDk', 'kskksskksk', 'kswksswksk', 'kssssDsssk', 'kssDkkDssk', 'kssDsDsssk', '.kssssssk.', '..kkkkkk..']" />
<PixelArt verdict="good" caption="Fewer, bigger details: solid hair shape, two-pixel-tall eyes, one small mouth. Reads instantly." :colors="{ k: '#1a1423', D: '#7a2e3a', s: '#d9a066' }" :rows="['..kkkkkk..', '.kDDDDDDk.', 'kDDDDDDDDk', 'kDssssssDk', 'kssksskssk', 'kssksskssk', 'kssssssssk', 'ksssDDsssk', '.kssssssk.', '..kkkkkk..']" />
</div>

What tends to survive at each size:

- **8 px:** overall color blocks (hair, shirt, pants), eye position, maybe a hat. Nothing else.
- **16 px:** eyes (1×1 or 1×2), hair shape, one accessory (scarf, hat, weapon), a belt line.
- **32 px:** eye whites and pupils, eyebrows as small clusters, mouth shapes, hands with a hint of
  fingers, folds in clothing, a pattern on a cape.

Details that almost never survive at sprite scale: nostrils, eyelashes, individual fingers below
32 px, textures smaller than 2 pixels, text on clothing.

::: tip 🖌️ Studio tip
Before drawing a character, make **proportion boxes**: in Aseprite, LibreSprite or Pixelorama add
a guide layer with two rectangles, one for the head and one for the body, in a light color. In the
in-browser editor, draw the boxes in a pale color you will paint over. Moving one box edge by a
pixel is much faster than redrawing a finished head.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Building a 16 by 16 chibi from proportion boxes"
  :colors="{ k: '#1a1423', D: '#7a2e3a', s: '#d9a066', b: '#3b7dd8', B: '#1f3f6e', y: '#ffd166', g: '#a8a0b8', u: '#6b4e71' }"
  :steps="[
    { label: 'Proportion boxes', rows: ['...gggggggggg...', '...gggggggggg...', '...gggggggggg...', '...gggggggggg...', '...gggggggggg...', '...gggggggggg...', '...gggggggggg...', '...gggggggggg...', '....uuuuuuuu....', '....uuuuuuuu....', '....uuuuuuuu....', '....uuuuuuuu....', '....uuuuuuuu....', '....uuuuuuuu....', '....uuuuuuuu....', '....uuuuuuuu....'], say: 'Start with two boxes. The head gets the top eight rows, ten pixels wide. The body gets the bottom eight rows, a little narrower. Half and half: a classic chibi.' },
    { label: 'Head shape', rows: ['.....kkkkkk.....', '....kDDDDDDk....', '...kDDDDDDDDk...', '...kDsssssDDk...', '...kssssssssk...', '...kssssssssk...', '....kssssssk....', '.....kkkkkk.....', '....uuuuuuuu....', '....uuuuuuuu....', '....uuuuuuuu....', '....uuuuuuuu....', '....uuuuuuuu....', '....uuuuuuuu....', '....uuuuuuuu....', '....uuuuuuuu....'], say: 'Draw the head inside its box: a rounded outline, a solid cap of hair with a side part, and skin. No face yet. The hair is one cluster, not strands.' },
    { label: 'Body shape', rows: ['.....kkkkkk.....', '....kDDDDDDk....', '...kDDDDDDDDk...', '...kDsssssDDk...', '...kssssssssk...', '...kssssssssk...', '....kssssssk....', '.....kkkkkk.....', '....kbbbbbbk....', '...kbbbbbbbbk...', '...kbbbbbbbbk...', '...kbbbbbbbbk...', '....kBBBBBBk....', '....kBBkkBBk....', '....kBk..kBk....', '....kkk..kkk....'], say: 'Now the body: a blue tunic slightly wider at the arms, short deep blue legs, and boots. Legs are only two rows long. That is fine; stubby legs are part of the style.' },
    { label: 'Two eye pixels', rows: ['.....kkkkkk.....', '....kDDDDDDk....', '...kDDDDDDDDk...', '...kDsssssDDk...', '...kssksskssk...', '...kssssssssk...', '....kssssssk....', '.....kkkkkk.....', '....kbbbbbbk....', '...kbbbbbbbbk...', '...kbbbbbbbbk...', '...kbbbbbbbbk...', '....kBBBBBBk....', '....kBBkkBBk....', '....kBk..kBk....', '....kkk..kkk....'], say: 'Two single dark pixels become the eyes. They sit low in the head, which reads younger and cuter. Try moving them up one row in your own version and see how the character ages.' },
    { label: 'Hands and buckle', rows: ['.....kkkkkk.....', '....kDDDDDDk....', '...kDDDDDDDDk...', '...kDsssssDDk...', '...kssksskssk...', '...kssssssssk...', '....kssssssk....', '.....kkkkkk.....', '....kbbbbbbk....', '...kbbbybbbbk...', '...kbbbbbbbbk...', '...ksbbbbbbsk...', '....kBBBBBBk....', '....kBBkkBBk....', '....kBk..kBk....', '....kkk..kkk....'], say: 'Add skin-colored hands at the ends of the arms and a single yellow pixel as a buckle or badge. Small accents like this are what survive at sixteen pixels.' },
    { label: 'Count the face', mark: [[6, 4], [9, 4]], say: 'The whole face is two pixels. Everything else that makes this character, the hair shape, the big head, the colors, is carried by clusters and proportions, not by detail.' },
    { label: 'Judge at 1x', say: 'Check the small preview. At one times size you can still see the hair, the eyes, the tunic and the legs. That is the goal at sixteen pixels: a few big, clear ideas.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="6Vu5tylaw10" title="Pixel Art Class - Character Sprite Details" author="AdamCYounis" />

Watch for which details the artist keeps and which ones are simplified away at small sizes.

## Try it

Draw the **same character three times** on the canvas below: at 8 pixels tall, at 16 pixels tall
(chibi) and at about 24 pixels tall (taller proportions). Use proportion boxes first. Then compare
them at 1×:

- Which details survived in all three?
- Which version is easiest to recognize from a distance?

<PixelEditor :width="40" :height="24" palette="craft16" id="m06-l02-proportions" title="One character, three sizes" />

## Common pitfalls

::: warning Realistic proportions on a tiny canvas
A 7-head figure at 16 pixels leaves a 2-pixel head. Enlarge the head until the face can do its job.
:::

::: warning Shrinking a big drawing
Scaling a 64-pixel character down to 16 pixels keeps the wrong proportions and blurs every detail.
Redraw at the target size with proportions chosen for that size.
:::

::: warning Details that are smaller than a cluster
One-pixel nostrils, eyelashes and stubble turn into noise. If a detail is not readable at 1×, drop
it or make it bigger.
:::

::: warning Inconsistent proportions in a cast
If the hero is 2 heads tall and the shopkeeper is 6, they will look like they come from different
games. Pick a proportion system for the whole cast (bosses and giants can be the exception).
:::

## Quiz

<Quiz :questions="[
  { q: 'Why do many 16-pixel characters have very large heads?', options: ['Old hardware could only draw circles', 'Big heads are always more realistic', 'The face carries most of the personality, and a big head leaves room for it', 'It makes walking animations longer'], answer: 2, explain: 'At small sizes, a bigger head is the only way to fit readable eyes and expression.' },
  { q: 'At 8 pixels tall, what can a character face realistically show?', options: ['Eye whites, eyebrows and a mouth', 'Two eye pixels and a hair color', 'Nostrils and eyelashes', 'A full expression with teeth'], answer: 1, explain: 'At 8 px you have color blocks and eye placement; anything more becomes noise.' },
  { q: 'When are taller, realistic proportions a good choice?', options: ['When the sprite is tall enough to keep a readable face and movement matters', 'Always at 16×16', 'When you want the cutest possible style', 'When you have only 4 colors'], answer: 0, explain: 'Realistic proportions need height; they shine when movement and posture matter most.' },
  { q: 'Which detail is least likely to survive on a 16-pixel character?', options: ['A colored scarf', 'A distinct hairstyle shape', 'Eyes', 'Individual fingers'], answer: 3, explain: 'Fingers need far more pixels. Scarves, hair shapes and eyes are big, readable ideas.' },
]" />

## Key takeaways

- Proportions are measured in **heads**; small sprites need **fewer, bigger heads** to stay readable.
- **8 px:** about half head. **16 px:** chibi, 2 to 2.5 heads. **32 px:** 2.5 to 4 heads. Realistic proportions need roughly **48 px** or more.
- **Chibi** favors expression and simple animation; **realistic** favors posture and movement.
- Keep **fewer, bigger details**: if it does not read at 1×, drop it or enlarge it.
- Plan with **proportion boxes**, and keep one proportion system across a cast.
