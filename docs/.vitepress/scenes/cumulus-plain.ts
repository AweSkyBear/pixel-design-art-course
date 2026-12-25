// A towering cumulus over farmland, with an airship crossing the bright side of the cloud.
import { cycle, hash, noise, timeline, wave, type Pal, type SceneDef } from './_painter.ts'
import { bake, noise2, puffs, ramp, rough, stamp, tidy, type Puff } from './_sceneries.ts'

const W = 160
const H = 90
const HOR = 67 // horizon

const palettes: Record<string, Pal> = {
  Noon: {
    sky0: '#2c6fb0', sky1: '#4590c8', sky2: '#6db2da', sky3: '#9dd0e6', sky4: '#cfe9ee',
    cu0: '#6f8fb8', cu1: '#93aecb', cu2: '#c0d3e2', cu3: '#eaf1f2', cu4: '#fffdf2',
    far0: '#a9c8dc', far1: '#c9dfe8', far2: '#e6f1f2', wisp: '#e6f1f2',
    hillF: '#7fa9bd', hillN: '#5e9193', f0: '#6b9a5a', f1: '#94b45e', f2: '#c9bd66', f3: '#4b7f55', f4: '#dccf83', sh: '#3d6b5c', shL: '#5a7f55',
    wood: '#2c5a4a', roof: '#b05a48', wall: '#efe3c4', river: '#9dd0e6',
    hull: '#a8433c', hullD: '#6b2a38', hullL: '#e07a54', trim: '#f6d58a', gond: '#3b2a3c',
    g0: '#17342f', g1: '#28503a', g2: '#4d7c3f', g3: '#86a94b', g4: '#c5cf6c', trunk: '#3a2a30', trunkL: '#7a5344', bird: '#2c4a66',
  },
  'Golden hour': {
    sky0: '#4a5596', sky1: '#7a70a8', sky2: '#b98ba6', sky3: '#eeb08e', sky4: '#ffd9a0',
    cu0: '#6f5c8c', cu1: '#a0769a', cu2: '#d9958f', cu3: '#ffc68c', cu4: '#fff0c4',
    far0: '#c18f9f', far1: '#dda592', far2: '#ffd9a0', wisp: '#ffc68c',
    hillF: '#97799a', hillN: '#75648a', f0: '#7f7450', f1: '#ab8b50', f2: '#dfa95a', f3: '#5f6350', f4: '#f3c878', sh: '#4c4a5a', shL: '#6f6352',
    wood: '#3d4048', roof: '#8f3f45', wall: '#ffd9a0', river: '#ffd9a0',
    hull: '#8f3548', hullD: '#54254a', hullL: '#e87f52', trim: '#ffe29a', gond: '#2c1f38',
    g0: '#1b1c30', g1: '#33303c', g2: '#5f5638', g3: '#a68a42', g4: '#efc05f', trunk: '#2a1c30', trunkL: '#a05f48', bird: '#3b2f58',
  },
  'Before the storm': {
    sky0: '#2f3d55', sky1: '#3f5268', sky2: '#566b7c', sky3: '#7d8f92', sky4: '#b9bda2',
    cu0: '#262f45', cu1: '#3b4860', cu2: '#5b6c80', cu3: '#8d9b9f', cu4: '#d8d6b6',
    far0: '#566b7c', far1: '#6b7f8a', far2: '#8d9b9f', wisp: '#6b7f8a',
    hillF: '#4d6272', hillN: '#3c5160', f0: '#4a6350', f1: '#6b7f52', f2: '#b3a45a', f3: '#38544c', f4: '#cdbb6c', sh: '#2c423f', shL: '#435b48',
    wood: '#1f3a38', roof: '#7a4048', wall: '#d8d6b6', river: '#b9bda2',
    hull: '#8f3a3a', hullD: '#4d2432', hullL: '#c9694c', trim: '#ffd884', gond: '#1f1826',
    g0: '#0f2022', g1: '#1c3630', g2: '#385638', g3: '#6b7f42', g4: '#a8a95a', trunk: '#20181f', trunkL: '#57443f', bird: '#1f2a3a',
  },
}

