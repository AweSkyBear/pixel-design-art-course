// Lab reference: 14 held drawings of a small fighter on a 48x48 stage, with the timing chart running below.
import { actor, crescent, joint, limb, polar, puff, type Ramp, type V } from './_actors.ts'
import { hash, noise, type Painter, type Pal, type SceneDef } from './_painter.ts'

const W = 96
const H = 72
const SX = 24 // stage corner: the learner's 48x48 canvas
const SY = 6
const G = SY + 43
const LOOP = 44

const palettes: Record<string, Pal> = {
  Evening: {
    sky0: '#3d2b4a', sky1: '#6b4e71', sky2: '#c4686a', sky3: '#f0a26b', sun: '#ffe9a8', hill: '#5a3f63', hillL: '#8a5a72',
    ground: '#4a3650', groundL: '#7a5668', edge: '#d9a066', ink: '#1a1423', frame: '#f4f1e8',
    skin: '#e8b07a', skinD: '#a8654f', hair: '#4a2430', coatD: '#1f3f6e', coat: '#3b7dd8', coatL: '#7fd1e8', legD: '#2a2036', leg: '#5a4668', legL: '#8a7290',
    scarfD: '#7a2e3a', scarf: '#c83f49', steelD: '#a8a0b8', steel: '#f4f1e8', spark: '#ffd166', spark2: '#f08a4b',
    panel: '#1a1423', antic: '#3b7dd8', swing: '#ffd166', hit: '#c83f49', rest: '#4d9b54', cancel: '#a7d468',
  },
  Paper: {
    sky0: '#e9e4d6', sky1: '#efeadd', sky2: '#f4f1e8', sky3: '#faf8f1', sun: '#ffffff', hill: '#d8d1c2', hillL: '#e0dacb',
    ground: '#c4bcae', groundL: '#d0c9ba', edge: '#8d8494', ink: '#1a1423', frame: '#6b4e71',
    skin: '#e8b07a', skinD: '#a8654f', hair: '#4a2430', coatD: '#1f3f6e', coat: '#3b7dd8', coatL: '#7fd1e8', legD: '#2a2036', leg: '#5a4668', legL: '#8a7290',
    scarfD: '#7a2e3a', scarf: '#c83f49', steelD: '#7d7490', steel: '#ffffff', spark: '#f0a020', spark2: '#d9602c',
    panel: '#1a1423', antic: '#3b7dd8', swing: '#ffd166', hit: '#c83f49', rest: '#4d9b54', cancel: '#a7d468',
  },
}

