// Module 19 reference diorama: a floating island with an observatory, a blossom tree and a rare visitor.
import { clamp, cycle, easeInOut, hash, noise, wave, type Frame, type Painter, type Pal, type SceneDef } from './_painter.ts'

const W = 160
const H = 100
const MOON = { x: 116, y: 30, r: 17 }
const TOP = 58 // grass line of the island

const palettes: Record<string, Pal> = {
  Moonlit: {
    sky0: '#0f1030', sky1: '#1b1d4a', sky2: '#33306b', sky3: '#5a4585', sky4: '#9a6399',
    star: '#cfd3f2', starD: '#7376b0', moon: '#fff4d6', moonD: '#f0d8b0', halo: '#6f5796',
    whale: '#3e3a78', whaleL: '#7566a8', cloud0: '#4a3d7c', cloud1: '#75599a', cloud2: '#b483ae', cloud3: '#e9bcc4',
    rockD: '#211b3a', rockM: '#3b3059', rockL: '#66517d', rockH: '#a98fa6', soil: '#4c3047',
    grassD: '#1f4a4f', grassM: '#357863', grassL: '#7cb57a', trunk: '#38213a', trunkL: '#7c4f5e',
    leafD: '#6e2f63', leafM: '#b14a78', leafL: '#e77f92', leafH: '#ffc2b5',
    wall: '#5a4a72', wallL: '#a58fa8', wallD: '#352a4e', dome: '#2e5a78', domeL: '#68a9b5', domeD: '#1d3654',
    ink: '#120e24', lamp: '#ffd97a', lampD: '#f09a55', fall: '#a9d6e2', fallD: '#5d8fb4', skin: '#f0b48c', scarf: '#e5484d',
  },
  Sunrise: {
    sky0: '#4b6cab', sky1: '#7c94c9', sky2: '#b7aed0', sky3: '#f0bfb4', sky4: '#ffdf9f',
    star: '#b7aed0', starD: '#8fa0cf', moon: '#fffbe6', moonD: '#fff0bf', halo: '#ffe9b8',
    whale: '#7f8fbe', whaleL: '#b6bbd8', cloud0: '#c9a9c0', cloud1: '#ecc3bd', cloud2: '#fbe0cb', cloud3: '#fff8e8',
    rockD: '#4a3f5c', rockM: '#77647a', rockL: '#ad8f8f', rockH: '#e8c9a6', soil: '#7a4f4a',
    grassD: '#38785a', grassM: '#66a65a', grassL: '#c3d86b', trunk: '#5f3b42', trunkL: '#b17a5f',
    leafD: '#b0527e', leafM: '#e5809a', leafL: '#ffb3b0', leafH: '#ffe3d2',
    wall: '#a4899a', wallL: '#f2d9bd', wallD: '#6b5872', dome: '#3f8197', domeL: '#9fd6cc', domeD: '#2f5a78',
    ink: '#2f2740', lamp: '#fff0a8', lampD: '#f7b56b', fall: '#e8fbf4', fallD: '#8fc7dc', skin: '#f0b48c', scarf: '#d63c4a',
  },
}

const observatory = [
  '...............LL.........',
  '..............LLLt........',
  '.............LLLt.........',
  '............LLLt..........',
  '......DDdddkLLtdl.........',
  '....DDDddddkkkkdddl.......',
  '...DDDDddddkkkkddddl......',
  '..DDDDDddddkkkkdddddl.....',
  '..DDDDDddddkkkkdddddl.....',
  '.DDDDDDdddddkkddddddll....',
  '.DDDDDDdddddddddddddll....',
  '.tLLLLLLLLLLLLLLLLLLLL....',
  '..WWWwwwwwwwwwwwwwwwL.....',
  '..WWwwwwwwwwwwwwwwwwL.....',
  '..WWkkkwwwwwwwwwkkkwL.....',
  '..WWkykwwwkkkkwwkykwL.....',
  '..WWkykwwkyyyykwkykwL.....',
  '..WWkokwwkyyyykwkokwL.....',
  '..WWkkkwwkyoyykwkkkwL.....',
  '..WWwwwwwkyyyykwwwwwL.....',
  '..WWWwwwwkooookwwwwwL.....',
  '..WWWWwwwkooookwwwwwL.....',
]
const angler = [
  '...hhh...',
  '..hhhhh..',
  '..hhss...',
  '...sss...',
  '..bbbb...',
  '..bbbbsss',
  '..bbbb...',
  '..ppppp..',
  '.....pp..',
  '.....pp..',
  '.....kk..',
]
const whale = [
  // body; the tail is drawn separately so it can beat
  '............wwwwwwwww.........',
  '........wwwwwwwwwwwwwwww......',
  '.....wwwwwwwwwwwwwwwwwwwww....',
  '..wwwwwwwwwwwwwwwwwwwwwwwwww..',
  'wwwwwwwwwwwwwwwwwwwwwwwwkwwww.',
  '..wwwwwwwwwwwwwwwwwwwwwwwwwwww',
  '......wwwwwwwwwwwwllllllllllll',
  '..........wwwwllllwllwllwllll.',
  '..............wwllllllllll....',
  '...............www............',
  '.............wwww.............',
  '............www...............',
]

