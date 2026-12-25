# Bosses: big sprites in moving parts

> After this lesson you can build a boss of 64 pixels and more from separate parts, give it weight through timing,
> warn the player fairly before each attack, and show a weak point without a single word.

## Why it matters

A 16-pixel slime needs six quick drawings. Try the same with a 70-pixel giant and you will spend a week redrawing
rocks. The lines will wobble from frame to frame, and in the end it still looks like a large slime.

Big sprites need a different way of working. You draw each piece **once** and very well, and then you **move the
pieces**. The skill shifts from drawing frames to placing, delaying and timing.

<PixelScene scene="stone-guardian" caption="The guardian: idle, warning, slam, a stuck fist and a chance to strike back. Watch the hero only on the first round and the boss only on the second." />

## Cut it into parts

The guardian is about 65 pixels tall next to a hero of 12. It consists of fifteen stones and a few extras:

| Part | Pieces | Moves |
| --- | --- | --- |
| Feet | 2 stones | Never |
| Legs, hip | 3 stones | Sink by up to 9 px |
| Chest with the core | 2 stones | Tilts forward and back |
| Head | 1 stone, two eyes | Late, by 1 to 5 px |
| Each arm | Upper arm, forearm, fist | Large arcs |
| Near shoulder | 1 cap | Covers the joint |

How to do this by hand:

1. **Draw the whole boss once** in its idle pose, on one layer. Get the silhouette, light and detail right here.
2. **Cut** it into one layer per part. Stone, armor and shells are easy; soft bodies need larger pieces.
3. **Extend** every part under its neighbour by 3 or 4 pixels. Without this overlap a gap opens at the first bend.
4. **Mark the pivot**, the point around which the part turns: shoulder, elbow, hip.
5. **Hide the joints** under something round: a shoulder cap, a cuff, moss, fur.

Moving a part by whole pixels costs nothing. **Rotation** is different. Turning pixel art in the editor destroys its clean clusters. For small
angles (up to about ten degrees) shift rows or columns by one pixel instead. For large angles redraw the part. For
the guardian's arm that means perhaps five drawings: hanging, forward, raised, coming down, planted.

When you redraw a turned part, turn the **shape** but not the **light**. Highlights stay on whichever side
faces the sun now. The moss in the scene also stays on top, no matter how the stones tilt.

## Breathing in layers

An idle boss that moves up and down as one piece looks like a sticker in an elevator.

