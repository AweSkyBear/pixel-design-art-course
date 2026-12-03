# Lab: a 4-direction walk cycle

> Build a looping side-view walk cycle for your own character, with contact, down, passing and up
> poses, a head bob and opposite arm swing. Stretch goal: add front and back views for a full
> 4-direction set.

**Time:** about 2 hours (side view 60–75 min, the other directions as a stretch).
**You need:** the lessons of this module, especially [The walk cycle](/modules/09-character-animation/01-walk-cycle).
A character from [Lab: a 32×32 hero](/modules/06-sprites/lab) is ideal, but a simple new one is fine.

## The goal

| Required | Stretch |
| --- | --- |
| Side view facing right, **6 or 8 frames**, looping | Front view (walking toward the camera), 4 frames |
| Contact, down, passing, up (down/up optional for 6 frames) | Back view (walking away), 4 frames |
| Far limbs darker, arms opposite to legs | Facing left (mirror the side view, then fix asymmetric details) |
| A 1-pixel head bob, twice per cycle | Export everything as one sprite sheet |

## Your canvas

The editor below is **32×32** with animation enabled, so you have room for a character up to
about 24 px tall plus space for the stride. Your work is saved in this browser. Use the export
button to download a PNG sprite sheet when you are done.

<PixelEditor :width="32" :height="32" palette="craft16" id="m09-lab-walk" animate :fps="10" title="Lab: walk cycle" />

## Steps

1. **Pick or draw the character (10 min).** Draw an idle, standing pose. Keep it simple: a clear
   head, torso, two legs, two arms. Decide which side is "near" and which is "far" and darken the
   far leg and far arm one step. *Look for:* at 1× you can tell the two legs apart.
2. **Contact pose (10 min).** Duplicate the idle frame. Move the near leg forward and the far leg
   back until both feet touch the ground with the widest stride. Swing the near arm back and the
   far arm forward. *Look for:* a clear upside-down V of legs and an X of arms and legs.
3. **Passing pose (10 min).** New frame. The near leg is straight under the body (it carries the
   weight); the far leg is lifted with a bent knee, foot off the ground. Arms near the middle.
   *Look for:* a pose that is clearly different from contact, not just a smaller stride.
4. **Down and up (15 min, skip one for a 6-frame cycle).** Between contact and passing add the
   **down** pose: front knee bent, whole upper body 1 px lower. Between passing and the next
   contact add **up**: support leg pushing from the toe, upper body 1 px higher. *Look for:* the
   head moves exactly one pixel, together with the torso and arms.
5. **Second half (10 min).** Duplicate your 3–4 frames and swap the legs and arms: the far leg
   is now forward in contact, and so on. Remember to keep the far limbs darker. *Look for:* the
   second contact mirrors the first.
6. **Play and fix (15 min).** Turn on onion skinning, play at 8–10 fps and watch one foot at a
   time. The planted foot should slide back at an even speed. Fix pops, jitters and limbs that
   change length.
7. **Timing check.** One full cycle should take about 0.7–1 s. With 8 frames, try 10 fps; with
   6 frames, try 8 fps.

::: details Reference solution
This is the course character Pip (16×16) walking with 8 frames at 10 fps:

<PixelAnim
  title="Reference: side walk, facing right"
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

The same frames as a sprite sheet:

<PixelArt caption="The side-view cycle as a 4 by 2 sprite sheet, read left to right, top to bottom." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
  '.....................................................kkkkk......',
  '.....kkkkk...........................kkkkk..........krrrrrk.....',
  '....krrrrrk..........kkkkk..........krrrrrk........krrrrrrrk....',
  '...krrrrrrrk........krrrrrk........krrrrrrrk.......krdsssksk....',
  '...krdsssksk.......krrrrrrrk.......krdsssksk.......kdssssssk....',
  '...kdssssssk.......krdsssksk.......kdssssssk........kdsssk......',
  '....kdsssk.........kdssssssk........kdsssk..........kbbbbk......',
  '....kbbbbk..........kdsssk..........kbbbbk..........kncbbk......',
  '....kncbbk..........kbbbbk..........kncbbk..........knbcbk......',
  '....kcbbbk..........kncbbk..........kncbbk..........knnbsk......',
  '....snnbbk..........kcbbbk..........knsbbk...........uupp.......',
  '....pp..uu..........snnbbk...........ppuu............uu.pp......',
  '...pp....uu..........pp.uu..........pp.uu...........uu...pp.....',
  '...p......u.........pp...uu........pp..uu...........uu...pkk....',
  '..pp......uu........p....uu.......kk...uu..........uu...........',
  '..kk......ukk......kk....ukk...........ukk.........kk...........',
  '.....................................................kkkkk......',
  '.....kkkkk...........................kkkkk..........krrrrrk.....',
  '....krrrrrk..........kkkkk..........krrrrrk........krrrrrrrk....',
  '...krrrrrrrk........krrrrrk........krrrrrrrk.......krdsssksk....',
  '...krdsssksk.......krrrrrrrk.......krdsssksk.......kdssssssk....',
  '...kdssssssk.......krdsssksk.......kdssssssk........kdsssk......',
  '....kdsssk.........kdssssssk........kdsssk..........kbbbbk......',
  '....kbbbbk..........kdsssk..........kbbbbk..........kncbbk......',
  '....kncbbk..........kbbbbk..........kncbbk..........kcbbbk......',
  '....knbcbk..........kncbbk..........kncbbk..........snnbbk......',
  '....knnbsk..........knbcbk..........knsbbk...........ppuu.......',
  '....uu..pp..........knnbsk...........uupp............pp.uu......',
  '...uu....pp..........uu.pp..........uu.pp...........pp...uu.....',
  '...u......p.........uu...pp........uu..pp...........pp...ukk....',
  '..uu......pp........u....pp.......kk...pp..........pp...........',
  '..kk......pkk......kk....pkk...........pkk.........kk...........',
]" />

Stretch goal reference: front, back and left views. The front and back cycles use only 4
frames: a neutral pose, a step with one foot raised and the body 1 px lower, the neutral pose
again, and the other foot. The hands swing by moving one pixel up and down.

<div class="pixel-row">
<PixelAnim
  title="Reference: walking toward the camera"
  :fps="6"
  :colors="{ k: '#1a1423', u: '#6b4e71', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }"
  :frames="[
    ['.....kkkkkk.....', '....krrrrrrk....', '...krrrrrrrrk...', '...krssssssrk...', '...krskssksrk...', '....kssssssk....', '....kbbbbbbk....', '...kcbbbbbbck...', '...kcbbbbbbck...', '...ksnnnnnnsk...', '.....uu..uu.....', '.....uu..uu.....', '.....uu..uu.....', '.....uu..uu.....', '.....kk..kk.....', '................'],
    ['................', '.....kkkkkk.....', '....krrrrrrk....', '...krrrrrrrrk...', '...krssssssrk...', '...krskssksrk...', '....kssssssk....', '....kbbbbbbk....', '...kcbbbbbbck...', '...kcbbbbbbck...', '...ksnnnnnnkk...', '.....uu..uus....', '.....uu..uu.....', '.....kk..uu.....', '.........kk.....', '................'],
    ['.....kkkkkk.....', '....krrrrrrk....', '...krrrrrrrrk...', '...krssssssrk...', '...krskssksrk...', '....kssssssk....', '....kbbbbbbk....', '...kcbbbbbbck...', '...kcbbbbbbck...', '...ksnnnnnnsk...', '.....uu..uu.....', '.....uu..uu.....', '.....uu..uu.....', '.....uu..uu.....', '.....kk..kk.....', '................'],
    ['................', '.....kkkkkk.....', '....krrrrrrk....', '...krrrrrrrrk...', '...krssssssrk...', '...krskssksrk...', '....kssssssk....', '....kbbbbbbk....', '...kcbbbbbbck...', '...kcbbbbbbck...', '...kknnnnnnsk...', '....suu..uu.....', '.....uu..uu.....', '.....uu..kk.....', '.....kk.........', '................'],
  ]"
