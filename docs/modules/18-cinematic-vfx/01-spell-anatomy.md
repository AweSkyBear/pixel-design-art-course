# Anatomy of a spell

> After this lesson you can plan a spell as five beats, give each element its own shape language, and
> paint the light the spell throws on the caster, the floor and the walls.

## Why it matters

In [VFX basics](/modules/11-effects-ui/01-vfx-basics) you drew effects on an empty background. Put the
same effect into a finished scene and something odd happens: it looks like a sticker. The flame is
bright, but the wall behind it stays dark. The mage has not moved. Nothing in the picture knows that a
spell was cast.

A cinematic spell is a small story with a beginning and an end, and the whole scene plays a part in it.
Watch this one a few times, then switch off the **Spell light** layer and watch it again.

<PixelScene scene="ruin-spell" caption="Five beats in ten seconds, at 15 ticks per second. Try the Fire palette: the timing is the same, only shapes and colors change." />

## The five beats

Module 11 gave every effect three phases: burst, peak and dissipation. A spell adds time **before** the
burst, because someone has to cast it, and distance **between** the cast and the hit.

| Beat | Its job | In the scene | Length |
| --- | --- | --- | --- |
| **Charge** | Build tension | Motes spiral into the staff, the orb grows | 38 ticks |
| **Release** | Let go | The mage lunges, a ring leaves the staff | 1–3 ticks |
| **Travel** | Point at the target | The lance crosses the hall | 10 ticks |
| **Impact** | The answer | White core, ring, crystals, debris | 3 ticks of core, 10 of ring |
| **Aftermath** | Show the consequence | The guardian stands frozen, mist slides away | about 60 ticks |

A **tick** is one step of the scene clock. At 15 ticks per second a tick lasts 67 milliseconds, so if you
paint this in an editor at 15 frames per second, one tick is one frame.

Look at the proportions. The slow beats are at the two ends and the fast ones are in the middle. The
release and the travel together last less than a second, yet that is the part everyone remembers. It
only feels fast because it sits between two slow beats.

### The inhale

The most useful trick in this lesson costs four ticks. Just before the release (ticks 58 to 61) the orb
**shrinks** from about 7 pixels in radius to 2.5, the light in the hall drops, and the mage leans back by
two pixels. Then everything lets go. This is anticipation, the principle you met in
[Animation principles](/modules/08-animation/02-principles), applied to light instead of to a body.

