# Fire, water, smoke & magic

> After this lesson you can animate the five effects every game needs (a looping fire, rising
> smoke, a water splash, a twinkling sparkle and a magic circle) using a handful of frames each.

## Why it matters

In the previous lesson you learned the grammar of effects: burst, peak, dissipation; bright core,
dark edge; fast in, slow out. Now you will use that grammar to write actual words. Fire, smoke,
water and magic show up in almost every game, from a torch on a dungeon wall to the sparkle on a
treasure chest. Each has a recognisable **behaviour**, and once you capture the behaviour the
details matter surprisingly little.

The trick for each effect below is to ask one question first: **how does this thing move?** Fire
licks upward and flickers. Smoke rises, swells and thins. Water is thrown up and falls back down.
Sparkles pop and shrink. Magic circles rotate and pulse. Draw the motion, not the substance.

## Fire: a teardrop that flickers

Real fire is chaotic, but game fire is built from one simple shape: a **teardrop** that is wide at
the fuel and narrow at the tip, with the tip bending sideways. The colors follow the heat, which
is strongest near the fuel:

- **white and yellow** in a small core just above the fuel,
- **orange** in the middle,
- **red** in the body,
- **dark red** on the rim and at the tip where the flame cools.

<div class="pixel-row">
<PixelArt verdict="good" caption="Teardrop with a bent tip; hot colors hug the base; a loose tongue and an ember above." :colors="{ k: '#1a1423', p: '#3d2b4a', m: '#6b4e71', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :rows="[
  '............',
  '............',
  '.......r....',
  '...y..rod...',
  '.....dror...',
  '....rrood...',
  '...droord...',
  '..droyord...',
  '..rooyord...',
  '.drooyoord..',
  '.droywyord..',
  '.droywyoord.',
  '.droywwyord.',
  '.rroywwyorr.',
  '.ppmmmmmmpp.',
  '.kppppppppk.',
]" bg="#1a1423" />
<PixelArt verdict="bad" caption="A symmetric cone with flat horizontal bands. It reads as a traffic cone, not a flame." :colors="{ k: '#1a1423', p: '#3d2b4a', m: '#6b4e71', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :rows="[
  '............',
  '............',
  '............',
  '....rrrr....',
  '....rrrr....',
  '...rrrrrr...',
  '...oooooo...',
  '...oooooo...',
  '..oooooooo..',
  '..oooooooo..',
  '..yyyyyyyy..',
  '.yyyyyyyyyy.',
  '.yyyyyyyyyy.',
  '.yyyyyyyyyy.',
  '.ppmmmmmmpp.',
  '.kppppppppk.',
]" bg="#1a1423" />
</div>

### Making it loop

A campfire or torch never ends, so it **loops**. Four frames are enough:

1. Keep the **base still**. The logs and the bottom of the flame barely move; that anchors the fire.
2. **Sway the tip** left and right with a wave that travels upward: the higher a pixel, the more it
   moves.
3. Let a small **tongue** break off the tip, rise a couple of pixels per frame and disappear.
4. Add one **ember** that pops up in a different spot every frame.

<PixelAnim title="Campfire loop, 4 frames" caption="The base stays put, the tip sways, a tongue breaks off and rises." :fps="8" :colors="{ k: '#1a1423', p: '#3d2b4a', m: '#6b4e71', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :frames="[
  { hold: 1, rows: [
    '............',
    '............',
    '.......r....',
    '...y..rod...',
    '.....dror...',
    '....rrood...',
    '...droord...',
    '..droyord...',
    '..rooyord...',
    '.drooyoord..',
    '.droywyord..',
    '.droywyoord.',
    '.droywwyord.',
    '.rroywwyorr.',
    '.ppmmmmmmpp.',
    '.kppppppppk.',
  ] },
  { hold: 1, rows: [
    '............',
    '............',
    '....r.r.....',
    '....rrr.....',
    '...dror.....',
    '..droordy...',
    '..droord....',
    '..droyord...',
    '..droyoord..',
    '..droyyorr..',
    '..droywyord.',
    '..rooywyord.',
    '.droywwyord.',
    '.rroywwyorr.',
    '.ppmmmmmmpp.',
    '.kppppppppk.',
  ] },
  { hold: 1, rows: [
    '......o.....',
    '..y...o.....',
    '....r.......',
    '...dor......',
    '...rord.....',
    '...drorr....',
    '...droord...',
    '...droyord..',
    '...droyoor..',
    '..drooyoord.',
    '..droywyord.',
    '.drooywyord.',
    '.droywwyord.',
    '.rroywwyorr.',
    '.ppmmmmmmpp.',
    '.kppppppppk.',
  ] },
  { hold: 1, rows: [
    '............',
    '............',
    '.....r......',
    '.....rrd....',
    '.....rordy..',
    '....droord..',
    '....droord..',
    '...droyord..',
    '..drooyord..',
    '..rroyyord..',
    '.droywyord..',
    '.droywyoor..',
    '.droywwyord.',
    '.rroywwyorr.',
    '.ppmmmmmmpp.',
    '.kppppppppk.',
  ] },
]" />

