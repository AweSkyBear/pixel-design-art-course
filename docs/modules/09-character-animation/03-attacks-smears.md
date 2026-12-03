# Attacks, impact & smear frames

> After this lesson you can animate a punchy attack with anticipation, action and recovery, sell
> the hit with an impact frame and hit-stop, and use a smear frame to show speed.

## Why it matters

In an action game, the attack is the moment the player is most focused on the screen. It has
to read instantly (where does it hit, and when?) and it has to *feel* strong. Beginners usually
draw an attack as three evenly timed poses: arm back, arm forward, arm back. It looks like a
slideshow and lands like a pillow.

The fix is not more frames. It is **timing**, a few **special frames** that do not look like
normal poses at all, and a little cooperation from the thing being hit.

## Anticipation, action, recovery

Every attack has the same three beats you met in the jump:

<div class="pixel-row">
<PixelArt caption="Anticipation: lean back, sword cocked behind, body low." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', e: '#a8a0b8', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', y: '#ffd166', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
  '........................',
  '........................',
  '......kkkkk.............',
  '.....krrrrrk............',
  '....krrrrrrrk...........',
  '....krdsssksk...........',
  '.uuuudssssssk...........',
  'weeeeyssssk.............',
  '.....kcbbbk.............',
  '.....kncbbk.............',
  '.....knbbbk.............',
  '.....knnbbk.............',
  '.......pp.uu............',
  '......pp...uu...........',
  '......p....uu...........',
  '.....kk....ukk..........',
]" />
<PixelArt caption="Action: full extension, body leaning into the blow." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', e: '#a8a0b8', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', y: '#ffd166', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
  '........................',
  '.........kkkkk..........',
  '........krrrrrk.........',
  '.......krrrrrrrk........',
  '.......krdsssksk........',
  '.......kdssssssk........',
  '........kdsssk..........',
  '.......kbbbbk...........',
  '.......knccsyeeeeew.....',
  '.......knbbbkuuuuu......',
  '.......knnbbk...........',
  '......pp..uu............',
  '.....pp....uu...........',
  '.....p......u...........',
  '....pp......uu..........',
  '....kk......ukk.........',
]" />
<PixelArt caption="Recovery: the blade follows through and settles down." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', e: '#a8a0b8', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', y: '#ffd166', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
  '........................',
  '.......kkkkk............',
  '......krrrrrk...........',
  '.....krrrrrrrk..........',
  '.....krdsssksk..........',
  '.....kdssssssk..........',
  '......kdsssk............',
  '......kbbbbk............',
  '......kncbbk............',
  '......knbcbk............',
  '......knnbsk............',
  '......pp..uy............',
  '.....pp....ue...........',
  '.....p.....uue..........',
  '....pp......uue.........',
  '....kk......uukw........',
]" />
</div>

| Beat | What happens | Typical timing |
| --- | --- | --- |
| **Anticipation** | Wind-up: weight shifts back, weapon cocked, body low | Medium to long (3–6 ticks) |
| **Action** | The strike itself, often only 1–2 frames | Very short (1–2 ticks) |
| **Contact / hold** | The pose at full extension, where the hit lands | Held (3–5 ticks) |
| **Recovery** | Follow-through and return to ready | Medium (3–6 ticks) |

The key insight: **the action is the shortest part**. The eye does not need to see the sword
travel; it needs to see where it started and where it ended, with something in between that
says "fast". Long anticipation and a held contact pose are what the player actually perceives.

::: tip 🎮 In real games
Designers talk about **startup**, **active** and **recovery** frames: the same three beats in
gameplay terms. Startup is when the player is committed but cannot hit yet, active is when the
hitbox exists, recovery is when the player is vulnerable. Heavy weapons get long startup and
recovery; fast daggers get short ones. Your timing is part of the game balance.
:::

## Smear frames

At game speed, a sword that jumps from behind the head to full extension in one frame simply
**teleports**. The eye loses track of it. Film blurs fast motion; pixel art fakes that blur with
a **smear frame**: a single frame where the moving object is stretched along its path.

