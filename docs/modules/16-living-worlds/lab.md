# Lab: bring a scene to life

> Take a finished still, a teahouse above a waterfall, and give it 24 frames of life with a strict budget of
> small drawings.

**Time:** about 2½ hours.
**Palette:** `dusk24`.
**You will use:** loop lengths and offsets (lesson 1), palette cycling (lesson 2), slow drifting mist (lesson 3)
and warm lights that keep their color (lesson 4).

## Goal

A 64×48 scene that loops in **24 frames at 8 frames per second**, 3 seconds. At least six things move, at least five things
do not, and each moving part has a loop length that divides 24.

Here is the still. It is good before anything moves: a warm house against a cool evening, a big moon, and dark rock below. Copy it, or paint your own
scene with the same ingredients.

<PixelArt caption="The still: teahouse, waterfall, pine and moon. 64×48, every color from Dusk 24." :colors="{ a: '#163a5c', b: '#2a6f97', c: '#4fa3c7', w: '#9ad7e6', m: '#dfe3ee', k: '#a3aac4', p: '#0d0b14', q: '#1c1a2e', r: '#2f2d4a', s: '#4a4a6e', g: '#6f7397', f: '#1f3b2f', e: '#2f6145', u: '#4e8a52', v: '#3a1f2b', h: '#6e2f3a', t: '#a8463e', o: '#8a5a44', x: '#d9733f', y: '#f2a65a', z: '#ffd48a' }" :rows="[
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaacaaacaaacaaaaaaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaacacacacacacacaaaaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaacaaacacacaaaaaaaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaacacacacacacacacacaaaaaaaaa',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaacmmmmmcacaaaaaaaaaaaa',
  'babababababababababababababababababacacacacmmmmmmmcacacauueebaba',
  'abababababababababababababababababababacacmmmmmmwwmcacaffeefffab',
  'babbbabbbabbbabbbabbbabbbkbbbabbbabbcacbcmmmmmmmmmmmcacbufffeabb',
  'ababababababababababababkkababababababacmmmmwwmmmmmmmcaeeeeeeeef',
  'bbbbbbbbbbbbbbbbbbbbbbbbkbbbbbbbbbbbcbcbmmmmwwwmmmmmmbffeeeeeeff',
  'bbbbbbbbbbbbbbbbbbbbbbbbgggbbbbbbbbbbcbcmmmmmwmmmmmmmcbfffffffff',
  'bbbbbbbbbbbbbbbbbppbbbbbqqqbbbbbbbcbcbcbmmmmmmmwmmmmmbcbcbfffbbb',
  'bbbbbbbbbbbbbbbpprrppbbbqqqbbbbbbbbbybbcmmmmmmmmmmmmmcbbbbpbbbbb',
  'bbbbbbbbbbbbppprrggrrpppbbbbbbbbbbbbvbcbcmmmmmmmmuuuubcbcbpbbbbb',
  'bbbpbbbbbppprrgrrrrrrgrrpppbbbbbpbbbvtttbcmmmmmmmeeeeeefbbpuuubb',
  'bbbppbbpprrrgrrrrrrrrrrgrrrppbbppbbbvtztttcmmmmmfeeeeeeffbeeeeee',
  'bbbbppprrrgrrrrrrrrrrrrrrgrrrpppbbbbvtzztttcmmmmmfffffffbffeeeef',
  'bbbbbppppppppppppppppppppppppppbbbbbvttttttbcbcbcbcbcbppppffffff',
  'bbbbyyyhvvvvvvhvvvvvvvvhvvvvvyyybbbbvhbhtttbbcbcbcbbbbbbbppvbbbb',
  'bbbbyzyhvyyyvyhvyyvyyvyhvyyyvyzybbbbvbcbhhtbcbcbcbcbuuubbbpvbbbb',
  'bbbbyyyhvyzzvyhvyzvzzyvhvyzzvyyybbbbvbbbbbbbbbbbbbbeeeeeefbpvbbb',
  'bbbbttthvvvvvvhvvvvvvvvhvvvvvtttbbbbvbbbbbbbcbcbcbffeeeefffpvbbb',
  'bbbbbbbhvzzzvzhvzzvzzvzhvzzzvhbbbbbbvbbbbbbbbbbbbbbfffffffpppvbb',
  'bbbbbbbhvzzzvzhvzzvzzvzhvzzzvhbbbbbbvbbbbbbbbbbbbbbbbbbbbbbbpvbb',
  'bbbbbbahvvvvvvhvvvvvvvvhvvvvvhbbbbbbvbbbabbbbbbbbbbbbbbbbbbbpvbb',
  'bbbbboooooooooooooooooooooooooobbbbbvaaaaaabbbbbbbbbbbbbbbbbpvbb',
  'uuuuupuupeepuupeepuupuupuepuupeeuuuevuueeuuuukkkkkkkkkkkbbbaapva',
  'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeewbbcbwgggggffeeepvf',
  'ffffffffffffffffffffffrffrfffffffrrfffffrrrffwbbcbwgggggfffffpvf',
  'frrffffrffffrrrffrrrfrrrrrffffrffrrrrrrrrrrfgbccmcbaaaaarrrrrrrr',
  'rrrrrrrrrqfrrrrrrrrrrrrrrrrffrrrrrrrrrgggggsgbccmcbaaarrrrrrrrrr',
  'qqqqqqqqqqrrrrrrrrrrrrgggggsrrrrrrggggssssssrcmmwmcagrrrrqqqqqqq',
  'qqqqqqqqqqqrrrrrrrggggssssssrrrrrrssssssssssrcmmwmcagrrrrrqqqqqq',
  'qqqqqqqqqqqqrrrrrrsssssssssssrrrrrssssssssssrmwwbwmagrrrrrqqqqqq',
  'qqqqqqqqqqqqqrrrrrssssssssssrrrrrrssssssssssrmwwbwmagrrrrrqqqqqq',
  'qqqqqqqqqqqqqqrrrsssrrrrrrrrrsrrrrssssssssssgwbbcbwgrrrrrrqqqqqq',
  'qqqqqqqqqqqqqqqrrsssrrrrrrrrrrrrrrssssssssssgwbbcbwgrrrrrrqqqqqq',
  'qqqqqqqqqqqqqqrrssssrrrrrrrrrrsrrrssssssssswabccmcbgrrrrrrrqqqqq',
  'qqqqqqqqqqqqqqrrssssrrrrrrrrrrrsrrrssssssssgabccmcbgwrrrrrrqqqqq',
  'qqqqqqqqqqqqqrrsssssrrrrrrrrrrrrrraaabbccaaammmmmmmmaaaccbbaaaaa',
  'qqqqqqqqqqqqqrrrssssrrrrrrrrrrrrrraaabbcccammmaaammmaacccbbaaaaa',
  'qqqqqqqqqqqqrrrrssssrrrrrrrrrrrrrraaaabbbcccaaaaaaaacccbbbaaaaaa',
  'qqqqqqqqqqqqrrrrssssrrrrrrrrrrrrrraaaaaabbbbccccccccbbbbaaaaaaaa',
  'qqqqqqqqqqqrrrrrrsssrrrrrrrrrrrrrraaaaaaaaaaabbbbbbaaaaaaaaaaaaa',
  'qqqqqqqqqqqrrrrrrsssrrrrrrrrrrrrrraaaaaaaaaaaaaaaaaaaaaaaaaaaaar',
]" />

