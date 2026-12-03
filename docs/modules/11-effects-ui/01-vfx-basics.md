# VFX basics: shape, timing & dissipation

> After this lesson you can design a short effect (a hit spark, a puff, a small explosion) that
> reads instantly: a strong shape, a bright core with dark edges, and timing that bursts fast and
> fades slowly.

## Why it matters

You finish a sword-swing animation, add a little orange circle where the blade hits, and the hit
feels like nothing. The circle appears, sits there and vanishes. Players barely notice it. Then you
see a game where the same hit pops with a white flash, a few sparks fly out and a wisp of smoke
drifts away, and the hit suddenly feels *heavy*.

Visual effects (VFX) are the punctuation of a game. They tell the player "something happened here,
and this is how strong it was". The good news: effects follow a small set of rules that are much
more mechanical than drawing a character. Get the **shape**, the **values** and the **timing**
right, and even a 16×16 effect looks great.

## The three phases of an effect

Almost every effect, from a tiny dust puff to a huge explosion, has the same life story:

1. **Burst** (1–2 frames): the effect appears almost instantly, small and very bright.
2. **Peak** (1–2 frames): it reaches full size. All its colors are visible at once.
3. **Dissipation** (3–8 frames): it cools, breaks apart, drifts and disappears.

<div class="pixel-row">
<PixelArt bg="#1a1423" caption="Burst: small, round, mostly white and yellow." :colors="{ w: '#f4f1e8', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :rows="[
  '................',
  '.......rr.......',
  '......roor......',
  '......oooo......',
  '.....royyor.....',
  '...roooyyoorr...',
  '..rooyywwyyoor..',
  '..rooywwwwyyor..',
  '...roywwwwyor...',
  '...roywwwwyor...',
  '...royyyyyyor...',
  '...roooroooor...',
  '...roor..rorr...',
  '...........r....',
  '................',
  '................',
]" />
<PixelArt bg="#1a1423" caption="Peak: full size, the whole fire ramp visible, edges starting to break." :colors="{ d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :rows="[
  '......ddrdd.....',
  '.....drrrrd.....',
  '.....drrrr......',
  '....ddroo.rd....',
  '.ddddroooorddd..',
  'ddrrrroyyorrrrdd',
  'ddrroooyy.oorr..',
  '.drrooyyyyoorr.d',
  '.ddrooyyyyoorrd.',
  '..drooyyyyorrdd.',
  '..droooooooord..',
  '.ddrooorroorrd..',
  '.ddrrrrddrrrrd..',
  '.ddrrrd.ddrrrd..',
  '..dddd....dddd..',
  '................',
]" />
<PixelArt bg="#1a1423" caption="Dissipation: cool colors, a hollow centre, scattered bits drifting up." :colors="{ m: '#6b4e71', a: '#a8a0b8' }" :rows="[
  '...aam....ma....',
  '...mmm....mm..a.',
  '............mm..',
  '.............m..',
  'aa............ma',
  '.a............a.',
  '..m.............',
  '............ma..',
  '..m.........mma.',
  '..mmmmmm....mm..',
  '..mm...aam.m....',
  '.aa.a....aaa....',
  '............aa..',
  '................',
  '................',
  '................',
]" />
</div>

Notice what changes between phases: the **size** grows quickly and then stops, the **colors**
shift from hot (white, yellow) to cool (dark red, purple, grey), and the **shape** goes from solid
to broken. Those three changes are your whole toolbox.

## Timing: fast in, slow out

This is the single most important rule of effects. Energy is released **suddenly** and fades
**gradually**. If every frame is shown for the same amount of time, the effect feels mechanical,
like a slideshow. Below are the same nine frames twice. The first uses **holds**: the burst frames
show for one tick each, the smoke frames for three or four. The second shows every frame for two
ticks.

