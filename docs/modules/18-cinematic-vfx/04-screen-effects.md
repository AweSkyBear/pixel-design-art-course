# Hit-stop, shake, flashes & transitions

> After this lesson you can make a simple hit feel heavy with a handful of screen effects, move between
> places with four classic transitions, and do both without harming anyone who is sensitive to flashes.

## Why it matters

You can draw a perfect hammer blow and still feel nothing. The reason is that a screen has no weight. In
real life you would hear the blow and feel it in your feet. Screen effects replace those missing senses.
They do not change the drawing. They change **time, the frame and the picture as a whole**.

Here is one blow, twice. The fighter uses exactly the same drawings on both sides.

<PixelScene scene="hit-compare" caption="Left: only the drawings. Right: hit-stop, impact frame, white silhouette, spark, speed lines, punch frame and shake. 20 ticks per second, so one tick is 50 ms." />

Set the speed to one quarter and watch only the right side. The blow lands at tick 39. Everything you are
about to read happens in the next second.

## Hit-stop: freeze the moment

**Hit-stop** means that both characters freeze at the moment of contact. The right side holds for five
ticks, which is 250 milliseconds. The left side goes on at once.

It sounds like a mistake, but it works, because a pause at the point of contact gives the brain time to
register it. Three details make it better:

- Freeze the **contact** drawing: hammer on the shell, target squashed. Not the frame before it.
- Let small things live on. The sparks crawl at a third of their speed, and the beetle shivers one pixel to
  the left and right.
- Match the length to the weight of the blow.

| Blow | Hit-stop | At 12 fps in an editor |
| --- | --- | --- |
| Quick jab | 30–60 ms | none, or 1 frame |
| Normal hit | 60–120 ms | 1 frame |
| Heavy hit | 150–250 ms | 2–3 frames |
| Final blow of a fight | 300–500 ms | 4–6 frames |

::: tip 🎮 In real games
In a game, hit-stop is done in code, not in the sprite sheet. Tell the programmer which frame is the
contact frame and how many milliseconds it should hold. In a cutscene or an animation, just duplicate the
frame.
:::

## The impact frame

An **impact frame** replaces the whole picture for one tick with a graphic version of itself: two colors,
silhouettes, a star, a few wedges. Animators use it because the eye remembers the last strong shape.

<div class="pixel-row">
<PixelArt verdict="good" caption="Two colors. Silhouettes, a star and a few wedges that point at the contact point. Clear in 50 ms." :colors="{ k: '#1a1423', c: '#7fd1e8' }" :rows="[
  'kkkkkkkkkcckkkkkkkckkkkkkkkccc',
  'ckkkkkkkkkckkkkkkkkkkkkkkkcccc',
  'cckkkkkkkkkkkkkkkkkkkkkkkkcccc',
  'ccckkkkkkkkkkkkkkkkkkkkkkccckk',
  'cccckkkkkkkkkkkkkkkkkkkkccckkk',
  'kcccckkkkkkkkkkkkkkkkkkkckkkkk',
  'kkkccckkkkkkkkkkkkkkkkkckkkkkk',
  'kkkkkcckkkkkkkkkkkkkkkckkkkkkk',
  'kkkkkkkckkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkckkkkkkkkkkkkkk',
  'kkkkkcckkkkkkckcckkkkkkkkkkkcc',
  'kkkkkcckkkkkkcccccckkkkkkkkkkk',
  'cckkcccccckkccckcckkkkkkkkkkkk',
  'kkkckcckkkkccckkkccckkkcccckkk',
  'kkkkkcckkkkkkcckccckkkcccccckk',
  'kkkkckkckkkkcccccckkkccccccckk',
  'kkkckkkckkkkkkcckckkkkckckckkk',
  'kkkkkkkkkkkkkkkckkkkkkkkkkccck',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkccc',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkc',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
]" />
<PixelArt verdict="bad" caption="Full scene, full color and a pale veil on top. Nothing is simplified, so in one tick nothing is read." :colors="{ g: '#a8a0b8', r: '#c83f49', y: '#ffd166', n: '#1f3f6e', c: '#7fd1e8', e: '#2e5c4b' }" :rows="[
  'gngngngngngngngngngngngngngngn',
  'ngngngngngngngngngngngngngngng',
  'gngngngngngngngngngngngngngngn',
  'ngngngngngngngngngngngngngngng',
  'gngngngngngngngngngngngngngngn',
  'ngngngngngngngngngngngngngngng',
  'gngngngngngngngngngngngngngngn',
  'ngngngngngngngngngngngngngngng',
  'gngngngngngngngngngngngngngngn',
  'ngngngngngngngngngngngngngngng',
  'gngngngngngngngygngngngngngngn',
  'ngngngngcgngngnyngngngngngngng',
  'gngngngcgngngyyygygngngngngngn',
  'ngngngcgcgcgngyyyyngngngngngng',
  'gngngcgcgngyyyyyyyyygrgrgngngn',
  'ngngngngcgngnyyyygngrgrgrgngng',
  'gngngngngcgngygyyygrgrgrgngngn',
  'ngngngngngngngnyngngngngngngng',
  'gegegegegegegegygegegegegegege',
  'egegegegegegegegegegegegegegeg',
  'gegegegegegegegegegegegegegege',
  'egegegegegegegegegegegegegegeg',
]" />
</div>

