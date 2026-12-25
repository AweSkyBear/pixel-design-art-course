# Night cities & glowing interiors

> After this lesson you can paint a night street that glows without blur, reflect it in wet ground,
> and light a room with a fire so well that people want to move in.

## Why it matters

Night scenes are the most loved pictures in pixel art, and the reason is simple: in the dark, **you** decide
what is visible. A lamp is a spotlight. Everything outside its circle can stay two flat shapes.

The trap is to paint everything first and then add glow. It works the other way round. First comes the
darkness, then a few lights, and then only as much detail as those lights would really show.

<PixelScene scene="neon-rain" caption="Noodle stall in the rain. Hide Wet street to see how much of the picture is reflection, then try the other palettes." />

## A skyline has rhythm

Distant buildings are rectangles. What makes them a city is the rhythm of the windows.

<div class="pixel-row">
<PixelArt verdict="good" caption="A strict grid. One whole floor is lit, most windows are dark, a few single ones glow." :colors="{ s: '#3a2660', b: '#1e1a40', e: '#2a2150', d: '#2a2150', y: '#ffb04f' }" :rows="['ssssssssssssssssssssssss',
  'ssssssssssssssssssssssss',
  'ssebbbbbbbbbbbbbbbbbbbss',
  'ssebbbbbbbbbbbbbbbbbbbss',
  'sseddbbddbbyybbyybbddbss',
  'ssebbbbbbbbbbbbbbbbbbbss',
  'ssebbbbbbbbbbbbbbbbbbbss',
  'sseddbbddbbddbbddbbddbss',
  'ssebbbbbbbbbbbbbbbbbbbss',
  'ssebbbbbbbbbbbbbbbbbbbss',
  'sseyybbyybbyybbyybbyybss',
  'ssebbbbbbbbbbbbbbbbbbbss',
  'ssebbbbbbbbbbbbbbbbbbbss',
  'sseddbbyybbddbbddbbddbss',
  'ssebbbbbbbbbbbbbbbbbbbss',
  'ssebbbbbbbbbbbbbbbbbbbss',
  'sseddbbddbbddbbddbbyybss',
  'ssebbbbbbbbbbbbbbbbbbbss',
  'ssebbbbbbbbbbbbbbbbbbbss',
  'sseddbbddbbyybbddbbddbss',
  'ssebbbbbbbbbbbbbbbbbbbss',
  'ssebbbbbbbbbbbbbbbbbbbss',
  'ssebbbbbbbbbbbbbbbbbbbss',
  'ssebbbbbbbbbbbbbbbbbbbss']" />
<PixelArt verdict="bad" caption="Lit pixels scattered at random. There is no grid, so it reads as stars or noise." :colors="{ s: '#3a2660', b: '#1e1a40', d: '#2a2150', y: '#ffb04f' }" :rows="['ssssssssssssssssssssssss',
  'ssssssssssssssssssssssss',
  'ssyybddbybbbbybbbydybbss',
  'ssbbbdbdbbdbbbbbbbybybss',
  'ssybdbyybbbbdbybbbbybbss',
  'ssbbbbdbdyybbbbbybbbbbss',
  'ssybbybbbybbbdbbybybddss',
  'ssbbbbbbbbybyybdbbdybyss',
  'ssbbbbbbbbbbbbbdbybbbyss',
  'ssbydybbbdybbdbdbbydbbss',
  'ssbbybbbdbbbbbbdbdbybdss',
  'ssyydbbbbybbbbbbybbbdbss',
  'ssbbbybbybbbbbydbbbybbss',
  'ssbbdbbyybbbybybbbyybbss',
  'ssbbbbbbbbdbbbybbybbybss',
  'ssbybbbbbydbbbbbbbybyyss',
  'ssbbybybddbbybydbbbbybss',
  'ssyydbdybyybbyybybybyyss',
  'ssbbybdbbbybybyybbbdbyss',
  'ssbbyybybbdbbbbbdbybbbss',
  'ssbbbbbybbybyybbbbybbyss',
  'ssbybdbbybbbbbbbbydybbss',
  'ssbbbbbbbbbbbybybbbbbbss',
  'ssybbbbbbbbbybbbbyybbdss']" />
