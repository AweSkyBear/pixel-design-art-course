# Sub-pixel animation

> After this lesson you can make things appear to move by less than one pixel, by changing
> colors instead of positions, and use it for smooth slow motion, blinks, breathing, hair and
> cloth.

## Why it matters

In a 16×16 sprite, moving anything by one whole pixel is a big jump. Lift the shoulders one
pixel to show breathing and the character looks like it is hiccuping. Slide a cloud one pixel at
a time and it stutters. Yet you have seen tiny sprites in games that seem to breathe softly,
whose hair sways and whose eyes blink naturally. How?

The trick is **sub-pixel animation**: instead of moving pixels, you change the **colors** of a
few edge pixels so the eye *thinks* the shape moved a fraction of a pixel. It is the animated
cousin of the anti-aliasing you learned in [Manual anti-aliasing](/modules/05-aa-dithering/01-anti-aliasing).

## The idea: an edge can sit between two pixels

Look at a white block on a dark background. On the left it starts at x = 2, on the right at
x = 3. In the middle, both edge columns use a color halfway between white and the background.
Your eye averages them and places the edges **half a pixel** over.

<div class="pixel-row">
<PixelArt caption="Block at x = 2." :colors="{ w: '#f4f1e8', n: '#1f3f6e' }" :rows="['nnnnnnnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnnnnnnnnnnn']" />
<PixelArt caption="Block at x = 2.5: edge pixels in a mid color." :colors="{ e: '#a8a0b8', w: '#f4f1e8', n: '#1f3f6e' }" :rows="['nnnnnnnnnnnn', 'nnewwwennnnn', 'nnewwwennnnn', 'nnewwwennnnn', 'nnewwwennnnn', 'nnnnnnnnnnnn']" />
<PixelArt caption="Block at x = 3." :colors="{ w: '#f4f1e8', n: '#1f3f6e' }" :rows="['nnnnnnnnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnnnnnnnnnn']" />
</div>

Now play it. Both blocks below move at the same average speed. The left one can only use whole
pixels, so it alternates between moving and waiting. The right one adds an in-between frame with
mid-tone edges:

<div class="pixel-row">
<PixelAnim
  title="Whole pixels only"
  caption="Moving in whole pixels at a slow speed: it stutters, then waits, then stutters."
  :fps="12"
  :colors="{ w: '#f4f1e8', n: '#1f3f6e' }"
  :frames="[
    ['nnnnnnnnnnnn', 'nwwwwnnnnnnn', 'nwwwwnnnnnnn', 'nwwwwnnnnnnn', 'nwwwwnnnnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nwwwwnnnnnnn', 'nwwwwnnnnnnn', 'nwwwwnnnnnnn', 'nwwwwnnnnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnwwwwnnnn', 'nnnnwwwwnnnn', 'nnnnwwwwnnnn', 'nnnnwwwwnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnwwwwnnnn', 'nnnnwwwwnnnn', 'nnnnwwwwnnnn', 'nnnnwwwwnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnnwwwwnnn', 'nnnnnwwwwnnn', 'nnnnnwwwwnnn', 'nnnnnwwwwnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnnwwwwnnn', 'nnnnnwwwwnnn', 'nnnnnwwwwnnn', 'nnnnnwwwwnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnnnwwwwnn', 'nnnnnnwwwwnn', 'nnnnnnwwwwnn', 'nnnnnnwwwwnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnnnwwwwnn', 'nnnnnnwwwwnn', 'nnnnnnwwwwnn', 'nnnnnnwwwwnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnnnnwwwwn', 'nnnnnnnwwwwn', 'nnnnnnnwwwwn', 'nnnnnnnwwwwn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnnnwwwwnn', 'nnnnnnwwwwnn', 'nnnnnnwwwwnn', 'nnnnnnwwwwnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnnnwwwwnn', 'nnnnnnwwwwnn', 'nnnnnnwwwwnn', 'nnnnnnwwwwnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnnwwwwnnn', 'nnnnnwwwwnnn', 'nnnnnwwwwnnn', 'nnnnnwwwwnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnnwwwwnnn', 'nnnnnwwwwnnn', 'nnnnnwwwwnnn', 'nnnnnwwwwnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnwwwwnnnn', 'nnnnwwwwnnnn', 'nnnnwwwwnnnn', 'nnnnwwwwnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnwwwwnnnn', 'nnnnwwwwnnnn', 'nnnnwwwwnnnn', 'nnnnwwwwnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nwwwwnnnnnnn', 'nwwwwnnnnnnn', 'nwwwwnnnnnnn', 'nwwwwnnnnnnn', 'nnnnnnnnnnnn'],
  ]"
