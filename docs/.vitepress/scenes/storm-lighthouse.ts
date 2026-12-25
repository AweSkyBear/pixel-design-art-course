// A storm at a lighthouse: rain in three depths, a sweeping beam, breaking waves and lightning that relights everything.
import { clamp, cycle, easeOut, hash, hex, noise, wave, type Frame, type Painter, type Pal, type SceneDef } from './_painter.ts'
import { glow } from './_living.ts'

const W = 160
const H = 90
const SEA = 56
const LAMP = { x: 119, y: 19 }

const palettes: Record<string, Pal> = {
  Storm: {
    sky0: '#101a2d', sky1: '#1a2941', sky2: '#294057', sky3: '#4a6b78',
    cloud0: '#0d1424', cloud1: '#17223a', cloud2: '#243550',
    beam0: '#45606f', beam1: '#8aa39d', beam2: '#e4e6b4', lamp: '#fff8d2', lampD: '#ffc65c',
    sea0: '#0c1b2c', sea1: '#143149', sea2: '#22506a', sea3: '#4a8593', foamD: '#7fabb5', foam: '#b7d3d6', foamL: '#f1f8f4',
    ink: '#070a13', rock1: '#161b2c', rock2: '#2a3148', rock3: '#4e5a74',
    white0: '#474e68', white1: '#8089a0', white2: '#c0c8d0', red0: '#4a2036', red1: '#8c3341', red2: '#c4534a',
    rain0: '#33475e', rain1: '#5d7890', rain2: '#a3bccb',
    fl0: '#2b2c5e', fl1: '#5f64a8', fl2: '#a9aee6', fl3: '#f7f4ff',
  },
  Squall: {
    sky0: '#1c1b2e', sky1: '#342a44', sky2: '#5c3f56', sky3: '#a8665c',
    cloud0: '#151424', cloud1: '#261f36', cloud2: '#43304c',
    beam0: '#7a5a68', beam1: '#c49a80', beam2: '#ffe2a0', lamp: '#fff8d2', lampD: '#ffb04a',
    sea0: '#161a2c', sea1: '#232c46', sea2: '#40435f', sea3: '#7c6c7c', foamD: '#a08e94', foam: '#d8bcae', foamL: '#fff0d8',
    ink: '#0a0912', rock1: '#1e1a2b', rock2: '#3a2f44', rock3: '#6e5262',
    white0: '#55495f', white1: '#98828a', white2: '#dcc4b0', red0: '#4a1f33', red1: '#8e303c', red2: '#cf5140',
    rain0: '#4a3f55', rain1: '#7b6a7c', rain2: '#c4acae',
    fl0: '#38305e', fl1: '#7a62a0', fl2: '#d0a8d0', fl3: '#fff6ee',
  },
}

/** Lightning score: [start tick, length, level]. 3 = flash, 2 and 1 = afterglow. */
const STRIKE = 40
const score: [number, number, number][] = [
  [STRIKE, 2, 3], [STRIKE + 2, 2, 1], [STRIKE + 4, 3, 3], [STRIKE + 7, 5, 2], [STRIKE + 12, 9, 1], [136, 2, 2], [138, 6, 1],
]
const level = (f: Frame) => score.find(([s, n]) => f.t >= s && f.t < s + n)?.[2] ?? 0

/** The same roles, relit. The picture stays, only the colors answer the lightning. */
function lit(f: Frame): Pal {
  const c = f.c
  const l = level(f)
  if (l === 3)
    return {
      ...c, sky0: c.fl0, sky1: c.fl1, sky2: c.fl2, sky3: c.fl3, cloud0: c.sky0, cloud1: c.fl0, cloud2: c.fl1,
      sea0: c.cloud0, sea1: c.fl0, sea2: c.fl1, sea3: c.fl2, foamD: c.fl2, foam: c.fl3, foamL: c.fl3,
      rock1: c.ink, rock2: c.cloud0, rock3: c.fl3, white0: c.cloud1, white1: c.fl2, white2: c.fl3, red0: c.ink, red1: c.red0, red2: c.fl2,
      rain0: c.fl2, rain1: c.fl3, rain2: c.fl3,
    }
  if (l === 2)
    return {
      ...c, sky0: c.sky1, sky1: c.fl0, sky2: c.fl1, sky3: c.fl2, cloud1: c.cloud2, cloud2: c.fl0,
      sea2: c.fl0, sea3: c.fl1, foamD: c.fl1, foam: c.fl2, rock3: c.fl2, white1: c.white2, white2: c.fl2, rain0: c.fl1, rain1: c.fl2,
    }
  if (l === 1) return { ...c, sky1: c.sky2, sky2: c.fl0, sky3: c.fl1, cloud2: c.sky2, sea3: c.fl1, rock3: c.fl1 }
  return c
}