Fire usually runs at 8–12 fps with even timing. That is the one place where even timing is right:
a loop has no burst and no fade, just a constant flicker. If you want it to feel calmer, lower the
fps; if you want a roaring blaze, raise it and make the sway bigger.

::: tip 🎮 In real games
Torches and campfires are often animated at only 3 or 4 frames and placed many times in a level.
Games stagger their start frame so that the torches in a corridor do not flicker in perfect
unison, which would look mechanical.
:::

## Smoke: rising, swelling, thinning

Smoke is fire's slow cousin. It uses **soft, round lobes** (remember the shape language from the
last lesson) and cool, low-contrast colors: purple-greys rather than black. Each puff:

- **rises** steadily,
- **swells** as it rises, because it spreads out,
- **lightens and breaks apart** near the top, then disappears.

Light still matters. A puff of smoke is a soft 3D blob, so give it a light side (top-left) and a
shadow side (bottom). But do **not** outline it in black: a hard outline turns smoke into a cotton
ball or a cartoon cloud.

<div class="pixel-row">
<PixelArt verdict="good" caption="Overlapping lobes, light top-left, a shadow underneath, no outline." :colors="{ p: '#3d2b4a', m: '#6b4e71', a: '#a8a0b8', w: '#f4f1e8' }" :rows="[
  '..............',
  '.....mmm......',
  '....awamm.....',
  '....aaammmmm..',
  '...mmaaaaamm..',
  '..aammmaammmm.',
  '.maammmmmmmmm.',
  '.mmmmmmmmmmmm.',
  '.mmmmpppppmmmm',
  '..mmpppppppmmm',
  '...mmp....mmm.',
  '..............',
]" />
<PixelArt verdict="bad" caption="Flat grey with a black outline: a sticker of a cloud, not drifting smoke." :colors="{ k: '#1a1423', a: '#a8a0b8' }" :rows="[
  '..............',
  '.....kkk......',
  '....kaaak.....',
  '....kaaaakkk..',
  '...kaaaaaaak..',
  '..kaaaaaaaaak.',
  '.kaaaaaaaaaak.',
  '.kaaaaaaaaaak.',
  '.kaaaaaaaaaaak',
  '..kaaakkkkaaak',
  '...kkk....kkk.',
  '..............',
]" />
</div>

For a chimney or a burning wreck, loop several puffs at **staggered phases**: while one puff is
being born at the bottom, another is halfway up and a third is breaking apart at the top.