/** A bank of cumulus: overlapping round tops, lit from the moon side. */
function bank(p: Painter, f: Frame, base: number, size: number, trips: number, salt: number, c: [string, string, string]) {
  const span = 224
  const drift = cycle(f, trips) * span
  const puffs: [number, number, number][] = []
  for (let i = 0; i < 26; i++) {
    const x = ((i * (span / 26) + hash(i, salt) * 6 + drift) % span) - 32
    puffs.push([x, base + hash(i, salt + 1) * size * 0.9, size * (0.55 + hash(i, salt + 2) * 0.6)])
  }
  for (const [x, y, r] of puffs) p.ellipse(x, y, r * 1.35 + 1, r + 1, c[2])
  for (const [x, y, r] of puffs) p.ellipse(x - 1, y + 1.4, r * 1.35, r, c[1])
  for (const [x, y, r] of puffs) p.ellipse(x - r * 0.25, y + r * 0.5 + 1, r * 1.3, r * 0.9, c[0])
  p.rect(0, base + size * 0.9, W, H, c[0])
}

const bob = (f: Frame) => Math.round(wave(f, 2) * 1.2)

/** Depth of the rock under the island at column x. */
const depth = (x: number) => {
  const u = 1 - Math.abs((x - 78) / 45)
  return u <= 0 ? 0 : 3 + 27 * u ** 1.25 + (noise(x * 0.33, 4) - 0.4) * 11 * u ** 0.5
}

function rockCell(x: number, y: number) {
  // nearest jittered grid point = one flat facet of the rock
  const s = 6
  let best = 1e9
  let id = 0
  for (let j = -1; j <= 1; j++)
    for (let i = -1; i <= 1; i++) {
      const gx = Math.floor(x / s) + i
      const gy = Math.floor(y / s) + j
      const cx = (gx + 0.5 + (hash(gx * 57 + gy, 7) - 0.5) * 0.9) * s
      const cy = (gy + 0.5 + (hash(gx * 57 + gy, 8) - 0.5) * 0.9) * s
      const d = Math.abs(x - cx) * 1.5 + Math.abs(y - cy)
      if (d < best) {
        best = d
        id = gx * 57 + gy
      }
    }
  return hash(id, 9)
}
// The rock never changes, only bobs: work it out once.
const rock: { x: number; y: number; v: number }[] = []
for (let x = 30; x < 126; x++) {
  const d = depth(x)
  for (let y = 0; y < d; y++) rock.push({ x, y, v: rockCell(x, y) * 0.55 + (x - 40) / 170 - y / 90 + (d - y < 1.5 && x > 84 ? 0.4 : 0) })
}

// Canopy clusters: [dx, dy, radius]. Bigger shapes first, smaller ones break the outline.
const crown: [number, number, number][] = [
  [-13, 2, 7], [0, -3, 10], [12, 0, 8], [-7, -8, 7], [8, -9, 7.5], [-18, 6, 4.5], [18, 5, 5], [2, -13, 5],
]

