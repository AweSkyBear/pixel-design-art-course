# Metal, glass & gems

> After this lesson you can make an object read as polished metal, clear glass or a cut gem, using
> contrast, reflections, sharp specular highlights and a few transparency tricks.

## Why it matters

Shiny things are everywhere in pixel art: swords, coins, armor, potions, windows, treasure. They
are also the materials beginners most often get wrong. A "steel" sword shaded with three soft greys
looks like a plastic toy. A potion bottle filled with light blue looks like a block of ice. A gem
shaded like a ball looks like a candy.

All three materials share one idea: they do not have much color of their own. **They show you
their surroundings.** Metal reflects the world, glass lets you see through it, and gems do both while
bouncing light around inside. Once you draw *what they reflect and transmit* instead of the object
itself, they snap into place.

## Metal: contrast and reflection

Matte objects (cloth, wood, clay) get brighter where they face the light and darker where they turn
away, in a smooth sweep. Polished metal does not. It acts like a curved mirror: its surface shows
a squashed picture of the environment. Outdoors that picture is usually **bright sky on top, a
dark horizon band in the middle, and the ground below**.

That gives metal its signature look: **very high contrast with sharp jumps**. Bright values sit
right next to very dark ones, with almost no mid-tones in between.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Pillow-shaded grey: low contrast, light in the center, soft rings. Reads as plastic or stone, not metal." :colors="{ k: '#1a1423', u: '#6b4e71', l: '#a8a0b8', w: '#f4f1e8' }" :rows="[
  '....kkkk....',
  '..kkuuuukk..',
  '.kuuuuuuuuk.',
  '.kuulllluuk.',
  'kuulllllluuk',
  'kuullwwlluuk',
  'kuullwwlluuk',
  'kuulllllluuk',
  '.kuulllluuk.',
  '.kuuuuuuuuk.',
  '..kkuuuukk..',
  '....kkkk....',
]" />
<PixelArt verdict="good" caption="Chrome: sky reflected on top, a hard dark horizon band, ground below, reflected light at the bottom." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', l: '#a8a0b8', w: '#f4f1e8' }" :rows="[
  '....kkkk....',
  '..kkllllkk..',
  '.klwwlllllk.',
  '.klwllllluk.',
  'klllllllluuk',
  'kppppppppppk',
  'kuuuuuuuuppk',
  'kuuuuuuuuppk',
  '.kluuuuuupk.',
  '.klluuuuppk.',
  '..kkllppkk..',
  '....kkkk....',
]" />
</div>

Notice the chrome ball uses **one more color** but far fewer soft transitions. The horizon line runs
straight across because the ball is reflecting a flat horizon; if the ball were in a cave, it would
reflect something else. You do not need to be realistic, only consistent.

Practical recipes for metal:

- **Use your full value range.** Darkest dark and lightest light, often touching each other.
- **Stretch reflections along the form.** On a cylinder (a sword blade, a pipe) reflections become
  long bands running along its length. On a sphere they curve.
- **Tint by metal type.** Steel and silver: neutral or slightly cool ramp. Gold: a ramp from dark
  brown-red through orange to pale yellow. Copper: red-orange. The *structure* (hard bands, bright
  specular) is the same; only the hue changes.
- **Hold back texture.** Scratches and dents are a garnish. Polished metal is smooth; a single
  scratch says more than twenty.

## Specular highlights

A **specular highlight** is the direct reflection of the light source itself: the brightest, smallest
spot on a shiny surface. On matte surfaces there is no true specular. On metal, glass and gems it is
the single strongest clue that the surface is shiny.

Specular rules:

- **Tiny and sharp.** One to three pixels, or a thin line on a long object. Big soft highlights
  read as matte.
