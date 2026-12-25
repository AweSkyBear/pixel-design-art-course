# Palette cycling

> After this lesson you can make lava flow, water fall and runes glow without redrawing any pixels:
> you rotate the colors instead.

## Why it matters

A waterfall that covers a quarter of the screen is a lot of pixels. Redrawing it for 8 frames by hand takes an evening, and
every small mistake flickers. There is an older and smarter way. Paint the water **once**, with
numbers instead of colors, and then move the colors along the numbers.

<PixelScene scene="lava-cavern" caption="Falls, lake, portal, runes and sparks: not one shape is redrawn. Try the Glacier and Venom palettes too." />

Everything that glows in this cavern is a fixed drawing. The rocks, the gate and the traveler are completely still. Only the
colors change places, and your eye reads that as flow.

## Indexed color in one minute

An **indexed** image does not store colors in its pixels. It stores small numbers, and a separate list,
the palette, says which color each number means. Pixel 40 says *3*, and entry 3 says *orange*. Change
entry 3 to red and every pixel numbered 3 turns red at once.

**Palette cycling** uses that. Reserve a few neighboring entries, called a **block**, for something that should flow.
On every step each color moves to the next entry and the last one returns to the front. The pixels never
hear about it.

<div class="pixel-row">
<PixelArt caption="The index map. Four labels painted in loud colors so you can check the pattern. Every pixel keeps its label forever." :colors="{ a: '#3b7dd8', b: '#4d9b54', c: '#ffd166', d: '#c83f49' }" :rows="[
  'abbcddcbaa',
  'abbcddcbaa',
  'bccdaadcbb',
  'bccdaadcbb',
  'cddabbadcc',
  'cddabbadcc',
  'daabccbadd',
  'daabccbadd',
  'abbcddcbaa',
  'abbcddcbaa',
  'bccdaadcbb',
  'bccdaadcbb',
  'cddabbadcc',
  'cddabbadcc',
  'daabccbadd',
  'daabccbadd',
]" />
<PixelAnim title="✔ Loopable ramp" caption="The same map with dark, mid, light, mid. Only colors change between these four frames." :fps="8" :colors="{ a: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8' }" :frames="[
  [
    'abbcbbcbaa',
    'abbcbbcbaa',
    'bccbaabcbb',
    'bccbaabcbb',
    'cbbabbabcc',
    'cbbabbabcc',
    'baabccbabb',
    'baabccbabb',
    'abbcbbcbaa',
    'abbcbbcbaa',
    'bccbaabcbb',
    'bccbaabcbb',
    'cbbabbabcc',
    'cbbabbabcc',
    'baabccbabb',
    'baabccbabb',
  ],
  [
    'baabccbabb',
    'baabccbabb',
    'abbcbbcbaa',
    'abbcbbcbaa',
    'bccbaabcbb',
    'bccbaabcbb',
    'cbbabbabcc',
    'cbbabbabcc',
    'baabccbabb',
    'baabccbabb',
    'abbcbbcbaa',
    'abbcbbcbaa',
    'bccbaabcbb',
    'bccbaabcbb',
    'cbbabbabcc',
    'cbbabbabcc',
  ],
  [
    'cbbabbabcc',
    'cbbabbabcc',
    'baabccbabb',
    'baabccbabb',
    'abbcbbcbaa',
    'abbcbbcbaa',
    'bccbaabcbb',
    'bccbaabcbb',
    'cbbabbabcc',
    'cbbabbabcc',
    'baabccbabb',
    'baabccbabb',
    'abbcbbcbaa',
    'abbcbbcbaa',
    'bccbaabcbb',
    'bccbaabcbb',
  ],
  [
    'bccbaabcbb',
    'bccbaabcbb',
    'cbbabbabcc',
    'cbbabbabcc',
    'baabccbabb',
    'baabccbabb',
    'abbcbbcbaa',
    'abbcbbcbaa',
    'bccbaabcbb',
    'bccbaabcbb',
    'cbbabbabcc',
    'cbbabbabcc',
    'baabccbabb',
    'baabccbabb',
    'abbcbbcbaa',
    'abbcbbcbaa',
  ],
]" />
<PixelAnim title="✘ Broken ramp" caption="White jumps straight to black. A hard line runs down the water and gives the trick away." :fps="8" :colors="{ a: '#1a1423', b: '#1f3f6e', c: '#3b7dd8', d: '#f4f1e8' }" :frames="[
  [
    'abbcddcbaa',
    'abbcddcbaa',
    'bccdaadcbb',
    'bccdaadcbb',
    'cddabbadcc',
    'cddabbadcc',
    'daabccbadd',
    'daabccbadd',
    'abbcddcbaa',
    'abbcddcbaa',
    'bccdaadcbb',
    'bccdaadcbb',
    'cddabbadcc',
    'cddabbadcc',
    'daabccbadd',
    'daabccbadd',
  ],
  [
    'daabccbadd',
    'daabccbadd',
    'abbcddcbaa',
    'abbcddcbaa',
    'bccdaadcbb',
    'bccdaadcbb',
    'cddabbadcc',
    'cddabbadcc',
    'daabccbadd',
    'daabccbadd',
    'abbcddcbaa',
    'abbcddcbaa',
    'bccdaadcbb',
    'bccdaadcbb',
    'cddabbadcc',
    'cddabbadcc',
  ],
  [
    'cddabbadcc',
    'cddabbadcc',
    'daabccbadd',
    'daabccbadd',
    'abbcddcbaa',
    'abbcddcbaa',
    'bccdaadcbb',
    'bccdaadcbb',
    'cddabbadcc',
    'cddabbadcc',
    'daabccbadd',
    'daabccbadd',
    'abbcddcbaa',
    'abbcddcbaa',
    'bccdaadcbb',
    'bccdaadcbb',
  ],
  [
    'bccdaadcbb',
    'bccdaadcbb',
    'cddabbadcc',
    'cddabbadcc',
    'daabccbadd',
    'daabccbadd',
    'abbcddcbaa',
    'abbcddcbaa',
    'bccdaadcbb',
    'bccdaadcbb',
    'cddabbadcc',
    'cddabbadcc',
    'daabccbadd',
    'daabccbadd',
    'abbcddcbaa',
    'abbcddcbaa',
  ],
]" />
</div>