<div class="pixel-row">
<PixelAnim title="Layered breath" caption="Do: chest first, head three ticks later, fists five ticks later." :fps="12" :colors="{ k: '#1a1423', g: '#a8a0b8', v: '#6b4e71', y: '#ffd166', p: '#3d2b4a', o: '#f08a4b' }" :frames="[
  { hold: 1, rows: [
    '..............................',
    '..............................',
    '........kkkk..................',
    '.......kggggk.................',
    '.......kvvvvvk................',
    '......kvyyvyvvk...............',
    '.......kvvvvvk................',
    '........kvvvkkkkkk.kkk........',
    '.........kkkkgggggkggvk.......',
    '.........kkkggggvpgvvvvk......',
    '.......kkvpggggvvpvvvvvk......',
    '......kvvppggvvvvvpvvvvvk.....',
    '.....kvvpppvvvvvvvvpvvvvvk....',
    '....kvpppppgyovvvvvpkvvvvk....',
    '....kpppppkoooovvvvpkkgvvk....',
    '....kppppkkgoovvvvvpkgvvvk....',
    '....kppppkggvvvvvvvgpgvvvk....',
    '....kpppppgvgvvvvvppgvvvvk....',
    '....kpppppvvgvvvvvppgvvvvk....',
    '....kpppppvvvvvvvvvpvvvvpk....',
    '....kpppppvvvvvvppvpvvvvpk....',
    '.....kpppgvvvvvpppvpvvpppk....',
    '......kkkgvvvvkkkvvvppkkk.....',
    '........kgvvvvk.kvvvvvk.......',
    '........kgvvvvk.kvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
  ] },
  { hold: 2, rows: [
    '..............................',
    '..............................',
    '..............................',
    '........kkkk..................',
    '.......kggggk.................',
    '.......kvvvvvk................',
    '......kvyyvyvvk...............',
    '.......kvvvvvkkkkk.kkk........',
    '........kvvvkgggggkggvk.......',
    '.........kkkggggvpgvvvvk......',
    '.......kkvpggggvvpvvvvvk......',
    '......kvvppggvvvvvpvvvvvk.....',
    '.....kvvpppvvvvvvvvpvvvvvk....',
    '....kvpppppgyovvvvvpkvvvvk....',
    '....kpppppkoooovvvvpkkgvvk....',
    '....kppppkkgoovvvvvpkgvvvk....',
    '....kppppkggvvvvvvvgpgvvvk....',
    '....kpppppgvgvvvvvppgvvvvk....',
    '....kpppppvvgvvvvvppgvvvvk....',
    '....kpppppvvvvvvvvvpvvvvpk....',
    '....kpppppvvvvvvppvpvvvvpk....',
    '.....kpppgvvvvvpppvpvvpppk....',
    '......kkkgvvvvkkkvvvppkkk.....',
    '........kgvvvvk.kvvvvvk.......',
    '........kgvvvvk.kvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '........kkkk..................',
    '.......kggggk.................',
    '.......kvvvvvk................',
    '......kvyyvyvvk...............',
    '.......kvvvvvkkkkk.kkk........',
    '........kvvvkgggggkggvk.......',
    '.........kkkggggvpgvvvvk......',
    '.......kkvpggggvvpvvvvvk......',
    '......kvvppggvvvvvpvvvvk......',
    '.....kvvpppvvvvvvvpvvvvk......',
    '....kvpppppgyovvvvvpvvvvk.....',
    '....kpppppkoooovvvvpvvvvk.....',
    '....kppppkggoovvvvvgpvvvk.....',
    '....kppppkgvgvvvvvppvvvvk.....',
    '....kpppppvvgvvvvvppvvvvvk....',
    '....kpppppvvvvvvvvvpvvvvvk....',
    '....kpppppvvvvvvppvpvvvvvk....',
    '....kpppppvvvvvpppvpvvvvvk....',
    '.....kpppgvvvvkkkvvpvvvvpk....',
    '......kkkgvvvvk.kvvpvvpppk....',
    '........kgvvvvk.kvvvppkkk.....',
    '.......kvvvvvvkkvvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
  ] },
  { hold: 2, rows: [
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '........kkkk..................',
    '.......kggggk.................',
    '.......kvvvvvk................',
    '......kvyyvyvvk...............',
    '.......kvvvvvkkkkk.kkk........',
    '........kvvvkgggggkggvk.......',
    '.........kkkggggvpgvvvvk......',
    '........kvpggggvvpvvvvvk......',
    '.......kvppggvvvvvpvvvvk......',
    '......kvpppvvvvvvvpvvvvk......',
    '.....kvvpppgyovvvvvpvvvvk.....',
    '.....kvppppoooovvvvpvvvvk.....',
    '....kvppppggoovvvvvgpvvvk.....',
    '....kvppppgvgvvvvvppvvvvk.....',
    '....kpppppvvgvvvvvppvvvvvk....',
    '....kpppppvvvvvvvvvpvvvvvk....',
    '....kpppppvvvvvvppvpvvvvvk....',
    '....kpppppvvvvvpppvpvvvvvk....',
    '....kpppppvvvvkkkvvpvvvvpk....',
    '.....kpppgvvvvk.kvvpvvpppk....',
    '......kkkgvvvvk.kvvvppkkk.....',
    '.......kvvvvvvkkvvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
  ] },
  { hold: 2, rows: [
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '........kkkk..................',
    '.......kggggk.................',
    '.......kvvvvvk................',
    '......kvyyvyvvkkkk.kkk........',
    '.......kvvvvvgggggkggvk.......',
    '........kvvvggggvpgvvvvk......',
    '........kvpggggvvpvvvvvk......',
    '.......kvppggvvvvvpvvvvk......',
    '......kvpppvvvvvvvpvvvvk......',
    '.....kvvpppgyovvvvvpvvvvk.....',
    '.....kvppppoooovvvvpvvvvk.....',
    '....kvppppggoovvvvvgpvvvk.....',
    '....kvppppgvgvvvvvppvvvvk.....',
    '....kpppppvvgvvvvvppvvvvvk....',
    '....kpppppvvvvvvvvvpvvvvvk....',
    '....kpppppvvvvvvppvpvvvvvk....',
    '....kpppppvvvvvpppvpvvvvvk....',
    '....kpppppvvvvkkkvvpvvvvpk....',
    '.....kpppgvvvvk.kvvpvvpppk....',
    '......kkkgvvvvk.kvvvppkkk.....',
    '.......kvvvvvvkkvvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '........kkkk..................',
    '.......kggggk.................',
    '.......kvvvvvk................',
    '......kvyyvyvvkkkk.kkk........',
    '.......kvvvvvgggggkggvk.......',
    '........kvvvggggvpgvvvvk......',
    '........kvpggggvvpvvvvvk......',
    '.......kvppggvvvvvpvvvvk......',
    '......kvpppvvvvvvvpvvvvk......',
    '.....kvvpppgyovvvvpvvvvk......',
    '.....kvppppoooovvvvpvvvk......',
    '....kvppppggoovvvvvpvvvk......',
    '....kvppppgvgvvvvvppvvvvk.....',
    '....kpppppvvgvvvvvppvvvvk.....',
    '....kpppppvvvvvvvvvpvvvvk.....',
    '....kpppppvvvvvvppvpvvvvvk....',
    '....kpppppvvvvvpppvpvvvvvk....',
    '....kpppppvvvvkkkvvpvvvvvk....',
    '.....kpppgvvvvk.kvvpvvvvpk....',
    '......kkkgvvvvk.kvvpvvpppk....',
    '.......kvvvvvvkkvvvvppkkk.....',
    '.......kvvvvvvkkvvvvvvk.......',
    'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '........kkkk..................',
    '.......kggggk.................',
    '.......kvvvvvk................',
    '......kvyyvyvvkkkk.kkk........',
    '.......kvvvvvgggggkggvk.......',
    '........kvvvggggvpgvvvvk......',
    '........kvpggggvvpvvvvvk......',
    '.......kvppggvvvvvpvvvvk......',
    '.......kvppvvvvvvvpvvvvk......',
    '.......kvppgyovvvvpvvvvk......',
    '......kvpppoooovvvvpvvvk......',
    '......kvpppgoovvvvvpvvvk......',
    '......kppppvgvvvvvppvvvvk.....',
    '.....kvppppvgvvvvvppvvvvk.....',
    '.....kvppppvvvvvvvvpvvvvk.....',
    '....kvppppvvvvvvppvpvvvvvk....',
    '....kvppppvvvvvpppvpvvvvvk....',
    '....kpppppvvvvkkkvvpvvvvvk....',
    '....kpppppvvvvk.kvvpvvvvpk....',
    '.....kpppgvvvvk.kvvpvvpppk....',
    '......kkvvvvvvkkvvvvppkkk.....',
    '.......kvvvvvvkkvvvvvvk.......',
    'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
  ] },
  { hold: 3, rows: [
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '........kkkk..................',
    '.......kggggk.................',
    '.......kvvvvvk................',
    '......kvyyvyvvkkkk.kkk........',
    '.......kvvvvvgggggkggvk.......',
    '........kvvvggggvpgvvvvk......',
    '........kvpggggvvpvvvvvk......',
    '.......kvppggvvvvvpvvvvk......',
    '.......kvppvvvvvvvpvvvvk......',
    '.......kvppgyovvvvpvvvvk......',
    '......kvpppoooovvvvpvvvk......',
    '......kvpppgoovvvvvpvvvk......',
    '......kppppgvvvvvvvpvvvvk.....',
    '.....kvppppvgvvvvvppvvvvk.....',
    '.....kvppppvgvvvvvppvvvvk.....',
    '....kvppppvvvvvvvvvpvvvvvk....',
    '....kvppppvvvvvvppvpvvvvvk....',
    '....kpppppvvvvvpppvpvvvvvk....',
    '....kpppppvvvvkkkvvpvvvvpk....',
    '.....kpppgvvvvk.kvvpvvpppk....',
    '......kkkgvvvvk.kvvvppkkk.....',
    '.......kvvvvvvkkvvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '..............................',
    '..............................',
    '..............................',
    '........kkkk..................',
    '.......kggggk.................',
    '.......kvvvvvk................',
    '......kvyyvyvvk...............',
    '.......kvvvvvkkkkk.kkk........',
    '........kvvvkgggggkggvk.......',
    '.........kkkggggvpgvvvvk......',
    '........kvpggggvvpvvvvvk......',
    '.......kvppggvvvvvpvvvvk......',
    '.......kvppvvvvvvvpvvvvk......',
    '.......kvppgyovvvvpvvvvk......',
    '......kvpppoooovvvvpvvvk......',
    '......kvpppgoovvvvvpvvvk......',
    '......kppppgvvvvvvvpvvvvk.....',
    '.....kvppppvgvvvvvppvvvvk.....',
    '.....kvppppvgvvvvvppvvvvk.....',
    '....kvppppvvvvvvvvvpvvvvvk....',
    '....kvppppvvvvvvppvpvvvvvk....',
    '....kpppppvvvvvpppvpvvvvvk....',
    '....kpppppvvvvkkkvvpvvvvpk....',
    '.....kpppgvvvvk.kvvpvvpppk....',
    '......kkkgvvvvk.kvvvppkkk.....',
    '.......kvvvvvvkkvvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '..............................',
    '..............................',
    '........kkkk..................',
    '.......kggggk.................',
    '.......kvvvvvk................',
    '......kvyyvyvvk...............',
    '.......kvvvvvkkkkk.kkk........',
    '........kvvvkgggggkggvk.......',
    '.........kkkggggvpgvvvvk......',
    '........kvpggggvvpvvvvvk......',
    '.......kvppggvvvvvpvvvvk......',
    '.......kvppvvvvvvvpvvvvk......',
    '.......kvppgyovvvvpvvvvk......',
    '......kvpppoooovvvvpvvvk......',
    '......kvpppgoovvvvvpvvvk......',
    '......kppppkvvvvvvvkvvvvk.....',
    '.....kvppppgvvvvvvvpvvvvk.....',
    '.....kvppppvgvvvvvppvvvvk.....',
    '....kvppppvvgvvvvvppvvvvvk....',
    '....kvppppvvvvvvvvvpvvvvvk....',
    '....kpppppvvvvvvppvpvvvvvk....',
    '....kpppppvvvvvpppvpvvvvpk....',
    '.....kpppgvvvvkkkvvpvvpppk....',
    '......kkkgvvvvk.kvvvppkkk.....',
    '........kgvvvvk.kvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '..............................',
    '..............................',
    '........kkkk..................',
    '.......kggggk.................',
    '.......kvvvvvk................',
    '......kvyyvyvvk...............',
    '.......kvvvvvkkkkk.kkk........',
    '........kvvvkgggggkggvk.......',
    '.........kkkggggvpgvvvvk......',
    '........kvpggggvvpvvvvvk......',
    '.......kvppggvvvvvpvvvvk......',
    '.......kvppvvvvvvvpvvvvk......',
    '.......kvppgyovvvvvpvvvvk.....',
    '......kvpppoooovvvvpvvvvk.....',
    '......kvpppgoovvvvvpkvvvk.....',
    '......kppppkvvvvvvvkvvvvk.....',
    '.....kvppppgvvvvvvvpvvvvvk....',
    '.....kvppppvgvvvvvppvvvvvk....',
    '....kvppppvvgvvvvvppvvvvvk....',
    '....kvppppvvvvvvvvvpvvvvvk....',
    '....kpppppvvvvvvppvpvvvvpk....',
    '....kpppppvvvvvpppvpvvpppk....',
    '.....kpppgvvvvkkkvvvppkkk.....',
    '......kkkgvvvvk.kvvvvvk.......',
    '........kgvvvvk.kvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '..............................',
    '..............................',
    '........kkkk..................',
    '.......kggggk.................',
    '.......kvvvvvk................',
    '......kvyyvyvvk...............',
    '.......kvvvvvkkkkk.kkk........',
    '........kvvvkgggggkggvk.......',
    '.........kkkggggvpgvvvvk......',
    '........kvpggggvvpvvvvvk......',
    '.......kvppggvvvvvpvvvvk......',
    '......kvpppvvvvvvvpvvvvk......',
    '.....kvvpppgyovvvvvpvvvvk.....',
    '.....kvppppoooovvvvpvvvvk.....',
    '....kvppppkgoovvvvvpkvvvk.....',
    '....kvppppkkvvvvvvvkvvvvk.....',
    '....kpppppggvvvvvvvpvvvvvk....',
    '....kpppppgvgvvvvvppvvvvvk....',
    '....kpppppvvgvvvvvppvvvvvk....',
    '....kpppppvvvvvvvvvpvvvvvk....',
    '....kpppppvvvvvvppvpvvvvpk....',
    '.....kpppgvvvvvpppvpvvpppk....',
    '......kkkgvvvvkkkvvvppkkk.....',
    '........kgvvvvk.kvvvvvk.......',
    '........kgvvvvk.kvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
  ] },
  { hold: 2, rows: [
    '..............................',
    '........kkkk..................',
    '.......kggggk.................',
    '.......kvvvvvk................',
    '......kvyyvyvvk...............',
    '.......kvvvvvk................',
    '........kvvvkkkkkk.kkk........',
    '.........kkkkgggggkggvk.......',
    '.........kkkggggvpgvvvvk......',
    '........kvpggggvvpvvvvvk......',
    '.......kvppggvvvvvpvvvvk......',
    '......kvpppvvvvvvvpvvvvk......',
    '.....kvvpppgyovvvvvpvvvvk.....',
    '.....kvppppoooovvvvpvvvvk.....',
    '....kvppppkgoovvvvvpkvvvk.....',
    '....kvppppkkvvvvvvvkvvvvk.....',
    '....kpppppggvvvvvvvpvvvvvk....',
    '....kpppppgvgvvvvvppvvvvvk....',
    '....kpppppvvgvvvvvppvvvvvk....',
    '....kpppppvvvvvvvvvpvvvvvk....',
    '....kpppppvvvvvvppvpvvvvpk....',
    '.....kpppgvvvvvpppvpvvpppk....',
    '......kkkgvvvvkkkvvvppkkk.....',
    '........kgvvvvk.kvvvvvk.......',
    '........kgvvvvk.kvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '..............................',
    '........kkkk..................',
    '.......kggggk.................',
    '.......kvvvvvk................',
    '......kvyyvyvvk...............',
    '.......kvvvvvk................',
    '........kvvvkkkkkk.kkk........',
    '.........kkkkgggggkggvk.......',
    '.........kkkggggvpgvvvvk......',
    '........kvpggggvvpvvvvvk......',
    '.......kvppggvvvvvpvvvvvk.....',
    '......kvpppvvvvvvvvpvvvvvk....',
    '.....kvvpppgyovvvvvpkvvvvk....',
    '.....kvppppoooovvvvpkkgvvk....',
    '....kvppppkgoovvvvvpkgvvvk....',
    '....kvppppkkvvvvvvvkkgvvvk....',
    '....kpppppggvvvvvvvpgvvvvk....',
    '....kpppppgvgvvvvvppgvvvvk....',
    '....kpppppvvgvvvvvppvvvvpk....',
    '....kpppppvvvvvvvvvpvvvvpk....',
    '....kpppppvvvvvvppvpvvpppk....',
    '.....kpppgvvvvvpppvvppkkk.....',
    '......kkkgvvvvkkkvvvvvk.......',
    '........kgvvvvk.kvvvvvk.......',
    '........kgvvvvk.kvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
  ] },
  { hold: 3, rows: [
    '..............................',
    '........kkkk..................',
    '.......kggggk.................',
    '.......kvvvvvk................',
    '......kvyyvyvvk...............',
    '.......kvvvvvk................',
    '........kvvvkkkkkk.kkk........',
    '.........kkkkgggggkggvk.......',
    '.........kkkggggvpgvvvvk......',
    '.......kkvpggggvvpvvvvvk......',
    '......kvvppggvvvvvpvvvvvk.....',
    '.....kvvpppvvvvvvvvpvvvvvk....',
    '....kvpppppgyovvvvvpkvvvvk....',
    '....kpppppkoooovvvvpkkgvvk....',
    '....kppppkkgoovvvvvpkgvvvk....',
    '....kppppkkkvvvvvvvkkgvvvk....',
    '....kpppppggvvvvvvvpgvvvvk....',
    '....kpppppgvgvvvvvppgvvvvk....',
    '....kpppppvvgvvvvvppvvvvpk....',
    '....kpppppvvvvvvvvvpvvvvpk....',
    '.....kpppgvvvvvvppvpvvpppk....',
    '......kkkgvvvvvpppvvppkkk.....',
    '........kgvvvvkkkvvvvvk.......',
    '........kgvvvvk.kvvvvvk.......',
    '........kgvvvvk.kvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '..............................',
    '..............................',
    '........kkkk..................',
    '.......kggggk.................',
    '.......kvvvvvk................',
    '......kvyyvyvvk...............',
    '.......kvvvvvk................',
    '........kvvvkkkkkk.kkk........',
    '.........kkkkgggggkggvk.......',
    '.........kkkggggvpgvvvvk......',
    '.......kkvpggggvvpvvvvvk......',
    '......kvvppggvvvvvpvvvvvk.....',
    '.....kvvpppvvvvvvvvpvvvvvk....',
    '....kvpppppgyovvvvvpkvvvvk....',
    '....kpppppkoooovvvvpkkgvvk....',
    '....kppppkkgoovvvvvpkgvvvk....',
    '....kppppkggvvvvvvvgpgvvvk....',
    '....kpppppgvgvvvvvppgvvvvk....',
    '....kpppppvvgvvvvvppgvvvvk....',
    '....kpppppvvvvvvvvvpvvvvpk....',
    '....kpppppvvvvvvppvpvvvvpk....',
    '.....kpppgvvvvvpppvpvvpppk....',
    '......kkkgvvvvkkkvvvppkkk.....',
    '........kgvvvvk.kvvvvvk.......',
    '........kgvvvvk.kvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
  ] },
]" />
<PixelAnim title="Elevator" caption="Avoid: the whole sprite moves up and down as one piece." :fps="12" :colors="{ k: '#1a1423', g: '#a8a0b8', v: '#6b4e71', y: '#ffd166', p: '#3d2b4a', o: '#f08a4b' }" :frames="[
  { hold: 12, rows: [
    '..............................',
    '..............................',
    '..............................',
    '........kkkk..................',
    '.......kggggk.................',
    '.......kvvvvvk................',
    '......kvyyvyvvk...............',
    '.......kvvvvvkkkkk.kkk........',
    '........kvvvkgggggkggvk.......',
    '.........kkkggggvpgvvvvk......',
    '........kvpggggvvpvvvvvk......',
    '.......kvppggvvvvvpvvvvk......',
    '......kvpppvvvvvvvpvvvvk......',
    '.....kvvpppgyovvvvvpvvvvk.....',
    '.....kvppppoooovvvvpvvvvk.....',
    '....kvppppkgoovvvvvpkvvvk.....',
    '....kvppppggvvvvvvvpvvvvk.....',
    '....kpppppgvgvvvvvppvvvvvk....',
    '....kpppppvvgvvvvvppvvvvvk....',
    '....kpppppvvvvvvvvvpvvvvvk....',
    '....kpppppvvvvvvppvpvvvvvk....',
    '....kpppppvvvvvpppvpvvvvpk....',
    '.....kpppgvvvvkkkvvpvvpppk....',
    '......kkkgvvvvk.kvvvppkkk.....',
    '........kgvvvvk.kvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
  ] },
  { hold: 12, rows: [
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '........kkkk..................',
    '.......kggggk.................',
    '.......kvvvvvk................',
    '......kvyyvyvvk...............',
    '.......kvvvvvkkkkk.kkk........',
    '........kvvvkgggggkggvk.......',
    '.........kkkggggvpgvvvvk......',
    '........kvpggggvvpvvvvvk......',
    '.......kvppggvvvvvpvvvvk......',
    '......kvpppvvvvvvvpvvvvk......',
    '.....kvvpppgyovvvvvpvvvvk.....',
    '.....kvppppoooovvvvpvvvvk.....',
    '....kvppppkgoovvvvvpkvvvk.....',
    '....kvppppggvvvvvvvpvvvvk.....',
    '....kpppppgvgvvvvvppvvvvvk....',
    '....kpppppvvgvvvvvppvvvvvk....',
    '....kpppppvvvvvvvvvpvvvvvk....',
    '....kpppppvvvvvvppvpvvvvvk....',
    '....kpppppvvvvvpppvpvvvvpk....',
    '.....kpppgvvvvkkkvvpvvpppk....',
    '......kkkgvvvvk.kvvvppkkk.....',
    '.......kvvvvvvkkvvvvvvk.......',
    '.......kvvvvvvkkvvvvvvk.......',
    'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
  ] },
]" />
</div>

