// A fox galloping through a moonlit winter forest. 15 fps, 160 ticks, one stride = 8 ticks and 48 px of ground.
import { actor, joint, keyed, limb, polar, puff, type Key, type Ramp, type V } from './_actors.ts'
import { cycle, hash, lerp, wave, type Frame, type Painter, type Pal, type SceneDef } from './_painter.ts'

const W = 160
const H = 90
const LOOP = 160
const STRIDE = 8
const SPAN = 240 // every scrolling layer repeats after this many pixels
const G = 76
const BX = 78 // middle of the body

const palettes: Record<string, Pal> = {
  Moonlight: {
    sky0: '#0f1738', sky1: '#182a58', sky2: '#25477c', sky3: '#3f719c', sky4: '#79a9bd', orb: '#fbf7e2', halo: '#5d8fae', star: '#a9c6d8',
    farD: '#2b4f7e', farL: '#5583a8', treeF: '#1f3b69', treeFL: '#3d6893', treeM: '#142650', treeML: '#4f7fa6',
    snow0: '#3e639a', snow1: '#6a94bd', snow2: '#a5c8da', snow3: '#e6f3f0', near: '#0a1230', nearL: '#2a4a7c',
    furD: '#8a2f2a', fur: '#d9602c', furL: '#ff9d4a', creamD: '#b79a96', cream: '#f6e3c8', sock: '#33203a', sockL: '#6a3a44',
    farleg: '#6b2632', ink: '#160e22', eye: '#ffe27a',
  },
  Sunset: {
    sky0: '#3a2a5c', sky1: '#71407a', sky2: '#b8587a', sky3: '#ec8a68', sky4: '#ffcf8c', orb: '#fff6d8', halo: '#f7ae78', star: '#ec8a68',
    farD: '#8a4a7c', farL: '#d97a78', treeF: '#5e376c', treeFL: '#a85a7a', treeM: '#38224e', treeML: '#d97a68',
    snow0: '#7c5a94', snow1: '#b07ea2', snow2: '#e6aea6', snow3: '#fff0d4', near: '#1d1230', nearL: '#71407a',
    furD: '#7a2430', fur: '#c84a28', furL: '#ff9440', creamD: '#b78a98', cream: '#ffeccc', sock: '#2a1834', sockL: '#6a3444',
    farleg: '#5c1f34', ink: '#170b1e', eye: '#fff0a0',
  },
}

/** Smooth noise that repeats after SPAN pixels. */
function hills(x: number, cells: number, salt: number) {
  const v = ((((x % SPAN) + SPAN) % SPAN) / SPAN) * cells
  const i = Math.floor(v)
  const u = v - i
  return lerp(hash(i % cells, salt), hash((i + 1) % cells, salt), u * u * (3 - 2 * u))
}
/** Screen x of a scenery item; `laps` whole trips per loop, so the scroll always closes. */
const scroll = (f: Frame, x: number, laps: number) => ((((x - cycle(f, 1) * laps * SPAN) % SPAN) + SPAN) % SPAN) - 40

function pine(p: Painter, x: number, base: number, h: number, c: string, lit: string, snow: string | null) {
  for (let i = 0; i < h; i++) {
    const tier = Math.max(5, h / 5)
    const half = Math.floor(i * 0.2 + ((i % tier) / tier) * (2 + h * 0.055))
    for (let dx = -half; dx <= half; dx++) p.px(x + dx, base - h + i, c)
    if (half > 0 && i % tier >= tier * 0.45) p.px(x + half, base - h + i, lit)
    if (snow && half > 1 && Math.floor(i % tier) === Math.floor(tier) - 1) for (let k = 0; k < half; k++) p.px(x + half - k, base - h + i, snow)
  }
  p.rect(x - 1, base, h > 24 ? 3 : 2, 3, c)
}

// ---- Gallop: each paw runs the same path, only shifted in time. Hind pair, stretch, front pair, gather. ----
type Paw = { x: number; y: number }
const hindPath: Key<Paw>[] = [
  [0, { x: 10, y: 0 }, 'lin'], [0.25, { x: -2, y: 0 }, 'lin'], [0.38, { x: -16, y: 5 }, 'lin'], [0.52, { x: -17, y: 10 }, 'lin'],
  [0.72, { x: -1, y: 9 }, 'lin'], [0.88, { x: 11, y: 5 }, 'lin'],
]
const forePath: Key<Paw>[] = [
  [0, { x: 10, y: 0 }, 'lin'], [0.25, { x: -2, y: 0 }, 'lin'], [0.38, { x: -10, y: 3 }, 'lin'], [0.52, { x: -9, y: 8 }, 'lin'],
  [0.7, { x: 1, y: 11 }, 'lin'], [0.88, { x: 16, y: 9 }, 'lin'],
]
const touch = { hindFar: 0, hindNear: 0.12, foreFar: 0.5, foreNear: 0.62 }

