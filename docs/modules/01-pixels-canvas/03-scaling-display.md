# Scaling & displaying pixel art

> After this lesson you can show pixel art big and crisp: scale it by whole numbers with
> nearest-neighbor, spot and avoid mixed pixel sizes, and redraw a rotated sprite by hand instead of
> letting a tool wreck it.

## Why it matters

You finish a lovely 16×16 sprite, upload it, and it shows up as a fuzzy smudge. Or it looks sharp,
but some pixels are fat and others thin, like a mosaic laid by someone in a hurry. Or you rotate
your sword 45° with the transform tool and it suddenly looks chewed.

None of these are drawing problems. They are **display** problems, and they can ruin good art. Pixel
art is drawn tiny and almost always shown scaled up, so you need to know how scaling works and which
settings keep every pixel crisp and equal. The rules are few and easy, and once you know them you
will notice broken scaling everywhere.

## Your art is tiny, so it gets scaled

A 16×16 sprite at its true size is about the size of a fingernail on a phone screen. To show it,
games, websites and social apps **scale it up**. The good news: scaling up pixel art can be
perfect. Each source pixel simply becomes a bigger square block of identical pixels:

| Scale | 16×16 sprite becomes | Each pixel becomes |
| --- | --- | --- |
| ×1 | 16×16 | 1×1 |
| ×2 | 32×32 | 2×2 block |
| ×4 | 64×64 | 4×4 block |
| ×8 | 128×128 | 8×8 block |

There are two ways this can go wrong: scaling by a number that is **not whole**, and scaling with a
**smoothing filter**. Let us look at both.

## Integer scaling: whole numbers only

When you scale by a whole number (an *integer*: ×2, ×3, ×4…), every pixel becomes a block of exactly
the same size. When you scale by a fraction such as ×1.5, a screen cannot draw half a pixel, so some
pixels become 2 wide and others 1 wide. The picture is no longer made of equal squares, and the
face below gets lopsided: one eye is fatter than the other, the outline is thick on one side and
thin on the other.

<div class="pixel-row">
<PixelArt caption="Original 8×8 face." :colors="{ k: '#1a1423', y: '#ffd166' }" :rows="['..kkkk..', '.kyyyyk.', 'kyykykyk', 'kyyyyyyk', 'kyyyyyyk', 'kykyykyk', '.kykkyk.', '..kkkk..']" />
<PixelArt verdict="good" caption="×2: every pixel is a 2×2 block. Identical shapes, just bigger." :colors="{ k: '#1a1423', y: '#ffd166' }" :rows="['....kkkkkkkk....', '....kkkkkkkk....', '..kkyyyyyyyykk..', '..kkyyyyyyyykk..', 'kkyyyykkyykkyykk', 'kkyyyykkyykkyykk', 'kkyyyyyyyyyyyykk', 'kkyyyyyyyyyyyykk', 'kkyyyyyyyyyyyykk', 'kkyyyyyyyyyyyykk', 'kkyykkyyyykkyykk', 'kkyykkyyyykkyykk', '..kkyykkkkyykk..', '..kkyykkkkyykk..', '....kkkkkkkk....', '....kkkkkkkk....']" />
<PixelArt verdict="bad" caption="×1.5: some pixels are doubled, some are not. The face is lopsided." :colors="{ k: '#1a1423', y: '#ffd166' }" :rows="['...kkkkkk...', '...kkkkkk...', '..kyyyyyykk.', 'kkyyykyykyyk', 'kkyyykyykyyk', 'kkyyyyyyyyyk', 'kkyyyyyyyyyk', 'kkyyyyyyyyyk', 'kkykkyyykyyk', '..kyykkkykk.', '..kyykkkykk.', '...kkkkkk...']" />
</div>

This is why game resolutions like 320×180 are chosen to divide the screen evenly (×6 on 1920×1080).
When the window size does not divide evenly, good games scale by the **largest whole number that
fits** and fill the leftover space with a border, instead of stretching to a fractional scale.

::: tip 🔍 Zoom out
Fractional scaling is easiest to spot on **outlines** and **eyes**. Look at a one-pixel outline:
if it is thick in one place and thin in another, the image was scaled by a fraction somewhere.
:::

## Nearest-neighbor vs. smoothing

Every program that resizes an image has to decide what color each new pixel should be. The two
methods you will meet everywhere are:

* **Nearest-neighbor** (also called *nearest*, *point* or *pixelated*): each new pixel copies the
  closest original pixel. No new colors are invented. This is what you want for pixel art.
* **Bilinear** or **bicubic** (*smooth*, *linear*, *automatic*): each new pixel is a blend of the
  nearby originals. Great for photos, terrible for pixel art, because it invents dozens of
  in-between colors and blurs every edge.

Here is the same 9×8 heart scaled ×2 both ways. The nearest-neighbor version uses the same four
colors as the original. The smoothed version uses over thirty, and none of them were your choice:

<div class="pixel-row">
<PixelArt verdict="good" caption="Nearest-neighbor ×2: same colors, crisp edges." :colors="{ k: '#1a1423', r: '#c83f49', d: '#7a2e3a', w: '#f4f1e8', b: '#f4f1e8' }" :rows="['bbkkkkbbbbbbkkkkbb', 'bbkkkkbbbbbbkkkkbb', 'kkwwrrkkbbkkrrrrkk', 'kkwwrrkkbbkkrrrrkk', 'kkwwrrrrkkrrrrddkk', 'kkwwrrrrkkrrrrddkk', 'kkrrrrrrrrrrrrddkk', 'kkrrrrrrrrrrrrddkk', 'bbkkrrrrrrrrddkkbb', 'bbkkrrrrrrrrddkkbb', 'bbbbkkrrrrddkkbbbb', 'bbbbkkrrrrddkkbbbb', 'bbbbbbkkddkkbbbbbb', 'bbbbbbkkddkkbbbbbb', 'bbbbbbbbkkbbbbbbbb', 'bbbbbbbbkkbbbbbbbb']" />
<PixelArt verdict="bad" caption="Bilinear ×2: blurry edges and dozens of muddy in-between colors." :colors="{ a: '#f0f0f0', b: '#c0c0c0', c: '#484860', d: '#181818', e: '#a8a8a8', f: '#606078', g: '#484848', h: '#483030', i: '#604848', j: '#a89090', m: '#f0d8d8', n: '#481830', o: '#c09090', p: '#a86060', q: '#903048', s: '#787878', t: '#a83048', u: '#f0c0c0', v: '#d86078', x: '#603030', y: '#c04848', z: '#c03048', A: '#783030', B: '#301830', C: '#d8a8a8', D: '#d86060', E: '#603048', F: '#909090', G: '#601830' }" :rows="['abcddcbaaaabcddcba', 'befghijbmmbjinnijb', 'cfeopqisbbsiqttqic', 'dcbuvtxijjixtyzqnd', 'dcbuvytqiiqtyztABd', 'dgoCDyytxxtyyzqxBd', 'dhpDyyyyttyyyzqxBd', 'ciqtyyyyyyyyztAEic', 'bjixtyyyyyyztAniFb', 'absiqtyyyyztAEisba', 'ambjixtyyztAniFbma', 'aaabsiqtttAEisbaaa', 'aaambjiGAAniFbmaaa', 'aaaaabsiEEisbaaaaa', 'aaaaambFiiFbmaaaaa', 'aaaaaaabccbaaaaaaa']" />
</div>

Smoothing is often **on by default**, so you have to switch it off in each place your art passes
through:

| Where | Setting to look for |
| --- | --- |
| Aseprite / LibreSprite export | *Export → Resize* (or *Scale*) 200%, 400%… (always nearest) |
| Pixelorama export | *Export → Resize*, interpolation **Nearest** |
| Piskel export | *Export → Scale* slider, then download |
| Photo editors (GIMP, Photoshop, Krita) | *Interpolation: None* or *Nearest Neighbor* |
| Web pages | CSS `image-rendering: pixelated;` |
| Game engines | Texture filter **Nearest** / **Point (no filter)**, compression **off** |

::: tip 🖌️ Studio tip
Always keep your **1× master file** (the real-size `.aseprite`, `.pxo`, `.piskel` or PNG). Export
scaled copies from it when you need them, and never edit a scaled copy: at ×4 a "single pixel" is
16 real pixels, and fixing it by hand is miserable. The `PixelEditor` on this site exports PNGs at
any whole-number scale for the same reason.
:::

## Mixels: mixed pixel sizes

A **mixel** (from *mixed pixels*) is what you get when one image contains pixels of different
sizes. It usually happens by accident: a sprite was scaled ×2 and dropped into a scene drawn at ×1,
or a small background was enlarged to fill space while the characters stayed at their true size.