In the scene it is tick 40: near-black and grey-blue, only in the right panel. Fill the characters with one
color, delete the background, and let every wedge point at the contact. Do not reach for red. Strongly
saturated red is the most problematic color for photosensitive people.

For the next two ticks, the normal picture is back, but the beetle is a **white silhouette**. This is the
hit flash from [Attacks and smears](/modules/09-character-animation/03-attacks-smears). It covers only the
target.

## Shake with a decay curve

Shake moves the finished picture as one piece, by **whole pixels**. Constant shaking feels like a broken
monitor. A blow needs a big first push and then a quick rest:

| Tick after the freeze | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Sideways | +4 | −3 | +3 | −2 | +2 | −1 | +1 |
| Up or down | +1 | −2 | +1 | +1 | −1 | 0 | 0 |

- Change direction every tick, and make each step the same size or smaller than the one before.
- Push first **in the direction of the blow**.
- Start when the freeze **ends**. During the freeze, stillness is the effect.
- Four pixels are plenty on a 160-pixel picture. Move the background a little beyond the border of your
  canvas, or fill the uncovered edge with a dark color.

Offer an option to switch shake off when you put it in a game. Some players get motion sick.

## Speed lines and the punch frame

**Speed lines** here are wedges that start at the border of the panel and point at the contact. They stop
well before it, so there is a clear hole of about 50 pixels around the action. They live for four ticks and
change their angles on the way.

