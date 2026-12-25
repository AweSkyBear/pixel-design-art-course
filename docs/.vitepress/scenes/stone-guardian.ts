// Boss: a moss-grown stone guardian, 70 px tall, against a 14 px hero. 12 fps, 128 ticks.
// 0-40 idle · 40-46 sink · 46-58 raise · 58-65 hold · 65-68 slam · 68-80 stuck · 80-96 open · 96-120 recover.
import { actor, crescent, joint, keyed, limb, polar, puff, shake, type Key, type V } from './_actors.ts'
import { clamp, cycle, hash, lerp, noise, wave, type Painter, type Pal, type SceneDef } from './_painter.ts'

const W = 160
const H = 96
const G = 82
const LOOP = 128
const BX = 114 // boss
const HIT = 68
const HX = 69 // where the fist lands

const palettes: Record<string, Pal> = {
  Jungle: {
    sky0: '#2c5a56', sky1: '#5c8f72', sky2: '#a6c487', sky3: '#e9e6a8', shaft: '#f8f3c4',
    treeF: '#7ba57c', treeM: '#41735f', treeN: '#24493f', ruin: '#4b7365', ruinL: '#8fae83', ruinD: '#2f5449',
    st0: '#1c2b33', st1: '#364a4c', st2: '#5c7266', st3: '#8f9f83', st4: '#cdd0a4', moss: '#4f8a3c', mossL: '#a3c957', mossD: '#2a5638',
    glowD: '#b04a26', glow: '#ff9a3c', glowL: '#fff2b0', ink: '#0d1a20',
    floor0: '#2a4744', floor1: '#4c6d5c', floor2: '#7d9a72', floor3: '#c4cf90',
    cape: '#d13b45', capeD: '#84253c', tunic: '#2e4f86', tunicL: '#5f92bf', skin: '#f0b489', hair: '#5c2f2c', steel: '#eef6ee', near: '#10282a', nearL: '#2f5f45',
  },
  Eclipse: {
    sky0: '#170f2a', sky1: '#38204c', sky2: '#6f3358', sky3: '#c2585a', shaft: '#e88a68',
    treeF: '#5a2c50', treeM: '#34203f', treeN: '#1d142c', ruin: '#3a2746', ruinL: '#8a4a5e', ruinD: '#251a35',
    st0: '#120e20', st1: '#272338', st2: '#454054', st3: '#75687a', st4: '#c49a94', moss: '#5a3a5c', mossL: '#a0607a', mossD: '#2f2140',
    glowD: '#1f6f8a', glow: '#4fe0dc', glowL: '#e8fff4', ink: '#0a0714',
    floor0: '#1f172e', floor1: '#3b2b45', floor2: '#69445c', floor3: '#b36a68',
    cape: '#e8b23c', capeD: '#94602c', tunic: '#5c3a78', tunicL: '#9a6cae', skin: '#e0a08a', hair: '#2c1c30', steel: '#ffffff', near: '#0a0714', nearL: '#2f2140',
  },
}

type Pose = {
  x: number; y: number; lean: number; head: number // body shift, sink, torso tilt (minus = toward the hero), chin drop
  na: number; nr: number; fa: number; fr: number // near and far arm: angle and reach from the shoulder
  glow: number
}
const idle: Pose = { x: 0, y: 0, lean: 0, head: 0, na: 100, nr: 40, fa: 118, fr: 36, glow: 0.35 }
const slam: Pose = { x: -7, y: 9, lean: -24, head: 4, na: 135, nr: 46, fa: 48, fr: 33, glow: 0.8 }
const top: Pose = { x: 5, y: 1, lean: 13, head: -1, na: 282, nr: 25, fa: 112, fr: 36, glow: 1 }
const keys: Key<Pose>[] = [
  [0, idle, 'hold'],
  [40, idle, 'io'],
  [46, { ...idle, x: -3, y: 4, lean: -7, head: 2, na: 110, glow: 0.6 }, 'io'], // sinks first: the wind-up before the wind-up
  [58, top, 'out'],
  [65, { ...top, x: 6, lean: 16, na: 290 }, 'in'], // moving hold: never quite still
  [67, { x: -4, y: 4, lean: -12, head: 1, na: 186, nr: 44, fa: 80, fr: 34, glow: 1 }, 'lin'],
  [68, slam, 'hold'],
  [70, slam, 'out'],
  [73, { ...slam, y: 7.5, lean: -22 }, 'io'],
  [80, { ...slam, y: 8, lean: -23, head: 5, glow: 1 }, 'io'],
  [96, { ...slam, x: -5, y: 7, lean: -19, na: 128, nr: 43, head: 3, glow: 0.9 }, 'io'],
  [110, { ...idle, x: 1, y: 2, lean: 3, na: 97, nr: 40, head: 1, glow: 0.5 }, 'io'],
  [120, idle, 'hold'],
]
const pose = (t: number) => {
  const k = keyed(t, LOOP, keys)
  // breathing fades out while it attacks
  const calm = clamp(t < 40 ? 1 : t < 46 ? (46 - t) / 6 : t > 120 ? 1 : 0)
  const b = Math.sin((t / 32) * Math.PI * 2) * calm
  if (t < 40 || t > 120) k.y += (1 - Math.cos((t / 32) * Math.PI * 2)) * calm * 0.9
  k.glow += b * 0.12
  // it shivers with effort at the very top
  if (t >= 59 && t < 66) k.x += t % 2 ? 0.8 : -0.2
  return k
}