Both giants use one pixel of movement. The difference is **when**: the chest goes first, the head follows three
ticks later, and the fists arrive two ticks after that. This is the chain rule of
[lesson 1](/modules/17-advanced-animation/01-secondary-motion), used on heavy stones instead of cloth.

Breathe slowly. The guardian needs 32 ticks (almost three seconds) for one breath, a hero this size about half of
that. Add one more tiny clock that ignores the breath, such as the glow of the core or a pebble that drops now and then.

## Weight is time

Nothing in a flat picture weighs anything. The viewer calculates the weight from your timing:

- **Slow to start.** Before the arm rises, the whole body sinks for six ticks. Even the wind-up has a wind-up.
- **Fast in the middle.** The slam itself takes three ticks. Gravity does the work.
- **Stops dead.** The fist hits the floor and stays there for twelve ticks. It does not bounce.
- **Slow to leave.** Then the body needs more than forty ticks to pull itself up again.

The **world must react too**. In the scene the floor slabs jump by up to three pixels in a ring that runs outward, dust
rolls low and wide, chips fly high, and the picture shakes vertically by 3, 2, 2, 1 and 1 pixels. The leaves in the
corners tremble two ticks **after** the ground, which makes the room feel large.

Finally, use contrast. The hero crosses more than twenty pixels in seven ticks. The boss does nothing quickly except fall. If both
moved at the same speed, the boss would shrink to a person in a costume.

