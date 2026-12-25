// A jungle waterfall: water that speeds up as it falls, foam, mist, spreading rings, parrots and a heron.
import { clamp, cycle, hash, noise, timeline, wave, type Pal, type Painter, type SceneDef } from './_painter.ts'
import { bake, crag, noise2, puffs, ramp, rough, stamp, tidy, type Puff } from './_sceneries.ts'

const W = 160
const H = 90
const LIP = 18 // where the water leaves the rock
const POOL = 64 // where it lands
const MID = 84

const palettes: Record<string, Pal> = {
  Noon: {
    sky0: '#7cc4d8', sky1: '#b4e2e0', sky2: '#e6f6e4', hz0: '#7fb8b0', hz1: '#9ccdb8',
    r0: '#152a38', r1: '#274450', r2: '#44666a', r3: '#7a9484', r4: '#b8c294',
    w0: '#3f8fae', w1: '#6db8cc', w2: '#a8dee0', w3: '#dcf6f0', w4: '#ffffff',
    p0: '#0f3f54', p1: '#17606e', p2: '#2a8a8a', p3: '#5fbcaa', mist: '#cfeee8',
    f0: '#0e2c2c', f1: '#1b4c3a', f2: '#2f7444', f3: '#62a344', f4: '#b8d65c',
    n0: '#08181e', n1: '#103430', n2: '#1f5a3c', n3: '#4a8f42',
    red: '#e04a3c', yel: '#ffd05a', blue: '#2f6fc0', heron: '#e8eef0', heronD: '#8fa6b8', bill: '#f0a040', bloom: '#f06a8a',
  },
  Sunset: {
    sky0: '#c8687a', sky1: '#f09a74', sky2: '#ffd694', hz0: '#a0607c', hz1: '#c87c7c',
    r0: '#241a38', r1: '#40294c', r2: '#6c4058', r3: '#b06a5c', r4: '#f0a868',
    w0: '#7a5a8c', w1: '#a87a98', w2: '#e0a098', w3: '#ffd0a0', w4: '#fff2cc',
    p0: '#2a2450', p1: '#463464', p2: '#7c4c74', p3: '#d08478', mist: '#e8b0a0',
    f0: '#1a1830', f1: '#30283c', f2: '#544038', f3: '#96683c', f4: '#eeae54',
    n0: '#0e0c1c', n1: '#1e1a30', n2: '#3a2c3a', n3: '#7a5040',
    red: '#e04a3c', yel: '#ffd05a', blue: '#5a62a8', heron: '#ffe4c4', heronD: '#a87a98', bill: '#f0a040', bloom: '#ff8a7a',
  },
  'Glowing night': {
    sky0: '#101a3c', sky1: '#1c3058', sky2: '#345a7c', hz0: '#16284c', hz1: '#203c5c',
    r0: '#070b1c', r1: '#101a34', r2: '#1f3150', r3: '#3a5674', r4: '#7098a8',
    w0: '#1f4a78', w1: '#3474a0', w2: '#5caac4', w3: '#a4e2e4', w4: '#eefff8',
    p0: '#081838', p1: '#0f2f58', p2: '#1a5a80', p3: '#38a8a8', mist: '#4c84a0',
    f0: '#060e20', f1: '#0c2030', f2: '#143c44', f3: '#1f6a60', f4: '#5ae0a8',
    n0: '#03060f', n1: '#08142a', n2: '#0e2a38', n3: '#1a5250',
    red: '#8a3a5c', yel: '#d0e87a', blue: '#2c4c90', heron: '#b4d4dc', heronD: '#4c7090', bill: '#a07850', bloom: '#ff6ac0',
  },
}

/** Half width of the falling sheet at height y: it widens where it bounces on the ledge at y = 41. */
const sheet = (y: number, side = 1) => (y < 41 ? 9 + (y - LIP) * 0.1 : 13.5 + (y - 41) * 0.14) + noise(y * 0.22, side > 0 ? 3 : 4) * 4 - 0.6
const lipY = (x: number) => LIP + (noise(x * 0.22, 13) - 0.4) * 5 + Math.abs(x - MID) * 0.12
const ledgeY = (x: number) => 41 + (noise(x * 0.2, 14) - 0.5) * 7

