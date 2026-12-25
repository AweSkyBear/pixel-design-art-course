# Four legs, wings & tentacles

> After this lesson you can animate a four-legged walk and gallop, a wing beat with real lift, and
> boneless things such as tentacles, snakes and jellyfish, and you will know which body part to draw first in each.

## Why it matters

You can make a person walk, so a wolf should be the same with two more legs. Then you try it, and the legs
tangle, the back is a plank and the animal seems to skate. Creatures have their own rhythm. The good news is that
each family has one simple rule under all the detail:

- **Four legs:** the spine decides, the legs follow an order.
- **Wings:** down is fast and open, up is slow and folded.
- **Boneless:** one wave travels along the body.

<PixelScene scene="fox-gallop" caption="One stride is 8 ticks long. Hide the background layers and step through a stride with the arrows." />

## Learn the leg first

An animal's hind leg does not bend backwards. The joint that seems to be a wrong-way knee is the **heel**, and
the animal stands on its toes. The real knee sits high up, near the belly, and points forward like yours.

So a hind leg has three pieces: thigh forward, shin back, long foot down. A front leg has two long pieces and
a short one: the elbow, close to the chest, points **back**, and the wrist is low. If you remember only one thing, make it
this: **knee points forward, elbow points back.** Swap them and any viewer will feel that something is wrong.

Draw the pair on the far side one value darker and without highlights. Four legs in the same color become a
fence.

## The walk: four even beats

In a walk every foot lands alone, in this order: left hind, left front, right hind, right front.

