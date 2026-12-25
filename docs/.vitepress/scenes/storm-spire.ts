// A tower that harvests lightning: strike, afterimage, charge crawling down the coils, arcs to the pylons.
import { clamp, cycle, hash, noise, wave, type Painter, type Pal, type SceneDef } from './_painter.ts'
import { bolt, boltPath, litActor, polyline, rampIndex, relight, rock, span, type Pt } from './_vfx.ts'

const W = 160
const H = 90
const GROUND = 72
const TX = 92 // tower axis
const GEM = { x: TX, y: 25 }
const STRIKE = 48 // the big one
const FAR = 12 // a distant strike announces the storm
const SECOND = 116 // one weaker strike so the loop does not feel mechanical

const palettes: Record<string, Pal> = {
  Violet: {
    sky0: '#0c0a1c', sky1: '#17122f', sky2: '#281c49', sky3: '#432c66', cl0: '#110e24', cl1: '#1d1738', cl2: '#2e2450', cl3: '#4b3a75', cl4: '#7d68ac', cl5: '#b9a7dd',
    farD: '#1a1435', farL: '#3b2d62', st0: '#100e1c', st1: '#1e1b30', st2: '#302c47', st3: '#4a4564', st4: '#6f6a8c', st5: '#a59fc9',
    co0: '#4a2230', co1: '#8a4436', co2: '#cf7d45', co3: '#ffd08a', gr0: '#0f0d1b', gr1: '#1a172b', gr2: '#2b2742', gr3: '#4a4468', gr4: '#7c74a3',
    win: '#ffc55e', winD: '#b4673a', rain: '#4a4270', e0: '#4a37b8', e1: '#7f6cf0', e2: '#b9b4ff', e3: '#f6f4ff', ink: '#070610',
  },
  Jade: {
    sky0: '#07110f', sky1: '#0c1f1c', sky2: '#14332d', sky3: '#235144', cl0: '#0a1614', cl1: '#122622', cl2: '#1d3b34', cl3: '#315a4c', cl4: '#5b8f74', cl5: '#a3cfa4',
    farD: '#0f2622', farL: '#274b41', st0: '#0f1016', st1: '#1c1e28', st2: '#2d313d', st3: '#474d59', st4: '#6d7680', st5: '#a4b3b0',
    co0: '#43212a', co1: '#83412f', co2: '#c97b3f', co3: '#ffd48c', gr0: '#0a1212', gr1: '#13201f', gr2: '#223532', gr3: '#3d5a50', gr4: '#70957e',
    win: '#ffcb66', winD: '#b06c36', rain: '#355c50', e0: '#177a5c', e1: '#36c98a', e2: '#a6f5b8', e3: '#f6fff0', ink: '#050a09',
  },
}
const ix = (c: Pal) =>
  rampIndex(c, [
    ['cl0', 'cl1', 'cl2', 'cl3', 'cl4', 'cl5'],
    ['sky0', 'sky1', 'sky2', 'sky3', 'cl4'],
    ['farD', 'farL', 'cl4'],
    ['st0', 'st1', 'st2', 'st3', 'st4', 'st5'],
    ['co0', 'co1', 'co2', 'co3'],
    ['gr0', 'gr1', 'gr2', 'gr3', 'gr4', 'e2'],
  ])

/** Stored charge in the crystal, 0 … 1: jumps at each strike, drains slowly. */
function charge(t: number) {
  const a = t >= STRIKE ? 1 - (t - STRIKE) / 58 : 0
  const b = t >= SECOND ? 0.6 * (1 - (t - SECOND) / 32) : 0
  return clamp(Math.max(a, b))
}
/** Cloud light: full for the bolt, then it only ever falls. No flicker, so it stays comfortable to watch. */
const skyFlash = (t: number, at: number, dur = 11) => (t < at ? 0 : clamp(1 - (t - at) / dur))
const pylons: [number, number][] = [[28, 50], [56, 57], [136, 54]]