<PixelAnim title="Smoke column, 6-frame loop" caption="Three puffs at different phases: small and dark at the bottom, big, light and broken at the top." :fps="8" :colors="{ p: '#3d2b4a', m: '#6b4e71', a: '#a8a0b8', w: '#f4f1e8' }" :frames="[
  { hold: 2, rows: [
    '............',
    '............',
    '............',
    '...www......',
    '..wwwaaa....',
    '..wwaaaa....',
    '..waaaaa....',
    '..aaaaa.....',
    '....aaap....',
    '.....ammp...',
    '....ammmp...',
    '.....ppp....',
    '............',
    '.....ap.....',
    '.....pp.....',
    '.....pp.....',
  ] },
  { hold: 2, rows: [
    '............',
    '...www......',
    '..ww...aa...',
    '..ww...aa...',
    '....aaaaa...',
    '.....aaaa...',
    '...wwaaa....',
    '...wwaaa....',
    '...waaaa....',
    '...aaaaa....',
    '............',
    '......app...',
    '.....ammp...',
    '......pp....',
    '............',
    '............',
  ] },
  { hold: 2, rows: [
    '............',
    '............',
    '............',
    '...wwa......',
    '..wwaaa.....',
    '.w.a.aaa....',
    '..aaaa.a....',
    '...aaaa.....',
    '....aaaap...',
    '.....aammp..',
    '.....ammmp..',
    '......ppp...',
    '............',
    '......aa....',
    '......amp...',
    '......pp....',
  ] },
  { hold: 2, rows: [
    '............',
    '..w.........',
    '...w........',
    '...aa.......',
    '.w.aa.aa....',
    '......aa....',
    '...a.awaa...',
    '....wwaaaa..',
    '....waaaaa..',
    '.....aaaa...',
    '............',
    '.....app....',
    '.....pmp....',
    '.....ppp....',
    '............',
    '............',
  ] },
  { hold: 2, rows: [
    '............',
    '............',
    '............',
    '....wwaa....',
    '...wwaaa....',
    '...waaaaa...',
    '...a.aaa....',
    '....a.aa....',
    '....aap.....',
    '...aamp.....',
    '...ammp.....',
    '....ppp.....',
    '............',
    '......aa....',
    '......amp...',
    '......pp....',
  ] },
  { hold: 2, rows: [
    '............',
    '............',
    '..wwaaaa....',
    '..waaaaa....',
    '.waa........',
    '..aa........',
    '..wwwaa.....',
    '..wwaaa.....',
    '..waaaa.....',
    '..aaaaa.....',
    '............',
    '......app...',
    '......pmp...',
    '......ppp...',
    '............',
    '............',
  ] },
]" />

## Water splash: up, then down

A splash is a one-shot effect like an explosion, but it is ruled by **gravity**. Whatever goes up
must come down, and the up part is fast while the hang time at the top is slow.

The anatomy of a splash:

1. **Impact**: the falling object (here a single drop) touches the surface. A small white flash.
2. **Crown**: a ring of water shoots up around the impact point, with a column in the middle.
3. **Droplets**: the crown breaks into drops that fly outward in **arcs**.
4. **Fall and ripple**: the drops land further out while a ring spreads across the surface.

<PixelAnim title="Splash, 8 frames" caption="Drop, impact, crown, droplets at the top of their arcs, landing, ripples, calm." :fps="12" :colors="{ w: '#f4f1e8', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8' }" :frames="[
  { hold: 1, rows: [
    '.......c........',
    '.......c........',
    '.......w........',
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    'bbbbbbbbbbbbbbbb',
    'nnnnnnnnnnnnnnnn',
    'nnnnnnnnnnnnnnnn',
  ] },
  { hold: 1, rows: [
    '................',
    '................',
    '................',
    '................',
    '................',
    '.......w........',
    '......cwc.......',
    '.....c.w.c......',
    '.....bcccb......',
    'bbbbbbbbbbbbbbbb',
    'nnnnnnnnnnnnnnnn',
    'nnnnnnnnnnnnnnnn',
  ] },
  { hold: 1, rows: [
    '................',
    '................',
    '......w..w......',
    '.......cc.......',
    '....c..ww..c....',
    '....c.cwwc.c....',
    '....bc.cc.cb....',
    '...bc......cb...',
    '..bbcc....ccbb..',
    'bbbbbbbbbbbbbbbb',
    'nnnnnnnnnnnnnnnn',
    'nnnnnnnnnnnnnnnn',
  ] },
  { hold: 2, rows: [
    '.....w....w.....',
    '................',
    '...c........c...',
    '.......ww.......',
    '.......cc.......',
    '...c..cbbc..c...',
    '..c...b..b...c..',
    '..b..........b..',
    '.bbc........cbb.',
    'bbbbbbbbbbbbbbbb',
    'nnnnnnnnnnnnnnnn',
    'nnnnnnnnnnnnnnnn',
  ] },
  { hold: 2, rows: [
    '................',
    '..c..........c..',
    '.....c....c.....',
    '................',
    '.c.....cc.....c.',
    '.......bb.......',
    '................',
    '................',
    'bc.....cc.....cb',
    'bbbbbbbbbbbbbbbb',
    'nnnnnnnnnnnnnnnn',
    'nnnnnnnnnnnnnnnn',
  ] },
  { hold: 3, rows: [
    '................',
    '................',
    '................',
    '..c..........c..',
    '................',
    '.c............c.',
    '................',
    '.......cc.......',
    'c..cc......cc..c',
    'bbbbbbbbbbbbbbbb',
    'nnnnnnnnnnnnnnnn',
    'nnnnnnnnnnnnnnnn',
  ] },
  { hold: 3, rows: [
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    '..cc........cc..',
    'bbbbbbbbbbbbbbbb',
    'nnnnnnnnnnnnnnnn',
    'nnnnnnnnnnnnnnnn',
  ] },
  { hold: 4, rows: [
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    'bbbbbbbbbbbbbbbb',
    'nnnnnnnnnnnnnnnn',
    'nnnnnnnnnnnnnnnn',
  ] },
]" />