<PixelAnim title="Walk" caption="Four even beats: left hind, left front, right hind, right front. The back stays level." :fps="12" :colors="{ k: '#1a1423', o: '#f08a4b', w: '#f4f1e8', y: '#ffd166', r: '#c83f49', m: '#7a2e3a', v: '#6b4e71' }" :frames="[
  { hold: 1, rows: [
    '...................k....',
    '..................kok...',
    '..................kookk.',
    '.................kookwwk',
    '......kkkkkkkkkkkoooook.',
    '.....kyyyyyyyyyoooorkk..',
    '....kooooooooooooork....',
    '..kkooooooooooooorok....',
    '.kooooooooooooooook.....',
    'kooooroorrrkrrrooomk....',
    'krrrrmookkk.kkkkoommk...',
    '.kkkmmook.....kkooommk..',
    '...kmmookk...kooooomk...',
    '....kmooook.koooommk....',
    '....kmmkoook.kkkkmk.....',
    'vvvvvkkvkkkvvvvvvkvvvvvv',
  ] },
  { hold: 1, rows: [
    '...................k....',
    '..................kok...',
    '..................kookk.',
    '.................kookwwk',
    '......kkkkkkkkkkkoooook.',
    '.....kyyyyyyyyyoooorkk..',
    '...kkooooooooooooork....',
    '.kkoooooooooooooorok....',
    'koooooooooooooooook.....',
    'oooooroorrrkrrrooook....',
    'kkkmroookkk.kkkkkoook...',
    '...kmook.......kooook...',
    '...kmoook.....kooommk...',
    '...kmmoook.....kmmmk....',
    '....kmkkook....kmmk.....',
    'vvvvvkvvkkvvvvvvkkvvvvvv',
  ] },
  { hold: 1, rows: [
    '...................k....',
    '..................kok...',
    '..................kookk.',
    '.................kookwwk',
    '......kkkkkkkkkkkoooook.',
    '.....kyyyyyyyyyoooorkk..',
    '...kkooooooooooooork....',
    '.kkoooooooooooooorok....',
    'kooooooooooooooooookk...',
    'oooorooorrrkrrrooooook..',
    'kkkmmookkkk.kkkkkmoook..',
    '..kmmook........koook...',
    '...koookk.......koomk...',
    '...kmmoook.....kmokk....',
    '...kmmkook....kmmk......',
    'vvvvkkvkkvvvvvvkkvvvvvvv',
  ] },
  { hold: 1, rows: [
    '........................',
    '...................k....',
    '..................kokk..',
    '.................kookok.',
    '..............kkkoooowwk',
    '.....kkkkkkkkkyyoooookk.',
    '....kyyyyyyyyyooooork...',
    '..kkoooooooooooooork....',
    'kkoooooooooooooooook....',
    'oooooooorrrrrrroooook...',
    'krrrrookkkkkkkkkoooook..',
    '.kkmoook........kmmook..',
    '...koook.......kkmook...',
    '....koook.....kmmmook...',
    '.....koook....kmmkook...',
    'vvvvvvkkkvvvvvvkkvkkvvvv',
  ] },
  { hold: 1, rows: [
    '........................',
    '...................k....',
    '..................kokk..',
    '.................kookok.',
    '..............kkkoooowwk',
    '.....kkkkkkkkkyyoooookk.',
    '....kyyyyyyyyyooooork...',
    '..kkoooooooooooooork....',
    'kkooooooooooooooorok....',
    'oooooooorrrrrrrooookk...',
    'krrroookkkkkkkkkoooook..',
    '.kkooomk.......kmmook...',
    '..kooommk......kkmook...',
    '...kkook......kmmmook...',
    '.....kook....kmmmook....',
    'vvvvvvkkvvvvvvkkkkkvvvvv',
  ] },
  { hold: 1, rows: [
    '........................',
    '...................k....',
    '..................kokk..',
    '.................kookok.',
    '..............kkkoooowwk',
    '.....kkkkkkkkkyyoooookk.',
    '....kyyyyyyyyyooooork...',
    '..kkkooooooooooooork....',
    '.kooooooooooooooorok....',
    'kooooooorrrrrrrooook....',
    'krroooomkkkkkkkkooook...',
    '.kkooomkkk.....kmmook...',
    '..kooommmmk...kkmmook...',
    '...kooommmk..kmmmook....',
    '....kookkk..kmmmkook....',
    'vvvvvkkvvvvvvkkkvkkvvvvv',
  ] },
  { hold: 1, rows: [
    '...................k....',
    '..................kok...',
    '..................kookk.',
    '.................kookwwk',
    '......kkkkkkkkkkkoooook.',
    '.....kyyyyyyyyyoooorkk..',
    '....kooooooooooooork....',
    '..kkooooooooooooorok....',
    '.kooooooooooooooook.....',
    'kooooooorrrkrrrooook....',
    'krrooommkkk.kkkkmoook...',
    '.kkookmmk......kkmook...',
    '...koommmkk...kmmook....',
    '...kookmmmmk.kmmmook....',
    '....kookkmmk..kkook.....',
    'vvvvvkkvvkkvvvvvkkvvvvvv',
  ] },
  { hold: 1, rows: [
    '...................k....',
    '..................kok...',
    '..................kookk.',
    '.................kookwwk',
    '......kkkkkkkkkkkoooook.',
    '.....kyyyyyyyyyoooorkk..',
    '....kooooooooooooork....',
    '...kooooooooooooorok....',
    '.kkooooooooooooooomk....',
    'kooooooorrrkrrrooommk...',
    'korooommkkk.kkkkooommk..',
    '.kkookmmk......kmooomk..',
    '..kookmmkk....kmmookk...',
    '...kookmmmk....kook.....',
    '...kookkmmmk..kook......',
    'vvvvkkvvkkkvvvvkkvvvvvvv',
  ] },
  { hold: 1, rows: [
    '...................k....',
    '..................kok...',
    '..................kookk.',
    '.................kookwwk',
    '......kkkkkkkkkkkoooook.',
    '.....kyyyyyyyyyoooorkk..',
    '....kooooooooooooork....',
    '...kooooooooooooorok....',
    '..kooooooooooooooommk...',
    '.koooooorrrkrrrooommmk..',
    'kooooommkkk.kkkkooommk..',
    '.kkoommk........koomk...',
    '..koommmk......koook....',
    '..kookmmmk....kooomk....',
    '..kookkkmmk...kookk.....',
    'vvvkkvvvkkvvvvvkkvvvvvvv',
  ] },
  { hold: 1, rows: [
    '........................',
    '...................k....',
    '..................kokk..',
    '.................kookok.',
    '..............kkkoooowwk',
    '.....kkkkkkkkkyyoooookk.',
    '....kyyyyyyyyyooooork...',
    '....kooooooooooooork....',
    '..kkooooooooooooorok....',
    '.koooooorrrrrrrooommk...',
    'kooooommkkkkkkkkoommmk..',
    'koroommk.......kooommk..',
    '.kkoommk.......kooommk..',
    '...koommk.....koookmmk..',
    '....kkkmmk...kookkkmk...',
    'vvvvvvvkkvvvvvkkvvvkvvvv',
  ] },
  { hold: 1, rows: [
    '........................',
    '...................k....',
    '..................kokk..',
    '.................kookok.',
    '..............kkkoooowwk',
    '.....kkkkkkkkkyyoooookk.',
    '....kyyyyyyyyyooooork...',
    '....kooooooooooooork....',
    '..kkooooooooooooorok....',
    '.koooooorrrrrrroormmk...',
    'koooooomkkkkkkkooommmk..',
    'korooook.......kookmmk..',
    '.kkkmook......kkooommk..',
    '....kmmmk....koooommk...',
    '.....kmmmk..koookkmmk...',
    'vvvvvvkkkvvvvkkkvvkkvvvv',
  ] },
  { hold: 1, rows: [
    '........................',
    '...................k....',
    '..................kokk..',
    '.................kookok.',
    '..............kkkoooowwk',
    '.....kkkkkkkkkyyoooookk.',
    '....kyyyyyyyyyooooork...',
    '...kkooooooooooooork....',
    '..koooooooooooooorok....',
    '.koooooorrrrrrroormmk...',
    'koooooomkkkkkkkooommmk..',
    'krrrookkk.....koookmmk..',
    '.kkooooook....kkoommk...',
    '...kkmmook..kkoooommk...',
    '.....kmmk..kooookmmk....',
    'vvvvvvkkvvvvkkkkvkkvvvvv',
  ] },
]" />