<div class="pixel-row">
<PixelAnim title="Do: fast burst, slow fade" caption="Holds 1, 1, 1, 2, 2, 3, 3, 4, then a pause." :fps="12" :colors="{ k: '#1a1423', m: '#6b4e71', a: '#a8a0b8', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :frames="[
  { hold: 1, rows: [
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkyykkkkkkk',
    'kkkkkkkyykkkkkkk',
    'kkkkkyywwykkkkkk',
    'kkkkkywwwwykkkkk',
    'kkkkkywwwwykkkkk',
    'kkkkkywwwwykkkkk',
    'kkkkkyykkyykkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
  ] },
  { hold: 1, rows: [
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkrrkkkkkkk',
    'kkkkkkroorkkkkkk',
    'kkkkkkooookkkkkk',
    'kkkkkroyyorkkkkk',
    'kkkroooyyoorrkkk',
    'kkrooyywwyyoorkk',
    'kkrooywwwwyyorkk',
    'kkkroywwwwyorkkk',
    'kkkroywwwwyorkkk',
    'kkkroyyyyyyorkkk',
    'kkkroooroooorkkk',
    'kkkroorkkrorrkkk',
    'kkkkkkkkkkkrkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
  ] },
  { hold: 1, rows: [
    'kkkkkkdrrdkkkkkk',
    'kkkkkkrrrrdkkkkk',
    'kkkkkdroordkkkkk',
    'kkkkkroooorkkkkk',
    'kkddrroyyorddkkk',
    'kdrroooyyooorrdk',
    'krrooyywwyyoorrd',
    'kdrooywwwwyoorrk',
    'kdrroyywwyyoordk',
    'kkdroyyyyyyorrkk',
    'kkrroyyoyyyordkk',
    'kkrroooooooordkk',
    'kkrroorrrooordkk',
    'kkdrrrdkkrrrrdkk',
    'kkdddkkkkkdddkkk',
    'kkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkddrddkkkkk',
    'kkkkkdrrrrdkkkkk',
    'kkkkkdrrrrkkkkkk',
    'kkkkddrookrdkkkk',
    'kddddroooordddkk',
    'ddrrrroyyorrrrdd',
    'ddrroooyykoorrkk',
    'kdrrooyyyyoorrkd',
    'kddrooyyyyoorrdk',
    'kkdrooyyyyorrddk',
    'kkdroooooooordkk',
    'kddrooorroorrdkk',
    'kddrrrrddrrrrdkk',
    'kddrrrdkddrrrdkk',
    'kkddddkkkkddddkk',
    'kkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkmddddmkkkkk',
    'kkkkkmdrrdmkkkkk',
    'kkkkmdrrkkkkkkkk',
    'kmkkddrookdmmmkk',
    'mmddrrrokrrddkmm',
    'mddrrookkorrrkdm',
    'mkdrrokkkkorrdkk',
    'kkddrokkkkorrdkk',
    'kmmdrokkkkordmmk',
    'kmmdroorroordmmk',
    'kmddrrrrrrrrdmmk',
    'kmddrrddddrrdmmk',
    'kmkkddmkmmdkdmmk',
    'kmmkmmkkkkmmmmkk',
    'kkkmkkkkkkkmmkkk',
    'kkkkkkkkkkkkkkkk',
  ] },
  { hold: 3, rows: [
    'kkkkkammmmakkkkk',
    'kkkaammkkmmakkkk',
    'kkkkmmkkkkkkaakk',
    'kkkkmmkkkkkkmmkk',
    'aakmkkkkkkkkmkma',
    'aakkkkkkkkkkkkak',
    'kkmmkkkkkkkdkkkk',
    'kkkmkkkkkkkdmakk',
    'kaamdkkkkkkdmaak',
    'kammddkmmkkkmaak',
    'kammkmkammmmkaak',
    'kaammmaaaammkkak',
    'kakkkkkkkkakaakk',
    'kkkkkkkkkkkkaakk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
  ] },
  { hold: 3, rows: [
    'kkkaamkkkkmakkkk',
    'kkkmmmkkkkmmkkak',
    'kkkkkkkkkkkkmmkk',
    'kkkkkkkkkkkkkmkk',
    'aakkkkkkkkkkkkma',
    'kakkkkkkkkkkkkak',
    'kkmkkkkkkkkkkkkk',
    'kkkkkkkkkkkkmakk',
    'kkmkkkkkkkkkmmak',
    'kkmmmmmmkkkkmmkk',
    'kkmmkkkaamkmkkkk',
    'kaakakkkkaaakkkk',
    'kkkkkkkkkkkkaakk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
  ] },
  { hold: 4, rows: [
    'kkkkkkkkkkkkkkak',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkakk',
    'kkkkkkakkkkkkkkk',
    'kkkkkkkkkakkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
  ] },
  { hold: 4, rows: [
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
  ] },
]" />
<PixelAnim title="Avoid: even timing" caption="Every frame held 2 ticks: the burst drags and the smoke rushes." :fps="12" :colors="{ k: '#1a1423', m: '#6b4e71', a: '#a8a0b8', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :frames="[
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkyykkkkkkk',
    'kkkkkkkyykkkkkkk',
    'kkkkkyywwykkkkkk',
    'kkkkkywwwwykkkkk',
    'kkkkkywwwwykkkkk',
    'kkkkkywwwwykkkkk',
    'kkkkkyykkyykkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkrrkkkkkkk',
    'kkkkkkroorkkkkkk',
    'kkkkkkooookkkkkk',
    'kkkkkroyyorkkkkk',
    'kkkroooyyoorrkkk',
    'kkrooyywwyyoorkk',
    'kkrooywwwwyyorkk',
    'kkkroywwwwyorkkk',
    'kkkroywwwwyorkkk',
    'kkkroyyyyyyorkkk',
    'kkkroooroooorkkk',
    'kkkroorkkrorrkkk',
    'kkkkkkkkkkkrkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkdrrdkkkkkk',
    'kkkkkkrrrrdkkkkk',
    'kkkkkdroordkkkkk',
    'kkkkkroooorkkkkk',
    'kkddrroyyorddkkk',
    'kdrroooyyooorrdk',
    'krrooyywwyyoorrd',
    'kdrooywwwwyoorrk',
    'kdrroyywwyyoordk',
    'kkdroyyyyyyorrkk',
    'kkrroyyoyyyordkk',
    'kkrroooooooordkk',
    'kkrroorrrooordkk',
    'kkdrrrdkkrrrrdkk',
    'kkdddkkkkkdddkkk',
    'kkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkddrddkkkkk',
    'kkkkkdrrrrdkkkkk',
    'kkkkkdrrrrkkkkkk',
    'kkkkddrookrdkkkk',
    'kddddroooordddkk',
    'ddrrrroyyorrrrdd',
    'ddrroooyykoorrkk',
    'kdrrooyyyyoorrkd',
    'kddrooyyyyoorrdk',
    'kkdrooyyyyorrddk',
    'kkdroooooooordkk',
    'kddrooorroorrdkk',
    'kddrrrrddrrrrdkk',
    'kddrrrdkddrrrdkk',
    'kkddddkkkkddddkk',
    'kkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkmddddmkkkkk',
    'kkkkkmdrrdmkkkkk',
    'kkkkmdrrkkkkkkkk',
    'kmkkddrookdmmmkk',
    'mmddrrrokrrddkmm',
    'mddrrookkorrrkdm',
    'mkdrrokkkkorrdkk',
    'kkddrokkkkorrdkk',
    'kmmdrokkkkordmmk',
    'kmmdroorroordmmk',
    'kmddrrrrrrrrdmmk',
    'kmddrrddddrrdmmk',
    'kmkkddmkmmdkdmmk',
    'kmmkmmkkkkmmmmkk',
    'kkkmkkkkkkkmmkkk',
    'kkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkammmmakkkkk',
    'kkkaammkkmmakkkk',
    'kkkkmmkkkkkkaakk',
    'kkkkmmkkkkkkmmkk',
    'aakmkkkkkkkkmkma',
    'aakkkkkkkkkkkkak',
    'kkmmkkkkkkkdkkkk',
    'kkkmkkkkkkkdmakk',
    'kaamdkkkkkkdmaak',
    'kammddkmmkkkmaak',
    'kammkmkammmmkaak',
    'kaammmaaaammkkak',
    'kakkkkkkkkakaakk',
    'kkkkkkkkkkkkaakk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkaamkkkkmakkkk',
    'kkkmmmkkkkmmkkak',
    'kkkkkkkkkkkkmmkk',
    'kkkkkkkkkkkkkmkk',
    'aakkkkkkkkkkkkma',
    'kakkkkkkkkkkkkak',
    'kkmkkkkkkkkkkkkk',
    'kkkkkkkkkkkkmakk',
    'kkmkkkkkkkkkmmak',
    'kkmmmmmmkkkkmmkk',
    'kkmmkkkaamkmkkkk',
    'kaakakkkkaaakkkk',
    'kkkkkkkkkkkkaakk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkak',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkakk',
    'kkkkkkakkkkkkkkk',
    'kkkkkkkkkakkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
  ] },
]" />
</div>

