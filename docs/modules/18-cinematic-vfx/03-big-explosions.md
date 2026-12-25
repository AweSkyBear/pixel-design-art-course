# Explosions, debris & shockwaves

> After this lesson you can paint and time an explosion of 64 pixels or more: flash, rolling fireball,
> shockwave, debris, smoke and a glow that changes the whole landscape.

## Why it matters

The explosion you made in [module 11](/modules/11-effects-ui/lab) was 24 pixels wide. Scale it up to 64
and it falls apart: large empty areas, one round blob, nothing to look at. Size does not come from more
pixels. It comes from **more parts that happen at different times**, and from a world that reacts to
them.

<PixelScene scene="meteor-strike" caption="A meteor lands behind a ridge. One main blast, three small ones, twelve seconds from silence to silence. Loop: 180 ticks at 15 per second." />

Play it once at a quarter of the speed and list what you see. You should find at least eight separate
events. They are the topic of this lesson.

## Anatomy of a big blast

The meteor hits at tick 34. Everything below is counted from there.

| Part | Starts after | Lasts | What it says |
| --- | --- | --- | --- |
| **Flash** and rays | 0 ticks | 4 ticks | Now! |
| **Sky and ground light** | 0 | 120 | How strong it was |
| **Fireball** | 1 | about 40 hot | How hot it is |
| **Debris** on arcs | 1 | 46 | How heavy things are |
| **Air shockwave** | 2 | 14 | How fast it spreads |
| **Ground shockwave** | 3 | 16 | Where the ground is |
| **Wind on the hill** | 13 | about 25 | How far away we stand |
| **Embers** | 14 | 34–58 each | It is over, but not cold |
| **Smoke column** | about 40 | 100 | How big it was |

Nothing in this list is difficult. The effect comes from the **offsets**. If all parts started on tick
zero, you would see one bright mess and then nothing. Small delays give the eye one new thing at a time.

## Before the blast: silence

For the first 12 ticks almost nothing moves. A few stars twinkle, and the windows of the village are lit.
Then the meteor draws a line across the sky, from the upper left down to the place where we should look.
It needs 22 ticks for this. A blast without a lead-in surprises the viewer in the wrong place, and they
miss the best frame.

## The flash

Four drawings with different radii: 17, **25**, 19 and 12 pixels. The second is the biggest. A cream-white
disc sits inside a yellow one, and rays of uneven length shoot out for three ticks.

The flash is large but **partial**. The upper corners, the tree and the hill stay dark. That is good for
the picture, because the dark shapes prove how bright the light is. It is also kinder to the viewer than
a white screen. There is exactly one flash of this size in twelve seconds.

## The fireball: rolling cells

A big fireball is not one shape. It is a pile of **cells**: lumps that push each other outward and roll.

