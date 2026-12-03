# Lab: shade the primitives

> Shade a sphere, a cube, a cylinder and a cone side by side under one light, then ground them with
> cast and contact shadows. This is the exercise you will return to whenever lighting feels off.

**Time:** about 75 minutes · **Canvas:** 48×32 · **Palette:** `ramp8`

## The goal

One canvas, four forms, one light from the **top-left**:

1. A **sphere** (about 14–16 px) with highlight, light, halftone, core shadow and bounce light.
2. A **cube** (about 12–14 px) with three planes and a lit edge.
3. A **cylinder** (about 10–12 px wide) with vertical bands and a highlight stripe.
4. A **cone** (about 10–12 px wide) with bands converging to the tip.
5. A **ground line**, **cast shadows** all pointing the same way, and **contact shadows**.

`ramp8` has a warm ramp (near-black, plum, wine, terracotta, peach) and a cool ramp (navy, steel
blue, pale grey-white). Shade the forms with the warm ramp and use the cool colors for the ground and
the shadows on it.

<PixelEditor :width="48" :height="32" palette="ramp8" id="m04-lab-primitives" title="Lab: four primitives, one light" />

## Steps

### 1. Mark the light (2 min)

Put a tiny 2–3 px arrow or sun in the top-left corner. Every decision below refers back to it.

**Look for:** you can point to it at any moment and say "light comes from there".

### 2. Block out the silhouettes (10 min)

Draw the four outlines in a row with the darkest color: sphere, cube, cylinder, cone. Leave 2–3 px
between them and space at the bottom for the ground and shadows (about the bottom 6 rows).

**Look for:** clean curves without doubles (Module 02), and the four forms resting on roughly the same
baseline.

### 3. Flat base (5 min)

Fill every form with the terracotta midtone. Fill the cube's top face and the cylinder's top ellipse
too.

**Look for:** four flat shapes that already read by silhouette alone.

### 4. Planes and the terminator (15 min)

- **Cube:** top face peach (lightest), front face terracotta, right side wine.
- **Cylinder:** top ellipse peach; body: left columns peach, middle terracotta, right columns wine.
- **Cone:** same columns as the cylinder, narrowing to the tip.
- **Sphere:** a curved terminator from the upper right to the lower left; wine on the far side.

**Look for:** every form agrees the light is at the top-left. Cylinder and cone bands run along the
axis, not across it.

### 5. Core shadow and bounce (10 min)

Add the darkest warm color (plum) as a **core shadow band** just inside the shadow edge of the sphere,
cylinder and cone. Leave the outermost shadow pixels one step lighter, as bounce light.

**Look for:** the darkest band is **inside** the edge, and the bounce is much darker than the lit side.

### 6. Highlights (5 min)

- Sphere: a small cluster (3–6 px) a third of the way in from the upper left.
- Cylinder: a one-pixel vertical stripe in the lit area.
- Cone: a stripe that thins to the tip.
- Cube: a one-pixel lit edge along the front of the top face.

**Look for:** highlights inside the lit area, never touching the outline, and not too big.

### 7. Ground, cast shadows and contact (15 min)

Fill the bottom rows with the steel blue as a floor. Paint cast shadows with the navy, all toward
the lower right. Add one or two pixels of the darkest color exactly where each form touches the floor.

**Look for:** all shadows point the same way; contact shadows are the darkest spots on the floor; no
form looks like it floats.

### 8. Check (10 min)

Look at the 1× and 2× previews. Squint. Then check:

- Is there any pillow shading (dark rings all around a form)?
- Is there banding (bands of equal width that copy the outline)?
- Does each form read as its primitive at 1×?

Fix what you find, then export a PNG from the editor.

## Reference solution

::: details Reference solution
The four primitives in `ramp8`'s warm ramp, all lit from the top-left, and one example of grounding.
Your version does not need to match pixel for pixel; compare the logic.