Watch them side by side for a few loops. The left one *pops*. The right one swells slowly, like a
balloon, and then the smoke vanishes too quickly to register. Use the frame strip and the FPS
slider to study exactly what is going on.

::: tip 🖌️ Studio tip
In Aseprite, LibreSprite and Pixelorama every frame has its own **duration** in milliseconds
(double-click the frame number, or open Frame Properties). That is the same as a hold here: a
burst frame might last 40 ms, a smoke frame 120 ms. You do not need extra copies of a frame to
make it last longer. In the course `PixelEditor`, duplicate a frame to hold it.
:::

## How many frames do you need?

Fewer than you think. Effects are fast, the eye fills in the gaps, and every extra frame is more
work to keep consistent. Typical counts at 12 frames per second:

| Effect | Frames | Notes |
| --- | --- | --- |
| Hit spark, impact flash | 3–5 | Almost all burst; the last frame is a few dots. |
| Dust puff (landing, footstep) | 4–6 | Small burst, slow fade, drifts slightly up. |
| Small explosion | 7–10 | Burst 2, peak 1–2, smoke 4–6. |
| Big explosion | 10–16 | Add debris, a shock ring and a longer smoke tail. |
| Looping fire, sparkle, aura | 4–8 | Loops instead of dissipating (next lesson). |