<div class="pixel-row">
<PixelArt verdict="good" caption="Overlapping lumps of several sizes, each with its own light side and a dark crease next to it." :colors="{ k: '#1a1423', m: '#6b4e71', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :rows="[
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkmdddmddmkkkkkkkkk',
  'kkkkkkkkkkmddrdrrrrrrdkkkkkkkk',
  'kkkkkkkkddrmdrrrdrrrrdkkkkkkkk',
  'kkkkkkdmmmmmrooorrrrrdkdkkkkkk',
  'kkkkkkrdrrrrryyoorrdrroodkkkkk',
  'kkkkkkorrrrrryrrooordorodkkkkk',
  'kkkkkkrrddrroyoororrroooorkkkk',
  'kkkkkkdrrrroyyyyyyyrrooookkkkk',
  'kkkkkrdddrrooyyyyyyororryykkkk',
  'kkkkkrorordoryyyyyyyorooyykkkk',
  'kkkkkroorooooyyyyyyyooorokkkkk',
  'kkkkkkrooorryyyyyyooooookkkkkk',
  'kkkkkkkkrkkryoooyyoyyorykkkkkk',
  'kkkkkkkkkkkroyyyyoyyyyrokkkkkk',
  'kkkkkkkkkkkkrooyooyyyorkkkkkkk',
  'kkkkkkkkkkkkkkookrooookkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
]" />
<PixelArt verdict="bad" caption="Rings around one center. The colors are right, but it is a target, not a cloud." :colors="{ k: '#1a1423', m: '#6b4e71', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :rows="[
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkmkkkkkkkkkkkkkk',
  'kkkkkkkkkkkmmmmmmmmmkkkkkkkkkk',
  'kkkkkkkkkmmmdddddddmmmkkkkkkkk',
  'kkkkkkkkmmdddddrdddddmmkkkkkkk',
  'kkkkkkkmmdddrrrrrrrdddmmkkkkkk',
  'kkkkkkmmddrrrooooorrrddmmkkkkk',
  'kkkkkkmddrrrooooooorrrddmkkkkk',
  'kkkkkmmddrrooyyyyyoorrddmmkkkk',
  'kkkkkmddrrooyyyyyyyoorrddmkkkk',
  'kkkkkmddrooyyywwwyyyoorddmkkkk',
  'kkkkkmddrooyywwwwwyyoorddmkkkk',
  'kkkkmmdrrooyywwwwwyyoorrdmmkkk',
  'kkkkkmddrooyywwwwwyyoorddmkkkk',
  'kkkkkmddrooyyywwwyyyoorddmkkkk',
  'kkkkkmddrrooyyyyyyyoorrddmkkkk',
  'kkkkkmmddrrooyyyyyoorrddmmkkkk',
  'kkkkkkmddrrrooooooorrrddmkkkkk',
  'kkkkkkmmddrrrooooorrrddmmkkkkk',
  'kkkkkkkmmdddrrrrrrrdddmmkkkkkk',
  'kkkkkkkkmmdddddrdddddmmkkkkkkk',
  'kkkkkkkkkmmmdddddddmmmkkkkkkkk',
  'kkkkkkkkkkkmmmmmmmmmkkkkkkkkkk',
  'kkkkkkkkkkkkkkkmkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
]" />
</div>

How to paint one drawing:

1. Scatter 12 to 20 uneven lumps in the shape of a cloud. Make a few large and most of them small.
2. Shade **each lump by itself**: light on the side that faces the heat, dark on the other side.
3. Where two lumps touch, let the dark side of one meet the light side of the other. This **crease** gives
   you depth for free.
4. Heat decides the position on the ramp. Fresh cells in the middle are yellow and white. Old cells on the
   outside are red, then smoke.

The ramp of the scene has nine colors: four smoke colors from `#1d1730` to `#80606a`, then `#9c2f3a`,
`#e05a35`, `#ff9a3c`, `#ffd566` and `#fff6d2`. **Fire and smoke share one ramp.** A cell does not switch
from fire to smoke. It cools, step by step, and slides down the ramp.

To animate it, move each lump a little: up in the middle, out at the top, down at the sides. This is the
rolling of a mushroom cloud. The cloud grows fast for 16 ticks and then only creeps upward. Over the same
time the cells cool at **different speeds**, so for a while glowing cracks show between dark lumps. That
phase, around ticks 58 to 74, is worth a long hold.

::: tip 🖌️ Studio tip
Work with five key drawings: 3, 8, 20, 40 and 80 ticks after the hit. Get those right first. Then add
in-betweens only in the first second. In the smoke phase you can hold each drawing for 4 to 6 ticks.
:::