Use the cool ramp: **white** for the brightest spray, **sky** for most of the water, **blue** for
the thicker parts of the crown, **deep blue** for the body of water. White sparingly; water is
mostly transparent, so its edges and highlights carry the effect.

::: tip 🖌️ Studio tip
Draw the arcs of the droplets first as a faint guide on a separate layer (Aseprite, LibreSprite
and Pixelorama all support layers). Then place one drop per frame along each arc, spaced wider
apart at the start and closer together at the top: fast going up, slow at the peak.
:::

## Sparkles: the smallest effect

A sparkle (on a coin, a gem, a clean window, a magical item) is a tiny star that **pops and
shrinks**. It is a burst effect squeezed into a 9×9 box:

- appear as a single pixel,
- grow into a four-point star with a white core,
- hold the biggest frame a moment longer,
- shrink back into a dim dot and disappear,
- wait before the next sparkle.

<PixelAnim title="Sparkle, 8 frames" caption="Dot, small cross, star with diagonals, long thin star, then shrinking back. The last frame is a pause." :fps="12" :colors="{ w: '#f4f1e8', y: '#ffd166', b: '#3b7dd8', c: '#7fd1e8' }" :frames="[
  { hold: 2, rows: [
    '.........',
    '.........',
    '.........',
    '.........',
    '....c....',
    '.........',
    '.........',
    '.........',
    '.........',
  ] },
  { hold: 1, rows: [
    '.........',
    '.........',
    '.........',
    '....c....',
    '...cwc...',
    '....c....',
    '.........',
    '.........',
    '.........',
  ] },
  { hold: 1, rows: [
    '.........',
    '....c....',
    '....y....',
    '...cyc...',
    '.cyywyyc.',
    '...cyc...',
    '....y....',
    '....c....',
    '.........',
  ] },
  { hold: 2, rows: [
    '....c....',
    '....w....',
    '....w....',
    '....w....',
    'cwwwwwwwc',
    '....w....',
    '....w....',
    '....w....',
    '....c....',
  ] },
  { hold: 1, rows: [
    '.........',
    '.........',
    '....c....',
    '....c....',
    '..ccycc..',
    '....c....',
    '....c....',
    '.........',
    '.........',
  ] },
  { hold: 1, rows: [
    '.........',
    '.........',
    '.........',
    '....b....',
    '...bcb...',
    '....b....',
    '.........',
    '.........',
    '.........',
  ] },
  { hold: 1, rows: [
    '.........',
    '.........',
    '.........',
    '.........',
    '....b....',
    '.........',
    '.........',
    '.........',
    '.........',
  ] },
  { hold: 4, rows: [
    '.........',
    '.........',
    '.........',
    '.........',
    '.........',
    '.........',
    '.........',
    '.........',
    '.........',
  ] },
]" />

The **pause** at the end is part of the design. A sparkle that loops constantly becomes noise. On
a treasure item, one sparkle every second or two is plenty, and placing it at different spots on
the item each time makes it feel natural.

## Magic circles: rings, runes and rotation

Magic effects borrow from fire (bright core, glow) but use **cool or unusual hues**: blue, cyan,
purple, magenta. Magic circles are the most recognisable: two or more concentric rings with
marks (runes) between them, often a geometric figure inside.