A useful habit: draw the **peak frame first**, because it defines the size and the color ramp.
Then draw the burst (a smaller, whiter version) and finally the dissipation frames.

Here is a 6-frame hit spark. It is mostly spikes and empty space, and it is over in about half a
second, yet it reads clearly as "impact".

<PixelAnim title="Hit spark, 6 frames" caption="A white plus, eight spikes, the spikes detach from the centre, only tips remain, then a pause." :fps="12" :colors="{ k: '#1a1423', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :frames="[
  { hold: 1, rows: [
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkwwkkkkkkk',
    'kkkkkkwwwwkkkkkk',
    'kkkkkkwwwwkkkkkk',
    'kkkkkkkwwkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
  ] },
  { hold: 1, rows: [
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkykkkkkkkk',
    'kkkkkkkykkkkkkkk',
    'kkkkykkwkkykkkkk',
    'kkkkkwkwkkwkkkkk',
    'kkkkkkwwwwkkkkkk',
    'kkyywwwwwwwwyykk',
    'kkkkkkwwwwkkkkkk',
    'kkkkkkwwwwkkkkkk',
    'kkkkywkwkkykkkkk',
    'kkkkkkkwkkkkkkkk',
    'kkkkkkkykkkkkkkk',
    'kkkkkkkykkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkokkkkkkkk',
    'kkkkkkkokkkkkkkk',
    'kkkkkkkokkkkkkkk',
    'kkkkkkkokkkkkkkk',
    'kkkkokkykkookkkk',
    'kkkkkokykkokkkkk',
    'kkkkkkykyykkkkkk',
    'ooooyykkkkyyoooo',
    'kkkkkkykykkkkkkk',
    'kkkkkkykkykkkkkk',
    'kkkkookykkokkkkk',
    'kkkkokkykkkokkkk',
    'kkkkkkkokkkkkkkk',
    'kkkkkkkokkkkkkkk',
    'kkkkkkkokkkkkkkk',
    'kkkkkkkokkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkrkkkkkkkk',
    'kkkkkkkokkkkkkkk',
    'kkkkkkkokkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkrkkkkkorkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'rookkkkkkkkkkoor',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkokkkkkokkkkk',
    'kkkkrkkkkkkrkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkokkkkkkkk',
    'kkkkkkkokkkkkkkk',
    'kkkkkkkrkkkkkkkk',
  ] },
  { hold: 3, rows: [
    'kkkkkkkdkkkkkkkk',
    'kkkkkkkdkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkdkkkkkddkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'ddkkkkkkkkkkkkdd',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkdkkkkkdkkkkk',
    'kkkkdkkkkkkdkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkdkkkkkkkk',
    'kkkkkkkdkkkkkkkk',
  ] },
  { hold: 4, rows: [
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk',
  ] },
]" />