The left figure is an **index map**: four labels in loud colors. Follow one column down: blue, green,
yellow, red, blue again, two pixels each. Neighboring columns begin on a different label, which turns flat stripes into
pointed tongues of water. Paint your own maps in loud colors too. Flaws hide in blue on blue, and they jump out in red
on green.

## Ramps that loop

A shading ramp has two ends, dark and light. A cycling ramp has **no ends**: after the last entry comes the first
one, so those two have to be neighbors as well. The easy way is to walk up and come back down:

| Block | Slots | Colors in order |
| --- | --- | --- |
| Lava lake | 8 | crust, dark red, red, orange, **yellow**, orange, red, dark red |
| Runes | 12 | **white**, light cyan, cyan, then eight dim slots, cyan |
| Waterfall figure above | 4 | dark, mid, **light**, mid |

The lava ramp is even, so the lake is a smooth roll of light and dark. The rune ramp is mostly dim with one bright peak, so you
see a single light that runs. That is the main design choice:

- **Even ramp:** a continuous flow. Water, lava, energy.
- **One peak in a long dim block:** a chase. Runes, runway lights, conveyor arrows, a spark in a wire.
- **Two peaks:** two chasers, or streaks with a twinkle.

The sparks go one step further. Each one is a dotted track with 16 slots, one of them bright and the other 15 the same color as the wall
behind. You see a dot rising; in truth a row of dots takes turns being visible.

## Direction and speed

**Direction** comes from the map and from which way you rotate. If the numbers grow downward and the colors move toward
higher numbers, the light runs down. Rotate the other way and the waterfall climbs back up. When a cycle runs backward, do not repaint anything:
reverse the rotation.

**Speed** depends on two things. One is how often you step. The other is how many pixels share a number: with
2-pixel bands each step moves the pattern 2 pixels, with 3-pixel bands it moves 3. The cavern uses four different clocks:

| Block | One step every | Full cycle |
| --- | --- | --- |
| Falls | 1 tick | 8 ticks |
| Lake | 3 ticks | 24 ticks |
| Portal | 2 ticks | 24 ticks |
| Runes | 4 ticks | 48 ticks |

Every cycle divides the 96-tick loop, just as in the [last lesson](/modules/16-living-worlds/01-ambient-loops).
Lava looks heavy because the lake is slow. The falls run three times as often, so they look as if they are in free fall. The rule:
**different speeds need different blocks**. Two rivers on one block always move in step.

## Painting maps that look like the real thing

The rotation is easy. The craft is in the map.

- **Falls.** Vertical bands in strands 1 to 3 pixels wide. Neighboring strands start one or two slots apart. Big
  random differences give a checkerboard, no difference gives a ladder.
- **Lakes and rivers.** Bands follow the current. In the cavern they spread from the foot of the big fall
  and get **wider toward the viewer**, which also gives perspective. Bend the bands and let them pinch. Perfect rings look like a target.
- **Portals.** Number the pixels around the center *and* shift the numbers a little with each step outward. The bands become spiral
  arms, and cycling them makes the whole disc turn.
- **Runes and lamps.** Each object gets a single number. The order of the numbers is the path of the light. Here it runs clockwise around
  the ring, up both pillars and along the ledge.

::: tip 🔍 Zoom out
Keep still things next to the flow. The black traveler in front of the portal and the dark islands in the lake make the
motion look faster, and they give the eye a place to rest.
:::

## Doing it in your editor

1. Switch the sprite to **indexed** mode (Aseprite and LibreSprite: *Sprite → Color Mode → Indexed*; Pixelorama has an indexed mode as well).
2. Add the ramp as neighboring entries at the end of the palette. If a color appears twice in a ramp, enter it **twice**: two slots
   may look alike and still have different numbers.