const wall = tidy(bake(W, H, (x, y) => {
  const inner = Math.abs(x - MID) - sheet(y, x - MID)
  const top = (x < MID ? 15 + Math.max(0, 40 - x) * -0.2 : 14 - Math.max(0, x - 120) * 0.25) + noise(x * 0.3, 4) * 3
  if (y < top || y > POOL + 3) return -1
  let v = crag(x, y, { bw: 12, bh: 13, salt: 23, dir: 1, lean: -0.12 })
  if (inner < 5 + noise(y * 0.3, 5) * 5) v = Math.min(v, inner < 2 ? 0 : 1) // wet, dark rock beside the water
  if (y > POOL - 7 && v > 0) v--
  return v
}), 1, 2)

const leafy = (list: Puff[], salt: number, w = W, h = H) => tidy(puffs(w, h, list, { light: [0.4, -0.85, 0.35], cuts: [-0.02, 0.34, 0.66, 0.92], rag: 2.6, leaf: 1.05, grain: 0.45, salt }), 1, 3)
const topGreen = leafy([
  [4, 8, 12], [18, 11, 10, 2], [31, 13, 8, 1], [43, 13, 7, 3], [54, 14, 6, 2], [64, 14, 5, 4], [2, 24, 9, 4], [14, 23, 7, 5], [27, 21, 5, 6],
  [101, 13, 5, 3], [110, 12, 6, 2], [121, 10, 8, 1], [134, 7, 9, 3], [149, 5, 12, 2], [158, 18, 10, 5], [144, 18, 7, 6], [130, 16, 5, 6],
], 11)
const sideGreen = leafy([
  [2, 46, 9], [12, 52, 7, 2], [23, 58, 6, 3], [33, 62, 4, 4], [6, 60, 9, 5], [18, 65, 6, 6], [48, 41, 5, 1], [54, 44, 4, 2], [41, 43, 3, 2],
  [158, 44, 9], [150, 52, 7, 2], [140, 59, 6, 3], [129, 63, 4, 4], [154, 62, 9, 5], [118, 36, 4, 1], [124, 38, 4.5, 2], [112, 37, 2.6, 2], [139, 66, 4, 6],
], 17)

const N = 24 // drops in one repeat of the falling pattern
/** Falling streaks: noise that repeats every N steps, so whole steps per loop always line up. */
function fallNoise(col: number, u: number) {
  const i = Math.floor(u)
  const k = u - i
  const at = (n: number) => hash((((n % N) + N) % N) + col * 97, 5)
  return at(i) * (1 - k) + at(i + 1) * k
}

const heron = ['...ww.......', '..wkwbbb....', '..dww.......', '...w........', '...ww.......', '....ww......', '....ww......', '...wwwww....', '...wwwwddd..', '...wwwdddddd', '....wwddd...', '.....kk.....', '.....k.k....', '.....k.k....', '.....k.k....', '.....k.k....']
const heronLow = ['............', '............', '..ww........', '.wkwbbb.....', '.dww........', '..www.......', '...www......', '...wwwww....', '...wwwwddd..', '...wwwdddddd', '....wwddd...', '.....kk.....', '.....k.k....', '.....k.k....', '.....k.k....', '.....k.k....']
const parrot = [
  ['b.....b....', 'bb...bb....', '.yyrrr.....', '..rrrrrrkkk', '...rrrkk...'],
  ['...........', 'bb...bb....', '.byrrrb....', '..rrrrrrkkk', '...rrrkk...'],
  ['...........', '...........', '.yyrrr.....', 'byrrrrrbkkk', 'b..rrrkkb..'],
  ['...........', '...........', '..rrrrrrkkk', '.yyrrryy...', '.bb...bb...', '.b.....b...'].slice(0, 5),
]