<div class="pixel-row">
<PixelAnim title="With the inhale" caption="Do: the orb grows, shrinks for two ticks, then bursts at more than twice its size." :fps="12" :colors="{ k: '#1a1423', w: '#f4f1e8', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8' }" :frames="[
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkbkkkkkkkkkkkkk',
    'kkkkkkkkkkkbkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkbkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkckkckkkkkkkkk',
    'kkkkkkkkkcwckkkkkkkk',
    'kkkkkkckkkckkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkckkkkkkkkbkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkbkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkbkkkkkkkkkk',
    'kkkkbkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkckkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkbbbkkkkkkkk',
    'kkkkkkkkbcwcbkckkkkk',
    'kbkkkkkkbwwwbkkkkkkk',
    'kkkkkkkkbcwcbkkkkkkk',
    'kkkkkkkckbbbkkkkkkkk',
    'kkkkkkkkkkkkkkkkkbkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkckkkbkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkckkkkkkkkkkkk',
    'kkkkkkkkkkkckkkkkkkk',
    'kkkkkkkkkbbbkkkkkkkk',
    'kkkkbkkkbcccbkkkkkkk',
    'kkkkkkkbcwwwcbkkkkkk',
    'kkkkkkkbcwwwcbkkkkkb',
    'kkkkkkkbcwwwcbkkkkkk',
    'kkkkkkkkbcccbkkkkkkk',
    'kkbkkkkkkbbbkkckkkkk',
    'kkkkkkkkkkkckkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkbkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkbkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkbbbbbkkkkkkk',
    'kkkkkkcbbcccbbkkkbkk',
    'kkkkkkbbccwccbbkkkkk',
    'kkkkkkbccwwwccbkkkkk',
    'kkkkbkbcwwwwwcbkkkkk',
    'kkkkkkbccwwwccbkkkkk',
    'kkkkkkbbccwccbbkbkkk',
    'kkkkkkkbbcccbbkkkkkk',
    'kkkkkkkkbbbbbkkkkkkk',
    'kkkkbkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkbkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkwkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkckkbbbbbkkkkkkk',
    'kkkkkkbbbbbbbbbkkkkk',
    'kkkkkbbbcccccbbbkckk',
    'kkkkbbbcccccccbbbkkk',
    'kkkkbbcccwwwcccbbkkk',
    'kkkbbcccwwwwwcccbbkk',
    'kkkbbccwwwwwwwccbbkk',
    'kkkbbccwwwwwwwccbbkk',
    'kkkbbccwwwwwwwccbbkk',
    'kkkbbcccwwwwwcccbbkk',
    'kkkkbbcccwwwcccbbkkk',
    'kkkkbbbcccccccbbbkkk',
    'kkkckbbbcccccbbbkkkk',
    'kkkkkkbbbbbbbbbkkkkk',
    'kkkkkkkkbbbbbkkckkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 1, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkckkkkkkkkkkkkkk',
    'kkkkkkckkkkckkkkkkkk',
    'kkkkkkckkkbckkkkkckk',
    'kkkkkkkbbbbbbbkcckkk',
    'kkkkkkbbcccccbbkkkkk',
    'kkkkkkbccwwwccbkkkkk',
    'kkkkccbcwwwwwcbkkkkk',
    'kkkkkbbcwwwwwcbbkkkk',
    'kkkkkkbcwwwwwcbcckkk',
    'kkkkkkbccwwwccbkkkkk',
    'kkkkkkbbcccccbbkkkkk',
    'kkkkcckbbbbbbbkkkkkk',
    'kkkckkkkkcbkkkckkkkk',
    'kkkkkkkkkckkkkckkkkk',
    'kkkkkkkkkkkkkkkckkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkbkkkkkkkk',
    'kkkkkkkbkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkbkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkbkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkbkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkbkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkbkkkkkk',
    'kkkkkkkkkbkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkknkkkkkkk',
    'kkkkkknkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkknkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kknkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkknk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkknkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkknkkkkk',
    'kkkkkkkknkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 5, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
]" />
<PixelAnim title="Without it" caption="Avoid: the orb grows straight into the burst. The same burst drawing feels half as strong." :fps="12" :colors="{ k: '#1a1423', w: '#f4f1e8', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8' }" :frames="[
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkbkkkkkkkkkkkkk',
    'kkkkkkkkkkkbkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkbkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkckkckkkkkkkkk',
    'kkkkkkkkkcwckkkkkkkk',
    'kkkkkkckkkckkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkckkkkkkkkbkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkbkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkbkkkkkkkkkk',
    'kkkkbkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkckkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkbbbkkkkkkkk',
    'kkkkkkkkbcwcbkckkkkk',
    'kbkkkkkkbwwwbkkkkkkk',
    'kkkkkkkkbcwcbkkkkkkk',
    'kkkkkkkckbbbkkkkkkkk',
    'kkkkkkkkkkkkkkkkkbkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkckkkbkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkckkkkkkkkkkkk',
    'kkkkkkkkkkkckkkkkkkk',
    'kkkkkkkkkbbbkkkkkkkk',
    'kkkkbkkkbcccbkkkkkkk',
    'kkkkkkkbcwwwcbkkkkkk',
    'kkkkkkkbcwwwcbkkkkkb',
    'kkkkkkkbcwwwcbkkkkkk',
    'kkkkkkkkbcccbkkkkkkk',
    'kkbkkkkkkbbbkkckkkkk',
    'kkkkkkkkkkkckkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkbkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkbkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkbbbbbkkkkkkk',
    'kkkkkkcbbcccbbkkkbkk',
    'kkkkkkbbccwccbbkkkkk',
    'kkkkkkbccwwwccbkkkkk',
    'kkkkbkbcwwwwwcbkkkkk',
    'kkkkkkbccwwwccbkkkkk',
    'kkkkkkbbccwccbbkbkkk',
    'kkkkkkkbbcccbbkkkkkk',
    'kkkkkkkkbbbbbkkkkkkk',
    'kkkkbkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkbkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkbkkkkkkbkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkbbbbbkkkkkkk',
    'kkkkkkkbbcccbbkbkkkk',
    'kkkkkkbbcccccbbkkkkk',
    'kkkkkbbccwwwccbbkkkk',
    'kkkkkbccwwwwwccbkkkk',
    'kkkkkbccwwwwwccbckkk',
    'kkkkkbccwwwwwccbkkkk',
    'kkkkkbbccwwwccbbkkkk',
    'kkkkkkbbcccccbbkkkkk',
    'kkkkkkkbbcccbbkkkkkk',
    'kkkkkkkkbbbbbkkkkkkk',
    'kkkkkkkbkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkbkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkckkbbbbbkkkkkkk',
    'kkkkkkbbbbbbbbbkkkkk',
    'kkkkkbbbcccccbbbkckk',
    'kkkkbbbcccccccbbbkkk',
    'kkkkbbcccwwwcccbbkkk',
    'kkkbbcccwwwwwcccbbkk',
    'kkkbbccwwwwwwwccbbkk',
    'kkkbbccwwwwwwwccbbkk',
    'kkkbbccwwwwwwwccbbkk',
    'kkkbbcccwwwwwcccbbkk',
    'kkkkbbcccwwwcccbbkkk',
    'kkkkbbbcccccccbbbkkk',
    'kkkckbbbcccccbbbkkkk',
    'kkkkkkbbbbbbbbbkkkkk',
    'kkkkkkkkbbbbbkkckkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 1, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkckkkkkkkkkkkkkk',
    'kkkkkkckkkkckkkkkkkk',
    'kkkkkkckkkbckkkkkckk',
    'kkkkkkkbbbbbbbkcckkk',
    'kkkkkkbbcccccbbkkkkk',
    'kkkkkkbccwwwccbkkkkk',
    'kkkkccbcwwwwwcbkkkkk',
    'kkkkkbbcwwwwwcbbkkkk',
    'kkkkkkbcwwwwwcbcckkk',
    'kkkkkkbccwwwccbkkkkk',
    'kkkkkkbbcccccbbkkkkk',
    'kkkkcckbbbbbbbkkkkkk',
    'kkkckkkkkcbkkkckkkkk',
    'kkkkkkkkkckkkkckkkkk',
    'kkkkkkkkkkkkkkkckkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkbkkkkkkkk',
    'kkkkkkkbkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkbkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkbkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkbkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkbkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkbkkkkkk',
    'kkkkkkkkkbkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkknkkkkkkk',
    'kkkkkknkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkknkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kknkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkknk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkknkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkknkkkkk',
    'kkkkkkkknkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 5, rows: [
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
]" />
</div>

