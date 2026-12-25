// Three sword hits that chain, in an autumn courtyard. 15 fps, 96 ticks.
import { actor, crescent, dragged, facets, fighter, handOf, keyed, limb, napeOf, polar, puff, shake, type FighterLook, type Key, type Stance, type V } from './_actors.ts'
import { clamp, cycle, easeOut, hash, noise, wave, type Frame, type Painter, type Pal, type SceneDef } from './_painter.ts'

const W = 160
const H = 90
const G = 74 // ground line under the feet
const LOOP = 96
const OX = 62
const SUN = 133 // the low sun, seen through the gate
const DX = 109 // training dummy

const palettes: Record<string, Pal> = {
  Autumn: {
    sky0: '#4a3a5e', sky1: '#84506a', sky2: '#c9705f', sky3: '#f0a065', sky4: '#ffd99a',
    orb: '#fff4cf', far: '#a35f6c', farL: '#c9785f', mid: '#6a4260', midL: '#8a5162', wall: '#4a3150', wallL: '#7a4b5b',
    roof: '#2e2140', roofL: '#5b3a57', stone0: '#54405a', stone1: '#7b586a', stone2: '#a87a74', stone3: '#d9a583',
    ink: '#19111f', leaf: '#d94a3a', leafL: '#ff8a4a', leafD: '#8a2c3c',
    coatD: '#1f3350', coat: '#30567a', coatL: '#5c93a8', legD: '#2a2036', leg: '#433350', legL: '#6d5270',
    skinD: '#a05a4a', skin: '#e0a07a', skinL: '#ffe0b0', hair: '#251828', hairL: '#5b3a4a', sashD: '#8a2c3c', sash: '#d94a3a', sashL: '#ff8a4a',
    straw0: '#6b4038', straw1: '#a86f45', straw2: '#e0aa62', steel: '#8fa3b8', steelL: '#f4f8ff', trail: '#c5dcec',
  },
  Moonlit: {
    sky0: '#0f1330', sky1: '#192347', sky2: '#263a66', sky3: '#3d5b88', sky4: '#6d8fb3',
    orb: '#f2f6ff', far: '#2c4270', farL: '#44638f', mid: '#1c2a50', midL: '#30466f', wall: '#151c3a', wallL: '#2f4167',
    roof: '#0c1026', roofL: '#2b3a60', stone0: '#1b2546', stone1: '#2c3c62', stone2: '#46608a', stone3: '#7291b5',
    ink: '#060814', leaf: '#5a3a6b', leafL: '#8a5f92', leafD: '#33254d',
    coatD: '#5b1f33', coat: '#96334a', coatL: '#d9707a', legD: '#10142c', leg: '#222b4e', legL: '#46587f',
    skinD: '#6a5470', skin: '#b39aa6', skinL: '#eadfe2', hair: '#0c0e20', hairL: '#3a4a76', sashD: '#8a5a2c', sash: '#d9a040', sashL: '#ffe08a',
    straw0: '#2f3350', straw1: '#565d7a', straw2: '#8f9ab0', steel: '#7f9cc2', steelL: '#ffffff', trail: '#a8d0f0',
  },
}

