# Lab: a three-hit combo

> Plan, draw and time a complete three-hit combo on a 48×48 canvas: fourteen drawings, 44 ticks, one finisher
> that makes people nod.

**Time:** about 3 hours, best split into two sessions (planning and poses, then smears and polish).
**Palette:** `craft16`.
**You will use:** alternating arcs and holds ([lesson 2](/modules/17-advanced-animation/02-combo-attacks)), a scarf
that lags ([lesson 1](/modules/17-advanced-animation/01-secondary-motion)) and smears
([Module 09](/modules/09-character-animation/03-attacks-smears)).

## Goal

A small fighter, about 25 pixels tall, performs three attacks in a row and returns to the guard pose, so that the animation loops.
The hits alternate in direction and grow in size. Someone who sees the loop once should be able to clap its rhythm.

Any weapon is fine: sword, staff, hammer, fists. It should be no longer than 14 pixels, or it will leave the canvas.

## The timing chart

Copy this table on paper first. It plays at 12 frames per second. Each row is **one drawing** that stays on screen for the
given number of ticks. Nothing is blended in between.

| # | Drawing | Ticks | Phase | Key idea |
| --- | --- | --- | --- | --- |
| 1 | Guard | 4 | Rest | Knees soft, blade pointing forward and up |
| 2 | Coil | 3 | Anticipation | Weight back, blade behind the head |
| 3 | Swing 1 | 1 | Swing | Body jumps 6 px forward, crescent from above |
| 4 | **Contact 1** | 3 | Hit | Deep lunge, blade low in front |
| 5 | Drop | 3 | Anticipation | The blade falls on, behind the back leg |
| 6 | Swing 2 | 1 | Swing | Crescent from below |
| 7 | **Contact 2** | 3 | Hit | Tall and stretched, blade up |
| 8 | Sink | 4 | Anticipation | Lowest crouch, blade far behind |
| 9 | Hang | 4 | Anticipation | Top of the jump, knees pulled up |
| 10 | Fall | 1 | Swing | Widest crescent |
| 11 | **Contact 3** | 6 | Hit | Folded over the weapon, blade in the ground |
| 12 | Settle | 3 | Recovery | Same pose, scarf falls |
| 13 | Rise | 4 | Recovery | Body up, weapon still low |
| 14 | Return | 4 | Recovery | Almost the guard, feet close |

Total: 44 ticks, a little under four seconds. The wind-ups take 14 ticks, the three swings only 3, the contacts 12.

## Your canvas

<PixelEditor :width="48" :height="48" palette="craft16" animate :fps="12" id="m17-lab-combo" title="Three-hit combo (48×48)" />

If your tool lets you set a duration per frame, draw 14 frames and enter the ticks there (1 tick is 83 milliseconds).
In the canvas above, duplicate a frame once for every extra tick when the poses are finished, not before. While you are still
drawing, one frame per pose keeps corrections cheap.

## Steps

1. **Mark the stage.** Draw a ground line 5 pixels above the bottom edge. Mark where the fighter stands: about one third
   from the left. The combo travels to the right, so leave room.
   *Look for:* at least 20 free pixels in front of the fighter.
2. **Design the fighter small.** Head 7 pixels, body and legs together about 18. Give it one accent color (a scarf or headband), a
   light and a dark for the clothes, and darker colors for the back leg.
   *Look for:* the figure reads as a person at 1×.
3. **Draw the three contacts as flat silhouettes** on frames 4, 7 and 11. Low lunge, tall stretch, deep fold.
   *Look for:* three completely different black shapes. Do not continue before they are.
4. **Add the wind-ups** on frames 2, 5, 8 and 9. For frame 5, start from contact 1 and let only arms and weapon drop. For
   frame 9 lift the whole body by about 13 pixels above its standing height.
   *Look for:* in each one the weapon is outside the body outline.
5. **Add guard and return** (frames 1, 13, 14). In 13 the body is already up while the weapon still points to the ground.
   *Look for:* frame 14 leads into frame 1 without a jump.
6. **Test the rhythm now**, with silhouettes. Enter the ticks, press play and clap along: short, short, long.
   *Look for:* a clear pause at every contact. Change holds until it feels right; it is the cheapest moment to do so.
7. **Check the feet.** Switch on onion skin. During each swing the front foot stays on one spot. The large steps happen
   between drawing 2 and 3 and during the jump.
   *Look for:* no sliding while a contact is held.
