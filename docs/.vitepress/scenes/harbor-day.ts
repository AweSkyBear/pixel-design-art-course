// One whole day in a small harbor. 288 ticks = 24 hours, 12 ticks = 1 hour, tick 0 = 05:00.
// Every role has five key colors (night, dawn, day, sunset, dusk), all taken from one shared set of 41.
import { clamp, cycle, easeInOut, hash, hex, mix, noise, snap, wave, type Frame, type Painter, type Pal, type SceneDef } from './_painter.ts'
import { cumulus, glow } from './_living.ts'

const W = 160
const H = 90
const SEA = 56 // horizon
const QUAY = 74 // waterline at the quay
const EDGE = 92 // right end of the quay
const LIFT = 5 // hour at tick 0

const colors: Pal = {
  b0: '#0b1028', b1: '#151d42', b2: '#22305f', b3: '#34498a', b4: '#4f72b8', b5: '#6fa3dc', b6: '#9cceec', b7: '#cfeaf2',
  p0: '#1d1733', p1: '#33264c', p2: '#54396a', p3: '#80527f', p4: '#b0718f', p5: '#d99aa0',
  w0: '#5a2436', w1: '#8f3540', w2: '#c44f42', w3: '#ea7d46', w4: '#f8ac58', w5: '#ffd588', w6: '#fff2c4',
  g0: '#16303a', g1: '#25524c', g2: '#3f7c55', g3: '#72a75d', g4: '#aecb72',
  t0: '#123448', t1: '#1d5570', t2: '#2f7f98', t3: '#58b0b8', t4: '#9adbd0',
  n0: '#2b2a3f', n1: '#4a475c', n2: '#73708a', n3: '#a09cae', n4: '#cdc8cc', n5: '#f4f0e6',
  k0: '#3c2836', k1: '#67423f', k2: '#99674c', k3: '#cb9866',
}
const set = Object.values(colors)
const airy = Object.keys(colors).filter((k) => k[0] !== 'n' && k[0] !== 'k').map((k) => colors[k]) // no greys or browns in the sky and sea
const bridge = airy.filter((c) => !Object.keys(colors).some((k) => (k[0] === 'g' || k[0] === 't') && colors[k] === c)) // in-betweens pass through pink and blue, never green

// role: [night, dawn, day, sunset, dusk]
const roles: Record<string, [string, string, string, string, string]> = {
  skyA: ['b0', 'b3', 'b4', 'p2', 'b1'], skyB: ['b1', 'p4', 'b5', 'p4', 'p1'], skyC: ['b2', 'p5', 'b6', 'w3', 'p3'], skyD: ['b3', 'w5', 'b7', 'w5', 'w2'],
  cloudD: ['b1', 'p4', 'b6', 'p3', 'p1'], cloudL: ['b2', 'w6', 'n5', 'w4', 'p4'],
  farA: ['b1', 'p4', 't3', 'p3', 'p1'], farB: ['b0', 'p3', 'g2', 'p2', 'p0'], farL: ['b2', 'p5', 'g3', 'w3', 'p2'],
  creamL: ['b3', 'p5', 'n5', 'w5', 'p3'], creamD: ['b2', 'p4', 'n4', 'p5', 'p2'],
  coralL: ['p2', 'p4', 'w3', 'w3', 'w1'], coralD: ['p1', 'p3', 'w2', 'w2', 'w0'],
  blueL: ['b2', 'b4', 'b5', 'p4', 'p2'], blueD: ['b1', 'b3', 'b4', 'p3', 'p1'],
  sandL: ['b2', 'p5', 'w5', 'w4', 'p3'], sandD: ['b1', 'p4', 'k3', 'w3', 'p2'],
  roof: ['b0', 'p2', 'w1', 'w1', 'p0'], roofL: ['b2', 'p4', 'w2', 'w3', 'w0'],
  slate: ['b0', 'p2', 'n1', 'p2', 'p0'], slateL: ['b2', 'p4', 'n2', 'p4', 'p2'],
  wood: ['p0', 'k0', 'k1', 'k0', 'p0'], woodL: ['p1', 'k1', 'k2', 'k2', 'w0'], pane: ['b1', 'b3', 't1', 'p3', 'p1'],
  ground: ['b2', 'n2', 'n4', 'p5', 'p2'], shade: ['b1', 'n1', 'n3', 'p3', 'p1'], groundL: ['b3', 'p5', 'n5', 'w5', 'p3'],
  stone: ['b1', 'n1', 'n2', 'p3', 'p1'], stoneD: ['b0', 'n0', 'n1', 'p2', 'p0'],
  seaA: ['b2', 'p5', 't3', 'w4', 'p3'], seaB: ['b1', 'p3', 't2', 'p4', 'p2'], seaC: ['b0', 'b3', 't1', 'p2', 'p1'], glint: ['b4', 'w6', 'b7', 'w6', 'w3'],
  hull: ['p1', 'w0', 'w2', 'w1', 'w0'], white: ['b4', 'n4', 'n5', 'w5', 'p4'], ink: ['b0', 'p0', 'n0', 'p0', 'b0'],
  tree: ['b0', 'g0', 'g1', 'g0', 'p0'], treeL: ['b1', 'g1', 'g3', 'k2', 'g0'], fog: ['b3', 'n4', 'n5', 'w5', 'p4'],
}