Plan it with 12 ticks. Take the path of one foot: about two thirds of the time it is on the ground and slides back at a
constant speed; the last third it lifts and swings forward. Now give the **same path** to all four feet,
each starting a quarter of the loop (3 ticks) after the one before. The back stays level, the head nods a little
and at least two feet always touch the ground.

This is also a fine walk for a horse, a cow or a slow monster. Heavy animals only need more ticks per loop.

## The gallop: the spine is the engine

A gallop is not a fast walk. The legs work in pairs, and the back folds and unfolds like a spring.

<PixelAnim title="Gallop" caption="Hind pair, stretch, front pair, gather. The back folds and unfolds, and the body leaves the ground twice." :fps="12" :colors="{ k: '#1a1423', o: '#f08a4b', w: '#f4f1e8', y: '#ffd166', r: '#c83f49', m: '#7a2e3a', v: '#6b4e71' }" :frames="[
  { hold: 1, rows: [
    '..................k.....',
    '.................kokk...',
    '................kookok..',
    '........kkkkkkkkoooowwk.',
    '......kkyyyoyyyoooookk..',
    '..kkkkyyoooooooooork....',
    '.kooooooooooooooork.....',
    'koooooooooorrooorok.....',
    '.kkrorooorkkkroork......',
    '...kkkkook...koomk......',
    '......koookkkkoook......',
    '......kmookooooook......',
    '......kmooommooook......',
    '.......kmoookkkkk.......',
    '........kmmook..........',
    'vvvvvvvvvkkkkvvvvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '...................k....',
    '..................kokk..',
    '.................kookok.',
    '......kkkkkkkkkkkoooowwk',
    'kkkkkkyyyyyyyyyyooorkkk.',
    'oooooooooooooooooorkk...',
    'oooooooooooooooooooook..',
    'kkroooooooooooooooooomk.',
    '..kkmooorrrrrrrooooomk..',
    '..kmmookkkkkkkkkkkoomk..',
    '..kmoook........koommk..',
    '..kmook..........kkmk...',
    '...kmook...........k....',
    '...kmook................',
    '....kkook...............',
    'vvvvvvkkvvvvvvvvvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '...................kokk.',
    '..................kookok',
    'kk..............kkooooww',
    'ookkkkkkkk...kkkyoooookk',
    'ooooyyyyyykkkyyyoooork..',
    'kooooooooooyooooooork...',
    '.kooooooooooooooooookk..',
    '.kmmooooooooooooooooook.',
    'kmmooorrrrrrrrrrkkooook.',
    'kmoookkkkkkkkkkk..kmmook',
    'mmook..............kkoom',
    'mmok.................koo',
    'kook..................km',
    'kook...................k',
    '.kk.....................',
    'vvvvvvvvvvvvvvvvvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '...................k....',
    '..................kokk..',
    '..................kookkk',
    'kkkk...........kkkooooww',
    'ooookkkkkkkkkkkyyoooookk',
    'oooooooyyyyyyyooooorkk..',
    'kooooooooooooooooork....',
    'kooooooooooooooooook....',
    'ooomooorrrrorrrrooomk...',
    'oommkkkkkkkkkkkkkoommk..',
    'okkk.............koomk..',
    'k................koook..',
    '..................kook..',
    '...................kook.',
    '...................kmook',
    'vvvvvvvvvvvvvvvvvvvvkkkv',
  ] },
  { hold: 1, rows: [
    '..................k.....',
    '.................kokk...',
    '.................koookk.',
    '............kkkkkoookwwk',
    '.kkkkkkkkkkkyyyyoooookk.',
    'koooooyyyyooooooooork...',
    'koooooooooooooooorrk....',
    '.kooooooooooooooork.....',
    '..kooooorrrrrrroook.....',
    '...koorrkkkkkkkoook.....',
    '...kmoommmk....koook....',
    '...kmmmmkk....kkmook....',
    '....kkkk.....kmmoook....',
    '............kmmoook.....',
    '.............kkook......',
    'vvvvvvvvvvvvvvvkkvvvvvvv',
  ] },
  { hold: 1, rows: [
    '................kokk....',
    '..........kkk...kookkk..',
    '........kkyyykkkoooowwk.',
    '.....kkkyyooooyoooookk..',
    '.kkkkoooooooooooorkk....',
    'kooooooooooooooork......',
    '.krooooooorrrooook......',
    '..kkorroorkkkroork......',
    '....kkkoommk.kook.......',
    '......koommkkkook.......',
    '......koooomooook.......',
    '......koooooooook.......',
    '.......kkkkkmmmk........',
    '............kkk.........',
    '........................',
    'vvvvvvvvvvvvvvvvvvvvvvvv',
  ] },
]" />