function tower(m: Painter, c: Pal, t: number) {
  // shaft
  for (let y = 38; y < 68; y++) {
    const hw = 5 + ((y - 38) / 30) ** 1.6 * 5
    for (let x = Math.ceil(-hw); x <= hw; x++) {
      const u = x / hw
      const seam = y % 5 === 4 || (Math.floor(x + 40 + Math.floor(y / 5) * 3) % 6 === 0 && Math.abs(u) < 0.85)
      m.px(TX + x, y, u < -0.72 ? c.st1 : u < -0.1 ? (seam ? c.st1 : c.st3) : u < 0.5 ? (seam ? c.st1 : c.st2) : seam ? c.st0 : c.st1)
    }
  }
  m.rect(TX - 1, 57, 3, 5, c.st0)
  m.rect(TX - 1, 58, 2, 4, c.win)
  // base hall
  m.poly([[TX - 21, 74], [TX - 19, 66], [TX - 11, 61], [TX + 11, 61], [TX + 19, 66], [TX + 21, 74]], c.st2)
  m.poly([[TX - 21, 66], [TX - 11, 60], [TX + 11, 60], [TX + 21, 66]], c.st1)
  m.line(TX - 21, 66, TX - 11, 60, c.st3)
  m.line(TX - 11, 60, TX + 11, 60, c.st4)
  m.rect(TX - 22, 66, 45, 1, c.st4)
  m.rect(TX - 22, 67, 45, 1, c.st0)
  for (const x of [-17, -9, 8, 16]) {
    m.rect(TX + x - 1, 68, 3, 6, c.st3)
    m.rect(TX + x + 1, 68, 1, 6, c.st0)
  }
  m.rect(TX - 3, 68, 7, 6, c.st0)
  m.rect(TX - 2, 69, 5, 5, c.winD)
  m.rect(TX - 1, 69, 3, 5, c.win)
  for (const x of [-13, 12]) {
    m.rect(TX + x - 1, 69, 3, 3, c.st0)
    m.rect(TX + x, 69, 1, 3, wave({ t, loop: 150, c, variant: '', cam: 0 }, 7, x) > -0.9 ? c.win : c.winD)
  }
  // copper coils: each ring is a flat ellipse, bright on its left shoulder
  ;[58, 53, 48, 43].forEach((y, i) => {
    const r = 12.5 - i * 1.4
    for (let x = -Math.floor(r); x <= r; x++) {
      const b = Math.sqrt(1 - (x / r) ** 2) * 2.4
      m.px(TX + x, y + b, c.co1)
      m.px(TX + x, y + b + 1, x < -r * 0.25 ? c.co1 : c.co0)
      if (x > -r * 0.8 && x < r * 0.1) m.px(TX + x, y + b, c.co2)
      if (x > -r * 0.6 && x < -r * 0.3) m.px(TX + x, y + b, c.co3)
    }
  })
  // collar and claws
  m.rect(TX - 8, 36, 17, 2, c.st4)
  m.rect(TX - 7, 38, 15, 2, c.st1)
  m.rect(TX - 5, 34, 11, 2, c.co1)
  m.rect(TX - 4, 34, 4, 1, c.co3)
  for (const s of [-1, 1]) {
    const claw: Pt[] = [[4, 34], [9, 31], [11, 26], [10, 21], [7, 16]]
    claw.slice(0, -1).forEach(([x, y], i) => {
      m.line(TX + s * x, y, TX + s * claw[i + 1][0], claw[i + 1][1], s < 0 ? c.co2 : c.co1)
      m.line(TX + s * (x + 1), y, TX + s * (claw[i + 1][0] + (i < 3 ? 1 : 0)), claw[i + 1][1], s < 0 ? c.co1 : c.co0)
    })
  }
}
function pylon(m: Painter, c: Pal, x: number, y: number) {
  const base = GROUND + (x < 50 ? 5 : 2)
  for (let j = y + 3; j < base; j++) {
    const w = Math.floor((j - y) / 7)
    m.px(x - w, j, c.st3)
    m.px(x + w, j, c.st1)
    if ((j - y) % 7 < 2 && w) m.line(x - w, j, x + w, j, c.st2)
  }
  m.rect(x - 1, y, 3, 1, c.co1)
  m.rect(x - 1, y + 2, 3, 1, c.co1)
  m.disc(x, y - 2, 1.5, c.co2)
  m.px(x - 1, y - 3, c.co3)
}
/** One strike: two bright ticks, one thin tick on a new path, then a broken afterimage of the first path. */
function strike(p: Painter, c: Pal, age: number, a: Pt, b: Pt, seed: number, thick: number) {
  if (age < 0 || age > 6) return
  const base = { rough: 0.2, branches: 5, depth: 5 }
  if (age < 2) bolt(p, a[0], a[1], b[0], b[1], { ...base, seed, core: c.e3, mid: c.e2, edge: c.e1, thick })
  else if (age === 2) bolt(p, a[0], a[1], b[0], b[1], { ...base, seed: seed + 5, core: c.e2, mid: c.e1, edge: c.e0, thick: 1, branches: 3 })
  else {
    const path = boltPath(a[0], a[1], b[0], b[1], 0.2, seed, 5)
    path.forEach((q, i) => {
      if (i + 1 < path.length && noise(i * 0.45, seed + age) > (age - 2) * 0.17) p.line(q[0], q[1], path[i + 1][0], path[i + 1][1], age < 5 ? c.e1 : c.e0)
    })
  }
}