const hourOf = (f: Frame) => (LIFT + ((f.t % f.loop) / f.loop) * 24) % 24
// hour → key palette. Two equal neighbors = a hold; everything else is an in-between.
const NIGHT = 0, DAWN = 1, DAY = 2, SUNSET = 3, DUSK = 4
const score: [number, number][] = [[0, NIGHT], [4.6, NIGHT], [6.6, DAWN], [9, DAY], [16, DAY], [18.4, SUNSET], [19.2, SUNSET], [20.4, DUSK], [22, NIGHT], [24, NIGHT]]
const memo = new Map<string, Pal>()
function light(f: Frame): Pal {
  const h = hourOf(f)
  const i = Math.max(0, score.findIndex((s) => s[0] > h) - 1)
  const [h0, a] = score[i]
  const [h1, b] = score[i + 1]
  const u = a === b ? 0 : Math.round(((h - h0) / (h1 - h0)) * 8) / 8 // eight in-between steps
  const key = `${a}${b}${u}`
  let out = memo.get(key)
  if (!out) {
    out = {}
    for (const r in roles) out[r] = snap(mix(hex(colors[roles[r][a]]), hex(colors[roles[r][b]]), u), !/^(sky|cloud|far|sea)/.test(r) ? set : u === 0 || u === 1 ? airy : bridge)
    memo.set(key, out)
  }
  return out
}

/** Sun: up at 6:00 behind the town on the left, down at 19:00 in the open sea on the right. */
const sun = (h: number) => {
  const u = (h - 6) / 13
  return { u, up: u > -0.04 && u < 1.04, x: 14 + u * 94, y: SEA + 3 - Math.sin(clamp(u) * Math.PI) * 48 + (u < 0 || u > 1 ? 4 : 0) }
}
const moon = (h: number) => {
  const u = ((h - 20 + 24) % 24) / 9
  return { up: u < 1, x: 26 + u * 82, y: SEA + 6 - Math.sin(u * Math.PI) * 46 }
}
/** Shadow vector on the paving for something 1 px tall: long and flat early and late, short at noon. */
function shadow(h: number) {
  const s = sun(h)
  if (s.u < 0.03 || s.u > 0.97) return null
  const alt = Math.sin(s.u * Math.PI)
  return { dx: clamp((0.5 - s.u) * 2.6 / (alt + 0.12), -2.2, 2.2), dy: 0.18 + alt * 0.12 }
}