/>
<PixelAnim
  title="With sub-pixel frames"
  caption="Every other frame uses an in-between color on both edges. Same speed, much smoother."
  :fps="12"
  :colors="{ e: '#a8a0b8', w: '#f4f1e8', n: '#1f3f6e' }"
  :frames="[
    ['nnnnnnnnnnnn', 'nwwwwnnnnnnn', 'nwwwwnnnnnnn', 'nwwwwnnnnnnn', 'nwwwwnnnnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'newwwennnnnn', 'newwwennnnnn', 'newwwennnnnn', 'newwwennnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnewwwennnnn', 'nnewwwennnnn', 'nnewwwennnnn', 'nnewwwennnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnewwwennnn', 'nnnewwwennnn', 'nnnewwwennnn', 'nnnewwwennnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnwwwwnnnn', 'nnnnwwwwnnnn', 'nnnnwwwwnnnn', 'nnnnwwwwnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnewwwennn', 'nnnnewwwennn', 'nnnnewwwennn', 'nnnnewwwennn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnnwwwwnnn', 'nnnnnwwwwnnn', 'nnnnnwwwwnnn', 'nnnnnwwwwnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnnewwwenn', 'nnnnnewwwenn', 'nnnnnewwwenn', 'nnnnnewwwenn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnnnwwwwnn', 'nnnnnnwwwwnn', 'nnnnnnwwwwnn', 'nnnnnnwwwwnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnnnewwwen', 'nnnnnnewwwen', 'nnnnnnewwwen', 'nnnnnnewwwen', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnnnnwwwwn', 'nnnnnnnwwwwn', 'nnnnnnnwwwwn', 'nnnnnnnwwwwn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnnnewwwen', 'nnnnnnewwwen', 'nnnnnnewwwen', 'nnnnnnewwwen', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnnnwwwwnn', 'nnnnnnwwwwnn', 'nnnnnnwwwwnn', 'nnnnnnwwwwnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnnewwwenn', 'nnnnnewwwenn', 'nnnnnewwwenn', 'nnnnnewwwenn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnnwwwwnnn', 'nnnnnwwwwnnn', 'nnnnnwwwwnnn', 'nnnnnwwwwnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnewwwennn', 'nnnnewwwennn', 'nnnnewwwennn', 'nnnnewwwennn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnnwwwwnnnn', 'nnnnwwwwnnnn', 'nnnnwwwwnnnn', 'nnnnwwwwnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnewwwennnn', 'nnnewwwennnn', 'nnnewwwennnn', 'nnnewwwennnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnwwwwnnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnewwwennnnn', 'nnewwwennnnn', 'nnewwwennnnn', 'nnewwwennnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnwwwwnnnnnn', 'nnnnnnnnnnnn'],
    ['nnnnnnnnnnnn', 'newwwennnnnn', 'newwwennnnnn', 'newwwennnnnn', 'newwwennnnnn', 'nnnnnnnnnnnn'],
  ]"
/>
</div>

That is the whole technique. Everything else in this lesson is an application of it.

::: tip 🔍 Zoom out
Sub-pixel motion only works at **small display sizes**. Zoomed in, you clearly see the color
changes. At 1× and 2× the eye blends them into movement. Always judge it in the small preview.
:::

## Moving color, not position

Sub-pixel animation is part of a bigger habit: **animate by changing colors whenever the shape
does not need to move**. The flag below has exactly the same silhouette in every frame. Only the
light and dark stripes shift one column per frame, and the eye reads a wave rolling across it.