Compare these two scenes. In the first, the tree was drawn small and then scaled ×2 to make it
bigger, so its pixels are four times the area of the hero's. In the second, the bigger tree was
**redrawn** at the scene's pixel size:

<div class="pixel-row">
<PixelArt verdict="bad" caption="Mixels: the tree was scaled ×2. Its chunky pixels clash with the hero." :colors="{ k: '#1a1423', s: '#7fd1e8', l: '#a7d468', g: '#4d9b54', n: '#2e5c4b', t: '#d9a066', c: '#3b7dd8', b: '#1f3f6e', d: '#7a2e3a' }" :rows="['sssssssssssssssggggggsss', 'sssssssssssssssggggggsss', 'sssssssssssssggggggllggs', 'sssssssssssssggggggllggs', 'sssssssssssssggllggggggs', 'sssssssssssssggllggggggs', 'sssssssssssssggggggggnns', 'sssssssssssssggggggggnns', 'sssssssssssssssggnnnnsss', 'sssskkkssssssssggnnnnsss', 'sssktttksssssssssddsssss', 'sssktktksssssssssddsssss', 'sssskckssssssssssddsssss', 'ssskcccksssssssssddsssss', 'sssskbkssssssssssddsssss', 'sssskskssssssssssddsssss', 'llllllllllllllllllllllll', 'gggngggggggggggggngggggg']" />
<PixelArt verdict="good" caption="One pixel size: the tree was redrawn bigger, with the same pixel grid." :colors="{ k: '#1a1423', s: '#7fd1e8', l: '#a7d468', g: '#4d9b54', n: '#2e5c4b', t: '#d9a066', c: '#3b7dd8', b: '#1f3f6e', d: '#7a2e3a' }" :rows="['ssssssssssssssssggggssss', 'sssssssssssssssgglgggsss', 'ssssssssssssssgglllgggss', 'sssssssssssssgglllggggns', 'sssssssssssssglllgggggns', 'sssssssssssssgglggggnnns', 'ssssssssssssssgggggnnnss', 'sssssssssssssgglgggggnns', 'sssssssssssssglgggggnnns', 'sssskkksssssssggggnnnnss', 'sssktttksssssssnnnnnnsss', 'sssktktksssssssssddsssss', 'sssskckssssssssssddsssss', 'ssskcccksssssssssddsssss', 'sssskbksssssssssddddssss', 'sssskskssssssssddssddsss', 'llllllllllllllllllllllll', 'gggngggggggggggggngggggg']" />
</div>

Why does it look wrong? Your eye reads the pixel size as the **scale of the world**. When pixel
sizes disagree, the scene stops feeling like one place; the chunky object looks closer, blurrier or
simply from another game. Mixels also break consistent detail: the scaled tree has fewer, bigger
decisions than everything around it.

::: tip 🎮 In real games
Some games mix pixel sizes on purpose: a chunky low-resolution user interface over a finer world,
or a deliberately huge, blocky boss. When it works it is a **clear, consistent rule** (all UI at ×2,
all world at ×1), never a random mix. When in doubt, keep one pixel size for everything that shares
the screen.
:::

## Rotating and scaling sprites

Scaling **up** by whole numbers is safe. Almost every other transform is not:

* **Rotating** by anything other than 90°, 180° or 270° forces the program to guess which pixel goes
  where. Lines break, outlines double up and the shape loses its clean steps.
* **Scaling down** throws pixels away. A 32×32 sprite halved to 16×16 keeps every second pixel (or
  blends them), and the thin lines and eyes are often the first to vanish.
* **Fractional scaling** (×1.5, 80%) creates uneven pixels, as you saw above.

Here is a horizontal sword rotated with a transform tool, next to one drawn by hand at the angle:

