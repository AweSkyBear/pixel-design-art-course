# Pillow shading & banding (and fixes)

> After this lesson you can recognize the two most common shading mistakes in pixel art, explain
> why they look wrong, fix them step by step, and know the few situations where breaking the rule is
> perfectly fine.

## Why it matters

Post your first shaded sprite in any pixel art community and there is a good chance the first reply
says "pillow shading". The second might say "watch out for banding". Both terms sound like jargon,
but they describe real, visible problems: sprites that look puffy and shapeless, and shading that
looks like stripes instead of form.

Almost everyone makes these mistakes, because they come from good instincts used in the wrong way:
"edges should be darker" and "smooth gradients look nice". This lesson shows you why those
instincts fail at pixel scale and gives you reliable fixes.

## What pillow shading is

**Pillow shading** is shading from the **outline inward**: dark next to the outline all the way
around, lighter toward the center, lightest in the middle. It ignores the light source entirely. The
result looks like a stuffed cushion: puffy, flat at the same time, and lit from nowhere.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Pillow shaded: dark rings follow the outline, light in the center. Where is the light? Nowhere." :colors="{ k: '#141018', e: '#3b2440', d: '#7a3b4a', m: '#c46a4f', l: '#f2b37a', w: '#e8eef2' }" :rows="['.....kkkkkk.....', '...kkeeeeeekk...', '..keeddddddeek..', '.keddmmmmmmddek.', '.kedmmmmmmmmdek.', 'kedmmllllllmmdek', 'kedmlllwwlllmdek', 'kedmllwwwwllmdek', 'kedmllwwwwllmdek', 'kedmlllwwlllmdek', 'kedmmllllllmmdek', '.kedmmmmmmmmdek.', '.keddmmmmmmddek.', '..keeddddddeek..', '...kkeeeeeekk...', '.....kkkkkk.....']" />
<PixelArt verdict="good" caption="Shaded from a light source at the top-left: the same colors now describe a round, solid ball." :colors="{ k: '#141018', e: '#3b2440', d: '#7a3b4a', m: '#c46a4f', l: '#f2b37a', w: '#e8eef2' }" :rows="['.....kkkkkk.....', '...kkllllmmkk...', '..kllllllmmmmk..', '.klllwwllmmmmmk.', '.kllwwwllmmmmdk.', 'klllwllmmmmmmddk', 'klllllmmmmmmmddk', 'klllmmmmmmmmdddk', 'klmmmmmmmmmddddk', 'kmmmmmmmmmddddek', 'kmmmmmmmdddddeek', '.kmmmmdddddeedk.', '.kmmmdddddeeddk.', '..kmdddddeeddk..', '...kkddeeddkk...', '.....kkkkkk.....']" />
</div>

Same five colors, same pixel count, same outline. The only difference is the **logic** behind where
each value goes.

### Why it happens

- **Outline thinking.** You just drew an outline, so the next color naturally goes "inside the
  outline", and the next inside that.
- **No light decided.** Without a light direction, "darker at the edges" seems like a safe default.
- **Copying smooth gradients.** Center-lit gradients look fine in vector art; at pixel scale they
  become rings.

### Why it looks wrong

Light comes from **one side**, so one side of a real object is lit and the other is in shadow. The
outline is not a light source and not a shadow caster. When every edge is equally dark, the brain
gets no information about the form, so it reads the object as flat and puffy at the same time.

It also has a sneakier cost: pillow-shaded edges have **low contrast against the outline** all the
way around, so the silhouette gets heavier and muddier, especially at 1×.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Pillow-shaded slime: a rim of shadow all round. Puffy and lit from nowhere." :colors="{ k: '#1a1423', d: '#2e5c4b', g: '#4d9b54', l: '#a7d468', w: '#f4f1e8' }" :rows="['....kkkk....', '...kddddk...', '..kdggggdk..', '.kdgllllgdk.', '.kdgkllkgdk.', 'kdgglwwlggdk', 'kdggllllggdk', 'kddggggggddk', '.kkkkkkkkkk.']" />
<PixelArt verdict="good" caption="Lit from the top-left: shadow only where the form turns away from the light." :colors="{ k: '#1a1423', d: '#2e5c4b', g: '#4d9b54', l: '#a7d468', w: '#f4f1e8' }" :rows="['....kkkk....', '...kllggk...', '..klwlgggk..', '.klwlgggggk.', '.klgkggkgdk.', 'klggggggggdk', 'kgggggggggdk', 'kddgggggdddk', '.kkkkkkkkkk.']" />
</div>

### How to fix pillow shading