<PixelAnim title="A small blast in eight drawings" caption="Flash, fire, lumps that separate, smoke. Holds grow from one tick to four." :fps="15" :colors="{ k: '#1a1423', p: '#3d2b4a', m: '#6b4e71', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :frames="[
  { hold: 1, rows: [
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkwkkkkkkkkkkkkk',
    'kkkkkkkkkkkkwwwwwkkkkkkkkkkk',
    'kkkkkkkkkkkkwwwwwkkkkkkkkkkk',
    'kkkkkkkkkkkwwwwwwwkkkkkkkkkk',
    'kkkkkkkkkkkkwwwwwkkkkkkkkkkk',
    'kkkkkkkkkkkkwwwwwkkkkkkkkkkk',
    'kkkkkkkkkkkkkkwkkkkkkkkkkkkk',
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmm',
    'pppppppppppppppppppppppppppp',
    'pppppppppppppppppppppppppppp',
  ] },
  { hold: 1, rows: [
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkykkkkkkkkkykkkkkkkk',
    'kkkkkkkkkykkkkkkkkkykkkkkkkk',
    'kkkkkkkkkkykkkkkkkykkkkkkkkk',
    'kkkkkkkkkkykkkykkkykkkkkkkkk',
    'kkkkkkkkkkkykkykkykkkkkkkkkk',
    'kkkkkkkkkkkykkykkykkkkkkkkkk',
    'kkkkkkkykkkykkykkykkkykkkkkk',
    'kkkkkkkkykkyyyyyyykkykkkkkkk',
    'kyykkkkkkyyywwwwwyyykkkkkkyy',
    'kkkyykkkkyywwwwwwwyykkkkyykk',
    'kkkkkyyyyywwwwwwwwwyyyyykkkk',
    'kkkkkkkkywwwwwwwwwwwykkkkkkk',
    'kkkkkkkkywwwwwwwwwwwykkkkkkk',
    'kkkkyyyyywwwwwwwwwwwyyyyykkk',
    'kkkkkkkkywwwwwwwwwwwykkkkkkk',
    'kkkkkkkkywwwwwwwwwwwykkkkkkk',
    'kkkkkkkkyywwwwwwwwwyykkkkkkk',
    'kkkkkkkkkyywwwwwwwyykkkkkkkk',
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmm',
    'pppppppppppppppppppppppppppp',
    'pppppppppppppppppppppppppppp',
  ] },
  { hold: 1, rows: [
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkdkkkkkkkkkkkkk',
    'kkkkkkkkkkkrrorrddkkkkkkkkkk',
    'kkkkkkkkkkdrrooooorrkkkkkkkk',
    'kkkkkkkkkryyyroyoooorkkkkkkk',
    'kkkkkkkkkoyyyowyyyyookkkkkkk',
    'kkkkkkkkkooywyyywyoookkkkkkk',
    'kkkkkkkkkkwoooyoooyyokkkkkkk',
    'kkkkkkkkkkyoyyyrowwookkkkkkk',
    'kkkkkkkkkwoyooooyyyywkkkkkkk',
    'kkkkkkkkkkkoookkoyyokkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkyyyyyyyyyyykkkkkkkk',
    'kkkkkyyykkkkkkkkkkkkkyyykkkk',
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmm',
    'pppppyypppppppppppppppyypppp',
    'ppppppppyyyyyyyyyyppyppppppp',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkdrrrdrkkkkkkkkkk',
    'kkkkkkkkkkkkordrdddkkkkkkkkk',
    'kkkkkkkkdmdddddrrrrrdkkkkkkk',
    'kkkkkkkkrrrrorrorrrrrrdkkkkk',
    'kkkkkkkrroooorooooooorrkkkkk',
    'kkkkkkkrroooooooooooorrkkkkk',
    'kkkkkkkkooooooroooooordkkkkk',
    'kkkkkkkkrorrrrorrrooorrkkkkk',
    'kkkkkkkkkrrroooorroorrrkkkkk',
    'kkkkkkokkoroooodkrooorokkkkk',
    'kkkkkkkkkrrordrkkrooookkkkkk',
    'kkkkkkkkkkkrkkkkkkkorkkkkokk',
    'kkkokkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkoooooooooooooookkkkkk',
    'kkooookkkkkkkkkkkkkkkkkooook',
    'ookkkkkkkkkkkkkkkkkkkkkkkkko',
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmm',
    'oopppppppppppppppppppppppppo',
    'ppppppoooooppooooooppppppppp',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkmmmmmkkkkkkkkkk',
    'kkkkkkkkkkkkdddmpppkkkkkkkkk',
    'kkkkkkkkmmmmmrmddmmmkkkkkkkk',
    'kkkkkkkkmmddmddddddddmmkkkkk',
    'kkkkkkkmdrrrrmorrddrdddkkkkk',
    'kkkkkkkorrrrrdrrrrrrdddkkkkk',
    'kkkkkkkddrrrrddrrrrrrddkkkkk',
    'kkkkkkkdrrrrrrddrrrrodmkkkkk',
    'kkkkkkkkdrrrdrrddrrrrrdmkkkk',
    'kkkkkkkkmdddrrdkdddrdddkkkkk',
    'kkokkkkkdrdrdrdkkdrrrrmkkkkk',
    'kkkkkkkkkkdrdrkkkdrrrdkkkkkk',
    'kkkkkkkkkkkkkkkkkkkrdkkkokkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmm',
    'pppppppppppppppppppppppppppp',
    'pppppppppppppppppppppppppppp',
  ] },
  { hold: 3, rows: [
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkpkkkkkkkkkkkkk',
    'kkkkkkkkkkkkpmpppppkkkkkkkkk',
    'kkkkkkkkkkkkmmppppppkkkkkkkk',
    'kkkkkkkkpppppppppppppkkkkkkk',
    'kkkkkkkkpmmmmpmmmmmmmppkkkkk',
    'kkkkkkkpmmmddmdmmmmmpmmkkkkk',
    'kkkkdkkpdddddmmdmmmdmmmkkkkk',
    'kkkkkkkpmddddmmddddmmmpkkkkk',
    'kkkkkkkkmmmmppmpmppmmmppkkkk',
    'kkkkkkkkpmmmmmmkpmmddppdkkkk',
    'kkkkkkkkkmmmmppkkpmmmmpkkkkk',
    'kkkkkkkkpmmmddmkkpmmmmmkkkkk',
    'kkkkkkkkkkppkkkkkkkddkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmm',
    'pppppppppppppppppppppppppppp',
    'pppppppppppppppppppppppppppp',
  ] },
  { hold: 3, rows: [
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkpkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkpppppkkkkkkkkkk',
    'kkkkkkkkkkkkpmmmmpkkkkkkkkkk',
    'kkkkkkkkkkkkmmmmppkkkkkkkkkk',
    'kkkkkkkkppppmmmmmppkkkkkkkkk',
    'kkkkkkkkmpmmpmmmmmkppkkkkkkk',
    'kkkkkkkkmmmmppppkkkpmpkkkkkk',
    'kkkkkkkkpmmmmmdkkkppdkkkkkkk',
    'kkkkkkkkkmmpdmpkkkppppkkkkkk',
    'dkkkkkkkkmppmmkkkkpmmpkkkkkk',
    'kkkkkkkkkpmmmpkkkkkddkkkkkkk',
    'kkkkkkkkkkppkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkdk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmm',
    'pppppppppppppppppppppppppppp',
    'pppppppppppppppppppppppppppp',
  ] },
  { hold: 4, rows: [
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkppkkkkkkkkkkkk',
    'kkkkkkkkkkkkkmmmpkkkkkkkkkkk',
    'kkkkkkkkkkkkkmmmpkkkkkkkkkkk',
    'kkkkkkkkkpmkkkppkkkkkkkkkkkk',
    'kkkkkkkkkmmkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkpkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkmpmkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkpkkdkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkd',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmm',
    'pppppppppppppppppppppppppppp',
    'pppppppppppppppppppppppppppp',
  ] },
  { hold: 8, rows: [
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkkkkkk',
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmm',
    'pppppppppppppppppppppppppppp',
    'pppppppppppppppppppppppppppp',
  ] },
]" />