## Bright core, dark edges

Light and heat come from the **centre**. The hottest, brightest value goes in the middle; each ring
outward is a little darker and redder; the very edge is the darkest color of the ramp. This is the
opposite of how you shade a solid object, where the edge facing the light is brightest.

<div class="pixel-row">
<PixelArt bg="#1a1423" verdict="good" caption="White core, then yellow, orange, red and a dark red rim. It glows." :colors="{ w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :rows="[
  '.....drrr.....',
  '.....roor.....',
  '....droood....',
  '...drooyor....',
  '.drrooyyorrrd.',
  'droooyyyyooord',
  '.rooyywwyyoord',
  '.drooywwyyorr.',
  '..royyyyyoord.',
  '.drooyooyoor..',
  '.drooorrooor..',
  '.drrrrddrrrr..',
  '..drd...drrd..',
  '..............',
]" />
<PixelArt bg="#1a1423" verdict="bad" caption="Same shape, ramp reversed: dark core, white rim. It reads as a hole or a donut." :colors="{ w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :rows="[
  '.....wyyy.....',
  '.....yooy.....',
  '....wyooow....',
  '...wyooroy....',
  '.wyyoorroyyyw.',
  'wyooorrrroooyw',
  '.yoorrddrrooyw',
  '.wyoorddrroyy.',
  '..yorrrrrooyw.',
  '.wyooroorooy..',
  '.wyoooyyoooy..',
  '.wyyyywwyyyy..',
  '..wyw...wyyw..',
  '..............',
]" />
<PixelArt bg="#1a1423" verdict="bad" caption="One flat orange: a sticker. No heat, no depth, no direction." :colors="{ o: '#f08a4b' }" :rows="[
  '..............',
  '....oooooo....',
  '...oooooooo...',
  '..oooooooooo..',
  '.oooooooooooo.',
  '.oooooooooooo.',
  '.oooooooooooo.',
  '.oooooooooooo.',
  '.oooooooooooo.',
  '.oooooooooooo.',
  '..oooooooooo..',
  '...oooooooo...',
  '....oooooo....',
  '..............',
]" />
</div>

The ramp you use is a **hue-shifted** ramp, exactly like the ones you built in the color module:
white → yellow → orange → red → dark red. Each step is darker *and* shifts hue. For a cold magic
effect, the same idea runs white → sky → blue → deep blue.

## Additive feel without blending

Game engines often draw effects with **additive blending**: the effect's colors are added to
whatever is behind them, so overlapping effects get brighter and brighter. That looks like light.
Pixel art with a fixed palette cannot add colors, but you can fake the feel with three tricks:

- **Use the brightest values only in effects.** If pure white appears nowhere else in your game
  except in flashes, every flash will look like light.
- **Step the halo with saturated colors.** A glow is a sequence of rings from bright to dark. Keep
  them saturated (yellow, orange, red), never greyish, and let the outer ring break into a
  checkerboard dither so it fades into the background.
- **Make the background darker around the effect.** Light is relative. A dark sky or a dim cave
  makes the same orange look much brighter.

<div class="pixel-row">
<PixelArt bg="#1a1423" verdict="good" caption="Saturated, stepped rings; the outer ring is dithered so it fades into the dark." :colors="{ w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :rows="[
  '..............',
  '.....d.d.d....',
  '..d.drrrr.d...',
  '...drroorr.d..',
  '..drooyyoor.d.',
  '.drroyyyyorr..',
  '..royywwyyord.',
  '.droyywwyyor..',
  '..rroyyyyorrd.',
  '.d.rooyyoord..',
  '..d.rroorrd...',
  '...d.rrrrd.d..',
  '....d.d.d.....',
  '..............',
]" />
<PixelArt bg="#1a1423" verdict="bad" caption="Greyish rings imitate a soft brush. They read as smoke or dirt, not light." :colors="{ m: '#6b4e71', a: '#a8a0b8', o: '#f08a4b', y: '#ffd166' }" :rows="[
  '..............',
  '....aaaaaa....',
  '...aaammaaa...',
  '..aammmmmmaa..',
  '.aammoooommaa.',
  '.aamooyyoomaa.',
  '.ammoyyyyomma.',
  '.ammoyyyyomma.',
  '.aamooyyoomaa.',
  '.aammoooommaa.',
  '..aammmmmmaa..',
  '...aaammaaa...',
  '....aaaaaa....',
  '..............',
]" />
</div>

