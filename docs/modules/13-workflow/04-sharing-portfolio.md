# Sharing, critique & your portfolio

> After this lesson you can present a piece so it looks its best online, credit the resources you
> used, ask for critique that actually helps, and assemble a small portfolio that shows what you
> can do.

## Why it matters

You spent three evenings on a 32×32 knight. You post it, and it appears as a blurry thumbnail on
a white background, next to a hundred other posts. Two people like it. Nobody says anything
useful.

Presentation is not vanity. Pixel art is tiny, and the way you frame it decides whether people
can even **see** the work: its clean clusters, its palette, its animation timing. Good
presentation and a good question also decide whether the feedback you get is "nice!" or
something that makes your next piece better.

## Presenting a piece

A strong presentation image has four ingredients:

1. **Integer scale.** Upscale with nearest-neighbour, ×4 to ×8 for sprites, ×2 to ×4 for scenes
   (see [Crisp on every screen](/modules/13-workflow/02-scaling-for-screens)).
2. **A calm background.** A flat or very subtle color that supports the art instead of competing
   with it.
3. **Breathing room.** A margin around the sprite, usually at least half the sprite size.
4. **Context, when it helps.** A ground shadow, the palette strip, a 1× copy or the animation
   playing next to the still.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Busy, saturated pattern: the background has more contrast than the sprite, and the outline disappears." :colors="{ c: '#7fd1e8', g: '#4d9b54', o: '#f08a4b', k: '#1a1423', d: '#7a2e3a', s: '#d9a066', b: '#3b7dd8', y: '#ffd166', n: '#1f3f6e' }" :rows="['gccocgoccogcoccgccocgocc', 'cgoccogcoccgccocgoccogco', 'cogcoccgcckkkkccogcoccgc', 'occgccocgkddddkoccgccocg', 'ccocgocckddddddkcocgocco', 'goccogcokdssssskoccogcoc', 'ogcoccgcksksskskgcoccgcc', 'ccgccocgksssssskcgccocgo', 'cocgoccogksssskcocgoccog', 'occogcockbbbbbbkccogcocc', 'gcoccgcksbbbbbbskoccgcco', 'cgccocgksbyyyybskccocgoc', 'ocgoccogkbbbbbbkcgoccogc', 'ccogcoccknnkknnkcogcoccg', 'coccgccokddkkddkoccgccoc', 'gccocgokkkkcokkkkcocgocc', 'cgoccogcoccgccocgoccogco', 'cogcoccgccocgoccogcoccgc', 'occgccocgoccogcoccgccocg', 'ccocgoccogcoccgccocgocco']" />
<PixelArt verdict="good" caption="Flat, dark, low-saturation background with margin and a soft ground shadow: the sprite is the only thing to look at." :colors="{ p: '#3d2b4a', q: '#2b1f36', k: '#1a1423', d: '#7a2e3a', s: '#d9a066', b: '#3b7dd8', y: '#ffd166', n: '#1f3f6e' }" :rows="['pppppppppppppppppppppppp', 'pppppppppppppppppppppppp', 'ppppppppppkkkkpppppppppp', 'pppppppppkddddkppppppppp', 'ppppppppkddddddkpppppppp', 'ppppppppkdssssskpppppppp', 'ppppppppksksskskpppppppp', 'ppppppppksssssskpppppppp', 'pppppppppksssskppppppppp', 'ppppppppkbbbbbbkpppppppp', 'pppppppksbbbbbbskppppppp', 'pppppppksbyyyybskppppppp', 'ppppppppkbbbbbbkpppppppp', 'ppppppppknnkknnkpppppppp', 'ppppppppkddkkddkpppppppp', 'ppppppqkkkkqqkkkkqpppppp', 'pppppppppppppppppppppppp', 'pppppppppppppppppppppppp', 'pppppppppppppppppppppppp', 'pppppppppppppppppppppppp']" />
</div>

### Choosing a background

| Background | Works well for | Watch out for |
| --- | --- | --- |
| Dark, desaturated (deep purple, navy, charcoal) | Most sprites with dark outlines; makes colors glow | Very dark sprites can sink into it |
| Mid grey or muted tone | Judging values honestly; sel-out sprites | Can look dull on its own |
| Light, warm off-white | Icons, UI, 1-bit art | Thin light outlines vanish |
| In-game scene | Showing the sprite in its real context | Busy scenes compete with the sprite |
| Transparent | Files for other people to use | Viewers decide the background, often white |

