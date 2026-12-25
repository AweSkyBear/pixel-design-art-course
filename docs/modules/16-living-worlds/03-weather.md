# Rain, snow, fog & storms

> After this lesson you can add rain, snow, fog and lightning that have depth, weight and a wind
> direction, and that change the light of the whole scene.

## Why it matters

The first rain most people draw is a set of white lines that slides down over a finished picture. It looks like a scratched
window. Weather is not a filter on top of a scene. It happens **between** the things in it, it lands on them, and it changes their colors.

<PixelScene scene="storm-lighthouse" caption="192 ticks at 12 per second, 16 seconds. Lightning strikes at tick 40, and a weaker flash follows at 136." />

## Rain in depth layers

Split rain into two or three layers and put scenery between them. These are the numbers from the storm:

| Layer | Length | How many | Brightness | Speed | Sits |
| --- | --- | --- | --- | --- | --- |
| Far | 2 px | 260 | Just lighter than the sky | about 3 px per tick | behind the sea and the cliff |
| Middle | 4 px | 90 | One step brighter | about 6 px per tick | in front of the lighthouse |
| Near | 9 px | 16 | Brightest | about 9 px per tick | in front of everything |

Near drops are longer, faster, brighter and **fewer**. That last point is the one people forget. Sixteen near strokes suggest a downpour; sixty would hide the picture.

<div class="pixel-row">
<PixelArt verdict="good" caption="Three depths: many short dim strokes, some medium ones, two long bright ones, all at one angle, with splashes on the ground." :colors="{ a: '#1c1a2e', b: '#2f2d4a', g: '#1f3b2f', k: '#0d0b14', w: '#ffd48a', c: '#4a4a6e', d: '#6f7397', e: '#dfe3ee' }" :rows="[
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'aaaaaaaaaaaaaacaaaaaaaaaaaaaaaca',
  'aaacaaaaaaadaacaaaaaadaaaaaaaaca',
  'aaacaaaaaaadaaaaaaaaadaacaaaaaaa',
  'aaaaadaaaaaadaaacaaaaadaceaaaaaa',
  'aaaaadaaacaadaaacaaaacdaaeaaaaaa',
  'aaaaaadaacaaaaaaaaaaacaaaaeaacaa',
  'acaaaadaaaaaaaaaaacaaaaaaaeaacaa',
  'acaaaaaaaaaaaaaaaacaaaaaaaeaaaaa',
  'aaaaaacaeaaaaaaadaaaaakkkkaeaaaa',
  'aaaaaacaeaaacaaadaaaaakkkkaedaaa',
  'aaaaaaaaaeaacaaaadaakkkkkkkkdaaa',
  'bbbbbbbbbebbbbbbbdbbkkkwwkkkbdbb',
  'bbbbbbbbbebbbbbbbbbbkkkwwkkkbdbb',
  'bbbebebbbbebbbebebbbkkkkkkkkbebe',
  'ggggegggggeggggeggggggggggggggeg',
  'gggggggggggggggggggggggggggggggg',
  'gggggggggggggggggggggggggggggggg',
]" />
<PixelArt verdict="bad" caption="One length, one brightness, even spacing, straight down. This is a fence, not weather." :colors="{ a: '#1c1a2e', b: '#2f2d4a', g: '#1f3b2f', k: '#0d0b14', w: '#ffd48a', c: '#4a4a6e', d: '#6f7397', e: '#dfe3ee' }" :rows="[
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'aeaaeaaeaaeaaeaaeaaeaaeaaeaaeaae',
  'aeaaeaaeaaeaaeaaeaaeaaeaaeaaeaae',
  'aeaaeaaeaaeaaeaaeaaeaaeaaeaaeaae',
  'aeaaeaaeaaeaaeaaeaaeaaeaaeaaeaae',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'aeaaeaaeaaeaaeaaeaaeaaeaaeaaeaae',
  'aeaaeaaeaaeaaeaaeaaeaaeaaeaaeaae',
  'aeaaeaaeaaeaaeaaeaaeaaeaaeaaeaae',
  'aeaaeaaeaaeaaeaaeaaeaaekkeaaeaae',
  'aaaaaaaaaaaaaaaaaaaaaakkkkaaaaaa',
  'aeaaeaaeaaeaaeaaeaaekkekkekkeaae',
  'bebbebbebbebbebbebbekkewwekkebbe',
  'bebbebbebbebbebbebbekkewwekkebbe',
  'bebbebbebbebbebbebbekkekkekkebbe',
  'gggggggggggggggggggggggggggggggg',
  'gggggggggggggggggggggggggggggggg',
  'gggggggggggggggggggggggggggggggg',
]" />
</div>