<div class="pixel-row">
<PixelArt verdict="good" caption="Wedges start at the border and stop well before the action. Uneven spacing, open middle." :colors="{ w: '#f4f1e8', o: '#f08a4b', n: '#1f3f6e' }" :rows="[
  'nnnnnnwnnnnnwnnnnnnnnnnnwnnnnnnn',
  'nnnnnnnwnnnnnnnnnnnnnnnwnnnnnnnn',
  'nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnw',
  'nnnnnnnnnnnnnnnnnnnnnnnnnnnnnwwn',
  'nnnnnnnnnnnnnnnnnnnnnnnnnnnnwnnn',
  'nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn',
  'nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnww',
  'wnnnnnnnnnnnnnnnnnnnnnnnnnnnwnnn',
  'wwwwnnnnnnnnnnnoonnnnnnnnnnnnnnn',
  'nnnnnnnnnnnnnnnoonnnnnnnnnnnnnnn',
  'nnnnnnnnnnnnnnoooooonnnnnnnnnnnn',
  'nnnnnnnnnnnnnonoonnnnnnnnnnnnnnn',
  'nnnnnnnnnnnnnnnoonnnnnnnnwwwwwww',
  'wwwwwnnnnnnnnnonnonnnnnnnnnnnnww',
  'wnnnnnnwnnnnnonnnonnnnnnnnnnnnnn',
  'nnnwwnnnnnnnnnnnnnnnnnnnnnnnnnnn',
  'wwwnnnnnnnnnnnnnnnnnnnnnnnnnnnnn',
  'wnnnnnnnnnnnnnnnnnnnnnnnnnwnnnnn',
  'nnnnnnnnnnnnnnnnnnnnnnnnnnnnwnnn',
  'nnnnnnnnnnnnnnnnnnnnnnnnnnnnnwwn',
  'nnnnnnnnnnnnnnnnnnnnnnnnwnnnnnww',
  'nnnnnnnnnnnnnnnnnnwnnnnnnwnnnnnn',
]" />
<PixelArt verdict="bad" caption="Even lines that run through the character. They cover the one thing they should point at." :colors="{ w: '#f4f1e8', o: '#f08a4b', n: '#1f3f6e' }" :rows="[
  'nnnnnwnnnnnnnnnnwnnnnnnnnnnwnnnn',
  'nnnnnnwnnnnnwnnnwnnnwnnnnnwnnnnn',
  'nnnnnnnwnnnnnnnnwnnnnnnnnwnnnnnn',
  'nnnnnnnnwnnnnnnnwnnnnnnnwnnnnnnn',
  'nnnnnnnnnwnnnwnnwnnwnnnwnnnnnnnn',
  'nwwnnnnnnnwnnnnnwnnnnnwnnnnnnnww',
  'nnnnwnnnnnnwnnwnwnwnnwnnnnnnwnnn',
  'nnnnnnwnnnnnwnnnwnnnwnnnnnwnnnnn',
  'nnnnnnnnnwnnnwnownnwnnnwnnnnnnnn',
  'nnnnnnnnnnnwnnwoonwnnwnnnnnnnnnn',
  'nnnnnnnnnnnnnnoooooonnnnnnnnnnnn',
  'wwwwwwwwwwwwwwnoonwwwwwwwwwwwwww',
  'nnnnnnnnnnnnnnnoonnnnnnnnnnnnnnn',
  'nnnnnnnnnnnwnnwnnownnwnnnnnnnnnn',
  'nnnnnnnnnwnnnwnnwonwnnnwnnnnnnnn',
  'nnnnnnwnnnnnwnnnwnnnwnnnnnwnnnnn',
  'nnnnwnnnnnnwnnwnwnwnnwnnnnnnwnnn',
  'nwwnnnnnnnwnnnnnwnnnnnwnnnnnnnww',
  'nnnnnnnnnwnnnwnnwnnwnnnwnnnnnnnn',
  'nnnnnnnnwnnnnnnnwnnnnnnnwnnnnnnn',
  'nnnnnnnwnnnnnnnnwnnnnnnnnwnnnnnn',
  'nnnnnnwnnnnnwnnnwnnnwnnnnnwnnnnn',
]" />
</div>

Many videos **zoom** into a hit. In pixel art, zooming by 10 percent destroys the grid: some pixels become
bigger than others. The **punch frame** gives the same feeling without zooming. Dark edges jump in by six
pixels on all sides, then ease back out in twelve ticks. The visible area gets smaller for a moment, and
the action seems closer.

## Flashes and photosensitivity

Some people get seizures from flashing pictures, and many more get headaches. Web accessibility guidelines
give a clear limit: **no more than three flashes in any one second**, unless the flashing area is small. A
flash is a pair of changes, brighter and back again. These habits keep you far below the limit:

- **One flash per event.** Go bright once, then fade. Do not blink.
- **Partial, not full.** Let some large dark shapes remain, like the tree in the meteor scene.
- **Dim is enough.** A step from dark blue to mid blue reads as a flash, if the scene is dark.
- **Avoid saturated red** on large areas.
- **Space events out.** If two hits come quickly after each other, only the second gets the flash.
- Add a "reduce flashes" option in games, and a warning if you cannot avoid them.

::: tip 🔍 Zoom out
Watch your loop as a tiny thumbnail and count the changes of overall brightness. If you can clap along to
them, there are too many.
:::

