// A crystal cannon on a sea cliff fires one long beam at a shielded sky fortress.
import { clamp, cycle, easeIn, easeOut, hash, hex, mix, noise, snap, wave, type Painter, type Pal, type SceneDef } from './_painter.ts'
import { litActor, rampIndex, relight, rock, shock, span, thrown, type Pt } from './_vfx.ts'

const W = 160
const H = 90
const SEA = 63
const BY = 39 // beam height
const MUZ = 48 // muzzle x
const SH = { x: 137, y: 38, rx: 21, ry: 23 } // the shield
const CHARGE = 24
const INHALE = 64
const AIM = 68 // one-pixel aiming line
const FIRE = 72
const BREAK = 106 // shield gives way
const STOP = 114
const HEAL = 136

const palettes: Record<string, Pal> = {
  Solar: {
    sky0: '#101a33', sky1: '#1b2f4f', sky2: '#2f4f6b', sky3: '#5c7a80', sky4: '#a9a78c', star: '#8fa9bd',
    cl0: '#16243f', cl1: '#243c58', cl2: '#3f5f74', cl3: '#c99a5e', cl4: '#ffd98a',
    isle: '#28445e', isleL: '#456a7d', sea: '#142a45', glint: '#8fb0ae',
    r0: '#0d1222', r1: '#1b2236', r2: '#303a50', r3: '#56607a', r4: '#d28e4e', r5: '#ffd98a',
    b0: '#3a2027', b1: '#74402f', b2: '#b5733d', b3: '#e8b662', b4: '#fff0b8',
    f0: '#0e0c18', f1: '#1f1a2c', f2: '#3a3044', f3: '#6d5560', win: '#ff5a4a', cloak: '#a33a3a',
    e0: '#b0502e', e1: '#ee8f35', e2: '#ffd050', e3: '#fff0a8', e4: '#fffdf0', s0: '#6b3f7a', s1: '#b565b0', s2: '#f3b5e0', ink: '#060812',
  },
  Void: {
    sky0: '#120c24', sky1: '#231640', sky2: '#432659', sky3: '#7d3d69', sky4: '#d47a70', star: '#b59ac4',
    cl0: '#1c1236', cl1: '#36204f', cl2: '#613566', cl3: '#5f9fd0', cl4: '#b8f0ff',
    isle: '#3a2355', isleL: '#6b3a69', sea: '#1d1338', glint: '#d49a94',
    r0: '#0f0a1c', r1: '#1f1730', r2: '#382b4a', r3: '#604d70', r4: '#4f9ac8', r5: '#b8f0ff',
    b0: '#2a2036', b1: '#4d3d5c', b2: '#85708c', b3: '#c4b0bd', b4: '#f2fbff',
    f0: '#0c0a14', f1: '#1b1826', f2: '#342f42', f3: '#5f5a70', win: '#ffb03a', cloak: '#2f8a86',
    e0: '#2b4fae', e1: '#3f93e6', e2: '#74d8f5', e3: '#c6f8ff', e4: '#fbffff', s0: '#8a4a2a', s1: '#e08a3c', s2: '#ffdc96', ink: '#07050f',
  },
}
const ix = (c: Pal) => rampIndex(c, [['cl0', 'cl1', 'cl2', 'cl3', 'cl4'], ['r0', 'r1', 'r2', 'r3', 'r4', 'r5'], ['b0', 'b1', 'b2', 'b3', 'b4'], ['f0', 'f1', 'f2', 'f3', 'e1', 'e3'], ['isle', 'isleL', 'cl3']])