<PixelArt caption="Static magic circle: outer ring, inner ring, eight rune marks and a three-point figure. All marks are simple ticks, not real letters." :colors="{ m: '#6b4e71', w: '#f4f1e8', b: '#3b7dd8', c: '#7fd1e8' }" :rows="[
  '.......bbb.......',
  '....bbb...bbb....',
  '...bb...w...bb...',
  '..b....ccc....b..',
  '.bb.ccc.m.ccc.bb.',
  '.b..c...m...c..b.',
  '.b..c...m...c..b.',
  'b..c....m....c..b',
  'b.wc...wcw...cw.b',
  'b..c..mmwmm..c..b',
  '.b..cm.....mc..b.',
  '.b..c.......c..b.',
  '.bb.ccc...ccc.bb.',
  '..b....ccc....b..',
  '...bb...w...bb...',
  '....bbb...bbb....',
  '.......bbb.......',
]" bg="#1a1423" />

A few rules make circles work at small sizes:

- **Do not rotate the rings.** A pixel circle rotated is still the same circle; only the marks on
  it show rotation. Move the **runes** and the inner figure instead.
- **Rotate slowly and in small steps.** Big rotation jumps look like flicker.
- **Pulse the core** on one frame of the loop. A brighter, bigger centre once per cycle gives a
  heartbeat.
- **Invent your runes.** Short ticks, dots and tiny angular marks read as "magic writing" at this
  size. Never copy real symbols from a specific game or franchise.

<PixelAnim title="Magic circle, 4-frame loop" caption="The rings stay; the runes and the inner figure turn; the core pulses on the first frame." :fps="6" :colors="{ k: '#1a1423', m: '#6b4e71', w: '#f4f1e8', b: '#3b7dd8', c: '#7fd1e8' }" :frames="[
  { hold: 2, rows: [
    'kkkkkkkbbbkkkkkkk',
    'kkkkbbbkkkbbbkkkk',
    'kkkbbkkkwkkkbbkkk',
    'kkbkkkkccckkkkbkk',
    'kbbkccckmkccckbbk',
    'kbkkckkkmkkkckkbk',
    'kbkkckkkmkkkckkbk',
    'bkkckkkwmwkkkckkb',
    'bkwckkkwwwkkkcwkb',
    'bkkckkmmwmmkkckkb',
    'kbkkcmkkkkkmckkbk',
    'kbkkckkkkkkkckkbk',
    'kbbkccckkkccckbbk',
    'kkbkkkkccckkkkbkk',
    'kkkbbkkkwkkkbbkkk',
    'kkkkbbbkkkbbbkkkk',
    'kkkkkkkbbbkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkbbbkkkkkkk',
    'kkkkbbbkkkbbbkkkk',
    'kkkbbkkkkwkkbbkkk',
    'kkbkckkccckkkkbkk',
    'kbbkkccmkkcckcbbk',
    'kbkkckkmkkkkckkbk',
    'kbkkckkmkkkkckkbk',
    'bkwckkkkmkkkkckkb',
    'bkkckkkwcmkkkckkb',
    'bkkckkkmwkmmmcwkb',
    'kbkkckmkkkkkckkbk',
    'kbkkcmkkkkkkckkbk',
    'kbbckcckkkcckkbbk',
    'kkbkkkkccckkckbkk',
    'kkkbbkkwkkkkbbkkk',
    'kkkkbbbkkkbbbkkkk',
    'kkkkkkkbbbkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkbbbkkkkkkk',
    'kkkkbbbkkkbbbkkkk',
    'kkkbbkckkkwkbbkkk',
    'kkbkkkkccckkkkbkk',
    'kbbkkcckkkcckkbbk',
    'kbkkckmkkkkkckkbk',
    'kbwkckkmkkkkckcbk',
    'bkkckkkmwkkkkckkb',
    'bkkckkkwcmmmmckkb',
    'bkkckkkmwkkkkckkb',
    'kbckckkmkkkkckwbk',
    'kbkkckmkkkkkckkbk',
    'kbbkkcmkkkcckkbbk',
    'kkbkkkkccckkkkbkk',
    'kkkbbkwkkkckbbkkk',
    'kkkkbbbkkkbbbkkkk',
    'kkkkkkkbbbkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkbbbkkkkkkk',
    'kkkkbbbkkkbbbkkkk',
    'kkkbbkkckkkkbbkkk',
    'kkbkkkkccckkwkbkk',
    'kbbwkcckkkcckkbbk',
    'kbkkcmkkkkkkckkbk',
    'kbkkckmkkkkkckkbk',
    'bkkckkkmwkmmmcckb',
    'bkkckkkwcmkkkckkb',
    'bkcckkkkmkkkkckkb',
    'kbkkckkmkkkkckkbk',
    'kbkkckkmkkkkckkbk',
    'kbbkkccmkkcckwbbk',
    'kkbkwkkccckkkkbkk',
    'kkkbbkkkkckkbbkkk',
    'kkkkbbbkkkbbbkkkk',
    'kkkkkkkbbbkkkkkkk',
  ] },
]" />