1. **Pick the light** and draw an arrow in a corner.
2. **Flatten** the object back to its base color. Fixing rings one by one rarely works.
3. **Place the terminator** on the side away from the light and fill the shadow side.
4. **Add the core shadow** just inside the shadow edge, and leave a lighter edge for bounce light.
5. **Paint the lit planes** facing the light, then a small highlight.
6. Check that the lit side touches the outline somewhere: **light reaching the edge** is the clearest
   sign you are not pillow shading.

## What banding is

**Banding** happens when rows of different colors run **parallel** to each other, with **the same
width** and **steps that line up**. Instead of reading as a smooth turn of form, the bands read as
separate stripes or as a thick, doubled outline. It most often appears when you shade by tracing a
copy of the outline one pixel inside it, or when you build a gradient by shifting each band by the
same amount every row.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Banded gradient: every band is 2 px wide and steps exactly with its neighbors. It reads as stripes." :colors="{ a: '#3b2440', b: '#7a3b4a', c: '#c46a4f', d: '#f2b37a', e: '#e8eef2' }" :rows="['eeeeeeddccbbaaaa', 'eeeeeddccbbaaaaa', 'eeeeddccbbaaaaaa', 'eeeddccbbaaaaaaa', 'eeddccbbaaaaaaaa', 'eddccbbaaaaaaaaa', 'ddccbbaaaaaaaaaa', 'dccbbaaaaaaaaaaa']" />
<PixelArt verdict="good" caption="Band widths vary and their edges do not line up, so the transition reads as one surface turning." :colors="{ a: '#3b2440', b: '#7a3b4a', c: '#c46a4f', d: '#f2b37a', e: '#e8eef2' }" :rows="['eeeeeeedddcccbba', 'eeeeeedddcccbbaa', 'eeeeedddcccbbbaa', 'eeeeddddccbbbaaa', 'eeedddccccbbaaaa', 'eedddcccbbbaaaaa', 'eddddccbbaaaaaaa', 'ddddcccbbaaaaaaa']" />
</div>

On a sprite, banding usually looks like this: a shadow band that copies the outline exactly, and a
second band that copies that one.

<div class="pixel-row">
<PixelArt verdict="bad" caption="Bands traced from the outline: reads as a thick double outline, not as a shadow." :colors="{ k: '#141018', e: '#3b2440', d: '#7a3b4a', m: '#c46a4f', l: '#f2b37a' }" :rows="['....kkkk....', '..kkllmekk..', '.klllmmmdek.', '.kllmmmmdek.', 'kllmmmmmmdek', 'klmmmmmmmdek', 'kmmmmmmmmdek', 'kmmmmmmmmdek', '.kmmmmmmdek.', '.kmddddddek.', '..kkeeeekk..', '....kkkk....']" />
<PixelArt verdict="good" caption="Shadow shaped by the form: widths vary, the core shadow sits inside, the steps do not mirror the outline." :colors="{ k: '#141018', e: '#3b2440', d: '#7a3b4a', m: '#c46a4f', l: '#f2b37a', w: '#e8eef2' }" :rows="['....kkkk....', '..kkllllkk..', '.kllwwllmmk.', '.klwwllmmmk.', 'kllwllmmmmdk', 'kllllmmmmmdk', 'klmmmmmmmddk', 'kmmmmmmmddek', '.kmmmmmddek.', '.kmmddddeek.', '..kkdeeekk..', '....kkkk....']" />
</div>

### How to fix banding

- **Vary band widths.** A shadow is wider where the form turns slowly and narrower where it turns
  sharply. Equal widths everywhere look mechanical.
- **Break alignment.** Make sure the steps of one band do not sit exactly next to the steps of the
  next. Offset them by a pixel here and there.
- **Use fewer colors.** Banding often comes from having too many ramp steps for the size. At 12 px,
  four values with wider clusters beat seven one-pixel stripes.
- **Do not trace the outline.** Shade from the light, not from the edge.
- **Consider anti-aliasing or dithering** for large smooth gradients, which you will learn in
  [Module 05](/modules/05-aa-dithering/).

::: tip 🔍 Zoom out
Both problems are easier to see at 1×. Pillow shading makes the 1× sprite look like a blurry
blob with a dark halo; banding makes it look striped or double-outlined. Check the small preview
after every shading pass.
:::

## When it is fine to break the rule

"No pillow shading" is a guideline with a reason, not a law. Center-lit shading is correct or
acceptable when:

- **The light really is in front.** A camera flash, a character lit by a lantern held toward the
  viewer, or a glowing object lights the center most. Center-bright is then physically right.
- **The object is glowing or emissive.** A fireball, a magic orb or a lit lamp is brightest in the
  middle because the light comes **from inside**.
- **Tiny UI icons and coins.** At 8–12 px a front-lit "shiny" look can read better than a directional
  one, and icons often sit outside the game world's lighting anyway.
