// Northern lights over a frozen lake: two folded curtains of light, a warm tent, a traveler and a dog.
import { cycle, hash, hex, mix, noise, snap, timeline, wave, type Frame, type Painter, type Pal, type SceneDef } from './_painter.ts'
import { bake, colors, noise2, ramp, range, rough, stamp, tidy } from './_sceneries.ts'

const W = 160
const H = 90
const HOR = 60
const LAKE = 71 // near shore

const palettes: Record<string, Pal> = {
  'Green fire': {
    sky0: '#080b1e', sky1: '#0c1530', sky2: '#122445', sky3: '#1a3a58', star: '#8fb0c8', starH: '#f0f8ff',
    a1: '#12404f', a2: '#1b6a63', a3: '#2fa878', a4: '#7ae69a', a5: '#d9ffd0', v1: '#2a2a5c', v2: '#54408a', v3: '#9a5fb0',
    m0: '#0f1c38', m1: '#1c3352', m2: '#2f5a70', m3: '#5f9c9c', m4: '#a8dcc0',
    wood: '#0c1a30', woodL: '#1c3a4c', ice: '#16304e',
    s0: '#14264a', s1: '#23466a', s2: '#3f7488', s3: '#74b4ac', s4: '#c0ecd0',
    pine: '#070d1c', pineL: '#132a3a', cap: '#4f8f94', capL: '#a8dcc0',
    tent0: '#8a3a34', tent1: '#e0733c', tent2: '#ffb04f', tent3: '#ffe9a0', pole: '#3a1f2b', warm: '#a8706a',
    ink: '#060914', coat: '#7a3242', coatL: '#c8574a', fur: '#d8c8b0', dog: '#46566e', dogL: '#dfe8ee', breath: '#74b4ac',
  },
  'Rose storm': {
    sky0: '#0b0a20', sky1: '#161334', sky2: '#251d4a', sky3: '#3b2a5e', star: '#a89cc8', starH: '#fff4ff',
    a1: '#43235f', a2: '#74306f', a3: '#c04a80', a4: '#ff8f94', a5: '#ffe4c4', v1: '#23296a', v2: '#3550a0', v3: '#5a8fd0',
    m0: '#171634', m1: '#2a2650', m2: '#4d3d70', m3: '#93628c', m4: '#e6a8a8',
    wood: '#12112a', woodL: '#30284c', ice: '#251f4a',
    s0: '#1f1d44', s1: '#383064', s2: '#604a82', s3: '#a4749c', s4: '#f0bcb8',
    pine: '#0a0918', pineL: '#221c3a', cap: '#7a5486', capL: '#e6a8a8',
    tent0: '#8a3a34', tent1: '#e0733c', tent2: '#ffb04f', tent3: '#ffe9a0', pole: '#3a1f2b', warm: '#c07870',
    ink: '#080612', coat: '#2f5a78', coatL: '#5fa0b0', fur: '#d8c8b0', dog: '#4c4668', dogL: '#f0e4ee', breath: '#a4749c',
  },
}

const LIGHT: [number, number, number] = [-0.6, 0.75, 0.3]
const peaks = tidy(range(W, HOR + 1, {
  base: 61, depth: 70, tilt: 0.12, rough: 19, scale: 0.09, salt: 12, light: LIGHT,
  peaks: [{ x: 22, z: 34, h: 25, s: 0.85 }, { x: 58, z: 46, h: 14, s: 0.6 }, { x: 116, z: 40, h: 31, s: 0.95 }, { x: 146, z: 30, h: 21, s: 0.85 }, { x: 88, z: 55, h: 12, s: 0.6 }],
  shade: (l, h) => {
    const v = l + Math.min(0, h - 20) * 0.026 // the foot of the range sinks into the night
    return v > 0.95 && h > 15 ? 4 : v > 0.76 ? 3 : v > 0.5 ? 2 : v > 0.2 ? 1 : 0
  },
}), 2, 3)