**One wind angle for all layers.** The strokes here move 2 pixels right for every 5 down. Write the angle down and use
it for the strokes *and* for their path: a drop always travels along its own length. Everything else in the scene must agree, from
flags to spray.

**Splashes** tell you where the ground is. Three drawings of 2 ticks each will do: one pixel, two pixels thrown up and apart, two
fainter ones farther out. Put them only on surfaces that face up, such as the clifftop and the cottage roof. Rain that lands on nothing falls through
the world.

To paint a rain loop by hand, draw one tile of scattered strokes that repeats at its edges, as in
[seamless tiles](/modules/10-tiles/02-seamless-tiles). Move it along the wind angle until it is back in place. In a 32-pixel-tall tile, a step of 4
pixels down per frame gives an 8-frame loop, if the sideways travel also adds up to a whole tile width.

## Lightning relights the scene

The bolt itself is on screen for only 5 ticks. What sells it is the picture around it: for a moment, all the light comes from somewhere else.

<PixelAnim title="A lightning score" caption="Four drawings, six keys: dark 8, flash 2, dark 2, flash 3, strong afterglow 5, faint afterglow 9." :fps="12" :colors="{ a: '#1c1a2e', n: '#2f2d4a', m: '#6f7397', l: '#a3aac4', w: '#f4f1e8', k: '#0d0b14' }" :frames="[
  { hold: 8, rows: [
    'aaaaaaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaakkkkaa',
    'aaaaaaaaaaaaaakkkkaa',
    'aaaaaaaaaaaaaakkkkaa',
    'aakkkkkkkkaaaakkkkaa',
    'kkkkkkkkkkkkaakkkkaa',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'mmmmmmmmmwmmmmmmmmmm',
    'mmmmmmmmmwmmmmmmmmmm',
    'mmmmmmmmmmwmmmmmmmmm',
    'mmmmmmmmmmmwmmmmmmmm',
    'llllllllllwlllllllll',
    'lllllllllwllllllllll',
    'lllllllllwllllwkkkll',
    'llllllllllwlllwkkkll',
    'lllllllllllwllwkkkll',
    'llwwwwwwwwlwllwkkkll',
    'wwkkkkkkkkwwllwkkkll',
    'kkkkkkkkkkkkwwwwwwww',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 2, rows: [
    'aaaaaaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaakkkkaa',
    'aaaaaaaaaaaaaakkkkaa',
    'aaaaaaaaaaaaaakkkkaa',
    'aakkkkkkkkaaaakkkkaa',
    'kkkkkkkkkkkkaakkkkaa',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 3, rows: [
    'mmmmmmmmmwmmmmmmmmmm',
    'mmmmmmmmmwmmmmmmmmmm',
    'mmmmmmmmmmwmmmmmmmmm',
    'mmmmmmmmmmmwmmmmmmmm',
    'llllllllllwlllllllll',
    'lllllllllwllllllllll',
    'lllllllllwllllwkkkll',
    'llllllllllwlllwkkkll',
    'lllllllllllwllwkkkll',
    'llwwwwwwwwlwllwkkkll',
    'wwkkkkkkkkwwllwkkkll',
    'kkkkkkkkkkkkwwwwwwww',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 5, rows: [
    'nnnnnnnnnnnnnnnnnnnn',
    'nnnnnnnnnnnnnnnnnnnn',
    'nnnnnnnnnnnnnnnnnnnn',
    'nnnnnnnnnnnnnnnnnnnn',
    'mmmmmmmmmmmmmmmmmmmm',
    'mmmmmmmmmmmmmmmmmmmm',
    'mmmmmmmmmmmmmmwkkkmm',
    'mmmmmmmmmmmmmmwkkkmm',
    'mmmmmmmmmmmmmmwkkkmm',
    'mmwwwwwwwwmmmmwkkkmm',
    'wwkkkkkkkkwwmmwkkkmm',
    'kkkkkkkkkkkkwwwwwwww',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
  { hold: 9, rows: [
    'aaaaaaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaaaaaa',
    'aaaaaaaaaaaaaaaaaaaa',
    'nnnnnnnnnnnnnnnnnnnn',
    'nnnnnnnnnnnnnnnnnnnn',
    'nnnnnnnnnnnnnnnkkknn',
    'nnnnnnnnnnnnnnnkkknn',
    'nnnnnnnnnnnnnnnkkknn',
    'nnnnnnnnnnnnnnnkkknn',
    'nnkkkkkkkknnnnnkkknn',
    'kkkkkkkkkkkknnnnnnnn',
    'kkkkkkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkkkkkk',
  ] },
]" />

The full score at the lighthouse:

| Ticks | Length | What you see |
| --- | --- | --- |
| 40–41 | 2 | **Flash.** Bolt, sky pale violet, land nearly black with white edges |
| 42–43 | 2 | Almost dark again |
| 44–46 | 3 | **Second flash**, the same drawing |
| 47–51 | 5 | Strong **afterglow**: sky and wave crests stay violet |
| 52–60 | 9 | Faint afterglow, only the horizon and the edges |

Notice the shape: instant on, a stutter, then a slow fade in two steps. The two-tick gap makes it crackle. The afterglow gets the longest
hold, because that is when the viewer finally sees what the flash showed.

You do not repaint the scene for this. Give it a second **palette by role**, as in
[Atmosphere & mood](/modules/12-scenes/04-atmosphere-mood). In the flash palette the sky becomes the light, the ground
becomes a silhouette, and only the edges facing the bolt turn white. Flat grey-white everywhere is the usual mistake: a flash
needs **more** contrast than the normal picture. The second strike at tick 136 is farther away, so it has no bolt and no white, just 2 ticks of strong glow and 6 of faint glow.

::: warning Flashing light can hurt
Strobing pictures can trigger seizures in some people. Keep it well under three flashes in any second, avoid full-screen white, and give games a
switch that turns flashes off.
:::

## Wind, waves and a beam

A storm is also about weight. Every 64 ticks a swell reaches the rock and breaks:

- the spray shoots up in about **12 ticks**, fast at first and slowing toward the top,
- it breaks into separate drops while it falls, and is gone after about 40,
- then thin streaks run back down the stone for another moment.

Fast up, slow at the top, ragged on the way down. Use the same timing for any splash, and scale the number of ticks with the size: a big wave
is slow.

The **lighthouse beam** makes one turn in 96 ticks. Seen from the side it does not rotate like a clock hand. It grows long to one side, shrinks, flares as it
points at you, and grows to the other side. Inside the beam, raindrops turn bright yellow. That tiny touch ties light and weather together: light is visible because
something is in its way.

## Snow is slow and quiet

<PixelScene scene="lantern-snow" caption="A loop of 240 ticks, 20 seconds. Watch the snow on the lantern, and what happens to the footprints." />

Snow uses the same depth recipe with a different temper. The far flakes are single dim pixels that need the whole 240 ticks to
fall once. The middle ones fall two to three times as fast, and just 13 near flakes, 2×2 pixels each, about five times as fast. All of them **sway** sideways while they fall, the near ones most. Rain
is a straight line; snow is a lazy S.

Three details make this street feel cold and calm:

- **The light is warm, the snow is blue.** Flakes near the lamp turn gold. The ground is blue except for the pool of lamplight and three patches under the windows.
- **Snow lies on things.** Roofs, sills, awning, umbrella and lantern each carry a pale line on top with a darker blue line below it. Two pixels of thickness is a lot of snow.
- **Very little moves.** One walker, a cat's tail, a shop sign that swings 1 pixel.

### Accumulation inside a loop

Snow piles up, but a loop has to end where it began. So let something **take the snow away**:

- The load on the lantern grows by 1 pixel every 50 ticks, up to 4. At tick 196 it slides off, falls for 14 ticks and bursts. The post shivers. The reset becomes the best moment of the loop.
- Footprints run the other way. A fresh print is dark and 3 pixels long, after 45 ticks it is smaller and flat, after 90 a single pixel, and after 130 it has gone.

## Fog banks

Fog is a layer of color, not a blur. With solid pixels you have two good tools: a **dithered** band, or a flat shape that shifts every color
beneath it one step toward the fog color. Keep these in mind:

- It lies low, in valleys and on water, with a flat base and a soft, wavy top.
- Use two banks at different speeds. In the harbor of the [next lesson](/modules/16-living-worlds/04-day-night) one crosses the picture once per loop and the other twice.
- Let it pass **behind** near objects and in front of far ones. Fog that covers everything equally is just low contrast.

## ▶ Walkthrough

<PixelScene scene="storm-lighthouse" title="Building a storm" :steps="[
  { show: ['Sky', 'Clouds'], label: 'A dark ceiling', say: 'Three decks of cloud with round bellies, the lowest one darkest. The sky stays palest at the horizon.' },
  { show: ['Sky', 'Clouds', 'Far sea', 'Cliff', 'Lighthouse', 'Near sea'], label: 'Sea and rock', say: 'Five swells from far to near. The near ones are taller and need 64 ticks from crest to crest, the far ones only 48.' },
  { show: ['Sky', 'Clouds', 'Beam', 'Far sea', 'Cliff', 'Lighthouse', 'Near sea'], label: 'The beam', say: 'One turn takes 96 ticks. The beam is long when it points sideways and becomes a flare when it points at you.' },
  { show: ['Sky', 'Clouds', 'Beam', 'Far rain', 'Far sea', 'Cliff', 'Lighthouse', 'Mid rain', 'Splashes', 'Near sea', 'Near rain'], label: 'Rain in three depths', say: 'Far rain falls behind the cliff, middle rain in front of it, and sixteen long strokes near you. All share one angle.' },
  { show: ['Sky', 'Clouds', 'Beam', 'Far rain', 'Far sea', 'Cliff', 'Lighthouse', 'Mid rain', 'Splashes', 'Near sea', 'Breaker', 'Near rain'], label: 'The breaker', say: 'Every 64 ticks a wave hits the rock. Spray shoots up fast, slows down at the top and falls apart.' },
  { tick: 45, label: 'Flash, frozen', say: 'The flash is a second palette. The sky becomes the light, the land becomes a silhouette, and only edges facing the bolt are white.' },
  { tick: 49, label: 'Afterglow, frozen', say: 'A few ticks later the bolt is gone, but the violet light stays in the sky and on the crests. This is the frame people remember.' },
]" />

## Try it

Make a 24-frame storm on a 64×40 canvas:

1. Paint a still with a dark sky, a black hill and a hut with one lit window.
2. Far rain: 2-pixel strokes, dim. Move them 4 pixels per frame along your wind angle.
3. Near rain: three or four 6-pixel strokes, bright, 8 pixels per frame.
4. Two splashes on the ground, 3 drawings each.
5. Frames 13 to 24, lightning: flash 1, dark 1, flash 2, strong afterglow 3, faint afterglow 5. Recolor the frames with the fill tool.

<PixelEditor :width="64" :height="40" palette="dusk24" id="m16-l03-storm" title="A small storm (24 frames)" animate :fps="12" />

## Common pitfalls

::: warning Rain that hides the scene
Bright strokes everywhere kill the focal point. Make most of the rain nearly the color of the sky.
:::

::: warning Drops that travel off their own angle
Slanted strokes that move straight down look like falling sticks. Move them along the slant.
:::

::: warning Lightning without a memory
A single white frame is a glitch. The afterglow, held longer than the flash, makes it weather.
:::

::: warning Snow falling like rain
If flakes fall straight and fast, they are hail. Slow them down and let them sway.
:::

## Quiz

<Quiz :questions="[
  { q: 'How should near raindrops differ from far ones?', options: ['Shorter, dimmer and more of them', 'Longer, brighter, faster and fewer', 'The same, only blue', 'They should fall at a different angle'], answer: 1, explain: 'Closeness makes things larger, quicker and clearer, and a few are enough.' },
  { q: 'Which part of a lightning strike should be held longest?', options: ['The bolt', 'The dark gap', 'The first flash', 'The fading afterglow'], answer: 3, explain: 'At the lighthouse the flashes last 2 and 3 ticks, the afterglow 14.' },
  { q: 'How can snow pile up in a loop that must return to its start?', options: ['Something removes it, for example a load that slides off', 'It cannot, so leave it out', 'Cut hard from deep snow to none', 'Play the loop backward'], answer: 0, explain: 'A natural reset hides the seam and even becomes a small event.' },
  { q: 'What is the best way to show the light of a flash?', options: ['Cover the picture with white', 'Raise the brightness of every color equally', 'Swap to a palette with a bright sky, dark land and white edges', 'Draw a bigger bolt'], answer: 2, explain: 'New light means new roles: what is lit, what is in silhouette, and which edges catch it.' },
]" />

## Key takeaways

- Rain needs **depth layers** with scenery between them, and near drops are few.
- **One wind angle** for strokes, paths, flags and spray.
- Lightning is a **palette swap with a score**: flash, gap, flash, long afterglow.
- Snow **sways** and lies on things; hide the reset by letting the load fall.
- Fog is a low, flat color shift in **two banks** at different speeds.