## Shape language: one timing, many elements

Color alone does not make an element. A blue flame still looks like fire. What the eye reads first is
the **silhouette**, and then the way it moves.

<div class="pixel-row">
<PixelArt caption="Ice: straight edges, sharp points, hard facets. It snaps into place and stays." :colors="{ k: '#1a1423', w: '#f4f1e8', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8' }" :rows="[
  'kkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkwkkkkkkkkk',
  'kkkkkkkkkkwkkkkkkkkk',
  'kkkkkkkkkkwkkkkkkkkk',
  'kkkkkkkkkwbkkkkkkkkk',
  'kkkkkwkkkwbkkkkkkkkk',
  'kkkkkwkkkwbkkkkwkkkk',
  'kkkkkwkkkwbbkkkwkkkk',
  'kkkkkwkkkwbbkkwbkkkw',
  'kwkkkwbkkwbbkkwbkkwk',
  'kwkkkwbkwcbbkkwbkkwk',
  'kwbkkwbkwcbbkwcbkwbk',
  'kkwbkwbbwcbbkwbbkwbk',
  'kkwbkwcbwcbbbwbbwbbk',
  'kkwcbwcbwcbbwcbbcbkk',
  'kkwcbwcbbcbbwcbbcbkk',
  'kkkwbwcbbcbbwcbbbbkk',
  'kkkwcwcbbcbwcbbbbbkk',
  'kknnnnnnnnnnnnnnnnnk',
  'kkkkkkkkkkkkkkkkkkkk',
]" />
<PixelArt caption="Fire: teardrops with curled tips, hottest at the base. It never holds a shape." :colors="{ k: '#1a1423', w: '#f4f1e8', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :rows="[
  'kkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkrkkkkkkkkk',
  'kkkkkkkkkkrrkkkkkkkk',
  'kkkkkkkkkrrkkkkkkkkk',
  'kkkkkkkkkrrokkkkkkkk',
  'kkkkkkkkrrorkkkkkkkk',
  'kkkkkkkkrroorkkkkkkk',
  'kkkkkkkrrookrrkkkkkk',
  'kkkkrkkroooyrorkkkkk',
  'kkkkrrrrooyrookkkkkk',
  'kkkkorrooyyroorkkkkk',
  'kkkkkorooyyryoorkkkk',
  'kkkkyoooyyywyyorrkkk',
  'kkkkryoyyywrywoorkkk',
  'kkkrowoywworowyyrkkk',
  'kkkrywrywwoorwwyokkk',
  'kkkrywrywwoorywokkkk',
  'kkkkkkkowwyrkkkkkkkk',
]" />
<PixelArt caption="Lightning: thin, broken, all corners. Mostly empty space around a white line." :colors="{ k: '#1a1423', w: '#f4f1e8', b: '#3b7dd8', c: '#7fd1e8' }" :rows="[
  'kkkkkkkkkkkkkwkkkkkk',
  'kkkkkkkkkkkkwkkkkkkk',
  'kkkkkkkkkkkkwkkkkkkk',
  'kkkkkkkkkkkwkkkkkkkk',
  'kkkkkkkkkkkwkkkkkkkk',
  'kkkkkkkkkkkwkkkkkkkk',
  'kkkkkkkkkkwkkkkkkkkk',
  'kkkkkkkkkkwkkkkkkkkk',
  'kkkkkkkkkwckkkkkkkkk',
  'kkkkkkkbbwkkkkkkkkkk',
  'kkkkkkkbwckkkkkkkkkk',
  'kkkkkkkwkkckkkkkkkkk',
  'kkkkkkcwkkbkkkkkkkkk',
  'kkkkkbkwkkkbkkkkkkkk',
  'kkkkkkkwkkkkbkkkkkkk',
  'kkkkkkwkkkkkkkkkkkkk',
  'kkkkkkwkkkkkkkkkkkkk',
  'kkkkkkccccckkkkkkkkk',
  'kkkkbbbbbbbbbkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkk',
]" />
<PixelArt caption="Poison: round bubbles, drips, slow edges. The core is dark and the rim is light." :colors="{ k: '#1a1423', w: '#f4f1e8', e: '#2e5c4b', f: '#4d9b54', l: '#a7d468' }" :rows="[
  'kkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkkkkkkkkkkkk',
  'kkkkkkkkkklkkklllkkk',
  'kkkklllkllflllwfllkk',
  'kkkklfllwfffflffflkk',
  'kkkkllllffeefllfllkk',
  'kkkkkklffeeeeflllkkk',
  'kkkkkkklfeeeellllkkk',
  'kkkkkkllffeeelffllkk',
  'kkkkllflllflleeeflkk',
  'kkklwffffllfeeeeelkk',
  'kkklffeelffeeeeeeflk',
  'kklffeeeelfeeeeeelkk',
  'kkklfeeeelfeeeeeelkk',
  'kkklffeeellfeeeellkk',
  'kkkkllfllklllflllkkk',
  'kkkffffffffffffffkkk',
  'kkkkkkeeekkkkkkkkkkk',
]" />
</div>

