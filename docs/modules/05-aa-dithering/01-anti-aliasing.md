# Manual anti-aliasing

> After this lesson you can smooth a jagged curve or slope by hand with one or two in-between
> colors, decide how much smoothing a line really needs, and know when to leave an edge crisp.

## Why it matters

You draw a nice round shield, zoom out, and the rim looks like a staircase. Every step of the curve
catches the eye, and the shape that looked smooth at 800% zoom now looks chewed. That staircase
effect is called **jaggies**, and every pixel artist fights it.

In a regular painting program the computer hides jaggies for you: it blends the edge of every
stroke into the background with semi-transparent pixels. That automatic blur is called
**anti-aliasing** (often shortened to **AA**). In pixel art we turn that automatic version off,
because it produces dozens of muddy colors you did not choose. Instead we do it **by hand**, with a
handful of carefully placed in-between pixels, only where they help.

Manual AA is one of the techniques that separates "drawn with pixels" from "polished pixel art". It
is also one of the easiest to overdo, so this lesson is as much about restraint as about smoothing.

## What anti-aliasing actually does

Think of a cross-stitch pattern or a LEGO mosaic of a circle. Up close, every edge is a hard step.
If you squint, the steps soften because your eye averages neighboring colors. Manual AA does that
averaging on purpose: at the corner of each step you place a pixel whose color sits **between** the
line color and the background color. At 1× the eye reads that pixel as "partly line, partly
background", so the step seems to melt into a smooth curve.

<div class="pixel-row">
<PixelArt verdict="bad" caption="No AA: every step of the curve shows as a hard corner." :colors="{ k: '#1a1423', w: '#f4f1e8' }" :rows="['wwwwwwwkkkkk', 'wwwwkkkwwwww', 'wwkkwwwwwwww', 'wkwwwwwwwwww', 'kwwwwwwwwwww', 'kwwwwwwwwwww', 'kwwwwwwwwwww', 'kwwwwwwwwwww']" />
<PixelArt verdict="good" caption="Manual AA: four in-between pixels at the step corners soften the curve at 1×." :colors="{ k: '#1a1423', w: '#f4f1e8', u: '#6b4e71', g: '#a8a0b8' }" :rows="['wwwwwgukkkkk', 'wwwukkkwwwww', 'wgkkwwwwwwww', 'wkwwwwwwwwww', 'kwwwwwwwwwww', 'kwwwwwwwwwww', 'kwwwwwwwwwww', 'kwwwwwwwwwww']" />
</div>

Notice how few pixels it took. The line itself did not change at all; only four background pixels
were recolored. That is the first rule of manual AA: **fix the line first, then add AA**. If the
underlying line has uneven steps (a 3, then a 1, then a 4), AA will only make a blurry broken line.
Clean the steps first, as you learned in [Jaggies, doubles & orphan pixels](/modules/02-lines-shapes/03-jaggies-doubles).

### Where the AA pixels go

Look at any staircase line and you will find two kinds of corners:

- **Outer corners**: the empty pixel just past the end of a segment, where the line "jumps" to the
  next row. A mid-tone here extends the segment softly.
- **Inner corners**: the empty pixel tucked into the elbow of a step. A light tone here fills the
  notch.

The longer the segment next to the corner, the more the AA pixel helps. On a long, shallow part of a
curve (a run of five pixels next to a run of three), one AA pixel at each end makes a big
difference. On a 1:1 diagonal there is nothing to soften, every step is the same, so AA only adds
fuzz.

::: tip 🔍 Zoom out
AA is judged **only** at 1× and 2×. At high zoom, AA pixels look like random dirt next to the line.
If you find yourself adding AA because the zoomed view looks rough, stop and check the small
preview first.
:::

## How many in-between colors?

AA pixels need a color between the line and what is behind it. With a dark ink line on light paper,
that means one or two greys from your palette. More is not better:

| In-between tones | Result | Use it for |
| --- | --- | --- |
| 0 | Crisp, jagged steps | Tiny sprites, 1:1 and 2:1 lines, 1-bit and very small palettes |
| 1 | Softened steps, still crisp | Most sprites; the safe default |
| 2 | Very smooth on long curves | Large shapes, big portraits, logos, title screens |
| 3+ | Blurry, looks like a filter | Almost never at sprite scale |

<div class="pixel-row">
<PixelArt caption="No AA on a 3:1 slope: clean but stepped." :colors="{ k: '#1a1423', w: '#f4f1e8' }" :rows="['wwwwwwwwwkkk', 'wwwwwwkkkwww', 'wwwkkkwwwwww', 'kkkwwwwwwwww']" />
<PixelArt verdict="good" caption="One tone in each inner corner: the steps soften, the line stays sharp." :colors="{ k: '#1a1423', w: '#f4f1e8', u: '#6b4e71' }" :rows="['wwwwwwwwwkkk', 'wwwwwwkkkuww', 'wwwkkkuwwwww', 'kkkuwwwwwwww']" />
<PixelArt verdict="bad" caption="Two tones on both sides: the line turns into a fuzzy band at 1×." :colors="{ k: '#1a1423', w: '#f4f1e8', u: '#6b4e71', g: '#a8a0b8' }" :rows="['wwwwwwwgukkk', 'wwwwgukkkugw', 'wgukkkugwwww', 'kkkugwwwwwww']" />
</div>

A useful rule of thumb: the AA run should be **shorter than the segment it softens**. Next to a
3-pixel segment, use 1 AA pixel. Next to a 6-pixel segment, 2 can work. If your AA pixels outnumber
the line pixels, you are blurring, not smoothing.

::: tip 🖌️ Studio tip
In Aseprite, LibreSprite, Pixelorama and Piskel, keep the **pencil** tool with anti-aliasing or
"smooth" options **off** and place AA by hand. Put the AA tones in your palette right next to the
line color so you can switch with one click. In the in-browser `PixelEditor` below, pick the AA
grey from the palette strip the same way.
:::

## AA against an unknown background

AA blends a line into **what is behind it**. That is easy on a finished illustration where you know
the background. It is a trap for game sprites, which move over grass, sky, caves and menus.

If you blend a sprite's outer edge into white, then place it on a dark cave, the light AA pixels
show up as a pale **halo** around the sprite. The fix is to keep the **outer silhouette crisp** and
do AA only **inside** the sprite, between the outline and the fill colors, where you know both
colors.

<div class="pixel-row">
<PixelArt verdict="bad" caption="AA made for a light background: on a dark one the grey corner pixels form a halo." :colors="{ k: '#1a1423', r: '#c83f49', g: '#a8a0b8', B: '#1f3f6e' }" :rows="['BBgkkkkgBB', 'BBkrrrrkBB', 'gkrrrrrrkg', 'krrrrrrrrk', 'krrrrrrrrk', 'krrrrrrrrk', 'krrrrrrrrk', 'gkrrrrrrkg', 'BBkrrrrkBB', 'BBgkkkkgBB']" />
<PixelArt verdict="good" caption="Crisp outside, AA inside: dark red pixels soften the inner corners. Works on any background." :colors="{ k: '#1a1423', r: '#c83f49', D: '#7a2e3a', B: '#1f3f6e' }" :rows="['BBBkkkkBBB', 'BBkDrrDkBB', 'BkDrrrrDkB', 'krrrrrrrrk', 'krrrrrrrrk', 'krrrrrrrrk', 'krrrrrrrrk', 'BkDrrrrDkB', 'BBkDrrDkBB', 'BBBkkkkBBB']" />
</div>

This is the standard approach for sprites: **outer edge hard, interior AA soft**. If you truly need
outer AA (a big boss that always appears on the same dark sky), blend toward that specific
background color and keep the sprite on that background.

::: tip 🎮 In real games
Many games that look smooth actually use AA only inside the outline, and let the dark outline do
the separating. Larger illustrations such as title screens, portraits and cut-scene art, which sit
on a known background, are where you usually see full outer AA.
:::

