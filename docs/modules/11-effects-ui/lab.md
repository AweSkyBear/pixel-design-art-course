# Lab: an explosion and a HUD

> Animate a 24×24 explosion with real punch, then design a 64×16 HUD strip that sits on top of the
> same game. Two small pieces, one consistent style.

**Time:** about 90 minutes (50 for the explosion, 40 for the HUD).
**Palette:** `craft16`.
**You will use:** everything from this module: phases and timing, the fire ramp, debris, pixel
fonts, bars and icons.

## Part 1: the explosion (24×24, animated)

### Goal

A one-shot explosion of 8–10 frames that bursts fast, peaks, then cools into smoke that drifts
upward and breaks apart, with a few pieces of debris flying out in arcs. It should read clearly at
1× on a dark background.

<PixelEditor :width="24" :height="24" palette="craft16" animate :fps="12" id="m11-lab-explosion" title="Explosion (24×24)" />

### Steps

1. **Dark stage.** Fill frame 1 with ink (`#1a1423`) or deep purple. Duplicate this empty frame
   once; you will draw on the copies so the background stays the same.
   *Look for:* every later frame starts from the same dark background.
2. **Peak frame first.** On a new frame draw the biggest moment: a lumpy shape about 18 pixels wide
   with a white core, then yellow, orange, red and a dark red rim. Break the outline with a couple
   of holes.
   *Look for:* the shape is not a perfect circle and the core is clearly the brightest spot.
3. **Burst frames.** Before the peak, add two frames: a tiny white and yellow blob (about 5 px) and
   a medium one (about 12 px) that is still mostly white and yellow. Optionally add a thin broken
   yellow shock ring around the medium frame.
   *Look for:* the size jumps quickly, 5 → 12 → 18.
4. **Cooling frames.** After the peak, draw 2–3 frames where the hot colors shrink toward the
   middle and the outer bands become dark red and dusk purple. Start hollowing the centre.
5. **Smoke frames.** 2–3 frames of purple-grey smoke: hollow centre, clusters removed each frame,
   drifting up 1 pixel per frame, colors getting lighter and sparser.
   *Look for:* remove **clusters**, not random single pixels.
6. **Debris.** From the peak onward, add 3–4 small chunks (2 pixels each) that fly out and curve
   downward a little more each frame. Color them yellow, then orange, then red as they cool.
7. **Timing.** Hold the burst frames 1 tick, the cooling frames 2 ticks and the smoke frames 3–4
   ticks (duplicate frames to hold them in the course editor; use frame durations in Aseprite,
   LibreSprite or Pixelorama). End with an empty frame held a moment so the loop has a pause.
8. **Play and judge at 1×.** Does it pop? Does the smoke linger? Use onion skin to check that the
   shape grows smoothly and the debris follows arcs.

::: details Reference solution

