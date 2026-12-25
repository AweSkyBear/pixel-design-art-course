# Loop, polish & present

> Find the loop's weak spots, polish in the right order, and publish the scene so it stays crisp
> everywhere.

## Why it matters

People will watch your scene for a few seconds in a feed, or leave it open for an hour. A tiny jump
that you stopped noticing on day three is the first thing they see. This lesson is a set of
tests that make old mistakes visible again.

## The loop audit

Run all five. Each finds a different kind of mistake.

| Test | How | What it finds |
| --- | --- | --- |
| **Seam** | Step from the last frame to the first, five times | Jumps in position or shape |
| **Double speed** | Play at 2× | Parts that pulse in step, uneven rhythm |
| **Solo** | Show one moving layer at a time | Stutter hidden by other motion |
| **Greyscale** | Turn off color while it plays | Moving parts that steal attention from the focal point |
| **Corner of the eye** | Look away from the screen, then notice what still attracts you | Flicker and speed that are too strong |

Try them on the reference first. Use the player's speed, solo and value check controls:

<PixelScene scene="sky-observatory" caption="Audit this loop. Which layer attracts attention first in greyscale? Would you calm it down?" />

::: tip 🔍 Zoom out
Watch the loop at 1× on your phone. If you cannot tell what is happening there, no amount of detail at
×6 will help.
:::

## Polish in this order

1. **Composition**: is anything touching the canvas edge or another outline by accident? Move it one or
   two pixels so shapes clearly overlap or clearly stay apart.
2. **Values**: darken or lighten whole layers, not single pixels.
3. **Clusters**: remove single stray pixels, straighten jagged edges, simplify noisy texture.
4. **Timing**: add holds, slow down the largest loop, delay the followers.
5. **Accents**: only now, add the last ten bright pixels.

Going the other way around means polishing pixels that you will delete later.

## The second palette

Duplicate the file, keep the drawing and change only palette entries. Start with the sky and the light
source, then ask of every other role: *what would this look like in that light?*

<PixelScene scene="sky-observatory" title="Same pixels, another morning" :steps="[
  { tick: 40, label: 'Moonlit', say: 'Cool and dark. The windows and lanterns are the only strong warm colors, so they carry the mood.' },
  { tick: 40, variant: 'Sunrise', label: 'Sunrise', say: 'Every role got a new color. The shadows are lilac instead of black, because a bright sky fills them with light.' },
  { tick: 40, variant: 'Sunrise', grey: true, label: 'Sunrise values', say: 'The order of values is the same as before, just lighter: dark rock, bright disc, light clouds at the bottom.' },
]" />

What usually breaks: lamps disappear in daylight (fine, make them weaker), stars show (use a color close to
the sky), and the darkest ink looks harsh (move it toward the shadow color).

## Export without blur

| For | Format | Scale |
| --- | --- | --- |
| Portfolio site | GIF, APNG or animated WebP | ×4 to ×6, or 1× with `image-rendering: pixelated` |
| Social feeds | MP4 video | Whole-number scale, at least 1080 px on the long side |
| Game engine | PNG sheet or layers | 1× |
| Still | PNG | 1× and ×6 |

- Scale with **nearest neighbor**, by a **whole number** only.
- GIF stores frame times in hundredths of a second, so 12 fps cannot be stored exactly: it becomes 80 ms per
  frame, which is 12.5 fps. That is fine for a picture, but do not try to match it to music.
- GIF allows 256 colors per frame, and you have at most 48. Switch **off** any dithering or color
  reduction in the export dialog; it would add noise to your clean clusters.
- Video compression blurs small pixels. Upload large. At ×8, each art pixel survives much better than at ×3.
- Repeat a short loop two or three times in a video, because many sites do not loop.

More on sheets and engines: [Workflow, Export & Engines](/modules/13-workflow/).

## Present it

Three images say more than one:

1. **The loop**, at a whole-number scale.
2. **A process strip**: thumbnail → value comp → block-in → finished still.
3. **The two palettes** side by side.

Write a caption with the title, size, number of colors and one thing you learned: "Sky observatory,
160×100, 43 colors. First time I planned every loop before painting." If you took part in a palette
challenge, credit the palette's author.

Then ask one specific question. "Does the whale distract from the house?" gets useful answers. "What do
you think?" gets "nice".

## Final checklist

- [ ] All five loop tests pass.
- [ ] One focal point, one light source, one story.
- [ ] No full-screen flashing faster than three times per second.
- [ ] The second palette works with no repainting.
- [ ] Exported with a whole-number scale and no smoothing.
- [ ] The source file with layers is saved in two places.

## Where to go from here

- **Make a series.** Three dioramas in one style are a portfolio; one is an experiment.
- **Join a jam.** A game jam forces you to finish and shows you what a game needs from art.
- **Study outside pixel art.** Figure drawing, photography and film all improve your pixels.
- **Redo your first lab.** Open the icon set from Module 01 and draw it again. The difference is your
  real certificate.

## Key takeaways

- Test the loop in ways that make it look unfamiliar.
- Polish from large to small: composition, values, clusters, timing, accents.
- Whole-number scale, nearest neighbor, no extra dithering.
- Show the process, and ask a precise question.

🎉 **You have finished Pixel Craft, both parts.** See everything in one place in the
[Gallery](/gallery), or start the next idea in the [Sketchbook](/sketchbook).