/** A blade leaf: pointed, gently curved, light half above the rib, dark half below, one dark edge line. */
function blade(p: Painter, c: Pal, x0: number, y0: number, len: number, ang: number, wide: number, front: boolean) {
  const side = Math.cos(ang) < 0 ? -1 : 1
  for (const rim of [1, 0]) // the outline first, then the leaf on top of it
    for (let k = 0; k <= len; k += 0.4) {
      const u = k / len
      const x = x0 + Math.cos(ang) * k
      const y = y0 + Math.sin(ang) * k + u * u * u * len * 0.3
      const half = u < 0.12 ? 0.5 : Math.sin(((u - 0.12) / 0.88) ** 0.8 * Math.PI) * wide
      const nx = -Math.sin(ang) * side
      const ny = Math.cos(ang) * side
      for (let q = -half - rim; q <= half + rim; q += 0.45) {
        const vein = Math.floor(k + Math.abs(q) * 0.8) % 6 === 0 && Math.abs(q) > 0.8
        const col = rim ? c.n0 : Math.abs(q) < 0.5 ? c.n0 : q < 0 ? (front ? (vein ? c.n2 : c.n3) : vein ? c.n1 : c.n2) : front ? c.n2 : c.n1
        p.px(x + nx * q, y + ny * q, col)
      }
    }
}