## Shockwaves in perspective

A shockwave is a ring that grows fast, slows down and breaks. There are two in the scene:

- The **air wave** is seen from the side, so it is nearly round. It covers eleven pixels in its first
  tick and less than one in its last. While it grows, it goes from cream to yellow to red-brown and
  gets more gaps.
- The **ground wave** lies flat, so it is a wide ellipse. Its near side passes in front of the village,
  and its far side is hidden behind the ridge.

<div class="pixel-row">
<PixelArt verdict="good" caption="The ring on the ground is about four times wider than high, thick in front, thin and broken behind." :colors="{ w: '#f4f1e8', r: '#c83f49', o: '#f08a4b', y: '#ffd166', n: '#1f3f6e', e: '#2e5c4b', f: '#4d9b54' }" :rows="[
  'nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn',
  'nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn',
  'nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn',
  'nnnnnnnnnnnnnnnooonnnnnnnnnnnnnn',
  'nnnnnnnnnnnnnnyyywynnnnnnnnnnnnn',
  'nnnnnnnnnnnnnoywwwyonnnnnnnnnnnn',
  'nnnnnnnnnnnnrywwwwwyrnnnnnnnnnnn',
  'nnnnnnnnnnnnyywwwwwyonnnnnnnnnnn',
  'nnnnnnnnnnnnyoywwwwyynnnnnnnnnnn',
  'fffffffoooofyyywwwyyyfffffffffff',
  'eeeeeooeeeeeeyywywyoeeeeeeooeeee',
  'eeeooeeeeeeeeeeeeeeeeeeeeeeeooee',
  'eeeoeeeeeeeeeeeeefffffffeeeeeoee',
  'eeeyyeeeeeeeeeeeeeeeeeeeeeeeeeee',
  'eeeyyyffffffeeeeeeeeeeeeeeeyyyee',
  'eeeeeyyyyeeeeeeeeeeeeeeeeyyyeeee',
  'eeeeeeeyyyyyyyyyyyyyyeeeeeeeeeee',
  'eeeeeeeeeeeeeeyyyyyeffffffffeeee',
  'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee',
  'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee',
]" />
<PixelArt verdict="bad" caption="A round ring on flat ground stands up like a hoop. The ground stops being ground." :colors="{ w: '#f4f1e8', r: '#c83f49', o: '#f08a4b', y: '#ffd166', n: '#1f3f6e', e: '#2e5c4b', f: '#4d9b54' }" :rows="[
  'nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn',
  'nnnnnnnnnnnnnnnnynnnnnnnnnnnnnnn',
  'nnnnnnnnnnnnyyyyyyyyynnnnnnnnnnn',
  'nnnnnnnnnnnyyynnnnnyyynnnnnnnnnn',
  'nnnnnnnnnnyynnnnnnnnnyynnnnnnnnn',
  'nnnnnnnnnyynnnnnnnnnnnyynnnnnnnn',
  'nnnnnnnnyynnnnnooonnnnnyynnnnnnn',
  'nnnnnnnnyynnnnyyywynnnnyynnnnnnn',
  'nnnnnnnnynnnnoywwwyonnnnynnnnnnn',
  'ffffffffyfffrywwwwwyrfffyfffffff',
  'eeeeeeeyyeeeyywwwwwyoeeeyyeeeeee',
  'eeeeeeeeyeeeyoywwwwyyeeeyeeeeeee',
  'eeeeeeeeyeeeyyywwwyyyfffyeeeeeee',
  'eeeeeeeeyyeeeyywywyoeeeyyeeeeeee',
  'eeefffffyyffeeeeeeeeeeeyyeeeeeee',
  'eeeeeeeeeyyeeeeeeeeeeeyyeeeeeeee',
  'eeeeeeeeeeyyeeeeeeeeeyyeeeeeeeee',
  'eeeeeeeeeeeyyyeeeeeyyyffffffeeee',
  'eeeeeeeeeeeeyyyyyyyyyeeeeeeeeeee',
  'eeeeeeeeeeeeeeeeyeeeeeeeeeeeeeee',
]" />
</div>