## The frame budget

Animating 24 full frames would mean over 70,000 pixels. You will draw fewer than thirty **small** pictures instead:

| Part | Drawings | Held for | Loop | Runs |
| --- | --- | --- | --- | --- |
| Waterfall | 4 recolors | 1 frame | 4 | 6 times |
| Banner | 3 | 2 frames | 6 | 4 times |
| Steam | 4 | 2 frames | 8 | 3 times |
| Rings in the pool | 4 recolors | 2 frames | 8 | 3 times |
| Pine | 2 positions per branch | 4 to 8 frames | 12 | twice |
| Mist | 1, shifted | 2 to 5 frames | 24 | once |
| Lanterns | 2 brightness levels | uneven | 24 | once |
| A guest behind the window | 1, in 4 positions | 2 frames | 24 | once |

<PixelEditor :width="64" :height="48" palette="dusk24" id="m16-lab-living-scene" title="Living scene (64×48, 24 frames)" animate :fps="8" />

This canvas has no layers, so finish the still completely before you duplicate it. In Aseprite, LibreSprite or Pixelorama, give each part from the table a layer
of its own. That makes the lab much faster, and you can change one loop without touching the others.

## Steps

1. **Paint the still.** Sky and moon first, then ridge, cliff, house, pine. Leave the waterfall as a flat blue strip 6 pixels wide.
   *Look for:* at real size you see house, moon and waterfall, in that order.
