# Module 09: Character Animation

Your character can stand and breathe. Now it needs to walk across the world, run, jump and
fight. This module turns the principles from [Animation Fundamentals](/modules/08-animation/)
into the specific animations every game character needs.

<PixelAnim
  title="Pip walking (8 frames)"
  caption="An original 16×16 walk cycle: contact, down, passing, up, then the same four with the other leg."
  :fps="10"
  :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }"
  :frames="[
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '....pp..uu......', '...pp....uu.....', '...p......u.....', '..pp......uu....', '..kk......ukk...'],
    ['................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '.....pp.uu......', '....pp...uu.....', '....p....uu.....', '...kk....ukk....'],
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kncbbk......', '....knsbbk......', '.....ppuu.......', '....pp.uu.......', '...pp..uu.......', '..kk...uu.......', '.......ukk......'],
    ['.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '.....uupp.......', '.....uu.pp......', '....uu...pp.....', '....uu...pkk....', '...uu...........', '...kk...........'],
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '....uu..pp......', '...uu....pp.....', '...u......p.....', '..uu......pp....', '..kk......pkk...'],
    ['................', '................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....knbcbk......', '....knnbsk......', '.....uu.pp......', '....uu...pp.....', '....u....pp.....', '...kk....pkk....'],
    ['................', '.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kncbbk......', '....knsbbk......', '.....uupp.......', '....uu.pp.......', '...uu..pp.......', '..kk...pp.......', '.......pkk......'],
    ['.....kkkkk......', '....krrrrrk.....', '...krrrrrrrk....', '...krdsssksk....', '...kdssssssk....', '....kdsssk......', '....kbbbbk......', '....kncbbk......', '....kcbbbk......', '....snnbbk......', '.....ppuu.......', '.....pp.uu......', '....pp...uu.....', '....pp...ukk....', '...pp...........', '...kk...........'],
  ]"
/>

## What you'll learn

- The four key poses of a **walk cycle** and how to build 4-, 6- and 8-frame versions.
- How to turn a walk into a **run** and how to keyframe a **jump** with anticipation and landing.
- How to make **attacks** feel powerful with timing, **smear frames**, impact flashes and hit-stop.
- **Sub-pixel animation**: blinks, breathing, hair and cloth that move by changing colors.

## Why it matters

Players judge a character by how it moves long before they notice how it is shaded. A walk
with weight, a jump with a satisfying landing and an attack that *hits* make a game feel good to
control. These animations follow well-known recipes, and once you know them you can animate any
character in any style.

## Lessons

| # | Lesson | What you'll be able to do |
| --- | --- | --- |
| 1 | [The walk cycle](/modules/09-character-animation/01-walk-cycle) | Build a looping walk from contact, down, passing and up poses, with head bob and arm swing |
| 2 | [Runs & jumps](/modules/09-character-animation/02-run-jump) | Add lean and an airborne frame for runs; keyframe a jump with anticipation and squash |
| 3 | [Attacks, impact & smear frames](/modules/09-character-animation/03-attacks-smears) | Time an attack, draw a smear and sell hits with impact frames and hit-stop |
| 4 | [Sub-pixel animation](/modules/09-character-animation/04-subpixel-animation) | Animate blinks, breathing and sway by moving color instead of pixels |
| Lab | [Lab: a 4-direction walk cycle](/modules/09-character-animation/lab) | Animate your own character walking, with front and back views as a stretch |

## Prerequisites

- [Animation Fundamentals](/modules/08-animation/): frames, timing, onion skinning and the principles.
- A character sprite of your own helps, ideally from [Lab: a 32×32 hero](/modules/06-sprites/lab).

## The lab

In [the lab](/modules/09-character-animation/lab) you animate a full side-view walk for your own
character on a 32×32 canvas: contact, down, passing and up for both legs, with far limbs darker,
opposite arm swing and a one-pixel head bob. As a stretch, add front and back views for a
complete 4-direction walk set and export it as a sprite sheet.

Keywords from this module are collected in the [glossary](/reference/glossary).