## Transitions: four ways to change place

A transition is an effect that covers the whole picture and has a story of its own. This reel shows four
of them. The traveler never stops walking, and the floor line stays at the same height. Both help the two
places feel connected.

<PixelScene scene="transition-reel" caption="Iris, dither wipe, tile wipe, blade wipe. Loop: 240 ticks at 15 per second." />

| Transition | Ticks | How it is built | Feeling |
| --- | --- | --- | --- |
| **Iris** | 24 | A circle closes in 7 ticks, waits 3 at peephole size, shuts, opens in 12 | Classic, funny or lonely |
| **Dither wipe** | 20 | A band 48 pixels wide goes from full to empty in dither steps | Soft, dreamy, time passes |
| **Tile wipe** | 32 | Tiles of 10×10 shut and open like shutters, one diagonal after another | Mechanical, playful |
| **Blade wipe** | 14 | A bright cut for 3 ticks, then the halves of the old picture slide apart | Aggressive, a fight begins |

What they share:

1. **They ease.** The iris starts slowly and ends slowly. The blade gap opens slowly and then rushes.
2. **They have an edge.** One pixel of pale yellow or pink along the border makes the shape crisp on both
   dark and light pictures.
3. **They know the focus.** The iris closes on the traveler, not on the middle of the screen.
4. **They hide the swap.** The iris exchanges the pictures while everything is covered.

