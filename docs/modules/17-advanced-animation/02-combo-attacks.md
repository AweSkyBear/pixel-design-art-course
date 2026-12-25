# Combo attacks that chain

> After this lesson you can plan and draw a three-hit combo in which every attack starts where the last one
> ended, each hit is bigger than the one before, and the player can break out at the right moments.

## Why it matters

One good sword swing is a solved problem: you drew it in
[Attacks, impact & smear frames](/modules/09-character-animation/03-attacks-smears). Play that swing three times
in a row and something odd happens. It gets weaker each time. The fighter snaps back to the start pose, the eye
learns the pattern, and hit three feels like a stutter.

A combo is not three attacks. It is **one sentence with three stresses**.

<PixelScene scene="courtyard-combo" caption="Six seconds, three contacts. Pause and step with the arrows around each contact (ticks 14, 29 and 57). The Moonlit palette shows how well the poses read." />

## Every ending is a beginning

After a swing the sword is somewhere. The cheapest and best-looking way to continue is to use that place as the
**anticipation** (the wind-up) of the next attack. Look at where the blade is at each contact:

<div class="pixel-row">
<PixelArt caption="Hit 1 ends low and in front." :colors="{ g: '#a8a0b8', k: '#1a1423', s: '#7fd1e8', m: '#7a2e3a', t: '#d9a066', b: '#3b7dd8', w: '#f4f1e8', n: '#1f3f6e', p: '#3d2b4a', v: '#6b4e71' }" :rows="[
  '..............................',
  '..............................',
  '..............................',
  '..............................',
  '..............................',
  '..............................',
  '..............................',
  '................ggggggg.......',
  '..............kkkkggggggs.....',
  '............gkmmmmkgggggggs...',
  '............kmmmmmmk..ggggss..',
  '............kmmttmtk...ggggss.',
  '.............ktmtmtk....gggss.',
  '.............kttttk......ggsss',
  '.............kbssk.......gggsw',
  '............kbbnnsk.......ggss',
  '............kbbnnbk.......ggss',
  '...........kbbbnnkkkk.....ggss',
  '...........kbbbnnnnwwkk..gggss',
  '...........kbbbbnnnnkwwkkggssw',
  '..........kpbbbbkkkk.kkwwkkssw',
  '.........kppnbbvvk.....kkwwkkw',
  '........kppppkvvvvk......kkwwk',
  '.......kppppk.kvvvvk.......kk.',
  '......kppppk...kvvvk..........',
  'vvvvvvkppkkvvvvvkvvkvvvvvvvvvv',
]" />
<PixelArt caption="Hit 2 starts there and rises." :colors="{ k: '#1a1423', w: '#f4f1e8', s: '#7fd1e8', g: '#a8a0b8', m: '#7a2e3a', t: '#d9a066', b: '#3b7dd8', n: '#1f3f6e', v: '#6b4e71', p: '#3d2b4a' }" :rows="[
  '...................k.ww.......',
  '..................kwkwwww.....',
  '..................kwksssww....',
  '.................kwk.sssssw...',
  '.................kwk.gggsssw..',
  '.................kwk.ggggsss..',
  '................kwk....ggggsw.',
  '..........kkkk..kwk.....gggss.',
  '.........kmmmmk.kwk......gggss',
  '........kmmmmmmkwk........ggss',
  '........kmmttmtbwk........gggs',
  '.........ktmtmtnnk........gggs',
  '.........kttttknnk........gggs',
  '..........kbbbnnnk........gggs',
  '..........kbnnnnk.........gggs',
  '..........kbbnbk..........ggg.',
  '..........knbbbk..........ggg.',
  '..........knbbbk.........gggg.',
  '..........knbbbk.........ggg..',
  '..........knbbbvk.......ggg...',
  '..........kpnbbvvk.....ggg....',
  '..........kpppvvvk....ggg.....',
  '.........kpppkkvvk...gg.......',
  '........kpppk.kvvk.gg.........',
  '........kpppk.kvvvk...........',
  'vvvvvvvvkppkvvvkvkvvvvvvvvvvvv',
]" />
<PixelArt caption="Hit 3 falls from the top, with the fattest arc." :colors="{ g: '#a8a0b8', s: '#7fd1e8', k: '#1a1423', m: '#7a2e3a', t: '#d9a066', w: '#f4f1e8', b: '#3b7dd8', n: '#1f3f6e', p: '#3d2b4a', v: '#6b4e71' }" :rows="[
  '..............................',
  '..............................',
  '..............................',
  '..............................',
  '..............................',
  '..............................',
  '..............................',
  '..............................',
  '...............ggsssss........',
  '.............ggggggggsss......',
  '...........ggggkkkkggggsss....',
  '..........ggggkmmmmkgggssss...',
  '.........ggggkmmmmmmkgggssss..',
  '.........ggggkmmttmtkgggsssw..',
  '........gggg..ktmtmtkggggsssw.',
  '........gg....kttttk..gggssss.',
  '.......ggg...kbbbsk...ggggsssw',
  '.......gg....kbnnnbk..gggssssw',
  '.......gg...kbbbnnk...gggsssww',
  '.......gg..kbbbbnnnkk.gggsssww',
  '.......g...kbbbbbnnnnkgggsssww',
  '.......g.kkpbbbbvvnnwkksssswww',
  '.......kkpppnbbvvvkkkwwkssswww',
  '......kppppppkkkvvvk.kkwkkwww.',
  '.....kpppppkk...kvvk...kwwkkw.',
  'vvvvvkppkkkvvvvvvkvkvvvvkkwwkv',
]" />
</div>