## When not to anti-alias

AA is a tool, not a finishing coat you spray on everything. Skip it when:

- **The line is already clean.** Perfect 1:1, 2:1 and 1:2 lines have even steps the eye accepts as
  straight. AA on them adds blur without smoothing anything.
- **The sprite is tiny.** At 8×8 or 16×16, every pixel is a big part of the shape. An AA pixel can
  read as a bump or an extra limb.
- **The palette is tiny or 1-bit.** With 2 to 4 colors there is often no in-between tone, and the
  crisp look is part of the style.
- **The edge must read sharply.** UI text, icons on busy backgrounds and hitbox-critical shapes
  usually look better crisp.
- **The image will be scaled by non-integer amounts.** Odd scaling already smears edges; AA on top
  turns them to mush (more in the [dithering lesson](/modules/05-aa-dithering/04-dithering)).

<div class="pixel-row">
<PixelArt verdict="good" caption="A 45° diamond: every step is equal, so it already reads as straight lines." :colors="{ k: '#1a1423', y: '#ffd166', w: '#f4f1e8' }" :rows="['wwwwkwwww', 'wwwkykwww', 'wwkyyykww', 'wkyyyyykw', 'kyyyyyyyk', 'wkyyyyykw', 'wwkyyykww', 'wwwkykwww', 'wwwwkwwww']" />
<PixelArt verdict="bad" caption="AA added to every step: the diamond looks out of focus." :colors="{ k: '#1a1423', y: '#ffd166', w: '#f4f1e8', g: '#a8a0b8' }" :rows="['wwwgkgwww', 'wwgkykgww', 'wgkyyykgw', 'gkyyyyykg', 'kyyyyyyyk', 'gkyyyyykg', 'wgkyyykgw', 'wwgkykgww', 'wwwgkgwww']" />
</div>

## ▶ Walkthrough