<PixelAnim title="Reference explosion, 10 frames" caption="Burst 1+1, peak with shock ring and debris, cooling, smoke drifting up with holds 2, 3 and 4, then a pause." :fps="12" :colors="{ k: '#1a1423', m: '#6b4e71', a: '#a8a0b8', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :frames="[
  { hold: 1, rows: [
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkyykyykkkkkkkkk',
    'kkkkkkkkkkywwwykkkkkkkkk',
    'kkkkkkkkyywwwwkkkkkkkkkk',
    'kkkkkkkkyywwwwkkkkkkkkkk',
    'kkkkkkkkkkywwwykkkkkkkkk',
    'kkkkkkkkkkkyyykkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 1, rows: [
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkyykyykkkkkkkkk',
    'kkkkkkkykykkkkkyykkkkkkk',
    'kkkkkkykkookkkkkkykkkkkk',
    'kkkkkykkoooookooookkkkkk',
    'kkkkykkkooyooooooooykkkk',
    'kkkkkkkkoyyyyyyyyookkkkk',
    'kkkkykoooywwywwyyokyykkk',
    'kkkykoooyywwwwwyookkkkkk',
    'kkkyooyyywwwwwyookkkykkk',
    'kkkkooyywwwwwwyyokkkykkk',
    'kkkyoooyyywwwwwyookkkkkk',
    'kkkykkkoooywwyyyookkykkk',
    'kkkkykkkkoyyyyyyookykkkk',
    'kkkkykkkkoyyyoooooyykkkk',
    'kkkkkykkkooooookkkykkkkk',
    'kkkkkkkykooookkkyykkkkkk',
    'kkkkkkkykykkkkkyykkkkkkk',
    'kkkkkkkkkykyykykkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 1, rows: [
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkyykyykykkkkkkkk',
    'kkkkkkykkkkkkkkkkykykkkk',
    'kkkkyykkdddkkkkkkkrykkkk',
    'kkkyykkdrrrrdkkddrrddkkk',
    'kkkyykkrrrorrrrrrrrrdkkk',
    'kkykkrdroooooroooorrdkkk',
    'kkkkkkdrooyoooooooordykk',
    'kkkkddrroyyyyyyyooordkkk',
    'kyddrroooyyyyyyyyordkkyk',
    'kdrrroooyyywwwyyoorkkkyk',
    'kdrrooyyywwwwwyoordkkkkk',
    'kdrrroyyywwwwwyyordkrkyk',
    'kdryoooyyyywwwyyoorkkyyk',
    'kkdrrrroooywyyyyoordkkkk',
    'kykkkddrroyyyyyyoorrdkyk',
    'kkkkkkkdroyyyooooorrdykk',
    'kkykkkkdroooooorrrrrdykk',
    'kkkkkkkkroooorrrrrddykkk',
    'kkkyykkkrrrrrrdddkkykkkk',
    'kkkkkykkdrrrrdkkkkykkkkk',
    'kkkkkkkykddddkkkyykkkkkk',
    'kkkkkkkkkyykyykykkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkykk',
    'kkkkkkkddddkkkkkkkkkrkkk',
    'kkykkkkddddddkkddddddkkk',
    'kkkkkkddrrrddddddkddddkk',
    'kkkrkkdrrrrrrrrrrrrrddkk',
    'kkkkkddrrrorrrrrrrrrddkk',
    'kkkkkddrroooooooorrrddkk',
    'kkkdddrrroooookooorrdkkk',
    'kdddrrrrooyyoyyoorrddkkk',
    'dddrrrkoooyyyyyoorrdkkkk',
    'ddrrroooyyyyyyoorrdkkkkk',
    'ddrrroooyyyyyyookrdkkkkk',
    'ddrrrrooooyyyyyoorrdkkkr',
    'krddrrrrrooyyyooorrddkkk',
    'ykkddddrroooooooorrrdkkk',
    'kkkkkkddroooookorrrrddkk',
    'kkkkkkkdrrooorrkrrrdddkk',
    'kkkkkkkdrrrrrrrrrrdddkkk',
    'kkkkkkkddrrrrrdddddddkkk',
    'kkkkkkkddrrrrdddkkkkkkkk',
    'kkkkkkkkddddddkkkkkkkkkk',
    'kkkkkkkkdddddkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkmmkkkkkkkkkkkkko',
    'kkkkkkkkmmkmkkkkkmmmmkrk',
    'kkkkkkmmdddmmmmmmmkmmkkk',
    'okkkkkmdddddmmmdddddmkmk',
    'krkkkmmddkdddddddkdddmkk',
    'kkkkkmmddrrrdddrrrdddmmk',
    'kkkkmmddkrrrrrrrrkdddmkk',
    'kkkmmdddkroorrrrrrddmmkk',
    'mmkkkddrkrokookorrddkkkk',
    'mmdddrrrrkkkkkoorddkkkkk',
    'kdddrrkrokkkkkokrdmmkkkk',
    'kdddrrkookkkkkkrrdmmkkkk',
    'mmdddrrrrookkkookkdkkkkk',
    'mmmddddrrrokooorrkkkkkkk',
    'kmkkkmkddrooorrrrkddkkkk',
    'kkkkkmkmdrrrrrrrrkddmmkk',
    'kkkkkkkmdrrrrrkkddddmmkk',
    'kkkkkkkmddrrrdkkdddmmmkk',
    'kkkkkkkmdddddddmmmmmkkkk',
    'kkkkkkkmdddddmmmmmmmkkkk',
    'kkkkkkkmmdkdmmmkkkkkkkkk',
    'kkkkkkkkmkmmmkkkkkkkkkkk',
    'kkkkkkkkkmmmkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'kkkkkkkkmmmmmkkkmmmkkmkk',
    'kkkkkkkkmmkmmmmkmmmmkmmk',
    'kkkkkmmmmddmmmmmmmkkmkmk',
    'kkkkkmmmdddddmdddddmmkmk',
    'kkkkmmmddkrdddddkkddmmkk',
    'kkkmmmmddkrrrrrrrdddmmkk',
    'kmmkmmddkkkkkkkkkkdkmmkk',
    'mmkmddddkkkkkkkkkddmmkkk',
    'mmkkkdrkkkkkkkkkrdkmkkkk',
    'mmkddrkkkkkkkkkrddmkkkkk',
    'kmdddrkkkkkkkkkkkdmmkkkk',
    'kmkkddkkkkkkkkkkkkdmmkkk',
    'mmmmdddddkkkkkkkkkkkmkkk',
    'kmmmmmmmdkkkkkrrrkkkkkkk',
    'kkkkkmkkkrkkrkrrdkdmkkkk',
    'kkkkkkkkdkrrkdddkkdmkkkk',
    'kkkkkkmmddddkdkkmmmmmmmk',
    'kkkkkkkmmddddkkkmmmmmkkk',
    'kkkkkkkmmkddmmmmmmmkkkkk',
    'kkkkkkkmmkmmmmmmkkkkkkkk',
    'kkkkkkkmmkkmkmkkkkkkkkkk',
    'kkkkkkkkmkkkmkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 3, rows: [
    'kkkkkkkkmkkkkakkamkkkkak',
    'kkkkkkkkmmkmmmmkmmkkkkak',
    'kkkkkkmmmddmmmmmmmkkkkkk',
    'kkkkaammkkkddmddddkkkkkk',
    'kkkaamkmdkkkkkkkkkkmmkkk',
    'kkaammmkkkkkkkkkkkkkkkkk',
    'kakkmmddkkkkkkkkkkkkkkkk',
    'amkkddkkkkkkkkkkkkmaakkk',
    'mmkkkkkkkkkkkkkkdkkkkkkk',
    'kkkkdkkkkkkkkkkkkkkkkkkk',
    'kmmkdkkkkkkkkkkkkkmmakkk',
    'kkkkmmkkkkkkkkkkkkmmkkkk',
    'kakammmkmkkkkkkkkkkkkkkk',
    'kkkkkakkmkkkkkddkkkkkkkk',
    'kkkkkkkkkkkkkkkmkkmmkkkk',
    'kkkkkkkkmkkdkkmmkkmmkkkk',
    'kkkkkkkammdmkmkkkmmakakk',
    'kkkkkkkammmmkkkkaaaakkkk',
    'kkkkkkkkkkmmmkaakkkkkkkk',
    'kkkkkkkakkkkaakkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 3, rows: [
    'kkkkkkkkmkkkkkkkkmkkkkkk',
    'kkkkkkkkmkkkmmmkkkkkkkak',
    'kkkkkkmmkkkkkkkkkkkkkkkk',
    'kkkkamkmkkkkkkkkkkkkkkkk',
    'kkakmmkkkkkkkkkkkkkmmkkk',
    'kkmmmmkkkkkkkkkkkkkkkkkk',
    'kmkkkkkkkkkkkkkkkkkkkkkk',
    'mmkkkkkkkkkkkkkkkkkkkkkk',
    'mmkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkmkkkkkkkkkkkkkmmakkk',
    'kkkkkkkkkkkkkkkkkkkmkkkk',
    'kkkkkaakkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkmmkkkk',
    'kkkkkkkkkkkkkkkkkkmakkkk',
    'kkkkkkkkmkmmkkkkkkkkkkkk',
    'kkkkkkkkmmkmkkkkkkkkkkkk',
    'kkkkkkkkkkkmkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 4, rows: [
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkak',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkakkkkk',
    'kkkkkkkkkkkkkkkkkkakkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 5, rows: [
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkkkkkk',
  ] },
]" />