- **A deliberate style.** Some soft, cute or retro styles use gentle center lighting on purpose. If
  it is consistent across the whole game, it is a style, not a mistake.

<PixelArt caption="Acceptable: a 10×10 coin icon, front-lit as if it shines toward the viewer." :colors="{ k: '#1a1423', d: '#f08a4b', m: '#ffd166', l: '#fff1a8', w: '#ffffff' }" :rows="['..kkkkkk..', '.kddddddk.', 'kdmmmmmmdk', 'kdmllllmdk', 'kdmlwwlmdk', 'kdmlwwlmdk', 'kdmllllmdk', 'kdmmmmmmdk', '.kddddddk.', '..kkkkkk..']" />

The difference between a choice and a mistake is that you can **say why**.

::: tip 🎮 In real games
Many games draw collectible coins and gems with a bright center and darker rim so they pop as
"pickups", while every character and prop in the same game is lit from one direction. The contrast
in lighting style is part of what makes pickups stand out.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Fixing a pillow-shaded ball"
  :colors="{ k: '#141018', e: '#3b2440', d: '#7a3b4a', m: '#c46a4f', l: '#f2b37a', w: '#e8eef2' }"
  :steps="[
    { label: 'The problem', rows: ['.....kkkkkk.....', '...kkeeeeeekk...', '..keeddddddeek..', '.keddmmmmmmddek.', '.kedmmmmmmmmdek.', 'kedmmllllllmmdek', 'kedmlllwwlllmdek', 'kedmllwwwwllmdek', 'kedmllwwwwllmdek', 'kedmlllwwlllmdek', 'kedmmllllllmmdek', '.kedmmmmmmmmdek.', '.keddmmmmmmddek.', '..keeddddddeek..', '...kkeeeeeekk...', '.....kkkkkk.....'], say: 'A classic pillow shaded ball. Rings of color follow the outline, and the brightest spot is dead center. There is no light source.' },
    { label: 'Flatten', rows: ['.....kkkkkk.....', '...kkmmmmmmkk...', '..kmmmmmmmmmmk..', '.kmmmmmmmmmmmmk.', '.kmmmmmmmmmmmmk.', 'kmmmmmmmmmmmmmmk', 'kmmmmmmmmmmmmmmk', 'kmmmmmmmmmmmmmmk', 'kmmmmmmmmmmmmmmk', 'kmmmmmmmmmmmmmmk', 'kmmmmmmmmmmmmmmk', '.kmmmmmmmmmmmmk.', '.kmmmmmmmmmmmmk.', '..kmmmmmmmmmmk..', '...kkmmmmmmkk...', '.....kkkkkk.....'], say: 'Do not patch the rings. Fill the whole ball with the base color and start again with a decision: light from the top left.' },
    { label: 'Shadow side', rows: ['.....kkkkkk.....', '...kkmmmmmmkk...', '..kmmmmmmmmmmk..', '.kmmmmmmmmmmmmk.', '.kmmmmmmmmmmmdk.', 'kmmmmmmmmmmmmddk', 'kmmmmmmmmmmmmddk', 'kmmmmmmmmmmmdddk', 'kmmmmmmmmmmddddk', 'kmmmmmmmmmdddddk', 'kmmmmmmmdddddddk', '.kmmmmddddddddk.', '.kmmmdddddddddk.', '..kmdddddddddk..', '...kkddddddkk...', '.....kkkkkk.....'], say: 'The shadow goes only on the side away from the light. Notice the band is wide at the bottom and thin at the top: its width follows the form, not the outline.' },
    { label: 'Core shadow', rows: ['.....kkkkkk.....', '...kkmmmmmmkk...', '..kmmmmmmmmmmk..', '.kmmmmmmmmmmmmk.', '.kmmmmmmmmmmmdk.', 'kmmmmmmmmmmmmddk', 'kmmmmmmmmmmmmddk', 'kmmmmmmmmmmmdddk', 'kmmmmmmmmmmddddk', 'kmmmmmmmmmddddek', 'kmmmmmmmdddddeek', '.kmmmmdddddeedk.', '.kmmmdddddeeddk.', '..kmdddddeeddk..', '...kkddeeddkk...', '.....kkkkkk.....'], say: 'The darkest value becomes a short core shadow inside the lower right, not a ring around everything. The edge outside it stays lighter, which reads as bounce light.' },
    { label: 'Light planes', rows: ['.....kkkkkk.....', '...kkllllmmkk...', '..kllllllmmmmk..', '.klllllllmmmmmk.', '.klllllllmmmmdk.', 'kllllllmmmmmmddk', 'klllllmmmmmmmddk', 'klllmmmmmmmmdddk', 'klmmmmmmmmmddddk', 'kmmmmmmmmmddddek', 'kmmmmmmmdddddeek', '.kmmmmdddddeedk.', '.kmmmdddddeeddk.', '..kmdddddeeddk..', '...kkddeeddkk...', '.....kkkkkk.....'], say: 'The planes facing the light get the light value, and it reaches all the way to the outline at the top left. Light touching the edge is the clearest sign you are not pillow shading.' },
    { label: 'Highlight', rows: ['.....kkkkkk.....', '...kkllllmmkk...', '..kllllllmmmmk..', '.klllwwllmmmmmk.', '.kllwwwllmmmmdk.', 'klllwllmmmmmmddk', 'klllllmmmmmmmddk', 'klllmmmmmmmmdddk', 'klmmmmmmmmmddddk', 'kmmmmmmmmmddddek', 'kmmmmmmmdddddeek', '.kmmmmdddddeedk.', '.kmmmdddddeeddk.', '..kmdddddeeddk..', '...kkddeeddkk...', '.....kkkkkk.....'], say: 'A small highlight cluster in the lit area, about a third of the way in, toward the light. Not in the center.' },
    { label: 'Compare', say: 'Same six colors as the first step. The pillow version was lit from nowhere. This one has a clear light, a turning form and a clean silhouette at 1 times size.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="FY-XtO3s-RQ" title="Pixel Art Tips #10: Pillow-shading" author="SolarLune" />

A short explanation of the same problem from another artist. Pause on each example and decide where
the light should come from before the fix is shown.

## Try it

Below, paint a pillow-shaded blob on purpose on the left (dark rings around the edge, light center).
Then, on the right, paint the same blob lit from the top-right. Make the light touch the outline on
the upper right, place a core shadow on the lower left, and avoid bands that copy the outline. Which
one reads better at 1×?

<PixelEditor :width="36" :height="18" palette="ramp8" id="m04-l03-pillow" title="Pillow versus lit" />

## Common pitfalls

::: warning Patching instead of repainting
Nudging a few pixels of a pillow-shaded sprite usually leaves rings behind. Flatten to the base color
and reshade from the light.
:::

::: warning Fixing pillow shading by adding more rings
More, thinner rings make it smoother pillow shading, not better shading. The problem is the logic,
not the number of colors.
:::

::: warning Bands of identical width
Even when lit from one side, a shadow band that is exactly one pixel wide everywhere reads as an
outline. Vary widths with the form.
:::

::: warning Too many ramp steps for the size
Seven colors on a 12 px ball must become one-pixel stripes. Use fewer values in bigger clusters.
:::

## Quiz

<Quiz :questions="[
  { q: 'What defines pillow shading?', options: ['Shading from the outline inward, dark around every edge, ignoring the light source', 'Using more than five colors', 'Shading with dithering', 'Using a light source from below'], answer: 0, explain: 'Pillow shading darkens every edge equally and lights the center, so there is no light direction.' },
  { q: 'Which is the quickest sign that a sprite is NOT pillow shaded?', options: ['The highlight is in the exact center', 'The lit side reaches the outline on the side facing the light', 'All edges are dark', 'It has an outline'], answer: 1, explain: 'When light reaches the edge on one side and shadow on the other, there is a real light direction.' },
  { q: 'What is banding?', options: ['Using a palette with bands of hue', 'Parallel color bands of equal width whose steps line up, reading as stripes or a doubled outline', 'Animating a sprite in layers', 'Shading with only two colors'], answer: 1, explain: 'Banding comes from parallel, equal-width bands, often traced from the outline.' },
  { q: 'When is center-lit, pillow-like shading acceptable?', options: ['Never', 'Only on characters', 'When the object glows, the light is in front, or for small front-lit icons and deliberate styles', 'Whenever you have little time'], answer: 2, explain: 'If the light really is in front or inside the object, center-bright is correct. Just be able to say why.' },
  { q: 'What is the best first step to fix a pillow-shaded sprite?', options: ['Add a darker outline', 'Add more ring colors', 'Dither the rings', 'Flatten it to the base color and reshade from a chosen light'], answer: 3, explain: 'Starting from a flat base with a decided light is faster and more reliable than patching rings.' },
]" />

## Key takeaways

- **Pillow shading** shades from the outline inward and ignores the light; it looks puffy and flat.
- Fix it by **flattening**, choosing a light, and shading **from the light**, letting light reach the edge.
- **Banding** is parallel, equal-width bands with aligned steps; fix it by **varying widths**,
  **breaking alignment** and **using fewer values**.
- Never shade by **tracing the outline**.
- Center lighting is fine for **glowing objects, front light, small icons and deliberate styles**, as
  long as you can say why.