| Element | Shapes | Movement | Ramp, dark to light | What stays behind |
| --- | --- | --- | --- | --- |
| Ice | Spikes, facets, straight lines | Snaps out, then stands still | Navy, blue, pale cyan, white | Crystals, low mist |
| Fire | Teardrops, curls, torn tails | Never rests, always rises | Dark red, red, orange, yellow | Embers, smoke that climbs |
| Lightning | Corners, thin lines, gaps | On or off, nothing between | Violet, blue, white | Broken afterimage, sparks |
| Poison | Bubbles, drips | Slow, swells and pops | Dark green, green, lime rim | Puddle, rising bubbles |
| Holy or arcane | Circles, thin rays, symmetry | Even, turning | Gold or teal, cream, white | Floating motes |

In the scene the projectile makes this clear. The ice lance is a long, straight wedge about 40 pixels
long with two small barbs. The fireball is a round head with a tail that tears apart. They fly the same
path in the same ten ticks. The impact differs too: ice crystals **overshoot** their final length and
settle in six ticks, then hold still. Flames keep changing shape for as long as they are there.

::: tip 🖌️ Studio tip
Design the impact drawing first, in one flat color. If a friend can name the element from the silhouette
alone, choose the colors. If not, no color will save it.
:::

## The spell is a lamp