<div class="pixel-row">
<PixelArt caption="Start: the old picture." :colors="{ g: '#a8a0b8', w: '#f4f1e8', c: '#7fd1e8' }" :rows="[
  'cccccccccccccccccccccccccccccccc',
  'cccccccccccccccccccccccccccccccc',
  'cccccccccccccccccccccccccccccccc',
  'ccccccccccccccccccccccgccccccccc',
  'ccccccccccccccccccccccgccccccccc',
  'ccccccccgccccccccccccgggcccccccc',
  'ccccccccgcccccccccccgggggccccccc',
  'cccccccgggcccccccccgggggggcccccc',
  'ccccccgggggcccccccgggggggggccccc',
  'cccccgggggggcccccgggggggggggcccc',
  'ccccgggggggggcccgggggggggggggccc',
  'cccgggggggggggcgggggggggggggggcc',
  'ccgggggggggggggggggggggggggggggc',
  'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww',
  'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww',
  'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww',
  'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww',
  'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww',
]" />
<PixelArt caption="One third: a 16-pixel band goes from full to empty." :colors="{ k: '#1a1423', p: '#3d2b4a', g: '#a8a0b8', w: '#f4f1e8', b: '#3b7dd8', c: '#7fd1e8' }" :rows="[
  'ppppppppppkckckckccccccccccccccc',
  'kpppppcpckckckcccccccccccccccccc',
  'kkpppppppckckckccccccccccccccccc',
  'kkppcpcpckckccccccccccgccccccccc',
  'kkkpppppkkkckckckcccccgccccccccc',
  'kkkkppckgkckckcccccccgggcccccccc',
  'kkkkpppkkcbckckcccccgggggccccccc',
  'kkkkcpckgkckcccccccgggggggcccccc',
  'kkkkkkkkkkbckckckcgggggggggccccc',
  'kkkkkkgkgkgbckcccgggggggggggcccc',
  'kkkkkkkkkgbgkckcgggggggggggggccc',
  'kkkkgkgkgbgbggcgggggggggggggggcc',
  'kkkkkkkkkbbgbgkgkggggggggggggggc',
  'ppppppwpwpwpwpwwwwwwwwwwwwwwwwww',
  'pppppppppwpwpwpwwwwwwwwwwwwwwwww',
  'ppppwpwpwpwpwwwwwwwwwwwwwwwwwwww',
  'pppppppppppwpwpwpwwwwwwwwwwwwwww',
  'ppppppwpwpwpwpwwwwwwwwwwwwwwwwww',
]" />
<PixelArt caption="Two thirds: the band moved on, its pattern did not change." :colors="{ k: '#1a1423', p: '#3d2b4a', g: '#a8a0b8', w: '#f4f1e8', r: '#c83f49', b: '#3b7dd8', c: '#7fd1e8' }" :rows="[
  'ppppppppppkkkkkkkkpppppppppckckc',
  'kppppppppkkkkkkkkkkpppcpcpckckcc',
  'kkpppppppkkkkkkkkkkkpppppckckckc',
  'kkppppppkkkkkkkkkkkkcpgpcpckcccc',
  'kkkpppppkkkkkkkkkkkkkkpppkkckckc',
  'kkkkpppkkkkkkkkkkkkkkkgpckckckcc',
  'kkkkpppkkkbkkkkkkkkkkkkkkckckckc',
  'kkkkkpkkkkbkkkkkkkkkgkgkgkckcccc',
  'kkkkkkkkkkbkkkkkkkkkkkkkrkkckckc',
  'kkkkkkkkkkbbkkkkkkkkkkgkgkgkckcc',
  'kkkkkkkkkbbbkkkkkkkkkkkrrgkgkckc',
  'kkkkkkkkkbbbkkkkkkkkgkgrgrgkggcc',
  'kkkkkkkkkbbbbkkkkkkkkkrrrrkgkgkc',
  'ppppppppppppppppppppppwpwpwpwpww',
  'pppppppppppppppppppppppppwpwpwpw',
  'ppppppppppppppppppppwpwpwpwpwwww',
  'pppppppppppppppppppppppppppwpwpw',
  'ppppppppppppppppppppppwpwpwpwpww',
]" />
<PixelArt caption="End: the new picture." :colors="{ k: '#1a1423', p: '#3d2b4a', r: '#c83f49', b: '#3b7dd8' }" :rows="[
  'ppppppppppkkkkkkkkppppppppppkkkk',
  'kppppppppkkkkkkkkkkppppppppkkkkk',
  'kkpppppppkkkkkkkkkkkppppppkkkkkk',
  'kkppppppkkkkkkkkkkkkkpppppkkkkkk',
  'kkkpppppkkkkkkkkkkkkkkpppkkkkkkk',
  'kkkkpppkkkkkkkkkkkkkkkkpkkkkkkkk',
  'kkkkpppkkkbkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkpkkkkbkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkbkkkkkkkkkkkkkrkkkkkkk',
  'kkkkkkkkkkbbkkkkkkkkkkkkrkkkkkkk',
  'kkkkkkkkkbbbkkkkkkkkkkkrrkkkkkkk',
  'kkkkkkkkkbbbkkkkkkkkkkkrrrkkkkkk',
  'kkkkkkkkkbbbbkkkkkkkkkrrrrkkkkkk',
  'pppppppppppppppppppppppppppppppp',
  'pppppppppppppppppppppppppppppppp',
  'pppppppppppppppppppppppppppppppp',
  'pppppppppppppppppppppppppppppppp',
  'pppppppppppppppppppppppppppppppp',
]" />
</div>

For a dither wipe by hand, make 5 or 6 pattern steps of your dither matrix, from
[Dithering](/modules/05-aa-dithering/04-dithering), as one vertical strip with empty pixels on one side and
solid ones on the other. Use the strip as a mask and move it 8 pixels per frame, in the raster of the
pattern, so the dots stay still while the density travels.

## ▶ Walkthrough