/>
<PixelAnim
  title="Reference: walking away"
  :fps="6"
  :colors="{ k: '#1a1423', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }"
  :frames="[
    ['.....kkkkkk.....', '....krrrrrrk....', '...krrrrrrrrk...', '...krrrrrrrrk...', '...kdrrrrrrdk...', '....kddddddk....', '....kbbbbbbk....', '...kcbbbbbbck...', '...kcbbbbbbck...', '...ksnnnnnnsk...', '.....uu..uu.....', '.....uu..uu.....', '.....uu..uu.....', '.....uu..uu.....', '.....kk..kk.....', '................'],
    ['................', '.....kkkkkk.....', '....krrrrrrk....', '...krrrrrrrrk...', '...krrrrrrrrk...', '...kdrrrrrrdk...', '....kddddddk....', '....kbbbbbbk....', '...kcbbbbbbck...', '...kcbbbbbbck...', '...kknnnnnnsk...', '....suu..uu.....', '.....uu..uu.....', '.....uu..kk.....', '.....kk.........', '................'],
    ['.....kkkkkk.....', '....krrrrrrk....', '...krrrrrrrrk...', '...krrrrrrrrk...', '...kdrrrrrrdk...', '....kddddddk....', '....kbbbbbbk....', '...kcbbbbbbck...', '...kcbbbbbbck...', '...ksnnnnnnsk...', '.....uu..uu.....', '.....uu..uu.....', '.....uu..uu.....', '.....uu..uu.....', '.....kk..kk.....', '................'],
    ['................', '.....kkkkkk.....', '....krrrrrrk....', '...krrrrrrrrk...', '...krrrrrrrrk...', '...kdrrrrrrdk...', '....kddddddk....', '....kbbbbbbk....', '...kcbbbbbbck...', '...kcbbbbbbck...', '...ksnnnnnnkk...', '.....uu..uus....', '.....uu..uu.....', '.....kk..uu.....', '.........kk.....', '................'],
  ]"
