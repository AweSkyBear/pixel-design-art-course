// A meteor lands behind the ridge of a sleeping valley. One main blast, three smaller ones, one long glow.
import { clamp, easeIn, easeOut, hash, lerp, noise, wave, type Painter, type Pal, type SceneDef } from './_painter.ts'
import { cells, litActor, rampIndex, relight, shock, span, thrown, type Cell } from './_vfx.ts'

const W = 160
const H = 90
const ENTER = 12
const HIT = 34
const X = 100 // where it lands
const RIDGE = 58
const WIND = HIT + 13 // the shockwave reaches the hill in front
// fragments: tick, x, ground y, size
const small: [number, number, number, number][] = [[HIT + 9, 60, 67, 8], [HIT + 15, 149, 66, 8], [HIT + 24, 79, 72, 7]]

const palettes: Record<string, Pal> = {
  Night: {
    sky0: '#0a0d22', sky1: '#111738', sky2: '#1b2450', sky3: '#2c3868', star: '#a9b4d8',
    w0: '#4a2748', w1: '#8a3b46', w2: '#cf6540', w3: '#f7a552',
    m0: '#18204a', m1: '#28346a', m2: '#46558c', h0: '#0d1228', h1: '#15203a', h2: '#22344a', h3: '#3a5458',
    p0: '#0f1a2c', p1: '#182a3a', p2: '#264244', p3: '#446455',
    t0: '#070a18', t1: '#101a2a', t2: '#1d3036', wall: '#3b3550', wallL: '#6d5a70', roof: '#241c38', win: '#ffd06a',
    k0: '#1d1730', k1: '#35274a', k2: '#574058', k3: '#80606a', f0: '#9c2f3a', f1: '#e05a35', f2: '#ff9a3c', f3: '#ffd566', f4: '#fff6d2', ink: '#04060f',
  },
  Dusk: {
    sky0: '#2a2350', sky1: '#4b3265', sky2: '#7d4870', sky3: '#b8677a', star: '#d9a9b4',
    w0: '#9c4a66', w1: '#cf6358', w2: '#f0894c', w3: '#ffc06a',
    m0: '#51406f', m1: '#735a83', m2: '#a0799a', h0: '#241d3d', h1: '#352b50', h2: '#4c3f60', h3: '#75606e',
    p0: '#2b2442', p1: '#3f3654', p2: '#5b5064', p3: '#8a7a70',
    t0: '#130e22', t1: '#231a36', t2: '#3b2d49', wall: '#5e4a62', wallL: '#93707a', roof: '#35264a', win: '#ffe08a',
    k0: '#2c2140', k1: '#46355a', k2: '#6b5170', k3: '#957384', f0: '#ad3440', f1: '#e8613a', f2: '#ffa047', f3: '#ffdc78', f4: '#fffbe2', ink: '#0b0716',
  },
}
const ix = (c: Pal) =>
  rampIndex(c, [
    ['sky0', 'sky1', 'sky2', 'sky3', 'w0', 'w1', 'w2', 'w3'],
    ['m0', 'm1', 'm2', 'w1', 'w2', 'w3'],
    ['h0', 'h1', 'h2', 'h3', 'w1', 'w2', 'f2'],
    ['p0', 'p1', 'p2', 'p3', 'w2', 'w3', 'f3'],
    ['t0', 't1', 't2', 'w1', 'w2', 'f2'],
    ['roof', 'wall', 'wallL', 'w2', 'w3', 'f3'],
  ])
const smokeRamp = ['k0', 'k1', 'k2', 'k3', 'f0', 'f1', 'f2', 'f3', 'f4']

/** Brightness of the whole event: jumps once, then only falls. */
const fire = (t: number) => (t < HIT ? 0 : t < HIT + 3 ? 1 : clamp(1 - (t - HIT - 3) / 118) ** 1.5 * 0.86)
const gust = (t: number) => (t < WIND || t > WIND + 90 ? 0 : 7 * Math.exp(-(t - WIND) / 11) * Math.cos((t - WIND) * 0.42))
const meteorAt = (t: number): [number, number] => {
  const u = (t - ENTER) / (HIT - ENTER)
  return [lerp(6, X, u), lerp(-8, RIDGE - 5, u)]
}

