# Keyframes, in-betweens & onion skinning

> After this lesson you can plan an animation from key poses, add breakdowns and in-betweens in the
> right order, and use onion skinning in Aseprite, LibreSprite, Pixelorama or the course editor to
> keep motion smooth and on its arc.

## Why it matters

Most beginners animate **straight ahead**: draw frame 1, then frame 2, then frame 3, and hope it
ends up somewhere good. Sometimes it does. More often the character slowly drifts, grows, shrinks,
or arrives at the end of the loop in a completely different place from where it started, and the
loop pops.

Professional animators usually work **pose to pose** instead: draw the most important poses first,
then fill in the drawings between them. It is like planning a road trip by choosing the cities
first and the roads second. Combined with **onion skinning**, which lets you see neighboring frames
as faint ghosts while you draw, it is the most reliable way to make animation that feels
controlled.

## Keys, breakdowns and in-betweens

Every drawing in an animation has a role:

| Drawing | Role | Example (a pendulum) |
| --- | --- | --- |
| **Key** (keyframe, extreme) | The storytelling poses: start, end, the extremes of a motion | Far left, far right |
| **Breakdown** | The pose halfway between two keys that decides *how* you get there: the path, the arc, the overlap | Hanging straight down at the bottom |
| **In-between** (tween) | Drawings that fill the gaps smoothly, following the spacing | Positions between the bottom and each extreme |

Draw them in that order. Keys first, because if the keys are wrong, nothing else matters. Then
breakdowns, because they shape the motion: a pendulum's breakdown hangs **lower** than its keys,
which forces the motion onto an arc. A straight line between the keys would have been a robotic
slide. In-betweens come last and are the most mechanical part of the job.

::: tip 🎮 In real games
In pixel art, in-betweens are expensive: every one is hand-placed pixels. So game sprites often have
strong keys, maybe one breakdown, and very few in-betweens, held for one tick each. A three- or
four-frame attack is often just key, breakdown (or smear), key.
:::

## Spacing the in-betweens

The position of the in-betweens decides the **speed** (see
[Frames, timing & frame rate](/modules/08-animation/01-frames-timing)). For a pendulum, a swing or
a bounce, the motion slows down near the extremes and is fastest in the middle. So the in-betweens
go **closer to the keys** and leave a big gap around the bottom.

<div class="pixel-row">
<PixelAnim title="Do: in-betweens near the keys" caption="The pendulum lingers at each end and whips through the bottom. Feels like gravity." :fps="10" :colors="{ k: '#1a1423', u: '#6b4e71', o: '#f08a4b', r: '#c83f49', d: '#7a2e3a' }" :frames="[
    { rows: ['.......k.......', '......u........', '.....u.........', '...uu..........', 'orr............', 'rrr............', 'rrd............', '...............', '...............', '...............'], hold: 2 },
    { rows: ['.......k.......', '......u........', '.....u.........', '.....u.........', '....u..........', '.orr...........', '.rrr...........', '.rrd...........', '...............', '...............'], hold: 1 },
    { rows: ['.......k.......', '.......u.......', '.......u.......', '.......u.......', '.......u.......', '.......u.......', '.......u.......', '......orr......', '......rrr......', '......rrd......'], hold: 1 },
    { rows: ['.......k.......', '........u......', '.........u.....', '..........u....', '..........u....', '...........orr.', '...........rrr.', '...........rrd.', '...............', '...............'], hold: 1 },
    { rows: ['.......k.......', '........u......', '.........u.....', '..........uu...', '............orr', '............rrr', '............rrd', '...............', '...............', '...............'], hold: 2 },
    { rows: ['.......k.......', '........u......', '.........u.....', '..........u....', '..........u....', '...........orr.', '...........rrr.', '...........rrd.', '...............', '...............'], hold: 1 },
    { rows: ['.......k.......', '.......u.......', '.......u.......', '.......u.......', '.......u.......', '.......u.......', '.......u.......', '......orr......', '......rrr......', '......rrd......'], hold: 1 },
    { rows: ['.......k.......', '......u........', '.....u.........', '.....u.........', '....u..........', '.orr...........', '.rrr...........', '.rrd...........', '...............', '...............'], hold: 1 },
  ]" />
