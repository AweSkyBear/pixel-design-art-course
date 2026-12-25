// An alpine valley in seven depth planes. The camera slides sideways and every plane moves by its own amount.
import { cycle, hash, noise, timeline, wave, type Pal, type SceneDef } from './_painter.ts'
import { bake, conifers, crag, puffs, ramp, range, rough, stamp, tidy } from './_sceneries.ts'

const W = 160
const H = 90
const CAM = 48

const palettes: Record<string, Pal> = {
  Morning: {
    sky0: '#4a86c4', sky1: '#74acd8', sky2: '#a9d0e4', sky3: '#dfeae4', cl0: '#c4d9e6', cl1: '#f4f6ee',
    far0: '#9dbdd4', far1: '#b4cedd', far2: '#d3e2e6',
    rk0: '#4f6388', rk1: '#6f86a6', rk2: '#97a7b6', rk3: '#c9bfae', sn0: '#8fb0d6', sn1: '#c8dcec', sn2: '#fffaf0',
    mist: '#cfe0e6', fr0: '#4f7d8c', fr1: '#64939a', fr2: '#86ad9c', fr3: '#aec6a0',
    wd0: '#1f4a4c', wd1: '#2f6656', wd2: '#4f8a56', wd3: '#8fb45c',
    md0: '#3f7a50', md1: '#66a055', md2: '#9cc25c', md3: '#d6da7c', water: '#6db4d6', waterL: '#e4f4f2',
    wall: '#f7ecd0', wallD: '#a99cae', roof: '#b3493f', roofD: '#6f3044', smoke: '#e6ece8',
    nr0: '#14242f', nr1: '#24404a', nr2: '#486a62', nr3: '#8f9c70', pn0: '#0e1f28', pn1: '#1c3d3c', pn2: '#3f6b48', beast: '#2c1f28', beastL: '#8a5f48',
  },
  Alpenglow: {
    sky0: '#3b4a86', sky1: '#6a6aa4', sky2: '#a98ab0', sky3: '#f0b8a4', cl0: '#c08ca8', cl1: '#ffd0a4',
    far0: '#8a80b0', far1: '#a48eb4', far2: '#d8a4ac',
    rk0: '#4a3f6c', rk1: '#75557c', rk2: '#b06c74', rk3: '#e89a74', sn0: '#8478ae', sn1: '#e89c94', sn2: '#ffd9a4',
    mist: '#b092b8', fr0: '#54507e', fr1: '#66608a', fr2: '#7d6e8c', fr3: '#a08090',
    wd0: '#24284c', wd1: '#34385a', wd2: '#4a4c62', wd3: '#786868',
    md0: '#3a4460', md1: '#525a68', md2: '#74706c', md3: '#a88c78', water: '#a98ab0', waterL: '#ffd0a4',
    wall: '#ffd9a4', wallD: '#75557c', roof: '#7d3c50', roofD: '#4c2c48', smoke: '#c4a4bc',
    nr0: '#100f22', nr1: '#201e38', nr2: '#443a54', nr3: '#8a6468', pn0: '#0c0c1c', pn1: '#1c1f38', pn2: '#37394c', beast: '#181226', beastL: '#b0685c',
  },
  Winter: {
    sky0: '#7f9ab8', sky1: '#9db4ca', sky2: '#bfd0dc', sky3: '#e6e8e4', cl0: '#cad6e0', cl1: '#f4f4f0',
    far0: '#a4b8cc', far1: '#b8c8d6', far2: '#d6dfe4',
    rk0: '#4c5c78', rk1: '#6b7d98', rk2: '#8f9eb0', rk3: '#bcc0c2', sn0: '#93acc8', sn1: '#c6d6e4', sn2: '#fbfaf4',
    mist: '#d2dce4', fr0: '#6a8096', fr1: '#8a9eb0', fr2: '#b4c4d0', fr3: '#dee6ea',
    wd0: '#2c4256', wd1: '#4a6478', wd2: '#8ba4b4', wd3: '#e2eaee',
    md0: '#8ca6bc', md1: '#b4c8d6', md2: '#d6e2e8', md3: '#f2f4f2', water: '#54789a', waterL: '#c6d6e4',
    wall: '#f0dfb8', wallD: '#7f8298', roof: '#e8eef2', roofD: '#8f6058', smoke: '#eef0ee',
    nr0: '#141e2e', nr1: '#26364a', nr2: '#54687c', nr3: '#e2eaee', pn0: '#101a28', pn1: '#20344a', pn2: '#9cb2c2', beast: '#2c222c', beastL: '#8a6a58',
  },
}
const LIGHT: [number, number, number] = [-0.75, 0.6, 0.35]