/** Lower edge of a cloud deck: rounded bulges that hang down. Whole cycles across W, so it can drift and wrap. */
const deck = (x: number, base: number, k: number, amp: number) =>
  base + Math.abs(Math.sin((x * Math.PI * k) / W)) * amp + Math.abs(Math.sin((x * Math.PI * (k * 2 + 1)) / W + 1)) * amp * 0.6 + Math.sin((x * Math.PI * 4) / W) * amp * 0.5

// far to near: rest height, amplitude, wavelength, crests per loop, colors
const swells: [number, number, number, number, string, string][] = [
  [58, 2, 26, 4, 'sea2', 'sea3'], [64, 4, 41, 4, 'sea1', 'sea3'], [72, 6, 60, 3, 'sea2', 'foamD'], [81, 7, 76, 3, 'sea1', 'foam'], [90, 7, 98, 3, 'sea0', 'foamD'],
]
const HIT = 10 // tick when the third swell reaches the rock; repeats every 64
function swell(p: Painter, f: Frame, c: Pal, i: number) {
  const [y0, amp, len, n, body, crest] = swells[i]
  const height = (x: number) => {
    const s = 0.5 + 0.5 * Math.cos((((x - 88) / len - ((f.t - HIT) / f.loop) * n) * 1 + i * 0.4 - (i === 2 ? 0.8 : 0)) * Math.PI * 2)
    return y0 - amp * s * s * s - noise(x * 0.13 + i * 9, i) * 1.4
  }
  for (let x = 0; x < W; x++) {
    const y = Math.round(height(x))
    p.rect(x, y, 1, H - y, c[body])
    const s = (y0 - y) / amp
    if (s > 0.28) p.px(x, y, c[crest])
    if (s > 0.62) p.rect(x, y, 1, 1 + Math.round(s * (i > 1 ? 1.6 : 0.6)), c[crest])
    // foam streaks sliding down the back of the wave
    if (i > 0 && s > 0.12 && s < 0.6 && noise(x * 0.35, i + 30) > 0.62) p.rect(x, y + 3 + Math.floor(hash(Math.floor(x / 7), i) * 4), 1, 1, c[i > 2 ? 'foamD' : 'sea3'])
  }
}

const ship = [
  '......k.......',
  '.....skk......',
  '....sskkk.....',
  '...ssskkkk....',
  '......k.......',
  'kk....k.....kk',
  '.kkkkkkkkkkkk.',
  '.kkykkkkykkk..',
  '..kkkkkkkkk...',
]

function cliff(p: Painter, c: Pal) {
  p.poly([[96, 52], [101, 49], [W + 2, 47], [W + 2, H + 2], [82, H + 2], [84, 80], [88, 74], [89, 66], [93, 60]], c.rock1)
  // facets that face the open sea
  p.poly([[96, 52], [101, 50], [105, 58], [100, 68], [93, 61]], c.rock2)
  p.poly([[89, 66], [93, 61], [99, 68], [96, 77], [88, 75]], c.rock2)
  p.poly([[112, 55], [119, 53], [124, 63], [116, 72], [109, 66]], c.rock2)
  p.poly([[84, 80], [88, 76], [97, 79], [103, 92], [82, 92]], c.rock2)
  p.poly([[132, 56], [141, 53], [147, 65], [138, 74], [130, 67]], c.rock2)
  p.poly([[116, 75], [126, 71], [133, 81], [126, 92], [112, 92]], c.rock2)
  for (const [a, b, d, e] of [[96, 52, 93, 60], [93, 60, 89, 66], [89, 66, 88, 74], [88, 74, 84, 80], [112, 55, 109, 66], [116, 75, 113, 88], [132, 56, 130, 66]]) p.line(a, b, d, e, c.rock3)
  p.poly([[101, 48], [W + 2, 46], [W + 2, 50], [128, 51], [97, 52]], c.rock2)
  p.line(97, 51, 104, 48, c.rock3)
  p.line(104, 48, W, 46, c.rock3)
}