export default {
  title: 'The lightning spire',
  w: W, h: H, fps: 15, loop: 150, poster: 50, palettes,
  layers: [
    {
      name: 'Sky',
      note: 'A dark ramp with a paler horizon, so the tower stays a clear silhouette.',
      draw: (p, { c }) => p.gradient(0, GROUND, [c.sky0, c.sky1, c.sky2, c.sky3], 0.4),
    },
    {
      name: 'Distant strike',
      note: 'Small, thin, one color darker. It announces the storm and gives the sky depth.',
      draw: (p, { c, t }) => {
        const age = t - FAR
        if (age >= 0 && age < 6) {
          const pts = boltPath(24, 22, 17, 62, 0.22, 77, 4)
          polyline(p, pts, age < 2 ? c.e2 : age < 4 ? c.e1 : c.e0)
          if (age < 2) polyline(p, boltPath(pts[6][0], pts[6][1], 34, 52, 0.25, 78, 3), c.e1)
        }
      },
    },
    {
      name: 'Storm clouds',
      note: 'Heavy bellies with a lit lower edge. They drift one full width per loop.',
      draw: (p, f) => {
        const { c, t } = f
        const s = p.snapshot()
        const shape = (x: number, k: number) => {
          // sum of humps that repeats every 160 px, so the drift loops
          const u = ((((x + (k ? 1 : -1) * cycle(f, 1) * W) % W) + W) % W) / W
          // round bellies of uneven width and depth
          const n = k ? 7 : 6
          const w = u * n + 0.35 * Math.sin(u * Math.PI * 2 * 2 + k)
          const i = ((Math.floor(w) % n) + n) % n
          const v = (w - Math.floor(w)) * 2 - 1
          return Math.sqrt(Math.max(0, 1 - v * v)) * (4 + hash(i, 90 + k) * 7) - 2 + Math.abs(Math.sin(u * Math.PI * 23)) * 1.6
        }
        for (let x = 0; x < W; x++) {
          const a = 21 + shape(x, 0)
          for (let y = 0; y < a; y++) p.px(x, y, y > a - 2 && shape(x, 0) > 3 ? c.cl3 : y > a - 6 + noise(x * 0.3, 4) * 3 ? c.cl2 : c.cl1)
          const b = 9 + shape(x, 1)
          for (let y = 0; y < b; y++) p.px(x, y, y > b - 2 && shape(x, 1) > 3 ? c.cl2 : y > b - 5 ? c.cl1 : c.cl0)
        }
        const l = [[24, 20, skyFlash(t, FAR, 8) * 2, 40], [34, 8, skyFlash(t, STRIKE) * 4, 80], [TX, 14, skyFlash(t, STRIKE) * 2.5, 40], [138, 10, skyFlash(t, SECOND, 9) * 2.8, 56]]
        for (const [x, y, v, r] of l) if (v > 0.1) relight(p, ix(c), (a, b) => (s.get(a, b) === p.get(a, b) ? 0.5 : 1) * v * clamp(1 - Math.hypot(a - x, (b - y) * 1.3) / r), 0, 0, W, 60)
      },
    },
    {
      name: 'Far hills',
      note: 'Two close values. Only a thin rim separates them from the sky.',
      draw: (p, { c }) => {
        const top = (x: number) => 61 - noise(x * 0.05, 11) * 13 - noise(x * 0.23, 12) * 2.5
        p.terrain(top, GROUND, c.farD)
        for (let x = 0; x < W; x++) if (noise(x * 0.2, 13) > 0.35) p.px(x, top(x), c.farL)
        for (const [x, y] of [[8, 66], [11, 67], [15, 66], [118, 67], [148, 65], [151, 66]]) p.px(x, y, c.winD)
      },
    },
    {
      name: 'Rain behind',
      note: 'Thin slanted dashes, close to the sky color, so they are felt more than seen.',
      draw: (p, f) => {
        for (let i = 0; i < 46; i++) {
          const u = cycle(f, 9 + (i % 3), hash(i, 21))
          const x = hash(i, 22) * (W + 30) - u * 16
          const y = 24 + u * 50
          p.line(x, y, x - 1, y + 3, f.c.rain)
        }
      },
    },
    {
      name: 'Ground',
      note: 'Rock shelves with flat tops that will catch the light of every arc.',
      draw: (p, { c }) => {
        p.terrain((x) => GROUND - noise(x * 0.08, 31) * 3, H, c.gr1)
        for (let x = 0; x < W; x++) p.px(x, GROUND - noise(x * 0.08, 31) * 3, c.gr2)
        for (let i = 0; i < 26; i++) {
          const y = GROUND + 2 + Math.floor(hash(i, 32) ** 1.3 * 15)
          const w = 6 + (y - GROUND) * 1.3 + hash(i, 33) * 8
          const x = hash(i, 34) * W - w / 2
          p.rect(x, y, w, 1, c.gr2)
          p.rect(x + 2, y + 1, w - 3, 1, c.gr0)
        }
        const g: [string, string, string] = [c.gr0, c.gr1, c.gr3]
        rock(p, [[4, 70], [12, 66], [19, 70], [22, 76], [2, 77]], g, 1)
        rock(p, [[146, 68], [153, 66], [158, 71], [159, 78], [143, 77]], g, 2)
        rock(p, [[119, 72], [124, 70], [128, 73], [127, 76], [117, 76]], g, 3)
      },
    },
    {
      name: 'Pylons',
      note: 'Each arc needs somewhere to go. Three masts at different depths give it targets.',
      draw: (p, f) => {
        const q = charge(f.t)
        litActor(p, ix(f.c), (m) => pylons.forEach(([x, y]) => pylon(m, f.c, x, y)), { level: () => q * 1.1, rim: q > 0.4 ? 1 : 0, lx: TX, ly: 30 })
      },
    },
    {
      name: 'Tower',
      note: 'Stone cylinder, copper rings, two claws. The light comes from the crystal, so the top is brightest.',
      draw: (p, f) => {
        const q = charge(f.t)
        litActor(p, ix(f.c), (m) => tower(m, f.c, f.t), { level: (x, y) => q * 3.6 * clamp(1 - Math.hypot(x - GEM.x, y - GEM.y) / 62) })
      },
    },
    {
      name: 'Glow on the ground',
      note: 'The same ramp trick as in lesson 1, centered on the crystal and drained with its charge.',
      draw: (p, f) => {
        const q = charge(f.t)
        const s = skyFlash(f.t, STRIKE, 6)
        if (q > 0.03) relight(p, ix(f.c), (x, y) => (q * 2.6 + s) * clamp(1 - Math.hypot(x - TX, (y - GROUND) * 2.2) / 82), 0, GROUND - 3, W, H)
        // hall door light
        p.dither(TX - 8, 74, 18, 6, f.c.winD, (x, y) => 0.75 - Math.abs(x - TX) / 11 - (y - 74) * 0.09)
      },
    },
    {
      name: 'Crystal',
      note: 'A faceted gem. While it holds charge the whole gem moves up its ramp.',
      draw: (p, { c, t }) => {
        const q = charge(t)
        const { x, y } = GEM
        const beat = q > 0.1 ? (t % 6 < 3 ? 1 : 0) : 0
        const r = [c.e0, c.e0, c.e1, c.e2, c.e3, c.e3]
        const k = q > 0.66 ? 2 : q > 0.2 ? 1 : 0
        if (q > 0.05) p.dither(x - 22, y - 22, 44, 44, c.e0, (a, b) => 0.25 + q * 0.55 - Math.hypot(a - x, b - y) / (12 + q * 14 + beat * 2))
        if (q > 0.3) p.dither(x - 14, y - 14, 28, 28, c.e1, (a, b) => 0.75 - Math.hypot(a - x, b - y) / (8 + q * 7 + beat))
        p.poly([[x, y - 10], [x + 5, y - 3], [x + 4, y + 4], [x, y + 8], [x - 4, y + 4], [x - 5, y - 3]], r[k + 1])
        p.poly([[x, y - 10], [x - 5, y - 3], [x - 1, y - 2]], r[k + 2])
        p.poly([[x - 5, y - 3], [x - 1, y - 2], [x - 1, y + 7], [x - 4, y + 4]], r[Math.min(5, k + 2)])
        p.poly([[x - 1, y - 2], [x + 5, y - 3], [x, y - 10]], r[k + 1])
        p.line(x, y - 10, x - 1, y - 2, r[k + 3])
        p.line(x - 5, y - 3, x - 1, y - 2, r[k + 3])
        p.line(x - 1, y - 2, x - 1, y + 7, r[k + 3])
        p.line(x + 5, y - 3, x + 4, y + 4, c.e0)
      },
    },
    {
      name: 'Main strike',
      note: 'Bright for two ticks, a thinner new path for one, then four ticks of a broken afterimage.',
      draw: (p, { c, t }) => {
        strike(p, c, t - STRIKE, [14, 9], [GEM.x, GEM.y - 9], 140, 3)
        strike(p, c, t - SECOND, [150, 8], [GEM.x, GEM.y - 9], 211, 2)
        const age = t - STRIKE
        if (age >= 0 && age < 3) {
          const r = [6, 9, 6][age]
          for (let i = 0; i < 8; i++) {
            const a = i * 0.785 + 0.2
            p.line(GEM.x, GEM.y - 8, GEM.x + Math.cos(a) * r * (i % 2 ? 2 : 1.3), GEM.y - 8 + Math.sin(a) * r * (i % 2 ? 2 : 1.3), c.e2)
          }
          p.disc(GEM.x, GEM.y - 8, r * 0.7, c.e3)
        }
      },
    },
    {
      name: 'Crawling charge',
      note: 'Short sparks hug the coils and step down one ring every five ticks. A new shape every two ticks.',
      draw: (p, { c, t }) => {
        for (const [start, n] of [[STRIKE + 4, 9], [SECOND + 2, 3]]) {
          for (let k = 0; k < n; k++) {
            const u = span(t, start + k * 4, 24)
            if (u < 0) continue
            const ring = Math.floor(u * 4.8)
            const y = 45 + ring * 5
            const r = 11 + ring * 1.3
            const s = k * 31 + Math.floor(t / 2)
            const from = (hash(s, 41) - 0.5) * 2 * r
            const to = clamp(from + (hash(s, 42) - 0.5) * 16, -r, r)
            const lift = (v: number) => Math.sqrt(Math.max(0, 1 - (v / r) ** 2)) * 2.4
            polyline(p, boltPath(TX + from, y + lift(from), TX + to, y + lift(to) + (hash(s, 43) - 0.3) * 6, 0.35, s, 3), t % 2 ? c.e2 : c.e1)
            p.px(TX + from, y + lift(from), c.e3)
          }
        }
      },
    },
    {
      name: 'Arcs to the pylons',
      note: 'They sag, wander and take turns. Each arc keeps its ends and redraws its middle every two ticks.',
      draw: (p, { c, t }) => {
        const plan = [[STRIKE + 7, 0, 10], [STRIKE + 12, 2, 12], [STRIKE + 20, 1, 9], [STRIKE + 27, 0, 8], [STRIKE + 33, 2, 8], [STRIKE + 42, 1, 6], [SECOND + 6, 2, 8], [SECOND + 13, 1, 6]]
        for (const [at, k, dur] of plan) {
          const age = t - at
          if (age < 0 || age >= dur) continue
          const [x, y] = pylons[k]
          const s = at + Math.floor(age / 2)
          const side = Math.sign(x - TX)
          const a: Pt = [TX + side * 8, 17]
          const mid: Pt = [(a[0] + x) / 2, (a[1] + y) / 2 - 7 + age * 0.9]
          const pts = [...boltPath(a[0], a[1], mid[0], mid[1], 0.2, s, 3), ...boltPath(mid[0], mid[1], x, y - 3, 0.2, s + 9, 3)]
          const last = age >= dur - 2
          if (!last) polyline(p, pts, c.e0, 0, 1)
          polyline(p, pts, last ? c.e0 : age < 2 ? c.e3 : c.e2)
          if (!last) {
            p.disc(x, y - 2, age % 2 ? 2 : 3, c.e1)
            p.disc(x, y - 2, 1, c.e3)
            for (let i = 0; i < 4; i++) p.px(x + (hash(s + i, 51) - 0.5) * 12, y + hash(s + i, 52) * 8 - 3 + (age % 4), c.e2)
          }
        }
      },
    },
    {
      name: 'Puddles',
      note: 'Still water repeats the picture upside down, squashed, with one row of ripple.',
      draw: (p, f) => {
        const s = p.snapshot()
        for (const [cx, cy, rx, ry] of [[74, 83, 27, 3.4], [120, 80, 14, 2], [34, 82, 10, 1.7]])
          for (let y = Math.ceil(cy - ry); y <= cy + ry; y++)
            for (let x = Math.ceil(cx - rx); x <= cx + rx; x++) {
              if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 > 1) continue
              const src = s.get(clamp(x + Math.round(wave(f, 9, y * 0.23)), 0, W - 1), GROUND - 6 - (y - cy + ry) * 6)
              p.px(x, y, '#' + src.toString(16).padStart(6, '0'))
            }
        for (let i = 0; i < 9; i++) {
          const u = cycle(f, 10, hash(i, 61))
          const x = 52 + hash(i, 62) * 44
          const y = 81 + hash(i, 63) * 4
          if (u < 0.3) p.rect(x - u * 8, y, 1 + u * 16, 1, f.c.gr4)
        }
      },
    },
    {
      name: 'Watcher',
      note: 'One small cloaked figure tells you the tower is enormous. The cloak catches the violet rim.',
      draw: (p, f) => {
        const q = charge(f.t)
        const gust = wave(f, 6) > 0 ? 1 : 0
        const rows = gust
          ? ['....kk..', '...kkkk.', '...kkkk.', '..kkkkk.', '.kkkkkk.', 'kkkkkkky', 'k.kkkkk.', '..kkkkk.', '..kkkkk.', '..kk.kk.']
          : ['....kk..', '...kkkk.', '...kkkk.', '...kkkk.', '..kkkkk.', '.kkkkkky', '.kkkkkk.', 'kkkkkkk.', '..kkkkk.', '..kk.kk.']
        p.sprite(rows, { k: f.c.ink, y: f.c.win }, 45, 69)
        if (q > 0.12) {
          p.line(49, 69, 51, 70, f.c.e1)
          p.line(51, 71, 51, 73, f.c.e1)
        }
        p.px(52, 75, f.c.winD)
      },
    },
    {
      name: 'Rain in front',
      note: 'Longer, faster and lighter than the rain behind. It crosses the picture in under a second.',
      draw: (p, f) => {
        for (let i = 0; i < 26; i++) {
          const u = cycle(f, 14 + (i % 2) * 2, hash(i, 71))
          const x = hash(i, 72) * (W + 40) - u * 28
          const y = u * 104 - 8
          p.line(x, y, x - 1.6, y + 6, i % 4 ? f.c.rain : f.c.cl4)
        }
      },
    },
    {
      name: 'Foreground',
      note: 'Bent grass and a rock in ink. The gust that moves them also moves the cloak.',
      draw: (p, f) => {
        p.terrain((x) => 88 - Math.max(0, (Math.abs(x - 84) - 52) / 5) - noise(x * 0.14, 81) * 2, H, f.c.ink)
        for (let i = 0; i < 34; i++) {
          const x = i < 17 ? hash(i, 82) * 34 : 126 + hash(i, 82) * 34
          const n = 5 + hash(i, 83) * 9
          for (let k = 0; k < n; k++) p.px(x - (k / n) ** 2 * (4 + wave(f, 6, x * 0.01) * 2), 87 - k, f.c.ink)
        }
      },
    },
  ],
} satisfies SceneDef