- **Hit 1** comes from behind the head and cuts down. It ends low, in front.
- **Hit 2** lets the blade keep falling behind the body, then rips upward. It ends high.
- **Hit 3** is already high. The fighter sinks, jumps, and drops the sword from the top.

Down, up, down. The direction **alternates**, so the eye never sees the same arc twice and the arms never travel
back through empty air. If two hits in a row share a direction, turn the body or change the weapon hand between them.

The body alternates as well. It is bent forward on 1, stretched tall on 2 and folded low on 3. Judge your
three contact poses as black silhouettes, side by side. If you can swap two of them without anyone noticing,
redraw one.

## Anticipation the player can read

The wind-up tells the viewer where the force comes from and tells an opponent when to dodge.

<div class="pixel-row">
<PixelArt verdict="good" caption="Weight on the back foot, blade behind the head: you know where the hit comes from." :colors="{ k: '#1a1423', w: '#f4f1e8', m: '#7a2e3a', b: '#3b7dd8', n: '#1f3f6e', t: '#d9a066', s: '#7fd1e8', v: '#6b4e71', p: '#3d2b4a' }" :rows="[
  '..............................',
  '..............................',
  '..............................',
  '..............................',
  'k.............................',
  'wkk...........................',
  'kwwkk.........................',
  '.kkwwkk..kkkk.................',
  '...kkwwkkmmmmk................',
  '.....kkwwmmmmmk...............',
  '.......kbwnbmtk...............',
  '........knnnntk...............',
  '........kttnnk................',
  '.........kbnnsk...............',
  '.........kbnnbsk..............',
  '.........knbnbsk..............',
  '.........knbbbsk..............',
  '..........knbbsk..............',
  '..........knbbbkk.............',
  '..........knbbbvvk............',
  '...........knbbvvvk...........',
  '...........kppvvvvk...........',
  '..........kpppkkvvk...........',
  '.........kppppkkvvvk..........',
  '.........kpppk..kvk...........',
  'vvvvvvvvvkppkvvvvkvvvvvvvvvvvv',
]" />
<PixelArt verdict="bad" caption="The body stands still and only the sword lifts a little. No force, no warning." :colors="{ k: '#1a1423', w: '#f4f1e8', m: '#7a2e3a', t: '#d9a066', b: '#3b7dd8', s: '#7fd1e8', n: '#1f3f6e', v: '#6b4e71', p: '#3d2b4a' }" :rows="[
  '..............................',
  '..............................',
  '..............................',
  '..............................',
  '..............................',
  '....................k.........',
  '...................kwk........',
  '...........kkkk....kwk........',
  '..........kmmmmk..kwk.........',
  '.........kmmmmmmk.kwk.........',
  '.........kmmttmtk.kwk.........',
  '..........ktmtmtkkwk..........',
  '..........kttttk.kwk..........',
  '..........kbbbsskkwk..........',
  '..........kbbnnbkwk...........',
  '..........kbbnnbbwk...........',
  '..........knbnnnnnk...........',
  '..........knbbnnkk............',
  '..........knbbbsk.............',
  '...........kbbbvk.............',
  '...........knbbvvk............',
  '...........kppvvvk............',
  '...........kpppvvk............',
  '..........kpppvvvk............',
  '..........kpppvvvk............',
  'vvvvvvvvvvkppkkvkvvvvvvvvvvvvv',
]" />
</div>