/** Half thickness of the beam: aiming line, snap open, breathe, collapse. */
function half(t: number) {
  if (t < FIRE || t >= STOP + 4) return 0
  if (t < FIRE + 4) return [1.5, 5, 9, 7.5][t - FIRE]
  if (t >= STOP) return [4, 2, 1, 0.5][t - STOP]
  return 6 + Math.sin((t - FIRE) * 1.05) * 0.9
}
const power = (t: number) => {
  if (t >= CHARGE && t < INHALE) return easeIn((t - CHARGE) / (INHALE - CHARGE)) * 0.6
  if (t >= INHALE && t < FIRE) return 0.12
  if (t >= FIRE && t < STOP) return 1
  return t >= STOP ? clamp(1 - (t - STOP) / 20) * 0.55 : 0
}
const shieldUp = (t: number) => (t < BREAK ? 1 : t < HEAL ? 0 : clamp((t - HEAL) / 18))
const lurch = (t: number) => (t < FIRE + 2 ? 0 : t < BREAK ? 1 : t < 150 ? Math.round(4 * (1 - easeOut(clamp((t - BREAK - 6) / 36)))) : 0)
const recoil = (t: number) => (t < FIRE ? (t >= INHALE ? 1 : 0) : t < FIRE + 3 ? -4 : t < STOP ? -3 : -Math.round(3 * (1 - clamp((t - STOP) / 12))))

function cannon(m: Painter, c: Pal, dx: number, t: number) {
  const X = dx
  // carriage: does not recoil
  m.poly([[10, 58], [17, 46], [30, 46], [37, 58]], c.b0)
  m.line(10, 57, 17, 46, c.b2)
  m.line(11, 57, 18, 46, c.b1)
  m.line(36, 57, 29, 46, c.b1)
  m.rect(7, 57, 34, 2, c.b1)
  m.rect(7, 57, 34, 1, c.b3)
  m.disc(23, 51, 4, c.b1)
  m.disc(23, 51, 3, c.b2)
  m.disc(22, 50, 1, c.b4)
  // barrel: a horizontal cylinder, light on its upper third
  const col = (v: number) => (v < -0.8 ? c.b1 : v < -0.45 ? c.b3 : v < -0.25 ? c.b4 : v < 0.1 ? c.b2 : v < 0.6 ? c.b1 : c.b0)
  for (let x = 4; x <= 42; x++) {
    const r = x < 8 ? 3 + (x - 4) : x < 28 ? 7 : x < 31 ? 9 : 7 - Math.floor((x - 31) / 6)
    for (let y = -r; y <= r; y++) m.px(X + x, BY + y, x === 28 || x === 12 || x === 20 ? c.b0 : col(y / r))
    if (x === 11 || x === 19 || x === 13 || x === 21) {
      m.px(X + x, BY - r - 1, c.b3)
      m.px(X + x, BY + r, c.b0)
    }
  }
  // glass tank on top: the fuel gauge of the shot
  m.rect(X + 13, BY - 15, 13, 8, c.b1)
  m.rect(X + 14, BY - 14, 11, 6, c.ink)
  const fill = t < CHARGE ? 0 : t < INHALE ? (t - CHARGE) / (INHALE - CHARGE) : t < STOP ? 1 - Math.max(0, t - FIRE) / (STOP - FIRE) : 0
  m.rect(X + 14, BY - 14, Math.round(fill * 11), 6, c.e1)
  m.rect(X + 14, BY - 13, Math.round(fill * 11), 2, c.e3)
  m.rect(X + 15, BY - 14, 3, 1, c.b4)
  m.rect(X + 12, BY - 16, 15, 1, c.b3)
  // muzzle ring and three claws around the lens
  m.ellipse(X + 42, BY, 3, 10, c.b0)
  m.ellipse(X + 41, BY, 2.6, 10, c.b2)
  m.ellipse(X + 42, BY, 1.8, 7.6, c.b0)
  for (let y = -9; y < -2; y++) m.px(X + 39, BY + y, c.b4)
  m.poly([[X + 42, BY - 10], [X + 50, BY - 8], [X + 52, BY - 5], [X + 44, BY - 7]], c.b2)
  m.line(X + 42, BY - 10, X + 50, BY - 8, c.b4)
  m.poly([[X + 42, BY + 10], [X + 50, BY + 8], [X + 52, BY + 5], [X + 44, BY + 7]], c.b1)
  m.line(X + 42, BY + 10, X + 50, BY + 8, c.b0)
}
function fortress(m: Painter, c: Pal, oy: number) {
  const o = (pts: Pt[]): Pt[] => pts.map(([x, y]) => [x, y + oy])
  // citadel, tall towers behind, wall in front
  for (const [x, y, w] of [[134, 20, 6], [128, 28, 5], [142, 26, 5]]) {
    m.rect(x, y + oy, w, 42 - y, c.f1)
    m.rect(x, y + oy, 1, 42 - y, c.f3)
    m.rect(x + 1, y + oy, 1, 42 - y, c.f2)
    m.poly([[x - 1, y + oy], [x + (w - 1) / 2, y - 6 + oy], [x + w, y + oy]], c.f0)
    m.line(x - 1, y + oy, x + (w - 1) / 2, y - 6 + oy, c.f3)
  }
  m.rect(123, 35 + oy, 28, 7, c.f1)
  m.rect(123, 35 + oy, 28, 1, c.f3)
  for (let x = 123; x < 151; x += 4) m.rect(x, 33 + oy, 2, 2, c.f2)
  m.rect(123, 36 + oy, 1, 6, c.f3)
  for (const [x, y] of [[136, 25], [136, 30], [130, 32], [144, 31], [127, 38], [133, 38], [139, 38], [146, 38]]) m.rect(x, y + oy, 1, 2, c.win)
  // the rock it stands on
  const g: [string, string, string] = [c.f0, c.f1, c.f2]
  rock(m, o([[121, 42], [153, 42], [151, 47], [146, 50], [142, 57], [138, 61], [135, 55], [130, 51], [124, 47]]), g, 3)
  m.rect(121, 41 + oy, 33, 1, c.f3)
  m.line(130, 45 + oy, 135, 52 + oy, c.f0)
  m.line(144, 44 + oy, 140, 54 + oy, c.f0)
}
const figure = ['..kk..', '..kk..', '.rrkk.', 'rrrkkk', 'rrrk..', 'rrrk..', 'rrkk..', '.rkk..', '..k.k.', '..k.k.']