type Kind = 'antic' | 'swing' | 'hit' | 'rest'
interface Drawing {
  ticks: number; kind: Kind
  x: number; hip: number; lean: number // body
  f: V; b: V // front and back foot: x from body, height
  h: V; blade: number // hand from shoulder, blade angle
  s: V[] // scarf: angle and length of three links
  arc?: [from: number, to: number, r: number, wide: number]
  spark?: V
  cancel?: boolean // the player may jump to the next attack from here
}
const hang: V[] = [[125, 3], [105, 3], [95, 3]]
const D: Drawing[] = [
  { ticks: 4, kind: 'rest', x: 16, hip: 10, lean: 8, f: [5, 0], b: [-5, 0], h: [5, 4], blade: -40, s: hang },
  { ticks: 3, kind: 'antic', x: 13, hip: 9.4, lean: -10, f: [6, 1], b: [-4, 0], h: [-3, -5], blade: -150, s: [[95, 3], [80, 3], [70, 3]] },
  { ticks: 1, kind: 'swing', x: 19, hip: 9, lean: 18, f: [7, 0], b: [-8, 0], h: [6, -1], blade: -30, s: [[185, 3], [175, 3], [150, 3]], arc: [-150, -30, 17, 5] },
  { ticks: 3, kind: 'hit', x: 21, hip: 8.4, lean: 26, f: [7, 0], b: [-9, 0], h: [7, 4], blade: 24, s: [[190, 3], [192, 3], [186, 3]], arc: [-70, 24, 15, 6], spark: [42, 34], cancel: true },
  { ticks: 3, kind: 'antic', x: 20, hip: 7.8, lean: 24, f: [7, 0], b: [-8, 0], h: [-4, 8], blade: 155, s: [[165, 3], [150, 3], [130, 3]] },
  { ticks: 1, kind: 'swing', x: 23, hip: 9.4, lean: 10, f: [6, 0], b: [-8, 0], h: [8, 2], blade: 0, s: [[185, 3], [175, 3], [165, 3]], arc: [150, 0, 15, 6] },
  { ticks: 3, kind: 'hit', x: 24, hip: 11, lean: -5, f: [5, 0], b: [-8, 1], h: [6, -7], blade: -72, s: [[150, 3], [175, 3], [195, 3]], arc: [50, -72, 17, 7], spark: [42, 22], cancel: true },
  { ticks: 4, kind: 'antic', x: 18, hip: 6.6, lean: 26, f: [5, 0], b: [-5, 0], h: [-5, -2], blade: -165, s: [[110, 3], [100, 3], [95, 3]] },
  { ticks: 4, kind: 'antic', x: 20, hip: 23, lean: -14, f: [5, 18], b: [-3, 14], h: [-2, -6], blade: -168, s: [[100, 3], [110, 3], [120, 3]] },
  { ticks: 1, kind: 'swing', x: 23, hip: 14, lean: 22, f: [6, 6], b: [-7, 7], h: [6, -3], blade: -40, s: [[225, 3], [240, 3], [250, 3]], arc: [-190, -40, 16, 8] },
  { ticks: 6, kind: 'hit', x: 22, hip: 6.4, lean: 40, f: [7, 0], b: [-9, 0], h: [7, 6], blade: 30, s: [[215, 3], [235, 3], [250, 3]], arc: [-120, 30, 15, 9], spark: [41, 40] },
  { ticks: 3, kind: 'rest', x: 22, hip: 6.8, lean: 37, f: [7, 0], b: [-9, 0], h: [7, 7], blade: 32, s: [[190, 3], [165, 3], [130, 3]] },
  { ticks: 4, kind: 'rest', x: 21, hip: 9.4, lean: 16, f: [6, 0], b: [-6, 0], h: [6, 6], blade: 30, s: [[130, 3], [140, 3], [130, 3]], cancel: true },
  { ticks: 4, kind: 'rest', x: 17, hip: 10.4, lean: 5, f: [4, 1], b: [-4, 0], h: [5, 4], blade: -20, s: [[110, 3], [88, 3], [78, 3]] },
]
const starts = D.map((_, i) => D.slice(0, i).reduce((a, d) => a + d.ticks, 0))
function at(t: number) {
  let i = D.length - 1
  while (starts[i] > t % LOOP) i--
  return { i, d: D[i], age: (t % LOOP) - starts[i] }
}

const headRows = ['..hhhh.', '.hhhhhh', '.hhhhsh', 'rrrrrrr', '.hsksks', '.hsssss', '..sSSs.']

