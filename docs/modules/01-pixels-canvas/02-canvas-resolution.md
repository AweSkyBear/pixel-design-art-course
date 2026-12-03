# Canvas size & resolution

> After this lesson you can choose a canvas size on purpose, explain what 8, 16, 32 and 64 pixels
> can and cannot show, and fit your sprites to the resolution of the game or screen they live on.

## Why it matters

You open a new file and the editor asks: *width? height?* Most beginners type something big, like
256×256, because more pixels feels like more freedom. An hour later the canvas is still mostly
empty, the lines look wobbly, and the sprite is so large that it would fill an entire game screen.

In pixel art the canvas size is not a technical detail you fix later. It is the **first and
biggest design decision** you make. It sets how much detail is possible, how long the piece will
take, how big it will look next to everything else, and even which mistakes are visible. Pick the
size well and half the problems never appear.

## Canvas size is your detail budget

Think of the canvas as a budget. Every pixel you spend on one feature is a pixel you cannot spend
on another. On a 16×16 canvas you have 256 pixels in total, and the outline alone may eat a third
of them. On 64×64 you have 4,096, which is enough for fingers, folds in cloth and texture.

Here is the same mushroom at two sizes. The 8×8 version has room for exactly one idea: *red cap,
pale stem, a spot or two*. The 16×16 version can add a highlight, a shadowed underside and a
rounded cap.

<div class="pixel-row">
<PixelArt caption="8×8: one idea, a red cap on a pale stem." :colors="{ k: '#1a1423', r: '#c83f49', w: '#f4f1e8', a: '#a8a0b8' }" :rows="['..kkkk..', '.krrwrk.', 'krwrrrrk', 'krrrrwrk', '.kkkkkk.', '..kwak..', '..kwak..', '..kkkk..']" />
<PixelArt caption="16×16: room for spots, a shadowed rim and a shaded stem." :colors="{ k: '#1a1423', r: '#c83f49', d: '#7a2e3a', w: '#f4f1e8', a: '#a8a0b8' }" :rows="[
  '................',
  '.....kkkkkk.....',
  '...kkrrrrrrkk...',
  '..krrwwrrrrrrk..',
  '.krrwwwwrrrwwrk.',
  '.krrrwwrrrrwwdk.',
  'krrrrrrrrrrrrddk',
  'krwwrrrrrwrrrddk',
  'kdrwwrrrrrrrdddk',
  '.kkddddddddddkk.',
  '...kkkkkkkkkk...',
  '.....kwwwak.....',
  '.....kwwwak.....',
  '.....kwwwak.....',
  '....kwwwwaak....',
  '....kkkkkkkk....',
]" />
</div>

The trap is trying to fit 16×16 ideas into 8×8. When you squeeze in more detail than the budget
allows, the details collide and turn into a checkerboard of noise:

<div class="pixel-row">
<PixelArt verdict="bad" caption="Too many spots for 8×8: the cap turns into a checkerboard." :colors="{ k: '#1a1423', r: '#c83f49', w: '#f4f1e8', a: '#a8a0b8' }" :rows="['..kkkk..', '.kwrwrk.', 'kwrwrwrk', 'krwrwrwk', '.kkkkkk.', '..kwak..', '..kwak..', '..kkkk..']" />
<PixelArt verdict="good" caption="Two spots on a big red shape: simple, and it reads instantly." :colors="{ k: '#1a1423', r: '#c83f49', w: '#f4f1e8', a: '#a8a0b8' }" :rows="['..kkkk..', '.krrwrk.', 'krwrrrrk', 'krrrrwrk', '.kkkkkk.', '..kwak..', '..kwak..', '..kkkk..']" />
</div>

### What each common size is good for

Sizes are usually powers of two (8, 16, 32, 64) because old hardware stored graphics in blocks of
8 pixels, and because tiles of those sizes line up neatly. You do not *have* to use them, but they
are a good default and most tutorials, tilesets and engines assume them.