<PixelAnim title="Avoid: evenly spaced" caption="Same keys and timing, but the in-betweens sit halfway. It ticks like a windshield wiper." :fps="10" :colors="{ k: '#1a1423', u: '#6b4e71', o: '#f08a4b', r: '#c83f49', d: '#7a2e3a' }" :frames="[
    { rows: ['.......k.......', '......u........', '.....u.........', '...uu..........', 'orr............', 'rrr............', 'rrd............', '...............', '...............', '...............'], hold: 2 },
    { rows: ['.......k.......', '.......u.......', '......u........', '......u........', '.....u.........', '.....u.........', '...orr.........', '...rrr.........', '...rrd.........', '...............'], hold: 1 },
    { rows: ['.......k.......', '.......u.......', '.......u.......', '.......u.......', '.......u.......', '.......u.......', '.......u.......', '......orr......', '......rrr......', '......rrd......'], hold: 1 },
    { rows: ['.......k.......', '.......u.......', '........u......', '........u......', '.........u.....', '.........u.....', '.........orr...', '.........rrr...', '.........rrd...', '...............'], hold: 1 },
    { rows: ['.......k.......', '........u......', '.........u.....', '..........uu...', '............orr', '............rrr', '............rrd', '...............', '...............', '...............'], hold: 2 },
    { rows: ['.......k.......', '.......u.......', '........u......', '........u......', '.........u.....', '.........u.....', '.........orr...', '.........rrr...', '.........rrd...', '...............'], hold: 1 },
    { rows: ['.......k.......', '.......u.......', '.......u.......', '.......u.......', '.......u.......', '.......u.......', '.......u.......', '......orr......', '......rrr......', '......rrd......'], hold: 1 },
    { rows: ['.......k.......', '.......u.......', '......u........', '......u........', '.....u.........', '.....u.........', '...orr.........', '...rrr.........', '...rrd.........', '...............'], hold: 1 },
  ]" />
</div>

Tick **Onion skin** under each animation: the ghosts show the spacing directly. Bunched ghosts mean
slow; spread-out ghosts mean fast.

## Onion skinning

**Onion skinning** shows the previous (and often the next) frames as faint, semi-transparent ghosts
behind the frame you are drawing. The name comes from the thin, see-through onion-skin paper that
traditional animators used to stack drawings on a light table.

What onion skin is for:

- **Placing in-betweens**: draw the new frame between the ghosts of the two neighbors.
- **Checking arcs**: several ghosts at once reveal the path; it should be a smooth curve.
- **Catching drift and boiling**: parts that should stay still (feet, a held item) must line up
  exactly with their ghosts.
- **Checking volume**: a squash or stretch should look like it holds the same amount of "stuff" as
  the ghost.

Many tools tint past frames one color (often red) and future frames another (often blue or green),
so you can tell which way the motion is going.

### Onion skinning in your tools

| Tool | How to turn it on | Useful settings |
| --- | --- | --- |
| **Aseprite** | The onion skin button in the timeline toolbar | Number of previous/next frames, opacity, red/blue tint, "loop tag" so the last frame ghosts the first |
| **LibreSprite** | Same as Aseprite (it is based on an older version of it): the onion skin button in the timeline | Previous/next count and opacity in the onion skin options |
| **Pixelorama** | The onion skinning button in the animation timeline | Past and future frame counts, blue/red tint, opacity |
| **Course editor** (`PixelEditor` with `animate`) | The **Onion skin** checkbox under the canvas | Shows the previous frame as a faint ghost |
| **Course animations** (`PixelAnim`) | The **Onion skin** checkbox under any animation | Shows the previous frame while it plays or while stepping |