const clouds = [
  tidy(puffs(70, 20, [[8, 15, 3], [16, 13, 5], [25, 10, 6, 2], [35, 12, 6, 1], [45, 13, 5], [55, 15, 3.5], [63, 16, 2]], { light: [-0.6, -0.7, 0.4], cuts: [0.32], rag: 1, leaf: 0.3, flat: 16, salt: 3 }), 2),
  tidy(puffs(50, 14, [[6, 11, 2], [14, 9, 4], [23, 8, 4.5, 1], [32, 10, 3], [40, 11, 2]], { light: [-0.6, -0.7, 0.4], cuts: [0.32], rag: 1, leaf: 0.3, flat: 11, salt: 8 }), 2),
]
const farRange = tidy(range(W + 10, 56, {
  base: 55, depth: 50, tilt: 0.1, rough: 14, scale: 0.09, salt: 22, light: LIGHT,
  peaks: [{ x: 14, z: 25, h: 27, s: 0.9 }, { x: 44, z: 20, h: 20, s: 0.8 }, { x: 78, z: 28, h: 24, s: 0.9 }, { x: 142, z: 22, h: 30, s: 0.95 }, { x: 166, z: 26, h: 24, s: 0.9 }],
  shade: (l, h) => (h > 14 && l > 0.6 ? 2 : l > 0.45 ? 1 : 0),
}), 2)
// the great peak: 0-3 rock, 4-6 snow. Snow lies where the slope is gentle and high enough.
const peak = tidy(range(W + 24, 66, {
  base: 64, depth: 104, tilt: 0.08, rough: 22, scale: 0.07, salt: 41, light: LIGHT,
  peaks: [{ x: 103, z: 64, h: 53, s: 0.92 }, { x: 80, z: 48, h: 31, s: 0.85 }, { x: 131, z: 46, h: 34, s: 0.9 }, { x: 48, z: 52, h: 20, s: 0.7 }, { x: 160, z: 50, h: 22, s: 0.7 }],
  shade: (l, h, steep, x, y) => {
    const line = 22 + noise(x * 0.16, 3) * 9 // the snow line wanders
    const snow = h > line + 12 ? steep < 3.6 : h > line && steep < 1.25 + (h - line) * 0.05
    if (snow) return l > 0.62 ? 6 : l > 0.3 ? 5 : 4
    return l > 0.82 ? 3 : l > 0.5 ? 2 : l > 0.18 ? 1 : 0
  },
}), 1, 2)
const farWood = conifers(W + 30, 74, (x) => 58 - Math.max(0, 62 - x) * 0.27 - Math.max(0, x - 118) * 0.2 - noise(x * 0.08, 6) * 3, () => 74, { size: 4, salt: 3, sun: (x) => (x > 90 ? 0.62 : 0.3) })
const wood = conifers(W + 40, H, (x) => 74 - Math.max(0, 58 - x) * 0.5 - Math.max(0, x - 146) * 0.42 - noise(x * 0.1, 9) * 3, (x) => (x < 66 || x > 140 ? H : 0), { size: 7, salt: 5, sun: (x, y) => (x > 100 ? 0.66 : 0.34) + (rough(x * 0.05, y * 0.08, 4) - 0.5) * 0.7 })
const meadow = tidy(bake(W + 40, 30, (x, y) => {
  const top = 3 + Math.sin(x * 0.045 + 1) * 1.6 + noise(x * 0.1, 12) * 1.2
  if (y < top) return -1
  const v = rough(x * 0.045, y * 0.2, 13) + Math.max(-0.1, 0.16 - Math.abs(x - 100) * 0.006) - y * 0.006
  return y < top + 1 ? 3 : v > 0.66 ? 3 : v > 0.48 ? 2 : v > 0.32 ? 1 : 0
}), 2)
const ledgeTop = (x: number) => (x < 74 ? 78 + (x > 48 ? (x - 48) ** 1.4 * 0.11 : Math.sin(x * 0.14)) : x > 152 ? 86 - (x - 152) * 0.16 : 99) + noise(x * 0.4, 14) * 1.5
const ledge = tidy(bake(W + 70, H, (x, y) => {
  const d = y - ledgeTop(x)
  if (d < 0) return -1
  return d < 1.5 ? 3 : Math.min(2, crag(x, y, { bw: 10, bh: 9, salt: 15 }) - (d > 7 ? 1 : 0))
}), 1, 2)