| Size | Pixels | What fits | Typical use |
| --- | --- | --- | --- |
| **8×8** | 64 | A symbol: one shape, one or two colors of detail | Tiny icons, bullets, particles, font glyphs, minimal characters |
| **16×16** | 256 | A clear object or a simple character with eyes and a pose | Items, tiles, classic top-down heroes, UI icons |
| **32×32** | 1,024 | Faces with expressions, clothing, simple shading on forms | Detailed characters, enemies, portraits of objects |
| **64×64** | 4,096 | Hands, folds, textures, several materials | Bosses, portraits, large props, splash art |

::: tip 🖌️ Studio tip
Start learning at **16×16**. It is small enough to finish in one sitting and large enough to show
real decisions. Most of this course uses 16×16 and 32×32 for exactly that reason. Move to 64×64
when your 16×16 and 32×32 work feels clean.
:::

Notice how fast the budget grows: every time you double the width, you get **four times** the
pixels to fill, and roughly four times the work. A 64×64 sprite is not "a bit bigger" than a 32×32
one, it is a different kind of project.

## Sprite size vs. game resolution

A sprite never lives alone. It sits on a screen, next to other sprites, and the size of that screen
in pixels decides how big your sprite *looks*.

Modern pixel-art games usually draw everything on a small **internal resolution** (also called the
*native* or *base* resolution) and then scale the whole picture up to fill the monitor. A popular
choice is 320×180, which is exactly one sixth of a 1920×1080 screen. On that screen a 16×16 hero
is about one eleventh of the screen height: big enough to read, small enough to leave room for the
world around it.

| Internal resolution | Scale to fill 1920×1080 | Feel |
| --- | --- | --- |
| 320×180 | ×6 | Chunky, very retro, small sprites read as big |
| 384×216 | ×5 | Slightly roomier |
| 480×270 | ×4 | Comfortable for 16–32 px characters |
| 640×360 | ×3 | Detailed, room for 32–48 px characters |

All of these share the 16:9 shape of a modern screen and divide 1920×1080 by a **whole number**,
which keeps every pixel the same size (you will see why in the [next lesson](/modules/01-pixels-canvas/03-scaling-display)).

Below are two tiny 32×18 "screens", the same 16:9 shape scaled way down. In the first, the hero is
7 pixels tall and you can see the tree and the coin waiting ahead. In the second, the hero was drawn
too large for the screen and the game has no room to show anything.

<div class="pixel-row">
<PixelArt verdict="good" caption="Hero sized for the screen: room to see the world." :colors="{ k: '#1a1423', s: '#7fd1e8', l: '#a7d468', g: '#4d9b54', n: '#2e5c4b', t: '#d9a066', c: '#3b7dd8', b: '#1f3f6e', y: '#ffd166', d: '#7a2e3a' }" :rows="[
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'ssssssssssssssssssssssssssssssss',
  'sssssssssssssssssssssssgggssssss',
  'ssssssskkkssssssssssssggglgsssss',
  'ssssssktttksssssssssssglgggsssss',
  'ssssssktktksssssssssssggggnsssss',
  'ssssssskcksssssyyssssssgnnssssss',
  'sssssskccckssssyysssssssdsssssss',
  'ssssssskbkssssssssssssssdsssssss',
  'ssssssskskssssssssssssssdsssssss',
  'llllllllllllllllllllllllllllllll',
  'gggggggggggggggggggggggggggggggg',
  'ggngggggggggggnggggggggggggngggg',
]" />
<PixelArt verdict="bad" caption="Hero drawn too big: it fills most of the screen height, no room to see what is ahead." :colors="{ k: '#1a1423', s: '#7fd1e8', l: '#a7d468', g: '#4d9b54', n: '#2e5c4b', t: '#d9a066', c: '#3b7dd8', b: '#1f3f6e', y: '#ffd166', d: '#7a2e3a' }" :rows="[
  'ssssssssssssssssssssssssssssssss',
  'ssssskkkkkksssssssssssssssssssss',
  'ssssskkkkkksssssssssssssssssssss',
  'ssskkttttttkksssssssssssssssssss',
  'ssskkttttttkksssssssssssssssssss',
  'ssskkttkkttkksssssssssssssssssss',
  'ssskkttkkttkksssssssssssssssssss',
  'ssssskkcckkssssssssssssgggssssss',
  'ssssskkcckksssssssssssggglgsssss',
  'ssskkcccccckksssssssssglgggsssss',
  'ssskkcccccckksssssssssggggnsssss',
  'ssssskkbbkkssssyyssssssgnnssssss',
  'ssssskkbbkkssssyysssssssdsssssss',
  'ssssskksskksssssssssssssdsssssss',
  'ssssskksskksssssssssssssdsssssss',
  'llllllllllllllllllllllllllllllll',
  'gggggggggggggggggggggggggggggggg',
  'ggngggggggggggnggggggggggggngggg',
]" />
</div>