::: tip 🔍 Zoom out
Hide the Hero layer for a moment. Without it the guardian could be ten centimetres tall. Always animate a boss with
the player's sprite in the file.
:::

## Telegraphs: a fair warning

A **telegraph** is a pose or signal that tells the player what is about to happen, where and when. Big attacks
without one feel unfair; with one they feel exciting.

<div class="pixel-row">
<PixelArt verdict="good" caption="Arm high and clear of the body, weight leaning away, core glowing: three signals at once." :colors="{ k: '#1a1423', g: '#a8a0b8', v: '#6b4e71', y: '#ffd166', p: '#3d2b4a' }" :rows="[
  '..............................',
  '........................kkkkk.',
  '.......................kgggvvk',
  '..........kkkk.........kgvvvvk',
  '.........kggggk........kvvvvvk',
  '.........kvvvvvk.......kvvvvvk',
  '........kvyyvyvvk......kvvvvvk',
  '.........kvvvvvkkkkk.kkkkvvvvk',
  '..........kvvvkgggggkgggggvvvv',
  '...........kkkggggvpgvvvvvvvvv',
  '..........kvpggggvvpvvvvvvvvpk',
  '.........kvppggvvvvvpvpppppkk.',
  '.........kvppggvvvvvvpkkkkk...',
  '.........kvppgyyvvvvppk.......',
  '.........kvppyyyyvvvppk.......',
  '.........kpppgyyvvvppk........',
  '.........kpppgvvvvvppk........',
  '.........kpppgvvvvppvk........',
  '........kvpppgvvvvpvvvk.......',
  '........kvpppvvvvppvvvk.......',
  '........kppppvvvppvvvvk.......',
  '........kppppvvpppvvvvk.......',
  '........kpppppkkkvvvvvk.......',
  '........kgpppvk.kvvvvvk.......',
  '........kgvvvvk.kvvvvvk.......',
  '.......kvvvvvvkkvvvvvvk.......',
  '.......kvvvvvvkkvvvvvvk.......',
  'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
]" />
<PixelArt verdict="bad" caption="The fist rises in front of the chest, stone on stone. As a silhouette nothing changed." :colors="{ k: '#1a1423', g: '#a8a0b8', v: '#6b4e71', y: '#ffd166', p: '#3d2b4a' }" :rows="[
  '..............................',
  '..............................',
  '..............................',
  '........kkkk..................',
  '.......kggggk.................',
  '.......kvvvvvk................',
  '......kvyyvyvvk...............',
  '.......kvvvvvkkkkk.kkk........',
  '........kvvvkgggggkggvk.......',
  '.........kkkggggvpgvvvvk......',
  '........kvpgppppppgvvvpk......',
  '.......kvpppgggggpgvvvk.......',
  '......kvppppgvvvvggvvvk.......',
  '.....kvvppppvvvvvvvvvpk.......',
  '.....kvpppppvvvvvvvvvpk.......',
  '....kvppppkpvvvvvvvvvk........',
  '....kvppppggpppppppppk........',
  '....kpppppgvgvvvpppppk........',
  '....kpppppvvgvvvvvpvvvk.......',
  '....kpppppvvvvvvvvvvvvk.......',
  '....kpppppvvvvvvppvvvvk.......',
  '....kpppppvvvvvpppvvvvk.......',
  '.....kpppgvvvvkkkvvvvvk.......',
  '......kkkgvvvvk.kvvvvvk.......',
  '........kgvvvvk.kvvvvvk.......',
  '.......kvvvvvvkkvvvvvvk.......',
  '.......kvvvvvvkkvvvvvvk.......',
  'vvvvvvvvkkvppkvvkkvppkvvvvvvvv',
]" />
</div>