function tower(p: Painter, c: Pal) {
  const { x } = LAMP
  const top = 26
  const base = 49
  for (let y = top; y <= base; y++) {
    const half = 4 + ((y - top) / (base - top)) * 2.6
    const l = Math.round(x - half)
    const r = Math.round(x + half)
    const red = Math.floor((y - top) / 6) % 2 === 1
    for (let a = l; a <= r; a++) {
      const u = (a - l) / (r - l)
      p.px(a, y, u < 0.3 ? (red ? c.red2 : c.white2) : u < 0.66 ? (red ? c.red1 : c.white1) : red ? c.red0 : c.white0)
    }
  }
  p.rect(x - 1, 34, 2, 3, c.ink)
  p.rect(x - 1, 44, 3, 6, c.ink)
  // gallery
  p.rect(x - 7, 24, 15, 2, c.ink)
  p.rect(x - 7, 24, 5, 1, c.white1)
  for (let a = -7; a <= 7; a += 2) p.px(x + a, 22, c.ink)
  p.rect(x - 7, 21, 15, 1, c.ink)
  // lantern room and dome
  p.rect(x - 4, 15, 9, 9, c.ink)
  p.rect(x - 3, 16, 7, 7, c.lampD)
  p.sprite(['....k....', '....k....', '..trrrk..', '.trrrrrk.', 'kkkkkkkkk'], { k: c.ink, r: c.red0, t: c.red2 }, x - 4, 10)
}

const cottage = [
  '..........kk.....',
  '....rrrrrrkkrr...',
  '...rrrrrrrrrrrr..',
  '..rrrrrrrrrrrrrr.',
  '.hhhhhhhhhhhhhhhh',
  '..mwwwwwwwwwwww..',
  '..mwyykwwwyykww..',
  '..mwyykwwwyykww..',
  '..mwwwwwwwwwwww..',
]

/** One depth layer of rain. spans = screen heights fallen per loop, so every drop is back where it began. */
function rain(p: Painter, f: Frame, n: number, len: number, spans: number, slant: number, color: string, bright: string, salt: number) {
  const beam = [hex(f.c.beam0), hex(f.c.beam1), hex(f.c.beam2)]
  const span = H + 20
  for (let i = 0; i < n; i++) {
    const y = ((hash(i, salt) + cycle(f, spans)) % 1) * span - 10
    const x = ((hash(i, salt + 1) * 220 + hash(Math.floor(hash(i, salt) + (f.t / f.loop) * spans) % spans, salt + i) * 60) % 220) - 50 + y * slant
    for (let k = 0; k < len; k++) {
      const a = x - k * slant
      p.px(a, y - k, beam.includes(p.get(a, y - k)) ? bright : color)
    }
  }
}
const flat = (n: number) => (x: number) => n - (x - 104) * 0.036