<div class="pixel-row">
<PixelArt caption="The original horizontal sword." :colors="{ k: '#1a1423', a: '#a8a0b8', u: '#6b4e71', y: '#ffd166', d: '#7a2e3a' }" :rows="['................', '................', '................', '................', '................', '....k...........', '...kyk..........', 'kkkkykkkkkkkkkk.', 'kyddyaaaaaaaaaak', 'kkkkyuuuuuuuuuuk', '...kyk.kkkkkkkk.', '....k...........', '................', '................', '................', '................']" />
<PixelArt verdict="bad" caption="Rotated 45° by a tool: doubled outlines, broken blade, a stray pixel." :colors="{ k: '#1a1423', a: '#a8a0b8', u: '#6b4e71', y: '#ffd166', d: '#7a2e3a' }" :rows="['................', '................', '................', '...........kakk.', '..........kkau..', '.........kaaukk.', '........kaaukk..', '.......kaaukk...', '...k.kkaaukk....', '....ykaaukk.....', '...kkyau.k......', '...kddykk.......', '..kydkky........', '..kkk.k.........', '...k............', '................']" />
<PixelArt verdict="good" caption="Redrawn at 45° by hand: clean one-pixel steps and a readable hilt." :colors="{ k: '#1a1423', a: '#a8a0b8', u: '#6b4e71', y: '#ffd166', d: '#7a2e3a', w: '#f4f1e8' }" :rows="['..............kk', '.............kak', '............kauk', '...........kwuk.', '..........kwuk..', '.........kauk...', '........kauk....', '..k....kauk.....', '..kyk.kauk......', '...kykauk.......', '...kkykk........', '...kdkyk........', '..kdk.kyk.......', '.kdk...k........', 'kyk.............', 'kkk.............']" />
</div>

The rule is simple: **use the transform tool as a sketch, then redraw**. Rotate a copy on a separate
layer, lower its opacity, and draw clean pixels on top of it. Games that rotate sprites in real time
either draw separate frames for each angle or accept some roughness because the object moves fast.