A good telegraph answers three questions:

| Question | How the guardian answers |
| --- | --- |
| **What?** The pose | The arm is high and clear of the body: a slam from above |
| **Where?** The ground | A shadow grows on the exact spot the fist will hit |
| **When?** The change | The arm stops rising, the core burns white, the stones shiver. The hold lasts 7 ticks |

The hold is where the player decides. Seven ticks at 12 frames per second are about 0.6 seconds, enough to react
to a familiar attack. Give a new or deadly attack a full second. Do not freeze the drawing completely, though: a
**moving hold** drifts one or two pixels or trembles, so that it reads as tension and not as a crash.

Give each attack its own silhouette from the first raised pixel. If slam and sweep begin with the same pose, the
player cannot learn them.

## Weak points and openings

The core is the only warm, saturated spot on a grey-green body, so the eye goes there without help. It also **behaves**:
dark and calm while idle, bright during the attack and brightest in the opening afterwards. Color says *here*, brightness
says *now*.

Then place the weak point where the attack exposes it. While idle, the core is half hidden behind the arm. After the slam the chest
hangs forward and low and the arm forms a ramp toward it. The hero runs in, strikes at tick 87 and rolls away while the boss
still rises. The boss's **recovery is the player's turn**. So count these ticks with care: here there are about nineteen
between the impact and the strike.