</div>

- The **grid is strict**: equal spacing in both directions, and one spacing for each building.
- The **light is irregular**. About a quarter of the windows are lit. Offices light whole floors, homes light single
  windows.
- **Far windows are 1×1**, middle ones are 2×1, and only the nearest get a frame and a person.
- Use two window colors at most, warm and cool, both much dimmer than your main lights.
- **Three planes** are enough. At night the far plane is the lightest, because the haze above the city glows.
  The near buildings are the darkest.

The sky follows the same logic. A city sky is lightest at the bottom, where the streets light the clouds.

## Neon without blur

You cannot blur. You do not need to. Neon needs three parts:

<div class="pixel-row">
<PixelArt verdict="good" caption="A clean one-pixel tube, then two flat steps of tinted wall. You can still see the bricks." :colors="{ b: '#17162e', e: '#0d0c1e', n: '#ff4f9a', g: '#5a1f58', h: '#2e1a40' }" :rows="['bbbbbbhhhhhhhhhhhhbbbbbb',
  'bbbbbhhhhhhhhhhhhhhbbbbb',
  'bbbbhhhhgggggggghhhhbbbb',
  'bbbhhhhgggggggggghhhhbbb',
  'eeeeeegggnnnnnngggeeeeee',
  'bbhhhgggnnggggnnggghhhbb',
  'bbhhgggnggggggggnggghhbb',
  'bhhhggnngggggggggggghhhb',
  'bhhhggnggggggggggggghhhb',
  'eeeeggngggggggggggggeeee',
  'bhhhggnggggggggggggghhhb',
  'bhhhggnggggggggggngghhhb',
  'bhhhggnnggggggggnngghhhb',
  'bbhhgggnggggggggnggghhbb',
  'eeeeegggnnggggnngggeeeee',
  'bbhhhhgggnnnnnnggghhhhbb',
  'bbbhhhhgggggggggghhhhbbb',
  'bbbbhhhhgggggggghhhhbbbb',
  'bbbbbhhhhhhhhhhhhhhbbbbb',
  'eeeeeeeeeeeeeeeeeeeeeeee']" />
<PixelArt verdict="bad" caption="A white tube in a cloud of dithered pink. The sign loses its shape and the wall gets dirty." :colors="{ b: '#17162e', e: '#0d0c1e', n: '#ff4f9a', W: '#ffffff' }" :rows="['bbbbbbbbbbbbbbbbbbbbbbbb',
  'bbbbbbbbbnbbbnbbbbbbbbbb',
  'bbbbbbnbnbnbnbnbnbbbbbbb',
  'bbbbbbbnbnbnbnbnbbbbbbbb',
  'eeeenenenWWWWWWeneneeeee',
  'bbbbbnbnWWbnbnWWbnbbbbbb',
  'bbbbnbnWnbnnnbnnWbnbnbbb',
  'bbbnbnWWbnbnbbbnbnbnbbbb',
  'bbbbnnWbnbnbnbnbnnnbnbbb',
  'eeeeenWneneeeneneneeeeee',
  'bbbbnbWnnbnbbbnnnbnbnbbb',
  'bbbnbnWnbbbnbbbnbWbnbbbb',
  'bbbbnnWWnnnbnbnbWWnbnbbb',
  'bbbbbnbWbnbnbnbnWnbbbbbb',
  'eeeenennWWnnneWWneneeeee',
  'bbbbbbbnbWWWWWWnbbbnbbbb',
  'bbbbbbnbnnnbnnnbnbnbbbbb',
  'bbbbbbbbbnbbbnbbbnbbbbbb',
  'bbbbbbbbnbnbnbnbbbbbbbbb',
  'eeeeeeeeeeeeeeeeeeeeeeee']" />
</div>

1. **The tube.** A clean line, one pixel wide, in the most saturated color. White is not necessary. Leave
   small gaps where a real glass tube would end.
2. **The glow.** Move the colors of the wall toward the neon color: one stronger step near the sign, one weaker
   step farther out. The edge between the steps is a little ragged. The wall keeps its texture.
3. **The unlit version.** Same shape in a dark, dull color. You need it for the flicker.