const shoreY = (x: number) => LAKE + 1 + Math.sin(x * 0.05 + 0.6) * 1.6 + (x > 118 ? (x - 118) * -0.12 : 0) - (x < 34 ? (34 - x) * 0.16 : 0)
const snow = tidy(bake(W, H, (x, y) => {
  const d = y - shoreY(x)
  if (d < 0) return -1
  if (d < 1) return 4
  // long soft drifts: each one is bright on top and falls into shadow
  const v = d * 0.34 + rough(x * 0.035, y * 0.12, 6) * 3.4 + Math.sin(x * 0.04) * 0.8
  const u = v - Math.floor(v)
  const fade = d / 26
  return u < 0.16 ? (fade > 0.55 ? 2 : 3) : u < 0.42 ? 2 : u < 0.8 - fade * 0.3 ? 1 : fade > 0.3 ? 0 : 1
}), 2, 3)

/** Light adds up where the curtain folds over itself, just like real cloth held up to a window. */
function curtains(f: Frame) {
  const lum = new Float32Array(W * 64)
  const high = new Float32Array(W * 64)
  const T = (f.t / f.loop) * Math.PI * 2
  const ribbons = [
    { y: 42, tall: 40, amp: 9, k: 0.05, gain: 0.8, ph: 0.4, dir: 1 },
    { y: 24, tall: 22, amp: 7, k: 0.043, gain: 0.42, ph: 2.6, dir: -1 },
  ]
  for (const r of ribbons)
    for (let s = -30; s < W + 30; s += 0.34) {
      const a = s * r.k + r.ph
      const x = s + Math.sin(a * 2.1 + T * r.dir) * r.amp + Math.sin(a * 4.7 - T * 2 * r.dir) * r.amp * 0.32
      const foot = r.y + Math.sin(a * 1.3 - T * r.dir + 1) * 7 + Math.cos(a * 2.1 + T * r.dir) * 4 - s * 0.05
      const ray = 0.5 + 0.28 * Math.sin(s * 0.42 + T * 3 * r.dir) + 0.22 * Math.sin(s * 0.93 - T * 5 * r.dir + 1)
      const life = 0.72 + 0.28 * Math.sin(s * 0.03 - T * 2 * r.dir)
      const tall = r.tall * (0.55 + ray * 0.6)
      const xi = Math.round(x)
      if (xi < 0 || xi >= W) continue
      for (let k = -1; k < tall; k++) {
        const y = Math.round(foot - k)
        if (y < 0 || y >= 64) continue
        const u = k / tall
        const v = r.gain * life * (0.5 + ray * 0.7) * (k < 0 ? 0.4 : (1 - u) ** 1.7) * 0.34
        lum[y * W + xi] += v
        high[y * W + xi] += v * u
      }
    }
  return { lum, high }
}

function pine(p: Painter, c: Pal, x: number, base: number, h: number) {
  p.rect(x, base - 2, h > 24 ? 2 : 1, 3, c.pine)
  for (let i = 0; i < h - 2; i++) {
    const tier = h > 24 ? 6 : 4
    const u = (i % tier) / tier
    const half = Math.round(i * 0.2 + u * (1.6 + i * 0.09))
    const y = base - h + i
    for (let dx = -half; dx <= half; dx++) p.px(x + dx, y, c.pine)
    if (u > 0.4 && half > 1) p.rect(x + half - Math.ceil(half * 0.5), y, Math.ceil(half * 0.4), 1, c.pineL)
    // snow lies on top of each tier, thicker on the lit left side
    if (u < 0.45 && i > 1) for (let dx = -half; dx <= half * 0.4; dx++) if (hash(dx + i * 9, x) > 0.22) p.px(x + dx, y, dx < -half * 0.3 ? c.capL : c.cap)
  }
  p.px(x, base - h - 1, c.capL)
}

const tent = [
  '............p.p.............',
  '.............p..............',
  '............222.............',
  '...........22211............',
  '..........3222110...........',
  '.........332221110..........',
  '........33222p11110.........',
  '.......332222p111100........',
  '......332222pTp111100.......',
  '.....3322222pTp1111100......',
  '....3322222pTTTp1111100.....',
  '...33222222pTTTp11111100....',
  '..33222222pTTTTTp11111000...',
  '..32222222pTTTTTp11111000...',
  '.332222222pTTTTTp111110000..',
  '.322222222pTTTTTp111110000..',
]
const person = [
  '...fff...',
  '..fcccf..',
  '..fcccf..',
  '..lcccc..',
  '.lccccck.',
  '.lccccck.',
  '.lccccck.',
  '.lccccck.',
  '.lkkkkkk.',
  '.lccccck.',
  '..lccck..',
  '..kk.kk..',
  '..kk.kk..',
  '..kk.kk..',
]
const dogA = ['.....g.g...', '.....www...', '....wgwggk.', '....wwwww..', '....ggww...', '...gggww...', '..ggggww...', '.gggggww...', '.ggggwww...', 'wwggww.w...', '.wwwww.ww..']
const dogB = ['....g......', '...gwg..k..', '....wwwgg..', '....wwwww..', '....ggww...', '...gggww...', '..ggggww...', '.gggggww...', 'wggggwww...', 'w.ggww.w...', '.wwwww.ww..']