// ---- The combo, as keyed poses. Contacts on ticks 14, 29 and 57. ----
const guard: Stance = { x: 0, hip: 15, lean: 8, head: 0, fx: 7, fy: 0, bx: -8, by: 0, hx: 6, hy: 7, blade: -38 }
const keys: Key<Stance>[] = [
  [0, guard, 'io'],
  [5, { ...guard, hip: 14.4, lean: 10 }, 'out'],
  // 1: coil over the back shoulder, step in, cut down
  [9, { x: -3, hip: 14, lean: -8, head: 0, fx: 6, fy: 1, bx: -7, by: 0, hx: -3, hy: -7, blade: -140 }, 'out'],
  [12, { x: -4, hip: 13.6, lean: -11, head: 0, fx: 7, fy: 3, bx: -6, by: 0, hx: -4, hy: -8, blade: -152 }, 'in'],
  [14, { x: 9, hip: 12.5, lean: 26, head: 1, fx: 10, fy: 0, bx: -14, by: 0, hx: 10, hy: 6, blade: 24 }, 'hold'],
  [17, { x: 9, hip: 12.5, lean: 26, head: 1, fx: 10, fy: 0, bx: -14, by: 0, hx: 10, hy: 6, blade: 24 }, 'out'],
  // 2: the blade keeps falling behind the body, then rips back up
  [21, { x: 8, hip: 11.6, lean: 24, head: 1, fx: 10, fy: 0, bx: -12, by: 0, hx: -2, hy: 12, blade: 118 }, 'out'],
  [26, { x: 6, hip: 11, lean: 20, head: 1, fx: 10, fy: 0, bx: -10, by: 0, hx: -7, hy: 10, blade: 160 }, 'in'],
  [28, { x: 11, hip: 14, lean: 12, head: 0, fx: 9, fy: 0, bx: -12, by: 0, hx: 12, hy: 2, blade: -8 }, 'lin'],
  [29, { x: 13, hip: 16.4, lean: -4, head: 0, fx: 8, fy: 0, bx: -12, by: 1, hx: 8, hy: -10, blade: -78 }, 'hold'],
  [33, { x: 13, hip: 16.4, lean: -4, head: 0, fx: 8, fy: 0, bx: -12, by: 1, hx: 8, hy: -10, blade: -78 }, 'io'],
  // 3: sink, leap, hang, slam
  [40, { x: 4, hip: 10, lean: 20, head: 1, fx: 8, fy: 0, bx: -8, by: 0, hx: -4, hy: -4, blade: -160 }, 'io'],
  [44, { x: 3, hip: 9.4, lean: 24, head: 1, fx: 8, fy: 0, bx: -8, by: 0, hx: -5, hy: -4, blade: -168 }, 'out'],
  [50, { x: 8, hip: 33, lean: -12, head: 0, fx: 7, fy: 25, bx: -5, by: 19, hx: -2, hy: -10, blade: -158 }, 'out'],
  [54, { x: 11, hip: 35, lean: -16, head: 0, fx: 8, fy: 28, bx: -4, by: 21, hx: -4, hy: -10, blade: -172 }, 'in'],
  [56, { x: 17, hip: 21, lean: 24, head: 0, fx: 9, fy: 7, bx: -10, by: 9, hx: 9, hy: -4, blade: -40 }, 'lin'],
  [57, { x: 19, hip: 9.5, lean: 40, head: 2, fx: 11, fy: 0, bx: -14, by: 0, hx: 10, hy: 9, blade: 36 }, 'hold'],
  [66, { x: 19, hip: 9.5, lean: 40, head: 2, fx: 11, fy: 0, bx: -14, by: 0, hx: 10, hy: 9, blade: 36 }, 'io'],
  // recover: rise first, sword last
  [74, { x: 14, hip: 14, lean: 14, head: 0, fx: 10, fy: 0, bx: -10, by: 0, hx: 8, hy: 9, blade: 30 }, 'io'],
  [80, { x: 6, hip: 15, lean: 4, head: 0, fx: 6, fy: 2, bx: -4, by: 0, hx: 7, hy: 7, blade: -20 }, 'io'],
  [87, { x: 0, hip: 15.4, lean: 5, head: 0, fx: 7, fy: 0, bx: -8, by: 0, hx: 6, hy: 6, blade: -48 }, 'io'],
]
const pose = (t: number) => keyed(t, LOOP, keys)
const HITS: [tick: number, hold: number, power: number][] = [[14, 3, 7], [29, 4, 10], [57, 9, 20]]
const gust = (t: number): V => [-0.25 + Math.sin((t / LOOP) * Math.PI * 6) * 0.2, 0.75]
const tail = dragged(LOOP, 7, 2.3, (t) => napeOf(pose(t), OX, G), gust)
const sash = dragged(LOOP, 7, 2.1, (t) => [OX + pose(t).x - 4, G - pose(t).hip], gust)