Here is what turns an effect into a scene: **the spell is a light source, and it moves**. The way to
paint it in pixel art is to change nothing but the ramp position. Every material already has a ramp from
dark to light. Where the spell light falls, each pixel moves some steps up its own ramp, and the last
steps of that ramp take the color of the spell.

<div class="pixel-row">
<PixelArt verdict="good" caption="Each stone moves up its own ramp. Mortar stays darker than brick, the boulder gets a rim, and the light has a direction." :colors="{ k: '#1a1423', p: '#3d2b4a', m: '#6b4e71', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :rows="[
  'mmmmmmmpmmmmmppkpppppppkpp',
  'mmmmmmmpmmmmmmpkpppppppkpp',
  'mmmdddmpmmmmmmmkpppppppkpp',
  'ppppppppppppppppkkkkkkkkkk',
  'dddpdddddddpmmmmpppkpppppp',
  'dddpdddddddpmmmmmppkpppppp',
  'dddpdddddddpmmmmmppkpppppp',
  'ppddyddpppppppppppkkkkkkkk',
  'dryyyyyddddddmmpmmoppppkpp',
  'rrywwwydrddddmmpmoommppkpp',
  'ryywwwyyrddddmmpoommmppppp',
  'ddywwwyddpppppoommmmmpppkk',
  'dryyyyyrdddpdmoommmmmppppp',
  'ddrdyrrddddpdmoommmmmppppp',
  'dddpdddddddpmmoommmmmppppp',
  'ppppppppppppppoommmmmppppk',
  'dddddddpdddmmmoommmmmppppp',
  'dddddddddmmmmmoommmmmppppp',
  'mmmdddmmmmmmmmoommmmmppppp',
  'mmmmmmmmmmmmmmpppppppppppp',
  'mmmmmmmmmmmmmppppppppppppp',
  'mmmmmmmmmmmppppppppppppppp',
]" />
<PixelArt verdict="bad" caption="A dithered orange disc pasted on top. It hides the bricks, ignores the boulder and looks like fog." :colors="{ k: '#1a1423', p: '#3d2b4a', m: '#6b4e71', w: '#f4f1e8', o: '#f08a4b', y: '#ffd166' }" :rows="[
  'opopopokopopoppkpppppppkpp',
  'popppopkpppppppkpppppppkpp',
  'opopopokopopppokpppppppkpp',
  'kkkokokokkkkkkkkkkkkkkkkkk',
  'opokooopopokopopoppkpppppp',
  'popopopopopkpppppppkpppppp',
  'opooopooopokopoppppkpppppp',
  'kokoyokokokokkkkkkkkkkkkkk',
  'ooyyyyyoooopopokopmppppkpp',
  'poywwwyopopopopkpmmmmppkpp',
  'oyywwwyyopopopokmmmmmppppp',
  'koywwwyokokokkmmmmmmmpppkk',
  'ooyyyyyooookopomommmmppppp',
  'popoyopopopopommmmmmmppppp',
  'opooopooopokopommmmmmppppp',
  'kokokokokokokkmmmmmmmppppk',
  'opopoookopopopomommmmppppp',
  'popopopopoppppmmmmmmmppppp',
  'opopopopopopppommmmmmppppp',
  'pppopppppppppppppppppppppp',
  'opopopopopopoppppppppppppp',
  'pppppppppppppppppppppppppp',
]" />
</div>