- **Brightest color in the image**, usually your white.
- **Right next to a dark value.** The contrast is what makes it sparkle.
- **Consistent position.** It sits where the surface faces the light; all shiny objects in the scene
  should agree.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Soft, broad bands with no specular line. This bar could be wood or painted plastic." :colors="{ k: '#1a1423', u: '#6b4e71', l: '#a8a0b8' }" :rows="[
  'kkkkkkkkkkkkkkkk',
  'kuuuuuuuuuuuuuuk',
  'kllllllllllllllk',
  'kllllllllllllllk',
  'kuuuuuuuuuuuuuuk',
  'kuuuuuuuuuuuuuuk',
  'kkkkkkkkkkkkkkkk',
]" />
<PixelArt verdict="good" caption="Polished bar: a white specular line, a dark band right below it, reflected light at the bottom. One broken pixel suggests a scratch." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', l: '#a8a0b8', w: '#f4f1e8' }" :rows="[
  'kkkkkkkkkkkkkkkk',
  'kllllllllllllllk',
  'kwwwwwwlwwwwwwwk',
  'kuuuuuuuuuuuuuuk',
  'kppppppppppppppk',
  'kuuuuuuuuuuuuuuk',
  'kkkkkkkkkkkkkkkk',
]" />
</div>

::: tip 🔍 Zoom out
At 1× a specular highlight should "ping". If you have to look for it, it is not bright enough or not
surrounded by enough dark. If it is the first thing you see on a matte object, remove it.
:::

## Glass: show what is behind it

Glass is hard because it is mostly *not there*. The trick is to draw **the background, slightly
changed**, plus a few clues that a surface exists:

1. **See-through body.** Inside the glass, show the background, tinted a little toward the glass
   color and usually a little lighter or darker.
2. **Refraction shift.** Lines behind the glass (a table edge, a window frame) jump by a pixel
   where they pass behind it. This tiny offset is very convincing.
3. **Light rims instead of black outlines.** Thick glass edges catch light. A pale or tinted rim
   reads as glass; a black outline reads as a solid object.
4. **Sharp highlight streaks.** A long thin highlight on one side (the window reflection) and
   maybe one small specular dot.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Opaque glass: a flat light-blue fill with a black outline. It hides the background, so it reads as ice or plastic." :colors="{ k: '#1a1423', s: '#7fd1e8', B: '#1f3f6e', t: '#d9a066' }" :rows="[
  'BBBBBBBBBBBB',
  'BBBkkkkkkBBB',
  'BBBksssskBBB',
  'BBksssssskBB',
  'BBksssssskBB',
  'BBksssssskBB',
  'BBksssssskBB',
  'ttkssssssktt',
  'ttkssssssktt',
  'ttkssssssktt',
  'ttkkkkkkkktt',
  'tttttttttttt',
]" />
<PixelArt verdict="good" caption="Glass jar: the wall shows through, tinted lighter; the table edge inside is shifted down a pixel; light rims; a streak and a dot of highlight." :colors="{ s: '#7fd1e8', b: '#3b7dd8', B: '#1f3f6e', t: '#d9a066', w: '#f4f1e8' }" :rows="[
  'BBBBBBBBBBBB',
  'BBBswwwwsBBB',
  'BBBsbbbbsBBB',
  'BBswbbbbbsBB',
  'BBswbbbbbsBB',
  'BBsbbbbbbsBB',
  'BBsbbbbbbsBB',
  'ttsbbbbbbstt',
  'ttsttttttstt',
  'ttsttttwtstt',
  'ttsssssssstt',
  'tttttttttttt',
]" />
</div>

Colored glass (a red potion, a green bottle) works the same way: the liquid is a color layer over
the background. Draw the liquid as its own darker, more saturated shape, keep the highlight streak
across both glass and liquid, and leave a little clear glass above the liquid line so the viewer
can compare.

::: tip 🖌️ Studio tip
In Aseprite, LibreSprite and Pixelorama you can prototype glass with a semi-transparent layer,
but pixel art works with a fixed palette, so finish by picking the closest palette color for each
pixel ("flatten and repaint"). The in-browser editor has no opacity at all, which is great practice:
you have to decide the tinted color yourself.
:::

## Gems: facets and inner light

A cut gem has flat **facets**, each a small plane that is either lit, in shadow, or flashing a
reflection. Shading a gem like a sphere (smooth rings) kills it instantly. Shade it like a **cube
with many sides**: each facet gets one flat value, and neighboring facets contrast hard.