**Flicker timing** decides whether a sign feels alive or broken. Ours stays on for 78 ticks, drops out for 2,
returns for 3, drops out for 3 and stays on for another 34. That makes one stutter in ten seconds. Each sign starts at a
different point of that pattern. The waves under the fish are a separate three-part chase, 5 ticks for each part.

## The wet street

Rain gives you a second picture for free. The rules of [reflections](/modules/15-sceneries/04-water-reflections)
apply, with three changes:

- **Only light survives.** Dark walls vanish into dark asphalt. Keep the reflections of lamps, signs, windows and
  the bright stall, and drop the rest.
- **Streaks.** Rough wet ground pulls every light into a long vertical streak toward the viewer. Cut it with
  dark rows, and let it get narrower and more broken with distance.
- **Puddles and asphalt.** In puddles the mirror is clear. Between them you see dark grain with a hint of color.

Put the streaks **directly below** their lamps. The colors can overlap, but two streaks of equal strength next
to each other become a muddle, so let one of them lead.

**Rain** itself comes in two depths. Far drops are 3 pixels long, dim and fall in 24 ticks. Near drops are 7 pixels
long, bright and need only 16. All of them share one angle. On the ground, each splash has three
drawings held for two ticks each: a dot, a small ring and a wider broken ring.

## Warm against cool

Both scenes of this lesson run on the same engine: one warm island in a cool sea.

| | Neon street | Library |
| --- | --- | --- |
| Large cool area | violet and blue walls, sky | window, snow, moonlight on the floor |
| Small warm area | the stall | the fire and its circle of light |
| Dark link between them | asphalt | wood in the corners |
| Accent that crosses over | red umbrella on the cold side | black cat against the blue window |

If warm and cool have equal area, they fight. Give one of them at least two thirds. And let one element cross
the border: a red umbrella in the blue part, or a strip of blue moonlight on the brown floor. That ties the
halves together.

## Light pools indoors

<PixelScene scene="hearth-library" caption="Library by the fire. Hide Dark and Firelight, and look at the plain room underneath." />

An interior is painted in four passes.

1. **The room in quiet middle colors.** Walls, shelves, floorboards, furniture. No shadows and no glow. It looks
   dull, and that is correct.
2. **Darkness.** Everything far from the lights drops by one step, then by two. The corners almost disappear.
3. **Light.** Around the fire three rings of warm tint, strongest in the middle. Wood turns orange, stone turns
   brown, the red rug starts to burn. The rings are ellipses, because the floor lies flat.
4. **Lit edges by hand.** Things that stand close to the fire get a bright edge on the side that faces it. The armchair
   has a warm left edge and a teal shadow side.

The second light is the cold window. Its patch on the floor is a **slanted grid**: the shape of the panes, sheared
away from the window, with the shadow of the frame in between. It lies far from the fire, so the two lights
do not cancel each other.

### Making the fire flicker

Do not animate brightness smoothly. Draw three states of the room light, small, medium and large, and hold each
for an uneven number of ticks. Ours change after 2 to 9 ticks. The border of the glow moves by only two or
three pixels from state to state. More than that, and the room starts to pump.

The flame has five steps, from dark red at the edge to almost white at the bottom. Tongues rise and lean, and a
few sparks leave the tip. [Fire, water & magic](/modules/11-effects-ui/02-fire-water-magic) shows how to draw one.
The room light and the flame share the same rhythm, so a tall flame means a wide glow.

### Small life

Quiet rooms need small, slow events. The cat's tail changes position every 16 to 36 ticks, with a quick in-between
drawing of 5 ticks. An ear flicks twice in 20 seconds. Steam curls from the cup, and snow falls behind the glass.
A viewer who looks for ten seconds should discover something new.

::: tip 🖌️ Studio tip
Keep the darkness and the light as two separate layers above the finished room. Then you can change the time of day,
or blow out the fire, without repainting a single book.
:::

## ▶ Walkthrough