8. **Paint the swings.** Frames 3, 6 and 10 get a crescent on a separate layer behind the fighter: white at the blade, then
   light blue, then grey. Widths of about 5, 6 and 8 pixels.
   *Look for:* the crescent joins the old and the new position of the blade.
9. **Finish the figure.** Fill in clothes, face and hands with light from the right. Add the outline last.
   *Look for:* the same volume in all fourteen drawings. The head never changes its size.
10. **Attach the scarf.** Three links. During swings it streams backward; at contact 3 it flies **up**; in 12 it falls; in 14
    it swings a little forward.
    *Look for:* its tip is always one drawing late.
11. **Add the hits.** Contact 1: a small spark, one tick white, one yellow, one orange. Contact 2 a little larger, contact 3 larger still, with
    a few puffs of dust on the ground. Let the figure tremble by one pixel for the first four ticks of contact 3.
12. **Mark the cancel points.** Decide on which ticks a player could break out. In the reference these are contact 1, contact 2
    and drawing 13. Write them into your file as tags.

::: details Reference solution

<PixelScene scene="lab-combo" caption="The corner marks show the 48×48 canvas. Below runs the chart: blue anticipation, yellow swing, red contact, green recovery. The light green lines are the cancel points. Try the Paper palette for a clean look at the poses." />

<PixelScene scene="lab-combo" title="The key drawings" :steps="[
  { tick: 0, label: 'Guard', say: 'Drawing one. Knees bent, blade forward. Every loop starts and ends here.' },
  { tick: 5, label: 'Coil', say: 'Drawing two. The body leans back and the front foot is already light.' },
  { tick: 7, label: 'Swing 1', say: 'A single tick. The body has jumped six pixels to the right and the crescent fills the gap.' },
  { tick: 9, label: 'Contact 1', say: 'Held for three ticks. The scarf points straight back and shows where the body came from.' },
  { tick: 12, label: 'Drop', say: 'The blade passes the legs and waits behind the back foot. The body hardly moved.' },
  { tick: 16, label: 'Contact 2', say: 'Tall and open, the opposite of the first contact.' },
  { tick: 20, label: 'Sink', say: 'Low and closed. The four longest wind-up ticks start here.' },
  { tick: 24, label: 'Hang', say: 'The shadow stays on the ground and shrinks. That is what makes the jump readable.' },
  { tick: 26, label: 'Fall', say: 'One tick, the widest crescent.' },
  { tick: 29, label: 'Contact 3', say: 'Six ticks. Twice as long as the other contacts.' },
  { tick: 37, label: 'Rise', say: 'The body first, the weapon later. From here on the player may act again.' },
]" />

:::

## Self-review

- [ ] The three contacts are three different silhouettes.
- [ ] Every wind-up starts from the end of the attack before it.
- [ ] The direction alternates: down, up, down.
- [ ] Each swing is one tick; contact 3 is held twice as long as contacts 1 and 2.
- [ ] One foot stays planted during each swing.
- [ ] The scarf (or hair, or belt) is late and settles in the recovery.
- [ ] Everything stays inside the 48×48 canvas, crescents included.
- [ ] The loop closes without a jump.
- [ ] At 1× a friend can say how many hits there are.

## Exercises

1. **Change only the rhythm.** Keep the drawings and make a light, quick fighter: contacts of 2, 2 and 4 ticks. Then a heavy one:
   4, 5 and 10, with longer wind-ups. Compare all three side by side.
2. **Exits.** Draw a short return (two drawings) from contact 1 and from contact 2 to the guard.
3. **A target.** Add a sack or a scarecrow on a second layer. It bends at each contact and wobbles between them.

## Stretch goals

- Build the combo in Aseprite, LibreSprite or Pixelorama with one tag per attack, real frame durations and a layer each for body, weapon,
  scarf and effects. Export a sprite sheet with its data file.
- Swap the weapon for a hammer. What has to change in the timing before you change a single drawing?
- Give the finisher a background: two flat frames behind contact 3, as in
  [lesson 5](/modules/17-advanced-animation/05-hurt-death-transform). Keep it to one flash.
- Continue in [Module 18: Cinematic Effects](/modules/18-cinematic-vfx/) and add a real impact effect to hit 3.

## What you practiced

- Planning a long action with a timing chart before drawing it.
- Linking attacks through their end poses and alternating arcs.
- Building tension with holds rather than with more drawings.
- Smears, sparks and dust that grow from hit to hit.
- Follow-through on a small sprite.