A good default: pick a background **from your own palette**, one of the darkest or least
saturated colors. It is guaranteed to harmonise with the art.

::: tip 🔍 Zoom out
Check your presentation image at the size people will actually see it: a phone feed thumbnail.
If the sprite reads there, it is ready. If it does not, increase the scale or crop tighter.
:::

### Stills, animations and process

- **Animation:** post the loop as a GIF or MP4 at ×4 or more. Add a few seconds of hold if the
  loop is very short, so viewers can follow it.
- **Sprite sheet:** show the frames side by side next to the loop. Artists love seeing how a
  cycle is built.
- **Process:** a short sequence (silhouette → flat colors → shading → final) is often more
  engaging than the final alone, and it proves the work is yours.
- **Alt text:** describe the image when the platform allows it ("16×16 pixel-art knight in blue
  armour, idle animation, 4 frames"). It helps people using screen readers and it helps search.

## Crediting what you used

Pixel artists share a lot: palettes, tutorials, fonts, tilesets and reference. Crediting is
both polite and practical; it shows you know the community and it avoids awkward questions
later.

What to credit, and how:

| You used | Credit like this |
| --- | --- |
| Someone else's palette | "Palette: *Palette Name* by *Author*" (with a link if you can) |
| A course palette | "Palette: Craft 16 (Pixel Craft course)" |
| A tutorial you followed closely | "Made following *Tutorial* by *Author*" |
| A reference photo or character design | "Study of …" or "Fan art of …", and never present it as an original design |
| A font, tileset or asset pack | Name, author and license, as the license requires |

::: warning References, studies and copies
Studying other art by redrawing it is a classic way to learn. Label it as a **study** and keep it
out of anything you sell or put forward as your own design. Tracing or edited copies of existing
game sprites are not portfolio pieces. Module 14 covers how to use references ethically.
:::

## Getting critique that helps

"Any feedback?" gets you "looks cool". A good request gives the reader enough context to say
something useful in one minute.

A template that works:

> - **What:** 32×32 idle animation for a top-down action game, 6 frames, 8 fps.
> - **Constraints:** 16-color palette (Craft 16), dark outline, light from top-left.
> - **Goal:** I want the breathing to feel relaxed, not bouncy.
> - **Question:** Does the head motion in frames 3–4 read as breathing or as nodding?
> - Attached: 1× and ×6 versions plus the sheet.

Why this works:

- **Context** stops people suggesting things you cannot change ("use more colors").
- **A specific question** points their eyes at the part you are unsure about.
- **Showing 1× and zoomed** lets them judge readability and pixel detail.
- Labelling it **WIP** (work in progress) invites changes; calling it finished invites praise.

### Receiving critique

- Say thanks, then wait before replying. Your first reaction is usually defensive.
- Look for **patterns**: if two people mention the same thing, it is real, even if their fixes
  differ.
- You can decline advice. Critique is information, not orders. But try the suggestion on a
  copy before deciding.
- **Post the revision** in the same thread. People love seeing their feedback used, and you
  learn more from comparing the two versions.

### Giving critique

Giving feedback trains your eye as much as receiving it. Be specific ("the left arm has a
double pixel on the elbow"), suggest rather than command, and when you can, make a quick edit
to show what you mean, clearly labelled as an edit.

## Curating a portfolio

A portfolio is a **selection**, not an archive. Six to twelve strong pieces beat fifty mixed
ones, because viewers judge you by your weakest piece.

<PixelArt caption="A simple portfolio grid idea: one hero piece, then supporting pieces that each show a different skill." :colors="{ p: '#3d2b4a', a: '#c83f49', b: '#3b7dd8', c: '#4d9b54', d: '#ffd166', e: '#f08a4b', f: '#7fd1e8' }" :rows="[
  'pppppppppppppppppppppp',
  'paaaaaaaaaapbbbbpccccp',
  'paaaaaaaaaapbbbbpccccp',
  'paaaaaaaaaapbbbbpccccp',
  'paaaaaaaaaappppppppppp',
  'paaaaaaaaaapddddpeeeep',
  'paaaaaaaaaapddddpeeeep',
  'paaaaaaaaaapddddpeeeep',
  'pppppppppppppppppppppp',
  'pffffffffffffffffffffp',
  'pffffffffffffffffffffp',
  'pppppppppppppppppppppp',
]" />

How to choose:

1. **Lead with your best piece.** Most people see only the first image.
2. **Show range with purpose.** A character, an animation, a tileset or scene, UI or icons. If you
   want game work, show assets working together (your Module 14 capstone is perfect for this).
3. **Stay consistent.** Several pieces in the same palette and style look like a professional
   asset set; it shows you can hold a style.
4. **Cut weak pieces**, even ones you are proud of because they were hard. Hard is not the same as
   good.
5. **Update often.** Replace old work as you improve. A portfolio that ends a year ago looks
   abandoned.

Where to host it: a free page on an indie game or art platform, a simple personal site or a
pinned post on social media all work. What matters is one link that shows only your best work, at
integer scale, with short captions (size, palette, tool, what it is for).

::: tip 🎮 In real games
Studios hiring pixel artists usually want to see game-ready work: animated sprites with
consistent frame sizes, tiles that actually tile, and UI at the game's real resolution. A sheet
plus the animation playing tells them more than a big illustration.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Building a presentation card for a sprite"
  :colors="{ p: '#3d2b4a', q: '#2b1f36', k: '#1a1423', d: '#7a2e3a', s: '#d9a066', b: '#3b7dd8', y: '#ffd166', n: '#1f3f6e' }"
  :steps="[
    { label: 'Sprite on transparency', rows: ['........................', '........................', '..........kkkk..........', '.........kddddk.........', '........kddddddk........', '........kdsssssk........', '........kskssksk........', '........kssssssk........', '.........kssssk.........', '........kbbbbbbk........', '.......ksbbbbbbsk.......', '.......ksbyyyybsk.......', '........kbbbbbbk........', '........knnkknnk........', '........kddkkddk........', '.......kkkk..kkkk.......', '........................', '........................', '........................', '........................'], say: 'We start with the finished sprite centred on a larger transparent canvas. The extra space around it is the margin, roughly half the sprite size on each side.' },
    { label: 'Calm background', rows: ['pppppppppppppppppppppppp', 'pppppppppppppppppppppppp', 'ppppppppppkkkkpppppppppp', 'pppppppppkddddkppppppppp', 'ppppppppkddddddkpppppppp', 'ppppppppkdssssskpppppppp', 'ppppppppksksskskpppppppp', 'ppppppppksssssskpppppppp', 'pppppppppksssskppppppppp', 'ppppppppkbbbbbbkpppppppp', 'pppppppksbbbbbbskppppppp', 'pppppppksbyyyybskppppppp', 'ppppppppkbbbbbbkpppppppp', 'ppppppppknnkknnkpppppppp', 'ppppppppkddkkddkpppppppp', 'pppppppkkkkppkkkkppppppp', 'pppppppppppppppppppppppp', 'pppppppppppppppppppppppp', 'pppppppppppppppppppppppp', 'pppppppppppppppppppppppp'], say: 'Fill the background with one flat, dark, desaturated color taken from the palette. The colors of the sprite now glow, and the dark outline still separates it.' },
    { label: 'Ground shadow', rows: ['pppppppppppppppppppppppp', 'pppppppppppppppppppppppp', 'ppppppppppkkkkpppppppppp', 'pppppppppkddddkppppppppp', 'ppppppppkddddddkpppppppp', 'ppppppppkdssssskpppppppp', 'ppppppppksksskskpppppppp', 'ppppppppksssssskpppppppp', 'pppppppppksssskppppppppp', 'ppppppppkbbbbbbkpppppppp', 'pppppppksbbbbbbskppppppp', 'pppppppksbyyyybskppppppp', 'ppppppppkbbbbbbkpppppppp', 'ppppppppknnkknnkpppppppp', 'ppppppppkddkkddkpppppppp', 'ppppppqkkkkqqkkkkqpppppp', 'pppppppppppppppppppppppp', 'pppppppppppppppppppppppp', 'pppppppppppppppppppppppp', 'pppppppppppppppppppppppp'], say: 'A slightly darker shadow under the feet grounds the character, so it stands instead of floating. Keep it subtle; it is staging, not part of the sprite.' },
    { label: 'Palette strip', rows: ['pppppppppppppppppppppppp', 'pppppppppppppppppppppppp', 'ppppppppppkkkkpppppppppp', 'pppppppppkddddkppppppppp', 'ppppppppkddddddkpppppppp', 'ppppppppkdssssskpppppppp', 'ppppppppksksskskpppppppp', 'ppppppppksssssskpppppppp', 'pppppppppksssskppppppppp', 'ppppppppkbbbbbbkpppppppp', 'pppppppksbbbbbbskppppppp', 'pppppppksbyyyybskppppppp', 'ppppppppkbbbbbbkpppppppp', 'ppppppppknnkknnkpppppppp', 'ppppppppkddkkddkpppppppp', 'ppppppqkkkkqqkkkkqpppppp', 'pppppppppppppppppppppppp', 'ppppppkkddssbbnnyypppppp', 'ppppppkkddssbbnnyypppppp', 'pppppppppppppppppppppppp'], say: 'Below the sprite, a strip of the six colors it uses. Other artists love seeing the palette, and it shows how much you did with how little.' },
    { label: 'Scale it up', say: 'Export this card at eight times with nearest neighbour. Twenty four by twenty pixels becomes one hundred ninety two by one hundred sixty, crisp enough to survive any feed.' },
    { label: 'Caption and credit', say: 'Finally, the caption: what it is, the size, the frame count if animated, the palette and its author, and one specific question if you want critique.' },
  ]"