<div class="pixel-row">
<PixelArt verdict="bad" caption="No smear: at game speed the sword just teleports from behind to in front." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', e: '#a8a0b8', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', y: '#ffd166', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
  '........................',
  '.........kkkkk..........',
  '........krrrrrk.........',
  '.......krrrrrrrk........',
  '.......krdsssksk........',
  '.......kdssssssk........',
  '........kdsssk..........',
  '.......kbbbbk...........',
  '.......knccsyeeeeew.....',
  '.......knbbbkuuuuu......',
  '.......knnbbk...........',
  '......pp..uu............',
  '.....pp....uu...........',
  '.....p......u...........',
  '....pp......uu..........',
  '....kk......ukk.........',
]" />
<PixelArt verdict="good" caption="Smear frame: a bright arc fills the path of the blade for one tick." :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', e: '#a8a0b8', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', y: '#ffd166', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }" :rows="[
  '........................',
  '........kkkkk...........',
  '.......krrrrrk..........',
  '......krrrrrrrk.........',
  '......krdsssksk.........',
  '......kdssssswwww.......',
  '.......kdssskccccwwwww..',
  '...wwwwkbbbbkcccccccww..',
  '...ccccknccsyeeeewbbww..',
  '...bbbbknbbbkuuuu.......',
  '.......knnbbk...........',
  '......pp..uu............',
  '.....pp....uu...........',
  '.....p......u...........',
  '....pp......uu..........',
  '....kk......ukk.........',
]" />
</div>

A smear in pixel art is usually:

- A **bright arc or wedge** that fills the path of the weapon, from where it was to where it is going.
- **Thin at the trailing end, thick and bright at the leading end**, like a comet.
- Drawn with light, clean colors (white, pale blue, a light version of the weapon color) and
  **no outline**, so it reads as motion rather than an object.
- Shown for **one tick only**. Any longer and the eye reads it as a strange solid shape.

Smears look odd when you step through frames one by one. That is fine: they are designed for
motion, not for still screenshots. Judge them playing at full speed.

::: tip 🖌️ Studio tip
In Aseprite, LibreSprite or Pixelorama, put the smear on its **own layer**. You can then lower
its opacity to check the pose underneath, toggle it on and off to compare, or reuse the same arc
for several attacks. In the in-browser editor, draw it last on a duplicated frame.
:::

## The full swing

Here is the whole attack, with real timing. Notice how long it stays cocked back, how the smear
flashes for a single tick and how the strike pose is held:

<PixelAnim
  title="Sword swing with smear"
  caption="Slow wind-up (4 ticks), a 1-tick smear, a held strike, then a calm recovery."
  :fps="12"
  :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', e: '#a8a0b8', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', y: '#ffd166', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }"
  :frames="[
    { rows: ['........................', '.......kkkkk............', '......krrrrrk...........', '.....krrrrrrrk..........', '.....krdsssksk.w........', '.....kdsssssske.........', '......kdsssk.e.u........', '......kbbbbke.u.........', '......kncbby.u..........', '......knbcsk............', '......knnbbk............', '.......ppuu.............', '.......ppuu.............', '.......ppuu.............', '.......ppuu.............', '.......kkukk............'], hold: 4 },
    { rows: ['........................', '........................', '......kkkkk.............', '.....krrrrrk............', '....krrrrrrrk...........', '....krdsssksk...........', '.uuuudssssssk...........', 'weeeeyssssk.............', '.....kcbbbk.............', '.....kncbbk.............', '.....knbbbk.............', '.....knnbbk.............', '.......pp.uu............', '......pp...uu...........', '......p....uu...........', '.....kk....ukk..........'], hold: 4 },
    { rows: ['........................', '........kkkkk...........', '.......krrrrrk..........', '......krrrrrrrk.........', '......krdsssksk.........', '......kdssssswwww.......', '.......kdssskccccwwwww..', '...wwwwkbbbbkcccccccww..', '...ccccknccsyeeeewbbww..', '...bbbbknbbbkuuuu.......', '.......knnbbk...........', '......pp..uu............', '.....pp....uu...........', '.....p......u...........', '....pp......uu..........', '....kk......ukk.........'], hold: 1 },
    { rows: ['........................', '.........kkkkk..........', '........krrrrrk.........', '.......krrrrrrrk........', '.......krdsssksk........', '.......kdssssssk........', '........kdsssk..........', '.......kbbbbk...........', '.......knccsyeeeeew.....', '.......knbbbkuuuuu......', '.......knnbbk...........', '......pp..uu............', '.....pp....uu...........', '.....p......u...........', '....pp......uu..........', '....kk......ukk.........'], hold: 4 },
    { rows: ['........................', '.......kkkkk............', '......krrrrrk...........', '.....krrrrrrrk..........', '.....krdsssksk..........', '.....kdssssssk..........', '......kdsssk............', '......kbbbbk............', '......kncbbk............', '......knbcbk............', '......knnbsk............', '......pp..uy............', '.....pp....ue...........', '.....p.....uue..........', '....pp......uue.........', '....kk......uukw........'], hold: 4 },
    { rows: ['........................', '.......kkkkk............', '......krrrrrk...........', '.....krrrrrrrk..........', '.....krdsssksk.w........', '.....kdsssssske.........', '......kdsssk.e.u........', '......kbbbbke.u.........', '......kncbby.u..........', '......knbcsk............', '......knnbbk............', '.......ppuu.............', '.......ppuu.............', '.......ppuu.............', '.......ppuu.............', '.......kkukk............'], hold: 3 },
  ]"