interface Home { x: number; w: number; wall: number; roof: number; tone: string; top: string; shape: 'gable' | 'step' | 'hip' }
const BASE = 59
const homes: Home[] = [
  { x: -4, w: 19, wall: 24, roof: 10, tone: 'blue', top: 'slate', shape: 'gable' },
  { x: 15, w: 17, wall: 30, roof: 9, tone: 'cream', top: 'roof', shape: 'step' },
  { x: 32, w: 21, wall: 20, roof: 11, tone: 'coral', top: 'slate', shape: 'gable' },
  { x: 53, w: 16, wall: 27, roof: 7, tone: 'sand', top: 'roof', shape: 'hip' },
]
// x, y, w, h, on, off (hours). Each window has its own habits; that is what makes a town.
const panes: [number, number, number, number, number, number][] = [
  [1, 39, 3, 4, 19.6, 23.2], [8, 39, 3, 4, 20.7, 22.4], [1, 48, 3, 4, 18.9, 22.8], [5, 30, 3, 3, 21.2, 24.6],
  [18, 32, 3, 4, 20.2, 23.5], [26, 32, 3, 4, 21.4, 25.4], [18, 40, 3, 4, 19.3, 22.1], [26, 40, 3, 4, 20.5, 23], [18, 49, 4, 5, 18.6, 23.8],
  [36, 42, 4, 4, 19.1, 22.6], [45, 42, 4, 4, 28.4, 30.6], [40, 34, 4, 4, 19.9, 21.8], [35, 50, 5, 5, 18.7, 24.2],
  [56, 35, 3, 4, 20, 24.4], [63, 35, 3, 4, 19.4, 21.5], [56, 43, 3, 4, 20.9, 23.4], [63, 43, 3, 4, 28.8, 30.9], [62, 51, 4, 4, 18.8, 23.1],
]
const isOn = (h: number, on: number, off: number) => (h >= on && h < off) || (h + 24 >= on && h + 24 < off)

function drawHome(p: Painter, c: Pal, q: Home, u: number) {
  const eave = BASE - q.wall
  const lit = c[q.tone + 'L']
  const dim = c[q.tone + 'D']
  const top = c[q.top]
  const topL = c[q.top + 'L']
  const cx = q.x + (q.w - 1) / 2
  p.rect(q.x, eave, q.w, q.wall, lit)
  for (let r = 0; r < q.roof; r++) {
    const y = eave - 1 - r
    const v = 1 - r / q.roof
    if (q.shape === 'step') {
      const half = Math.ceil((v * q.w) / 2 / 2.4) * 2.4
      p.rect(Math.round(cx - half), y, Math.round(half * 2) + 1, 1, lit)
      if (r % 3 === 2 || r === q.roof - 1) p.rect(Math.round(cx - half), y, Math.round(half * 2) + 1, 1, topL)
    } else if (q.shape === 'gable') {
      const half = v * (q.w / 2)
      p.rect(Math.round(cx - half), y, Math.round(half * 2) + 1, 1, lit)
      p.rect(Math.round(cx - half) - 1, y, 3, 1, u < 0.5 ? topL : top)
      p.rect(Math.round(cx + half) - 1, y, 3, 1, u < 0.5 ? top : topL)
    } else {
      p.rect(Math.round(q.x - 1 + r * 0.6), y, Math.round(q.w + 2 - r * 1.2), 1, r === q.roof - 1 ? topL : top)
      if (r % 2 === 0) for (let k = 2; k < q.w - 2; k += 3) p.px(q.x + k + (r % 4 ? 1 : 0), y, topL)
    }
  }
  // the wall side that turns away from the sun
  const away = u < 0.5 ? q.x + q.w - 4 : q.x
  p.rect(away, eave, 4, q.wall, dim)
  p.rect(q.x, eave, q.w, 1, dim)
  p.rect(q.x, BASE - 2, q.w, 2, c.stone)
}

function lampPost(p: Painter, c: Pal, x: number, y: number, on: boolean) {
  p.rect(x, y - 13, 1, 13, c.ink)
  p.rect(x - 1, y - 1, 3, 1, c.ink)
  p.rect(x - 1, y - 17, 3, 1, c.ink)
  p.rect(x - 1, y - 16, 3, 3, on ? colors.w6 : c.pane)
  if (on) p.px(x, y - 13, colors.w4)
}
const lamps: [number, number, number, number][] = [[31, 64, 19.5, 29.6], [54, 64, 19.7, 29.8], [78, 64, 19.9, 30]] // x, y, on, off