2. **Mark what stays.** Sky, moon, ridge, cliff and house are finished. Do not touch them again.
   *Look for:* the warmest and most detailed area, the house, is a still one.
3. **Waterfall map.** Paint bands 2 pixels tall with four loud colors. The six columns start on slots 0, 1, 1, 2, 1, 0, which gives a pointed tongue. Then recolor:
   mid blue, light blue, white, pale blue.
   *Look for:* the same order down each column, without gaps.
4. **Cycle it.** Duplicate the frame three times and move the colors by one slot in each. Play four frames.
   *Look for:* water falls. If it climbs, reverse the frame order.
5. **Pool.** Rings spread from the foot of the fall, two frames per step. Add 2 or 3 white foam pixels that swap sides.
   *Look for:* the pool is slower than the fall.
6. **Extend to 24 frames.** Copy the four frames until you have 24. From here on, every part is added on top.
7. **Banner.** Three drawings, two frames each. The edge at the pole never moves, the tip moves most.
   *Look for:* the banner blows in the same direction as the steam drifts.
8. **Steam.** Four drawings: a puff at the chimney, rising, widening, breaking into single pixels while the next one starts.
   *Look for:* no moment when the chimney is empty and then suddenly full.
9. **Pine.** Move whole foliage pads by 1 pixel. The top pads go first, the lower ones follow 2 and 4 frames later. The trunk is still.
   *Look for:* the tree nods, it does not slide.
10. **Mist.** Shift the band 2 pixels right, back, 2 pixels left and home, with longer holds at both ends.
11. **Lights and the surprise.** Dim each lantern two or three times for 1 to 3 frames, never both at once. In frames 13 to 20 a shadow crosses the middle
    window, 2 pixels per step. Then nothing until the next loop.
    *Look for:* you catch yourself waiting for the guest.
12. **Seam check.** Step from frame 24 to frame 1 with the arrow. It must look like any other step.

::: details Reference solution

<PixelScene scene="cliff-teahouse" caption="24 frames at 8 per second. Every color comes from Dusk 24. Switch the layers off one by one to see each loop alone." />

Slow it down, or drag the slider, and count: the fall repeats after 4 frames, the banner after 6, the steam after 8, the pine after 12. All of
them arrive back at frame 1 together.
:::

## Self-review checklist

- [ ] The still works on its own, in color and in grey.
- [ ] Each loop length **divides 24**, and frame 24 leads into frame 1 without a jump.
- [ ] At least **three different** loop lengths are in use.
- [ ] Neighboring parts are **offset**: branches and lanterns do not move in step.
- [ ] The waterfall changes **only colors**, never shapes.
- [ ] Banner, steam and pine agree on **one wind direction**.
- [ ] The rare moment happens once and has quiet frames before and after.
- [ ] With your thumb over the house, nothing else shouts for attention.

## Exercises

1. **Night to dawn.** Recolor the still with roles of your own: pink sky, pale moon, lanterns off. Do the animated parts still fit without redrawing?
2. **Bad weather.** Add rain in two depths. Both layers must loop in 24 frames. Decide what the wind does to the banner now.
3. **Less is more.** Remove motion until the scene feels dead, then put the last thing back. Which one was it?

## Stretch goals

- Extend the loop to **48 frames** and use the extra time for a second rare event, with everything else unchanged.
- Turn one of your own scenes from [Module 15](/modules/15-sceneries/lab) into a living scene with the same table.
- In an engine such as Godot, play each part as its own sprite with its own length. Try 5, 7 and 9 frames and see how long it takes until you notice a repeat.

## What you practiced

- Planning motion with a **frame budget** before drawing.
- Layering loops of **4, 6, 8, 12 and 24** frames under one master loop.
- **Palette cycling** by hand, with a map and a ramp that loops.
- Offsets, holds and one **rare event**, so that a 3-second loop feels like a place.