Gems also do something unusual: light enters the top, bounces inside, and comes out the bottom.
So the **lower half often glows** on the side away from the light, the opposite of a normal object.
That inner light is what makes a gem look precious instead of like colored glass.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Pillow-shaded gem: concentric rings, light in the middle. It reads as a soft candy." :colors="{ k: '#1a1423', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', w: '#f4f1e8' }" :rows="[
  '...kkkkkk...',
  '..kdrrrrdk..',
  '.kdrrrrrrdk.',
  'kdrroooorrdk',
  'kdrrowworrdk',
  '.kdrroorrdk.',
  '..kdrrrrdk..',
  '...kdrrdk...',
  '....kddk....',
  '.....kk.....',
]" />
<PixelArt verdict="good" caption="Faceted gem: flat facets with hard edges, light crown facets on the left, inner glow in the lower half, two sparkles." :colors="{ k: '#1a1423', p: '#3d2b4a', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', w: '#f4f1e8' }" :rows="[
  '...kkkkkk...',
  '..kwoorrdk..',
  '.kwoorrrddk.',
  'kooorrrrdddk',
  'kddddddddddk',
  '.krroodddpk.',
  '..kroodddk..',
  '...krwdpk...',
  '....kodk....',
  '.....kk.....',
]" />
</div>

| Material | Value range | Edges between values | Specular | Special trick |
| --- | --- | --- | --- | --- |
| Matte (cloth, clay) | Narrow, mid-tones | Soft, gradual | None | Texture does the talking |
| Metal | Full, darkest to lightest | Hard bands | Small, white, next to dark | Reflect the environment |
| Glass | Mostly the background's | Thin light rims | Streak plus dot | Show and shift what is behind |
| Gem | Full, saturated | Hard facets | Sparkle on a facet corner | Inner glow in the lower half |

::: tip 🎮 In real games
Treasure and pickups often add a one-pixel "glint" that travels across the object every few seconds,
or a sparkle that blinks on a facet corner. It is cheap to animate (two or three frames) and tells the
player "valuable, grab me". You will learn the timing for this in
[Module 08](/modules/08-animation/).
:::

## ▶ Walkthrough