::: tip 🎮 In real games
Many games pick the internal resolution *first* and then size every sprite against it: a common
rule of thumb is that the main character should be somewhere between one tenth and one sixth of
the screen height. Platformers with fast movement often use smaller heroes so the player can see
farther ahead; slow, cozy games can afford bigger, more expressive characters.
:::

### Keep one scale for the whole world

Once you have chosen a scale, stick to it. If your hero is 16 pixels tall, a door should be a bit
taller than 16, a coin much smaller, a tree bigger. When one sprite is drawn at a different level
of detail than its neighbors, it looks pasted in from another game. This is about **pixel density**:
every object in a scene should be drawn with pixels of the same size and a similar amount of
detail per real-world size.

## Aspect ratio and square pixels

Two different "shapes" matter:

* **Screen aspect ratio**: the width-to-height shape of the whole picture. Modern monitors and
  phones in landscape are mostly 16:9, which is why 320×180, 480×270 and 640×360 are so common.
  Older TVs were 4:3 (for example 320×240).
* **Pixel aspect ratio**: the shape of *one* pixel. Today pixels should be **square** (1:1). Some
  old systems had slightly rectangular pixels, but for new work you should always draw and display
  with square pixels.

If a display or a careless export stretches your image to fill a screen of a different shape, every
pixel becomes a rectangle. Circles turn into eggs and your carefully even steps become uneven:

<div class="pixel-row">
<PixelArt verdict="good" caption="Square pixels: a round coin stays round." :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b' }" :rows="['..kkkk..', '.kyyyyk.', 'kyyyyyok', 'kyyyyyok', 'kyyyyyok', 'kyyyyook', '.kyoook.', '..kkkk..']" />
<PixelArt verdict="bad" caption="Stretched to a wider screen: every pixel is twice as wide and the coin is an oval." :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b' }" :rows="['....kkkkkkkk....', '..kkyyyyyyyykk..', 'kkyyyyyyyyyyookk', 'kkyyyyyyyyyyookk', 'kkyyyyyyyyyyookk', 'kkyyyyyyyyooookk', '..kkyyooooookk..', '....kkkkkkkk....']" />
</div>

The fix is simple: choose an internal resolution with the same aspect ratio as the target screen,
and when it does not match, add bars (letterboxing) instead of stretching.

## Choosing a size: a quick checklist

Before you draw a single pixel, answer these in order:

1. **Where will it be seen?** A game with a known internal resolution, a social media avatar, a
   print, a sticker? The destination sets the scale.
2. **What is the smallest detail that must read?** If the character needs a visible expression, 8×8
   is too small. If it is a coin, 32×32 is wasted effort.
3. **What sits next to it?** Match the scale of the neighbors (tiles, other characters, UI).
4. **How much time do you have?** Every doubling of width roughly quadruples the work.
5. **Does the subject have a shape?** Canvases do not have to be square. A tall lamp post can be
   8×24, a wide treasure chest 24×16.