const boat = [
  '.......k.......',
  '......kk.......',
  '......kww......',
  '......kwww.....',
  '..rrr.kwwww....',
  '..ryr.kwwwww...',
  '..rrr.k........',
  'hhhhhhhhhhhhhhh',
  '.HHHHHHHHHHHHH.',
  '..HHHHHHHHHHH..',
]
const boatX = (h: number) => (h < 6.6 || h > 19 ? 99 : h < 9.6 ? 99 + easeInOut((h - 6.6) / 3) * 76 : h < 16 ? 176 : 175 - easeInOut((h - 16) / 3) * 76)

export default {
  title: 'One day in the harbor',
  w: W,
  h: H,
  fps: 12,
  loop: 288,
  poster: 166,
  palettes: { 'Full day': colors },
  layers: [
    {
      name: 'Sky',
      note: 'Four roles, five key palettes. The gradient never changes shape, only its colors do.',
      draw: (p, f) => {
        const c = light(f)
        p.gradient(0, SEA + 2, [c.skyA, c.skyB, c.skyC, c.skyD], 0.3)
        p.rect(0, SEA, W, 6, c.seaA) // open water behind the quay
      },
    },
    {
      name: 'Stars',
      note: 'They come out one by one after 20:00 and fade the same way before dawn.',
      draw: (p, f) => {
        const h = hourOf(f)
        const dark = h > 12 ? clamp((h - 19.8) / 2) : clamp((5.8 - h) / 1.2)
        for (let i = 0; i < 44; i++) {
          if (hash(i, 6) > dark || wave(f, 9 + (i % 5), hash(i, 5)) < -0.8) continue
          p.px(hash(i, 1) * W, hash(i, 2) ** 1.4 * 40, i % 4 ? colors.b5 : colors.w6)
        }
      },
    },
    {
      name: 'Sun and moon',
      note: 'Both rise behind the town and set in the sea. The sun is up for 13 hours, the moon for 9.',
      draw: (p, f) => {
        const h = hourOf(f)
        const s = sun(h)
        const c = light(f)
        if (s.up) {
          const low = Math.abs(s.u - 0.5) * 2
          glow(p, s.x, s.y, 13 + low * 11, c.skyD, 1)
          p.disc(s.x, s.y, 4.4 + low * 1.2, low > 0.75 ? colors.w5 : colors.w6)
        }
        const m = moon(h)
        if (m.up) {
          p.disc(m.x, m.y, 4.2, colors.w6)
          p.px(m.x - 1, m.y - 1, colors.n4)
          p.px(m.x + 1, m.y + 1, colors.n4)
          p.px(m.x + 2, m.y, colors.n4)
        }
      },
    },
    {
      name: 'Clouds',
      note: 'One trip per day. At sunset they are lit from below, so the light role does all the work.',
      draw: (p, f) => {
        const c = light(f)
        const banks: [number, number, [number, number, number][]][] = [
          [40, 20, [[0, -1, 3], [6, -3, 5], [14, -2, 4], [20, -1, 3]]], [120, 31, [[0, -1, 3], [7, -3, 4], [14, -4, 5], [22, -2, 4], [29, 0, 2]]], [185, 14, [[0, 0, 2], [5, -2, 4], [11, -1, 3]]],
        ]
        for (const [x0, y, puffs] of banks) cumulus(p, Math.round(((x0 + cycle(f, 1) * 210) % 210) - 35), y, puffs, [c.cloudD, c.cloudL])
      },
    },
    {
      name: 'Headland',
      note: 'Far land stays close to the sky color at every hour. Its village lights up too, last of all.',
      draw: (p, f) => {
        const c = light(f)
        const h = hourOf(f)
        for (let x = 114; x < W; x++) {
          const y = 55 - 14 * easeInOut(clamp((x - 114) / 46)) - noise(x * 0.16, 3) * 2
          p.rect(x, y, 1, SEA - y, c.farA)
        }
        for (let x = 126; x < W; x++) {
          const y = 55 - 11 * easeInOut(clamp((x - 126) / 34)) - noise(x * 0.3, 5) * 2
          p.rect(x, y, 1, SEA - y, c.farB)
          p.px(x, y, c.farL)
        }
        for (const [x, y] of [[138, 50], [145, 47], [153, 44]]) {
          p.rect(x, y, 4, 3, c.creamL)
          p.rect(x, y - 1, 4, 1, c.roofL)
          if (isOn(h, 20.4 + (x % 5) * 0.2, 23.6)) p.px(x + 1, y + 1, colors.w5)
        }
      },
    },
    {
      name: 'Town',
      note: 'Walls have a lit and a dim role. After noon the dim strip jumps to the other side of each house.',
      draw: (p, f) => {
        const c = light(f)
        const h = hourOf(f)
        const u = h > 5 && h < 20 ? sun(h).u : 0.9
        // chimneys behind the roofs
        for (const [x, y] of [[6, 24], [46, 28], [64, 25]]) {
          p.rect(x, y, 3, 9, c.stone)
          p.rect(x - 1, y, 5, 1, c.stoneD)
        }
        for (const q of homes) drawHome(p, c, q, u)
        // doors, awning, shop sign
        for (const [x, w] of [[7, 5], [24, 5], [44, 5], [55, 5]]) {
          p.rect(x, BASE - 9, w, 9, c.wood)
          p.rect(x + 1, BASE - 8, w - 2, 8, c.woodL)
          p.px(x + w - 2, BASE - 4, c.ink)
        }
        for (let i = 0; i < 9; i++) p.rect(33 + i, 48, 1, 2, i % 2 ? c.creamL : c.hull)
        p.rect(69, 48, 4, 1, c.ink)
        p.rect(70, 49, 3, 3, c.blueL)
      },
    },
    {
      name: 'Windows',
      note: 'Eighteen windows, eighteen timers. They switch on between 18:36 and 21:24; two early risers light up at 04:24 and 04:48.',
      draw: (p, f) => {
        const c = light(f)
        const h = hourOf(f)
        for (const [x, y, w, k, on, off] of panes) {
          const lit = isOn(h, on, off)
          p.rect(x - 1, y - 1, w + 2, k + 2, c.wood)
          p.rect(x, y, w, k, lit ? colors.w5 : c.pane)
          if (lit) p.rect(x, y, w, 1, colors.w4)
          if (w > 3) p.rect(x + Math.floor(w / 2), y, 1, k, c.wood)
          p.rect(x - 1, y + k, w + 2, 1, c.creamD)
        }
      },
    },
    {
      name: 'Quay',
      note: 'Flat paving with few details: it is the screen on which the shadows are projected.',
      draw: (p, f) => {
        const c = light(f)
        p.rect(0, BASE, EDGE, 9, c.ground)
        for (let i = 0; i < 26; i++) p.rect(hash(i, 21) * EDGE, BASE + 1 + hash(i, 22) * 7, 2 + hash(i, 23) * 2, 1, c.groundL)
        p.rect(0, 67, EDGE, 1, c.groundL)
        p.rect(0, 68, EDGE, QUAY - 68, c.stone)
        for (let y = 0; y < 2; y++) for (let x = y * 5; x < EDGE; x += 10) {
          p.rect(x, 69 + y * 3, 1, 3, c.stoneD)
          p.rect(x + 1, 71 + y * 3, 9, 1, c.stoneD)
        }
        p.rect(EDGE - 1, 67, 1, 7, c.stoneD)
      },
    },
    {
      name: 'Shadows',
      note: 'They point away from the sun, long at the ends of the day and short at noon. No sun, no shadows.',
      draw: (p, f) => {
        const s = shadow(hourOf(f))
        if (!s) return
        const c = light(f)
        const on = (x: number, y: number) => {
          if (x >= 0 && x < EDGE && y >= BASE && y < 67) p.px(x, y, c.shade)
        }
        for (const q of homes) {
          const depth = Math.round(2 + Math.abs(s.dx) * 0.9)
          for (let j = 0; j < depth; j++) for (let i = 0; i < q.w; i++) on(Math.round(q.x + i + s.dx * j * 2.2), BASE + j)
        }
        const cast = (x: number, y: number, tall: number, w: number) => {
          for (let k = 0; k < tall; k += 0.4) for (let i = 0; i < w; i++) on(Math.round(x + i + s.dx * k), Math.round(y - 1 + s.dy * k))
        }
        for (const [x, y] of lamps) cast(x, y, 15, 1)
        cast(82, 63, 13, 3)
        cast(66, 64, 5, 6)
      },
    },
    {
      name: 'Quay life',
      note: 'A fisher walks to the boat before 06:36 and home after 19:00. Lamps switch on from left to right.',
      draw: (p, f) => {
        const c = light(f)
        const h = hourOf(f)
        // crates and barrel
        p.rect(66, 60, 5, 4, c.woodL)
        p.frame(66, 60, 5, 4, c.wood)
        p.rect(67, 57, 4, 3, c.woodL)
        p.frame(67, 57, 4, 3, c.wood)
        // tree in a tub
        p.rect(83, 55, 1, 7, c.wood)
        p.disc(83, 51, 4.6, c.tree)
        p.disc(sun(h).u < 0.5 ? 82 : 84, 50, 3.2, c.treeL)
        p.rect(81, 61, 5, 2, c.wood)
        for (const [x, y, on, off] of lamps) {
          const lit = isOn(h, on, off)
          if (lit) {
            for (let j = 0; j < 3; j++) p.rect(x - 6 + j * 2, 63 + (j === 1 ? 1 : j === 2 ? -1 : 0), 13 - j * 4, 1, j ? colors.w4 : colors.k2)
            glow(p, x, y - 15, 7, colors.w3, 0.6)
          }
          lampPost(p, c, x, y, lit)
        }
        // the fisher
        const out = (h - 5.6) / 0.9
        const back = (h - 19.1) / 0.9
        const u = out > 0 && out < 1 ? out : back > 0 && back < 1 ? 1 - back : -1
        if (u >= 0) {
          const x = Math.round(47 + u * 41)
          const step = f.t % 4 < 2
          p.rect(x, 59, 2, 2, colors.k3)
          p.rect(x - 1, 58, 4, 1, c.hull)
          p.rect(x, 61, 2, 3, colors.w4)
          p.px(x + (step ? 0 : 1), 64, c.ink)
          p.px(x + (step ? 1 : 0) + (step ? 1 : -1), 64, c.ink)
        }
        // gulls by day
        if (h > 7.5 && h < 18) {
          for (let i = 0; i < 3; i++) {
            const a = cycle(f, 6, i / 3) * Math.PI * 2
            const x = 112 + Math.cos(a) * (17 + i * 4)
            const y = 34 + Math.sin(a) * 6 + i * 3
            p.sprite(Math.floor(f.t / 3 + i) % 4 < 2 ? ['w...w', '.w.w.', '..w..'] : ['.....', 'wwwww', '..w..'], { w: colors.n5 }, x, y)
          }
        }
      },
    },
    {
      name: 'Sea',
      note: 'The picture above, flipped and pulled toward the water color. Sunset doubles without extra work.',
      draw: (p, f) => {
        const c = light(f)
        const s = p.snapshot()
        const water = [hex(c.seaA), hex(c.seaB), hex(c.seaC)]
        const cache = new Map<number, number>()
        for (let y = SEA; y < H; y++)
          for (let x = y < QUAY ? EDGE : 0; x < W; x++) {
            const town = x < EDGE + (y >= QUAY ? wave(f, 12, y * 0.21) * 1.6 : 0)
            const wl = town ? QUAY : SEA
            const d = y - wl
            const near = y - SEA
            const pull = Math.round(wave(f, 12, near * 0.15) * (0.4 + near * 0.05))
            const src = s.get(clamp(x + pull, town ? 0 : EDGE, town ? EDGE - 1 : W - 1), wl - 1 - d * 1.2)
            const zone = near < 7 ? 0 : near < 19 ? 1 : 2
            const key = src * 4 + zone
            let col = cache.get(key)
            if (col === undefined) cache.set(key, (col = hex(snap(mix(src, water[zone], [0.55, 0.62, 0.66][zone]), airy))))
            p.buf[y * W + x] = col
          }
        // broken light path under the sun or the moon
        const h = hourOf(f)
        const o = sun(h).up ? sun(h) : moon(h)
        const on = sun(h).up || moon(h).up
        for (let y = SEA + 1; y < H; y++)
          for (let i = 0; i < 2; i++) {
            const d = y - SEA
            const x = o.x + (hash(y, 40 + i) - 0.5) * (6 + d * 0.5)
            const len = 1 + Math.floor(hash(y, 42 + i) * (2 + d * 0.16))
            if (!on || wave(f, 14 + (y % 4), hash(y, 44 + i)) < 0.1 || (y + i) % 2 || x < (y < QUAY ? EDGE : 0)) continue
            p.rect(x, y, len, 1, c.glint)
          }
        p.rect(0, QUAY, EDGE, 1, c.ink)
      },
    },
    {
      name: 'Boat',
      note: 'Leaves at 06:36, returns at 19:00, with slow starts and stops. The harbor empties and fills.',
      draw: (p, f) => {
        const c = light(f)
        const h = hourOf(f)
        const x = Math.round(boatX(h))
        const y = 67 + (wave(f, 12) > 0.2 ? 1 : 0)
        // moored overnight with the bow to the town; swings round between 06:00 and 06:30
        const turn = h > 12 || h < 6 ? -1 : -Math.cos(clamp((h - 6) / 0.5) * Math.PI)
        const cols: Pal = { k: c.ink, w: c.white, r: c.creamD, y: isOn(h, 19.3, 30.4) ? colors.w5 : c.creamD, h: c.white, H: c.hull }
        const half = Math.max(2, Math.round(Math.abs(turn) * 7))
        for (let i = -half; i <= half; i++) {
          const u = 7 + Math.round((i / half) * 7) * (turn < 0 ? -1 : 1)
          boat.forEach((row, j) => row[u] !== '.' && p.px(x + 7 + i, y + j, cols[row[u]]))
        }
        for (let i = 0; i < 3; i++) p.rect(x + 2 + i * 2 + (wave(f, 24, i * 0.3) > 0 ? 1 : 0), y + 10 + i * 2, 11 - i * 4, 1, i ? c.seaC : c.ink)
        if (h > 6.6 && h < 9.6) p.rect(x - 5, y + 9, 5, 1, c.glint)
        if (h > 16 && h < 19) p.rect(x + 15, y + 9, 5, 1, c.glint)
      },
    },
    {
      name: 'Dawn fog',
      note: 'Creeps in from 04:00, thickest at 06:00, gone by 08:30. Two overlapping bands, never a blur.',
      draw: (p, f) => {
        const h = hourOf(f)
        const k = h < 4 || h > 8.5 ? 0 : h < 6 ? (h - 4) / 2 : (8.5 - h) / 2.5
        if (k <= 0) return
        const c = light(f)
        for (const [depth, amt, trips] of [[17, 0.3, 1], [10, 0.34, 2]]) {
          const s = p.snapshot()
          const cache = new Map<number, string>()
          for (let x = 0; x < W; x++) {
            const a = ((x - cycle(f, trips) * W) / W) * Math.PI * 2
            const thick = k * depth * (0.62 + 0.24 * Math.sin(a * 2) + 0.16 * Math.sin(a * 5 + 1))
            const mid = 61 + (x < EDGE ? 4 : 0)
            for (let y = Math.round(mid - thick); y <= mid + thick * 0.8; y++) {
              const v = s.get(x, y)
              if (v < 0) continue
              let col = cache.get(v)
              if (!col) cache.set(v, (col = snap(mix(v, hex(c.fog), amt), set)))
              p.px(x, y, col)
            }
          }
        }
      },
    },
  ],
} satisfies SceneDef