function figure(p: Painter, d: Drawing, c: Pal) {
  const L: V = [0.5, -0.8]
  const x = SX + d.x
  const hip: V = [x, G - d.hip]
  const sh = polar(hip, -90 + d.lean, 7)
  const hand: V = [sh[0] + d.h[0], sh[1] + d.h[1]]
  const coat: Ramp = [c.coatD, c.coat, c.coatL]
  const leg = (q: V, ramp: Ramp, dx: number) => {
    const foot: V = [x + q[0], G - q[1] - 1.5]
    limb(p, [[hip[0] + dx, hip[1]], joint([hip[0] + dx, hip[1]], foot, 5.6, 5.6, -1), foot], [2.3, 2.1, 1.7], ramp, L)
    p.rect(Math.round(foot[0]) - 1, Math.round(G - q[1]) - 1, 4, 1, c.ink)
  }
  // scarf links behind everything
  let q: V = [sh[0] - 1, sh[1] - 1]
  d.s.forEach(([a, l], i) => {
    const n = polar(q, a, l)
    limb(p, [q, n], [1.3, i === 2 ? 0.8 : 1.2], [c.scarfD, i === 1 ? c.scarfD : c.scarf, c.scarf], L)
    q = n
  })
  leg(d.b, [c.legD, c.legD, c.leg], -1)
  leg(d.f, [c.legD, c.leg, c.legL], 1)
  limb(p, [hip, sh], [2.7, 3.2], coat, L)
  limb(p, [[sh[0] - 1.5, sh[1] - 1.6], [sh[0] + 2, sh[1] - 1.4]], [1.3, 1.3], [c.scarfD, c.scarf, c.scarf], L)
  p.sprite(headRows, { h: c.hair, s: c.skin, S: c.skinD, k: c.ink, r: c.scarf }, sh[0] - 3 + d.lean / 16, sh[1] - 8.6)
  const tip = polar(hand, d.blade, 14)
  const n = polar([0, 0], d.blade + 90, 0.9)
  p.line(hand[0] + n[0], hand[1] + n[1], tip[0] - n[0], tip[1] - n[1], c.steelD)
  p.line(hand[0], hand[1], tip[0], tip[1], c.steel)
  const g = polar(hand, d.blade, 2)
  p.line(g[0] - n[0] * 2, g[1] - n[1] * 2, g[0] + n[0] * 2, g[1] + n[1] * 2, c.spark2)
  limb(p, [[sh[0] - 0.5, sh[1] + 0.8], joint([sh[0] - 0.5, sh[1] + 0.8], hand, 4.6, 4.6, 1), hand], [1.7, 1.6, 1.2], coat, L)
  p.rect(hand[0] - 0.5, hand[1] - 0.5, 2, 2, c.skin)
}