export default {
  title: 'Jungle waterfall',
  w: W,
  h: H,
  fps: 12,
  loop: 240,
  palettes,
  layers: [
    {
      name: 'Sky and far jungle',
      note: 'A bright notch in the rock. The water enters the picture where it is lightest.',
      draw: (p, { c }) => {
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) p.px(x, y, y < 5 + noise(x * 0.06, 2) * 3 ? c.sky0 : y < 11 + noise(x * 0.07, 3) * 3 ? c.sky1 : c.sky2)
        p.terrain((x) => 11 - Math.sin(x * 0.07 + 1) * 3 - noise(x * 0.35, 6) * 2.4, 40, c.hz1)
        p.terrain((x) => 15 - Math.sin(x * 0.05 + 3.4) * 2 - noise(x * 0.45, 7) * 2.6, 40, c.hz0)
        p.rect(0, 26, W, H - 26, c.r0)
      },
    },
    {
      name: 'Rock walls',
      note: 'Blocks with a lit top edge. Beside the water everything is wet, so two steps darker.',
      draw: (p, { c }) => stamp(p, wall, ramp(c, 'r0', 'r1', 'r2', 'r3', 'r4'), 0, 0),
    },
    {
      name: 'Side falls',
      note: 'Thin threads repeat the big shape. They never use the two lightest water steps.',
      draw: (p, f) => {
        for (const [x, y0, y1, w] of [[113, 27, 58, 3], [49, 47, 65, 2], [121, 41, 63, 2]])
          for (let y = y0; y < y1; y++) for (let q = 0; q < w; q++) {
            const v = fallNoise(x + q, Math.sqrt(y - y0) * 2.4 - cycle(f, 6) * N)
            if (v > 0.24) p.px(x + q + Math.round(noise(y * 0.2, x) - 0.5), y, v > 0.7 ? f.c.w2 : v > 0.45 ? f.c.w1 : f.c.w0)
          }
      },
    },
    {
      name: 'Waterfall',
      note: 'Streaks are short at the lip and long at the bottom, because water speeds up as it falls.',
      draw: (p, f) => {
        const { c } = f
        const tones = [c.w0, c.w1, c.w2, c.w3, c.w4]
        for (let y = LIP - 3; y < POOL + 2; y++) {
          for (let x = Math.ceil(MID - sheet(y, -1)); x <= MID + sheet(y, 1); x++) {
            const lip = Math.round(lipY(x))
            const ledge = Math.round(ledgeY(x))
            if (y < lip) continue
            const u = (x - MID) / sheet(y, x - MID)
            const d = y < ledge ? y - lip + 1 : y - ledge + 6 // it hits a ledge and starts again
            const col = Math.floor((x + 200) / (1 + (hash(Math.floor(x / 5), 9) > 0.5 ? 1 : 0)))
            const v = fallNoise(col, Math.sqrt(Math.max(0, d)) * 2.7 - cycle(f, 10) * N + hash(col, 8) * 6)
            const strand = noise(x * 0.42, 12) * 0.3 // some strands are always thicker
            let s = Math.floor(v * 2.7 + strand * 3.4 + (1 - Math.abs(u)) * 1.1 + (u > 0 ? 0.35 : -0.25))
            if (y < lip + 2) s = 3 + (v > 0.5 ? 1 : 0) // smooth, shining lip
            if (y >= ledge && y < ledge + 2 + noise(x * 0.6, 15) * 2 && v > 0.3) s = 4 // white where it strikes the ledge
            p.px(x, y, tones[clamp(s, 0, 4)])
          }
        }
        // three dark stones split the sheet
        p.sprite(['..44..', '.3322.', '332211', '.2110.'], { 0: c.r0, 1: c.r1, 2: c.r2, 3: c.r3, 4: c.w3 }, MID - 9, 38)
        p.sprite(['.444.', '32211', '.110.'], { 0: c.r0, 1: c.r1, 2: c.r2, 3: c.r3, 4: c.w3 }, MID + 5, 40)
      },
    },
    {
      name: 'Hanging green',
      note: 'Masses first: five steps, leaf-shaped edges, lit from the opening above.',
      draw: (p, f) => {
        const { c } = f
        const r = ramp(c, 'f0', 'f1', 'f2', 'f3', 'f4')
        stamp(p, topGreen, r, 0, 0)
        stamp(p, sideGreen, r, 0, 0)
        for (const [x, y, len] of [[37, 18, 23], [58, 17, 15], [69, 17, 9], [104, 16, 13], [127, 18, 20], [135, 19, 12], [22, 25, 17]])
          for (let k = 0; k < len; k++) {
            const u = k / len
            const q = x + wave(f, 3, x * 0.02 - u * 0.12) * u * u * 2.4
            p.px(q, y + k, c.f1)
            if (k % 3 === 1) p.px(q + (k % 2 ? 1 : -1), y + k, u > 0.6 ? c.f3 : c.f2)
          }
      },
    },
    {
      name: 'Pool',
      note: 'Rings leave the impact point, flatten with perspective and break up on the way out.',
      draw: (p, f) => {
        const { c } = f
        const tones = [c.p0, c.p1, c.p2, c.p3]
        for (let y = POOL - 2; y < H; y++) for (let x = 0; x < W; x++) {
          if (y < POOL + 3 && Math.abs(x - MID) > 15 && y < POOL - 1 + noise(x * 0.18, 34) * 4.5) continue // uneven bank
          const dx = x - MID
          const dy = (y - POOL) * 2.7
          const d = Math.hypot(dx, dy)
          const ring = Math.sin(d * 0.5 - (f.t / f.loop) * Math.PI * 2 * 14 + rough(x * 0.07, y * 0.24, 31) * 9)
          let s = d < 26 ? 2 : d < 50 ? 1 : 0
          if (ring > 0.25 + d * 0.006) s++
          if (ring < -0.8 && s > 0) s--
          // the falls reflect as a pale column, cut up by the rings
          if (Math.abs(dx) < 12 - (y - POOL) * 0.12 && d > 20 && ring > -0.1 && noise2(x * 0.5, y * 0.7, 33) > 0.38) s = 3
          p.px(x, y, tones[clamp(s, 0, 3)])
        }
      },
    },
    {
      name: 'Foam',
      note: 'White lumps boil at the landing, then thin lines of foam ride outward and vanish.',
      draw: (p, f) => {
        const { c } = f
        for (let i = 0; i < 26; i++) {
          const u = cycle(f, 10 + (i % 4), hash(i, 41))
          const x = MID + (hash(i, 42) - 0.5) * 36
          const r = (1.2 + hash(i, 43) * 2.6) * Math.sin(u * Math.PI)
          p.ellipse(x, POOL + 1.5 - r * 0.6 + hash(i, 44) * 2.6, r * 1.35, r, i % 3 ? c.w4 : c.w3)
        }
        for (let i = 0; i < 34; i++) {
          const u = cycle(f, 3 + (i % 2), hash(i, 45))
          const a = hash(i, 46) * Math.PI
          const d = 13 + u * 44
          const len = (1 - u) * (3 + hash(i, 47) * 6)
          if (u < 0.86) p.rect(MID + Math.cos(a) * d * 1.05 - len / 2, POOL + 2 + (Math.sin(a) * d) / 2.7, len, 1, u < 0.35 ? c.w4 : u < 0.6 ? c.w3 : c.w2)
        }
      },
    },
    {
      name: 'Mist',
      note: 'Clumps rise, spread and drift to the right. Dithered edges keep it lighter than cloud.',
      draw: (p, f) => {
        for (let i = 0; i < 12; i++) {
          const u = cycle(f, 2 + (i % 2), i / 12)
          const x = MID + (hash(i, 51) - 0.45) * 32 + u * u * 16
          const y = POOL - 1 - u * (13 + hash(i, 52) * 11)
          const r = 3 + u * 7
          p.dither(x - r - 1, y - r * 0.6, r * 2 + 2, r * 1.2, f.c.mist, (a, b) => (1.05 - Math.hypot((a - x) / r, (b - y) / (r * 0.55))) * (1 - u) * 1.35 * Math.min(1, u * 6))
        }
      },
    },
    {
      name: 'Pool rocks and heron',
      note: 'The heron stands still, then dips its head. Slow animals make fast water look faster.',
      draw: (p, f) => {
        const { c } = f
        const rock = ['.....4444.......', '...443333222....', '..43332222111...', '.4333222211110..', '43322221111100..', '3322211111100000', '2211111100000000']
        const cols = { 0: c.r0, 1: c.r1, 2: c.r2, 3: c.r3, 4: c.r4 }
        p.sprite(rock, cols, 114, 69, { flipX: true })
        p.sprite(rock.slice(0, 5), cols, 40, 66)
        p.sprite(['..444...', '.433221.', '43322111', '32211000'], cols, 130, 75)
        for (const [x, y, w] of [[112, 76, 20], [39, 71, 17], [128, 79, 11]]) {
          const s = wave(f, 7, x * 0.1) > 0 ? 1 : 0
          p.rect(x + s, y, w - s, 1, c.w2)
          p.rect(x + 3 - s, y + 1, w - 7, 1, c.p3)
        }
        const low = timeline(f.t, [[0, 96], [1, 40], [0, 74], [1, 14], [0, 16]] as [number, number][])
        p.sprite(low ? heronLow : heron, { w: c.heron, d: c.heronD, k: c.n0, b: c.bill }, 117, 54)
      },
    },
    {
      name: 'Parrots',
      note: 'The only strong red. They cross in front of the white water, where contrast is highest.',
      draw: (p, f) => {
        const { c } = f
        for (let i = 0; i < 2; i++) {
          const u = cycle(f, 1, 0.62 + i * 0.045)
          const x = -20 + u * 210
          const y = 40 - Math.sin(u * Math.PI) * 17 + i * 8 + Math.sin(u * 40) * 1.2
          const k = [0, 1, 2, 3, 2, 1][Math.floor((f.t + i * 3) / 2) % 6]
          p.sprite(parrot[k], { r: i ? c.blue : c.red, y: c.yel, b: i ? c.red : c.blue, k: i ? c.blue : c.red }, x, y, { flipX: true })
        }
      },
    },
    {
      name: 'Front leaves',
      note: 'Big, dark and simple: a light half, a dark half and a black rim. They rock slowly from the stem.',
      draw: (p, f) => {
        const { c } = f
        const s = wave(f, 2) * 0.035
        p.terrain((x) => 90 - Math.max(0, 46 - x) * 0.18 - Math.max(0, x - 124) * 0.2 + noise(x * 0.3, 61) * 2, H, c.n0)
        blade(p, c, 8, 92, 30, -1.05 + s, 2.6, false)
        blade(p, c, -2, 86, 27, -0.98 - s, 3, false)
        blade(p, c, 10, 94, 38, -0.42 + s, 3, false)
        blade(p, c, -3, 94, 36, -0.8 + s, 3.8, true)
        blade(p, c, 2, 96, 34, -0.3 - s, 3.4, true)
        blade(p, c, 154, 92, 30, Math.PI + 1.12 - s, 2.6, false)
        blade(p, c, 150, 94, 34, Math.PI + 0.42 + s, 3, false)
        blade(p, c, 163, 93, 38, Math.PI + 0.78 - s, 3.8, true)
        for (const [x, y] of [[42, 83], [47, 86], [38, 87], [121, 85], [116, 87]]) p.sprite(['.b.', 'byb', '.b.'], { b: c.bloom, y: c.yel }, x, y)
      },
    },
  ],
} satisfies SceneDef