const church = [
  '...t..........',
  '...t..........',
  '..rrd.........',
  '..rrd.........',
  '.rrrrd........',
  '..wwv.........',
  '..wkv.rrrrrd..',
  '..wwvrrrrrrrd.',
  '..wwrrrrrrrrrd',
  '..wwvwwwwwwvv.',
  '..wwvwkwwkwvv.',
  '..wkvwwwwwwvv.',
]
const house = ['.rrrrd.', 'rrrrrrd', '.wwwwv.', '.wkwkv.']
const ibex = [
  '..................hh...',
  '................hh..h..',
  '...............h.....h.',
  '..............h..h...h.',
  '..............h.bbb....',
  '..............bbbbbb...',
  '..............bbbb.bb..',
  '...llllllllllbbbb......',
  '..blbbbbbbbbbbbbb......',
  '.b.bbbbbbbbbbbbb.......',
  '...bbbbbbbbbbbbb.......',
  '...bbbbbbbbbbbb........',
  '...bbb.....bbbb........',
  '...bb.......bbb........',
  '...b.b......b.b........',
  '...b.b......b.b........',
  '...b.b......b.b........',
]
// the same animal with its head turned back toward the valley
const ibexTurn = [
  '.............hhh.......',
  '............h...h......',
  '...........h..h..h.....',
  '...........h..h..h.....',
  '................bbb....',
  '..............bbbbbb...',
  '..............bbbb.b...',
  ...ibex.slice(7),
]

const plane = (f: { cam: number }, k: number) => -Math.round(f.cam * k)