/** A cut stone: every edge becomes a bevel, and each bevel takes its value from the direction it faces now. */
function stone(p: Painter, at: V, deg: number, pts: V[], c: Pal, dim = 0, cut = 0.62) {
  const tones = [c.st0, c.st1, c.st2, c.st3, c.st4]
  const out = pts.map(([x, y]) => {
    const r = Math.hypot(x, y)
    return polar(at, Math.atan2(y, x) * 57.3 + deg, r)
  })
  const inn = out.map(([x, y]): V => [at[0] + (x - at[0]) * cut + 0.6, at[1] + (y - at[1]) * cut + 0.6])
  p.poly(out, tones[clamp(1 - dim, 0, 4)])
  for (let i = 0; i < out.length; i++) {
    const a = out[i]
    const b = out[(i + 1) % out.length]
    const nx = (a[0] + b[0]) / 2 - at[0]
    const ny = (a[1] + b[1]) / 2 - at[1]
    const l = (nx * -0.55 + ny * -0.83) / (Math.hypot(nx, ny) || 1)
    const tone = l > 0.72 ? 4 : l > 0.15 ? 3 : l > -0.45 ? 2 : 1
    p.poly([a, b, inn[(i + 1) % out.length], inn[i]], tones[clamp(tone - dim, 0, 4)])
  }
  p.poly(inn, tones[clamp(2 - dim, 0, 4)])
}
/** Moss hangs only where a stone currently faces up. */
function moss(p: Painter, x0: number, y0: number, w: number, c: Pal, seed: number) {
  for (let x = 0; x < w; x++) {
    let y = Math.round(y0)
    while (y < y0 + 26 && p.get(x0 + x, y) < 0) y++
    if (p.get(x0 + x, y) < 0) continue
    const d = noise(x * 0.45, seed) * 5 - 0.6 + (hash(x, seed) > 0.8 ? 3 : 0)
    for (let k = 0; k < d; k++) p.px(x0 + x, y + k, k === 0 ? c.mossL : k > d - 1.4 ? c.mossD : c.moss)
  }
}
const block = (w: number, h: number, k = 0.3): V[] => [
  [-w * (1 - k), -h], [w * (1 - k * 0.7), -h * 0.94], [w, -h * 0.4], [w * 0.94, h * 0.6], [w * (1 - k), h], [-w * (1 - k * 1.2), h * 0.95], [-w, h * 0.5], [-w * 0.96, -h * 0.5],
]