::: tip 🖌️ Studio tip
Aseprite offers a *RotSprite* rotation algorithm (pick it in the options bar while rotating a
selection) that rotates much more cleanly than plain nearest-neighbor, and Pixelorama's *Rotate
Image* dialog has similar pixel-art-aware options. They make a better sketch, but still check and
clean the result by hand. Rotations by 90° steps and flips (mirror) are always perfect and safe in every tool.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Drawing a 45° sword by hand"
  :colors="{ k: '#1a1423', a: '#a8a0b8', u: '#6b4e71', y: '#ffd166', d: '#7a2e3a', w: '#f4f1e8' }"
  :steps="[
    { label: 'Empty 16 by 16', rows: ['................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '................'], say: 'Instead of rotating a horizontal sword, we draw it at forty five degrees from the start. A forty five degree line is the cleanest diagonal in pixel art: one pixel across, one pixel up.' },
    { label: 'Blade center line', rows: ['................', '..............a.', '.............a..', '............a...', '...........a....', '..........a.....', '.........a......', '........a.......', '.......a........', '......a.........', '................', '................', '................', '................', '................', '................'], say: 'The blade starts as a single diagonal line of light grey, one pixel per row, from the tip at the top right down toward the middle.' },
    { label: 'Shadow edge', rows: ['................', '..............a.', '.............au.', '............au..', '...........au...', '..........au....', '.........au.....', '........au......', '.......au.......', '......au........', '................', '................', '................', '................', '................', '................'], say: 'Directly below and to the right of the line, a darker purple grey. Two parallel lines make the blade look like it has a lit side and a shaded side.' },
    { label: 'Blade outline', rows: ['..............kk', '.............kak', '............kauk', '...........kauk.', '..........kauk..', '.........kauk...', '........kauk....', '.......kauk.....', '......kauk......', '.....kauk.......', '......kk........', '................', '................', '................', '................', '................'], say: 'Now the outline, again in perfect one by one steps on both sides. The tip is closed with a small cap, and the bottom of the blade is closed too.' },
    { label: 'Cross guard', rows: ['..............kk', '.............kak', '............kauk', '...........kauk.', '..........kauk..', '.........kauk...', '........kauk....', '.......kauk.....', '...y..kauk......', '....ykauk.......', '.....ykk........', '......y.........', '.......y........', '................', '................', '................'], say: 'The guard runs at a right angle to the blade, from top left to bottom right. Five yellow pixels, centered where the blade ends.' },
    { label: 'Outline the guard', rows: ['..............kk', '.............kak', '............kauk', '...........kauk.', '..........kauk..', '.........kauk...', '........kauk....', '..k....kauk.....', '..kyk.kauk......', '...kykauk.......', '...kkykk........', '.....kyk........', '......kyk.......', '.......k........', '................', '................'], say: 'Dark pixels cap the ends and the sides of the guard so it reads as a solid bar and separates cleanly from the blade.' },
    { label: 'Handle and pommel', rows: ['..............kk', '.............kak', '............kauk', '...........kauk.', '..........kauk..', '.........kauk...', '........kauk....', '..k....kauk.....', '..kyk.kauk......', '...kykauk.......', '...kkykk........', '...kdkyk........', '..kdk.kyk.......', '.kdk...k........', 'kyk.............', 'kkk.............'], say: 'The handle continues the blade line down to the bottom left, in dark red, with a yellow pommel at the end. Same angle, same one pixel steps.' },
    { label: 'Shine', rows: ['..............kk', '.............kak', '............kauk', '...........kwuk.', '..........kwuk..', '.........kauk...', '........kauk....', '..k....kauk.....', '..kyk.kauk......', '...kykauk.......', '...kkykk........', '...kdkyk........', '..kdk.kyk.......', '.kdk...k........', 'kyk.............', 'kkk.............'], say: 'Two white pixels near the top of the blade suggest a glint of light. Small and placed with care, never all along the blade.' },
    { label: 'Compare at 1x', say: 'At its real size this sword is crisp, every step is even and every pixel was chosen. A rotated copy could only ever be a sketch for this.' },
  ]"
/>

## Try it

1. Draw a sword (or a wand, an arrow, a key) at **45°** on the 16×16 canvas below, using only clean
   one-by-one steps.
2. Export it with the PNG button at ×1, ×4 and ×8 and open the files: all three should look crisp.
3. Bonus: draw a second version that is **horizontal** and compare how much work each angle takes.

<PixelEditor :width="16" :height="16" palette="craft16" id="m01-l03-sword" title="A 45° sword" />

## Common pitfalls

::: warning Uploading at 1× and letting the website scale it
Many sites resize images with smoothing. Export at a large whole-number scale yourself (×4, ×8 or
×10) so the site has less scaling to do, and the scaling it does do is less visible.
:::

::: warning Editing a scaled-up copy
Once a sprite is exported at ×4, it is no longer pixel art you can edit pixel by pixel; it is a
picture of pixel art. Keep and edit the 1× master.
:::

::: warning Saving as JPEG
JPEG compression smears colors around edges and adds speckles. Use **PNG** (or GIF for simple
animations), which keep every pixel exact.
:::

::: warning Rotating with the transform tool and calling it done
Rotation creates doubled pixels, gaps and broken outlines. Rotate only as a guide on a lower layer,
then redraw by hand.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which scale keeps every pixel the same size?', options: ['×1.5', '×2.5', '×3', '150%'], answer: 2, explain: 'Only whole-number scales turn each pixel into an identical block. Fractions force some pixels to be bigger than others.' },
  { q: 'Which filter should a game engine use for pixel-art textures?', options: ['Bilinear', 'Nearest / Point', 'Trilinear', 'Bicubic'], answer: 1, explain: 'Nearest-neighbor copies the closest pixel and never invents new colors, so edges stay crisp.' },
  { q: 'What is a mixel?', options: ['A pixel that mixes two palette colors', 'A dithering pattern', 'An image that contains pixels of different sizes', 'A pixel at the corner of an outline'], answer: 2, explain: 'Mixels come from scaling some parts of a scene but not others. The mismatched pixel sizes break the sense of one consistent world.' },
  { q: 'You need your sword at a 45° angle. What is the best workflow?', options: ['Rotate it with the transform tool and export', 'Rotate a copy as a guide on a separate layer, then redraw it by hand', 'Scale it ×1.5 first, then rotate', 'Blur it slightly to hide the jaggies'], answer: 1, explain: 'Rotation algorithms guess, and the guess creates doubled and broken pixels. Use the rotated copy only as a sketch.' },
  { q: 'Which file format keeps your pixels exact?', options: ['PNG', 'JPEG', 'Low-quality WebP', 'Any of them, it does not matter'], answer: 0, explain: 'PNG is lossless. JPEG and lossy formats add compression artifacts around edges.' },
]" />

## Key takeaways

- Pixel art is drawn at 1× and shown **scaled up by whole numbers** (×2, ×3, ×4…).
- Use **nearest-neighbor** scaling everywhere: export, web (`image-rendering: pixelated`), engines
  (Nearest / Point filter).
- **Fractional scales** make pixels uneven; **smoothing filters** invent blurry colors.
- **Mixels** (mixed pixel sizes) break the sense of one world: redraw at the scene's pixel size.
- Rotate and shrink only as a **guide**, then redraw by hand. Flips and 90° turns are always safe.
- Keep a **1× master** in PNG or your editor's format and export scaled copies from it.