export default {
  title: 'Sky observatory',
  w: W,
  h: H,
  fps: 12,
  loop: 192,
  poster: 60,
  palettes,
  layers: [
    {
      name: 'Sky',
      note: 'Dark at the top, warm at the horizon: the eye falls toward the island.',
      draw: (p, { c }) => p.gradient(0, 82, [c.sky0, c.sky1, c.sky2, c.sky3, c.sky4], 0.5),
    },
    {
      name: 'Stars',
      note: 'Fewer near the moon, because bright light hides them.',
      draw: (p, f) => {
        for (let i = 0; i < 60; i++) {
          const x = hash(i, 1) * W
          const y = hash(i, 2) * 50
          if (Math.hypot(x - MOON.x, y - MOON.y) < 32 || wave(f, 2 + (i % 5), hash(i, 3)) < -0.8) continue
          p.px(x, y, i % 4 ? f.c.starD : f.c.star)
          if (i % 19 === 0) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) p.px(x + a, y + b, f.c.starD)
        }
      },
    },
    {
      name: 'Moon',
      note: 'The light source sits behind the island, so everything gets a bright right edge.',
      draw: (p, { c }) => {
        p.dither(MOON.x - 34, 0, 68, 68, c.halo, (x, y) => 1.15 - Math.hypot(x - MOON.x, y - MOON.y) / 30)
        p.disc(MOON.x, MOON.y, MOON.r, c.moon)
        for (const [dx, dy, r] of [[-6, 5, 4.4], [5, -7, 3.2], [7, 7, 2.4], [-3, -9, 1.6], [-11, -3, 1.6]]) p.disc(MOON.x + dx, MOON.y + dy, r, c.moonD)
      },
    },
    {
      name: 'Sky whale',
      note: 'The rare event: it crosses once per loop, then the sky is empty again.',
      draw: (p, f) => {
        const u = (f.t / f.loop - 0.12) / 0.62
        if (u <= 0 || u >= 1) return
        const x = -46 + u * (W + 60)
        const y = 24 - Math.sin(u * Math.PI) * 9 + wave(f, 5) * 1.6
        p.sprite(whale, { w: f.c.whale, l: f.c.whaleL, k: f.c.ink }, x, y)
        const beat = wave(f, 5, 0.3) * 4 // the tail lags behind the body
        for (let i = 0; i < 11; i++) {
          const ty = y + 4 + (i / 10) ** 1.6 * beat
          p.rect(x + 1 - i, ty, 1, Math.max(1, 3 - i / 4), f.c.whale)
          if (i > 6) {
            p.px(x + 1 - i - (i - 6), ty - (i - 6), f.c.whale)
            p.px(x - i - (i - 6), ty - (i - 6), f.c.whale)
            p.px(x + 1 - i - (i - 6), ty + (i - 6), f.c.whale)
            p.px(x - i - (i - 6), ty + (i - 6), f.c.whale)
          }
        }
      },
    },
    {
      name: 'Far islets',
      note: 'Same shape language as the main island, smaller and paler.',
      draw: (p, f) => {
        for (const [x, y, w, k] of [[20, 50, 11, 0.2], [146, 62, 8, 0.6]]) {
          const yy = y + Math.round(wave(f, 2, k) * 1)
          for (let i = -w; i <= w; i++) {
            const d = (1 - Math.abs(i / w)) * w * 0.9 + noise(i * 0.6 + x, 5) * 3
            for (let j = 0; j < d; j++) p.px(x + i, yy + j, i > 1 && j < d * 0.6 ? f.c.cloud1 : f.c.cloud0)
            p.px(x + i, yy, f.c.grassD)
          }
          for (const [t, h] of [[-4, 5], [1, 7], [4, 4]]) for (let j = 0; j < h; j++) p.rect(x + t - Math.floor(j / 3), yy - h + j, 1 + 2 * Math.floor(j / 3), 1, f.c.grassD)
        }
      },
    },
    {
      name: 'Cloud sea',
      note: 'Two banks. The near one drifts twice as far in the same time.',
      draw: (p, f) => {
        bank(p, f, 78, 8, 1, 40, [f.c.cloud0, f.c.cloud1, f.c.cloud2])
      },
    },
    {
      name: 'Rock',
      note: 'Flat facets in four values. The moon side is light, the left side falls into shadow.',
      draw: (p, f) => {
        const y0 = TOP + bob(f)
        const { c } = f
        for (const { x, y, v } of rock) p.px(x, y0 + y, y < 2 ? c.soil : v > 0.82 ? c.rockH : v > 0.58 ? c.rockL : v > 0.33 ? c.rockM : c.rockD)
      },
    },
    {
      name: 'Waterfall',
      note: 'Streaks scroll down at one speed and thin out into mist before they reach the clouds.',
      draw: (p, f) => {
        const y0 = TOP + bob(f)
        for (let i = 0; i < 6; i++) {
          const x = 42 + i
          for (let y = 0; y < 36; y++) {
            const s = (y - Math.floor(f.t * 1.5) + Math.floor(hash(i, 70) * 12) + 1200) % 12
            const thin = y / 36
            if (thin > 0.45 && hash(i * 41 + ((y - Math.floor(f.t * 1.5) + 2400) % 48), 71) < (thin - 0.35) * 1.3) continue
            p.px(x + (y > 22 ? Math.round((i - 2.5) * (y - 22) * 0.05) : 0), y0 + y, s < 5 ? f.c.fall : f.c.fallD)
          }
        }
        for (let i = 0; i < 7; i++) {
          const u = cycle(f, 6, i / 7)
          p.dither(39 + hash(i, 72) * 8 - u * 5, y0 + 31 + u * 6, 7, 4, f.c.fall, (1 - u) * 0.6)
        }
        p.rect(42, y0 - 1, 9, 1, f.c.fall)
        p.rect(42, y0, 6, 1, f.c.fallD)
      },
    },
    {
      name: 'Grass',
      note: 'A soft overhang hides the hard line between soil and air.',
      draw: (p, f) => {
        const y0 = TOP + bob(f)
        const { c } = f
        for (let x = 34; x < 123; x++) {
          if (x > 41 && x < 48) continue
          const hang = 1 + Math.round(noise(x * 0.6, 12) * 3)
          const rise = Math.round(noise(x * 0.12, 13) * 2)
          for (let y = -rise; y < hang; y++) p.px(x, y0 + y, y === -rise ? c.grassL : y < 1 ? c.grassM : c.grassD)
          if (hash(x, 14) > 0.62) p.px(x + (wave(f, 4, -x * 0.02) > 0.3 ? 1 : 0), y0 - rise - 1, hash(x, 15) > 0.5 ? c.grassL : c.grassM)
        }
      },
    },
    {
      name: 'Observatory',
      note: 'Warm windows against a cool wall: the strongest color contrast in the picture.',
      draw: (p, f) => {
        const { c } = f
        const lit = wave(f, 7) + wave(f, 13, 0.2) > -1.6
        p.sprite(observatory, { d: c.dome, D: c.domeD, l: c.domeL, k: c.ink, L: c.wallL, t: c.wall, w: c.wall, W: c.wallD, y: lit ? c.lamp : c.lampD, o: c.lampD }, 87, TOP - 22 + bob(f))
        p.dither(92, TOP - 1 + bob(f), 14, 3, c.lampD, 0.4)
      },
    },
    {
      name: 'Tree',
      note: 'The crown is eight overlapping clusters in four values. Gusts pass through from left to right.',
      draw: (p, f) => {
        const { c } = f
        const y0 = TOP + bob(f)
        const bx = 66
        for (let i = 0; i < 24; i++) {
          const w = i > 20 ? 4 + (i - 20) * 2 : 3.4 + (i < 5 ? 1 : 0)
          const x = bx + Math.sin(i * 0.17 + 0.4) * 3
          p.rect(x - w / 2, y0 - 23 + i, w, 1, c.trunk)
          p.px(x + w / 2 - 0.6, y0 - 23 + i, c.trunkL)
        }
        p.line(bx, y0 - 17, bx - 11, y0 - 24, c.trunk)
        p.line(bx + 1, y0 - 18, bx + 13, y0 - 25, c.trunk)
        const at = (k: number, fn: (x: number, y: number, r: number) => void) =>
          crown.forEach(([dx, dy, r]) => {
            const sway = Math.round(wave(f, 3, -dx * 0.012) * (1 - dy * 0.05) * 0.8)
            fn(bx + dx + sway, y0 - 29 + dy, r - k)
          })
        const blob = (x: number, y: number, r: number, col: string, salt: number) => {
          for (let j = -Math.ceil(r); j <= r; j++)
            for (let i = -Math.ceil(r * 1.2); i <= r * 1.2; i++) {
              const a = Math.atan2(j, i)
              if (Math.hypot(i / 1.2, j) < r - noise(a * 3.4 + 20 + salt, salt) * 1.9 + 0.5) p.px(x + i, y + j, col)
            }
        }
        at(0, (x, y, r) => blob(x, y + 1, r, c.leafD, 1))
        at(1.4, (x, y, r) => blob(x + 1, y - 0.5, r, c.leafM, 2))
        at(0, (x, y, r) => r > 4 && blob(x + r * 0.36, y - r * 0.36, r * 0.55, c.leafL, 3))
        at(0, (x, y, r) => r > 6 && blob(x + r * 0.52, y - r * 0.52, r * 0.24, c.leafH, 4))
      },
    },
    {
      name: 'Lanterns',
      note: 'They hang from the branches, so they swing a little later than the leaves.',
      draw: (p, f) => {
        const y0 = TOP + bob(f)
        for (const [x, y, k] of [[53, -21, 0.1], [62, -17, 0.3], [79, -20, 0.55]]) {
          const s = Math.round(wave(f, 3, -k) * 1.3)
          p.line(x, y0 + y - 2, x + s, y0 + y + 2, f.c.ink)
          p.dither(x + s - 5, y0 + y - 1, 11, 11, f.c.lampD, (a, b) => 0.62 - Math.hypot(a - x - s, b - (y0 + y + 4)) / 9)
          p.rect(x + s - 1, y0 + y + 3, 3, 3, f.c.lamp)
          p.px(x + s, y0 + y + 2, f.c.lampD)
          p.px(x + s, y0 + y + 6, f.c.lampD)
        }
      },
    },
    {
      name: 'Angler',
      note: 'Someone lives here. Scarf, breathing and fishing line each move on their own beat.',
      draw: (p, f) => {
        const y0 = TOP + bob(f)
        const x = 113
        const breath = wave(f, 6) > 0.2 ? 1 : 0
        const c = f.c
        p.sprite(angler.slice(6), { b: c.domeD, p: c.wallD, k: c.ink }, x, y0 - 2)
        p.sprite(angler.slice(0, 6), { h: c.trunkL, s: c.skin, b: c.domeD }, x, y0 - 8 - breath)
        for (let i = 0; i < 9; i++) p.rect(x + 2 - i, y0 - 4 - breath + Math.round(wave(f, 8, -i * 0.09) * i * 0.24), 1, i < 7 ? 2 : 1, c.scarf)
        p.line(x + 8, y0 - 3 - breath, x + 19, y0 - 11, c.trunkL)
        const tug = f.t % 96 > 80 && f.t % 6 < 3 ? 1 : 0
        for (let i = 0; i < 34; i++) p.px(x + 19 + Math.sin((i / 34) * Math.PI) * wave(f, 2, 0.2) * 2, y0 - 11 + i + tug, i > 31 ? c.lamp : c.wallL)
      },
    },
    {
      name: 'Petals',
      note: 'Each petal falls on its own path and fades out before the loop restarts it.',
      draw: (p, f) => {
        for (let i = 0; i < 16; i++) {
          const u = cycle(f, 2, hash(i, 80))
          const x = 50 + hash(i, 81) * 34 + u * 46 + Math.sin(u * 16 + i) * 3
          const y = 26 + hash(i, 82) * 10 + easeInOut(clamp(u * 1.1)) * 52
          if (u < 0.92) p.px(x, y, i % 3 ? f.c.leafL : f.c.leafH)
          if (u < 0.92 && i % 4 === 0) p.px(x + 1, y, f.c.leafM)
        }
      },
    },
    {
      name: 'Near clouds',
      note: 'The lightest, fastest bank. It covers the tip of the rock and gives the island height.',
      draw: (p, f) => bank(p, f, 92, 9, 2, 60, [f.c.cloud1, f.c.cloud2, f.c.cloud3]),
    },
  ],
} satisfies SceneDef