export default {
  title: 'Lab reference: three-hit combo',
  w: W, h: H, fps: 12, loop: LOOP, poster: 15,
  palettes,
  layers: [
    {
      name: 'Yard',
      note: 'A quiet backdrop with one soft light. In your own file this is a separate, locked layer.',
      draw: (p, { c }) => {
        p.gradient(0, G - 4, [c.sky0, c.sky1, c.sky2, c.sky3], 0.4)
        p.disc(76, 33, 7.4, c.sun)
        p.terrain((x) => 38 - Math.sin(x * 0.055 + 0.4) * 5 - noise(x * 0.3, 3) * 2, G, c.hill)
        for (let x = 0; x < W; x++) if (noise(x * 0.3, 4) > 0.45) p.px(x, 38 - Math.sin(x * 0.055 + 0.4) * 5 - noise(x * 0.3, 3) * 2, c.hillL)
        p.rect(0, G, W, H - G, c.ground)
        p.rect(0, G, W, 1, c.edge)
        for (let i = 0; i < 26; i++) p.rect(hash(i, 5) * W, G + 2 + hash(i, 6) * 8, 2 + hash(i, 7) * 5, 1, c.groundL)
      },
    },
    {
      name: 'Banners',
      note: 'The only thing that moves on its own clock.',
      draw: (p, f) => {
        for (const x0 of [9, 87]) {
          p.rect(x0, 14, 1, G - 14, f.c.ink)
          for (let i = 0; i < 9; i++)
            for (let j = 0; j < 5 - (i > 6 ? i - 6 : 0); j++) {
              const dx = Math.round(Math.sin((f.t / 22 - i * 0.1) * Math.PI * 2) * i * 0.22)
              p.px(x0 + 1 + j + dx, 15 + i, j < 1 ? f.c.scarfD : f.c.scarf)
            }
        }
      },
    },
    {
      name: 'Canvas corners',
      note: 'The 48x48 area of your canvas. Every pose, blade and smear stays inside it.',
      draw: (p, { c }) => {
        for (const [x, y, a, b] of [[SX, SY - 1, 1, 1], [SX + 47, SY - 1, -1, 1], [SX, SY + 48, 1, -1], [SX + 47, SY + 48, -1, -1]]) {
          for (let k = 0; k < 4; k++) {
            p.px(x + a * k, y, c.frame)
            p.px(x, y + b * k, c.frame)
          }
        }
      },
    },
    {
      name: 'Shadow',
      note: 'It stays on the ground while the body jumps, and shrinks.',
      draw: (p, f) => {
        const { d } = at(f.t)
        const up = Math.max(0, d.hip - 12)
        p.ellipse(SX + d.x, G + 1, 9 - up * 0.35, 1.4, f.c.ink)
      },
    },
    {
      name: 'Smears',
      note: 'Swing drawings carry a full crescent. The contact keeps its tail for one tick only.',
      draw: (p, f) => {
        const { d, age } = at(f.t)
        if (!d.arc || age > 0) return
        const sh = polar([SX + d.x, G - d.hip], -90 + d.lean, 7)
        crescent(p, [sh[0] + d.h[0], sh[1] + d.h[1]], d.arc[0], d.arc[1], d.arc[2], d.arc[3], [f.c.steel, f.c.coatL, f.c.steelD])
      },
    },
    {
      name: 'Fighter',
      note: 'Fourteen drawings. Nothing is tweened: every pose is held for the ticks on the chart.',
      draw: (p, f) => {
        const { d, age, i } = at(f.t)
        // the finisher rattles by one pixel while it is held
        const e = i === 10 && age < 4 ? { ...d, x: d.x + (age % 2 ? -1 : 0) } : d
        actor(p, (a) => figure(a, e, f.c), { outline: f.c.ink })
      },
    },
    {
      name: 'Hits',
      note: 'Three sparks, each larger than the one before.',
      draw: (p, f) => {
        const { d, age, i } = at(f.t)
        const { c } = f
        if (d.spark && age < 3) {
          const big = i === 10 ? 5 : i === 6 ? 4 : 3
          const o: V = [SX + d.spark[0], SY + d.spark[1]]
          for (let k = 0; k < 8; k++) {
            const m = polar(o, k * 45 + 10 * i, age * 1.6)
            const e = polar(o, k * 45 + 10 * i, (big + age * 1.2) * (k % 2 ? 0.6 : 1))
            if (e[0] < SX + 47 && e[1] < SY + 47) p.line(m[0], m[1], e[0], e[1], age === 0 ? c.steel : age === 1 ? c.spark : c.spark2)
          }
        }
        const since = f.t - starts[10]
        if (since >= 0 && since < 9) for (let k = 0; k < 6; k++) puff(p, SX + 34 + (k % 2 ? 1 : -1) * (2 + since * (0.5 + hash(k, 8) * 0.7)), G - 1, 1.8 + hash(k, 9), since / 9, c.groundL, c.edge)
      },
    },
    {
      name: 'Timing chart',
      note: 'Two pixels per tick. Blue: anticipation, yellow: swing, red: contact, green: recovery. Light green lines: cancel points.',
      draw: (p, f) => {
        const { c } = f
        p.rect(0, 58, W, H - 58, c.panel)
        D.forEach((d, i) => {
          const x = 4 + starts[i] * 2
          p.rect(x, 62, d.ticks * 2 - (d.ticks > 1 ? 1 : 0), 5, c[d.kind])
          if (d.cancel) p.rect(x, 69, d.ticks * 2 - 1, 1, c.cancel)
        })
        p.rect(4 + (f.t % LOOP) * 2, 60, 2, 9, c.frame)
      },
    },
  ],
} satisfies SceneDef
