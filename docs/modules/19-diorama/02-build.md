# Build guide (milestones)

> Six milestones from flat shapes to a finished loop, with a check after each one so mistakes never get
> carried forward.

## How to use this page

M1–M3 paint the still. M4–M6 animate it. Finish and check one milestone before you open the next. A
desktop editor with layers (Aseprite, LibreSprite, Pixelorama) is the comfortable choice at this size;
the canvas in M1 is enough for a 128×72 version of the painting.

## ▶ Walkthrough: building the reference

<PixelScene scene="sky-observatory" title="Sky observatory, back to front" :steps="[
  { show: ['Sky'], label: 'Sky', say: 'Five flat bands first. Then dither only the rows where two bands meet, so most of the sky stays calm.' },
  { show: ['Sky', 'Stars', 'Moon'], label: 'Light source', say: 'The moon and its glow. The glow is one color that gets sparser with distance. Stars near the moon are left out.' },
  { show: ['Sky', 'Stars', 'Moon', 'Far islets', 'Cloud sea'], label: 'Depth', say: 'The small islets use cloud colors, so they sit far back. The cloud sea is three offset copies of the same round shapes: light rim, middle, shadow.' },
  { show: ['Sky', 'Stars', 'Moon', 'Far islets', 'Cloud sea', 'Rock'], label: 'Main mass', say: 'The rock is a downward triangle with a broken edge, split into flat facets. The facets get lighter toward the moon.' },
  { show: ['Sky', 'Stars', 'Moon', 'Far islets', 'Cloud sea', 'Rock', 'Waterfall', 'Grass'], label: 'Skin', say: 'Grass hangs over the edge in uneven tongues. The waterfall leaves at the dark end, where its light color stands out.' },
  { show: ['Sky', 'Stars', 'Moon', 'Far islets', 'Cloud sea', 'Rock', 'Waterfall', 'Grass', 'Observatory'], label: 'Focal point', say: 'The building stands in front of the glow. Dark dome on light sky, warm windows on a cool wall.' },
  { show: ['Sky', 'Stars', 'Moon', 'Far islets', 'Cloud sea', 'Rock', 'Waterfall', 'Grass', 'Observatory', 'Tree', 'Lanterns'], label: 'Counterweight', say: 'The big pink crown balances the moon on the other side. Dark clusters go down first, then smaller and lighter ones toward the light.' },
  { show: ['Sky', 'Stars', 'Moon', 'Far islets', 'Cloud sea', 'Rock', 'Waterfall', 'Grass', 'Observatory', 'Tree', 'Lanterns', 'Angler'], label: 'The someone', say: 'Eleven pixels tall, and still the story. The red scarf is the only pure red in the picture, so you find the character quickly.' },
  { label: 'Front', say: 'Near clouds hide the tip of the rock. You do not see where the island ends, so it feels high up.' },
]" />

## M1 · Block in the big shapes

Put every large shape on its own layer in **one flat color**. No shading, no texture.

<PixelEditor :width="128" :height="72" palette="dusk24" id="m19-build" title="Your diorama, 128×72" />

- [ ] It matches the value comp when viewed in greyscale.
- [ ] The outlines are interesting even as flat shapes.
- [ ] The focal point is in place, at its final size.

::: details Hints
Use a large brush or the filled shape tools and carve afterwards. If a silhouette is boring now, texture
will not save it. More on masses: [Mountains, cliffs & forests](/modules/15-sceneries/03-mountains-forests).
:::

## M2 · Light and form

Work through the layers from back to front. Give each mass its shadow, middle and light, always facing
the same light source. Add the sky glow and one rim light where dark shapes meet it.

- [ ] Point at any object: the lit side faces the source.
- [ ] Far layers use fewer values than near layers.
- [ ] The strongest contrast is still at the focal point.

::: details Hints
Shade with clusters of at least 3–4 pixels. If the picture looks noisy, remove your lightest color from
everything except the focal point, then add it back one spot at a time.
:::

## M3 · Details and story

Now the small things: windows, props, the character, plants. Give details to the areas the eye should
visit, and leave the rest plain. End with a **two-day test**: leave the still alone overnight and list
the first three things that bother you.

- [ ] A friend can guess the story from the still.
- [ ] There is at least one quiet area with no details.
- [ ] I would show this still as a finished piece.

::: details Hints
Three props that belong together tell more than ten random ones. A mug, a lamp and a telescope say who
lives here.
:::

## M4 · The big, slow motion

Animate only the largest movements: clouds, water, trees, bobbing. Work at the real frame rate, with the
master loop from your motion plan.

Large drifting layers are easiest as a **strip**: paint the clouds wider than the canvas so that the
left and right ends match, then shift the whole strip by the same amount per tick until it has moved
exactly one strip width.

- [ ] Every cycle divides the master loop.
- [ ] Near things travel further per tick than far things.
- [ ] Nothing jumps between the last frame and the first.

::: details Hints
Moving one pixel every 4 ticks looks steady. Alternating 3 and 5 ticks looks like stutter. Pick speeds
that give an even rhythm. More: [Ambient loops & layered timing](/modules/16-living-worlds/01-ambient-loops).
:::

## M5 · Character and secondary motion

Animate the character on its own small canvas and bring it in when it loops. Then add things that
*react*: a scarf behind the body, lanterns behind the branch, grass behind the wind.

<PixelEditor :width="48" :height="48" palette="dusk24" animate :fps="12" id="m19-loop" title="Character loop" />

- [ ] The body moves first, attached parts follow 1–3 ticks later.
- [ ] Hands and feet that touch something stay locked to it.
- [ ] The character still reads at 1× while moving.

::: details Hints
In the reference, the chest rises by a single pixel. The fishing line does more work than the body: a
quick tug near the end of every 96 ticks makes you wonder what is down there. More:
[Capes, hair & tails](/modules/17-advanced-animation/01-secondary-motion).
:::

## M6 · Effect and rare event

Add the effect and let it touch its surroundings: lamp light on the wall, spray at the foot of the
waterfall, a glow on the ground. Then add the event that happens once per loop.

Let the event start and end **off screen or hidden**, well away from the loop point. The reference
whale enters after 23 ticks and is gone by tick 143, so the last quarter of the loop is calm again. That
pause is what makes the next appearance a surprise.

- [ ] The effect changes the color of at least one thing near it.
- [ ] The event does not cover the focal point.
- [ ] The picture still works during the seconds when nothing special happens.

::: details Hints
If the event feels random, let something respond to it. A character who looks up connects two parts of
the picture. For light that spreads: [Anatomy of a spell](/modules/18-cinematic-vfx/01-spell-anatomy).
:::

## Common pitfalls

- **Animating too early.** Fixing one badly placed tree in a 192-frame scene is a miserable evening.
- **Everything sways in step.** Offset the start of each cycle, or the scene breathes like one jelly.
- **Detail everywhere.** If every area is busy, there is no focal point left.
- **An unrelated last-minute effect.** Sparkles do not fix a composition. Go back to the value comp.

## Key takeaways

- Back to front, big to small, still before motion.
- One milestone, one kind of decision: shape, light, story, slow motion, character, event.
- Hide the start and the end of rare events.

**Next:** [Loop, polish & present](/modules/19-diorama/03-finish)