export default {
  title: 'Storm at the lighthouse',
  w: W,
  h: H,
  fps: 12,
  loop: 192,
  poster: 20,
  palettes,
  layers: [
    {
      name: 'Sky',
      note: 'Brightest at the horizon, so the sea and the ship read as dark shapes in front of it.',
      draw: (p, f) => {
        const c = lit(f)
        p.gradient(0, SEA + 4, [c.sky0, c.sky1, c.sky2, c.sky3], 0.35)
      },
    },
    {
      name: 'Clouds',
      note: 'Three decks drift at one, one and two screen widths per loop. The lowest is the darkest.',
      draw: (p, f) => {
        const c = lit(f)
        const d = (base: number, k: number, amp: number, trips: number, off: number, col: string) => {
          for (let x = 0; x < W; x++) p.rect(x, 0, 1, Math.round(deck(x + off - cycle(f, trips) * W, base, k, amp)), col)
        }
        d(21, 5, 7, 1, 20, c.cloud2)
        d(13, 4, 7, 1, 75, c.cloud1)
        d(3, 3, 7, 2, 0, c.cloud0)
      },
    },
    {
      name: 'Lightning',
      note: 'The bolt is drawn for 5 ticks only: 2 on, 2 off, 3 on. The relit scene does the rest.',
      draw: (p, f) => {
        if (level(f) !== 3) return
        const c = f.c
        let x = 40
        let y = 8
        const bolt = (x0: number, y0: number, dirs: number[], w: number) => {
          let a = x0
          let b = y0
          for (const d of dirs) {
            const h = 3 + Math.abs(d % 3)
            for (let k = 0; k < w; k++) p.line(a + k, b, a + d + k, b + h, k ? c.fl2 : c.fl3)
            a += d
            b += h
            if (b > SEA) break
          }
          return [a, b]
        }
        glow(p, x + 2, 20, 26, c.fl2, 0.6)
        ;[x, y] = bolt(x, y, [3, -2, 5, 4], 2)
        bolt(x, y, [-5, 2, -4, -3, 1, -2], 1)
        bolt(x, y, [2, -3, 4, 1, -2, 3, 1, -1, 2, 1], 2)
      },
    },
    {
      name: 'Beam',
      note: 'One turn takes 96 ticks. It is long when it points sideways and vanishes when it points at or away from you.',
      draw: (p, f) => {
        if (level(f) === 3) return
        const a = (f.t / 96) * Math.PI * 2 + 0.5
        const side = Math.cos(a)
        const dir = side < 0 ? -1 : 1
        const len = 150 * Math.pow(Math.abs(side), 0.7)
        const wide = 0.07 + 0.16 * (1 - Math.abs(side))
        const c = f.c
        for (let d = 4; d < len; d++) {
          const x = LAMP.x + d * dir
          const half = 1.2 + d * wide
          for (let y = Math.floor(LAMP.y - half); y <= LAMP.y + half; y++) {
            const e = Math.abs(y + 0.5 - LAMP.y) / half
            const col = e < 0.75 * (1 - d / 46) ? c.beam2 : e < 0.85 * (1 - d / (len * 0.8)) ? c.beam1 : c.beam0
            // the beam thins out over its last 60 %, edges first, so it has no hard end
            const keep = 1 - (d / len - 0.4 + e * 0.25) / 0.6
            if (keep >= 1) p.px(x, y, col)
            else p.dither(x, y, 1, 1, col, keep)
          }
        }
      },
    },
    {
      name: 'Far rain',
      note: 'Depth 1: 2 px strokes, barely lighter than the sky, dense and slow. They flare up inside the beam.',
      draw: (p, f) => rain(p, f, 260, 2, 6, 0.4, lit(f).rain0, f.c.lamp, 10),
    },
    {
      name: 'Far sea',
      note: 'Two low swells. Crests pass every 48 ticks.',
      draw: (p, f) => {
        const c = lit(f)
        swell(p, f, c, 0)
        // the ship climbs and pitches with the swell under it
        const pitch = wave(f, 4, 0.1) * 0.22
        const y = 49 - wave(f, 4, -0.15) * 1.8
        ship.forEach((row, j) =>
          [...row].forEach((ch, i) => {
            if (ch !== '.') p.px(33 + i + (j - 6) * -pitch * 1.4, y + j + (i - 7) * pitch, ch === 'y' ? c.lampD : ch === 's' ? c.white0 : c.ink)
          }),
        )
        swell(p, f, c, 1)
      },
    },
    {
      name: 'Cliff',
      note: 'Dark facets with a thin lit edge on the sea side, where both the sky glow and the lightning come from.',
      draw: (p, f) => cliff(p, lit(f)),
    },
    {
      name: 'Lighthouse',
      note: 'Focal point. When the beam faces you (once per turn) the lens flares.',
      draw: (p, f) => {
        const c = lit(f)
        p.sprite(cottage, { k: c.ink, r: c.rock1, h: c.rock3, m: c.white1, w: c.white0, y: c.lampD }, 129, 39)
        for (let i = 0; i < 6; i++) p.rect(147 + i * 3, 44, 1, 3, c.ink)
        p.rect(146, 45, 14, 1, c.ink)
        tower(p, c)
        const toward = Math.sin((f.t / 96) * Math.PI * 2 + 0.5)
        const { x, y } = LAMP
        p.rect(x - 1, y - 2, 3, 5, f.c.lamp)
        p.rect(x - 2, y - 1, 5, 3, f.c.lamp)
        if (toward > 0.8) {
          const r = toward > 0.95 ? 1 : 0
          glow(p, x, y, 13 + r * 4, f.c.beam2, 0.7)
          p.disc(x, y, 4 + r, f.c.lamp)
          p.rect(x - 11 - r * 5, y, 23 + r * 10, 1, f.c.lamp)
          p.rect(x, y - 6 - r * 3, 1, 13 + r * 6, f.c.lamp)
        }
      },
    },
    {
      name: 'Mid rain',
      note: 'Depth 2: 4 px strokes, one step brighter, faster and at the same angle.',
      draw: (p, f) => {
        const c = lit(f)
        rain(p, f, 90, 4, 10, 0.4, c.rain1, f.c.lamp, 20)
      },
    },
    {
      name: 'Splashes',
      note: 'Three drawings of 2 ticks each, only on surfaces that face up.',
      draw: (p, f) => {
        const c = lit(f)
        const top = flat(48)
        for (let i = 0; i < 26; i++) {
          const u = (f.t + Math.floor(hash(i, 51) * 24)) % 24
          if (u >= 6) continue
          const spot = Math.floor((f.t + Math.floor(hash(i, 51) * 24)) / 24) % 8
          const roof = i % 4 === 0
          const x = roof ? 131 + hash(i * 9 + spot, 52) * 13 : 101 + hash(i * 9 + spot, 52) * 58
          if (!roof && x > 111 && x < 146) continue
          const y = roof ? 39 : top(x)
          if (u < 2) p.px(x, y, c.rain2)
          else if (u < 4) {
            p.px(x - 1, y - 1, c.rain2)
            p.px(x + 1, y - 1, c.rain2)
          } else {
            p.px(x - 2, y - 1, c.rain1)
            p.px(x + 2, y - 1, c.rain1)
          }
        }
      },
    },
    {
      name: 'Near sea',
      note: 'Three taller swells, 64 ticks from crest to crest. Dark bodies, bright tops.',
      draw: (p, f) => {
        const c = lit(f)
        swell(p, f, c, 2)
        // rock foot in front of the third swell
        p.poly([[86, 80], [90, 72], [98, 70], [108, 76], [122, 74], [134, 82], [W + 2, 80], [W + 2, 92], [84, 92]], c.rock1)
        p.poly([[90, 72], [98, 70], [102, 78], [94, 84], [87, 81]], c.rock2)
        p.line(90, 72, 86, 80, c.rock3)
        p.line(90, 72, 98, 70, c.rock3)
        p.line(108, 76, 122, 74, c.rock3)
        // water running back off the rock after each hit
        const age = (((f.t - HIT) % 64) + 64) % 64
        for (let i = 0; i < 9; i++) {
          const from = 14 + i * 2
          if (age < from || age > from + 26) continue
          const x = 90 + i * 2.2
          const y0 = 71 + hash(i, 61) * 4
          const run = Math.min(12, (age - from) * 0.8)
          const cut = Math.max(0, age - from - 12) * 0.85
          for (let k = cut; k < run; k++) p.px(x - k * 0.2, y0 + k, i % 3 ? c.foamD : c.foam)
        }
      },
    },
    {
      name: 'Breaker',
      note: 'Every 64 ticks: up in about 12 ticks, in pieces after 26, gone after 40. Fast up and slow down gives it weight.',
      draw: (p, f) => {
        const c = lit(f)
        const age = (((f.t - HIT) % 64) + 64) % 64
        for (const pass of [0, 1, 2])
          for (let i = 0; i < 64; i++) {
            const t = age - hash(i, 71) * 6
            const life = 26 + hash(i, 72) * 14
            if (t < 0 || t > life) continue
            const vy = 1 + hash(i, 73) ** 1.5 * 3.4
            const vx = (hash(i, 74) - 0.66) * 1.5
            const x = 88 + (hash(i, 75) - 0.4) * 10 + vx * t
            const y = 77 - vy * t * (1 - t / 60) + 0.075 * t * t
            if (y > 88) continue
            const r = (1 - t / life) * (1.1 + hash(i, 76) * 3.2 * (1 - hash(i, 73) * 0.6)) * easeOut(clamp(t / 4))
            if (pass === 0) p.disc(x + 0.6, y + 0.8, r, c.foamD)
            else if (pass === 1) p.disc(x, y, r - 0.7, c.foam)
            else if (r > 2) p.disc(x - 0.8, y - 0.9, r - 2, c.foamL)
            else if (r <= 1) p.px(x, y, c.foam)
          }
        swell(p, f, c, 3)
        swell(p, f, c, 4)
      },
    },
    {
      name: 'Near rain',
      note: 'Depth 3: only 16 strokes of 9 px, the fastest. More would hide the picture.',
      draw: (p, f) => rain(p, f, 16, 9, 16, 0.4, lit(f).rain2, f.c.lamp, 30),
    },
  ],
} satisfies SceneDef