// --- the big cloud. Hand-placed: a wide base, three towers, small balls along the crown. ---
const heart: Puff[] = [
  // base: low, wide, uneven
  [52, 64, 5], [61, 61, 8], [73, 60, 9, 2], [87, 59, 11, 4], [103, 60, 11, 3], [119, 60, 10, 2], [133, 62, 8], [144, 64, 5],
  // left shoulder
  [68, 50, 7, 4], [76, 46, 8, 6], [64, 53, 5, 7],
  // main tower: a narrow waist and a head wider than the waist
  [92, 47, 10, 5], [98, 38, 10, 7], [90, 36, 8, 8], [86, 27, 9, 11], [100, 25, 12, 10], [112, 28, 8, 9], [94, 15, 9, 13], [106, 15, 8, 12],
  // right tower, a gap away from the head
  [120, 50, 8, 4], [128, 45, 7, 7], [123, 40, 5, 8], [134, 52, 6, 6],
  // a few lumps in front of the shadow side
  [82, 53, 6, 13], [110, 51, 6, 12], [97, 55, 6, 15], [124, 57, 5, 13],
]
// Every ball carries a crown of small ones: that bumpy edge is what says cumulus and not rock.
const buds = heart.flatMap(([x, y, r, z = 0], i): Puff[] =>
  r < 5 ? [] : Array.from({ length: 5 }, (_, k): Puff => {
    const a = (-0.02 - (k + hash(i * 7 + k, 51) * 0.7) / 5.4) * Math.PI
    const q = r * (0.34 + hash(i * 7 + k, 52) * 0.18)
    return [x + Math.cos(a) * r * 0.86, y + Math.sin(a) * r * 0.86, q, z + r * 0.42]
  }))
const parts = [...heart, ...buds]
const boil: ReturnType<typeof puffs>[] = []
/** The cloud re-forms on 40 held drawings per loop, one per second: each ball swells and shrinks on its own beat. */
function bigCloud(k: number) {
  return (boil[k] ??= tidy(
    puffs(W, 72, parts.map(([x, y, r, z], i): Puff => {
      const s = Math.sin((k / 40 + hash(i, 3)) * Math.PI * 2)
      return [x + s * 0.5, y - s * (r < 7 ? 1 : 0.4), r + s * 0.6, z]
    }), { light: [-0.5, -0.74, 0.46], cuts: [-0.18, 0.16, 0.44, 0.74], rag: 0.5, leaf: 0.12, grain: 0.3, flat: 65, under: 0.5, salt: 5 }), 1, 3))
}
const row = (n: number, salt: number, size: number) =>
  tidy(puffs(200, 24, Array.from({ length: n }, (_, i): Puff[] => {
    const cx = (i / n) * 200 + hash(i, salt) * 9
    return [-200, 0, 200].flatMap((o): Puff[] => [[cx + o, 19, size * (0.7 + hash(i, salt + 1) * 0.6)], [cx + size + o, 18, size * 0.8 * hash(i, salt + 2) + 1.4, 1], [cx - size + o, 20, size * 0.6]])
  }).flat(), { light: [-0.7, -0.6, 0.4], cuts: [0.1, 0.62], rag: 0.8, leaf: 0.2, grain: 0.3, flat: 20, under: 0.3, salt }), 2)
const farRow = row(11, 21, 5)