A thick ring at the start and a thin, broken ring at the end is all it takes. If your ring keeps its
thickness, it looks like a hula hoop.

The wave becomes believable when it **arrives** somewhere. At tick 47, thirteen ticks after the hit, it
reaches the hill in front. The tree bends away, swings back past upright and settles. Leaves tear off. The
person braces, and the dog leans. The windows of the village go dark. These reactions cost a handful of
drawings, and they are what viewers remember.

## Debris: heavy things on arcs

Every chunk follows the same rule: sideways speed stays constant, upward speed shrinks, then it falls.
You know this curve from the [jump](/modules/09-character-animation/02-run-jump).

- **Size:** about one big chunk for every three sparks. The big ones are 3×3 pixels, dark, with one lit
  pixel. The sparks are single pixels.
- **Speed:** let the sparks fly farther than the chunks. When everything has the same speed, you get an
  expanding circle instead of an explosion.
- **Tail:** two to five pixels behind the chunk, bright near it, red at the end. The tail follows the
  curve that was flown, not a straight line.
- **Color over time:** cream, orange, then almost black. A chunk that lands is no longer bright.

## The glow that stays

The strongest layer of the scene has no shape of its own. **Sky light** shifts the colors of sky and
mountains up in rings around the blast: violet, dark red, orange. The valley does the same in long, flat
strips. At the hit the light jumps up in one tick. After that it **only ever falls**, quickly at first and
then slowly, for almost eight seconds.