function arm(p: Painter, sh: V, ang: number, reach: number, c: Pal, dim: number, glow: string) {
  const fist = polar(sh, ang, reach)
  const el = joint(sh, fist, 22, 25, 1)
  const d1 = Math.atan2(el[1] - sh[1], el[0] - sh[0]) * 57.3 - 90
  const d2 = Math.atan2(fist[1] - el[1], fist[0] - el[0]) * 57.3 - 90
  limb(p, [sh, el, fist], [3.4, 3.4, 3.4], [c.st0, c.st0, c.st1])
  stone(p, [(sh[0] + el[0]) / 2, (sh[1] + el[1]) / 2], d1, block(6, 7.6), c, dim)
  stone(p, [lerp(el[0], fist[0], 0.45), lerp(el[1], fist[1], 0.45)], d2, block(7.6, 9.2, 0.26), c, dim)
  stone(p, fist, d2, block(9.4, 8.2, 0.24), c, dim)
  // fingers and a carved band
  for (let i = -1; i <= 1; i++) {
    const q = polar(fist, d2, i * 5)
    const a = polar(q, d2 + 90, 3)
    const b = polar(q, d2 + 90, 7.4)
    if (i < 1) p.line(a[0] + 2, a[1], b[0] + 2, b[1], c.st0)
  }
  const m: V = [lerp(el[0], fist[0], 0.42), lerp(el[1], fist[1], 0.42)]
  const a = polar(m, d2, -4)
  const b = polar(m, d2, 4)
  p.line(a[0], a[1], b[0], b[1], glow)
}

function boss(t: number) {
  const k = pose(t)
  const hip: V = [BX + k.x * 0.6, G - 25 + k.y]
  const chest = polar(hip, -90 + k.lean, 20)
  return { k, hip, chest, nearSh: polar(chest, k.lean - 25, 8) as V, farSh: polar(chest, 180 + k.lean + 30, 13) as V, core: polar(chest, 146 + k.lean, 11) as V }
}
const glowOf = (c: Pal, g: number) => (g > 0.85 ? c.glowL : g > 0.45 ? c.glow : c.glowD)

// ---- Hero: 14 px. Small sprites, few frames, quick. ----
const hero = {
  stand: ['....hhhh....', '...hhhhhh...', '...hhsksk...', '...hhssss...', '..cctttt..b.', '.ccctllts.b.', '.cccttttssb.', '.cccwwww..g.', '.cc.tttt....', '.c..t..tt...', '....n...n...', '....nn..nn..'],
  low: ['............', '............', '....hhhh....', '...hhhhhh...', '...hhsksk...', '..cchssss.b.', '.ccctttts.b.', '.cccttttssb.', 'cccwwwww..g.', '.ccttt.ttt..', '...nn...nn..', '..nn....nn..'],
  dash: ['............', '............', '......hhhh..', '.....hhhhhh.', '....chhsksk.', 'cccccthssss.', '.cccctttts..', 'bbbbgstttt..', '...wwtttn...', '.ntttt..nn..', 'nn..........', '............'],
  roll: ['............', '............', '............', '...cccc.....', '..cctttc....', '.ccthhhhc...', '.cthhsshtc..', '.cthhsstt...', '..ctttttn...', '...cttnn....', '............', '............'],
  cut: ['............', '............', '.....hhhh...', '....hhhhhh..', 'cc..hhsksk..', '.cccchssss..', '..ccttttssgb', '...cttttt.bb', '....wwwww...', '...ttt.ttt..', '..nn.....nn.', '.nn......nn.'],
}
function heroAt(t: number): { x: number; y: number; s: keyof typeof hero } {
  const hop = (a: number, b: number, h: number) => 4 * h * ((t - a) / (b - a)) * (1 - (t - a) / (b - a))
  const go = (a: number, b: number, x0: number, x1: number) => lerp(x0, x1, clamp((t - a) / (b - a)))
  const o = boss(CUT).core
  const cx = o[0] - 15 // where the cut happens
  const cy = G + 5 - o[1] - 7
  if (t < 50) return { x: 54, y: 0, s: 'stand' }
  if (t < 62) return { x: 54, y: 0, s: 'low' } // sees the arm go up
  if (t < 69) return { x: go(62, 69, 54, 28), y: hop(62, 69, 9), s: 'roll' }
  if (t < 80) return { x: 28, y: 0, s: 'low' }
  if (t < 86) return { x: go(80, 86, 28, cx), y: hop(80, 86, 14) + go(80, 86, 0, cy), s: 'dash' }
  if (t < 91) return { x: go(86, 91, cx, cx + 2), y: cy, s: 'cut' }
  if (t < 100) return { x: go(91, 100, cx, 42), y: go(91, 100, cy, 0) + hop(91, 100, 12), s: 'roll' }
  if (t < 106) return { x: 42, y: 0, s: 'low' }
  if (t < 114) return { x: go(106, 114, 42, 54), y: t % 4 < 2 ? 1 : 0, s: 'stand' }
  return { x: 54, y: 0, s: 'stand' }
}
const CUT = 87