export default {
  title: 'Alpine valley',
  w: W,
  h: H,
  fps: 12,
  loop: 480,
  camera: CAM,
  palettes,
  layers: [
    {
      name: 'Sky',
      note: 'Never moves with the camera: it is infinitely far away.',
      draw: (p, { c }) => {
        const cols = [c.sky0, c.sky1, c.sky2, c.sky3]
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
          const v = y + (noise(x * 0.04 + y * 0.25, 2) - 0.5) * 5
          p.px(x, y, cols[v < 11 ? 0 : v < 24 ? 1 : v < 38 ? 2 : 3])
        }
      },
    },
    {
      name: 'Clouds',
      note: 'Camera 0.1. Two tones are enough: they must not compete with the snow.',
      draw: (p, f) => {
        const u = cycle(f, 1) * 260
        for (const [k, x, y] of [[0, 10, 3], [1, 96, 14], [0, 176, 9]]) stamp(p, clouds[k], ramp(f.c, 'cl0', 'cl1'), ((x + u) % 260) - 72 + plane(f, 0.1), y)
      },
    },
    {
      name: 'Far range',
      note: 'Camera 0.2. Three steps, all close to the sky color.',
      draw: (p, f) => stamp(p, farRange, ramp(f.c, 'far0', 'far1', 'far2'), plane(f, 0.2), 3),
    },
    {
      name: 'Great peak',
      note: 'Camera 0.4. Ridges run down from the summit; each has a warm lit side and a blue one.',
      draw: (p, f) => stamp(p, peak, ramp(f.c, 'rk0', 'rk1', 'rk2', 'rk3', 'sn0', 'sn1', 'sn2'), plane(f, 0.4), 0),
    },
    {
      name: 'Summit cloud',
      note: 'A thin flag of cloud hangs on the lee side. It proves how high the mountain is.',
      draw: (p, f) => {
        const x0 = 104 + plane(f, 0.4)
        for (let i = 0; i < 48; i++) {
          const u = i / 48
          const y = 17 + u * 5 + Math.sin(u * 9 - (f.t / f.loop) * Math.PI * 2 * 4) * (0.6 + u * 1.4)
          const th = Math.sin(Math.min(1, u * 1.15) * Math.PI) * 2.4 * (0.6 + 0.4 * wave(f, 4, -u * 1.5))
          for (let k = -th; k < th; k++) p.px(x0 + i, y + k, k < -th + 1.2 ? f.c.cl1 : f.c.cl0)
        }
      },
    },
    {
      name: 'Forest ridge',
      note: 'Camera 0.6. Trees are three pixels wide: a texture, not portraits.',
      draw: (p, f) => stamp(p, farWood, ramp(f.c, 'fr0', 'fr1', 'fr2', 'fr3'), plane(f, 0.6), 0),
    },
    {
      name: 'Valley mist',
      note: 'Camera 0.65. Long flat banks with soft ends slide between the planes.',
      draw: (p, f) => {
        for (let i = 0; i < 6; i++) {
          const len = 40 + hash(i, 51) * 45
          const x0 = ((hash(i, 52) * 260 + cycle(f, 1) * 260) % 260) - 85 + plane(f, 0.65)
          const y = 58 + hash(i, 53) * 9
          for (let x = 0; x < len; x++) {
            const s = Math.sin((x / len) * Math.PI)
            const th = s * (0.8 + noise(x * 0.13, i) * 2.6)
            if (noise(x * 0.22, i + 7) > 0.25 || s > 0.7) for (let k = -th; k <= th * 0.4; k++) p.px(x0 + x, y + k, f.c.mist)
          }
        }
      },
    },
    {
      name: 'Meadows',
      note: 'Camera 0.8. The brightest greens sit around the village and point at it.',
      draw: (p, f) => {
        const { c } = f
        const o = plane(f, 0.8)
        stamp(p, meadow, ramp(c, 'md0', 'md1', 'md2', 'md3'), o, 63)
        for (let y = 67; y < H; y++) { // the river: slow bends, wider toward us
          const d = y - 67
          const x = 88 + Math.sin(d * 0.36 + 0.5) * (4 + d * 0.7) + d * 1.1 + o
          const w = 1.4 + d * 0.27
          p.rect(x, y, w, 1, c.water)
          for (let k = 0; k < 2; k++) if (wave(f, 10 + (y % 3) * 2, hash(y, 54 + k)) > 0.25) p.rect(x + hash(y, 56 + k) * w * 0.7, y, 1 + d * 0.06, 1, c.waterL)
        }
      },
    },
    {
      name: 'Village',
      note: 'The focal point: straight edges, the lightest walls and the only reds.',
      draw: (p, f) => {
        const { c } = f
        const o = plane(f, 0.8)
        const cols = { t: c.roofD, r: c.roof, d: c.roofD, w: c.wall, v: c.wallD, k: c.roofD }
        p.sprite(house, cols, 98 + o, 65)
        p.sprite(house, cols, 126 + o, 66)
        p.sprite(church, cols, 106 + o, 58)
        p.sprite(house, cols, 119 + o, 69)
        p.sprite(house, cols, 95 + o, 71)
        for (let i = 0; i < 7; i++) {
          const u = cycle(f, 6, i / 7)
          const r = 0.5 + u * 1.6
          if (u < 0.92) p.ellipse(122 + o + u * u * 13 + Math.sin(u * 6) * 0.8, 68 - u * 17, r, r * 0.8 * (u > 0.75 ? 0.5 : 1), c.smoke)
        }
      },
    },
    {
      name: 'Dark forest',
      note: 'Camera 0.9. Two dark wedges close the valley like a pair of curtains.',
      draw: (p, f) => stamp(p, wood, ramp(f.c, 'wd0', 'wd1', 'wd2', 'wd3'), plane(f, 0.9), 0),
    },
    {
      name: 'Eagle',
      note: 'Two wing beats, then a long glide on a wide circle.',
      draw: (p, f) => {
        const a = cycle(f, 2) * Math.PI * 2
        const x = 66 + Math.cos(a) * 34 + plane(f, 0.7)
        const y = 32 + Math.sin(a) * 9
        const k = timeline(f.t, [[0, 60], [1, 3], [0, 2], [2, 3], [0, 2], [1, 3], [0, 2], [2, 3], [0, 2]] as [number, number][])
        const poses = [['bb.......bb', '..bbbbbbb..', '....bbb....', '...........'], ['b.........b', '.b.......b.', '..bb...bb..', '...bbbbb...'], ['...........', '...bbbbb...', '.bbbbbbbbb.', 'b...bbb...b']]
        p.sprite(poses[k], { b: f.c.beast }, x, y, { flipX: Math.sin(a) > 0 })
      },
    },
    {
      name: 'Rock ledge',
      note: 'Camera 1.4: nearer than the picture plane, so it moves fastest.',
      draw: (p, f) => {
        const { c } = f
        const o = plane(f, 1.4)
        stamp(p, ledge, ramp(c, 'nr0', 'nr1', 'nr2', 'nr3'), o, 0)
        for (let i = 0; i < 60; i++) {
          const x = hash(i, 61) * 228
          if (x > 78 && x < 150) continue
          const tall = 1 + hash(i, 62) * 4
          for (let k = 0; k < tall; k++) p.px(x + o + wave(f, 9, x * 0.02) * 0.09 * k * k, ledgeTop(x) - k, k > tall - 2 ? c.nr3 : c.pn2)
        }
        const pose = timeline(f.t, [[0, 110], [1, 70], [0, 150], [1, 30], [0, 120]] as [number, number][])
        p.sprite(pose ? ibexTurn : ibex, { b: c.beast, l: c.beastL, h: c.beastL }, 34 + o, 62)
      },
    },
    {
      name: 'Hero pines',
      note: 'Camera 1.6. Only these trees get real branches. They sway from the tip.',
      draw: (p, f) => {
        const { c } = f
        const o = plane(f, 1.6)
        for (const [x, base, h] of [[9, 92, 74], [24, 94, 46], [222, 96, 80], [205, 95, 40]]) {
          const lean = Math.round(wave(f, 6, x * 0.01) * 1.2)
          for (let i = 0; i < h; i++) {
            const u = i / h
            const y = base - h + i
            const tier = 7
            const v = (i % tier) / tier
            const mx = x + o + (u < 0.3 ? lean : 0)
            const half = u * h * 0.17 * (0.5 + v * 0.75) + v * 1.4
            const l = half * (0.82 + hash(Math.floor(i / tier), x) * 0.36)
            const r = half * (0.82 + hash(Math.floor(i / tier), x + 1) * 0.36)
            for (let dx = -Math.round(l); dx <= Math.round(r); dx++) {
              const under = v > 0.72 && Math.abs(dx) > half * 0.55 && hash(dx * 3 + i, x) > 0.55 // ragged needles under each branch
              if (under) continue
              p.px(mx + dx, y, v < 0.5 && dx < -l * 0.25 && dx > -l + 0.5 && hash(dx + i * 7, 3) > 0.3 ? c.pn2 : dx > r * 0.4 || v > 0.6 ? c.pn0 : c.pn1)
            }
          }
          p.rect(x + o, base - 4, 2, 6, c.pn0)
        }
      },
    },
  ],
} satisfies SceneDef