export default {
  title: 'The beam cannon',
  w: W, h: H, fps: 15, loop: 160, poster: 88, palettes,
  layers: [
    {
      name: 'Sky',
      note: 'Cool and calm. The beam has the opposite temperature, so it cannot be missed.',
      draw: (p, f) => {
        p.gradient(0, SEA + 1, [f.c.sky0, f.c.sky1, f.c.sky2, f.c.sky3, f.c.sky4], 0.45)
        for (let i = 0; i < 22; i++) if (wave(f, 2 + (i % 4), hash(i, 3)) > -0.75) p.px(hash(i, 1) * W, hash(i, 2) * 22, f.c.star)
      },
    },
    {
      name: 'Clouds',
      note: 'Long banks above and below the beam. Their near edges turn gold while it burns.',
      draw: (p, f) => {
        const { c, t } = f
        const bank = (cy: number, x0: number, len: number, th: number, s: number) => {
          for (let x = 0; x < len; x++) {
            const e = Math.sin((x / (len - 1)) * Math.PI) ** 0.6
            const up = Math.round(e * (th * 0.4 + noise(x * 0.16, s) * th))
            const dn = Math.round(e * (1 + noise(x * 0.2, s + 1) * 2))
            for (let k = -dn; k <= up; k++) p.px(x0 + x, cy - k, k === up ? c.cl2 : k > up - 3 && noise(x * 0.2 + k * 0.6, s + 2) > 0.45 ? c.cl2 : k < 0 ? c.cl0 : c.cl1)
          }
        }
        const d = (n: number) => Math.round(wave(f, 1, n) * 4)
        bank(20, 4 + d(0), 64, 7, 11)
        bank(14, 84 + d(0.3), 56, 6, 14)
        bank(55, 52 + d(0.5), 58, 5, 17)
        bank(59, 100 + d(0.2), 66, 5, 20)
        const w = half(t) > 1 ? 1 : 0
        if (w) relight(p, ix(c), (x, y) => clamp(1 - Math.abs(y - BY) / 32) * 3.4 * clamp((x - 30) / 20), 0, 6, W, SEA - 6)
      },
    },
    {
      name: 'Islands',
      note: 'Two pale shapes on the horizon give the sea its distance.',
      draw: (p, { c }) => {
        for (const [cx, hw, h] of [[72, 15, 7], [90, 9, 4], [158, 14, 5]])
          for (let x = -hw; x <= hw; x++) {
            const y = SEA - (1 - (x / hw) ** 2) * h * (0.7 + noise(x * 0.35 + cx, 25) * 0.5)
            for (let j = Math.round(y); j < SEA; j++) p.px(cx + x, j, x < -hw * 0.1 && j < y + 3 ? c.isleL : c.isle)
          }
      },
    },
    {
      name: 'Fortress',
      note: 'Hangs dead still. It lurches when its shield fails and climbs back slowly.',
      draw: (p, f) => {
        const { c, t } = f
        const lit = half(t) > 1 ? (t < BREAK ? 1.1 : 2.2) : 0
        litActor(p, ix(c), (m) => fortress(m, c, lurch(t)), { level: (x) => lit * clamp((150 - x) / 26), rim: lit ? 1 : 0, lx: 80, ly: 38 })
        if (t >= BREAK && t < BREAK + 40) {
          for (let i = 0; i < 7; i++) {
            const u = span(t, BREAK + 3 + i * 4, 18)
            if (u >= 0) p.disc(128 + hash(i, 26) * 14 + u * 8, 33 - u * 22, u < 0.6 ? 1.5 + u * 4 : (1 - u) * 9, u < 0.25 ? c.e1 : c.f2)
          }
        }
      },
    },
    {
      name: 'Shield',
      note: 'Only the rim is solid. Cells light up near the hit, then the whole bubble shatters.',
      draw: (p, f) => {
        const { c, t } = f
        const up = shieldUp(t)
        const { x, y, rx, ry } = SH
        const hot = half(t) > 1 && t < BREAK
        if (up > 0) {
          for (let b = Math.floor(y - ry); b <= y + ry; b++)
            for (let a = Math.floor(x - rx); a <= x + rx; a++) {
              const d = Math.hypot((a - x) / rx, (b - y) / ry)
              if (d > 1) continue
              if (up < 1 && (y + ry - b) / (ry * 2) > up) continue // rebuilds from the bottom up
              const near = Math.hypot(a - (x - rx), (b - y) * 0.8)
              const cell = (b % 6 === 0 && (a + (Math.floor(b / 6) % 2) * 4) % 8 < 5) || (a + (Math.floor(b / 6) % 2) * 4) % 8 === (b % 6 < 3 ? 6 : 7)
              if (d > 0.94) p.px(a, b, hot && near < 20 ? c.s2 : a < x + 4 ? c.s1 : c.s0)
              else if (hot && cell && near < 12 + (t % 6) * 2.4) p.px(a, b, near < 10 ? c.s2 : c.s1)
              else if (!hot && cell && ((a + b * 0.4 + t * 1.5) % 80) < 7) p.px(a, b, c.s0) // idle sheen
            }
        } else if (t < BREAK + 18) {
          const age = t - BREAK
          for (let i = 0; i < 26; i++) {
            const an = i * 0.2417
            const px0 = x + Math.cos(an) * rx
            const py0 = y + Math.sin(an) * ry
            const [qx, qy] = thrown(px0, py0, Math.cos(an) * (0.5 + hash(i, 31)) + 0.5, Math.sin(an) * 0.8 - 0.3, 0.12, age)
            const s = (2.5 + hash(i, 32) * 4) * (1 - age / 18)
            p.poly([[qx, qy - s], [qx + s * (0.4 + hash(i, 33)), qy + s * 0.5], [qx - s * hash(i, 34), qy + s * 0.9]], age < 5 ? c.s2 : i % 2 ? c.s1 : c.s0)
          }
        }
      },
    },
    {
      name: 'Beam glow',
      note: 'A dithered halo, two times as wide as the beam. It breathes with the thickness.',
      draw: (p, { c, t }) => {
        const h = half(t)
        if (h <= 1) return
        const end = t < BREAK ? SH.x - SH.rx : W
        p.dither(MUZ, BY - 22, end - MUZ, 44, c.e0, (x, y) => 0.95 - Math.abs(y - BY) / (h * 2.5) + 0.08 * Math.sin(x * 0.2 - t * 1.3))
      },
    },
    {
      name: 'Beam',
      note: 'Dark edge, warm body, pale inner band, white core. Ripples run along it at eight pixels a tick.',
      draw: (p, { c, t }) => {
        const h = half(t)
        const end = t < BREAK ? SH.x - SH.rx + 1 : W
        if (t >= AIM && t < FIRE) {
          for (let x = MUZ + 4; x < end; x++) if ((x + t * 3) % 6 < 4) p.px(x, BY, c.e2)
          return
        }
        if (!h) return
        const front = t === FIRE ? MUZ + 40 : end // it takes one tick to cross the sky
        for (let x = MUZ + 2; x < front; x++) {
          const flare = Math.max(0, 1 - (x - MUZ) / 14) * h * 0.35
          const ripple = (noise((x - t * 8) * 0.13, 41) - 0.5) * h * 0.5
          const e = h + flare + ripple
          const bands: [number, string][] = [[e, c.e1], [e * 0.74, c.e2], [e * 0.52, c.e3], [Math.max(0.5, e * 0.3 + (noise((x - t * 8) * 0.2, 42) - 0.5) * 1.4), c.e4]]
          for (const [w, col] of bands) for (let y = Math.round(-w); y <= Math.round(w); y++) p.px(x, BY + y, col)
          // torn edge: short tongues peel off backwards
          if (h > 4 && noise((x - t * 6) * 0.4, 43) > 0.72) p.px(x, BY - e - 1, c.e1)
          if (h > 4 && noise((x - t * 6) * 0.4, 44) > 0.72) p.px(x, BY + e + 1, c.e1)
        }
      },
    },
    {
      name: 'Splash',
      note: 'The stream splits and runs around the shield. Sparks leave the surface and fall into the sea.',
      draw: (p, { c, t }) => {
        const h = half(t)
        const age = t - FIRE - 1
        if (h > 3 && t < BREAK) {
          const { x, y, rx, ry } = SH
          for (const s of [-1, 1])
            for (let i = 0; i < 46; i++) {
              const a = Math.PI + s * i * 0.035
              const w = (1 - i / 46) * 4 * (0.6 + 0.6 * noise(i * 0.4 - t * 1.6, 50 + s))
              for (let k = 0; k <= w; k++) p.px(x + Math.cos(a) * (rx + 1 + k), y + Math.sin(a) * (ry + 1 + k), k < w * 0.4 ? c.e3 : k < w * 0.75 ? c.e2 : c.e1)
            }
          const r = 7 + (t % 4 < 2 ? 1.5 : 0)
          const hx = x - rx - 1
          for (let i = 0; i < 9; i++) {
            const a = 1.7 + (i / 8) * 2.9 + (Math.floor(t / 2) % 3) * 0.12
            const l = r * (i % 2 ? 2.2 : 1.5)
            p.poly([[hx + Math.cos(a - 0.2) * r * 0.6, BY + Math.sin(a - 0.2) * r * 0.6], [hx + Math.cos(a) * l, BY + Math.sin(a) * l], [hx + Math.cos(a + 0.2) * r * 0.6, BY + Math.sin(a + 0.2) * r * 0.6]], c.e3)
          }
          p.ellipse(hx, BY, r * 0.75, r, c.e3)
          p.ellipse(hx, BY, r * 0.5, r * 0.75, c.e4)
        }
        if (age >= 0)
          for (let i = 0; i < 44; i++) {
            const born = FIRE + 1 + i * 0.95
            const a2 = t - born
            if (a2 < 0 || a2 > 20 || born > STOP) continue
            const vx = -1.6 - hash(i, 51) * 1.6
            const vy = (hash(i, 52) - 0.62) * 3.4
            const [x, y] = thrown(SH.x - SH.rx - 2, BY, vx, vy, 0.16, a2)
            if (y > SEA) continue
            const col = a2 < 6 ? c.e4 : a2 < 13 ? c.e2 : c.e0
            p.line(x, y, x - vx * 0.8, y - (vy + 0.16 * a2) * 0.8, col)
          }
        const b = t - BREAK
        if (b >= 0 && b < 9) shock(p, SH.x, SH.y, 24 + easeOut(b / 9) * 34, 24 + easeOut(b / 9) * 28, 3 - b * 0.25, b < 4 ? c.s2 : c.s1, b * 0.07, 6)
      },
    },
    {
      name: 'Afterimage',
      note: 'When the beam stops, its core breaks into dashes that thin out for nine ticks.',
      draw: (p, { c, t }) => {
        const u = span(t, STOP + 3, 9)
        if (u < 0) return
        for (let x = MUZ + 4; x < W; x++) if (noise(x * 0.18, 61) > 0.2 + u * 0.7) p.px(x, BY + Math.round(Math.sin(x * 0.12) * u * 1.6), u < 0.4 ? c.e2 : u < 0.75 ? c.e1 : c.e0)
      },
    },
    {
      name: 'Sea',
      note: 'The sky mirrored and pulled sideways. The beam gets a second, broken copy for free.',
      draw: (p, f) => {
        const s = p.snapshot()
        const pal = Object.values(f.c)
        const sea = hex(f.c.sea)
        const beam = [f.c.e1, f.c.e2, f.c.e3, f.c.e4].map(hex)
        const beam2 = [f.c.e0, f.c.e1, f.c.e2, f.c.e3]
        for (let y = SEA; y < H; y++) {
          const d = y - SEA
          const pull = Math.round(wave(f, 5, d * 0.17) * (0.6 + d * 0.1))
          for (let x = 0; x < W; x++) {
            const src = s.get(clamp(x + pull, 0, W - 1), SEA - 1 - d * 1.35)
            const hot = beam.indexOf(src)
            if (hot >= 0 && noise(x * 0.22 + d * 5 + (Math.floor(f.t / 4) % 40) * 2, 78) > 0.3) p.px(x, y, beam2[hot])
            else p.px(x, y, snap(mix(src, sea, 0.42 + d * 0.008), pal))
          }
          for (let i = 0; i < 3; i++) {
            const on = wave(f, 4 + (y % 3), hash(y, 70 + i)) > 0.45
            if (on) p.rect(hash(y, 72 + i) * W, y, 2 + hash(y, 75 + i) * (2 + d * 0.3), 1, half(f.t) > 1 && Math.abs(d - 18) < 7 ? f.c.e2 : f.c.glint)
          }
        }
        p.rect(0, SEA, W, 1, f.c.sky3)
      },
    },
    {
      name: 'Cliff',
      note: 'Dark mass in the corner. Its top edge and right faces catch the beam.',
      draw: (p, f) => {
        const { c, t } = f
        const w = power(t)
        litActor(p, ix(c), (m) => {
          const edge = (y: number) => 62 - (y - 59) * 0.34 + (noise(y * 0.4, 81) - 0.5) * 7 + (y > 82 ? 8 : 0)
          for (let y = 59; y < H; y++)
            for (let x = 0; x < edge(y); x++) {
              const v = noise(x * 0.16 + y * 0.05, 82) + noise(y * 0.35 + Math.floor(x / 9) * 3, 83) * 0.6
              const e = edge(y) - x
              m.px(x, y, e < 2 ? c.r2 : e < 7 ? c.r0 : v > 1.05 ? c.r2 : v > 0.55 ? c.r1 : c.r0)
            }
          // paved platform with a low wall
          m.rect(0, 58, 62, 1, c.r3)
          m.rect(0, 59, 62, 2, c.r2)
          m.rect(0, 61, 61, 1, c.r0)
          for (let x = 3; x < 60; x += 8) m.px(x, 59, c.r0), m.px(x, 60, c.r0)
          for (const x of [46, 52, 58]) {
            m.rect(x, 54, 4, 4, c.r2)
            m.rect(x, 54, 4, 1, c.r3)
            m.rect(x + 3, 55, 1, 3, c.r1)
          }
        }, { level: (x, y) => w * 2.6 * clamp(1 - Math.hypot(x - 56, y - 44) / 46), rim: 0 })
      },
    },
    {
      name: 'Cannon',
      note: 'Leans in by one pixel, kicks back four, holds three while firing. The gauge drains as it shoots.',
      draw: (p, f) => {
        const { c, t } = f
        const w = power(t)
        const buzz = t > INHALE - 12 && t < INHALE ? t % 2 : 0
        litActor(p, ix(c), (m) => cannon(m, c, recoil(t) + buzz, t), { level: (x, y) => w * 2.2 * clamp(1 - Math.hypot(x - 48, y - BY) / 34) })
      },
    },
    {
      name: 'Crew',
      note: 'Two people show the scale. They brace before the shot, not after it.',
      draw: (p, f) => {
        const { c, t } = f
        const brace = t >= INHALE - 4 && t < STOP + 6
        const flap = half(t) > 1 ? t % 2 : wave(f, 5) > 0 ? 1 : 0
        for (const [x, y] of [[1, 48], [40, 48]]) {
          const rows = figure.map((r, j) => (flap && j > 3 && j < 7 ? 'r' + r.slice(1) : j === 7 && flap ? 'rr' + r.slice(2) : r))
          p.sprite(brace ? rows.slice(1) : rows, { k: c.ink, r: c.cloak }, x - (brace ? 1 : 0), y + (brace ? 1 : 0))
          if (power(t) > 0.3) p.line(x + 3 - (brace ? 1 : 0), y, x + 4 - (brace ? 1 : 0), y + 1, c.e2)
        }
      },
    },
    {
      name: 'Lens',
      note: 'Streaks run into the lens, the orb swells, then goes small and quiet for four ticks.',
      draw: (p, { c, t }) => {
        const x = MUZ + 1 + recoil(t)
        const w = power(t)
        const idle = 1.6
        const r = t >= FIRE && t < STOP ? 9 + (t % 4 < 2 ? 1 : 0) : t >= INHALE && t < FIRE ? 2 : idle + w * 11
        if (t >= CHARGE && t < INHALE)
          for (let i = 0; i < 30; i++) {
            const u = span(t, CHARGE + hash(i, 91) * 30, 10)
            if (u < 0) continue
            const a = (hash(i, 92) - 0.5) * 3.4
            const d = 34 * (1 - easeIn(u)) + 3
            const l = 2 + u * 4
            p.line(x + Math.cos(a) * d, BY + Math.sin(a) * d * 0.8, x + Math.cos(a) * (d + l), BY + Math.sin(a) * (d + l) * 0.8, u > 0.5 ? c.e3 : c.e1)
          }
        if (r > 2.5) p.dither(x - 26, BY - 26, 52, 52, c.e0, (a, b) => 0.85 - Math.hypot(a - x, b - BY) / (r * 2))
        p.disc(x, BY, r, c.e1)
        p.disc(x, BY, r * 0.8, c.e2)
        p.disc(x, BY, r * 0.6, c.e3)
        p.disc(x, BY, r * 0.4, c.e4)
        if (r > 6) {
          const l = t >= FIRE && t < FIRE + 3 ? 26 : r * 1.9
          p.line(x, BY - l, x, BY + l, c.e3) // lens flare: a thin cross
          p.line(x, BY - l * 0.6, x, BY + l * 0.6, c.e4)
          p.line(x - r * 1.5, BY, x + 4, BY, c.e4)
        }
        const a = t - FIRE
        if (a >= 0 && a < 8) shock(p, x + 6 + a, BY, 3 + a * 1.1, 10 + easeOut(a / 8) * 22, 1.6, a < 4 ? c.e3 : c.e1)
      },
    },
  ],
} satisfies SceneDef