/** How far the dummy leans, in pixels at the top: a kick at each contact, then a damped wobble. */
function wobble(t: number) {
  let s = 0
  for (const [at, hold, power] of HITS) {
    const d = (t - at + LOOP) % LOOP
    if (d < hold) s += power * 0.6
    else s += power * Math.exp(-(d - hold) * 0.1) * Math.cos((d - hold) * 0.75)
  }
  return s
}
/** The finisher knocks the straw hat off its head; it lands again with one small bounce. */
function hatHop(t: number) {
  const d = t - 58
  if (d > 0 && d < 14) return 20 * (1 - ((d - 7) / 7) ** 2)
  if (d >= 14 && d < 20) return 3 * (1 - ((d - 17) / 3) ** 2)
  return 0
}
const dummyRows = [
  '..........sssss..........',
  '........sssllllss........',
  '......dsssslllllsss......',
  '....ddsssssslllllllss....',
  '..dddddssssssslllllllss..',
  '.........dkkkkkkd........',
  '.........dssssslk........',
  '........ddskssksl........',
  '........ddssssssl........',
  '.........dsssssl.........',
  '..........rrrrr..........',
  '.w......ddssssslls.....w.',
  'wwwwwddssssssssllllswwwww',
  'wwwwwdsdssssssslslllwwwww',
  '.w...ddssdssssslllsl...w.',
  '.....ddsssssssslllll.....',
  '......dsdsssssslslls.....',
  '......ddssssssslllll.....',
  '......rrrrrrrrrrrrr......',
  '......ddsdssssslllsl.....',
  '......ddsssssssllls......',
  '.......dsdssssllsl.......',
  '.......rrrrrrrrrrr.......',
  '........dssdsslsl........',
  '.........d.wwls..........',
  '...........wwl...........',
  '...........wwl...........',
  '...........wwl...........',
  '...........wwl...........',
  '...........wwl...........',
  '..........dwwls..........',
  '.........ddwwlss.........',
]
const look = (c: Pal): FighterLook => ({
  coat: [c.coatD, c.coat, c.coatL], legs: [c.legD, c.leg, c.legL], skin: [c.skinD, c.skin, c.skinL], hair: c.hair, hairL: c.hairL,
  band: c.sash, sash: [c.sashD, c.sash, c.sashL], ink: c.ink, steel: c.steel, steelL: c.steelL, grip: c.leafD,
})
const LIGHT: V = [0.7, -0.7] // the sun is behind the gate, on the right

function shadow(p: Painter, x: number, w: number, c: string) {
  p.ellipse(x, G + 1, w, 2, c)
}
function leafAt(p: Painter, x: number, y: number, k: number, f: Frame) {
  const c = [f.c.leaf, f.c.leafL, f.c.leafD][k % 3]
  p.px(x, y, c)
  if (k % 4 < 2) p.px(x + 1, y, c)
  else p.px(x, y + 1, c)
}

