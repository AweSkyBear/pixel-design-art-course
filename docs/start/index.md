# Welcome & how to learn

> You have seen thousands of pixel-art sprites in games, emoji and app icons. This course teaches
> you to make your own, one deliberate pixel at a time, with free tools and no drawing background.

## Who this is for

You are a **complete beginner** to pixel art. Maybe you play indie games and wondered how a
character made of a few hundred squares can look so alive. Maybe you are building a game and need
art you can actually make yourself. Maybe you just want a relaxing, satisfying creative hobby.

You do **not** need to be "good at drawing". Pixel art is closer to cross-stitch, mosaics or
building with LEGO than to sketching with a pencil: you place one square at a time, you can undo
anything, and the rules that make it look good can be learned. If you can use a mouse and tell red
from blue, you can do this.

What you need:

- A computer with a modern browser (a tablet works for most lessons too).
- A mouse is better than a trackpad, but either works.
- About 30–60 minutes per sitting, a few times a week.

## What you will be able to do

By the end of the course you will be able to:

- **Choose a canvas and palette** that fit the job, and display your art crisply at any size.
- **Draw clean lines, curves and outlines** without jaggies, doubles or stray pixels.
- **Use color like a pixel artist**: value first, color ramps with hue shifting, and your own
  16-color palette.
- **Shade with a consistent light** and avoid the classic pillow-shading and banding traps.
- **Polish** with manual anti-aliasing, selective outlining, clean clusters and restrained dithering.
- **Design readable sprites**: strong silhouettes, good proportions at 16 and 32 pixels, items and
  icons.
- **Suggest materials**: metal, glass, wood, stone, foliage, hair and cloth.
- **Animate**: timing, idles, walk and run cycles, attacks with smear frames, sub-pixel motion.
- **Build worlds**: seamless tiles, autotiling, parallax backgrounds, effects, UI and whole scenes.
- **Ship it**: export sprite sheets that look crisp in Godot, Unity or a web page.

Part 1 comes together in the capstone, **Tiny Quest**: a small, cohesive game asset pack that
you design and finish yourself.

**Part 2** (modules 15–19, marked ★) then goes further: whole landscapes and cities, weather and
day-night cycles, creatures, bosses, spells and explosions, and a **Living Diorama** as the final
project. Have a look at the [Gallery](/gallery) to see where you are heading.

## How every lesson works

Every lesson has the same rhythm, so you always know where you are:

| Part | What it is |
| --- | --- |
| **Why it matters** | The visual problem the lesson solves, starting from something you have already seen. |
| **Concepts** | Short sections with zoomed-in pixel figures. Every figure also shows a small **1× inset**: the art at its real size. Do / Avoid pairs show the right and the wrong way side by side. |
| **▶ Walkthrough** | The course's built-in "video": a narrated, step-by-step painting. Each step highlights the pixels that changed. Step through it at your own pace, or press play and turn on **narration** to have your browser read the captions aloud. |
| **🎞️ Animation previews** | In animation lessons: looping previews you can pause, step frame by frame, slow down with an FPS slider and view with onion skin. |
| **🎬 Watch** | An optional, hand-picked video from a well-known pixel-art educator. Every video ID is checked so it actually exists. |
| **Try it** | A 5–10 minute exercise on a practice canvas right in the page. No install, and your drawing is saved in your browser. |
| **Common pitfalls** | The mistakes everybody makes once. Make them here, where they are cheap. |
| **Quiz** | 3–5 questions with explanations. Wrong answers are where the learning happens. |
| **Key takeaways** | The lesson on a sticky note. |

At the bottom of every lesson you can **mark it complete**. Progress is stored only in your browser
(`localStorage`): no account, no tracking, and the site works offline once loaded. Your dashboard
lives at [Your progress](/progress). Clearing your browser's site data resets it, so export the
drawings you care about as PNG.

Each module ends with a **lab**: a longer guided brief with a canvas already set to the right size
and palette, numbered steps, a reference solution to compare against, a self-review checklist and
stretch goals for doing it again in a desktop editor.

Want to doodle outside the lessons? The [Sketchbook](/sketchbook) has free canvases from 16×16 to
64×64.

### Try the walkthrough player

This is what a walkthrough looks like. Press **Next** (or play) to step through it. Turn on
narration if you like to listen instead of read. Watch the small 1× preview change as you go.