/>

And the same poses with even timing and no smear, for comparison:

<PixelAnim
  title="Same swing, even timing, no smear"
  caption="Every frame shown for the same time and no smear: the swing feels like a slideshow."
  :fps="6"
  :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', e: '#a8a0b8', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', y: '#ffd166', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }"
  :frames="[
    ['........................', '.......kkkkk............', '......krrrrrk...........', '.....krrrrrrrk..........', '.....krdsssksk.w........', '.....kdsssssske.........', '......kdsssk.e.u........', '......kbbbbke.u.........', '......kncbby.u..........', '......knbcsk............', '......knnbbk............', '.......ppuu.............', '.......ppuu.............', '.......ppuu.............', '.......ppuu.............', '.......kkukk............'],
    ['........................', '........................', '......kkkkk.............', '.....krrrrrk............', '....krrrrrrrk...........', '....krdsssksk...........', '.uuuudssssssk...........', 'weeeeyssssk.............', '.....kcbbbk.............', '.....kncbbk.............', '.....knbbbk.............', '.....knnbbk.............', '.......pp.uu............', '......pp...uu...........', '......p....uu...........', '.....kk....ukk..........'],
    ['........................', '.........kkkkk..........', '........krrrrrk.........', '.......krrrrrrrk........', '.......krdsssksk........', '.......kdssssssk........', '........kdsssk..........', '.......kbbbbk...........', '.......knccsyeeeeew.....', '.......knbbbkuuuuu......', '.......knnbbk...........', '......pp..uu............', '.....pp....uu...........', '.....p......u...........', '....pp......uu..........', '....kk......ukk.........'],
    ['........................', '.......kkkkk............', '......krrrrrk...........', '.....krrrrrrrk..........', '.....krdsssksk..........', '.....kdssssssk..........', '......kdsssk............', '......kbbbbk............', '......kncbbk............', '......knbcbk............', '......knnbsk............', '......pp..uy............', '.....pp....ue...........', '.....p.....uue..........', '....pp......uue.........', '....kk......uukw........'],
  ]"
/>

## Impact frames and hit-stop

The attacker is only half of a satisfying hit. The other half is the **reaction** of the thing
that gets hit. Two tricks do most of the work.

### The impact (flash) frame

On the frame of contact, the target is drawn completely in **white** (or one bright color),
keeping only the outline, often with a small spark at the contact point. It is a single,
super-high-contrast frame that the eye cannot miss.

<div class="pixel-row">
<PixelArt caption="Before the hit: normal colors." :colors="{ k: '#1a1423', w: '#f4f1e8', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468' }" :rows="[
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '......kkkk......',
  '....kkggggkk....',
  '...kgwlgggggk...',
  '...kglggggggk...',
  '..kggggkggkgfk..',
  '..kggggkggkgfk..',
  '..kffffffffffk..',
  '..kkkkkkkkkkkk..',
]" />
<PixelArt caption="Impact frame: every fill pixel goes white, outline stays, a spark marks the contact point." :colors="{ k: '#1a1423', w: '#f4f1e8', o: '#f08a4b', y: '#ffd166' }" :rows="[
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '..o.............',
  '..y...kkkk......',
  'oywyokwwwwkk....',
  '..ykwwwwwwwwk...',
  '..okwwwwwwwwk...',
  '..kwwwwkwwkwwk..',
  '..kwwwwkwwkwwk..',
  '..kwwwwwwwwwwk..',
  '..kkkkkkkkkkkk..',
]" />
<PixelArt caption="Recoil: squashed and knocked one pixel back." :colors="{ k: '#1a1423', w: '#f4f1e8', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468' }" :rows="[
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '......kkkkkkk...',
  '.....kgggggggk..',
  '....kgwlggggggk.',
  '...kgglggkggkgfk',
  '...kfffffkffkffk',
  '..kkkkkkkkkkkkkk',
]" />
</div>

### Hit-stop

**Hit-stop** (also called hit-pause or freeze frames) means that for a few ticks after contact,
**both the attacker and the target freeze**. It feels like the blade cutting through resistance,
and it gives the player's brain time to register the hit. Big hits freeze longer than small ones.