// --- the plain: strips of field, each with its own color, thinner toward the horizon ---
const plain = bake(W, H - HOR, (x, y) => {
  const d = y + 0.5
  const persp = (x - 104) / (1 + d * 0.16) // field borders run to one vanishing point
  const rowN = Math.floor(Math.log2(1 + d * 0.9) * 2.1 + noise(x * 0.02, 4) * 0.7)
  const col = Math.floor((persp + hash(rowN, 6) * 30) / (13 + hash(rowN, 7) * 13))
  const kind = Math.floor(hash(rowN * 17 + col, 8) * 5)
  const edge = Math.abs((persp + hash(rowN, 6) * 30) / (13 + hash(rowN, 7) * 13) - col - 0.5) > 0.47
  if (edge && d > 3) return 3
  if ((kind === 2 || kind === 4) && d > 8 && y % 3 === 0 && noise2(x * 0.2, y, 9) > 0.45) return kind === 2 ? 1 : 2 // furrows
  return kind
})
const crown = [0, 1, 2].map((k) =>
  tidy(puffs(64, 60, [
    [4, 22, 13], [20, 16, 13, 3], [33, 23, 10, 3], [12, 32, 11, 4], [27, 32, 9, 6], [40, 30, 6, 2], [18, 9, 7, 4], [30, 14, 6, 5], [3, 38, 8, 5], [38, 21, 5, 6], [24, 24, 7, 11], [11, 21, 7, 10], [33, 34, 5, 9],
  ], { light: [-0.25, -0.85, 0.4], cuts: [-0.05, 0.38, 0.68, 0.9], rag: 2.6, leaf: 0.95, grain: 0.42, salt: 30 + k, under: 0.35 }), 1, 3))

const airship = [
  '...........LLLLLLLLL..........',
  '......LLLLLLLLLLLLLLLLLL......',
  '...LLLLLLLLLLLLLLLLLLLLLLLL...',
  '.hhhhhhhhhhhhhhhhhhhhhhhhhhhh.',
  'tthhhhhhhhhhhhhhhhhhhhhhhhhhht',
  '.hhhhhhhhhhhhhhhhhhhhhhhhhhhh.',
  '..ddhhhhhhhhhhhhhhhhhhhhhhdd..',
  '....ddddhhhhhhhhhhhhhhdddd....',
  '.......dddddddddddddddd.......',
  '..........g.......g...........',
  '.........gwgwgwgwgwg..........',
  '.........gggggggggggg.........',
  '..........gggggggggg..........',
]
const fin = ['dd...', 'hhd..', 'hhhd.', 'hhhhd', 'ttttt', 'hhhhd', 'hhhd.', 'hhd..', 'dd...']