<PixelAnim
  title="Moving color, not position"
  caption="The flag shape is identical in every frame. Only the light and dark stripes shift one column to the right, so a wave seems to travel across it."
  :fps="8"
  :colors="{ k: '#1a1423', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }"
  :frames="[
    ['..y.............', '..ukkkkkkkkkkkk.', '..udrordrordrok.', '..udrordrordrok.', '..udrordrordrok.', '..udrordrordrok.', '..udrordrordrok.', '..udrordrordrok.', '..ukkkkkkkkkkkk.', '..u.............', '..u.............', '..u.............', '..u.............', '..u.............', '..u.............', '..u.............'],
    ['..y.............', '..ukkkkkkkkkkkk.', '..urdrordrordrk.', '..urdrordrordrk.', '..urdrordrordrk.', '..urdrordrordrk.', '..urdrordrordrk.', '..urdrordrordrk.', '..ukkkkkkkkkkkk.', '..u.............', '..u.............', '..u.............', '..u.............', '..u.............', '..u.............', '..u.............'],
    ['..y.............', '..ukkkkkkkkkkkk.', '..uordrordrordk.', '..uordrordrordk.', '..uordrordrordk.', '..uordrordrordk.', '..uordrordrordk.', '..uordrordrordk.', '..ukkkkkkkkkkkk.', '..u.............', '..u.............', '..u.............', '..u.............', '..u.............', '..u.............', '..u.............'],
    ['..y.............', '..ukkkkkkkkkkkk.', '..urordrordrork.', '..urordrordrork.', '..urordrordrork.', '..urordrordrork.', '..urordrordrork.', '..urordrordrork.', '..ukkkkkkkkkkkk.', '..u.............', '..u.............', '..u.............', '..u.............', '..u.............', '..u.............', '..u.............'],
  ]"
/>

The same idea gives you:

| Effect | What changes | What stays |
| --- | --- | --- |
| **Cloth / flag wave** | Bands of light and shadow shift along the fabric | The outline |
| **Breathing** | Shoulder and chest pixels darken or lighten one step | Body position |
| **Hair sway** | Tip pixels switch between full color and a mid tone | Head shape |
| **Shimmer** | A highlight pixel moves along a sword or gem | The object |
| **Slow drift** | Edges of clouds, platforms or eyes use mid tones on alternating frames | Average position |

## Blinks: the most valuable three frames

A character that never blinks looks like a doll. A blink is a pure color animation: the eyes
change, nothing else moves. At small sizes you need only three drawings: **open**, **half**
(a lid line over the top of the eye) and **closed** (a short dark line, often a pixel lower).