Moving along the ramp keeps the drawing alive. Mortar lines remain darker than bricks, and cracks remain
cracks. A disc pasted on top erases all of that.

This is how the hall is built, and how you can do it by hand:

1. **Paint the room dark, but not black.** The wall uses only two or three close values. That leaves
   space above them. A wall that is already mid-grey cannot be lit dramatically.
2. **Extend the stone ramp.** Five blue-violet stone colors are followed by three light colors: `#2f5a86`,
   `#4c8fb8` and `#8fd0e4`. In the Fire palette those three are brown, orange and pale orange.
3. **Paint the lit version in rings.** Close to the spell, move five steps up. A bit farther, four, then
   three, two, one, nothing. A thin dithered seam between rings is enough.
4. **Let the floor win.** The floor faces the light, so it gets a little more than the wall.
5. **Repaint as the light moves.** In an editor, make three lit versions of the background: light on the
   left, in the middle, on the right. The flight only needs those three.

The amount of light follows the beats as well. It climbs through the charge, falls during the inhale,
jumps at impact and then needs more than sixty ticks to fade out. If you squint until you see only the
brightness of the room, you can still follow the story.

### Rim light and cast shadows

The caster and the target get one more thing: a **rim**, a one-pixel line in the light color on every
edge that faces the spell. While the orb is above the mage, the rim is on the top edges. When the lance
flies away, it sits on the right. When the guardian is about to be hit, its left side lights up first,
which tells you where the danger is coming from.

The floor shadows do the opposite. They stretch **away** from the spell. When the lance is halfway, the
shadow of the mage points left and the shadow of the guardian points right. Both are flat wedges, a few
pixels high, in the darkest stone color.

## ▶ Walkthrough

<PixelScene scene="ruin-spell" title="Building the spell, beat by beat" :steps="[
  { show: ['Night sky', 'Ruined wall', 'Columns', 'Floor', 'Rubble', 'Dark frame'], tick: 0, label: 'A dark stage', say: 'Start with the room, not with the spell. It uses few values and no bright color, so there is space to light it up later.' },
  { show: ['Night sky', 'Ruined wall', 'Columns', 'Floor', 'Rubble', 'Guardian', 'Mage', 'Dark frame'], tick: 0, label: 'Two actors', say: 'The caster is small and colorful, the target is large and grey. The empty space between them is the stage for the flight.' },
  { show: ['Night sky', 'Ruined wall', 'Columns', 'Floor', 'Rubble', 'Guardian', 'Mage', 'Charge', 'Dark frame'], tick: 54, label: 'Charge without light', say: 'Motes spiral into a growing orb. It is pretty, but the hall does not react. It still looks like a sticker.' },
  { show: ['Night sky', 'Ruined wall', 'Columns', 'Floor', 'Rubble', 'Spell light', 'Cast shadows', 'Guardian', 'Mage', 'Charge', 'Dark frame'], tick: 54, label: 'Charge with light', say: 'Now the column, the arch and the rubble move up their ramps. No new shapes were drawn, and the orb suddenly has power.' },
  { tick: 60, label: 'The inhale', say: 'The orb shrinks, the light drops, and the mage leans back. These four quiet ticks make the next one loud.' },
  { tick: 66, label: 'Travel', say: 'A long, pointed shape aims at the target. The light travels with it, and the shadows point away from it.' },
  { tick: 73, label: 'Impact', say: 'A white core for three ticks, a ring on the floor, and the strongest room light of the whole loop.' },
  { tick: 90, label: 'Aftermath', say: 'The crystals have settled and the guardian is frozen in place. Half of the ice stands behind it and half in front, so it is truly inside.' },
  { grey: true, tick: 73, label: 'Value check', say: 'In grey, the impact is still the brightest spot and the mage is still easy to find. The spell works without its color.' },
]" />