When a weak point is hit, flash only that spot, not all 60 pixels. A giant that turns completely white looks like paper.

## ▶ Walkthrough

<PixelScene scene="stone-guardian" title="One attack in eight moments" :steps="[
  { tick: 8, label: 'Idle', say: 'The guardian breathes. Feet still, chest first, head and fists late. The core is dark orange.' },
  { tick: 45, label: 'Sink', say: 'The whole body drops by four pixels before anything rises. This small wind-up announces the big one.' },
  { tick: 58, label: 'Raised', say: 'The fist is up, clear of the head. The chest leans back, the core lights up, and a shadow marks the target on the floor.' },
  { tick: 64, label: 'Hold', say: 'It trembles, but it does not move on. Grit falls from the shoulder. The hero is already rolling away.' },
  { tick: 67, label: 'Down', say: 'One smear, drawn as a wide band of stone color. The arm is stretched to its full length.' },
  { tick: 68, label: 'Impact', say: 'Floor, dust, chips and shake all start on this tick. The far arm swings back as a counterweight.' },
  { tick: 78, label: 'Stuck', say: 'Ten ticks later the fist is still in the floor and the core hangs low, within reach. This is the reward for dodging.' },
  { tick: 87, label: 'Counterattack', say: 'The hero jumps up the arm and hits the core. Only a small circle around the core flashes.' },
  { tick: 104, label: 'Recover', say: 'The body straightens slowly. The next breath starts at the end of the loop.' },
]" />