::: tip 🖌️ Studio tip
In Aseprite, LibreSprite and Pixelorama you set the size in *File → New*; in Piskel it is under
*Resize* on the right panel. If you change your mind, use **canvas size** (adds or removes empty
space) rather than **image resize/scale** (which squashes your pixels). The in-browser
`PixelEditor` on this site has fixed sizes per exercise, chosen for you.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Budgeting pixels on a 16×16 character"
  :colors="{ k: '#1a1423', a: '#a8a0b8', t: '#d9a066', o: '#f08a4b', d: '#7a2e3a', r: '#c83f49', c: '#3b7dd8', b: '#1f3f6e', p: '#3d2b4a' }"
  :steps="[
    { label: 'Empty 16 by 16', rows: ['................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................'], say: 'A sixteen by sixteen canvas holds two hundred and fifty six pixels. Before drawing, we decide how to spend them.' },
    { label: 'Floor line', rows: ['................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', 'aaaaaaaaaaaaaaaa'], say: 'The bottom row is the floor. That leaves fifteen rows for the character. We plan six rows for the head, five for the body and three for the legs, with one empty row on top.' },
    { label: 'Head: six rows', rows: ['................', '.....kkkkkk.....', '....k......k....', '....k......k....', '....k......k....', '....k......k....', '.....kkkkkk.....', '................', '................', '................', '................', '................', '................', '................', '................', 'aaaaaaaaaaaaaaaa'], say: 'The head gets a big share, almost half the height. At this size the face is what people read first, so it deserves the pixels.' },
    { label: 'Body: five rows', rows: ['................', '.....kkkkkk.....', '....k......k....', '....k......k....', '....k......k....', '....k......k....', '.....kkkkkk.....', '...k........k...', '..k..........k..', '..k..........k..', '...k........k...', '...k........k...', '................', '................', '................', 'aaaaaaaaaaaaaaaa'], say: 'The body is a simple block, slightly wider than the head at the shoulders so the arms have room.' },
    { label: 'Legs: three rows', rows: ['................', '.....kkkkkk.....', '....k......k....', '....k......k....', '....k......k....', '....k......k....', '.....kkkkkk.....', '...k........k...', '..k..........k..', '..k..........k..', '...k........k...', '...k........k...', '...k...kk...k...', '...k...kk...k...', '...kkkk..kkkk...', 'aaaaaaaaaaaaaaaa'], say: 'Three rows of legs and a two pixel gap between them. Short legs are normal at sixteen pixels; they make the character look sturdy and leave pixels for the face.' },
    { label: 'Flat colors', rows: ['................', '.....kkkkkk.....', '....kddddddk....', '....kttttttk....', '....kttttttk....', '....kttttttk....', '.....kkkkkk.....', '...kcccccccck...', '..kcccccccccck..', '..ktcccccccctk..', '...kbbbbbbbbk...', '...kbbbbbbbbk...', '...kbbbkkbbbk...', '...kbbbkkbbbk...', '...kkkk..kkkk...', 'aaaaaaaaaaaaaaaa'], say: 'Each part gets one flat color: hair, skin, shirt, trousers. Two skin pixels at the sides of the shirt become hands.' },
    { label: 'Eyes', rows: ['................', '.....kkkkkk.....', '....kddddddk....', '....kttttttk....', '....ktkttktk....', '....kttttttk....', '.....kkkkkk.....', '...kcccccccck...', '..kcccccccccck..', '..ktcccccccctk..', '...kbbbbbbbbk...', '...kbbbbbbbbk...', '...kbbbkkbbbk...', '...kbbbkkbbbk...', '...kkkk..kkkk...', 'aaaaaaaaaaaaaaaa'], say: 'Two single pixels for eyes. At this size an eye is one pixel, and that is enough. This is the detail budget at work.' },
    { label: 'One shade each', rows: ['................', '.....kkkkkk.....', '....krdddddk....', '....kttttttk....', '....ktkttktk....', '....ktttttok....', '.....kkkkkk.....', '...kcccccccbk...', '..kcccccccccbk..', '..ktcccccccbtk..', '...kbbbbbbbpk...', '...kbbbbbbbpk...', '...kbbbkkbbpk...', '...kbbbkkbbpk...', '...kkkk..kkkk...', 'aaaaaaaaaaaaaaaa'], say: 'A single column of darker color on the right side of each part, and one lighter pixel in the hair. With light from the left, the right side falls into shadow.' },
    { label: 'Judge at 1x', say: 'Now look at the small preview. Every row was planned, nothing is wasted, and the character still reads at its real size. That is what choosing a size on purpose looks like.' },
  ]"