export default {
  title: 'Cumulus over the plain',
  w: W,
  h: H,
  fps: 12,
  loop: 480,
  palettes,
  layers: [
    {
      name: 'Sky',
      note: 'Dark blue overhead, pale at the horizon. The steps get thinner as they go down.',
      draw: (p, { c }) => {
        const limits = [0, 15, 30, 44, 56] // uneven on purpose
        const cols = [c.sky0, c.sky1, c.sky2, c.sky3, c.sky4]
        for (let y = 0; y < HOR + 2; y++) for (let x = 0; x < W; x++) {
          const v = y + (noise(x * 0.05 + y * 0.3, 2) - 0.5) * 5
          let i = 0
          while (i < 4 && v >= limits[i + 1]) i++
          p.px(x, y, cols[i])
        }
      },
    },
    {
      name: 'High wisps',
      note: 'Ice clouds: thin combed streaks, one color, no shading. They hardly move.',
      draw: (p, f) => {
        const off = Math.round(cycle(f, 1) * W)
        for (let i = 0; i < 11; i++) {
          const x0 = hash(i, 11) * W + off
          const y0 = 4 + hash(i, 12) * 20
          const len = 10 + hash(i, 13) * 26
          for (let k = 0; k < len; k++) {
            if (noise(k * 0.35, i + 60) < 0.33) continue
            p.px((x0 + k) % W, y0 - (k / len) ** 2 * 5, y0 > 14 ? f.c.sky3 : f.c.sky2)
          }
        }
      },
    },
    {
      name: 'Far cloud row',
      note: 'The same clouds, far away: small, pale, three steps, bases on one line.',
      draw: (p, f) => stamp(p, farRow, ramp(f.c, 'far0', 'far1', 'far2'), cycle(f, 1) * 200, 42, { wrap: true }),
    },
    {
      name: 'Great cumulus',
      note: 'Big balls first, a crown of small balls on each, five steps, a flat base. One new drawing per second.',
      draw: (p, f) => stamp(p, bigCloud(Math.floor(cycle(f, 1) * 40) % 40), ramp(f.c, 'cu0', 'cu1', 'cu2', 'cu3', 'cu4'), 0, 0),
    },
    {
      name: 'Hills',
      note: 'Two pale steps between sky and land hide the hard line of the horizon.',
      draw: (p, { c }) => {
        p.terrain((x) => 63 - Math.sin(x * 0.03 + 1) * 2 - noise(x * 0.12, 15) * 2.5, HOR, c.hillF)
        p.terrain((x) => 66 - noise(x * 0.09, 16) * 2.6 + (x > 90 ? 0.6 : 0), HOR, c.hillN)
      },
    },
    {
      name: 'Fields',
      note: 'Strips double in height toward us. Borders all run to one point on the horizon.',
      draw: (p, { c }) => {
        stamp(p, plain, ramp(c, 'f0', 'f1', 'f2', 'f3', 'f4'), 0, HOR)
        for (let y = HOR + 1; y < H; y++) {
          const d = y - HOR // a river winds down toward us
          const x = 112 + Math.sin(d * 0.42) * (2 + d * 0.75) + d * 0.6
          p.rect(x, y, 1 + d * 0.16, 1, c.river)
        }
        for (let i = 0; i < 44; i++) {
          const d = 1 + hash(i, 25) ** 1.6 * 17
          const x = 46 + hash(i, 26) * 114
          const r = 0.7 + d * 0.13
          p.ellipse(x, HOR + d, r * 1.4, r, c.wood)
          if (r > 1.3) p.rect(x - r, HOR + d - r, r, 1, c.f0)
        }
        p.sprite(['....r......', '....r......', '...rwr.....', '...www.rrr.', 'rrrwwwrrrrr', 'wwwwwwwwwww', '.w.www.w.w.'], { r: c.roof, w: c.wall }, 80, 67)
        p.sprite(['.rrr.', 'rrrrr', 'wwwww'], { r: c.roof, w: c.wall }, 93, 72)
      },
    },
    {
      name: 'Cloud shadow',
      note: 'The land darkens under the drifting shadow, two steps only. It ties sky and ground together.',
      draw: (p, f) => {
        const { c } = f
        const dark: Record<number, string> = {}
        for (const [a, b] of [['f0', 'sh'], ['f1', 'f0'], ['f2', 'f1'], ['f3', 'sh'], ['f4', 'f1'], ['river', 'hillF'], ['wood', 'g0'], ['wall', 'far0']]) dark[parseInt(c[a].slice(1), 16)] = c[b]
        const off = cycle(f, 1) * 240
        for (const [x0, len] of [[0, 86], [130, 60]])
          for (let y = HOR; y < H; y++) {
            const d = y - HOR
            const mid = ((x0 + off) % 240) - 45
            const half = (len / 2) * Math.sqrt(Math.max(0, 1 - ((d - 10) / 11) ** 2)) + (noise(d * 0.8, x0) - 0.5) * 9
            p.recolor(mid - half, y, half * 2, 1, (_x, _y, v) => dark[v] ?? null)
          }
      },
    },
    {
      name: 'Birds',
      note: 'Three pixels wide. They make the cloud behind them kilometers tall.',
      draw: (p, f) => {
        for (let i = 0; i < 7; i++) {
          const x = 178 - cycle(f, 1, 0.42) * 200 + Math.abs(i - 3) * 5 + i
          const y = 31 + i * 2 + wave(f, 3) * 2
          const up = Math.floor((f.t + i * 3) / 5) % 4
          p.sprite(up === 0 ? ['b.b', '.b.'] : up === 2 ? ['.b.', 'b.b'] : ['...', 'bbb'], { b: f.c.bird }, x, y)
        }
      },
    },
    {
      name: 'Airship',
      note: 'The focal point: the only saturated red, placed over the lightest part of the cloud.',
      draw: (p, f) => {
        const { c } = f
        const x = 176 - cycle(f, 1, 0.42) * 226
        const y = 40 + wave(f, 4) * 1.6
        const cols = { L: c.hullL, h: c.hull, d: c.hullD, t: c.trim, g: c.gond, w: c.trim }
        p.sprite(fin, cols, x + 26, y)
        p.sprite(airship, cols, x, y)
        const spin = f.t % 2
        p.rect(x + 21, y + (spin ? 10 : 11), 1, spin ? 3 : 1, c.cu2)
        p.sprite([['pp..', '.ppp'], ['.pp.', 'pp.p'], ['ppp.', '...p']][Math.floor(f.t / 2) % 3], { p: c.trim }, x + 31, y + 3) // pennant
      },
    },
    {
      name: 'Near hill',
      note: 'Dark, warm and detailed. Bands of wind run through the grass.',
      draw: (p, f) => {
        const { c } = f
        const top = (x: number) => 73 + (x * x) / 400 + noise(x * 0.3, 41) * 1.5
        for (let x = 0; x < 92; x++) for (let y = Math.round(top(x)); y < H; y++) {
          const d = y - top(x)
          const gust = Math.sin(x * 0.11 + d * 0.13 - (f.t / f.loop) * Math.PI * 2 * 8)
          const v = rough(x * 0.5, y * 0.22, 42) + (gust > 0.55 ? 0.16 : 0) - d * 0.018
          p.px(x, y, v > 0.72 ? c.g3 : v > 0.5 ? c.g2 : v > 0.3 ? c.g1 : c.g0)
        }
        for (let x = 0; x < 90; x += 1) {
          const tall = Math.round(hash(x, 43) * 3 + (hash(x, 44) > 0.88 ? 4 : 0))
          const lean = Math.sin(x * 0.11 - (f.t / f.loop) * Math.PI * 2 * 8) * 0.7 + 0.8
          for (let k = 1; k <= tall; k++) p.px(x + lean * (k / 4), top(x) - k, k === tall && hash(x, 45) > 0.5 ? c.g4 : c.g3)
        }
      },
    },
    {
      name: 'Watcher',
      note: 'A child waves twice, then waits. A held pose makes the wave readable.',
      draw: (p, f) => {
        const { c } = f
        const a = timeline(f.t, [[0, 60], [1, 4], [2, 4], [1, 4], [2, 4], [1, 4], [2, 4], [0, 36]] as [number, number][])
        const body = ['.......', '..tt...', '.tttt..', '..ss...', '.rrrr..', '.rrrr..', '.rrrr..', '..kk...', '..kk...', '..k.k..']
        p.sprite(body, { t: c.trim, s: c.trunkL, r: c.hull, k: c.gond }, 52, 71)
        if (a === 0) p.rect(56, 76, 1, 2, c.trunkL)
        if (a === 1) p.line(57, 74, 58, 71, c.trunkL)
        if (a === 2) p.line(57, 74, 60, 72, c.trunkL)
      },
    },
    {
      name: 'Old tree',
      note: 'Frames the left side. Three drawings of the leaves, changed only when a gust arrives.',
      draw: (p, f) => {
        const { c } = f
        const sway = timeline(f.t, [[0, 40], [1, 6], [2, 6], [1, 8]] as [number, number][])
        for (let y = 36; y < 78; y++) {
          const half = 2.3 + Math.max(0, y - 68) ** 1.5 * 0.13 + Math.max(0, 46 - y) * 0.1
          const mx = 12 + Math.sin(y * 0.1) * 1.4
          for (let x = Math.round(mx - half); x <= mx + half; x++) p.px(x, y, x > mx + half - 1.6 ? c.trunkL : c.trunk)
        }
        p.line(14, 50, 27, 38, c.trunk)
        p.line(14, 51, 27, 39, c.trunk)
        p.line(10, 48, 1, 38, c.trunk)
        stamp(p, crown[sway], ramp(c, 'g0', 'g1', 'g2', 'g3', 'g4'), -3 + (sway ? 1 : 0), 0)
      },
    },
  ],
} satisfies SceneDef