::: tip 🔍 Zoom out
Glows are easier to judge small. Look at the 1× preview in the corner of each figure: the stepped
glow reads as a bright orb, the grey one as a muddy smudge. If your glow only looks good zoomed in,
it does not work.
:::

## Shape: break the circle

A perfect circle looks designed by a computer. Energy is messy: bursts have **lobes**, smoke
clouds have **holes**, and a few **stray sparks** escape the main shape. Irregularity is what makes
an effect feel alive.

<div class="pixel-row">
<PixelArt bg="#1a1423" verdict="good" caption="Lumpy outline, a few holes, sparks escaping. Energetic." :colors="{ w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :rows="[
  '.....dror.....',
  '.....roor...o.',
  '.o..droo.d....',
  '....rooyo.....',
  '.drrooyyorrrd.',
  'droooyyyyooord',
  '.rooyywwy.oord',
  '.drooywwyyorr.',
  '..royyyyyoord.',
  'odrooyooyoor..',
  '.drooorrooor..',
  '.drrrrddrrrr.o',
  '..r.d...drrd..',
  '...........r..',
]" />
<PixelArt bg="#1a1423" verdict="bad" caption="A perfect concentric target. Clean, but it reads as a button or a shield." :colors="{ w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :rows="[
  '..............',
  '....ddrrdd....',
  '...drrrrrrd...',
  '..droooooord..',
  '.droooyyooord.',
  '.drooyyyyoord.',
  '.rroyywwyyorr.',
  '.rroyywwyyorr.',
  '.drooyyyyoord.',
  '.droooyyooord.',
  '..droooooord..',
  '...drrrrrrd...',
  '....ddrrdd....',
  '..............',
]" />
</div>

Some shape language to keep in mind:

- **Round, soft lobes** read as smoke, dust and gas.
- **Spikes and straight lines** read as impacts, electricity and sharp force.
- **Rings** read as shock waves and magic. Use them sparingly and break them as they expand.
- **Direction matters.** A hit from the left should throw its sparks mostly to the right. A landing
  puff spreads sideways along the ground, not in a full circle.

## Dissipation: how effects die

The end of an effect is where most beginners rush. Instead of making the effect vanish, let it
*decay*. Combine several of these in the last frames:

- **Cool the colors**: hot hues become dark red, then purple-grey smoke.
- **Hollow the centre**: the middle burns out first, leaving a ring of smoke.
- **Punch holes**: remove clusters of pixels each frame (not single random pixels, which look like
  noise).
- **Drift**: smoke rises a pixel or two per frame; dust settles down.
- **Shrink the pieces**: big clumps become small clumps, then single pixels, then nothing.

The puff animation earlier uses all five. Step through its last four frames with the step button
and watch each idea happen.

## ▶ Walkthrough