<PixelPlayer
  title="Cutting a ruby, facet by facet"
  :colors="{ k: '#1a1423', p: '#3d2b4a', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', w: '#f4f1e8' }"
  :steps="[
    { label: 'Silhouette', rows: ['...kkkkkk...', '..k......k..', '.k........k.', 'k..........k', 'k..........k', '.k........k.', '..k......k..', '...k....k...', '....k..k....', '.....kk.....'], say: 'A classic cut gem: a short flat crown on top, a long pointed pavilion below. The silhouette alone already says gem.' },
    { label: 'Base red', rows: ['...kkkkkk...', '..krrrrrrk..', '.krrrrrrrrk.', 'krrrrrrrrrrk', 'krrrrrrrrrrk', '.krrrrrrrrk.', '..krrrrrrk..', '...krrrrk...', '....krrk....', '.....kk.....'], say: 'One flat mid red. Gems are saturated, so we start from a strong color rather than a grey.' },
    { label: 'Girdle line', rows: ['...kkkkkk...', '..krrrrrrk..', '.krrrrrrrrk.', 'krrrrrrrrrrk', 'kddddddddddk', '.krrrrrrrrk.', '..krrrrrrk..', '...krrrrk...', '....krrk....', '.....kk.....'], say: 'A dark line where crown meets pavilion. This hard edge is the first facet boundary and it tells us the surface is cut, not round.' },
    { label: 'Crown facets', rows: ['...kkkkkk...', '..kooorrdk..', '.kooorrrddk.', 'kooorrrrdddk', 'kddddddddddk', '.krrrrrrrrk.', '..krrrrrrk..', '...krrrrk...', '....krrk....', '.....kk.....'], say: 'Light comes from the top left. The crown facets facing it turn orange, the ones facing away turn dark red. Each facet is one flat value with a hard edge.' },
    { label: 'Pavilion and inner glow', rows: ['...kkkkkk...', '..kooorrdk..', '.kooorrrddk.', 'kooorrrrdddk', 'kddddddddddk', '.krrooddddk.', '..kroodddk..', '...kroddk...', '....kodk....', '.....kk.....'], say: 'In the lower half a band of light facets runs down the middle. That is light that entered the top and bounced back out. It makes the gem glow from inside.' },
    { label: 'Sparkles', rows: ['...kkkkkk...', '..kwoorrdk..', '.kwoorrrddk.', 'kooorrrrdddk', 'kddddddddddk', '.krrooddddk.', '..kroodddk..', '...krwddk...', '....kodk....', '.....kk.....'], say: 'White specular pixels on the top left facet edge, and one sparkle in the glow below. They sit right next to darker values so they ping.' },
    { label: 'Deepest accents', rows: ['...kkkkkk...', '..kwoorrdk..', '.kwoorrrddk.', 'kooorrrrdddk', 'kddddddddddk', '.krroodddpk.', '..kroodddk..', '...krwdpk...', '....kodk....', '.....kk.....'], say: 'Two deep purple pixels on the far side of the pavilion push the contrast to its maximum. Now the gem uses the full range from purple to white.' },
    { label: 'Judge at 1x', say: 'At real size you see sharp light and dark patches, a glow and a sparkle. No smooth gradients anywhere, and that is exactly why it reads as cut stone.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="Kcpsnm_e7yM" title="How to draw METAL in Pixel Art" author="Mislav | 1 Bit Studio" />

A very short demo. Notice how few mid-tones the finished metal uses.

## Try it

Pick **one** shiny object and draw it at 16×16: a steel ball, a gold coin, a glass bottle on a
colored background, or a cut gem. Then check it against the table above: is your value range full?
Are the edges between values hard? Is there one small specular highlight right next to a dark value?

<PixelEditor :width="16" :height="16" palette="craft16" id="m07-l02-shiny" title="Something shiny" />

::: details Hint
For glass, paint the background first (two colors, for example a blue wall above a sand table),
then draw the bottle over it using lighter versions of those same background colors inside the
bottle. Do not forget to shift the table line by one pixel inside the glass.
:::

## Common pitfalls

::: warning Metal with mid-tones only
Three neighboring greys in smooth bands read as plastic. Push the darkest and lightest values
next to each other and drop some of the middle steps.
:::

::: warning Glass filled with a solid color
If you cannot see the background through it, it is not glass. Draw the background inside first,
then tint it.
:::

::: warning Highlights everywhere
Several big white patches dilute the shine. One specular point (or line) per object, plus maybe a
second smaller one, is plenty.
:::

::: warning Shading gems like spheres
Round gradients make gems look soft. Use flat facets with hard edges and an inner glow on the side
away from the light.
:::

## Quiz

<Quiz :questions="[
  { q: 'What most makes polished metal read as metal?', options: ['Lots of scratches', 'High contrast with hard jumps between reflected values', 'A gray color', 'A thick black outline'], answer: 1, explain: 'Metal mirrors its surroundings, so bright and dark reflections sit next to each other with few mid-tones. Scratches are just a garnish.' },
  { q: 'A good specular highlight is...', options: ['Large and soft, in the center of the object', 'Placed on the shadow side', 'Tiny, the brightest value, right next to a dark value', 'Drawn in the outline color'], answer: 2, explain: 'Specular highlights are the reflected light source: small, sharp and maximally bright, which is why they need a dark neighbor.' },
  { q: 'Which trick best sells transparent glass?', options: ['A black outline and a solid light-blue fill', 'Showing the background inside, tinted, with lines shifted by a pixel', 'Dithering the whole object', 'Using only white'], answer: 1, explain: 'Glass is mostly see-through. Show the background, tinted, and offset straight lines behind it slightly to suggest refraction.' },
  { q: 'Why does the lower half of a cut gem often have light facets on the side away from the light?', options: ['Light enters the top, bounces inside and exits through the bottom', 'It is a mistake that looks nice', 'The ground is always bright', 'Gems are always lit from below'], answer: 0, explain: 'Internal reflection makes gems glow from inside. Drawing that inner light is what separates a gem from colored glass.' },
  { q: 'Steel and gold should differ mainly in...', options: ['The structure of their reflections', 'Whether they get specular highlights', 'The hue of their ramp', 'Their texture'], answer: 2, explain: 'Both are polished metals with the same hard-banded structure and sharp specular. Only the hue of the ramp changes.' },
]" />

## Key takeaways

- Shiny materials show their **surroundings**: metal reflects, glass transmits, gems do both.
- **Metal** = full value range, hard bands, reflections stretched along the form.
- **Specular** = tiny, brightest, next to dark, consistent with the light.
- **Glass** = tinted background inside, a one-pixel refraction shift, light rims, a streak highlight.
- **Gems** = flat facets with hard edges, plus an inner glow on the side away from the light.