export default {
  title: 'Aurora over the frozen lake',
  w: W,
  h: H,
  fps: 12,
  loop: 480,
  palettes,
  layers: [
    {
      name: 'Night sky',
      note: 'Four very close dark steps. The sky must stay quiet so the light can shout.',
      draw: (p, { c }) => {
        const cols = [c.sky0, c.sky1, c.sky2, c.sky3]
        for (let y = 0; y <= HOR; y++) for (let x = 0; x < W; x++) {
          const v = y + (noise(x * 0.04 + y * 0.2, 2) - 0.5) * 7
          p.px(x, y, cols[v < 14 ? 0 : v < 31 ? 1 : v < 47 ? 2 : 3])
        }
      },
    },
    {
      name: 'Stars',
      note: 'Mostly still. A few blink, one falls each loop, and the curtains cover them.',
      draw: (p, f) => {
        for (let i = 0; i < 64; i++) {
          if (i % 4 === 0 && wave(f, 6 + (i % 7), hash(i, 6)) < -0.6) continue
          p.px(hash(i, 1) * W, hash(i, 2) ** 1.3 * 52, i % 6 ? f.c.star : f.c.starH)
        }
        const u = (f.t - 200) / 9
        if (u >= 0 && u < 1.4) for (let k = 0; k < 9; k++) if (u - k * 0.05 > 0 && u - k * 0.05 < 1) p.px(128 + (u - k * 0.05) * 26, 5 + (u - k * 0.05) * 12, k < 3 ? f.c.starH : f.c.star)
      },
    },
    {
      name: 'Aurora',
      note: 'Hard bright lower edge, soft rays upward, violet at the top. Brightest where the cloth folds.',
      draw: (p, f) => {
        const { c } = f
        const { lum, high } = curtains(f)
        const g = [c.a1, c.a2, c.a3, c.a4, c.a5]
        const v = [c.v1, c.v2, c.v3]
        for (let y = 0; y < HOR; y++) for (let x = 0; x < W; x++) {
          const i = y * W + x
          const l = lum[i]
          if (l < 0.075) continue
          const s = l > 0.85 ? 4 : l > 0.55 ? 3 : l > 0.32 ? 2 : l > 0.16 ? 1 : 0
          const up = high[i] / l
          p.px(x, y, up > 0.45 && s < 3 ? v[s] : g[s])
        }
      },
    },
    {
      name: 'Mountains',
      note: 'Snow takes the color of the light: green on top, night blue on the shadow side.',
      draw: (p, { c }) => stamp(p, peaks, ramp(c, 'm0', 'm1', 'm2', 'm3', 'm4'), 0, 0),
    },
    {
      name: 'Far forest',
      note: 'One dark uneven line. It separates bright snow from bright ice.',
      draw: (p, { c }) => {
        for (let x = 0; x < W; x++) {
          const h = 2 + noise(x * 0.16, 31) * 4 + (hash(x, 32) > 0.5 ? 1.6 : 0)
          for (let k = 0; k < h; k++) p.px(x, HOR - k, k > h - 1.6 && hash(x, 33) > 0.6 ? c.woodL : c.wood)
        }
      },
    },
    {
      name: 'Frozen lake',
      note: 'The sky again, upside down, squashed and darker. Ice blurs sideways, so it is drawn in dashes.',
      draw: (p, f) => {
        const s = p.snapshot()
        const pal = colors(f.c, 'tent0', 'tent1', 'tent2', 'tent3', 'warm', 'coat', 'coatL', 'fur', 'dogL', 'dog', 'breath', 'starH')
        const ice = hex(f.c.ice)
        for (let y = HOR + 1; y < LAKE + 5; y++) {
          const d = y - HOR
          for (let x = 0; x < W; x++) {
            const cell = Math.floor((x + hash(y, 8) * 9) / (3 + (y % 3)))
            const src = s.get(Math.min(W - 1, Math.max(0, x + (hash(cell, y) - 0.5) * 3)), HOR - d * 3.6)
            p.px(x, y, snap(mix(src < 0 ? ice : src, ice, 0.34), pal))
          }
        }
        p.rect(0, HOR + 1, W, 1, f.c.sky3)
        for (let i = 0; i < 9; i++) p.rect(hash(i, 71) * W, HOR + 3 + hash(i, 72) * 9, 4 + hash(i, 73) * 12, 1, f.c.s2) // cracks and blown snow
      },
    },
    {
      name: 'Snow field',
      note: 'Five steps in long drifts: a lit crest, then a slow fall into blue shadow.',
      draw: (p, { c }) => {
        stamp(p, snow, ramp(c, 's0', 's1', 's2', 's3', 's4'), 0, 0)
        for (let i = 0; i < 15; i++) { // footprints lead the eye in from the corner
          const u = i / 15
          const x = 34 + u * 40
          const y = 88 - u * 9.5 + (i % 2)
          p.rect(x, y, u < 0.5 ? 2 : 1, 1, c.s0)
          p.px(x, y + 1, c.s3)
        }
      },
    },
    {
      name: 'Tent',
      note: 'The only warm light. It is small, so it can be strong without fighting the sky.',
      draw: (p, f) => {
        const { c } = f
        const glow = timeline(f.t, [[1, 22], [0, 3], [1, 9], [0, 4], [1, 2]] as [number, number][])
        const cx = 121
        for (let y = 74; y < 90; y++) for (let x = 90; x < 156; x++) {
          const d = Math.hypot((x - cx) / (glow ? 25 : 23), (y - 80) / 6.5)
          if (d < 1 - noise2(x * 0.22, y * 0.8, 9) * 0.3 && y > shoreY(x)) p.px(x, y, d < 0.42 ? c.tent1 : c.warm)
        }
        p.rect(108, 79, 27, 1, c.tent0)
        p.sprite(tent, { p: c.pole, 0: c.tent0, 1: glow ? c.tent1 : c.tent0, 2: glow ? c.tent2 : c.tent1, 3: c.tent2, T: c.tent3 }, 108, 63)
      },
    },
    {
      name: 'Traveler and dog',
      note: 'Dark shapes with one lit edge. The dog looks up, then back: ears and tail move first.',
      draw: (p, f) => {
        const { c } = f
        const look = timeline(f.t, [[0, 70], [1, 40], [0, 90], [1, 24], [0, 16]] as [number, number][])
        p.sprite(person, { f: c.fur, c: c.coat, l: c.coatL, k: c.ink }, 76, 66)
        p.sprite(look ? dogB : dogA, { g: c.dog, w: c.dogL, k: c.ink }, 87, 70)
        p.rect(77, 80, 8, 1, c.s0)
        p.rect(87, 81, 10, 1, c.s0)
        const u = (f.t % 48) / 48 // breath
        if (u < 0.5) {
          const q = u * 2
          p.ellipse(86 + q * 6, 68 - q * 3, 0.7 + q * 1.8, 0.6 + q, q < 0.7 ? c.breath : c.s2)
        }
      },
    },
    {
      name: 'Pines',
      note: 'Near trees are almost black, so the snow on them can carry the light.',
      draw: (p, { c }) => {
        pine(p, c, 31, 76, 17)
        pine(p, c, 146, 75, 22)
        pine(p, c, 155, 82, 44)
        pine(p, c, 20, 80, 27)
        pine(p, c, 6, 88, 58)
      },
    },
    {
      name: 'Ice crystals',
      note: 'Slow sparkle in the air and on the drifts, each on for a few ticks only.',
      draw: (p, f) => {
        for (let i = 0; i < 26; i++) {
          const u = cycle(f, 1, hash(i, 81))
          const x = hash(i, 82) * W + wave(f, 1 + (i % 2), hash(i, 83)) * 7
          if (cycle(f, 9 + (i % 5), hash(i, 84)) < 0.35) p.px(x, 30 + u * 58, u < 0.5 ? f.c.star : f.c.starH)
        }
      },
    },
  ],
} satisfies SceneDef