<PixelPlayer
  title="How a walkthrough works: an 8×8 smiley"
  :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b', w: '#f4f1e8' }"
  :steps="[
    { label: 'Empty canvas', rows: ['........', '........', '........', '........', '........', '........', '........', '........'], say: 'This is a walkthrough. Each step paints a little more of the image and explains why. This canvas is only eight by eight pixels.' },
    { label: 'Outline', rows: ['..kkkk..', '.k....k.', 'k......k', 'k......k', 'k......k', 'k......k', '.k....k.', '..kkkk..'], say: 'First the outline. The pixels that just changed are highlighted, so you always know what happened in this step.' },
    { label: 'Fill', rows: ['..kkkk..', '.kyyyyk.', 'kyyyyyyk', 'kyyyyyyk', 'kyyyyyyk', 'kyyyyyyk', '.kyyyyk.', '..kkkk..'], say: 'Then a flat yellow fill. One step, one idea. That is the rhythm of every walkthrough in the course.' },
    { label: 'Eyes', rows: ['..kkkk..', '.kyyyyk.', 'kykyykyk', 'kykyykyk', 'kyyyyyyk', 'kyyyyyyk', '.kyyyyk.', '..kkkk..'], say: 'Two pixels tall for each eye. At this size a single pixel is a whole feature, so every placement matters.' },
    { label: 'Smile', rows: ['..kkkk..', '.kyyyyk.', 'kykyykyk', 'kykyykyk', 'kyyyyyyk', 'kykyykyk', '.kykkyk.', '..kkkk..'], say: 'Four pixels make the smile: two corners and a short bottom. Move one of them and the mood changes.' },
    { label: 'Shade and judge', rows: ['..kkkk..', '.kwyyyk.', 'kykyykyk', 'kykyykok', 'kyyyyyok', 'kykyykok', '.kykkok.', '..kkkk..'], say: 'Finally an orange shadow on the right and one white highlight on the upper left. Now look at the small preview: that is how people will really see it.' },
  ]"
/>

### Try an animation preview

Animation lessons use previews like this one. Pause it, step through the two frames and drag the
FPS slider to feel how timing changes the mood. The open-eye frame is **held** for many ticks and
the closed-eye frame for only two: that is what makes it read as a quick blink.

<PixelAnim
  title="A blink: two frames, uneven timing"
  :fps="8"
  :colors="{ k: '#1a1423', y: '#ffd166', o: '#f08a4b', w: '#f4f1e8' }"
  :frames="[
    { rows: ['..kkkk..', '.kwyyyk.', 'kykyykyk', 'kykyykok', 'kyyyyyok', 'kykyykok', '.kykkok.', '..kkkk..'], hold: 12 },
    { rows: ['..kkkk..', '.kwyyyk.', 'kyyyyyyk', 'kykyykok', 'kyyyyyok', 'kykyykok', '.kykkok.', '..kkkk..'], hold: 2 },
  ]"
/>

### Try a quiz

<Quiz :questions="[
  { q: 'Where is your course progress stored?', options: ['On a course server, linked to your email', 'In a cloud drive', 'Only in your own browser (localStorage)'], answer: 2, explain: 'Progress and practice canvases live only in your browser. Nothing is sent anywhere, and clearing site data resets it.' },
  { q: 'What does the small copy in the corner of every figure show?', options: ['The art at its real 1× size', 'A thumbnail for printing', 'The previous step'], answer: 0, explain: 'Pixel art is drawn zoomed in but seen small. The 1× inset shows the truth, so get used to checking it.' },
]" />

## The course map

<CourseProgress compact />

The order is deliberate: **canvas → line → color → light → polish → sprites → texture → motion →
characters in motion → worlds → effects & UI → scenes → shipping → capstone → sceneries → living worlds → advanced animation →
cinematic effects → final project.** Each module builds
on the earlier ones, so the first six are best done in order. After that, every module overview
lists its prerequisites, so you can jump to what your project needs: animation, tiles or UI.

## Suggested schedule

Part 1 takes roughly **45–55 hours**: about 3–4 hours per module including the lab, and
around 8–10 hours for the capstone. Part 2 adds about **40–50 hours**: 5–6 hours per module, and
15–25 for the final project.

| Pace | Plan |
| --- | --- |
| **Steady** (recommended) | 3–5 hours a week for about 12 weeks. One or two lessons per sitting, the lab on a separate day while it is fresh, plus 10–15 minutes of daily doodling in the Sketchbook. |
| **Intensive** | Three focused weeks. Roughly one module per day, with the capstone over the last few days. |
| **Game-dev fast track** | 01 Pixels & Canvas → 02 Lines & Shapes → 03 Color → 04 Shading → 06 Sprites → 08 Animation → 10 Tiles → 13 Export. Add the others as your game needs them. |

::: tip 🖌️ Studio tip
Read the lesson, play the walkthrough, take the quiz **before** re-reading anything, then do the
lab another day. Spaced, hands-on practice beats one long binge every time. Small and often wins.
:::

## Before you start

1. [Set up your tools](/start/setup): the in-browser canvas works right away; optionally install a
   free desktop editor and set it up for pixel art.
2. Read [Thinking in pixels](/start/mindset): the habits every later module builds on.
3. Start [Module 01: Pixels & Canvas](/modules/01-pixels-canvas/).

## Getting help

- **Something is wrong or unclear on a page?** Open an issue in the course repository and include
  the page URL, what you expected and, if it is about a drawing, a PNG export.
- **Want feedback on your art?** Post it to a pixel-art community such as r/PixelArt or Lospec
  (see [Further resources](/reference/resources)). Say what you were trying to do and ask a
  specific question: "does the light direction read?" gets better answers than "thoughts?".
- **Need a quick answer?** The [Reference](/reference/) section has decision guides, cheat sheets,
  the course palettes and a glossary of every term used in the course.