<PixelAnim
  title="A blink in three drawings"
  caption="Open, half, closed, half. Long holds on open, a quick double blink at the end. Nothing moves except a few pixel colors."
  :fps="12"
  :colors="{ k: '#1a1423', p: '#3d2b4a', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', n: '#1f3f6e', b: '#3b7dd8', s: '#d9a066' }"
  :frames="[
    { rows: ['pppppppppppppppp', 'pppppkkkkkkppppp', 'ppppkrrrrrrkpppp', 'pppkrrrrrrrrkppp', 'ppkrrrrrrrrrrkpp', 'ppkrrdssssdrrkpp', 'ppkrssssssssrkpp', 'ppkrssksskssrkpp', 'ppkrssksskssrkpp', 'ppksossssssoskpp', 'pprksssddssskrpp', 'pprrkssssssskrrp', 'ppprrkkkkkkkrrpp', 'ppppknbbbbbnkppp', 'pppknbbbbbbbnkpp', 'ppknbbbbbbbbbnkp'], hold: 16 },
    { rows: ['pppppppppppppppp', 'pppppkkkkkkppppp', 'ppppkrrrrrrkpppp', 'pppkrrrrrrrrkppp', 'ppkrrrrrrrrrrkpp', 'ppkrrdssssdrrkpp', 'ppkrssssssssrkpp', 'ppkrssdssdssrkpp', 'ppkrssksskssrkpp', 'ppksossssssoskpp', 'pprksssddssskrpp', 'pprrkssssssskrrp', 'ppprrkkkkkkkrrpp', 'ppppknbbbbbnkppp', 'pppknbbbbbbbnkpp', 'ppknbbbbbbbbbnkp'], hold: 1 },
    { rows: ['pppppppppppppppp', 'pppppkkkkkkppppp', 'ppppkrrrrrrkpppp', 'pppkrrrrrrrrkppp', 'ppkrrrrrrrrrrkpp', 'ppkrrdssssdrrkpp', 'ppkrssssssssrkpp', 'ppkrssssssssrkpp', 'ppkrskksskksrkpp', 'ppksossssssoskpp', 'pprksssddssskrpp', 'pprrkssssssskrrp', 'ppprrkkkkkkkrrpp', 'ppppknbbbbbnkppp', 'pppknbbbbbbbnkpp', 'ppknbbbbbbbbbnkp'], hold: 2 },
    { rows: ['pppppppppppppppp', 'pppppkkkkkkppppp', 'ppppkrrrrrrkpppp', 'pppkrrrrrrrrkppp', 'ppkrrrrrrrrrrkpp', 'ppkrrdssssdrrkpp', 'ppkrssssssssrkpp', 'ppkrssdssdssrkpp', 'ppkrssksskssrkpp', 'ppksossssssoskpp', 'pprksssddssskrpp', 'pprrkssssssskrrp', 'ppprrkkkkkkkrrpp', 'ppppknbbbbbnkppp', 'pppknbbbbbbbnkpp', 'ppknbbbbbbbbbnkp'], hold: 1 },
    { rows: ['pppppppppppppppp', 'pppppkkkkkkppppp', 'ppppkrrrrrrkpppp', 'pppkrrrrrrrrkppp', 'ppkrrrrrrrrrrkpp', 'ppkrrdssssdrrkpp', 'ppkrssssssssrkpp', 'ppkrssksskssrkpp', 'ppkrssksskssrkpp', 'ppksossssssoskpp', 'pprksssddssskrpp', 'pprrkssssssskrrp', 'ppprrkkkkkkkrrpp', 'ppppknbbbbbnkppp', 'pppknbbbbbbbnkpp', 'ppknbbbbbbbbbnkp'], hold: 10 },
    { rows: ['pppppppppppppppp', 'pppppkkkkkkppppp', 'ppppkrrrrrrkpppp', 'pppkrrrrrrrrkppp', 'ppkrrrrrrrrrrkpp', 'ppkrrdssssdrrkpp', 'ppkrssssssssrkpp', 'ppkrssdssdssrkpp', 'ppkrssksskssrkpp', 'ppksossssssoskpp', 'pprksssddssskrpp', 'pprrkssssssskrrp', 'ppprrkkkkkkkrrpp', 'ppppknbbbbbnkppp', 'pppknbbbbbbbnkpp', 'ppknbbbbbbbbbnkp'], hold: 1 },
    { rows: ['pppppppppppppppp', 'pppppkkkkkkppppp', 'ppppkrrrrrrkpppp', 'pppkrrrrrrrrkppp', 'ppkrrrrrrrrrrkpp', 'ppkrrdssssdrrkpp', 'ppkrssssssssrkpp', 'ppkrssssssssrkpp', 'ppkrskksskksrkpp', 'ppksossssssoskpp', 'pprksssddssskrpp', 'pprrkssssssskrrp', 'ppprrkkkkkkkrrpp', 'ppppknbbbbbnkppp', 'pppknbbbbbbbnkpp', 'ppknbbbbbbbbbnkp'], hold: 1 },
    { rows: ['pppppppppppppppp', 'pppppkkkkkkppppp', 'ppppkrrrrrrkpppp', 'pppkrrrrrrrrkppp', 'ppkrrrrrrrrrrkpp', 'ppkrrdssssdrrkpp', 'ppkrssssssssrkpp', 'ppkrssdssdssrkpp', 'ppkrssksskssrkpp', 'ppksossssssoskpp', 'pprksssddssskrpp', 'pprrkssssssskrrp', 'ppprrkkkkkkkrrpp', 'ppppknbbbbbnkppp', 'pppknbbbbbbbnkpp', 'ppknbbbbbbbbbnkp'], hold: 1 },
  ]"
/>

Timing makes or breaks a blink:

- Hold the **open** state for a long, slightly irregular time (2–5 seconds in a real game).
- The blink itself is **fast**: half, closed, half in about 4–6 ticks total.
- Occasionally throw in a **double blink**. It looks natural and alive.

::: tip 🖌️ Studio tip
In Aseprite, LibreSprite and Pixelorama you can set a **per-frame duration**, so the open frame
can last 3 seconds without duplicating it 30 times. Many engines also let you play the blink as a
separate overlay animation on top of the idle, triggered at random intervals by code.
:::