## Try it

Draw a small boss of three parts: body, head and one large fist. Give it a two-drawing idle in which the head is late,
then a telegraph pose and a slam. Leave a hero of 6 pixels in the corner to show the scale.

<PixelEditor :width="64" :height="48" palette="craft16" animate :fps="8" id="m17-l4-boss" title="Three-part boss (64×48)" />

## Common pitfalls

- **More size, same speed.** Double the height, and give the wind-up and recovery at least one and a half times the ticks.
- **Equal detail everywhere.** Keep large quiet surfaces. Put the small, bright pixels on the face and the weak point.
- **Gaps at the joints.** Extend parts beneath each other before you animate.
- **Sliding feet.** Lock the feet layers. They are what makes the rest look heavy.
- **Rotated highlights.** After turning a part, repaint its light.
- **An outline as thin as the hero's in a similar color.** A slightly darker or thicker outline separates the boss from a busy room.

## Quiz

<Quiz :questions="[
  { q: 'Why extend each body part a few pixels under its neighbour?', options: ['To make the file smaller', 'So that no gap opens when a joint bends', 'To have more colors'], answer: 1, explain: 'The hidden overlap fills the joint in every pose.' },
  { q: 'What makes the guardian feel heavy?', options: ['Slow start, very fast fall, dead stop, long recovery', 'A constant slow speed in every phase', 'Many small bounces after the impact'], answer: 0, explain: 'Contrast in timing reads as mass. Constant slowness only reads as slow motion.' },
  { q: 'What is the hold at the top of the raised arm for?', options: ['To save drawings', 'To show off the shading', 'To let the core cool down', 'To give the player time to read the attack and react'], answer: 3, explain: 'The telegraph hold is the decision moment. Here it is 7 ticks, about 0.6 seconds.' },
  { q: 'When is the best moment to make the weak point brightest?', options: ['During the idle', 'All the time', 'While the player can reach it'], answer: 2, explain: 'Position tells the player where to hit; the change in brightness tells them when.' },
]" />

## Key takeaways

- Draw a big sprite once, cut it into overlapping parts and move the parts.
- Turn shapes, not light.
- Layer the breath: chest, head, fists, a few ticks apart.
- Weight is slow, fast, stop, slow, plus a world that reacts.
- A telegraph tells what, where and when, with a moving hold.
- The recovery is the player's turn. Show the weak point then.