One stride has four events. In the fox scene, at 15 frames per second, they fall on these ticks:

| Ticks | Event | Spine | Body |
| --- | --- | --- | --- |
| 0 to 2 | Hind paws land, one tick apart, far under the belly, and push | Opening | Chest rises |
| 3 to 4 | **Stretch**: hind legs trail, front legs reach | Longest and flat | In the air |
| 4 to 6 | Front paws land, one tick apart | Closing | Rump rises |
| 7 | **Gather**: all four legs under the belly | Shortest and arched | In the air again |

Small runners such as foxes, dogs and cats leave the ground twice per stride. Horses are stiffer. They leave
it only once, in the gathered position. A horse that flies through the air fully stretched is a famous mistake in old paintings.

Draw it in this order: the two extreme spines first (long and flat, short and arched), then the paws that touch the
ground, then the legs between body and paws, then the head. The head stays the calmest part. A hunter keeps its eyes on
the target.

**Match the ground.** The fox stays in the middle of the picture and the snow moves 6 pixels per tick. A paw on the
snow must also move back exactly 6 pixels per tick, or it slides. Test it by watching one paw and one
pixel of snow. The other layers move at fixed ratios: mountains 1.5, far trees 3, near trees 4.5, the dark twigs in front 9 pixels per tick.

The tail is a chain with a lag of one tick, as in [lesson 1](/modules/17-advanced-animation/01-secondary-motion).
Eight links and a stride of eight ticks mean that the tail always shows one whole stride of history.

## Wings: down fast, up folded

Wings push air. On the way down they need the largest surface they can get, on the way up the smallest.

