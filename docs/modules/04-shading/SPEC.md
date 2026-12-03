# SPEC — Module 04: Light & Shading

Parent: [../../SPEC.md](../../SPEC.md) (authoring guide). Not published.

## Objectives

After this module a learner can:

1. Pick a **single light source** and keep it consistent across every object in an image.
2. Name and place the parts of light on a form: **light, halftone, core shadow, reflected light,
   highlight, cast shadow**, and think of forms as **planes**.
3. Shade the four **primitives** (sphere, cube, cylinder, cone) at 12–16 px with a 4–5 color ramp.
4. Recognize **pillow shading** and **banding**, explain why they read poorly, fix them, and know
   when breaking the rule is fine.
5. Add **cast shadows, ambient occlusion, rim light and bounce light** to ground objects and separate
   them from the background.

## Lessons — must cover

| Lesson | Must cover | Walkthrough |
| --- | --- | --- |
| 01 Light, form & the light source | One light, direction choice (top-left convention), anatomy of light on a sphere, planes (cube), consistency across objects (Do/Avoid), flat vs planes (Do/Avoid) | Sphere anatomy step by step on a 14×14 with cast shadow |
| 02 Shading primitives | Sphere, cube, cylinder, cone at 12–16 px with `ramp8`; terminator placement; shading follows form (cylinder vertical vs horizontal bands, Do/Avoid); highlights per shape; how primitives build objects | Shade a 12×16 cylinder |
| 03 Pillow shading & banding | What pillow shading is and why it fails; fixes; banding (parallel equal-width bands, aligned steps) and fixes; when pillow/center light is acceptable (front light, tiny icons, stylized) | Fix a pillow-shaded 16×16 sphere |
| 04 Cast shadows, occlusion & reflected light | Cast shadow direction and shape; contact shadow / ambient occlusion; reflected (bounce) light kept darker than the lit side (Do/Avoid); rim light for dark backgrounds; color pickup from the ground | Ground a sphere: floor, cast shadow, AO, bounce light |

## Lab — shade the primitives

* Editor: `<PixelEditor :width="48" :height="32" palette="ramp8" id="m04-lab-primitives" />`.
* Steps: choose light (top-left) → block out four silhouettes (16 px sphere, cube, cylinder, cone) →
  flat base → shadow side / terminator → core shadow + reflected → light planes → highlights →
  ground line, cast shadows and AO → greyscale and 1× check.
* Reference solution: the four primitives in `ramp8` (`PixelArt`).
* Checklist, exercises (change light to top-right, cool ramp), stretch goals (Aseprite/LibreSprite/
  Pixelorama, a still life from primitives), recap.