A useful wind-up has three signs: the weight goes **away** from the target, the blade is **outside** the body
outline, and the pose is held for at least two ticks. In a combo the wind-ups shrink for hits one and two, because the
previous attack has prepared them, and then grow very long for the finisher. That long breath is what makes it a finisher.

## The timing chart

Here is the whole scene at 15 frames per second. A **tick** is one frame of playback; a drawing can last several.

| Phase | Hit 1 | Hit 2 | Hit 3 |
| --- | --- | --- | --- |
| Wind-up | ticks 5 to 12 | 17 to 26 | 33 to 54 |
| Swing | 12 to 14 | 26 to 29 | 54 to 57 |
| Contact, held | 3 ticks | 4 ticks | 9 ticks |
| Blade arc, widest | 10 px | 11 px | 14 px |
| Dummy is pushed | 7 px | 10 px | 20 px |
| Extra | sparks | more straw | dust, shake, the hat flies off |

Read it from left to right: everything **escalates**. The hold grows from 3 to 9 ticks. The push almost triples. The
extras pile up at the end. But look at the swings: they stay at two or three ticks. **A bigger hit is not a slower
swing.** It has a longer preparation and a longer hold around an equally fast middle.

::: tip 🔍 Zoom out
Clap the rhythm while the scene plays: short, short, looong. If your own combo claps like a metronome, change
the holds before you touch a single pixel.
:::

## Contact, hit-stop and the smear

At a contact three things happen in the same tick:

1. **The attacker freezes** in the most extreme pose. This freeze is **hit-stop**. Hair and sash keep moving a little, so
   the picture does not look broken.
2. **The target flashes** in one flat light color for one tick (two for the finisher) and jumps to its pushed position.
3. **The smear reaches its largest size.** One tick later it is thinner, and then it is gone.

Paint the smear as a crescent on its own layer behind the fighter: bright and wide at the blade, thin and grey at the
tail. The first swing drawing shows it leading in; the contact drawing shows it complete. Two or three ticks per hit are plenty.
A crescent that stays for five ticks stops being speed and becomes an object.

Put the smear between target and fighter. Then it covers the dummy for an instant, which hides the jump in the
dummy's pose, but it never hides the fighter's face or hands.

## The target sells the hit

Switch the Dummy layer off in the scene and play again. The swings still look good, but they weigh nothing.

The dummy is fixed at its foot, so a hit **bends** it: the top moves most, the base not at all. After the hold it
swings back past the middle and wobbles, less each time, for about twenty ticks. Hit two arrives while hit one is still
wobbling, and that overlap is welcome. The hat waits one tick and then flies up on its own, which is follow-through
from [the last lesson](/modules/17-advanced-animation/01-secondary-motion). For a living enemy use the flinch frames from
[lesson 5](/modules/17-advanced-animation/05-hurt-death-transform).

## Recovery and cancel points

The **recovery** is the way back to the guard pose. In a film it is only a pause. In a game it is a price: while
recovering, the player cannot act. Designers therefore mark **cancel points**, the ticks on which a new input may
replace the rest of the animation.

| Cancel point | Player may | What you must draw |
| --- | --- | --- |
| End of the hold on hit 1 | start hit 2 or dodge | Contact pose that leads into both |
| End of the hold on hit 2 | start hit 3 or dodge | The same |
| Halfway through the last recovery | walk, dodge, attack | A pose with both feet under the body |

