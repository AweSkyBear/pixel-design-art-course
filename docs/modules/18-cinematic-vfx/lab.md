# Lab: a summoning spell

> Design and animate a complete spell on a 64×64 canvas: a rune circle draws itself, charges, bursts open,
> and something appears. Plan it in five beats and finish it with about twenty drawings.

**Time:** about 150 minutes. Take a break after step 4.
**You need:** the ideas from [lesson 1](./01-spell-anatomy) for beats and light, and those from
[magic circles](/modules/11-effects-ui/02-fire-water-magic) for rings and runes.

## The canvas

<PixelEditor :width="64" :height="64" palette="dusk24" animate :fps="12" id="m18-lab-summon" title="Summoning spell (64×64, 12 fps)" />

The editor shows every frame for the same time. If a drawing should stay for three ticks, duplicate the
frame twice. If you work in Aseprite, LibreSprite or Pixelorama, use separate layers for room, circle, creature and
sparks, and set the frame durations there.

## Step 1: plan five beats on paper

Decide **who comes out of the circle** and what element it belongs to. A fox made of embers, a clockwork
beetle, a tree spirit, a giant fish made of moonlight: anything with a clear silhouette. Then fill in this
table. The numbers are a suggestion for a loop of 96 ticks at 12 frames per second, which is 8 seconds.

| Beat | Ticks | Drawings | What happens |
| --- | --- | --- | --- |
| Quiet | 6 | 1 | The empty room |
| 1. Draw | 16 | 4 | The circle draws itself |
| 2. Awaken | 12 | 3 | The runes light up one after another |
| 3. Gather | 8 | 3 | Rings run inward, the light grows, then the **inhale** |
| 4. Appear | 36 | 7 | A pillar of light, a silhouette, the creature |
| 5. Leave | 18 | 4 | It breaks into sparks, and the room is dark again |

Draw one thumbnail per beat, about 2 cm wide, with a pencil. *Look for:* can a friend tell the story from
the five thumbnails?

## Step 2: the room

Paint a simple dark room: a wall, a floor with a few perspective lines, and perhaps a niche or two pillars
as a frame for the creature. Use **four or five dark colors that are close in value**. Keep the middle of
the picture empty.

*Look for:* at 1× the room is readable but dull. That is right. The spell will bring the light.

## Step 3: the circle

1. Draw a flat ellipse on the floor, about 50 pixels wide and 17 high. Clean up the
   [curve](/modules/02-lines-shapes/02-curves-circles) by hand. Add a second ellipse inside at 70 percent.
2. Copy the frame four times and erase parts, so that the ring **grows from the back to the front** on both
   sides. The first pieces are long and the last ones short, because the stroke slows down.
3. Put two or three white pixels at the tip of each stroke.
4. Invent eight small runes, about 3×4 pixels. Combine short strokes and gaps, and do not copy letters or
   existing symbols. Let them light up **out of order**, white for two ticks and then in the main color.

*Look for:* the circle lies on the floor. If it stands up like a hoop, it is too high for its width.

## Step 4: gather, inhale, burst

This is the heart of the lab.

1. Let one or two small rings run inward, and let sparks rise and curve toward the center.
2. Make the floor and the nearest wall lighter: move the stones one or two steps up their ramp.
3. **Inhale:** for three ticks everything gets dark and small, with only a tiny white oval in the middle.
4. **Burst:** draw the pillar of light at almost its full width at once. A white core, two pale bands, a
   colored edge, and a rounded foot. The floor and wall get their brightest version.

Then make the pillar **thinner** in each following drawing until it is gone. Send one ring outward over the
floor.

*Look for:* play only this part. The jump should surprise you a little, even though you drew it.

## Step 5: the creature

1. Draw the finished creature first, at about 28×20 pixels, in the colors of the spell plus **one contrasting
   accent** for eyes or claws.
2. Fill a copy with near-white. This silhouette is visible for five ticks **while** the pillar is still
   there. A flat, light color follows for three ticks. Then comes the full version.
3. Add a second pose: wings down, tail up, mouth open. Alternate the two every five ticks and let the
   creature hover by one pixel up and down.

*Look for:* the silhouette alone must tell what it is.

## Step 6: leave the room as you found it

1. Break the creature into **large clusters** that turn into sparks. Let the sparks drift upward.
2. Open gaps in the ring. Let the runes go out one by one.
3. Return the walls to the dark version in two or three steps.
4. Compare the last frame with the first. They must be the same.

## Step 7: check the flash

Your burst is one flash. Make sure it is the only one in that second: no flicker before it, no second white
frame after it. Fade out, do not blink. The rules are in [lesson 4](./04-screen-effects).

::: details Reference solution
<PixelScene scene="owl-summon" caption="A spirit owl in 96 ticks at 12 per second. Pause and step through ticks 38 to 56 to see the inhale, the burst and the silhouette. The Ember palette shows the same drawings in another element." />

How it is built:

- **Room:** 5 stone colors plus 3 light colors at the top of the same ramp.
- **Circle:** 50×17 pixels, drawn in 14 ticks. The runes follow every tick and a half.
- **Inhale:** ticks 39 to 41. **Burst:** tick 42, with the pillar at its widest one tick later.
- **Owl:** two drawings of 28×20 pixels, held for five ticks each. White from tick 47, flat color from tick
  52, full color from tick 55.
- **Leaving:** the owl starts to break up at tick 78, the last sparks are gone before tick 96.
:::

## Self-review checklist

- [ ] You can point at five beats, and they have **different lengths**.
- [ ] There is an **inhale** right before the burst.
- [ ] The pillar appears wide and gets **thinner**, not the other way round.
- [ ] Floor and wall get lighter by moving up **their own ramp**. The joints are still visible.
- [ ] The circle lies **flat** on the floor.
- [ ] The creature is readable as a **white silhouette**.
- [ ] Parts disappear at **different times**.
- [ ] There is only **one large flash** in the whole loop.
- [ ] The last frame leads into the first without a jump.

## Exercises

1. **New element.** Keep the timing and change the element. Which drawings need a new shape, and which only
   need new colors?
2. **It goes wrong.** Make a version in which the summoning fails: the ring breaks during the gather beat,
   and only a small puff comes out. Use at most six new drawings.
3. **Add a caster.** Put a small figure of 16 pixels at the edge. Give it a rim light and two poses, one
   of them braced against the burst.

## Stretch goals

- Extend the canvas to 128×72 and place the circle in a complete scene with a foreground.
- Add a **shake** of 2, 1, 1 pixels after the burst and compare both versions.
- End the scene with an **iris** on the eyes of the creature.
- Rebuild your spell in Aseprite, LibreSprite or Pixelorama with layers and frame durations, and export it
  as a [sprite sheet](/modules/13-workflow/01-sprite-sheets-export).

## What you practiced

- Planning an effect as a **sequence of beats** before drawing it.
- **Anticipation with light**: gather, inhale, burst.
- Lighting a room with **ramp steps** instead of an overlay.
- Introducing a character through its **silhouette**.
- Closing a loop after a big event.

Next, module 19 brings everything together: [your living diorama](/modules/19-diorama/).