This is one possible answer, not the only one. Notice the holds: the whole burst takes 3 ticks,
the smoke takes more than 15.
:::

## Part 2: the HUD strip (64×16)

### Goal

A horizontal HUD strip like the top of a game screen: a framed panel with a health bar and its
icon, a coin icon and a two-digit counter in your own 3×5 font. It must read at 1× and look like it
belongs with the explosion: same palette, same outline color, same light direction.

<PixelEditor :width="64" :height="16" palette="craft16" id="m11-lab-hud" title="HUD strip (64×16)" />

### Steps

1. **Panel.** Outline the whole strip in ink with the four corner pixels removed. Add a lighter
   line along the top inside edge (light from above) and fill with a dark, calm color.
   *Look for:* the fill is quiet enough for icons and text on top.
2. **Health icon.** A 9×9 heart (or shield, or potion) at the left, with outline, a highlight
   top-left and a darker side bottom-right.
3. **Health bar.** A framed bar next to it: dark empty well, red fill at about two thirds, a light
   top row and a dark bottom row on the fill, and dividers every 5 or 6 pixels.
   *Look for:* full and empty are clearly different even when you squint.
4. **Coin icon.** A 9×9 coin in the same style as the heart.
5. **Counter.** Two digits in a 3×5 font with a 1-pixel drop shadow. Make sure 0 and O would not be
   confused and that the digits do not touch.