If the player presses nothing, each hit needs its own short way home. So a real combo is a tree with exits, not one
long strip: draw `hit 1 → return`, `hit 2 → return` and `hit 3 → return` as separate tags. Two or three drawings are
enough for the first two returns.

In the scene the last recovery starts at tick 66 and takes thirty ticks. The **body rises first, the sword
follows**. If everything returned at once, the fighter would look like a film played backwards.

## ▶ Walkthrough

<PixelScene scene="courtyard-combo" title="One combo, pose by pose" :steps="[
  { tick: 11, label: '1: coil', say: 'The weight moves to the back foot and the sword goes behind the head. The front foot is already lifting for the step.' },
  { tick: 14, label: '1: contact', say: 'Two ticks later the body has travelled more than ten pixels. The knee is deep, the arm is long, and the dummy is a white flash.' },
  { tick: 23, label: '2: use the ending', say: 'The blade simply keeps falling and swings behind the back leg. No trip back to the guard pose.' },
  { tick: 29, label: '2: contact', say: 'Now everything is tall. The arc runs from the ground to the sky, opposite to the first one.' },
  { tick: 43, label: '3: sink', say: 'A deep crouch. This is the longest preparation in the combo, more than twenty ticks with the jump.' },
  { tick: 52, label: '3: hang', say: 'At the top of the jump the fighter almost stops. The slower this moment is, the harder the fall looks.' },
  { tick: 57, label: '3: slam', say: 'The widest smear, a two tick flash, dust along the floor and a two pixel shake of the whole picture.' },
  { tick: 63, label: 'Hold', say: 'Nothing but the hat, the straw and the hair moves. Let the viewer enjoy the pose for nine ticks.' },
  { tick: 73, label: 'Recover', say: 'The body stands up first. The tip of the sword still touches the ground, then follows in an arc.' },
]" />

## Try it

Draw only the **three contact poses** of a combo of your own, one per frame, as flat silhouettes. Use a stick, an axe,
fists or a spear. Alternate the direction. Then add one wind-up pose before each contact: six drawings, and the combo is planned.

<PixelEditor :width="48" :height="48" palette="craft16" animate :fps="4" id="m17-l2-contacts" title="Three contacts, three wind-ups (48×48)" />

## Common pitfalls

- **Returning to guard between hits.** It costs time and kills the flow. Go from ending to wind-up directly.
- **Equal hits.** Same hold, same arc, same effect. Make a table like the one above and force each row to grow.
- **Sliding feet.** The body lunges, but one foot must stay planted during each swing. Change feet only between hits.
- **Effects everywhere.** If hit 1 already shakes the screen, the finisher has nothing left to say.
- **Weak silhouettes at contact.** The contact is on screen longest. Spend your drawing time there.

## Quiz

<Quiz :questions="[
  { q: 'Hit 1 ends with the sword low in front. What is the best start for hit 2?', options: ['Return to the guard pose, then swing', 'Repeat hit 1 a little faster', 'Let the blade fall behind the body and swing upward'], answer: 2, explain: 'The ending of one attack is the wind-up of the next. The direction also alternates.' },
  { q: 'How do you make the finisher feel strongest?', options: ['A longer wind-up and a longer hold around an equally fast swing', 'A slower swing with more in-between drawings', 'The same timing with a brighter sword'], answer: 0, explain: 'Weight comes from the contrast between a long preparation, a very fast middle and a long hold.' },
  { q: 'What is a cancel point?', options: ['The frame on which the enemy dies', 'A tick on which a new input may replace the rest of the animation', 'A frame you delete to save memory', 'The moment the smear disappears'], answer: 1, explain: 'Cancel points let players chain or dodge. The pose there must lead naturally into several others.' },
  { q: 'What should move during hit-stop?', options: ['Nothing at all', 'The legs', 'The background only', 'Loose parts and sparks, while the body holds'], answer: 3, explain: 'The held pose shows the force. Hair, cloth and sparks keep the picture alive.' },
]" />

## Key takeaways

- A combo is one sentence: short, short, long.
- Start each attack where the last one ended, and alternate the direction.
- Escalate the hold, the arc, the push and the extras, but keep every swing at two or three ticks.
- The target's reaction gives the hit its weight.
- Mark cancel points on the timing chart and draw a short return for each hit.