/** Mushroom: a rolling cap on a stem. Cells circle from the middle up, out and down, and cool as they go. */
function cloud(t: number): Cell[] {
  const age = t - HIT - 1
  if (age < 0 || age > 138) return []
  const grow = easeOut(clamp(age / 16))
  const R = 8 + grow * 19 + age * 0.05
  const cy = RIDGE - 2 - grow * 15 - easeOut(clamp(age / 110)) * 20
  const fade = clamp((age - 66) / 62)
  const list: (Cell & { z: number })[] = []
  for (let i = 0; i < 46; i++) {
    const a = hash(i, 1) * 6.283
    const roll = hash(i, 2) * 6.283 + age * 0.055 * (1 - clamp(age / 170))
    const ring = 0.62 + Math.cos(roll) * 0.34
    const sx = Math.cos(a) * ring
    const z = Math.sin(a) * ring + Math.sin(roll) * 0.3
    const die = clamp((fade - hash(i, 3) * 0.6) / 0.4)
    const heat = 1.02 - age / (42 + hash(i, 4) * 26) - Math.abs(sx) * 0.12 - Math.sin(roll) * 0.1
    list.push({
      x: X + sx * R * 1.2 + fade * 9 + age * 0.03,
      y: cy + Math.sin(roll) * R * 0.44,
      r: R * (i % 5 === 0 ? 0.46 : 0.24 + hash(i, 5) * 0.12) * (1 - die),
      id: i,
      heat: Math.max(heat, 0.2 + z * 0.06 - fade * 0.12),
      z,
    })
  }
  for (let i = 0; i < 13; i++) {
    const v = i / 12
    const y = lerp(RIDGE + 5, cy + 5, v)
    const die = clamp((fade - v * 0.4) / 0.5)
    list.push({
      x: X + Math.sin(i * 2.1 + age * 0.06) * 2.4 + fade * 7 * v,
      y,
      r: (5.5 + (1 - v) ** 2 * 6 + hash(i, 6) * 2) * clamp(age / 5) * (1 - die),
      heat: Math.max(1.08 - age / (52 - v * 14), 0.17),
      z: -0.35 + hash(i, 7) * 0.3,
      id: i + 60,
    })
  }
  return list.sort((a, b) => a.z - b.z)
}
const far = (x: number) => 47 - Math.abs(Math.sin(x * 0.031 + 0.9)) * 13 - noise(x * 0.14, 11) * 5 - noise(x * 0.5, 12) * 1.6
const ridge = (x: number) => RIDGE - Math.sin(x * 0.028 + 0.2) * 3 - noise(x * 0.1, 15) * 4

function house(m: Painter, c: Pal, x: number, y: number, w: number, on: boolean, chimney: boolean) {
  m.rect(x, y - 4, w, 4, c.wall)
  m.rect(x + w - 1, y - 4, 1, 4, c.wallL)
  for (let i = 0; i < 3; i++) m.rect(x - 1 + i, y - 5 - i, w + 2 - i * 2, 1, c.roof)
  m.px(x + w, y - 5, c.wallL)
  if (chimney) m.rect(x + 1, y - 9, 1, 3, c.roof)
  m.rect(x + 2, y - 3, 1, 2, on ? c.win : c.roof)
  if (w > 7) m.rect(x + 5, y - 3, 1, 2, on ? c.win : c.roof)
}
const watcher = ['..kk...', '..kk...', '.kkkk..', '.kkkkk.', '.kkkk.k', '.kkkk..', '.kkkk..', '..kkk..', '..k.k..', '..k.k..']
const brace = ['.......', '...kk..', '..kkkk.', '.kkkkkk', 'kkkkkk.', 'k.kkkk.', '..kkkk.', '..kkk..', '.kk.k..', '.k..kk.']
const dog = ['.....k.', '.....kk', 'k....kk', '.kkkkk.', '.kkkk..', '.k..k..']