## Breathing, hair and cloth with sub-pixels

Put it together for an idle. In the portrait below the silhouette never changes. Only the hair
tips switch to a darker mid tone (as if they swung inward) and a few shoulder pixels darken (as
if the shoulders dropped while breathing out):

<PixelAnim
  title="Sub-pixel idle: hair and breath"
  caption="The silhouette never changes. Only a few hair-tip and shoulder pixels darken and lighten, which reads as a gentle sway."
  :fps="12"
  :colors="{ k: '#1a1423', p: '#3d2b4a', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', n: '#1f3f6e', b: '#3b7dd8', s: '#d9a066' }"
  :frames="[
    { rows: ['pppppppppppppppp', 'pppppkkkkkkppppp', 'ppppkrrrrrrkpppp', 'pppkrrrrrrrrkppp', 'ppkrrrrrrrrrrkpp', 'ppkrrdssssdrrkpp', 'ppkrssssssssrkpp', 'ppkrssksskssrkpp', 'ppkrssksskssrkpp', 'ppksossssssoskpp', 'pprksssddssskrpp', 'pprrkssssssskrrp', 'ppprrkkkkkkkrrpp', 'ppppknbbbbbnkppp', 'pppknbbbbbbbnkpp', 'ppknbbbbbbbbbnkp'], hold: 6 },
    { rows: ['pppppppppppppppp', 'pppppkkkkkkppppp', 'ppppkrrrrrrkpppp', 'pppkrrrrrrrrkppp', 'ppkrrrrrrrrrrkpp', 'ppkrrdssssdrrkpp', 'ppkrssssssssrkpp', 'ppkrssksskssrkpp', 'ppkrssksskssrkpp', 'ppksossssssoskpp', 'ppdksssddssskrpp', 'pprrkssssssskrdd', 'pppdrkkkkkkkrrpp', 'ppppknbbbbbnkppp', 'pppknbbbbbbbnkpp', 'ppknbbbbbbbbbnkp'], hold: 6 },
    { rows: ['pppppppppppppppp', 'pppppkkkkkkppppp', 'ppppkrrrrrrkpppp', 'pppkrrrrrrrrkppp', 'ppkrrrrrrrrrrkpp', 'ppkrrdssssdrrkpp', 'ppkrssssssssrkpp', 'ppkrssksskssrkpp', 'ppkrssksskssrkpp', 'ppksossssssoskpp', 'ppdksssddssskrpp', 'pprrkssssssskrdd', 'pppdrkkkkkkkrrpp', 'ppppknbbbbbkkppp', 'pppknbbbbbbbnkpp', 'ppknbbbbbbbbbnkp'], hold: 6 },
    { rows: ['pppppppppppppppp', 'pppppkkkkkkppppp', 'ppppkrrrrrrkpppp', 'pppkrrrrrrrrkppp', 'ppkrrrrrrrrrrkpp', 'ppkrrdssssdrrkpp', 'ppkrssssssssrkpp', 'ppkrssksskssrkpp', 'ppkrssksskssrkpp', 'ppksossssssoskpp', 'ppdksssddssskrpp', 'pprrkssssssskrdd', 'pppdrkkkkkkkrrpp', 'ppppknbbbbbnkppp', 'pppknbbbbbbbnkpp', 'ppknbbbbbbbbbnkp'], hold: 6 },
  ]"
/>

Mid tones work because they sit **between** the object color and the background color. That
means sub-pixel animation depends on what is behind the sprite:

- On a **known, solid background** (UI portraits, dialog boxes) you can pick the perfect mid tone.
- On a **changing game background**, use mid tones *inside* the sprite (between the hair and the
  face, between the shirt and the outline) rather than on its outer edge, or the in-between color
  will look wrong against some backgrounds.

::: warning Sub-pixels and outlines
A black outline around the whole sprite hides sub-pixel tricks on the outer edge, because the
edge is always the same dark pixel. Sub-pixel animation therefore works best **inside** outlined
sprites, or on sprites with selective outlines (see
[Selective outlining](/modules/05-aa-dithering/02-selective-outlining)).
:::

## ▶ Walkthrough