function gait(t: number) {
  const ph = (((t % STRIDE) + STRIDE) % STRIDE) / STRIDE
  const s = (off: number) => Math.cos((ph - off) * Math.PI * 2)
  const gather = s(0.94) // 1 = folded up, -1 = stretched out
  const pitch = s(0.2) * 2.6 // chest up while the hind legs push, rump up while the front legs land
  const lift = Math.cos((ph - 0.93) * Math.PI * 4) * 1 + gather * 0.8
  const hip: V = [BX - 12.5 + gather * 2.6, G - 21 - lift + pitch * 0.8 - 1]
  const chest: V = [BX + 11.5 - gather * 2.4, G - 20.5 - lift - pitch * 0.7]
  const back: V = [(hip[0] + chest[0]) / 2, (hip[1] + chest[1]) / 2 - 0.5 - gather * 2.8]
  const head: V = [chest[0] + 11, chest[1] - 7.5 + pitch * 0.25 + gather * 0.6]
  const paw = (path: Key<Paw>[], off: number, bx: number): V => {
    const q = keyed(ph - off, 1, path)
    return [bx + q.x, G - q.y]
  }
  return {
    ph, gather, hip, chest, back, head,
    hf: paw(hindPath, touch.hindFar, BX - 11), hn: paw(hindPath, touch.hindNear, BX - 13),
    ff: paw(forePath, touch.foreFar, BX + 12), fn: paw(forePath, touch.foreNear, BX + 10),
  }
}
const inAir = (ph: number, off: number) => (((ph - off) % 1) + 1) % 1

function hindLeg(p: Painter, hip: V, paw: V, air: number, c: Ramp, sock: Ramp) {
  // three bones: thigh, shin, and the long foot that stands on its toes
  const tilt = air < 0.25 ? lerp(-104, -62, air / 0.25) : air < 0.52 ? lerp(-50, -30, (air - 0.25) / 0.27) : lerp(-30, -112, (air - 0.52) / 0.48)
  const hock = polar(paw, tilt + (air < 0.25 ? 0 : -18) - 30, 6.5)
  const knee = joint(hip, hock, 8.5, 9, -1)
  limb(p, [hip, knee], [4.6, 2.8], c, [0.3, -0.9])
  limb(p, [knee, hock], [2.8, 1.6], c, [0.3, -0.9])
  limb(p, [hock, paw], [1.5, 1.3], sock)
  p.rect(paw[0] - 1, paw[1] - 1, 4, 1, sock[1])
}
function foreLeg(p: Painter, top: V, paw: V, air: number, c: Ramp, sock: Ramp) {
  const wrist = polar(paw, air < 0.25 ? -100 : air < 0.7 ? -20 : -120, 3)
  const elbow = joint(top, wrist, 8, 8.5, 1)
  limb(p, [top, elbow], [3.6, 2.2], c, [0.3, -0.9])
  limb(p, [elbow, wrist], [1.9, 1.4], sock)
  limb(p, [wrist, paw], [1.4, 1.2], sock)
  p.rect(paw[0] - 1, paw[1] - 1, 4, 1, sock[1])
}
const headRows = [
  '..k...............',
  '.kdkk.kk..........',
  '.kddokddk.........',
  '..kdookddk........',
  '...dooodokk.......',
  '..doooooooll......',
  '.doooooookklll....',
  '.doooooookeoolll..',
  'doooowwwwoooooollk',
  'dooowwwwwwwwwwwwkk',
  '.dowwwwwwwwwwwwk..',
  '..dcwwwwwcccc.....',
  '....cccc..........',
]