The lit background gives you a second gift. The ridge in front of the fire turns into a **dark
silhouette** with a glowing rim, and the smoke becomes visible against a warm sky. In daylight all of this
would be weaker. Big explosions love the evening.

## Several blasts: the rhythm

Fragments land 9, 15 and 24 ticks after the main hit. They are about a third of the size, and each has
its own flash, ball, ring and sparks. Three rules keep them from fighting with the main blast:

1. **One boss.** The biggest blast is at least twice as large as the others.
2. **Uneven gaps.** The gaps here are 9, 6 and 9 ticks. A steady beat sounds like a machine.
3. **Spread out.** Left, far right, middle. The eye has to travel, and that makes the place feel large.

::: warning Watch the flash count
Small blasts are flashes, too. Keep their white cores small, about ten to twenty pixels wide, and never
place more than three flashes within one second. The three cores here are small spots, not screen flashes.
:::

## ▶ Walkthrough

<PixelScene scene="meteor-strike" title="An explosion in nine parts" :steps="[
  { show: ['Sky', 'Far mountains', 'Ridge', 'Valley', 'Village', 'Hill and tree', 'Watchers'], tick: 4, label: 'A quiet valley', say: 'Dark blues, small warm windows, two witnesses on a hill. The ridge in the middle will hide the point of impact.' },
  { tick: 27, label: 'The lead-in', say: 'The meteor pulls our eye along a diagonal, down to the ridge. Now everybody looks at the right place.' },
  { tick: 35, label: 'Flash', say: 'The biggest drawing comes in the second tick. The corners stay dark, and the pine trees are cut out against the light.' },
  { show: ['Sky', 'Far mountains', 'Sky light', 'Ridge', 'Valley', 'Village', 'Hill and tree', 'Watchers'], tick: 44, label: 'Only the light', say: 'The fireball is switched off here. You still know that something huge has happened, because sky, fields and roofs tell you.' },
  { show: ['Sky', 'Far mountains', 'Sky light', 'Main fireball', 'Ridge', 'Valley', 'Village', 'Hill and tree', 'Watchers'], tick: 48, label: 'Rolling cells', say: 'Lumps of many sizes, each with a light side and a dark crease. White and yellow in the middle, orange and red outside.' },
  { tick: 39, label: 'Shockwaves', say: 'The round one runs through the air, the flat one across the fields. Both are thick when young and broken when old.' },
  { tick: 50, label: 'The wave arrives', say: 'The tree bends, the watchers brace, the windows are dark. The second fragment lands on the right.' },
  { tick: 74, label: 'Fire turns to smoke', say: 'The cells cool at different speeds, so some still glow between the dark ones. Embers begin to rise.' },
  { tick: 122, label: 'Aftermath', say: 'A tall column of smoke, a little rim light, and the first window comes back on. Leave time for this. It gives the blast its size.' },
  { grey: true, tick: 48, label: 'Value check', say: 'The fire is the lightest group, the hill and the tree are the darkest, and the valley sits in between.' },
]" />