export default {
  title: 'The night the star fell',
  w: W, h: H, fps: 15, loop: 180, poster: 40, palettes,
  layers: [
    {
      name: 'Sky',
      note: 'Quiet and dark for the first thirty-four ticks. The blast needs that silence.',
      draw: (p, f) => {
        const { c, t } = f
        p.gradient(0, RIDGE, [c.sky0, c.sky1, c.sky2, c.sky3], 0.45)
        const drown = fire(t) * 60
        for (let i = 0; i < 60; i++) {
          const x = hash(i, 21) * W
          const y = hash(i, 22) * 40
          if (Math.hypot(x - X, y - 40) < drown * 1.6) continue // stars vanish in the glare
          if (wave(f, 2 + (i % 5), hash(i, 23)) > -0.8) p.px(x, y, i % 7 ? c.star : c.f4)
        }
      },
    },
    {
      name: 'Far mountains',
      note: 'Behind the blast, so they become a dark cut-out and then a lit wall.',
      draw: (p, { c }) => {
        p.terrain(far, RIDGE + 4, c.m0)
        for (let x = 0; x < W; x++) {
          const y = far(x)
          const face = far(x + 2) < y ? 0 : 1 // slope facing the moonless east
          for (let j = 0; j < 9; j++) if (noise(x * 0.45 + j * (face ? 0.5 : -0.5), 13) > 0.35 + j * 0.05 && !face) p.px(x, y + j, c.m1)
          if (!face) p.px(x, y, c.m2)
        }
      },
    },
    {
      name: 'Sky light',
      note: 'Rings of warmer color around the blast, three or four steps, each with a narrow dithered seam.',
      draw: (p, { c, t }) => {
        const v = fire(t)
        if (v < 0.02) return
        const r = 34 + v * 92
        relight(p, ix(c), (x, y) => (t < HIT + 3 ? 6 : 5.4 * Math.min(1, v * 1.5)) * clamp(1 - Math.hypot(x - X, (y - 46) * 1.25) / r), 0, 0, W, RIDGE + 4)
      },
    },
    {
      name: 'Meteor',
      note: 'Grows as it falls. The head is a white dash, the tail breaks up behind it.',
      draw: (p, { c, t }) => {
        if (t < ENTER || t >= HIT + 9) return
        const len = 58
        const dx = -0.823
        const dy = -0.568
        for (let i = len; i >= 0; i--) {
          const lag = i * 0.21
          if (t - lag > HIT || t - lag < ENTER) continue
          const [hx, hy] = meteorAt(Math.min(t, HIT))
          const back = i + Math.max(0, t - HIT) * 5
          const q = back / len
          if (q > 1) continue
          const size = clamp((t - ENTER) / 16, 0.25, 1)
          const w = (1 - q) * 3.4 * size
          for (let k = -w; k <= w; k++) {
            if (noise(back * 0.25 - t * 1.3, 24 + Math.round(k)) < q * 0.85) continue
            p.px(hx + dx * back - dy * k, hy + dy * back + dx * k, q < 0.12 ? c.f4 : q < 0.3 ? c.f3 : q < 0.5 ? c.f2 : q < 0.72 ? c.f1 : c.f0)
          }
        }
        if (t < HIT) {
          const [x, y] = meteorAt(t)
          p.disc(x, y, 1 + ((t - ENTER) / 22) * 2.6, c.f4)
        }
      },
    },
    {
      name: 'Main fireball',
      note: 'Fifty-nine rolling cells. White for four ticks, orange by the twelfth, mostly smoke by the fortieth.',
      draw: (p, { c, t }) => cells(p, cloud(t), smokeRamp.map((k) => c[k]), 0.12, t < HIT + 40 ? 0.75 : 0.5, 2.1),
    },
    {
      name: 'Flash',
      note: 'Four ticks, partial, with long rays. The brightest moment of the whole loop.',
      draw: (p, { c, t }) => {
        const a = t - HIT
        if (a < 0 || a > 3) return
        const r = [17, 25, 19, 12][a]
        const y = RIDGE - 4
        if (a < 3)
          for (let i = 0; i < 15; i++) {
            const g = Math.PI + (i / 14) * Math.PI
            const l = r * (i % 2 ? 2.9 : 1.8) * (0.8 + hash(i, 25) * 0.4)
            p.poly([[X + Math.cos(g - 0.07) * r * 0.8, y + Math.sin(g - 0.07) * r * 0.8], [X + Math.cos(g) * l, y + Math.sin(g) * l], [X + Math.cos(g + 0.07) * r * 0.8, y + Math.sin(g + 0.07) * r * 0.8]], c.f3)
          }
        p.disc(X, y, r, c.f3)
        p.disc(X, y, r * 0.82, c.f4)
      },
    },
    {
      name: 'Air shockwave',
      note: 'One thin arc that outruns the fire: eleven pixels in its first tick, under one in its last.',
      draw: (p, { c, t }) => {
        const a = t - HIT - 2
        if (a < 0 || a > 13) return
        const u = easeOut(a / 13)
        shock(p, X, RIDGE - 2, 24 + u * 78, 20 + u * 60, 2.2 - u * 1.3, a < 4 ? c.f4 : a < 9 ? c.f3 : c.w2, u * 0.55, 8)
      },
    },
    {
      name: 'Ridge',
      note: 'The impact point is hidden behind it. We never need to draw a crater, and the loop can close.',
      draw: (p, { c, t }) => {
        const g = gust(t + 6)
        litActor(p, ix(c), (m) => {
          m.terrain(ridge, 68, c.h1)
          for (let i = 0; i < 46; i++) {
            const x = Math.round(hash(i, 31) * W)
            const h = 5 + Math.floor(hash(i, 32) * 7)
            const base = ridge(x) + 1
            const push = Math.sign(x - X) * g * 0.35
            for (let j = 0; j < h; j++) {
              const w = Math.floor(j * 0.3 + (j % 3) * 0.5)
              const b = push * (1 - j / h) ** 1.5
              for (let k = -w; k <= w; k++) m.px(x + k + b, base - h + j, k === (x < X ? w : -w) && w ? c.h2 : c.h0)
            }
          }
        }, { level: (x, y) => fire(t) * 3.4 * clamp(1 - Math.hypot(x - X, (y - RIDGE) * 2) / 58), rim: fire(t) > 0.25 ? 2 : fire(t) > 0.06 ? 1 : 0, lx: X, ly: 20 })
      },
    },
    {
      name: 'Valley',
      note: 'Fields in long flat strips. They catch the fire color in broad bands.',
      draw: (p, { c, t }) => {
        for (let y = 63; y < H; y++)
          for (let x = 0; x < W; x++) {
            const s = (x + (y - 63) * 2.2 + noise(y * 0.5, 41) * 20) / (14 + (y - 63) * 1.4)
            const id = hash(Math.floor(s) + Math.floor((y - 63) / 4) * 17, 42)
            const top = 64 + noise(x * 0.07, 43) * 3
            if (y >= top) p.px(x, y, (y - 63) % 4 === 0 && id > 0.4 ? c.p0 : id > 0.62 ? c.p2 : c.p1)
          }
        const v = fire(t)
        relight(p, ix(c), (x, y) => v * 4.6 * clamp(1 - Math.hypot(x - X, (y - 62) * 2.6) / 92), 0, 62, W, H)
      },
    },
    {
      name: 'Village',
      note: 'The windows go dark when the wave arrives and come back one by one.',
      draw: (p, { c, t }) => {
        const list: [number, number, number][] = [[112, 71, 8], [122, 70, 9], [118, 75, 10], [130, 74, 8], [106, 76, 7]]
        for (const [x, y, w] of list) for (let i = 0; i < 9; i++) if (fire(t) > 0.15) p.rect(x + (x < X ? -i - 1 : w + i), y - 1 + Math.floor(i / 5), 1, 1, c.p0) // long shadows
        litActor(p, ix(c), (m) => {
          m.rect(126, 60, 4, 10, c.wall)
          m.rect(126, 60, 1, 10, c.wallL)
          for (let i = 0; i < 5; i++) m.rect(126 + (i >> 1), 59 - i, 4 - 2 * (i >> 1), 1, c.roof)
          list.forEach(([x, y, w], i) => {
            const wave0 = HIT + 4 + Math.abs(x - X) * 0.18
            house(m, c, x, y, w, t < wave0 || t > 118 + i * 7, i % 2 === 0)
          })
        }, { level: (x) => fire(t) * 1.8 * clamp(1 - Math.abs(x - X) / 90), rim: fire(t) > 0.3 ? 2 : 0, lx: X, ly: 40 })
      },
    },
    {
      name: 'Ground shockwave',
      note: 'The same ring lying flat: a wide ellipse of dust, thickest where it is youngest.',
      draw: (p, { c, t }) => {
        const a = t - HIT - 3
        if (a < 0 || a > 15) return
        const u = easeOut(a / 15)
        const s = p.snapshot()
        shock(p, X, 62, 14 + u * 98, 3 + u * 25, 5.5 - u * 4, a < 5 ? c.f3 : a < 10 ? c.w3 : c.w1, 0.15 + u * 0.5, 9)
        for (let y = 0; y < 65; y++) for (let x = 0; x < W; x++) p.buf[y * W + x] = s.buf[y * W + x]
      },
    },
    {
      name: 'Fragment blasts',
      note: 'Three small copies at uneven delays: nine, fifteen and twenty-four ticks after the big one.',
      draw: (p, { c, t }) => {
        for (const [at, x, y, s] of small) {
          const u = span(t, at - 6, 6)
          if (u >= 0) {
            const px = lerp(x - 34, x, u)
            const py = lerp(y - 52, y, u)
            p.line(px - 6, py - 9, px, py, c.f2)
            p.line(px - 2, py - 3, px, py, c.f4)
          }
          const a = t - at
          if (a < 0 || a > 44) continue
          if (a < 2) {
            p.ellipse(x, y - 1, s * (1.1 + a * 0.4), s * (0.8 + a * 0.3), c.f3)
            p.ellipse(x, y - 1, s * (0.8 + a * 0.3), s * (0.6 + a * 0.2), c.f4)
            continue
          }
          const g = easeOut(clamp(a / 9))
          const out = clamp((a - 18) / 26)
          const list: Cell[] = []
          for (let i = 0; i < 11; i++) {
            const an = hash(i, at) * 6.283
            const d = Math.sqrt(hash(i, at + 1)) * s * g
            list.push({ x: x + Math.cos(an) * d + a * 0.1, y: y - s * 0.5 * g - Math.abs(Math.sin(an)) * d - a * 0.33, r: s * (0.36 + hash(i, at + 2) * 0.24) * (0.6 + g * 0.5) * (1 - clamp((out - hash(i, 3) * 0.5) / 0.5)), id: i, heat: Math.max(0.95 - a / (15 + hash(i, 4) * 8), 0.16) })
          }
          cells(p, list, smokeRamp.map((k) => c[k]), 0.2, 0.7, 1.9)
          if (a < 9) shock(p, x, y, s + easeOut(a / 9) * s * 2.2, (s + easeOut(a / 9) * s * 2.2) * 0.26, 1.6, a < 4 ? c.f3 : c.w2, a * 0.06, at)
          for (let i = 0; i < 9; i++) {
            const an = -0.4 - hash(i, at + 5) * 2.3
            const v = 1.4 + hash(i, at + 6) * 1.6
            const [qx, qy] = thrown(x, y - 2, Math.cos(an) * v, Math.sin(an) * v, 0.17, a)
            if (qy < y + 2) p.px(qx, qy, a < 7 ? c.f3 : a < 13 ? c.f1 : c.k0)
          }
        }
      },
    },
    {
      name: 'Debris',
      note: 'Dark chunks on arcs, each with a short burning tail. Heavy pieces fly lower and land sooner.',
      draw: (p, { c, t }) => {
        const a = t - HIT - 1
        if (a < 0 || a > 46) return
        for (let i = 0; i < 26; i++) {
          const an = -0.35 - hash(i, 51) * 2.45
          const big = i % 4 === 0
          const v = big ? 2.6 + hash(i, 52) : 2.4 + hash(i, 52) * 2.6
          const at = (g: number) => thrown(X, RIDGE - 4, Math.cos(an) * v, Math.sin(an) * v * 1.05, 0.14, g)
          const [x, y] = at(a)
          if (y > 74 - (i % 5)) continue
          for (let k = big ? 5 : 3; k > 0; k--) {
            const [qx, qy] = at(Math.max(0, a - k * 0.7))
            if (a < 26) p.px(qx, qy, k > 3 ? c.f0 : k > 1 ? c.f1 : c.f2)
          }
          if (big && a > 5) {
            p.rect(x - 1, y - 1, 3, 2, c.k0)
            p.rect(x, y - 2, 2, 1, c.k1)
            if (a < 22) p.px(x - 1, y, c.f3)
          } else p.px(x, y, a < 12 ? c.f4 : a < 24 ? c.f2 : c.k0)
        }
      },
    },
    {
      name: 'Embers',
      note: 'The last thing to leave. They float up slowly, sway, and go out one at a time.',
      draw: (p, { c, t }) => {
        for (let i = 0; i < 44; i++) {
          const u = span(t, HIT + 14 + hash(i, 61) * 66, 34 + hash(i, 62) * 24)
          if (u < 0) continue
          const x = X + (hash(i, 63) - 0.5) * 92 + Math.sin(u * 7 + i) * 3 + u * 8
          const y = 66 - easeOut(u) * (24 + hash(i, 64) * 40)
          if (u > 0.6 && (t + i) % 5 < 2) continue
          p.px(x, y, u < 0.3 ? c.f3 : u < 0.65 ? c.f2 : c.f0)
        }
      },
    },
    {
      name: 'Hill and tree',
      note: 'Bends thirteen ticks after the hit, when the wave gets here, then swings back past upright.',
      draw: (p, f) => {
        const { c, t } = f
        const g = gust(t)
        const v = fire(t)
        const sway = wave(f, 4) * 0.5
        litActor(p, ix(c), (m) => {
          m.terrain((x) => 69 + ((x + 6) / 62) ** 2.2 * 17 + noise(x * 0.2, 71) * 1.5, H, c.t0)
          const bend = (y: number) => -(g + sway) * clamp((70 - y) / 46) ** 1.6
          for (let y = 72; y > 34; y--) {
            const w = 1.6 + ((y - 34) / 38) ** 3 * 2.6
            m.rect(17 + Math.sin(y * 0.13) * 2 + bend(y) - w, y, w * 2, 1, c.t0)
          }
          const limb = (x0: number, y0: number, x1: number, y1: number) => {
            m.line(x0 + bend(y0), y0, x1 + bend(y1), y1, c.t0)
            m.line(x0 + bend(y0), y0 + 1, x1 + bend(y1), y1 + 1, c.t0)
          }
          limb(18, 50, 33, 38)
          limb(17, 46, 4, 34)
          limb(18, 42, 25, 26)
          const clumps: [number, number, number][] = [[2, 31, 9], [35, 36, 7], [12, 22, 10], [28, 25, 9], [20, 14, 9], [6, 14, 8], [39, 31, 5], [20, 31, 7]]
          for (const [x, y, r] of clumps)
            for (let b = -r; b <= r; b++)
              for (let a = -r * 1.25; a <= r * 1.25; a++) {
                const e = Math.hypot(a / 1.25, b) - (noise(Math.atan2(b, a) * 3 + 10, x) - 0.5) * 3
                if (e > r) continue
                m.px(x + a + bend(y + b), y + b, c.t0)
              }
          // leaf masses: small flat ovals, lighter toward the upper right
          clumps.forEach(([x, y, r], n) => {
            for (let i = 0; i < 11; i++) {
              const a = hash(i, n + 74) * 6.283
              const d = Math.sqrt(hash(i, n + 84)) * r * 0.8
              const lx = x + Math.cos(a) * d * 1.2
              const ly = y + Math.sin(a) * d
              const up = Math.cos(a) * 0.5 - Math.sin(a) > 0.35
              m.ellipse(lx + bend(ly), ly, 3 - (i % 2), 1.4, up && i % 3 ? c.t2 : c.t1)
            }
          })
        }, { level: (x) => v * 0.9 * clamp(x / 50), rim: v > 0.3 ? 3 : v > 0.1 ? 2 : 0, lx: X, ly: 45 })
        // leaves torn off by the wave
        for (let i = 0; i < 16; i++) {
          const u = span(t, WIND + hash(i, 74) * 7, 22)
          if (u >= 0) p.px(34 - easeOut(u) * 44 - hash(i, 75) * 8, 16 + hash(i, 76) * 28 + u * u * 30 + Math.sin(u * 12 + i) * 2, i % 3 ? c.t2 : c.w1)
        }
      },
    },
    {
      name: 'Watchers',
      note: 'A person and a dog. They brace when the wind hits, and that tells us how strong it is.',
      draw: (p, { c, t }) => {
        const hit = t >= WIND - 1 && t < WIND + 24
        const v = fire(t)
        const lit = (m: Painter) => {
          m.sprite(hit ? brace : watcher, { k: c.t0 }, 44 - (hit ? 1 : 0), 67)
          m.sprite(dog, { k: c.t0 }, 54 - (hit ? 1 : 0), 74)
        }
        litActor(p, ix(c), lit, { rim: v > 0.3 ? 4 : v > 0.1 ? 3 : 0, lx: X, ly: 76 })
        if (hit) for (let i = 0; i < 3; i++) p.line(43 - i * 2, 70 + i, 39 - i * 2 - (t % 3), 70 + i + (t % 2), c.t0) // scarf
      },
    },
    {
      name: 'Ground shake',
      note: 'The whole picture moves two pixels, then one, then rests. Over in twelve ticks.',
      draw: (p, { c, t }) => {
        const a = t - HIT
        if (a < 1 || a > 12) return
        const amp = 2.4 * easeIn(1 - a / 13)
        p.shift(Math.round((a % 2 ? 1 : -1) * amp * 0.6), Math.round(Math.cos(a * 2.1) * amp), c.ink)
      },
    },
  ],
} satisfies SceneDef