<PixelPlayer
  title="Painting the peak frame of a small explosion"
  :colors="{ k: '#1a1423', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }"
  :steps="[
    { label: 'Dark stage', say: 'Effects are designed on a dark background, because that is where they must read. We work on one frame: the peak of a small explosion.', rows: [
      'kkkkkkkkkkkkkkkk',
      'kkkkkkkkkkkkkkkk',
      'kkkkkkkkkkkkkkkk',
      'kkkkkkkkkkkkkkkk',
      'kkkkkkkkkkkkkkkk',
      'kkkkkkkkkkkkkkkk',
      'kkkkkkkkkkkkkkkk',
      'kkkkkkkkkkkkkkkk',
      'kkkkkkkkkkkkkkkk',
      'kkkkkkkkkkkkkkkk',
      'kkkkkkkkkkkkkkkk',
      'kkkkkkkkkkkkkkkk',
      'kkkkkkkkkkkkkkkk',
      'kkkkkkkkkkkkkkkk',
      'kkkkkkkkkkkkkkkk',
      'kkkkkkkkkkkkkkkk',
    ] },
    { label: 'Silhouette', say: 'First the outer silhouette in the darkest fire color. It is round overall but lumpy, with five soft lobes, because real bursts are never perfect circles.', rows: [
      'kkkkkkddddkkkkkk',
      'kkkkkkdddddkkkkk',
      'kkkkkddddddkkkkk',
      'kkkkkddddddkkkkk',
      'kkdddddddddddkkk',
      'kddddddddddddddk',
      'kddddddddddddddd',
      'kddddddddddddddk',
      'kddddddddddddddk',
      'kkddddddddddddkk',
      'kkddddddddddddkk',
      'kkddddddddddddkk',
      'kkddddddddddddkk',
      'kkdddddkkdddddkk',
      'kkdddkkkkkdddkkk',
      'kkkkkkkkkkkkkkkk',
    ] },
    { label: 'Red body', say: 'A slightly smaller red shape inside. The dark red is now a thin rim, the cooling outer edge of the burst.', rows: [
      'kkkkkkdrrdkkkkkk',
      'kkkkkkrrrrdkkkkk',
      'kkkkkdrrrrdkkkkk',
      'kkkkkrrrrrrkkkkk',
      'kkddrrrrrrrddkkk',
      'kdrrrrrrrrrrrrdk',
      'krrrrrrrrrrrrrrd',
      'kdrrrrrrrrrrrrrk',
      'kdrrrrrrrrrrrrdk',
      'kkdrrrrrrrrrrrkk',
      'kkrrrrrrrrrrrdkk',
      'kkrrrrrrrrrrrdkk',
      'kkrrrrrrrrrrrdkk',
      'kkdrrrdkkrrrrdkk',
      'kkdddkkkkkdddkkk',
      'kkkkkkkkkkkkkkkk',
    ] },
    { label: 'Orange band', say: 'Orange next. Each band follows the same lumpy outline, so the shape stays consistent from the inside out.', rows: [
      'kkkkkkdrrdkkkkkk',
      'kkkkkkrrrrdkkkkk',
      'kkkkkdroordkkkkk',
      'kkkkkroooorkkkkk',
      'kkddrroooorddkkk',
      'kdrroooooooorrdk',
      'krroooooooooorrd',
      'kdroooooooooorrk',
      'kdrrooooooooordk',
      'kkdroooooooorrkk',
      'kkrroooooooordkk',
      'kkrroooooooordkk',
      'kkrroorrrooordkk',
      'kkdrrrdkkrrrrdkk',
      'kkdddkkkkkdddkkk',
      'kkkkkkkkkkkkkkkk',
    ] },
    { label: 'Yellow heat', say: 'Yellow for the hot middle. Notice how the value climbs steadily toward the centre: dark, mid, light.', rows: [
      'kkkkkkdrrdkkkkkk',
      'kkkkkkrrrrdkkkkk',
      'kkkkkdroordkkkkk',
      'kkkkkroooorkkkkk',
      'kkddrroyyorddkkk',
      'kdrroooyyooorrdk',
      'krrooyyyyyyoorrd',
      'kdrooyyyyyyoorrk',
      'kdrroyyyyyyoordk',
      'kkdroyyyyyyorrkk',
      'kkrroyyoyyyordkk',
      'kkrroooooooordkk',
      'kkrroorrrooordkk',
      'kkdrrrdkkrrrrdkk',
      'kkdddkkkkkdddkkk',
      'kkkkkkkkkkkkkkkk',
    ] },
    { label: 'White core', say: 'A small white core. This is the brightest value in the whole palette, so it instantly reads as light rather than paint.', rows: [
      'kkkkkkdrrdkkkkkk',
      'kkkkkkrrrrdkkkkk',
      'kkkkkdroordkkkkk',
      'kkkkkroooorkkkkk',
      'kkddrroyyorddkkk',
      'kdrroooyyooorrdk',
      'krrooyywwyyoorrd',
      'kdrooywwwwyoorrk',
      'kdrroyywwyyoordk',
      'kkdroyyyyyyorrkk',
      'kkrroyyoyyyordkk',
      'kkrroooooooordkk',
      'kkrroorrrooordkk',
      'kkdrrrdkkrrrrdkk',
      'kkdddkkkkkdddkkk',
      'kkkkkkkkkkkkkkkk',
    ] },
    { label: 'Break the edge', say: 'Now we break the edge: a few holes in the rim and a handful of flying sparks outside the shape. This makes it feel like energy, not a sticker.', rows: [
      'kkkkkkdrodkkkkkk',
      'kokkkkrrrrdkkkkk',
      'kkkkkdrokrkkkkok',
      'kkkkkroookrkkkkk',
      'kkddrroyyorddkkk',
      'kdrroooyyooorrdk',
      'krrooyywwkyoorkk',
      'kdrooywwwwyoorkk',
      'kdrroyywwyyoordk',
      'kkdroyyyyyyorrkk',
      'okrroyyoyyyordkk',
      'kkrroooooooordkk',
      'kkrroorrrooordkk',
      'kkdrrrdkkrrrrdko',
      'kkrddkkkkkdddkkk',
      'kkkkkkkkkkkkrkkk',
    ] },
    { label: 'Judge at 1x', say: 'Check the small preview. At real size you should see a bright flash with a hot centre, not a striped target. If it looks like a target, make the inner bands smaller.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="OmkSCJz0ICU" title="[PixelArt] Explosion Effect Tutorial" author="Learn GameDev" />

While you watch, count the frames in each phase. Is the burst faster than the fade?

## Try it

Make a 5-frame **impact puff** on a 16×16 canvas:

1. Fill frame 1 with a dark color (ink or deep purple) so you can judge the effect on a dark stage.
2. Frame 1: a tiny white and yellow blob in the middle (burst).
3. Frame 2: the peak, about 12 pixels wide, white core and dark red rim. Break the outline.
4. Frames 3–5: cool the colors, hollow the centre, punch clusters out and drift up one pixel per
   frame.
5. Duplicate the last two frames once each so they last longer (that is your hold). Play it.

<PixelEditor :width="16" :height="16" palette="craft16" animate :fps="12" id="m11-l01-puff" title="Impact puff" />

## Common pitfalls

::: warning Even timing
If every frame lasts the same time, the effect feels sluggish at the start and abrupt at the end.
Short burst frames, long fade frames.
:::

::: warning Too many frames
A 20-frame hit spark is slower than the attack it belongs to. Effects should usually be over before
the next action starts. When in doubt, delete a frame.
:::

::: warning Noise instead of holes
Removing random single pixels each frame makes the effect look like static on a TV. Remove
**clusters**, and keep the remaining pieces chunky.
:::

::: warning The effect is the brightest thing, always
If your character or background already uses white highlights everywhere, the effect has nothing
left to stand out with. Reserve your top values for light.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which timing makes an explosion feel punchy?', options: ['Every frame held the same time', 'Long burst frames, short smoke frames', 'Short burst frames, longer smoke frames', 'Randomised frame lengths'], answer: 2, explain: 'Energy is released suddenly and fades gradually: fast in, slow out.' },
  { q: 'Where does the brightest value go in a fire burst?', options: ['In the centre', 'On the outer edge', 'On the side facing the camera', 'Nowhere, effects should be mid-tone'], answer: 0, explain: 'Light and heat come from the core, so the core is brightest and the edge is darkest.' },
  { q: 'How can a fixed palette fake additive blending?', options: ['Use grey semi-transparent rings', 'Reserve the brightest values for effects and step saturated halos against a dark background', 'Draw the effect larger', 'Use more frames'], answer: 1, explain: 'Brightness is relative. Saturated stepped rings on dark backgrounds read as emitted light.' },
  { q: 'What is the best way to make smoke disappear?', options: ['Delete the whole cloud in one frame', 'Remove random single pixels each frame', 'Hollow it out, remove clusters, cool the colors and drift it', 'Fade it with opacity'], answer: 2, explain: 'Decay should be gradual and chunky: hollow, holes, cooler colors, drift.' },
  { q: 'Roughly how many frames does a hit spark need?', options: ['3 to 5', '12 to 16', '24', '1'], answer: 0, explain: 'Hit sparks are almost pure burst. Three to five frames is plenty at 12 fps.' },
]" />

## Key takeaways

- Every effect has three phases: **burst, peak, dissipation**.
- **Fast in, slow out**: short holds for the burst, long holds for the fade.
- Put the **brightest value in the core** and the darkest on the edge, using a hue-shifted ramp.
- Fake additive light with **reserved bright values, saturated stepped halos and dark backgrounds**.
- **Break the circle**: lobes, holes and stray sparks make energy feel alive.
- Fewer frames than you think: draw the **peak first**, then burst, then decay.