export default {
  title: 'Courtyard combo',
  w: W, h: H, fps: 15, loop: LOOP, poster: 14,
  palettes,
  layers: [
    {
      name: 'Sky',
      note: 'Warm and calm: nothing up here moves fast enough to steal a hit.',
      draw: (p, { c }) => {
        p.gradient(0, 60, [c.sky0, c.sky1, c.sky2, c.sky3, c.sky4], 0.4)
      },
    },
    {
      name: 'Mountains',
      note: 'Two pale ridges. Low contrast keeps them behind the fight.',
      draw: (p, { c }) => {
        p.terrain((x) => 42 - Math.abs(Math.sin(x * 0.03 + 0.7)) * 13 - noise(x * 0.3, 2) * 3, 62, c.far)
        p.terrain((x) => 52 - Math.abs(Math.sin(x * 0.041 + 2)) * 8 - noise(x * 0.35, 5) * 3, 64, c.mid)
      },
    },
    {
      name: 'Gate and wall',
      note: 'A frame for the action: the opening sits exactly behind the dummy.',
      draw: (p, { c }) => {
        p.rect(0, 50, W, 16, c.wall)
        for (let x = 0; x < W; x += 1) if (x % 12) p.px(x, 53, c.wallL)
        p.rect(0, 48, W, 2, c.roof)
        for (let x = 0; x < W; x += 3) p.rect(x, 47, 2, 1, c.roofL)
        p.rect(0, 64, W, 2, c.roof)
        // gate opening
        p.rect(92, 34, 60, 32, c.sky4)
        p.dither(92, 34, 60, 14, c.sky3, (_, y) => (47 - y) / 15)
        p.disc(SUN, 49, 8.4, c.orb)
        // the valley beyond, one hazy hill behind another
        for (let x = 92; x < 152; x++) {
          const a = Math.round(52 - Math.sin(x * 0.09 + 1.2) * 3 - noise(x * 0.4, 8) * 1.5)
          const b = Math.round(58 - Math.sin(x * 0.12 + 4) * 2.4 - noise(x * 0.4, 9) * 1.5)
          p.rect(x, a, 1, 66 - a, c.farL)
          p.rect(x, b, 1, 66 - b, c.midL)
          if (x % 17 < 3 && b < 60) p.rect(x, b - (x % 17 === 1 ? 5 : 2), 1, 6, c.midL)
        }
        for (const x of [88, 151]) {
          p.rect(x, 28, 5, 38, c.roof)
          p.rect(x === 88 ? 92 : 151, 28, 1, 38, c.roofL)
          p.rect(x - 1, 63, 7, 3, c.wallL)
        }
        p.rect(84, 31, 76, 3, c.roof)
        p.rect(92, 34, 60, 1, c.roofL)
        for (let i = 0; i < 6; i++) {
          const w = 38 + i * 1.6 + (i > 3 ? (i - 3) * 2 : 0)
          p.rect(122 - w, 21 + i, w * 2, 1, i === 0 ? c.wallL : c.roof)
        }
        for (let x = 84; x < 160; x += 4) p.rect(x, 23, 1, 3, c.roofL)
        p.rect(76, 25, 3, 1, c.roof)
      },
    },
    {
      name: 'Floor',
      note: 'Paving lines aim at the gate, a light patch lies under the fighters.',
      draw: (p, { c }) => {
        p.rect(0, 66, W, H - 66, c.stone1)
        p.dither(40, 66, 120, 16, c.stone2, (x, y) => 1.25 - Math.hypot((x - 112) / 62, (y - 70) / 13))
        p.dither(70, 66, 84, 9, c.stone3, (x, y) => 0.95 - Math.hypot((x - 120) / 34, (y - 66) / 8))
        for (const y of [69, 76, 85]) for (let x = 0; x < W; x++) if (noise(x * 0.3, y) > 0.22) p.px(x, y, c.stone0)
        const rows = [66, 69, 76, 85, 90]
        for (let r = 0; r < 4; r++)
          for (let k = -9; k < 10; k++) {
            const x = (y: number) => 122 + (k + (r % 2) / 2) * 13 * (1 + (y - 66) * 0.07)
            p.line(x(rows[r]), rows[r], x(rows[r + 1]), rows[r + 1], c.stone0)
          }
        p.dither(0, 74, 50, 16, c.stone0, (x, y) => 0.8 - x / 50 - (90 - y) / 60)
      },
    },
    {
      name: 'Maple',
      note: 'A dark mass top left balances the bright gate. It sways only one pixel.',
      draw: (p, f) => {
        const { c } = f
        limb(p, [[8, 92], [10, 60], [5, 34], [14, 12]], [6, 4.2, 3.4, 2.4], [c.ink, c.ink, c.roof], LIGHT)
        limb(p, [[8, 38], [24, 24], [44, 17]], [2.6, 1.8, 1], [c.ink, c.ink, c.roof], LIGHT)
        const blobs: V[] = [[4, 4], [18, 3], [32, 6], [46, 4], [58, 9], [11, 15], [27, 15], [45, 16], [3, 24], [62, 3]]
        const tone = [c.leafD, c.leaf, c.leafL]
        const count = [46, 34, 15]
        for (let k = 0; k < 3; k++)
          blobs.forEach(([x, y], i) => {
            const sway = Math.round(wave(f, 1, i * 0.13) * 0.9)
            const r = (i < 5 ? 10 : 7) - k * 1.4
            for (let j = 0; j < count[k]; j++) {
              const a = hash(j, i * 3 + k) * 360
              const d = Math.sqrt(hash(j, i * 3 + k + 60)) * r
              const q = polar([x + sway + k * 1.6, y + k * 0.4], a, d)
              p.rect(q[0], q[1] * 0.92, 2, 1 + (j % 2), tone[k])
            }
          })
      },
    },
    {
      name: 'Leaves',
      note: 'They drift on their own slow loop until the last hit throws them.',
      draw: (p, f) => {
        for (let i = 0; i < 20; i++) {
          const u = cycle(f, 1, hash(i, 100))
          const x = ((hash(i, 101) * W + u * 46 + wave(f, 2, hash(i, 102)) * 5) % (W + 20)) - 8
          leafAt(p, x, u * 84, i, f)
        }
        // leaves on the ground jump with the slam
        for (let i = 0; i < 26; i++) {
          const x = 6 + hash(i, 110) * 150
          const y = 70 + hash(i, 111) * 18
          const d = f.t - 57 - Math.abs(x - 106) * 0.05
          const j = d > 0 && d < 24 ? Math.sin((d / 24) * Math.PI) * clamp(16 - Math.abs(x - 106) * 0.16, 0, 16) : 0
          leafAt(p, x + (j ? Math.sin(d + i) * 1.5 : 0), y - j, i + 1, f)
        }
      },
    },
    {
      name: 'Dummy',
      note: 'It is anchored at the foot, so a hit bends it: the top moves most, then it wobbles out.',
      draw: (p, f) => {
        const { c } = f
        const s = wobble(f.t)
        shadow(p, DX - 6, 13, c.stone0)
        const flash = HITS.some(([at], i) => f.t >= at && f.t < at + (i === 2 ? 2 : 1))
        actor(p, (a) => {
          dummyRows.forEach((row, j) => {
            const u = (dummyRows.length - j) / dummyRows.length
            const pop = j < 5 ? hatHop(f.t) : 0
            a.sprite([row], { s: c.straw1, l: c.straw2, d: c.straw0, k: c.ink, r: c.sash, w: c.straw0 }, DX - 12 + s * u * u, G - dummyRows.length + 1 + j + (Math.abs(s) > 8 ? u * 2 : 0) - pop)
          })
        }, { outline: c.ink, solid: flash ? c.steelL : undefined })
      },
    },
    {
      name: 'Smears',
      note: 'One or two ticks of crescent per hit. The third one is twice as fat.',
      draw: (p, f) => {
        const { c, t } = f
        const col = [c.steelL, c.trail, c.steel]
        const h = (k: number) => handOf(pose(k), OX, G)
        if (t === 13) crescent(p, h(13), -150, -30, 24, 6, col)
        if (t === 14) crescent(p, h(14), -120, 26, 26, 10, col)
        if (t === 15) crescent(p, h(14), -40, 26, 26, 4, [c.trail, c.steel])
        if (t === 28) crescent(p, h(28), 150, -10, 25, 8, col)
        if (t === 29) crescent(p, h(28), 100, -80, 28, 11, col)
        if (t === 30) crescent(p, h(28), 0, -80, 28, 5, [c.trail, c.steel])
        if (t === 56) crescent(p, h(56), -190, -38, 28, 13, col)
        if (t === 57) crescent(p, h(57), -165, 38, 27, 14, col)
        if (t === 58) crescent(p, h(57), -100, 38, 27, 8, col)
        if (t === 59) crescent(p, h(57), -30, 38, 27, 3, [c.trail, c.steel])
      },
    },
    {
      name: 'Fighter',
      note: 'Body first, blade last, sash and ponytail later still.',
      draw: (p, f) => {
        const s = pose(f.t)
        shadow(p, OX + s.x - 3, 14 - s.hip * 0.15, f.c.stone0)
        actor(p, (a) => fighter(a, s, look(f.c), OX, G, { light: LIGHT, tail: tail[f.t % LOOP], sash: sash[f.t % LOOP] }), { outline: f.c.ink })
      },
    },
    {
      name: 'Impact',
      note: 'Sparks fly away from the blade, straw flutters down slowly afterwards.',
      draw: (p, f) => {
        const { c, t } = f
        const at: V[] = [[DX - 5, 57], [DX - 4, 53], [DX - 2, 62]]
        HITS.forEach(([tick, , power], i) => {
          const d = t - tick
          const big = i === 2
          if (d >= 0 && d < 3) {
            const r = (big ? 12 : 7) + d * 3
            for (let k = 0; k < (big ? 10 : 7); k++) {
              const a = k * (big ? 36 : 51) + i * 20
              const m = polar(at[i], a, d * 4 + 1)
              const e = polar(at[i], a, r * (k % 2 ? 0.7 : 1.1))
              p.line(m[0], m[1], e[0], e[1], d === 0 ? c.steelL : c.sky4)
            }
          }
          if (d >= 1 && d < 26)
            for (let k = 0; k < (big ? 20 : 9); k++) {
              const u = d * 1
              const vx = (hash(k, i + 70) - 0.25) * (big ? 5 : 3.4)
              const vy = -hash(k, i + 80) * (big ? 5 : 3) - (i === 1 ? 1.4 : 0)
              const slow = 1 - Math.exp(-u * 0.16)
              const y = at[i][1] + vy * slow * 6 + u * u * 0.045
              if (y < G + 4) p.rect(at[i][0] + vx * slow * 7, y, k % 3 ? 2 : 1, 1, k % 2 ? c.straw2 : c.straw1)
            }
        })
        // the slam pushes a flat ring of dust over the paving
        const d = t - 57
        if (d >= 0 && d < 15) {
          const u = easeOut(d / 15)
          for (let k = 0; k < 12; k++) {
            const side = k % 2 ? 1 : -1
            puff(p, OX + 40 + side * (4 + u * (12 + hash(k, 90) * 34)), G + 2 - hash(k, 92) * 6 * u, 3 + hash(k, 91) * 2.5, d / 15, c.stone2, c.stone3)
          }
        }
      },
    },
    {
      name: 'Impact shake',
      note: 'Only the finisher moves the whole picture: two pixels, gone in five ticks.',
      draw: (p, f) => {
        const d = f.t - 57
        const dy = [2, -2, 1, -1, 1][d] ?? 0
        if (dy) shake(p, d % 2 ? 1 : 0, dy)
      },
    },
  ],
} satisfies SceneDef