<PixelPlayer
  title="Planning a blink and a sub-pixel sway"
  :colors="{ k: '#1a1423', p: '#3d2b4a', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', n: '#1f3f6e', b: '#3b7dd8', s: '#d9a066' }"
  :steps="[
    { label: 'The base portrait', rows: ['pppppppppppppppp', 'pppppkkkkkkppppp', 'ppppkrrrrrrkpppp', 'pppkrrrrrrrrkppp', 'ppkrrrrrrrrrrkpp', 'ppkrrdssssdrrkpp', 'ppkrssssssssrkpp', 'ppkrssksskssrkpp', 'ppkrssksskssrkpp', 'ppksossssssoskpp', 'pprksssddssskrpp', 'pprrkssssssskrrp', 'ppprrkkkkkkkrrpp', 'ppppknbbbbbnkppp', 'pppknbbbbbbbnkpp', 'ppknbbbbbbbbbnkp'], say: 'A sixteen by sixteen portrait on a dark background. Instead of moving the head, we will animate by changing a handful of colors.' },
    { label: 'Half-closed lid', rows: ['pppppppppppppppp', 'pppppkkkkkkppppp', 'ppppkrrrrrrkpppp', 'pppkrrrrrrrrkppp', 'ppkrrrrrrrrrrkpp', 'ppkrrdssssdrrkpp', 'ppkrssssssssrkpp', 'ppkrssdssdssrkpp', 'ppkrssksskssrkpp', 'ppksossssssoskpp', 'pprksssddssskrpp', 'pprrkssssssskrrp', 'ppprrkkkkkkkrrpp', 'ppppknbbbbbnkppp', 'pppknbbbbbbbnkpp', 'ppknbbbbbbbbbnkp'], say: 'For the half blink, the top pixel of each eye becomes a dark red lid. Two pixels changed, and the eye already looks sleepy.', mark: [[6,7],[9,7]] },
    { label: 'Closed', rows: ['pppppppppppppppp', 'pppppkkkkkkppppp', 'ppppkrrrrrrkpppp', 'pppkrrrrrrrrkppp', 'ppkrrrrrrrrrrkpp', 'ppkrrdssssdrrkpp', 'ppkrssssssssrkpp', 'ppkrssssssssrkpp', 'ppkrskksskksrkpp', 'ppksossssssoskpp', 'pprksssddssskrpp', 'pprrkssssssskrrp', 'ppprrkkkkkkkrrpp', 'ppppknbbbbbnkppp', 'pppknbbbbbbbnkpp', 'ppknbbbbbbbbbnkp'], say: 'Closed: the eye pixels turn to skin and a short dark line sits lower, like lashes. Again only a few pixels.' },
    { label: 'Back to open', rows: ['pppppppppppppppp', 'pppppkkkkkkppppp', 'ppppkrrrrrrkpppp', 'pppkrrrrrrrrkppp', 'ppkrrrrrrrrrrkpp', 'ppkrrdssssdrrkpp', 'ppkrssssssssrkpp', 'ppkrssksskssrkpp', 'ppkrssksskssrkpp', 'ppksossssssoskpp', 'pprksssddssskrpp', 'pprrkssssssskrrp', 'ppprrkkkkkkkrrpp', 'ppppknbbbbbnkppp', 'pppknbbbbbbbnkpp', 'ppknbbbbbbbbbnkp'], say: 'Back to open. The blink sequence is open, half, closed, half, open. Hold open for a long time and blink fast.' },
    { label: 'Hair tips darken', rows: ['pppppppppppppppp', 'pppppkkkkkkppppp', 'ppppkrrrrrrkpppp', 'pppkrrrrrrrrkppp', 'ppkrrrrrrrrrrkpp', 'ppkrrdssssdrrkpp', 'ppkrssssssssrkpp', 'ppkrssksskssrkpp', 'ppkrssksskssrkpp', 'ppksossssssoskpp', 'ppdksssddssskrpp', 'pprrkssssssskrdd', 'pppdrkkkkkkkrrpp', 'ppppknbbbbbnkppp', 'pppknbbbbbbbnkpp', 'ppknbbbbbbbbbnkp'], say: 'Now the sway. Darkening the outer hair tips to a mid tone pulls them half a pixel inward. The outline does not move at all.', mark: [[2,10],[3,12],[14,11],[15,11]] },
    { label: 'Shoulders breathe', rows: ['pppppppppppppppp', 'pppppkkkkkkppppp', 'ppppkrrrrrrkpppp', 'pppkrrrrrrrrkppp', 'ppkrrrrrrrrrrkpp', 'ppkrrdssssdrrkpp', 'ppkrssssssssrkpp', 'ppkrssksskssrkpp', 'ppkrssksskssrkpp', 'ppksossssssoskpp', 'ppdksssddssskrpp', 'pprrkssssssskrdd', 'pppdrkkkkkkkrrpp', 'ppppknbbbbbkkppp', 'pppknbbbbbbbnkpp', 'ppknbbbbbbbbbnkp'], say: 'Darker shoulder pixels make the shoulders look slightly lower, like breathing out. Alternate these frames slowly for a living idle.', mark: [[4,13],[11,13],[4,14],[12,14]] },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="cs1Gp61yafQ" title="Pixel Art Class - Sub-Pixel Animation" author="AdamCYounis" />