## A trick for loops: hide the crater

The scene has to return to its first frame, but a real impact leaves a hole. That is why the meteor lands
**behind** a ridge. We never see the ground there, so nothing has to be repaired. Smoke, water, darkness
or a building can do the same. If your story needs the crater, end with a transition from
[the next lesson](./04-screen-effects) instead of a loop.

## Try it

Draw **one** key drawing of a fireball, 48×48, in the phase where half of the cells are already smoke. Use
one ramp for everything: near-black purple, purple, grey-pink, dark red, orange, yellow, cream.

<PixelEditor :width="48" :height="48" palette="craft16" id="m18-l03-fireball" title="Cooling fireball (48×48)" />

Check it at 1×. You should see lumps, not rings, and the brightest spot should not be exactly in the middle.

## Common pitfalls

::: warning Confetti
Hundreds of single-pixel sparks look like noise. Use fewer, give them tails, and add a few heavy chunks.
:::

::: warning Smoke that pops away
Smoke must leave as lumps that shrink at different times. In the scene this takes about 60 ticks.
:::

::: warning Everyone is too calm
A blast that does not move a single leaf is far away or fake. Choose two things that react: a tree and a
person, water and a boat, a lamp and dust from the ceiling.
:::

::: warning The same ball, scaled up
Do not enlarge a 24-pixel explosion. Lumps should keep a size of 6 to 14 pixels. A bigger blast has
**more** of them.
:::

## Quiz

<Quiz :questions="[
  { q: 'Why do the parts of the blast start at different times?', options: ['To save colors', 'Because editors allow only one layer per frame', 'So the eye gets one new thing after another', 'To make the loop shorter'], answer: 2, explain: 'Offsets of a few ticks turn one bright mess into a sequence the viewer can read.' },
  { q: 'How does a cell change from fire to smoke?', options: ['It slides down one shared ramp as it cools', 'It is replaced by a grey sprite', 'It fades out', 'It becomes smaller and white'], answer: 0, explain: 'Fire and smoke share a ramp. Cells cool at different speeds, so both are visible for a while.' },
  { q: 'What shape is a shockwave on flat ground, seen from a low hill?', options: ['A perfect circle', 'A straight line', 'A square', 'A wide, flat ellipse'], answer: 3, explain: 'The ground is seen at a low angle, so the ring is much wider than high. A circle would stand up like a hoop.' },
  { q: 'What does the bending tree tell us?', options: ['That a storm is coming', 'How far away and how strong the blast is', 'Where the light comes from', 'That the loop is ending'], answer: 1, explain: 'It reacts thirteen ticks after the hit. The delay gives distance, the amount of bending gives strength.' },
]" />

## Key takeaways

- Big explosions need **more parts with offsets**, not a bigger ball.
- The fireball is a pile of **cells**, each shaded by itself, with dark creases.
- Fire and smoke share **one ramp**. Cells slide down it at different speeds.
- Shockwaves start thick and fast, end thin and broken, and lie **flat** on the ground.
- The **light on the landscape** jumps once and then only falls. It tells the size better than the fire.
- Let the wave **arrive** somewhere: a tree, a coat, a window.
- For several blasts: one boss, uneven gaps, spread over the picture.