/>

## Try it

Plan your own 16×16 character before drawing it. First draw only the floor line and three short
marks on the left edge to split the height into head, body and legs. Then try two versions: one
with a big head (six or seven rows) and one with a small head (four rows). Which one reads better
at 1×? Your work is saved in this browser.

<PixelEditor :width="16" :height="16" palette="craft16" id="m01-l02-budget" title="Budget a 16×16 character" />

## Common pitfalls

::: warning Starting too big
A 128×128 canvas feels free but asks for 16,384 decisions. Beginners usually end up with thin,
wobbly lines lost in empty space. Start at 16×16 or 32×32 and earn the bigger canvases.
:::

::: warning Mixing detail levels in one scene
A 64×64 hero standing on 16×16 tiles drawn with a quarter of the detail looks like a sticker.
Choose one scale and one level of detail for everything that appears together.
:::

::: warning Resizing instead of extending
If the sprite does not fit, enlarge the **canvas**, do not scale the **image**. Scaling squashes or
blurs your pixels (more on that in the next lesson).
:::

::: warning Ignoring the destination
An icon for a 24×24 toolbar should be drawn at 24×24, not drawn at 32×32 and shrunk. Find out the
final size first, then draw at exactly that size.
:::

## Quiz

<Quiz :questions="[
  { q: 'You double a canvas from 16×16 to 32×32. Roughly how many more pixels must you fill?', options: ['Twice as many', 'Four times as many', 'The same number, just bigger', 'Eight times as many'], answer: 1, explain: '32×32 is 1,024 pixels; 16×16 is 256. Doubling the width and the height multiplies the area by four.' },
  { q: 'A game renders at 320×180 and is shown on a 1920×1080 monitor. What is the scale?', options: ['×4', '×5', '×3', '×6'], answer: 3, explain: '1920 ÷ 320 = 6 and 1080 ÷ 180 = 6. A whole-number scale keeps every pixel the same size.' },
  { q: 'Which subject is the best fit for an 8×8 canvas?', options: ['A small coin or a heart icon', 'A character portrait with a readable expression', 'A treasure chest with wood grain and metal rivets', 'A dragon boss'], answer: 0, explain: '8×8 has room for one simple shape and a little color. Expressions, textures and bosses need far more pixels.' },
  { q: 'Your 16×16 sprite needs a few more pixels of space. What should you do?', options: ['Scale the image to 120%', 'Enlarge the canvas and keep the pixels unchanged', 'Draw it at 64×64 and shrink it', 'Stretch it horizontally to fill the space'], answer: 1, explain: 'Changing the canvas size adds empty space around the art. Scaling the image would distort or blur the pixels.' },
  { q: 'Why should pixels be displayed square?', options: ['Rectangular pixels are illegal in game engines', 'Square pixels use less memory', 'Stretched pixels distort shapes: circles become ovals and even steps become uneven', 'It only matters for black-and-white art'], answer: 2, explain: 'If the pixel aspect ratio is not 1:1, every shape you drew is distorted when displayed.' },
]" />

## Key takeaways

- Canvas size is a **detail budget**: decide it first, and design to what it can actually show.
- **8×8** holds a symbol, **16×16** an object or simple character, **32×32** expression and
  simple shading, **64×64** fine detail. Doubling the width means **four times** the work.
- Sprites are sized against the game's **internal resolution** (such as 320×180 or 640×360), which
  is scaled up by a whole number to the screen.
- Keep **one scale and one level of detail** for everything in the same scene.
- Use a screen **aspect ratio** that matches the target and always keep pixels **square**.
- Need more room? Enlarge the **canvas**, never scale the **image**.