<div class="pixel-row">
<PixelArt caption="Sphere: crescent bands, core shadow inside the edge." :colors="{ k: '#141018', e: '#3b2440', d: '#7a3b4a', m: '#c46a4f', l: '#f2b37a', w: '#e8eef2' }" :rows="['.....kkkkkk.....', '...kkllllmmkk...', '..kllllllmmmmk..', '.klllwwllmmmmmk.', '.kllwwwllmmmmdk.', 'klllwllmmmmmmddk', 'klllllmmmmmmmddk', 'klllmmmmmmmmdddk', 'klmmmmmmmmmddddk', 'kmmmmmmmmmddddek', 'kmmmmmmmdddddeek', '.kmmmmdddddeedk.', '.kmmmdddddeeddk.', '..kmdddddeeddk..', '...kkddeeddkk...', '.....kkkkkk.....']" />
<PixelArt caption="Cube: three flat planes and a lit edge." :colors="{ k: '#141018', l: '#f2b37a', m: '#c46a4f', d: '#7a3b4a', w: '#e8eef2' }" :rows="['....kkkkkkkkkkkk', '...kllllllllllkk', '..kllllllllllkdk', '.kwwwwwwwwwwkddk', 'kkkkkkkkkkkkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkdddk', 'kmmmmmmmmmmkddk.', 'kmmmmmmmmmmkdk..', 'kmmmmmmmmmmkk...', 'kkkkkkkkkkkk....']" />
<PixelArt caption="Cylinder: vertical bands, highlight stripe." :colors="{ k: '#141018', e: '#3b2440', d: '#7a3b4a', m: '#c46a4f', l: '#f2b37a', w: '#e8eef2' }" :rows="['...kkkkkk...', '.kkllllllkk.', 'kllllllllllk', 'kkkllllllkkk', 'kllkkkkkkedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kllwlmmmdedk', 'kklwlmmmdekk', '..kkkkkkkk..']" />
<PixelArt caption="Cone: bands converge to the tip." :colors="{ k: '#141018', e: '#3b2440', d: '#7a3b4a', m: '#c46a4f', l: '#f2b37a', w: '#e8eef2' }" :rows="['.....kk.....', '....klmk....', '....klmk....', '...klwmdk...', '...klwmdk...', '..klwmmdek..', '..klwmmdek..', '.kllwmmdedk.', '.kllwmmdedk.', '.kllwmmdedk.', 'kllwmmmddedk', 'kllwmmmddedk', 'kllwmmmddedk', 'kllwmmmddedk', 'kklwmmmdedkk', '..kkkkkkkk..']" />
<PixelArt caption="Grounding: floor, cast shadow to the lower right, contact shadow and a little bounce." :colors="{ k: '#141018', e: '#3b2440', d: '#7a3b4a', m: '#c46a4f', l: '#f2b37a', w: '#e8eef2', f: '#5f97b8', c: '#2d4a6b', o: '#141018', r: '#8a5a6a' }" :rows="['.....kkkk.......', '...kkllllkk.....', '..kllwwllmmk....', '..klwwllmmmk....', '.kllwllmmmmdk...', '.kllllmmmmmdk...', '.klmmmmmmmddk...', '.kmmmmmmmddek...', 'ffkmmmmmddekffff', 'ffkmmdddrrekcccf', 'fffkkdrrekkccccf', 'ffffokkkkoccccff', 'fffffooooccfffff', 'ffffffffffffffff']" />
</div>
:::

## Self-review checklist

- [ ] One light direction, marked on the canvas, and every form agrees with it.
- [ ] Sphere: crescent bands, core shadow inside the edge, small highlight a third of the way in.
- [ ] Cube: one flat value per face, top lightest, side darkest, a one-pixel lit edge.
- [ ] Cylinder and cone: bands **parallel to the axis**, highlight as a stripe.
- [ ] No pillow shading: the lit side reaches the outline on the light side.
- [ ] No banding: band widths vary and do not copy the outline.
- [ ] Cast shadows all point the same way and are lighter than the core shadows.
- [ ] Contact shadows make every form sit on the floor.
- [ ] Everything reads at 1×.

## Exercises

1. **Move the light.** Copy your lineup and relight it from the **top-right**. Everything flips,
   including the cast shadows.
2. **Cool ramp.** Repaint the sphere using only `ramp8`'s cool colors (navy, steel blue, pale
   grey-white plus the near-black). Does it still read with fewer steps?
3. **Night scene.** Fill the background with the darkest color and add a one-pixel rim light on the
   side opposite the key light for each form.
4. **Build an object.** Combine primitives into one object, for example a mushroom (half sphere on a
   cylinder), a lamp post (cylinders and a cone) or a treasure chest (boxes).

## Stretch goals

- Redo the lab in **Aseprite**, **LibreSprite** or **Pixelorama** with the shadows and AO on their own
  layer, and toggle that layer to see how much grounding it adds.
- Shade the same four primitives at **24 px**: you will have room for one more ramp step and a softer
  terminator.
- Paint a small **still life** (a fruit bowl, a stack of books, a candle) entirely from primitives.

## What you practiced

- Choosing **one light** and keeping it consistent.
- Placing **highlight, light, halftone, core shadow and bounce** on rounded forms.
- Shading **planes** on flat forms and **bands along the axis** on cylinders and cones.
- Avoiding **pillow shading** and **banding**.
- Grounding objects with **cast and contact shadows**.

Next up: [Module 05 · Anti-aliasing, Clusters & Dithering](/modules/05-aa-dithering/), where you
learn to smooth those edges and gradients by hand.