<PixelPlayer
  title="Anti-aliasing a small circle by hand"
  :colors="{ k: '#1a1423', w: '#f4f1e8', u: '#6b4e71', g: '#a8a0b8' }"
  :steps="[
    { label: 'Clean circle first', rows: ['wwwwkkkkwwww', 'wwkkwwwwkkww', 'wkwwwwwwwwkw', 'wkwwwwwwwwkw', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', 'wkwwwwwwwwkw', 'wkwwwwwwwwkw', 'wwkkwwwwkkww', 'wwwwkkkkwwww'], say: 'Start with a clean twelve pixel circle. The steps go four, two, one, one, then four down the side. Even, symmetric steps come first; anti-aliasing cannot fix a broken line.' },
    { label: 'Find the outer corners', mark: [[3, 0], [1, 1], [0, 3]], say: 'Look at the top left quarter. The highlighted pixels sit just past the end of each segment, where the curve jumps to the next row. Those are the outer corners.' },
    { label: 'Mid tone, one quarter', rows: ['wwwukkkkwwww', 'wukkwwwwkkww', 'wkwwwwwwwwkw', 'ukwwwwwwwwkw', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', 'wkwwwwwwwwkw', 'wkwwwwwwwwkw', 'wwkkwwwwkkww', 'wwwwkkkkwwww'], say: 'Fill those three corners with a dusky mid tone, halfway between the ink and the paper. Check the small preview: the top left already looks rounder.' },
    { label: 'Mirror to all sides', rows: ['wwwukkkkuwww', 'wukkwwwwkkuw', 'wkwwwwwwwwkw', 'ukwwwwwwwwku', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', 'ukwwwwwwwwku', 'wkwwwwwwwwkw', 'wukkwwwwkkuw', 'wwwukkkkuwww'], say: 'Mirror the same three pixels into the other three quarters. A circle is symmetric, so the smoothing should be too.' },
    { label: 'Light tone, inner corners', rows: ['wwwukkkkuwww', 'wukkgwwgkkuw', 'wkgwwwwwwgkw', 'ukwwwwwwwwku', 'kgwwwwwwwwgk', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', 'kgwwwwwwwwgk', 'ukwwwwwwwwku', 'wkgwwwwwwgkw', 'wukkgwwgkkuw', 'wwwukkkkuwww'], say: 'For a larger, smoother curve, add a second, lighter tone in the inner corners of each step. This is the most anti-aliasing a circle this small can take.' },
    { label: 'Compare at 1x', say: 'Look at the small preview. The ring reads as round, not stepped. If it starts to look blurry, remove the light tone first; one tone is often enough.' },
    { label: 'Count the cost', say: 'We added twenty four pixels and two colors. The line itself never moved. That is manual anti-aliasing: a few chosen pixels at the corners, never a blur over everything.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="h63_OZ5ZuuI" title="Pixel Art Tutorial 6: Color Blending (Dithering and Antialiasing)" author="mondayjoker" />

Watch for how few blend pixels are used, and where exactly they sit on each step.

## Try it

Draw a 12×12 circle with the black ink color on a light background, using the step pattern from
the walkthrough. Then:

1. Add **one** mid-tone at each outer corner. Check the 1× preview.
2. Duplicate the circle next to it and add a second, lighter tone in the inner corners.
3. Decide which version reads better at 1×. Then draw a 3:1 slope and try the same two levels.

<PixelEditor :width="16" :height="16" palette="craft16" id="m05-l01-aa" title="Anti-aliasing practice" />

## Common pitfalls

::: warning AA on top of a broken line
If the steps are uneven, AA spreads the problem over more pixels. Fix the line, **then** smooth it.
:::

::: warning Outer AA on a moving sprite
Blending the outer edge into one background color creates halos on every other background. Keep
the silhouette crisp and anti-alias inside the outline.
:::

::: warning Too many tones
Three or more in-between colors on a sprite edge reads as blur. Use one, sometimes two, and make
the AA run shorter than the segment next to it.
:::

::: warning AA everywhere by habit
Perfect diagonals, tiny sprites and 1-bit art usually look better without it. Ask "which step
actually catches my eye at 1×?" and only fix that one.
:::

## Quiz

<Quiz :questions="[
  { q: 'What should you do before adding any anti-aliasing to a curve?', options: ['Add a third in-between color', 'Make sure the line itself has clean, even steps', 'Turn on the smooth brush', 'Scale the image up by 150%'], answer: 1, explain: 'AA softens steps, it cannot repair a broken line. Clean steps first, AA second.' },
  { q: 'A sprite will walk over grass, caves and snow. Where should its anti-aliasing go?', options: ['On the outside edge, blended toward white', 'Nowhere, sprites can never use AA', 'On the outside edge, blended toward black', 'Inside the outline, between outline and fill colors'], answer: 3, explain: 'You know both colors inside the sprite, but not the background. Outer AA would create halos on some backgrounds.' },
  { q: 'Which line gains the least from anti-aliasing?', options: ['A perfect 1:1 diagonal', 'A long shallow curve', 'The rim of a large circle', 'A 4:1 slope on a big logo'], answer: 0, explain: 'Every step of a 1:1 diagonal is identical, so the eye already reads it as straight. AA only adds fuzz.' },
  { q: 'How many in-between tones are a safe default for sprite edges?', options: ['Three or more', 'As many as the palette allows', 'One, sometimes two', 'Exactly five'], answer: 2, explain: 'One tone smooths without blurring. Two can work on big curves. More looks like a filter.' },
]" />

## Key takeaways

- Manual **anti-aliasing** places a few in-between colors at the **corners of steps** so curves read smooth at 1×.
- **Fix the line first**; AA cannot repair uneven steps.
- Use **one** in-between tone by default, **two** for large curves, and keep AA runs shorter than the segments they soften.
- For sprites, keep the **outer silhouette crisp** and anti-alias **inside** the outline to avoid halos.
- Skip AA on perfect diagonals, tiny sprites, 1-bit art and crisp UI.