/>

## Try it

Make a presentation card for a sprite you already drew in this course. Copy the sprite into
the middle of this 32×32 canvas, fill the background with a calm color from the palette, add a
ground shadow and a small palette strip. Export **PNG 8×** and write a caption with the credit
line and one critique question.

<PixelEditor :width="32" :height="32" palette="craft16" id="m13-l04-card" title="Presentation card" />

## Common pitfalls

::: warning Posting at 1× or with smooth scaling
A 32×32 sprite posted at 1× is a speck that platforms will blur when enlarged. Always upscale by
a whole number with nearest-neighbour before posting.
:::

::: warning Backgrounds that compete
Gradients, photos, noise or saturated patterns behind the sprite pull the eye away from it. If
you are not sure, use a flat dark color from your own palette.
:::

::: warning Asking "thoughts?"
Vague questions get vague answers. Say what it is for, what limits you set and the one thing
you are unsure about.
:::

::: warning Keeping every piece
An unedited portfolio is judged by its weakest work. Curate ruthlessly and update often.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which background is the safest default for presenting a sprite?', options: ['A photo of a landscape', 'A busy, saturated pattern so it pops', 'A flat, dark, desaturated color from your own palette', 'Pure white, always'], answer: 2, explain: 'A calm color taken from your palette supports the art without competing, and harmonises by definition.' },
  { q: 'Which critique request will most likely get useful feedback?', options: ['Thoughts?', 'Rate my art 1–10', 'Is this good?', '32×32 idle, 6 frames, Craft 16 palette. Does the head motion in frames 3–4 read as breathing?'], answer: 3, explain: 'Context plus a specific question tells reviewers what to look at and what they can change.' },
  { q: 'You used a palette made by another artist. What should you do?', options: ['Credit the palette name and author', 'Nothing, palettes are just colors', 'Change one color so it becomes yours', 'Only credit it if you sell the art'], answer: 0, explain: 'Crediting palettes is standard community practice and costs one line in your caption.' },
  { q: 'How many pieces should a focused portfolio usually start with?', options: ['Every piece you have ever made', 'Around six to twelve of your strongest', 'Exactly one', 'At least fifty'], answer: 1, explain: 'Viewers judge you by your weakest piece. A short, strong selection beats a long uneven one.' },
]" />

## Key takeaways

- Present pixel art at **integer scale**, on a **calm background**, with **margin** and useful
  context (shadow, palette, sheet, 1× copy).
- **Credit** palettes, tutorials, fonts and assets; label studies and fan art honestly.
- Ask for critique with **context, constraints, a goal and one specific question**.
- Receive feedback calmly, look for **patterns**, and **post the revision**.
- A portfolio is a **curated selection**: lead with your best, show purposeful range, cut weak
  pieces, keep it current.