::: tip 🖌️ Studio tip
Use **one or two** ghost frames, not five. Too many ghosts turn into a fog where you cannot tell
which line belongs to which frame. Turn onion skin off now and then to judge the frame on its own:
each drawing should still be a clean, readable pose.
:::

## A pose-to-pose workflow, step by step

1. **Thumbnail the motion.** Scribble the keys small, or describe them in words: "crouch, jump,
   peak, land".
2. **Draw the keys** on separate frames. Play them alone with long holds ("pose test"). If the
   keys tell the story, you are on the right track.
3. **Add breakdowns** with onion skin on. Ask: what path does this take? Where is the arc? What part
   leads and what follows?
4. **Time it.** Before drawing in-betweens, set holds on the keys and breakdowns and play. Often you
   need fewer in-betweens than you thought.
5. **Add in-betweens** only where the motion pops. Space them by speed: close near slow parts,
   wide in fast parts.
6. **Polish**: fix boiling pixels, check the loop seam, add secondary motion (hair, cloth,
   antennae) last.

::: warning Straight ahead is not wrong
For chaotic, organic things (fire, smoke, splashes, a flapping flag) drawing straight ahead,
frame after frame, gives lively, unpredictable results. Many animators combine both: pose to pose
for the body, straight ahead for the effects.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Keys, a breakdown and in-betweens with onion skin"
  :colors="{ k: '#1a1423', u: '#6b4e71', o: '#f08a4b', r: '#c83f49', d: '#7a2e3a', l: '#a8a0b8' }"
  :steps="[
    { label: 'Key A: left extreme', rows: ['.......k.......', '......u........', '.....u.........', '...uu..........', 'orr............', 'rrr............', 'rrd............', '...............', '...............', '...............'], say: 'First key pose: the pendulum at its far left extreme. Keys are the most important poses, the ones that tell the story of the motion.' },
    { label: 'Key B: right extreme', rows: ['.......k.......', '......l.u......', '.....l...u.....', '...ll.....uu...', 'lll.........orr', 'lll.........rrr', 'lll.........rrd', '...............', '...............', '...............'], say: 'Second key: the far right extreme. With onion skinning on, the previous key shows as a faint ghost, so we can place this one exactly mirrored.' },
    { label: 'Breakdown: the bottom', rows: ['.......k.......', '......lul......', '.....l.u.l.....', '...ll..u..ll...', 'lll....u....lll', 'lll....u....lll', 'lll....u....lll', '......orr......', '......rrr......', '......rrd......'], say: 'The breakdown is the pose halfway between the keys that defines the path. A pendulum swings on an arc, so at the halfway point it hangs straight down, lower than both keys.' },
    { label: 'In-between near key A', rows: ['.......k.......', '......ull......', '.....u.l.l.....', '...llu.l..ll...', 'lll.u..l....lll', 'lorr...l....lll', 'lrrr...l....lll', '.rrd..lll......', '......lll......', '......lll......'], say: 'Now the in-betweens. A pendulum slows down near the ends, so this drawing sits closer to key A than to the bottom. Close spacing means slow movement.' },
    { label: 'In-between near key B', rows: ['.......k.......', '......llu......', '.....l.l.u.....', '...lll.l..ul...', 'lll.l..l..u.lll', 'llll...l...orrl', 'llll...l...rrrl', '.lll..lll..rrd.', '......lll......', '......lll......'], say: 'The same on the other side, mirrored. Four ghosts and one solid drawing: this is what you see in an editor with onion skin turned on.' },
    { label: 'The whole arc', rows: ['.......k.......', '......lll......', '.....l.l.l.....', '...lll.l..ll...', 'lll.l..l..l.lll', 'llll...l...llll', 'llll...l...llll', '.lll..lll..lll.', '......lll......', '......lll......'], say: 'All five drawings as ghosts. Positions bunch up at both ends and spread out at the bottom. Played in order and back again, they make eight frames.' },
    { label: 'Play it', say: 'Look at the animations below: the keys are held for two ticks, the others for one. Compare it with the version whose in-betweens are evenly spaced. It feels mechanical, like a windshield wiper.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="i_hrBtq-njI" title="Make Pixel Art MOVE! (Easy Tutorial for Beginners)" author="Robinson Pixels" />

## Try it

Animate a swinging lantern or a pendulum, pose to pose, with onion skin turned on:

1. Frame 1: key at the left extreme. Frame 2: key at the right extreme (draw it over the ghost).
2. Insert a frame between them for the breakdown: hanging straight down, lower than the keys.
3. Add one in-between on each side, closer to the keys than to the bottom.
4. Duplicate the in-betweens and breakdown in reverse order to swing back, and play it.

<PixelEditor :width="24" :height="16" palette="craft16" animate :fps="10" id="m08-l04-pendulum" title="Pose-to-pose pendulum" />

::: details Hint
Use the **◀ ▶** buttons to reorder frames after you add them, and **Duplicate** to reuse drawings
for the swing back. The full loop is: left, in-between, bottom, in-between, right, in-between,
bottom, in-between. Duplicate the two keys once more if you want them to hold.
:::

## Common pitfalls

::: warning In-betweening before the keys work
Polishing in-betweens on bad keys wastes hours. Pose-test the keys with long holds first.
:::

::: warning Mid-point in-betweens everywhere
Putting every in-between exactly halfway gives even, robotic spacing. Decide where the motion is slow
and bunch drawings there.
:::

::: warning Straight-line breakdowns
A breakdown exactly halfway on a straight line between two keys flattens the arc. Push it off the
line (lower, higher, further out) so the path curves.
:::

::: warning Trusting the ghosts too much
Onion skin shows position, not readability. Turn it off and check every frame as a standalone pose.
:::

## Quiz

<Quiz :questions="[
  { q: 'In a pose-to-pose workflow, what do you draw first?', options: ['Keys', 'In-betweens', 'Secondary motion', 'The background'], answer: 0, explain: 'Keys are the storytelling poses. If they do not work, nothing drawn between them will.' },
  { q: 'What does a breakdown drawing decide?', options: ['The color palette', 'How the motion gets from one key to the next, such as its arc', 'The frame rate', 'The file format'], answer: 1, explain: 'The breakdown sits between keys and defines the path and character of the motion, for example the low point of a swing.' },
  { q: 'Where should the in-betweens of a pendulum go?', options: ['Exactly halfway between each pair of drawings', 'Closer to the keys, because it slows down at the extremes', 'Closer to the bottom, because it is slow there', 'Anywhere, spacing does not matter'], answer: 1, explain: 'A pendulum is slowest at its extremes, so drawings bunch up there and spread out through the fast bottom of the swing.' },
  { q: 'What is onion skinning?', options: ['A dithering pattern', 'A way to export sprite sheets', 'A layer blend mode for shadows', 'Showing neighboring frames as faint ghosts while you draw'], answer: 3, explain: 'Onion skin overlays previous and next frames so you can place drawings, check arcs and catch drifting pixels.' },
  { q: 'Which motion is often better animated straight ahead rather than pose to pose?', options: ['A character walk cycle', 'A pendulum swing', 'A flickering flame', 'A menu button press'], answer: 2, explain: 'Chaotic, organic effects like fire or smoke benefit from the spontaneity of straight-ahead animation.' },
]" />

## Key takeaways

- Work **pose to pose**: keys first, then breakdowns, then in-betweens.
- **Keys** tell the story, **breakdowns** shape the path, **in-betweens** fill the gaps.
- **Space in-betweens by speed**: bunch them near slow parts (usually the keys).
- **Onion skin** reveals spacing, arcs and drifting pixels; use one or two ghosts and check frames without it too.
- **Pose-test** keys with long holds before adding in-betweens; use straight ahead for chaotic effects.