<PixelAnim
  title="Impact flash and hit-stop"
  caption="The hit frame flashes white with a spark and freezes for four ticks (hit-stop) before the recoil."
  :fps="12"
  :colors="{ k: '#1a1423', w: '#f4f1e8', o: '#f08a4b', y: '#ffd166', f: '#2e5c4b', g: '#4d9b54', l: '#a7d468' }"
  :frames="[
    { rows: ['................', '................', '................', '................', '................', '................', '................', '................', '......kkkk......', '....kkggggkk....', '...kgwlgggggk...', '...kglggggggk...', '..kggggkggkgfk..', '..kggggkggkgfk..', '..kffffffffffk..', '..kkkkkkkkkkkk..'], hold: 6 },
    { rows: ['................', '................', '................', '................', '................', '................', '................', '..o.............', '..y...kkkk......', 'oywyokwwwwkk....', '..ykwwwwwwwwk...', '..okwwwwwwwwk...', '..kwwwwkwwkwwk..', '..kwwwwkwwkwwk..', '..kwwwwwwwwwwk..', '..kkkkkkkkkkkk..'], hold: 4 },
    { rows: ['................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '......kkkkkkk...', '.....kgggggggk..', '....kgwlggggggk.', '...kgglggkggkgfk', '...kfffffkffkffk', '..kkkkkkkkkkkkkk'], hold: 2 },
    { rows: ['................', '................', '................', '................', '................', '................', '................', '......kkkkk.....', '.....kgggggk....', '....kgwlgggk....', '....kglgggggk...', '...kggggggggk...', '...kgggkggkgfk..', '...kgggkggkgfk..', '...kfffffffffk..', '...kkkkkkkkkkk..'], hold: 2 },
    { rows: ['................', '................', '................', '................', '................', '................', '................', '................', '......kkkk......', '....kkggggkk....', '...kgwlgggggk...', '...kglggggggk...', '..kggggkggkgfk..', '..kggggkggkgfk..', '..kffffffffffk..', '..kkkkkkkkkkkk..'], hold: 4 },
  ]"
/>

In a game, hit-stop is usually done in code (pausing both animations for a few frames). As an
artist you plan for it by **holding** the contact frame and the flash frame, and by making sure
those frames look good when frozen.

::: warning Accessibility
Full-screen or large white flashes can be uncomfortable or unsafe for players with photosensitive
conditions. Keep flashes small (just the hit target) and short, and avoid rapid repeated flashing.
Many games add an option to reduce flashes.
:::

## ▶ Walkthrough

<PixelPlayer
  title="Keyframing a sword swing"
  :colors="{ k: '#1a1423', p: '#3d2b4a', u: '#6b4e71', e: '#a8a0b8', w: '#f4f1e8', d: '#7a2e3a', r: '#c83f49', y: '#ffd166', n: '#1f3f6e', b: '#3b7dd8', c: '#7fd1e8', s: '#d9a066' }"
  :steps="[
    { label: 'Ready pose', rows: ['........................', '.......kkkkk............', '......krrrrrk...........', '.....krrrrrrrk..........', '.....krdsssksk.w........', '.....kdsssssske.........', '......kdsssk.e.u........', '......kbbbbke.u.........', '......kncbby.u..........', '......knbcsk............', '......knnbbk............', '.......ppuu.............', '.......ppuu.............', '.......ppuu.............', '.......ppuu.............', '.......kkukk............'], say: 'Start from a ready pose: sword held forward and up, feet together. This is also the pose the attack returns to.' },
    { label: 'Anticipation', rows: ['........................', '........................', '......kkkkk.............', '.....krrrrrk............', '....krrrrrrrk...........', '....krdsssksk...........', '.uuuudssssssk...........', 'weeeeyssssk.............', '.....kcbbbk.............', '.....kncbbk.............', '.....knbbbk.............', '.....knnbbk.............', '.......pp.uu............', '......pp...uu...........', '......p....uu...........', '.....kk....ukk..........'], say: 'Anticipation: the body drops a pixel and leans back, the arm cocks the sword behind the head. The bigger the wind up, the stronger the hit will feel.' },
    { label: 'Strike', rows: ['........................', '.........kkkkk..........', '........krrrrrk.........', '.......krrrrrrrk........', '.......krdsssksk........', '.......kdssssssk........', '........kdsssk..........', '.......kbbbbk...........', '.......knccsyeeeeew.....', '.......knbbbkuuuuu......', '.......knnbbk...........', '......pp..uu............', '.....pp....uu...........', '.....p......u...........', '....pp......uu..........', '....kk......ukk.........'], say: 'Now jump straight to the strike: full extension, front foot forward, head leading. Draw the extremes first and the in-betweens later.' },
    { label: 'Recovery', rows: ['........................', '.......kkkkk............', '......krrrrrk...........', '.....krrrrrrrk..........', '.....krdsssksk..........', '.....kdssssssk..........', '......kdsssk............', '......kbbbbk............', '......kncbbk............', '......knbcbk............', '......knnbsk............', '......pp..uy............', '.....pp....ue...........', '.....p.....uue..........', '....pp......uue.........', '....kk......uukw........'], say: 'Recovery: the blade follows through downward and the body straightens. Without recovery the attack stops dead.' },
    { label: 'Smear frame', rows: ['........................', '........kkkkk...........', '.......krrrrrk..........', '......krrrrrrrk.........', '......krdsssksk.........', '......kdssssswwww.......', '.......kdssskccccwwwww..', '...wwwwkbbbbkcccccccww..', '...ccccknccsyeeeewbbww..', '...bbbbknbbbkuuuu.......', '.......knnbbk...........', '......pp..uu............', '.....pp....uu...........', '.....p......u...........', '....pp......uu..........', '....kk......ukk.........'], say: 'Between anticipation and strike we add one smear frame. A bright arc fills the whole path of the sword. It is shown for a single tick, so the eye reads it as motion blur.' },
    { label: 'Timing', say: 'Timing: hold the anticipation for four ticks, the smear for one, the strike for four, the recovery for four. Slow, fast, hold, settle.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="iiMClU3uBNE" title="How To Animate with Smear Frames!" author="Jesse J. Jones" />

This video uses traditional (non-pixel) animation, but every smear idea in it applies directly.

## Try it

Animate a punch or a staff jab on a 24×24 canvas. Keep the character simple.

1. Draw the **ready** pose and the **strike** pose (full extension) first.
2. Add an **anticipation** pose between them: fist pulled back, body leaning away.
3. Add a **recovery** pose after the strike.
4. Insert one **smear** frame between anticipation and strike: a pale wedge along the fist path.
5. Time it: anticipation long, smear one tick, strike held, recovery medium. Duplicate frames to
   create holds if your editor has no per-frame duration.

<PixelEditor :width="24" :height="24" palette="craft16" id="m09-l03-swing" animate :fps="12" title="Your attack" />

## Common pitfalls

::: warning Even timing
If every frame is shown equally long, nothing feels fast. Contrast is the point: slow, then
very fast, then hold.
:::

::: warning Smear held too long
A smear that stays on screen for two or more ticks becomes a solid object. One tick, then gone.
:::

::: warning No recovery
An attack that snaps straight back to idle feels weightless and unfinished. Let the weapon
follow through past the target and settle.
:::

::: warning Unreadable anticipation for enemies
Enemy attacks need **clear, longer anticipation** so players can react. If players complain an
enemy is unfair, the wind-up is often too short or too subtle.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which part of an attack is usually the shortest on screen?', options: ['Anticipation', 'Recovery', 'The idle before it', 'The action (the strike itself)'], answer: 3, explain: 'The strike is very fast, often 1 or 2 ticks; the anticipation and the held contact pose are what the eye reads.' },
  { q: 'How long should a smear frame be shown?', options: ['One tick', 'As long as the strike pose', 'At least half a second', 'It should loop'], answer: 0, explain: 'A smear works as motion blur only when it flashes by; longer and it reads as a solid shape.' },
  { q: 'What is hit-stop?', options: ['Stopping the music on a hit', 'Freezing attacker and target for a few ticks on contact', 'Removing the attack animation', 'A cooldown timer'], answer: 1, explain: 'The brief freeze makes hits feel heavy and gives the player time to register the impact.' },
  { q: 'What does an impact (flash) frame usually look like?', options: ['The target disappears', 'The target turns transparent', 'The target fill turns white or bright, outline kept, often with a spark', 'The background turns red'], answer: 2, explain: 'A single bright, high-contrast frame on contact is impossible to miss.' },
]" />

## Key takeaways

- Attacks follow **anticipation → action → contact hold → recovery**; the action is the fastest part.
- A **smear frame** is a bright arc along the weapon path, no outline, shown for **one tick**.
- **Impact flashes** and **hit-stop** on the target make hits feel strong.
- Timing is gameplay: longer wind-ups for heavy weapons and for enemies players must react to.
- Judge attacks **in motion at full speed**, not frame by frame.
