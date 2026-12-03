# Module 11 · Effects & UI

> Make your game feel alive and readable: explosions, fire, water and magic that pop on screen,
> plus fonts, panels, buttons and HUD icons that belong to the same world as your sprites.

<PixelAnim title="A campfire from lesson 2" caption="Four frames: still base, swaying tip, a rising tongue and an ember." :fps="8" :colors="{ k: '#1a1423', p: '#3d2b4a', m: '#6b4e71', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', o: '#f08a4b', y: '#ffd166' }" :frames="[
  { hold: 1, rows: [
    '............',
    '............',
    '.......r....',
    '...y..rod...',
    '.....dror...',
    '....rrood...',
    '...droord...',
    '..droyord...',
    '..rooyord...',
    '.drooyoord..',
    '.droywyord..',
    '.droywyoord.',
    '.droywwyord.',
    '.rroywwyorr.',
    '.ppmmmmmmpp.',
    '.kppppppppk.',
  ] },
  { hold: 1, rows: [
    '............',
    '............',
    '....r.r.....',
    '....rrr.....',
    '...dror.....',
    '..droordy...',
    '..droord....',
    '..droyord...',
    '..droyoord..',
    '..droyyorr..',
    '..droywyord.',
    '..rooywyord.',
    '.droywwyord.',
    '.rroywwyorr.',
    '.ppmmmmmmpp.',
    '.kppppppppk.',
  ] },
  { hold: 1, rows: [
    '......o.....',
    '..y...o.....',
    '....r.......',
    '...dor......',
    '...rord.....',
    '...drorr....',
    '...droord...',
    '...droyord..',
    '...droyoor..',
    '..drooyoord.',
    '..droywyord.',
    '.drooywyord.',
    '.droywwyord.',
    '.rroywwyorr.',
    '.ppmmmmmmpp.',
    '.kppppppppk.',
  ] },
  { hold: 1, rows: [
    '............',
    '............',
    '.....r......',
    '.....rrd....',
    '.....rordy..',
    '....droord..',
    '....droord..',
    '...droyord..',
    '..drooyord..',
    '..rroyyord..',
    '.droywyord..',
    '.droywyoor..',
    '.droywwyord.',
    '.rroywwyorr.',
    '.ppmmmmmmpp.',
    '.kppppppppk.',
  ] },
]" />

## What you'll learn

- The three phases of every effect (**burst, peak, dissipation**) and why timing should be
  **fast in, slow out**.
- How to make effects glow with a **bright core and dark edges**, faking additive light with a
  fixed palette.
- The behaviour and frame recipes for **fire, smoke, water splashes, sparkles and magic circles**.
- How to design readable **pixel fonts** at 3×5 and 5×7, with spacing and kerning.
- How to build **9-slice panels**, **button states**, **health bars** and a consistent **HUD icon
  set**.

## Why it matters

Effects and interface are what the player looks at most and remembers longest. A hit with no
effect feels weightless; a menu with blurry text looks unfinished. Both are surprisingly
rule-driven, which makes them a great place to get big results from small, deliberate pixel
decisions.

## Lessons

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | [VFX basics: shape, timing & dissipation](/modules/11-effects-ui/01-vfx-basics) | Burst, peak, dissipation; bright core, dark edges; fast in, slow out. |
| 2 | [Fire, water, smoke & magic](/modules/11-effects-ui/02-fire-water-magic) | Recipes for the five effects every game needs. |
| 3 | [Pixel fonts & lettering](/modules/11-effects-ui/03-pixel-fonts) | Original, readable letters at 3×5 and 5×7. |
| 4 | [UI panels, 9-slices, buttons & HUDs](/modules/11-effects-ui/04-ui-panels-icons) | Panels that stretch, buttons that respond, HUDs that read at a glance. |
| Lab | [An explosion and a HUD](/modules/11-effects-ui/lab) | Animate a 24×24 explosion and design a matching HUD strip. |

## Prerequisites

- [Module 03 · Color & Palettes](/modules/03-color/): hue-shifted ramps are the backbone of every effect.
- [Module 08 · Animation Fundamentals](/modules/08-animation/):
  frames, timing and holds. Effects are short animations, so timing is half the craft.
- Your editor of choice (see [setup](/start/setup)) with an animation timeline.

## The lab

You will animate a **24×24 explosion** (burst, peak, smoke and debris, with holds for timing) and
design a **64×16 HUD strip** with a health bar, icons and numbers in your own pixel font, all in
the course palette so that both pieces look like they come from the same game.