function pillar(p: Painter, x: number, y0: number, w: number, c: Pal) {
  for (let y = y0; y < G - 4; y++)
    for (let i = 0; i < w; i++) {
      const flute = i % 4 === 3
      const seam = (y - y0) % 13 === 12
      p.px(x + i, y, seam || flute || i > w - 3 ? c.ruinD : i < 2 ? c.ruinL : c.ruin)
    }
}

export default {
  title: 'Stone guardian',
  w: W, h: H, fps: 12, loop: LOOP, poster: 75,
  palettes,
  layers: [
    {
      name: 'Backdrop',
      note: 'Pale mist behind the boss, so its dark outline reads from across the room.',
      draw: (p, { c }) => {
        p.gradient(0, 78, [c.sky0, c.sky1, c.sky2, c.sky3], 0.5)
        p.rect(0, 78, W, H - 78, c.floor1)
        const wood = (n: number, seed: number, w: number, col: string, topY: number) => {
          for (let i = 0; i < n; i++) {
            const x = (i + hash(i, seed)) * (W / n)
            const lean = (hash(i, seed + 1) - 0.5) * 10
            for (let y = 0; y < 80; y++) p.rect(x + (y / 80) * lean, y, w * (0.7 + hash(i, seed + 2) * 0.7) + (y > 70 ? (y - 70) * 0.4 : 0), 1, col)
          }
          for (let x = 0; x < W; x++) p.rect(x, 0, 1, topY + noise(x * 0.16, seed + 3) * 12 + noise(x * 0.6, seed + 4) * 4, col)
        }
        wood(11, 3, 2, c.treeF, 4)
        wood(6, 9, 4, c.treeM, 0)
        p.dither(0, 44, W, 36, c.sky3, (_, y) => (y - 46) / 50)
      },
    },
    {
      name: 'Light shafts',
      note: 'Slanting dithered bars. They swell and fade slowly and point at the arena.',
      draw: (p, f) => {
        for (let i = 0; i < 4; i++) {
          const x0 = 26 + i * 34 + hash(i, 15) * 12
          const w = 7 + hash(i, 16) * 9
          const s = 0.3 + wave(f, 1 + (i % 2), i * 0.27) * 0.09
          p.dither(0, 0, W, 80, f.c.shaft, (x, y) => {
            const u = x - x0 + y * 0.62
            return u > 0 && u < w ? s * (1 - y / 130) : 0
          })
        }
      },
    },
    {
      name: 'Ruins',
      note: 'Broken pillars repeat the material of the boss in lighter, flatter values.',
      draw: (p, { c }) => {
        pillar(p, 6, 26, 13, c)
        pillar(p, 140, 14, 15, c)
        pillar(p, 78, 50, 10, c)
        for (const [x, y, w] of [[4, 23, 17], [137, 10, 21], [76, 48, 14]]) {
          p.rect(x, y, w, 4, c.ruin)
          p.rect(x, y, w, 1, c.ruinL)
        }
        for (const [x, y, n] of [[8, 27, 15], [16, 27, 24], [143, 14, 30], [151, 14, 19], [81, 52, 8]])
          for (let k = 0; k < n; k++) p.rect(x + Math.sin(k * 0.5) * 1.2, y + k, 2, 1, k % 5 < 2 ? c.mossL : c.moss)
        p.terrain((x) => 74 - noise(x * 0.13, 22) * 5 - (x < 24 || x > 134 ? 3 : 0), 80, c.treeN)
      },
    },
    {
      name: 'Floor',
      note: 'After the slam a two-pixel ripple runs outward through the slabs.',
      draw: (p, f) => {
        const { c, t } = f
        const d = t - HIT
        for (let x = 0; x < W; x++) {
          const far = Math.abs(x - HX) - d * 7
          const up = d >= 0 && d < 14 ? Math.round(Math.max(0, 1 - Math.abs(far) / 9) * (3.4 - d * 0.22)) : 0
          const y0 = 78 - up
          for (let y = y0; y < H; y++) {
            const v = y - y0
            const row = v < 5 ? 0 : v < 11 ? 1 : 2
            const slab = (x - 80) / (1 + v * 0.045) + 80 + row * 9
            const n = Math.floor(slab / 17)
            const edge = slab - n * 17 < 1.1 || v === 5 || v === 11
            const lit = noise(x * 0.09 + v * 0.05, 30) > 0.45 && v < 12
            p.px(x, y, v === 0 ? c.floor3 : edge ? c.floor0 : lit ? c.floor2 : hash(n, row) > 0.75 ? c.floor2 : c.floor1)
          }
          if (hash(x, 31) > 0.72) p.rect(x, y0 - 1 - Math.floor(hash(x, 32) * 2), 1, 2, c.moss)
        }
        // crack that stays while the fist is stuck
        if (d >= 0 && d < 34) {
          const len = Math.min(1, (d + 1) / 3) * (d > 24 ? (34 - d) / 10 : 1)
          for (const [dx, dy, s] of [[-17, 4, 1], [-9, 9, 2], [15, 7, 3], [22, 2, 4]])
            for (let u = 0; u < len; u += 0.04) p.rect(HX + dx * u, 82 + dy * u + (noise(u * 7, s) - 0.5) * 3, u < 0.5 ? 2 : 1, 1, d < 4 ? c.glow : c.ink)
        }
      },
    },
    {
      name: 'Far arm',
      note: 'One value step darker. It swings back as a counterweight when the near arm comes down.',
      draw: (p, f) => {
        const b = boss(f.t)
        const s: V = [b.farSh[0], b.farSh[1] + 2]
        const fist = polar(s, b.k.fa, b.k.fr)
        p.ellipse(fist[0], G + 2, 11, 2, f.c.floor0)
        actor(p, (a) => arm(a, s, b.k.fa, Math.min(b.k.fr, (G - 8 - s[1]) / Math.max(0.2, Math.sin(b.k.fa / 57.3))), f.c, 1, f.c.glowD), { outline: f.c.ink })
      },
    },
    {
      name: 'Boss body',
      note: 'Legs, hip, chest and head are separate stones. The feet never move: that is where the weight comes from.',
      draw: (p, f) => {
        const { c } = f
        const { k, hip, chest, core } = boss(f.t)
        p.ellipse(BX, G + 2, 27, 3, c.floor0)
        actor(p, (a) => {
          for (const [side, dim] of [[1, 1], [-1, 0]]) {
            const foot: V = [BX + side * 11, G - 5]
            const top: V = [hip[0] + side * 7, hip[1] + 3]
            const knee = joint(top, foot, 10, 10, 1)
            limb(a, [top, knee, foot], [4, 4, 4], [c.st0, c.st0, c.st1])
            stone(a, [(top[0] + knee[0]) / 2, (top[1] + knee[1]) / 2 + 1], 0, block(7.4, 6.5), c, dim)
            stone(a, [foot[0] - 1, foot[1]], 0, block(9.4, 5.4, 0.22), c, dim)
          }
          stone(a, hip, k.lean * 0.4, block(11, 7, 0.24), c, 0)
          // chest: a wide wedge, plus a back slab that carries the moss
          stone(a, polar(chest, k.lean - 30, 6), k.lean, block(17, 13, 0.36), c, 1)
          stone(a, chest, k.lean, [[-13, -13], [10, -14], [19, -7], [17, 5], [9, 15], [-7, 15], [-16, 5], [-18, -6]], c, 0, 0.66)
          // head sits low, in front of the shoulders
          const hd = polar(chest, 206 + k.lean, 20)
          const h: V = [hd[0] - 1, hd[1] + k.head - 3]
          stone(a, h, k.lean * 0.6, [[-7, -5], [-1, -8], [6, -6], [8, 0], [6, 6], [-3, 7], [-8, 4]], c, 0, 0.6)
          moss(a, Math.round(chest[0] - 4), Math.round(chest[1] - 24), 26, c, 41)
          moss(a, Math.round(h[0] - 3), Math.round(h[1] - 13), 9, c, 43)
          // brow and eyes
          a.rect(h[0] - 7, h[1] - 1, 11, 2, c.st0)
          const eye = glowOf(c, k.glow + 0.25)
          a.rect(h[0] - 6, h[1], 3, 2, eye)
          a.rect(h[0], h[1], 2, 2, eye)
          a.rect(h[0] - 5, h[1] + 4, 6, 1, c.st0)
          // the core: weak point, hotter when it matters
          const r = 3 + k.glow * 2
          a.disc(core[0], core[1], r + 1.6, c.st0)
          a.disc(core[0], core[1], r, c.glowD)
          a.disc(core[0], core[1], r - 1, k.glow > 0.4 ? c.glow : c.glowD)
          a.disc(core[0] - 0.4, core[1] - 0.4, Math.max(0.8, r - 2.6), glowOf(c, k.glow + 0.3))
          for (const [ang, l] of [[-60, 8], [20, 7], [95, 6]]) {
            const q0 = polar(core, ang + k.lean, r + 2)
            const q1 = polar(core, ang + k.lean + 12, r + 2 + l * (0.4 + k.glow * 0.6))
            a.line(q0[0], q0[1], q1[0], q1[1], k.glow > 0.7 ? c.glow : c.glowD)
          }
          if (f.t >= CUT && f.t < CUT + 2) a.recolor(core[0] - 18, core[1] - 18, 36, 36, (x, y, v) => (v >= 0 && Math.hypot(x - core[0], y - core[1]) < 12 - (f.t - CUT) * 3 ? c.glowL : null))
        }, { outline: c.ink })
      },
    },
    {
      name: 'Near arm',
      note: '12 ticks up, 7 ticks of threat, 3 ticks down. The slow part is the warning, the fast part is the weight.',
      draw: (p, f) => {
        const { c, t } = f
        const { k, nearSh } = boss(t)
        const fist = polar(nearSh, k.na, k.nr)
        const low = Math.min(1, Math.max(0, (fist[1] - 20) / 55))
        if (t > 46 && t < HIT) {
          // the shadow of the fist marks where it will land
          const u = clamp((t - 48) / 12)
          p.ellipse(HX, G + 1, 4 + u * 9, 1 + u * 1.6, c.floor0)
        } else p.ellipse(fist[0], G + 2, 6 + low * 7, 2, c.floor0)
        if (t === 67) crescent(p, nearSh, 275, 188, 52, 17, [c.glowL, c.st4, c.st3])
        if (t === 68) crescent(p, nearSh, 240, 142, 54, 12, [c.glowL, c.st4, c.st3])
        actor(p, (a) => {
          arm(a, nearSh, k.na, k.nr, c, 0, glowOf(c, k.glow))
          stone(a, [nearSh[0], nearSh[1] - 1], k.lean + (k.na - 100) * 0.18, block(9.6, 8.6, 0.34), c, 0)
          moss(a, Math.round(nearSh[0] - 6), Math.round(nearSh[1] - 15), 14, c, 47)
        }, { outline: c.ink })
      },
    },
    {
      name: 'Dust and rubble',
      note: 'Dust rolls low and wide, chips fly high. Pebbles keep dropping while the arm is stuck.',
      draw: (p, f) => {
        const { c, t } = f
        const d = t - HIT
        if (d >= 0 && d < 20)
          for (let i = 0; i < 18; i++) {
            const side = i % 2 ? 1 : -1
            const u = clamp((d - hash(i, 51) * 3) / 17)
            const run = (1 - (1 - u) ** 2) * (18 + hash(i, 52) * 34)
            puff(p, HX + side * (7 + run), G - 1 - hash(i, 53) * 9 * u, 3.4 + hash(i, 54) * 3.6, u, c.floor2, c.floor3)
          }
        if (d >= 0 && d < 22)
          for (let i = 0; i < 16; i++) {
            const vx = (hash(i, 55) - 0.5) * 6
            const y = G - 4 - (3 + hash(i, 56) * 4.5) * d + 0.36 * d * d
            if (y < G) p.rect(HX + vx * d, y, i % 3 ? 2 : 3, i % 3 ? 1 : 2, i % 2 ? c.st1 : c.st3)
          }
        // grit falls from the raised arm during the telegraph
        if (t > 48 && t < 68)
          for (let i = 0; i < 9; i++) {
            const a = (t + i * 2.2) % 9
            const s = boss(t).nearSh
            p.px(s[0] - 5 + hash(i, 57) * 14, s[1] - 26 + a * a * 0.8, c.st3)
          }
      },
    },
    {
      name: 'Hero',
      note: 'One seventh of the boss in area, five times as quick. That contrast is the scale.',
      draw: (p, f) => {
        const { c, t } = f
        const q = heroAt(t)
        p.ellipse(q.x, G + 5, 6 - q.y * 0.1, 1.2, c.floor0)
        const breath = q.s === 'stand' && t % 16 < 7 ? 1 : 0
        const y = G + 5 - 12 - q.y
        if (t === CUT) crescent(p, [q.x + 2, y + 6], -120, 45, 17, 7, [c.steel, c.glowL, c.glow])
        if (t === CUT + 1) crescent(p, [q.x + 2, y + 6], -30, 45, 16, 4, [c.glowL, c.glow])
        actor(p, (a) => {
          const m = { h: c.hair, s: c.skin, k: c.ink, c: c.cape, t: c.tunic, l: c.tunicL, b: c.steel, g: c.glow, w: c.capeD, n: c.hair }
          a.sprite(hero[q.s].slice(0, 9), m, q.x - 6, y + breath, { flipX: false })
          a.sprite(hero[q.s].slice(9), m, q.x - 6, y + 9)
        }, { outline: c.ink })
        const s = t - CUT
        if (s >= 0 && s < 7) {
          const o = boss(CUT).core
          for (let i = 0; i < 11; i++) {
            const e = polar(o, 100 + i * 19 + hash(i, 61) * 12, 5 + s * (2 + hash(i, 62) * 3))
            p.rect(e[0], e[1] + s * s * 0.3, s < 4 ? 2 : 1, 1, s < 3 ? c.glowL : c.glow)
          }
        }
      },
    },
    {
      name: 'Pollen',
      note: 'Slow specks in the light. They keep the quiet parts alive.',
      draw: (p, f) => {
        for (let i = 0; i < 18; i++) {
          const x = hash(i, 71) * W + wave(f, 1 + (i % 2), hash(i, 72)) * 7
          const y = 84 - ((hash(i, 73) * 84 + cycle(f, 1) * 84) % 84)
          if (wave(f, 3, hash(i, 74)) > -0.3) p.px(x, y, f.c.shaft)
        }
      },
    },
    {
      name: 'Leaves',
      note: 'A dark frame in the corners. It jolts a moment after the ground does.',
      draw: (p, f) => {
        const { c, t } = f
        const jolt = t > 70 && t < 82 ? Math.round(Math.sin((t - 70) * 1.5) * (82 - t) * 0.2) : 0
        const frond = (x: number, y: number, ang: number, len: number, i: number) => {
          const sway = wave(f, 2, i * 0.17) * 2.5
          for (let u = 0; u < 1; u += 0.5 / len) {
            const q = polar([x, y + jolt], ang + sway * u + u * u * 38 * Math.sign(Math.cos(ang / 57.3)), len * u)
            const w = Math.sin(Math.min(1, u * 1.15) * Math.PI) * 4.2
            for (let k = 0; k < w; k += 0.5) {
              const cut = Math.floor(u * len) % 3 === 2 && k > w * 0.4
              if (cut) continue
              const n = polar(q, ang + 90 + u * 30, k)
              const m = polar(q, ang - 90 + u * 30, k)
              p.px(n[0], n[1], c.near)
              p.px(m[0], m[1], k < 1 ? c.nearL : c.near)
            }
          }
        }
        const set: [number, number, number, number][] = [[-4, 2, 12, 34], [-3, -2, 38, 32], [10, -4, 62, 22], [163, -2, 150, 36], [163, 4, 170, 28], [150, -4, 118, 22], [-4, 97, -38, 24], [-3, 98, -12, 20], [164, 98, -150, 26], [163, 97, -168, 18]]
        set.forEach(([x, y, a, l], i) => frond(x, y, a, l, i))
      },
    },
    {
      name: 'Ground shake',
      note: 'Three pixels, two, one. Vertical, because the blow was vertical.',
      draw: (p, f) => {
        const dy = [3, -2, 2, -1, 1][f.t - HIT] ?? 0
        if (dy) shake(p, 0, dy)
        if (f.t === CUT + 1) shake(p, 1, 0)
      },
    },
  ],
} satisfies SceneDef