## ▶ Walkthrough

<PixelPlayer
  title="Painting one frame of a campfire"
  :colors="{ k: '#1a1423', p: '#3d2b4a', m: '#6b4e71', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }"
  :steps="[
    { label: 'Logs first', say: 'A fire needs something to burn. Two dark logs at the bottom give the flame a base and tell the viewer how big it is.', rows: [
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
      '.ppmmmmmmpp.',
      '.kppppppppk.',
    ] },
    { label: 'Teardrop silhouette', say: 'The flame silhouette is a teardrop: wide at the base, bending to one side near the tip. The bend is what makes it look like it moves.', rows: [
      '............',
      '............',
      '......d.....',
      '....ddd.....',
      '...dddd.....',
      '..dddddd....',
      '..dddddd....',
      '..ddddddd...',
      '..dddddddd..',
      '..dddddddd..',
      '..ddddddddd.',
      '..ddddddddd.',
      '.dddddddddd.',
      '.dddddddddd.',
      '.ppmmmmmmpp.',
      '.kppppppppk.',
    ] },
    { label: 'Red body', say: 'Red fills most of the body, leaving a thin dark rim. The rim gets wider toward the tip, where the flame cools.', rows: [
      '............',
      '............',
      '......r.....',
      '....drr.....',
      '...drrr.....',
      '..drrrrd....',
      '..drrrrd....',
      '..drrrrrd...',
      '..drrrrrrd..',
      '..drrrrrrr..',
      '..drrrrrrrd.',
      '..rrrrrrrrd.',
      '.drrrrrrrrd.',
      '.rrrrrrrrrr.',
      '.ppmmmmmmpp.',
      '.kppppppppk.',
    ] },
    { label: 'Orange', say: 'Orange sits low and in the middle. Fire is hottest near the fuel, so the warm colors hug the base.', rows: [
      '............',
      '............',
      '......r.....',
      '....drr.....',
      '...dror.....',
      '..droord....',
      '..droord....',
      '..drooord...',
      '..droooord..',
      '..droooorr..',
      '..drooooord.',
      '..roooooord.',
      '.droooooord.',
      '.rroooooorr.',
      '.ppmmmmmmpp.',
      '.kppppppppk.',
    ] },
    { label: 'Yellow heart', say: 'Yellow in the heart of the flame, just above the logs.', rows: [
      '............',
      '............',
      '......r.....',
      '....drr.....',
      '...dror.....',
      '..droord....',
      '..droord....',
      '..droyord...',
      '..droyoord..',
      '..droyyorr..',
      '..droyyyord.',
      '..rooyyyord.',
      '.droyyyyord.',
      '.rroyyyyorr.',
      '.ppmmmmmmpp.',
      '.kppppppppk.',
    ] },
    { label: 'White core', say: 'A few white pixels at the very bottom centre. Keep this small: it is the brightest spot in the scene.', rows: [
      '............',
      '............',
      '......r.....',
      '....drr.....',
      '...dror.....',
      '..droord....',
      '..droord....',
      '..droyord...',
      '..droyoord..',
      '..droyyorr..',
      '..droywyord.',
      '..rooywyord.',
      '.droywwyord.',
      '.rroywwyorr.',
      '.ppmmmmmmpp.',
      '.kppppppppk.',
    ] },
    { label: 'Loose tongue and ember', say: 'Finally a small tongue of flame that has broken off above the tip, and one ember. In the animation these rise and vanish, which sells the flicker.', rows: [
      '............',
      '............',
      '....r.r.....',
      '....rrr.....',
      '...dror.....',
      '..droordy...',
      '..droord....',
      '..droyord...',
      '..droyoord..',
      '..droyyorr..',
      '..droywyord.',
      '..rooywyord.',
      '.droywwyord.',
      '.rroywwyorr.',
      '.ppmmmmmmpp.',
      '.kppppppppk.',
    ] },
    { label: 'Judge at 1x', say: 'At real size you should read a warm, bright base and a flickering tip. If the bands look like stripes, curve them more with the silhouette.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="LFW9p-34y5M" title="The Best Way to Create Fire for Beginners (Aseprite Tutorial)" author="Pixel Principles" />

Compare the approach in the video with the teardrop method here: what stays still and what moves?

## Try it

Animate a **torch flame** on a 16×16 canvas in four frames:

1. Draw a short stick in the bottom third (two darks are enough).
2. Frame 1: a teardrop flame above it, about 6 pixels wide and 8 tall, with the color bands from
   this lesson.
3. Duplicate the frame three times. In each copy, keep the bottom three rows of the flame the same
   and move the tip one pixel left or right.
4. Add a small tongue that rises from the tip across the frames.
5. Play it at 8 fps. If it jitters, the base is moving: freeze it.

<PixelEditor :width="16" :height="16" palette="craft16" animate :fps="8" id="m11-l02-torch" title="Torch flame" />

## Common pitfalls

::: warning Everything moves
If every pixel changes every frame, the eye sees noise. Anchor the base of fire, the rings of a
magic circle and the surface line of water. Move only what should move.
:::

::: warning Black outlines on gas
Fire and smoke have no hard surface, so they should not have a dark outline. Use the darkest color
of their own ramp on the edge instead.
:::

::: warning Splash without gravity
Droplets that move at constant speed in straight lines look like confetti. Use arcs, fast on the
way up and slow at the top.
:::

::: warning Sparkle overload
Constantly looping sparkles everywhere turn a scene into glitter. Add a pause and use them sparingly.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which part of a looping fire should stay almost still?', options: ['The tip', 'The base near the fuel', 'The loose tongues', 'The embers'], answer: 1, explain: 'A steady base anchors the fire; movement increases toward the tip.' },
  { q: 'Why should smoke not get a black outline?', options: ['It makes smoke look like a solid sticker or cartoon cloud', 'Outlines are not allowed in pixel art', 'Black is not in the palette', 'Outlines slow down the animation'], answer: 0, explain: 'Smoke is soft and has no surface. Use light and shadow inside the shape instead.' },
  { q: 'How should droplets move in a splash?', options: ['In straight lines at constant speed', 'Only downward', 'In arcs: fast going up, slow at the top, then falling', 'In a spiral'], answer: 2, explain: 'Gravity rules a splash. Arcs with ease at the top read as water.' },
  { q: 'What is the best way to show a magic circle rotating at 16×16?', options: ['Rotate the whole image each frame', 'Change the ring colors', 'Make it bigger every frame', 'Keep the rings still and move the runes and inner figure'], answer: 3, explain: 'A pixel circle looks the same when rotated; only the marks on it show the turn.' },
  { q: 'Why does a sparkle loop end with a long empty frame?', options: ['It is a bug', 'The pause keeps the sparkle from becoming constant noise', 'To save memory', 'To show the background color'], answer: 1, explain: 'Sparkles are accents. A pause between them makes each one count.' },
]" />

## Key takeaways

- Ask **how it moves** before you draw: fire licks and flickers, smoke rises and swells, water
  goes up and falls, sparkles pop, magic rotates and pulses.
- Fire is a **teardrop** with heat at the base; loop it in about 4 frames with a still base.
- Smoke uses **soft lobes, cool colors, no outline**, and staggered puffs for a column.
- Splashes follow **gravity**: crown, droplet arcs, ripples.
- Sparkles are **tiny bursts with a pause**; magic circles **keep their rings still** and move the
  runes.