<div class="pixel-row">
<PixelAnim title="Strong beat" caption="Do: down in 4 ticks, open. Up in 8 ticks, folded. The body rises on the down stroke." :fps="12" :colors="{ k: '#1a1423', s: '#7fd1e8', b: '#3b7dd8', n: '#1f3f6e', w: '#f4f1e8', o: '#f08a4b', g: '#a8a0b8' }" :frames="[
  { hold: 2, rows: [
    '........................',
    '.......kkk..............',
    '......ksbnk.............',
    '......kbbnk.............',
    '.......kbnk.............',
    '.......kbbnk............',
    '......kbbbbnk...........',
    '......kbbbbnk...........',
    '......kbbbbbnk..........',
    '......kbbbbbnk..........',
    '......kbbbbbnkkkkk......',
    '.....kkbbbbwwwwwkwkk....',
    '..kkkwwwwwwwwwwwwwook...',
    '.kwgggggwwwwwwwwggkk....',
    '.kggggggggwwwgggkk......',
    '..kkkkkkkkkgggkk........',
    '...........kkk..........',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
  ] },
  { hold: 1, rows: [
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '.kkk....................',
    'kssnkkk.................',
    'kbbbbbnkkk..............',
    '.kkbbbbbbnkkkkkkkk......',
    '...kbbbbbbbwwwwwkwkk....',
    '..kkkwwwwwwwwwwwwwook...',
    '.kwgggggwwwwwwwwggkk....',
    '.kggggggggwwwgggkk......',
    '..kkkkkkkkkgggkk........',
    '...........kkk..........',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
  ] },
  { hold: 1, rows: [
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '...........kkkkkkk......',
    '.....kkkkkkwwwwwkwkk....',
    '..kkkwwwwwwwwwwwwwook...',
    '.kwgggggwwwwwwwwggkk....',
    '.kggggggggwwwgggkk......',
    '..kkkbbbbnkgggkk........',
    '...ksbbbnk.kkk..........',
    '..ksbbnkk...............',
    '.kbbnkk.................',
    '..kkk...................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
  ] },
  { hold: 2, rows: [
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '...........kkkkkkk......',
    '.....kkkkkkwwwwwkwkk....',
    '..kkkwwwwwwwwwwwwwook...',
    '.kwgggggwwwwwwwwggkk....',
    '.kggggggggwwwgggkk......',
    '..kkkkbbsbbgggkk........',
    '.....kbsbbnkkk..........',
    '.....kbbbnk.............',
    '.....ksbnk..............',
    '.....kbbnk..............',
    '....kbbnk...............',
    '....kbnk................',
    '.....kk.................',
    '........................',
    '........................',
    '........................',
    '........................',
  ] },
  { hold: 2, rows: [
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '...........kkkkkkk......',
    '.....kkkkkkwwwwwkwkk....',
    '..kkkwwwwwwwwwwwwwook...',
    '.kwgggggwwwwwwwwggkk....',
    '.kggggggggwwwgggkk......',
    '..kkkkkkkkkgggkk........',
    '...........kkk..........',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
  ] },
  { hold: 2, rows: [
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '......kkkkk.............',
    '.....ksbbbnkkkkkkk......',
    '...kkbbbbbbwwwwwkwkk....',
    '..ksbwwwwwwwwwwwwwook...',
    '.kwgggggwwwwwwwwggkk....',
    '.kggggggggwwwgggkk......',
    '..kkkkkkkkkgggkk........',
    '...........kkk..........',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
  ] },
  { hold: 2, rows: [
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '....kkkk................',
    '...kbbsnkkk.............',
    '....kbbbbbnk............',
    '.....kbbbbbnk...........',
    '.....kbbbbbbnkkkkk......',
    '.....kbbbbbwwwwwkwkk....',
    '..kkkwwwwwwwwwwwwwook...',
    '.kwgggggwwwwwwwwggkk....',
    '.kggggggggwwwgggkk......',
    '..kkkkkkkkkgggkk........',
    '...........kkk..........',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
  ] },
]" />
<PixelAnim title="Metronome" caption="Avoid: same speed and same shape both ways, and a body nailed in place." :fps="12" :colors="{ k: '#1a1423', s: '#7fd1e8', b: '#3b7dd8', n: '#1f3f6e', w: '#f4f1e8', o: '#f08a4b', g: '#a8a0b8' }" :frames="[
  { hold: 2, rows: [
    '......ksbnk.............',
    '......kbbnk.............',
    '.......kbnk.............',
    '.......kbbnk............',
    '......kbbbbnk...........',
    '......kbbbbnk...........',
    '......kbbbbbnk..........',
    '......kbbbbbnk..........',
    '......kbbbbbnkkkkk......',
    '.....kkbbbbwwwwwkwkk....',
    '..kkkwwwwwwwwwwwwwook...',
    '.kwgggggwwwwwwwwggkk....',
    '.kggggggggwwwgggkk......',
    '..kkkkkkkkkgggkk........',
    '...........kkk..........',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
  ] },
  { hold: 2, rows: [
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '.kkk....................',
    'kssnkkk.................',
    'kbbbbbnkkk..............',
    '.kkbbbbbbnkkkkkkkk......',
    '...kbbbbbbbwwwwwkwkk....',
    '..kkkwwwwwwwwwwwwwook...',
    '.kwgggggwwwwwwwwggkk....',
    '.kggggggggwwwgggkk......',
    '..kkkkkkkkkgggkk........',
    '...........kkk..........',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
  ] },
  { hold: 2, rows: [
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '...........kkkkkkk......',
    '.....kkkkkkwwwwwkwkk....',
    '..kkkwwwwwwwwwwwwwook...',
    '.kwgggggwwwwwwwwggkk....',
    '.kggggggggwwwgggkk......',
    '..kkkbbbbnkgggkk........',
    '...ksbbbnk.kkk..........',
    '..ksbbnkk...............',
    '.kbbnkk.................',
    '..kkk...................',
    '........................',
    '........................',
    '........................',
    '........................',
  ] },
  { hold: 2, rows: [
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '...........kkkkkkk......',
    '.....kkkkkkwwwwwkwkk....',
    '..kkkwwwwwwwwwwwwwook...',
    '.kwgggggwwwwwwwwggkk....',
    '.kggggggggwwwgggkk......',
    '..kkkkbbsbbgggkk........',
    '.....kbsbbnkkk..........',
    '.....kbbbnk.............',
    '.....ksbnk..............',
    '.....kbbnk..............',
    '....kbbnk...............',
    '....kbnk................',
    '.....kk.................',
    '........................',
  ] },
  { hold: 2, rows: [
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '...........kkkkkkk......',
    '.....kkkkkkwwwwwkwkk....',
    '..kkkwwwwwwwwwwwwwook...',
    '.kwgggggwwwwwwwwggkk....',
    '.kggggggggwwwgggkk......',
    '..kkkbbbbnkgggkk........',
    '...ksbbbnk.kkk..........',
    '..ksbbnkk...............',
    '.kbbnkk.................',
    '..kkk...................',
    '........................',
    '........................',
    '........................',
    '........................',
  ] },
  { hold: 2, rows: [
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '.kkk....................',
    'kssnkkk.................',
    'kbbbbbnkkk..............',
    '.kkbbbbbbnkkkkkkkk......',
    '...kbbbbbbbwwwwwkwkk....',
    '..kkkwwwwwwwwwwwwwook...',
    '.kwgggggwwwwwwwwggkk....',
    '.kggggggggwwwgggkk......',
    '..kkkkkkkkkgggkk........',
    '...........kkk..........',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
    '........................',
  ] },
]" />
</div>