3. Paint the map with loud placeholder colors, then set the real ones.
4. For an exported animation, make one frame per step and move the colors by one slot in each frame. An 8-slot ramp gives 8 frames.
5. In a game, export one frame and let a small shader or script rotate the entries.

Without indexed mode, for instance in the canvas below, you can still cycle by hand. Copy the frame, then swap colors with the fill
tool, one region at a time. With 4 slots that is 4 frames.

::: tip 🎮 In real games
Early computers could change a palette entry far faster than they could redraw the screen, so whole rivers and rainstorms were animated
this way. Today artists use it by choice, because the motion is perfectly clean and the map can be recolored
for free. Switch the cavern to Glacier: same map, new world.
:::

## ▶ Walkthrough

<PixelScene scene="lava-cavern" title="Five blocks, no new drawings" :steps="[
  { show: ['Back wall', 'Rocks and ledge', 'Gate', 'Foreground'], tick: 0, label: 'The still parts', say: 'Dark, flat rock comes first. A glow needs darkness around it. The warm edges on the columns are painted and never change.' },
  { show: ['Back wall', 'Lava falls', 'Rocks and ledge', 'Foreground'], label: 'Falls', say: 'Eight slots, one step per tick. Strands start on slightly different slots, so the bands join into long tongues.' },
  { show: ['Back wall', 'Lava falls', 'Lava lake', 'Rocks and ledge', 'Foreground'], label: 'Lake', say: 'Another eight slots, but one step every three ticks. The bands spread from the fall and widen toward you. Slow means heavy.' },
  { show: ['Back wall', 'Sparks', 'Lava falls', 'Lava lake', 'Rocks and ledge', 'Gate', 'Portal', 'Foreground'], label: 'Portal and sparks', say: 'The portal map is a spiral, so shifting its colors turns it. Each spark is a dotted track with one bright slot out of sixteen.' },
  { show: ['Back wall', 'Sparks', 'Lava falls', 'Lava lake', 'Rocks and ledge', 'Gate', 'Portal', 'Runes', 'Foreground'], label: 'Runes', say: 'Twelve slots, one of them white. The light runs around the ring, up the pillars and along the ledge.' },
  { label: 'The still heart', say: 'The traveler does not move at all, and is the darkest shape on the brightest one. That is why you look there first.' },
  { variant: 'Venom', label: 'New ramps, same map', say: 'Only the palette has changed. If you plan colors by role, one index map gives you several worlds.' },
]" />

## Try it

Build a small waterfall with 4 slots on this 24×32 canvas:

1. Add four loud colors and paint the map: 2-pixel bands down each column, neighboring columns one slot apart.
2. Check it. Down any column the order must always be 1, 2, 3, 4, 1.
3. Make four frames and recolor them with the ramp dark, mid, light, mid, moved by one slot per frame.
4. Play it at 8 frames per second. If it climbs, reverse the order of the frames.
5. Add still rocks on both sides, and two frames of foam at the bottom.

<PixelEditor :width="24" :height="32" palette="craft16" id="m16-l02-fall" title="A 4-slot waterfall" animate :fps="8" />

## Common pitfalls

::: warning The ramp has a cliff
If the last color and the first are far apart, a hard line runs through the flow. Add steps back down.
:::

::: warning Bands of equal thickness everywhere
Even stripes look like a barber pole. Vary the width of the strands and bend the bands.
:::

::: warning A shared color starts to flicker
Somewhere else in the picture a rock uses an entry from your block. Cycling entries must belong to the flow alone.
:::

::: warning Too bright all over
If half the ramp is near white there is nothing left to move. Keep the peak to one or two slots.
:::

## Quiz

<Quiz :questions="[
  { q: 'What changes from frame to frame in pure palette cycling?', options: ['The pixels move along the flow', 'Which color each palette entry shows', 'The size of the bands', 'The number of colors'], answer: 1, explain: 'Every pixel keeps its number. Only the colors behind the numbers rotate.' },
  { q: 'Which ramp loops without a hard line?', options: ['dark, mid, light, white', 'white, light, mid, dark', 'dark, white, dark, white', 'dark, mid, light, mid'], answer: 3, explain: 'After the last mid comes dark again, a single step. The others jump somewhere.' },
  { q: 'You want a single light to run along a row of lamps. Which block do you need?', options: ['One bright slot and many dim ones', 'An even ramp from dark to light and back', 'Two slots that alternate', 'A block shared with the river'], answer: 0, explain: 'One peak in a long dim block is seen as one travelling light.' },
  { q: 'The river must flow slowly while the waterfall runs fast. What do you do?', options: ['Paint the river in darker colors', 'Use more colors in the waterfall', 'Give each its own block of palette entries', 'Export at a higher frame rate'], answer: 2, explain: 'Pixels that share a block always move in step. Separate blocks can run on separate clocks.' },
]" />

## Key takeaways

- Paint an **index map** once, then rotate the colors along it.
- A cycling ramp has **no ends**: its last color sits one step from its first.
- **Even ramps flow, single peaks chase.**
- Speed is step rate times band width, and each speed needs its **own block**.
- The map carries the realism: offset strands, bent bands, wider toward the viewer.