<PixelScene scene="hit-compare" title="One second of impact" :steps="[
  { show: ['Grove', 'Ground', 'Shadows', 'Beetle', 'Fighter', 'Labels'], tick: 34, label: 'Wind-up', say: 'The fighter leans back and the hammer goes up. Both sides are the same. Without this pose, no screen effect can save the blow.' },
  { show: ['Grove', 'Ground', 'Shadows', 'Beetle', 'Fighter', 'Labels'], tick: 38, label: 'Smear', say: 'Two ticks of a grey crescent. The hammer is so fast that we only see its path.' },
  { show: ['Grove', 'Ground', 'Shadows', 'Beetle', 'Fighter', 'Hit spark', 'Labels'], tick: 39, label: 'Contact and hit-stop', say: 'On the right the beetle is squashed, a star appears, and time stops for five ticks. On the left the beetle simply starts to slide.' },
  { tick: 40, label: 'Impact frame', say: 'One tick in two colors. Only the silhouettes, the star and wedges that point at it.' },
  { tick: 42, label: 'Flash, lines, punch', say: 'The normal picture is back. The target is white, lines point at the contact, and dark edges have jumped inward.' },
  { tick: 44, label: 'The freeze ends', say: 'Now the shake begins with its biggest push. The beetle leaves the ground, stretched.' },
  { tick: 50, label: 'Flight', say: 'The beetle flies in an arc while its shadow stays on the ground. Sparks fall, and the shake is almost over.' },
  { tick: 70, label: 'Rest', say: 'Everything is calm again after about one second. Rest is part of the effect. The next blow needs it.' },
]" />

## Which effects for which hit?

Do not use everything each time. If each jab shakes the screen, the final blow has nothing left. Think of a
budget:

- **Light:** spark only.
- **Normal:** spark, white silhouette, 1 frame of hit-stop.
- **Heavy:** add shake of 2 pixels and dust.
- **Final:** all of it, with an impact frame.

## Try it

Take the idea of the right panel and design **one impact frame**, 48×32, with two colors only. Any two
silhouettes will do: a foot and a ball, a sword and a shield, a cat and a vase.

<PixelEditor :width="48" :height="32" palette="onebit" id="m18-l04-impact" title="Impact frame (48×32, two colors)" />

Look at it for one second, then close your eyes. If you can still say who hit whom, it works.

## Common pitfalls

::: warning Shake without a hit
Shake is an answer. If it starts before the contact or without a clear cause, it looks like a glitch.
:::

::: warning Half pixels
Shaking by 1.5 pixels, or scaling the picture by 110 percent, blurs or bends the grid. Whole pixels only.
:::

::: warning Transitions that take too long
The first time, an iris of two seconds is charming. The tenth time it is a wait. Stay below 1.5 seconds,
and well below one if players see it often.
:::

::: warning Impact frames everywhere
One per fight scene is a highlight. One per hit is a flicker.
:::

## Quiz

<Quiz :questions="[
  { q: 'When does the shake start in the right panel?', options: ['During the wind-up', 'At contact', 'In the impact frame', 'When the hit-stop ends'], answer: 3, explain: 'During the freeze, stillness is the effect. The shake releases the tension afterwards.' },
  { q: 'Which shake feels best?', options: ['4, 3, 3, 2, 2, 1, 1 pixels with changing direction', '2 pixels for a full second', '1, 2, 3, 4 pixels, growing', '1.5 pixels, then 0.5 pixels'], answer: 0, explain: 'A strong first push and quick decay, always in whole pixels.' },
  { q: 'What does the punch frame replace?', options: ['Hit-stop', 'A camera zoom that would break the pixel grid', 'The spark', 'The white silhouette'], answer: 1, explain: 'Dark edges jump in and ease out. The action feels closer, and every pixel keeps its size.' },
  { q: 'What is the usual limit for flashes over a large area?', options: ['Ten per second', 'One per minute', 'Three per second', 'There is none in pixel art'], answer: 2, explain: 'Accessibility guidelines say no more than three in any second. One per event is a better habit.' },
  { q: 'Which transition fits the start of a sword fight best?', options: ['A slow dither wipe', 'A blade wipe', 'An iris on a flower', 'A long fade to grey'], answer: 1, explain: 'The cut is fast and aggressive, so it announces what is coming.' },
]" />

## Key takeaways

- Screen effects give weight to a drawing. They **do not replace** a good wind-up and contact pose.
- **Hit-stop** freezes the contact. Heavy blows hold longer.
- An **impact frame** is one tick, two colors, silhouettes only.
- **Shake** starts after the freeze, uses whole pixels and gets smaller each time.
- Replace zooms with a **punch frame** to keep the grid intact.
- Keep flashes **rare, partial and dim**, never more than three per second, and avoid saturated red.
- Transitions need **easing, a crisp edge and a focus**.