<PixelScene scene="dragon-flight" caption="One beat is 16 ticks: 6 down, 10 up. Watch the chest and the wings at the same time; they always disagree." />

The dragon scene follows a recipe that works for sparrows and monsters alike:

1. **Top.** The wing is open and high. Hold it for a moment: the first ticks of the down stroke are slow.
2. **Down stroke, 6 ticks.** Fully open. The tip trails three ticks behind the shoulder, so the wing bends **upward** while it
   moves down. The air holds the tip back.
3. **Bottom.** The wrist starts to fold while the tip is still arriving.
4. **Up stroke, 10 ticks.** The shoulder and elbow lead, the outer half hangs, closed to about two thirds of its length.
   Near the top the wing snaps open again.

And the **counter-bob**: the body rises while the wings push down and sinks while they come up. The dragon's chest
travels about six pixels, but its head only about two. Without that bob the wings look like decoration.

Size is rhythm. A sparrow beats every 2 or 3 ticks, a crow every 6 to 8, our dragon every 16. If your giant looks like a toy, first
slow the beat down.

For a bat or dragon wing, think of a hand with very long fingers. Draw arm, wrist and four finger lines first, then
hang the skin between them so that it sags in a curve. Shade each skin panel from its finger outward. The far wing gets the
same drawing in darker colors, one or two pixels off, or hides completely behind the body.

## Boneless: one travelling wave

Snakes, eels, tentacles and seaweed have no joints to plan. Draw one curve, and let it **travel**:

<PixelAnim title="Travelling wave" caption="Every column copies its neighbour a little later. The head swings least." :fps="12" :colors="{ k: '#1a1423', l: '#a7d468', e: '#4d9b54', d: '#2e5c4b', v: '#6b4e71' }" :frames="[
  { hold: 1, rows: [
    '................................',
    '................................',
    '................................',
    '..........kkk...........k.......',
    '........kklllk........kklkk.....',
    '.......klleellk......klllllkkk..',
    '......kleeeeeelk....kleeeeeeekk.',
    '......keeeddeeelk..kleeedeeeeeek',
    '.....kleekkkdeeelkkleeedddeeeeek',
    '...kkleek...kdeeelleeedkkkdeeek.',
    '..klledk.....kdeeeeeedk...kkkk..',
    '..kdddk.......kdeeeedk..........',
    '...kkk.........kddddk...........',
    'vvvvvvvvvvvvvvvvkkkkvvvvvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '................................',
    '................................',
    '................................',
    '.........kk...........kkk.......',
    '.......kkllkk.......kklllkk.....',
    '......klleellk.....klllelllk....',
    '.....kleeeeeelk...klleeeeellkkk.',
    '.....keedddeeelk..kleeedeeeeekek',
    '....keedkkkdeeelkkleeedkddeeeeek',
    '...kledk...kdeeelleeedk.kdeeeeek',
    '..kledk....kddeeeeeedk...kkdekk.',
    '..kdkk......kddeeeddk......kk...',
    '...k.........kkddddk............',
    'vvvvvvvvvvvvvvvkkkkvvvvvvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '................................',
    '................................',
    '................................',
    '.....................kkk........',
    '......kkkkkk.......kklllkk......',
    '.....klleellk.....klleeellk.....',
    '.....keedeeelk...kleeeeeellkkk..',
    '....keedkdeeelk.kleeeedeeeeeeek.',
    '...keedk.kdeeelklleeedkdeeeeekek',
    '..klekk...keeeelleeedk.kddeeeeek',
    '..kek.....kdeeeeeeedk...kkdeeek.',
    '...k.......kddeeeddk......kkkk..',
    '............kkddddk.............',
    'vvvvvvvvvvvvvvkkkkvvvvvvvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '................................',
    '................................',
    '................................',
    '...................kkkkk........',
    '......kkkk........klllllk.......',
    '.....klellk......klleeellk......',
    '....keedeelk....kleeeeeeelk.....',
    '...keekkdeeekk.kleeeddeeeelkkkk.',
    '..keek..kdeellkleeeedkdeeeeeekek',
    '..kdk....keeellleeedk.kddeeeeeek',
    '...k.....kdeeeeeeedk...kddeeeeek',
    '..........kddeeeddk.....kkkdekk.',
    '...........kdddddk.........kk...',
    'vvvvvvvvvvvvkkkkkvvvvvvvvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '................................',
    '................................',
    '................................',
    '..................kkkk..........',
    '.....kkkk........kllllkk........',
    '....klellk......klleeellk.......',
    '...keedeelk....kleeeeeeelk......',
    '..kedkkdeelk..kleeeddeeellkkkkk.',
    '...kk..kdeelkkleeeddkdeeeleeekek',
    '........keeelleeeedk.kdeeeeeeeek',
    '........kdeeeeeeedk...kddeeeeeek',
    '.........kddeeeddk.....kkddeeek.',
    '..........kddddkk........kkkkk..',
    'vvvvvvvvvvvkkkkvvvvvvvvvvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '................................',
    '................................',
    '................................',
    '.................kkkk...........',
    '....kkk.........kllllkk.........',
    '...klllkk......klleeellk........',
    '..keddeelk....kleeeeeellk.......',
    '...kkkdeelk..kleeeddeeelkkkkkkk.',
    '......kdeelkkleeedkkdeeelleeekek',
    '.......keeelleeedk..kdeeeeeeeeek',
    '.......kdeeeeeeddk...kdeeeeeeeek',
    '........kddeeeddk.....kdddddekk.',
    '.........kddddkk.......kkkkkk...',
    'vvvvvvvvvvkkkkvvvvvvvvvvvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '................................',
    '................................',
    '................................',
    '................kkkk............',
    '...kkk.........kllllk...........',
    '..klllk.......kleeeelk..........',
    '..kddelk.....kleeeeeelk...kkkk..',
    '...kkdeek...kleeeddeeelkkkleeek.',
    '.....kdeekkkleeedkkdeeellleeekek',
    '......keeelleeedk..kdeeeleeeeeek',
    '......kdeeeeeedk....kdeeeeeeeek.',
    '.......kddeeddk......kdddddkkk..',
    '........kkdddk........kkdkk.....',
    'vvvvvvvvvvkkkvvvvvvvvvvvkvvvvvvv',
  ] },
  { hold: 1, rows: [
    '................................',
    '................................',
    '................................',
    '...............kkkk.............',
    '...k.........kkllllk............',
    '..klkk......klleeellk......kk...',
    '..kdelk....klleeeeeelk...kklekk.',
    '...kdelk...kleeeddeeelk.kleeekek',
    '....keelkkkleeedkkdeeelklleeeeek',
    '.....keellleeedk..kdeeeleeeeeeek',
    '.....kdeeeeeedk...kddeeeeeddkkk.',
    '......kddeeddk.....kdddedddk....',
    '.......kkddkk.......kkdddkk.....',
    'vvvvvvvvvkkvvvvvvvvvvvkkkvvvvvvv',
  ] },
  { hold: 1, rows: [
    '................................',
    '................................',
    '................................',
    '..............kkkk..............',
    '............kkllllk.............',
    '...k.......klleeellk......kkkk..',
    '..kek.....kleeeeeeelk...kkleekk.',
    '..kdekk...keeeeddeeelk.klleeeeek',
    '...keelk.kleeedkddeeelkleeeeeeek',
    '....keelkleeedk.kdeeeeleeeeeeek.',
    '.....keeleeedk...kdeeeeeeddkkk..',
    '.....kddeeddk.....kddeeeddk.....',
    '......kkkkkk.......kkdddkk......',
    'vvvvvvvvvvvvvvvvvvvvvkkkvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '................................',
    '................................',
    '................................',
    '............kkkkk...............',
    '...........klllllk.........kk...',
    '..........klleeellk.....kkklekk.',
    '...k.....kleeeeeeelk...klleeekek',
    '..klk....keeedddeeelk.klleeeeeek',
    '..keek..kleeddkdeeeelkleeeeeeeek',
    '...keekkleeekk.kdeeelleeeedkkkk.',
    '....keeleedk....kdeeeeeeedk.....',
    '.....kdeddk......kddeeeddk......',
    '......kkkk........kdddddk.......',
    'vvvvvvvvvvvvvvvvvvvkkkkkvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '................................',
    '................................',
    '................................',
    '...........kkkk.................',
    '..........kllllkk........kkkkk..',
    '.........klleeellk.....kklleeek.',
    '........kleeeeeeelk...klleeeekek',
    '........keeeddeeeelk.kleeeeeeeek',
    '...kk..kleedkkdeeellkleeedeeeeek',
    '..kelkkleedk..kdeeelleeeddkkkkk.',
    '...keeleedk....kdeeeeeeedk......',
    '....kdeddk......kddeeeddk.......',
    '.....kkkk........kddddkk........',
    'vvvvvvvvvvvvvvvvvvkkkkvvvvvvvvvv',
  ] },
  { hold: 1, rows: [
    '................................',
    '................................',
    '................................',
    '..........kkkk..................',
    '.........kllllkk.......kkkkkk...',
    '........klleeellk.....klllllekk.',
    '.......kleeeeeellk...kleeeeeekek',
    '.......keeeddeeelk..kleeeeeeeeek',
    '......kleedkkdeeelkkleeeddeeeeek',
    '...kkkleedk..kdeeelleeedkkkkkkk.',
    '..kelleedk....kdeeeeeeddk.......',
    '...kdddkk......kddeeeddk........',
    '....kkk.........kddddkk.........',
    'vvvvvvvvvvvvvvvvvkkkkvvvvvvvvvvv',
  ] },
]" />