## Timing it by hand

You do not need 150 different drawings. This is a realistic list for one spell in an editor:

- **Caster:** 4 drawings (idle, staff raised, lean back, thrust). They are held for 26, 32, 3 and 25
  ticks. The poses do the acting, so there are no in-betweens.
- **Charge:** 6 drawings of orb and motes, two ticks each, then repeat the last three.
- **Projectile:** 2 drawings, alternating while you move the layer about 5 pixels per tick.
- **Impact:** 6 drawings with holds of 1, 1, 1, 2, 2 and 3 ticks.
- **Aftermath:** 4 drawings of crystals (grown, cracked, half, stumps) and one mist shape you slide.
- **Light:** 5 versions of the background (dark, charge, two for the flight, impact), plus a fade back
  through the same versions.

Put the effect, the actors and the light on separate layers or groups. You will retime the effect many
times, and you do not want to repaint the wall each time.

## Try it

Draw an impact in an element of your choice: 32×32, five drawings. Start with the biggest one. Then draw
the burst before it and three steps of aftermath after it.

<PixelEditor :width="32" :height="32" palette="craft16" animate :fps="12" id="m18-l01-impact" title="Element impact (32×32)" />

When it works, add a floor line and light the floor below the impact in the brightest two drawings.

## Common pitfalls

::: warning The charge has no direction
Particles that wander around look like fireflies. Let every mote move **toward** the orb and speed up on
the way. The eye follows them to the place where the spell will start.
:::

::: warning Everything ends together
If the ring, the debris, the crystals and the light all vanish on the same tick, the spell looks switched
off. Let them leave in order: core, ring, debris, light, mist.
:::

::: warning The room is brighter than the spell
A lit wall should stay below the core in value. Keep white and near-white for the spell itself.
:::

::: warning A target that does not care
Three pixels of recoil and a new pose do more for the impact than twenty extra particles.
:::

## Quiz

<Quiz :questions="[
  { q: 'What happens in the four ticks just before the release?', options: ['The orb flashes white', 'The orb shrinks and the room gets darker', 'The mage starts to run', 'The projectile appears at the target'], answer: 1, explain: 'This is the inhale: less light and a smaller shape make the release feel much stronger by contrast.' },
  { q: 'How do you light a brick wall without losing the bricks?', options: ['Lay a dithered disc over it', 'Paint the wall in one bright color', 'Redraw it with thicker outlines', 'Move each color some steps up its own ramp'], answer: 3, explain: 'Mortar and brick both get lighter, so the difference between them, and with it the texture, is kept.' },
  { q: 'You recolor a flame from orange to blue. Why does it not look like ice?', options: ['Its silhouette and movement are still those of fire', 'The blue is too dark', 'Ice needs more colors', 'It needs a bigger impact'], answer: 0, explain: 'Shape and movement carry the element. Ice wants straight edges, points and stillness.' },
  { q: 'Which part of a spell should usually last longest?', options: ['Release', 'Travel', 'Aftermath', 'The white core'], answer: 2, explain: 'Fast in, slow out also holds for a whole sequence. In the scene the aftermath takes about sixty ticks, the white core three.' },
]" />

## Key takeaways

- A spell has five beats: **charge, release, travel, impact, aftermath**. Slow at both ends, fast in the
  middle.
- An **inhale** of three or four ticks before the release makes the burst feel bigger.
- **Silhouette and movement** name the element. Color confirms it.
- The spell is a **moving lamp**: shift every material up its own ramp, add rims toward the light, and
  cast shadows away from it.
- Keep the stage **dark but not black**, and reserve near-white for the core.
- Let the parts **leave one after another**.