## Try it

Draw a simple 16×16 face on a solid background color, then animate it with **colors only**.

1. Frame 1: eyes open. Duplicate it three times.
2. Frame 2: half blink (top eye pixel becomes a lid color). Frame 3: closed.
3. Frame 4: half again. Give frame 1 a long hold (or duplicate it many times).
4. Bonus: add two frames where the hair tips or shoulders darken one step. Do not move any
   pixel to a new place, only recolor.

<PixelEditor :width="16" :height="16" palette="craft16" id="m09-l04-blink" animate :fps="12" title="Your blink" />

## Common pitfalls

::: warning Moving whole pixels for tiny motions
Breathing by moving the head 1 px up and down on a 16 px sprite looks like a hiccup. Try a color
change first; move pixels only when the motion is actually bigger than a pixel.
:::

::: warning Mid tones that do not fit
A sub-pixel color must be genuinely between the two colors it blends. A random "darker" color
from another ramp reads as a stain, not as movement.
:::

::: warning Blinking on a regular beat
A blink every exactly 2 seconds feels mechanical. Vary the hold, add an occasional double blink.
:::

::: warning Judging zoomed in
At 800% sub-pixel frames look like flickering colors. At 1× they look like motion. Trust the
small preview.
:::

## Quiz

<Quiz :questions="[
  { q: 'What does sub-pixel animation change?', options: ['The canvas size', 'The colors of edge pixels, so shapes seem to move less than a pixel', 'The frame rate only', 'The outline thickness'], answer: 1, explain: 'Mid-tone edge pixels shift the perceived edge by a fraction of a pixel without moving anything.' },
  { q: 'Where should a sub-pixel mid tone come from?', options: ['Any dark color in the palette', 'Pure black', 'A color between the object color and what is behind it', 'A bright accent color'], answer: 2, explain: 'The eye averages the two neighbors; the mid tone must sit between them to read as a partial pixel.' },
  { q: 'Which is the best timing for a blink?', options: ['Long open hold, very fast half-closed-half', 'Equal time on every frame', 'Slow close, long closed hold', 'Blink every frame'], answer: 0, explain: 'Eyes stay open most of the time and blink quickly; irregular holds keep it natural.' },
  { q: 'Why is sub-pixel motion harder on an outer black outline?', options: ['Outlines cannot be animated', 'The outline color is always the edge, so there is no room for an in-between tone', 'Black is not in the palette', 'Engines remove outlines'], answer: 1, explain: 'With a solid outline the outer edge pixel never changes; do sub-pixel work inside the sprite instead.' },
  { q: 'At which size should you judge sub-pixel animation?', options: ['At maximum zoom', 'Only as a sprite sheet', 'At 1× and 2× in motion', 'It does not matter'], answer: 2, explain: 'The blending effect only happens when pixels are small enough for the eye to average.' },
]" />

## Key takeaways

- **Sub-pixel animation** moves color, not pixels: mid-tone edges place a shape between pixels.
- Use it for **slow motion**, **breathing**, **hair and cloth sway**, **shimmer** and **blinks**.
- A good blink is **open (long hold) → half → closed → half**, fast and irregular.
- Mid tones must sit **between** the two colors they blend; inside the sprite is safest.
- Judge it **small and in motion**; zoomed in it only looks like flicker.