Look at a single column of pixels: it only goes up and down. The whole shape seems to flow along because every column
does the same a little later. A snake slides along its own track. A tentacle fixed at one end also gets a **growing swing**:
nothing at the root, the most at the tip. That is why the head of the snake above is steady and
the tail is free.

<PixelScene scene="jelly-drift" caption="The bell squeezes for 6 ticks and opens for 26. Each squeeze can be seen running down the tentacles." />

The jellyfish combines both ideas of this lesson. The **bell** is a wing beat: a quick squeeze that throws the body up by
nine pixels, then a long opening while it sinks. While squeezed it is narrow and tall, while open wide and flat, always
with about the same area. The **tentacles** are chains: the squeeze passes down them at one and a half pixels per tick, so
the tips are still reacting to the previous pulse when the next one starts.

Two more jellies in the distance pulse at 24 and 16 ticks. Different periods that all divide the loop (192 ticks) keep the
sea from beating in unison.

## ▶ Walkthrough

<PixelScene scene="fox-gallop" title="One stride of the gallop" :steps="[
  { tick: 0, label: 'Hind paws land', say: 'The hind paws land far forward, under the belly. The back is arched. The far paw is a moment ahead of the near one.' },
  { tick: 2, label: 'Push', say: 'The hind legs straighten and push the snow back. The chest rises and the front legs fold up out of the way.' },
  { tick: 4, label: 'Stretch', say: 'The longest pose of the cycle. The hind legs trail, the front legs reach, the back is flat. Only now does the first front paw come down toward the snow.' },
  { tick: 6, label: 'Front paws land', say: 'The front legs are straight, like two poles the body swings over. The rump is now higher than the chest.' },
  { tick: 7, label: 'Gather', say: 'The back folds and the hind legs swing forward below the belly, ready to land again. This pose gives the next push its power.' },
  { show: ['Tail', 'Body', 'Far legs', 'Snow'], label: 'Fox only', say: 'Play it without scenery. The tail repeats the movement of the hips, one tick later for each of its eight links.' },
  { label: 'With parallax', say: 'Six layers at six speeds. The fox never leaves the middle of the picture, yet it runs nearly a thousand pixels per loop.' },
]" />

## Try it

Animate a gallop in **four drawings**: hind paws down, stretch, front paws down, gather. Use a bean for the body,
lines for the legs and two ticks per drawing. Add the bend of the back before the legs.

<PixelEditor :width="48" :height="32" palette="craft16" animate :fps="8" id="m17-l3-gallop" title="Four-drawing gallop (48×32)" />

## Common pitfalls

- **A stiff back.** In a gallop the distance between hip and shoulder must change. The fox gains and loses about ten pixels.
- **Knees that point backwards.** Knee forward, elbow back.
- **Sliding paws.** Compare the paw with the ground speed, pixel by pixel.
- **Wings that mirror.** Up is not down played backwards. It is slower, and folded.
- **Tentacles that swing like a pendulum.** If all parts change direction together there is no wave. Add lag.
- **One rhythm for the whole family.** Bigger animals move in slower cycles.

## Quiz

<Quiz :questions="[
  { q: 'What is the joint in the middle of a dog\'s hind leg that seems to bend backwards?', options: ['Its heel', 'Its knee', 'Its elbow'], answer: 0, explain: 'Dogs stand on their toes. The heel is high above the ground, and the real knee is up near the belly.' },
  { q: 'What does the spine do when the legs gather under the belly?', options: ['It stays level', 'It stretches to its longest', 'It arches and gets shorter'], answer: 2, explain: 'Folding stores the energy for the next push. The back is long and flat only in the stretch.' },
  { q: 'Why does a wing fold on the way up?', options: ['To save drawing time', 'To push less air down again, so the lift is not lost', 'Because the shoulder cannot reach that far'], answer: 1, explain: 'A small wing meets little resistance. Open down, folded up is what produces lift.' },
  { q: 'While the wings push down, the body should…', options: ['sink with them', 'stay in place', 'tilt backwards', 'rise a little'], answer: 3, explain: 'The body is lifted by the push. This counter-bob makes the wings look strong.' },
  { q: 'What makes a line of pixels read as a slither?', options: ['Every column copies its neighbour a little later', 'All columns move up and down together', 'The line gets longer and shorter'], answer: 0, explain: 'The delay from column to column turns up-and-down motion into a travelling wave.' },
]" />

## Key takeaways

- Knee forward, elbow back; the far pair of legs is darker.
- Walk: four even beats and a level back. Gallop: hind pair, stretch, front pair, gather.
- Paws on the ground move at exactly the speed of the ground.
- Wings go down fast and open, up slowly and folded. The body bobs the opposite way.
- Boneless motion is one wave that travels, growing toward the free end.
- Large creatures need long cycles.