6. **Consistency pass.** Compare the icons side by side: same outline, same light direction, similar
   visual weight? Compare with your explosion: does it all look like one game?

::: details Reference solution

<PixelArt caption="Reference HUD strip: panel, heart, segmented bar, coin and a 3×5 counter with a drop shadow." :colors="{ k: '#1a1423', p: '#3d2b4a', m: '#6b4e71', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166', n: '#1f3f6e' }" :rows="[
  '.kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.',
  'kmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmk',
  'kppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppk',
  'kppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppk',
  'kppkkpppkkppppppppppppppppppppppppppppppppkkkkkppppppppppppppppk',
  'kpkwrkpkrrkpkkkkkkkkkkkkkkkkkkkkkkpppppppkyyyyykpppppppppppppppk',
  'kpkwrrkrrdkpkoooooooooooooonnnnnnkppppppkyywyyyokppwwppwwwpppppk',
  'kpkrrrrrrdkpkrrrrrdrrrrdrrrnpnnnnkppppppkywyyyyokpppkwpwkkkppppk',
  'kpkrrrrrrdkpkrrrrrdrrrrdrrrnpnnnnkppppppkyyyyyyokpppwpkwwppppppk',
  'kppkrrrrdkppkrrrrrdrrrrdrrrnpnnnnkppppppkyyyyyookppwpkppkwpppppk',
  'kpppkrrdkpppkddddddddddddddnpnnnnkppppppkyyyyoookppwwwpwwpkppppk',
  'kppppkdkppppkkkkkkkkkkkkkkkkkkkkkkpppppppkoooookppppkkkpkkpppppk',
  'kpppppkpppppppppppppppppppppppppppppppppppkkkkkppppppppppppppppk',
  'kppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppk',
  'kppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppk',
  '.kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.',
]" />

:::

## Self-review checklist

- [ ] The explosion has a clear **burst, peak and dissipation**, with short burst holds and long
      smoke holds.
- [ ] The **brightest value is in the core** at the peak; the rim is darker.
- [ ] The silhouette is **irregular** and the smoke breaks up in **clusters**.
- [ ] Debris follows **arcs** and cools as it flies.
- [ ] The HUD panel has an outline, a light edge and a **quiet fill**.
- [ ] The health bar has a **frame, empty well and contrasting fill**.
- [ ] Icons share **outline, light direction and palette**.
- [ ] The counter digits are **unambiguous** at 1×.

## Exercises

1. Make a **magic** version of your explosion by swapping the fire ramp for white → sky → blue →
   deep blue. What else needs to change so it reads as magic rather than fire?
2. Add a **damage** state to the HUD: duplicate it and flash the bar frame white for one frame.
3. Draw a **button** with four states (normal, hover, pressed, disabled) that fits the HUD style.

## Stretch goals

- Recreate the explosion in **Aseprite**, **LibreSprite** or **Pixelorama** using per-frame
  durations instead of duplicated frames, and export it as a sprite sheet.
- Turn your HUD panel into a **9-slice** source (for example 12×12) and test it at three sizes.
- Design the full 3×5 digit set 0–9 plus a colon for a timer, and check every digit against the
  others for ambiguity.

## What you practiced

- Effect **phases** and **timing with holds**.
- **Hue-shifted fire ramps** with a bright core and dark edges.
- **Dissipation** by hollowing, clustering, cooling and drifting.
- Readable **HUD design**: panels, bars, icon families and pixel digits.
- **Consistency** between effects, UI and the rest of the game.