/>
<PixelAnim
  title="Reference: facing left (mirrored)"
  :fps="10"
  :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', d: '#7a2e3a', r: '#c83f49', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }"
  :frames="[
    ['................', '......kkkkk.....', '.....krrrrrk....', '....krrrrrrrk...', '....ksksssdrk...', '....kssssssdk...', '......ksssdk....', '......kbbbbk....', '......kbbcnk....', '......kbbbck....', '......kbbnns....', '......uu..pp....', '.....uu....pp...', '.....u......p...', '....uu......pp..', '...kku......kk..'],
    ['................', '................', '......kkkkk.....', '.....krrrrrk....', '....krrrrrrrk...', '....ksksssdrk...', '....kssssssdk...', '......ksssdk....', '......kbbbbk....', '......kbbcnk....', '......kbbbck....', '......kbbnns....', '......uu.pp.....', '.....uu...pp....', '.....uu....p....', '....kku....kk...'],
    ['................', '......kkkkk.....', '.....krrrrrk....', '....krrrrrrrk...', '....ksksssdrk...', '....kssssssdk...', '......ksssdk....', '......kbbbbk....', '......kbbcnk....', '......kbbcnk....', '......kbbsnk....', '.......uupp.....', '.......uu.pp....', '.......uu..pp...', '.......uu...kk..', '......kku.......'],
    ['......kkkkk.....', '.....krrrrrk....', '....krrrrrrrk...', '....ksksssdrk...', '....kssssssdk...', '......ksssdk....', '......kbbbbk....', '......kbbcnk....', '......kbcbnk....', '......ksbnnk....', '.......ppuu.....', '......pp.uu.....', '.....pp...uu....', '....kkp...uu....', '...........uu...', '...........kk...'],
    ['................', '......kkkkk.....', '.....krrrrrk....', '....krrrrrrrk...', '....ksksssdrk...', '....kssssssdk...', '......ksssdk....', '......kbbbbk....', '......kbbcnk....', '......kbcbnk....', '......ksbnnk....', '......pp..uu....', '.....pp....uu...', '.....p......u...', '....pp......uu..', '...kkp......kk..'],
    ['................', '................', '......kkkkk.....', '.....krrrrrk....', '....krrrrrrrk...', '....ksksssdrk...', '....kssssssdk...', '......ksssdk....', '......kbbbbk....', '......kbbcnk....', '......kbcbnk....', '......ksbnnk....', '......pp.uu.....', '.....pp...uu....', '.....pp....u....', '....kkp....kk...'],
    ['................', '......kkkkk.....', '.....krrrrrk....', '....krrrrrrrk...', '....ksksssdrk...', '....kssssssdk...', '......ksssdk....', '......kbbbbk....', '......kbbcnk....', '......kbbcnk....', '......kbbsnk....', '.......ppuu.....', '.......pp.uu....', '.......pp..uu...', '.......pp...kk..', '......kkp.......'],
    ['......kkkkk.....', '.....krrrrrk....', '....krrrrrrrk...', '....ksksssdrk...', '....kssssssdk...', '......ksssdk....', '......kbbbbk....', '......kbbcnk....', '......kbbbck....', '......kbbnns....', '.......uupp.....', '......uu.pp.....', '.....uu...pp....', '....kku...pp....', '...........pp...', '...........kk...'],
  ]"
/>
</div>
:::

## Self-review checklist

- [ ] The cycle loops without a pop between the last and first frame.
- [ ] Contact and passing are clearly different silhouettes.
- [ ] Far leg and far arm are darker than near ones at every frame.
- [ ] Arms swing **opposite** to the legs.
- [ ] The head bobs exactly 1 px, **twice** per cycle, on the down and up poses.
- [ ] Limbs keep the same length across frames (no stretching legs).
- [ ] At 1× size, the walk reads from across the room.

## Exercises

1. **Mood walks.** Duplicate your cycle and make a *tired* version (head lower, smaller stride,
   slower fps) and a *proud* version (chest up, bigger arm swing, 2 px bob).
2. **4-frame version.** Remove the down and up frames. Does it still read? At which fps?
3. **Stride vs speed.** In a game the sprite moves across the screen. If your character moves 1 px
   per frame at 10 fps, measure how far the planted foot slides backward per frame. Adjust the
   stride until the foot looks planted.

## Stretch goals

- **Front and back views.** Walking toward the camera, the legs alternate stepping up 1 px and
  the body bobs. Walking away is the same pose with the face replaced by hair.
- **Facing left.** Flip the side frames horizontally, then fix anything that should not flip
  (a sword on the belt, a scar, a parting in the hair).
- **Do it in a desktop editor.** In **Aseprite** use tags for each direction, onion skin and
  *File → Export Sprite Sheet*. In **LibreSprite** the workflow is almost identical. In
  **Pixelorama** use the animation timeline and *Export → Spritesheet*. See
  [Set up your tools](/start/setup).
- **Run cycle.** Turn the walk into a 6-frame run with lean and an airborne frame (see
  [Runs & jumps](/modules/09-character-animation/02-run-jump)).

## What you practiced

- Breaking a walk into **contact, down, passing and up**, then mirroring the second half.
- Separating **near and far limbs** with value and swinging **arms against legs**.
- Using a **1-pixel bob** and onion skinning to give weight and catch errors.
- Matching **frame count, fps and cycle time**, and (stretch) planning a multi-direction set.