<PixelScene scene="hearth-library" title="Lighting a room" :steps="[
  { show: ['Room', 'Window', 'Bookshelves', 'Fireplace', 'Rug'], label: 'The plain room', say: 'Everything is there, in middle values, evenly lit. It looks like a furniture catalog. Good. The light has something to work on.' },
  { show: ['Room', 'Window', 'Bookshelves', 'Fireplace', 'Rug', 'Dark'], label: 'Add the darkness', say: 'Whatever is far from the two light sources sinks one or two steps. The window lays a slanted cold patch on the floor.' },
  { show: ['Room', 'Window', 'Bookshelves', 'Fireplace', 'Rug', 'Dark', 'Firelight'], label: 'Add the glow', say: 'Three rings of warm tint around the fireplace. The materials stay visible. Only their color moves.' },
  { show: ['Room', 'Window', 'Bookshelves', 'Fireplace', 'Rug', 'Dark', 'Firelight', 'Armchair and tea', 'Fire'], label: 'Fire and lit edges', say: 'Now the source itself, five steps from red to white. The armchair is painted by hand: a warm edge toward the fire, teal in the shade.' },
  { show: ['Room', 'Window', 'Bookshelves', 'Fireplace', 'Rug', 'Dark', 'Firelight', 'Armchair and tea', 'Fire', 'Cat', 'Tea and dust'], label: 'Small life', say: 'A black cat in front of the coldest, lightest part of the room. It is the second focal point, and its tail keeps its own slow time.' },
  { label: 'Frame', say: 'A desk edge, an inkwell and a hanging plant, nearly black. We are guests in a quiet corner.' },
  { grey: true, label: 'Value check', say: 'In grey the fire is the lightest spot and the window comes second. The rest stays in the dark half.' },
  { variant: 'Witching hour', label: 'Change the fuel', say: 'A green fire and violet walls. No pixel has moved, but a different person lives here now.' },
]" />

## Try it

On 64×36, paint a room corner at night in four passes: the plain room, darkness, one warm light and lit edges. Use one
light source only. A candle on a table is enough.

<PixelEditor :width="64" :height="36" palette="dusk24" id="m15-l05-room" title="One room, one light" />

## Common pitfalls

::: warning Too many lights
Five equal neon signs cancel each other. Choose one star, two supporting lights and make the rest dim.
:::

::: warning Night painted in black
Pure black walls have no room for shadow. Use dark blue, violet or brown, and save the near-black for the frame.
:::

::: warning Glow on top of the lamp
If the glow covers the sign, the shape is lost. The tube or flame is always drawn last.
:::

::: warning Steady blinking
On, off, on, off in equal steps looks like a warning light. Long holds and short stutters look like electricity or fire.
:::

## Quiz

<Quiz :questions="[
  { q: 'How do you make a far building read as a building at night?', options: ['Windows on a strict grid with irregular lighting', 'Randomly scattered light pixels', 'A bright outline', 'Every window lit'], answer: 0, explain: 'The grid says architecture. The irregular lighting says people live there.' },
  { q: 'What happens to a dark wall in the reflection of a wet street?', options: ['It becomes brighter', 'It is mirrored in full detail', 'It turns blue', 'It almost disappears, because only bright things reflect clearly'], answer: 3, explain: 'Dark on dark has no contrast. Keep the lights and drop the rest.' },
  { q: 'In which order do you light an interior?', options: ['Light, darkness, room', 'Plain room, darkness, light, lit edges', 'Lit edges, room, light', 'Room and light together'], answer: 1, explain: 'With an evenly lit room as the base you can add and change both layers freely.' },
  { q: 'What makes firelight flicker believably?', options: ['A smooth fade up and down', 'Equal steps of 4 ticks', 'A few states held for uneven times, with the glow border moving slightly', 'Random white pixels'], answer: 2, explain: 'Uneven holds feel alive, and a border that moves by two or three pixels keeps the room calm.' },
]" />

## Key takeaways

- Start with **darkness** and spend detail only where light would show it.
- Windows: **strict grid, irregular light**. Neon: **clean tube, two flat steps of glow**, an unlit version.
- Wet streets keep **only the lights**, as long broken streaks directly below their source.
- Give **warm or cool two thirds** of the picture and let one accent cross the border.
- Light a room in passes: **plain, dark, glow, lit edges**.
- Flicker with **held states of uneven length**, not with smooth fades.