export default {
  title: 'Galloping fox',
  w: W, h: H, fps: 15, loop: LOOP,
  palettes,
  layers: [
    {
      name: 'Sky',
      note: 'The moon does not scroll at all. That alone makes it feel endlessly far away.',
      draw: (p, f) => {
        const { c } = f
        p.gradient(0, 60, [c.sky0, c.sky1, c.sky2, c.sky3, c.sky4], 0.45)
        p.rect(0, 60, W, 30, c.snow1)
        for (let i = 0; i < 34; i++) if (wave(f, 3 + (i % 4), hash(i, 3)) > -0.7) p.px(hash(i, 1) * W, hash(i, 2) * 30, c.star)
        p.dither(92, -4, 60, 60, c.halo, (x, y) => 0.75 - Math.hypot(x - 121, y - 25) / 30)
        p.disc(121, 25, 11.4, c.orb)
        for (const [x, y, r] of [[117, 21, 2.3], [125, 28, 2.8], [119, 30, 1.3], [126, 19, 1.2]]) p.disc(x, y, r, c.sky4)
      },
    },
    {
      name: 'Mountains',
      note: 'One lap of the picture per loop: slow, pale, almost no detail.',
      draw: (p, f) => {
        for (let x = 0; x < W; x++) {
          const u = x + cycle(f, 1) * SPAN
          const y = Math.round(34 + hills(u, 7, 11) * 18 + hills(u, 40, 12) * 4)
          const lit = hills(u + 4, 7, 11) > hills(u, 7, 11)
          for (let j = y; j < 62; j++) p.px(x, j, lit && hills(u - j * 0.8, 48, 13) > 0.42 ? f.c.farL : f.c.farD)
        }
      },
    },
    {
      name: 'Far trees',
      note: 'Two laps per loop. A ragged hedge of small pines.',
      draw: (p, f) => {
        for (let i = 0; i < 44; i++) pine(p, Math.round(scroll(f, i * 5.45 + hash(i, 21) * 4, 2)), 60 + (i % 3), 10 + hash(i, 22) * 12, f.c.treeF, f.c.treeFL, null)
        p.dither(0, 50, W, 14, f.c.snow1, (_, y) => (y - 49) / 14)
      },
    },
    {
      name: 'Near trees',
      note: 'Three laps per loop. Big gaps let the fox cross open, bright spaces.',
      draw: (p, f) => {
        for (let i = 0; i < 9; i++) {
          const x = Math.round(scroll(f, i * 26.6 + hash(i, 31) * 13, 3))
          pine(p, x, 64 + (i % 2), 34 + hash(i, 32) * 24, f.c.treeM, f.c.treeML, f.c.snow2)
        }
      },
    },
    {
      name: 'Snow',
      note: 'Four laps: 6 pixels per tick, the same speed as a paw on the ground.',
      draw: (p, f) => {
        const { c } = f
        const off = cycle(f, 1) * SPAN * 4
        for (let x = 0; x < W; x++) {
          const u = x + off
          const y0 = Math.round(65 - hills(u, 9, 41) * 3)
          for (let y = y0; y < H; y++) {
            const v = hills(u + (y - 65) * 3, 14, 42 + Math.floor((y - 60) / 6))
            p.px(x, y, y === y0 ? c.snow3 : y < 79 ? (v > 0.62 && y < 74 ? c.snow3 : c.snow2) : v > 0.55 ? c.snow2 : c.snow1)
          }
        }
        // moon shadows of the trees race past
        for (let i = 0; i < 6; i++) {
          const x = scroll(f, i * 40 + hash(i, 45) * 18, 4)
          for (let y = 66; y < H; y++) p.rect(x - (y - 66) * 0.9, y, 3 + (y - 66) * 0.16, 1, c.snow1)
        }
      },
    },
    {
      name: 'Fox shadow',
      note: 'It shrinks when all four paws leave the snow.',
      draw: (p, f) => {
        const g = gait(f.t)
        const w = 25 - g.gather * 5
        p.ellipse(BX - 4, G + 2, w, 2.4, f.c.snow0)
      },
    },
    {
      name: 'Kicked snow',
      note: 'Every landing paw throws a puff that stays behind with the ground.',
      draw: (p, f) => {
        const { c, t } = f
        const feet: [number, number][] = [[touch.hindNear, BX - 5], [touch.foreNear, BX + 18]]
        for (const [off, x] of feet)
          for (let n = 0; n < 2; n++) {
            const age = ((((t - off * STRIDE) % STRIDE) + STRIDE) % STRIDE) + n * STRIDE
            if (age > 11) continue
            if (age < 1) continue
            const px = x - age * 6
            const u = age / 11
            puff(p, px, G - 1 - u * 3, 3.6, u, c.snow2, c.snow3)
            for (let k = 0; k < 5; k++) {
              const y = G - 1 - age * (1.1 + hash(k, 51) * 1.3) + age * age * 0.17
              if (y < G) p.px(px - hash(k, 52) * age * 1.4 + 2, y, c.snow3)
            }
          }
      },
    },
    {
      name: 'Far legs',
      note: 'Darker and a beat earlier than the near pair, so four legs stay readable.',
      draw: (p, f) => {
        const { c } = f
        const g = gait(f.t)
        const d: Ramp = [c.farleg, c.farleg, c.furD]
        const s: Ramp = [c.ink, c.sock, c.sock]
        actor(p, (a) => {
          hindLeg(a, [g.hip[0] + 2, g.hip[1] + 2], g.hf, inAir(g.ph, touch.hindFar), d, s)
          foreLeg(a, [g.chest[0] + 2, g.chest[1] + 3], g.ff, inAir(g.ph, touch.foreFar), d, s)
        }, { outline: c.ink })
      },
    },
    {
      name: 'Tail',
      note: 'Eight links, one tick late each. It draws the last stride in the air behind the fox.',
      draw: (p, f) => {
        const { c } = f
        const g = gait(f.t)
        const pts: V[] = [[g.hip[0] - 3, g.hip[1] - 2]]
        for (let i = 1; i < 9; i++) {
          const late = f.t - i
          pts.push(polar(pts[i - 1], 184 + Math.sin((late / STRIDE) * Math.PI * 2 + 2.4) * (12 + i * 3.4), 3.5))
        }
        const r = [2, 2.8, 3.8, 4.6, 5, 4.9, 4.2, 2.9, 1]
        actor(p, (a) => {
          limb(a, pts.slice(0, 7), r.slice(0, 7), [c.furD, c.fur, c.furL], [0.3, -0.95], 0.4)
          limb(a, pts.slice(6), r.slice(6), [c.creamD, c.cream, c.cream], [0.3, -0.95], 0.5)
        }, { outline: c.ink })
      },
    },
    {
      name: 'Body',
      note: 'The spine is a spring: arched when the legs gather, long and flat when they reach.',
      draw: (p, f) => {
        const { c } = f
        const g = gait(f.t)
        const fur: Ramp = [c.furD, c.fur, c.furL]
        const L: V = [0.3, -0.95]
        actor(p, (a) => {
          const neck: V = [g.chest[0] + 5, g.chest[1] - 4]
          limb(a, [g.hip, g.back, g.chest], [5.6, 4.5, 6], fur, L, 0.42)
          limb(a, [g.chest, neck, [g.head[0] - 1, g.head[1] + 1]], [5.6, 4.7, 4], fur, L, 0.5)
          limb(a, [[g.back[0] + 4, g.back[1] + 3.8], [g.chest[0] + 2, g.chest[1] + 4], [neck[0] + 3, neck[1] + 3.6]], [0.9, 2.2, 2.6], [c.creamD, c.cream, c.cream], L)
          hindLeg(a, [g.hip[0] - 1, g.hip[1] + 1.5], g.hn, inAir(g.ph, touch.hindNear), fur, [c.sock, c.sock, c.sockL])
          foreLeg(a, [g.chest[0], g.chest[1] + 2], g.fn, inAir(g.ph, touch.foreNear), fur, [c.sock, c.sock, c.sockL])
          a.sprite(headRows, { k: c.ink, d: c.furD, o: c.fur, l: c.furL, w: c.cream, c: c.creamD, e: c.eye }, g.head[0] - 6, g.head[1] - 7)
        }, { outline: c.ink })
      },
    },
    {
      name: 'Falling snow',
      note: 'Flakes slant because we run into them. Near flakes are bigger and faster.',
      draw: (p, f) => {
        for (let i = 0; i < 46; i++) {
          const near = i % 4 === 0
          const x = scroll(f, hash(i, 61) * SPAN, near ? 5 : 3)
          const y = (hash(i, 62) * 100 + cycle(f, near ? 4 : 2) * 100) % 100
          p.rect(x, y, near ? 2 : 1, near ? 2 : 1, near ? f.c.snow3 : f.c.snow2)
        }
      },
    },
    {
      name: 'Foreground',
      note: 'Six laps: dark drifts and twigs flash by at 9 pixels per tick and sell the speed.',
      draw: (p, f) => {
        const off = cycle(f, 1) * SPAN * 6
        for (let x = 0; x < W; x++) {
          const y = Math.round(87 - hills(x + off, 6, 71) ** 2 * 6)
          for (let j = y; j < H; j++) p.px(x, j, j === y ? f.c.nearL : f.c.near)
        }
        for (let i = 0; i < 4; i++) {
          const x = scroll(f, i * 60 + hash(i, 72) * 26, 6)
          const h = 10 + hash(i, 73) * 10
          p.line(x, H, x - 3, H - h, f.c.near)
          p.line(x - 1, H - h * 0.45, x + 5, H - h * 0.85, f.c.near)
          p.line(x - 2, H - h * 0.65, x - 8, H - h * 0.95, f.c.near)
        }
      },
    },
  ],
} satisfies SceneDef
