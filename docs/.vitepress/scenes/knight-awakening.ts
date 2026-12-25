// A worn knight transforms under a rose window, then the light form dissolves. 12 fps, 144 ticks.
// 0-24 rest · 24-48 gather · 48-60 flicker · 60-66 white silhouette · 66-68 flash · 68-104 light form · 104-112 kneel · 112-130 dissolve.
import { actor, joint, keyed, limb, polar, type Key, type Ramp, type V } from './_actors.ts'
import { bayer, clamp, cycle, easeIn, easeOut, hash, lerp, noise, Painter, wave, type Pal, type SceneDef } from './_painter.ts'

const W = 160
const H = 96
const LOOP = 144
const CX = 80
const G = 82
const WY = 37 // middle of the window
const BURST = 66

const palettes: Record<string, Pal> = {
  Gold: {
    wall0: '#120f26', wall1: '#1f1a3d', wall2: '#322a58', wall3: '#51437a', wall4: '#8a6f9c',
    pane0: '#263a6e', pane1: '#3f6aa0', pane2: '#7a3f7c', paneL: '#ffd27a', paneM: '#ff9d5c', paneH: '#fff3c4', lead: '#0d0a1c',
    floor0: '#191533', floor1: '#2a2450', floor2: '#473b70', floorL: '#d99a68',
    arm0: '#15172b', arm1: '#343a58', arm2: '#66708f', arm3: '#a7afc0', cloak0: '#2b1530', cloak1: '#57264a', cloak2: '#8a3d5a',
    lit0: '#a8743f', lit1: '#f0c46c', lit2: '#fff0c0', gown0: '#8f7fae', gown1: '#d8cdea', gown2: '#ffffff', skin: '#f3c39a', hair: '#ffd884',
    steel: '#cfe6f2', eye: '#7fe0ff', ink: '#0a0816', glow: '#ffe08a', white: '#fffbe8', spark: '#ffb45c',
  },
  Violet: {
    wall0: '#0a1420', wall1: '#122838', wall2: '#1f4552', wall3: '#3a6f74', wall4: '#77a89a',
    pane0: '#234a5a', pane1: '#2f7a7c', pane2: '#35508a', paneL: '#d8a0ff', paneM: '#8f6cf0', paneH: '#fbe8ff', lead: '#050c14',
    floor0: '#0d1d2a', floor1: '#17363f', floor2: '#2c5a60', floorL: '#a58ad8',
    arm0: '#11131c', arm1: '#30353f', arm2: '#616a72', arm3: '#a3aeb0', cloak0: '#0f2430', cloak1: '#1f4a55', cloak2: '#3f7f80',
    lit0: '#5a3f9c', lit1: '#a583ec', lit2: '#ecdcff', gown0: '#6a7ab0', gown1: '#c4d4f0', gown2: '#ffffff', skin: '#e8c0b0', hair: '#e4d8ff',
    steel: '#d8f4f0', eye: '#ff9adf', ink: '#04080e', glow: '#cfa8ff', white: '#fff6ff', spark: '#8f6cf0',
  },
}

type Pose = {
  hip: number; chest: number; head: number; up: number // heights above the floor; up = whole body floating
  kl: number; klh: number; fl: number; flh: number; kr: number; krh: number; fr: number; frh: number // knees and feet: x, height
  lx: number; lh: number; rx: number; rh: number; blade: number // hands and blade angle
  open: number
}
const kneel: Pose = { hip: 9, chest: 18, head: 25, up: 0, kl: -7, klh: 3, fl: -8, flh: 1, kr: 8, krh: 12, fr: 8, frh: 1, lx: -1, lh: 18, rx: 1, rh: 17, blade: 90, open: 0 }
const tense: Pose = { ...kneel, chest: 17, head: 23, hip: 8.5 }
const stand: Pose = { hip: 19, chest: 31, head: 39, up: 2, kl: -3.6, klh: 10, fl: -3.4, flh: 1, kr: 3.6, krh: 10, fr: 3.4, frh: 1, lx: -8, lh: 20, rx: 8, rh: 21, blade: 80, open: 0.25 }
const risen: Pose = { hip: 18, chest: 30, head: 38, up: 9, kl: -3.2, klh: 10, fl: -1.6, flh: 0, kr: 4.6, krh: 11, fr: 1.6, frh: 3, lx: -12, lh: 27, rx: 12, rh: 23, blade: 52, open: 1 }
const keys: Key<Pose>[] = [
  [0, kneel, 'hold'],
  [24, kneel, 'io'],
  [46, tense, 'in'],
  [60, { ...tense, hip: 10 }, 'io'],
  [65, stand, 'in'],
  [67, { ...risen, up: 11, open: 1.12 }, 'out'], // overshoot, then settle
  [76, risen, 'hold'],
  [103, risen, 'io'],
  [112, { ...kneel, open: 0.12 }, 'hold'],
  [131, { ...kneel, open: 0.12 }, 'lin'],
  [132, kneel, 'hold'],
]
function poseAt(t: number) {
  const k = keyed(t, LOOP, keys)
  if (t >= 76 && t < 103) k.up += Math.sin(((t - 76) / 18) * Math.PI * 2) * 1.6
  if (t < 24 || t >= 132) k.chest += Math.sin((((t + 24) % LOOP) / 24) * Math.PI * 2) * 0.5
  return k
}
/** How brightly the window burns: slow swell, burst, long fade. */
const light = (t: number) =>
  t < 24 ? 0.12 : t < 60 ? lerp(0.12, 0.62, easeIn((t - 24) / 36)) : t < BURST ? 0.7 : t < 104 ? lerp(1, 0.86, (t - BURST) / 38) : lerp(0.86, 0.12, clamp((t - 104) / 34))

interface Look { steel: Ramp; cloth: Ramp; trim: string; bright: boolean }

function wing(a: Painter, side: number, root: V, open: number, beat: number, c: Pal) {
  if (open < 0.05) return
  const at = (deg: number, len: number, o: V): V => {
    const q = polar([0, 0], deg, len)
    return [o[0] + q[0] * side, o[1] + q[1]]
  }
  const wrist = at(lerp(-30, -48 + beat, open), 17 * Math.min(1, 0.45 + open * 0.55), root)
  const hand = at(lerp(80, -14 + beat * 1.6, open), 13 * open, wrist)
  const row = (n: number, len: (u: number) => number, r: number, ramp: Ramp, drop: number) => {
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1)
      const o: V = u < 0.55 ? [lerp(root[0], wrist[0], u / 0.55), lerp(root[1], wrist[1], u / 0.55)] : [lerp(wrist[0], hand[0], (u - 0.55) / 0.45), lerp(wrist[1], hand[1], (u - 0.55) / 0.45)]
      // outer feathers trail the arm: they answer the beat late and strongest
      const deg = lerp(lerp(96, 92, u), lerp(104, 4, u ** 1.15) + beat * (1 + u), open)
      const tip = at(deg, len(u) * (0.45 + 0.55 * open), [o[0], o[1] + drop])
      const m: V = [(o[0] + tip[0]) / 2, (o[1] + tip[1]) / 2 - 1]
      limb(a, [[o[0], o[1] + drop], m, tip], [r, r * 1.05, 0.7], ramp, [0.2 * side, -0.95], 0.3)
    }
  }
  row(10, (u) => 15 + Math.sin(u * 2.2) * 13, 2.2, [c.gown0, c.gown1, c.gown2], 0)
  row(8, (u) => 9 + Math.sin(u * 2.4) * 7, 2, [c.lit0, c.lit1, c.lit2], 0)
  limb(a, [root, wrist, hand], [2.6, 2.4, 1.4], [c.lit1, c.lit2, c.gown2], [0, -1])
}

function knight(a: Painter, t: number, c: Pal, bright: boolean) {
  const k = poseAt(t)
  const y = (h: number) => G - h - k.up
  const L: V = [0, -1]
  const steel: Ramp = bright ? [c.lit0, c.lit1, c.lit2] : [c.arm0, c.arm1, c.arm2]
  const cloth: Ramp = bright ? [c.gown0, c.gown1, c.gown2] : [c.cloak0, c.cloak1, c.cloak2]
  const hip: V = [CX, y(k.hip)]
  const chest: V = [CX, y(k.chest)]
  const flow = (lag: number) => Math.sin(((t - lag) / 18) * Math.PI * 2)
  const rise = clamp((k.chest - 18) / 12)
  if (bright) {
    const beat = t >= 68 && t < 104 ? Math.sin(((t - 68) / 18) * Math.PI * 2) * 7 : 0
    for (const s of [-1, 1]) wing(a, s, [CX + s * 3, chest[1] - 1], k.open, beat, c)
  }
  // cloak or gown behind the legs
  const hem = lerp(13, 9, rise)
  const drop = Math.min(k.chest + k.up - 1, lerp(k.chest - 1, 34, rise))
  for (let i = 0; i <= drop; i++) {
    const u = i / drop
    const w = lerp(4.5, hem, u ** 0.8) + (rise > 0.5 ? flow(u * 6) * u * 1.5 : 0)
    const off = rise * flow(u * 5 + 3) * u * 2
    for (let x = -w; x <= w; x++) {
      const fold = Math.sin(x * 0.85 + u * 2 + (rise > 0.5 ? flow(u * 4) : 0))
      if (u > 0.9 && fold > 0.2) continue // ragged hem
      a.px(CX + x + off, chest[1] + i, fold > 0.62 ? cloth[2] : fold > -0.35 ? cloth[1] : cloth[0])
    }
  }
  // legs
  for (const s of bright && rise > 0.5 ? [] : [-1, 1]) {
    const kx = s < 0 ? k.kl : k.kr
    const kh = s < 0 ? k.klh : k.krh
    const fx = s < 0 ? k.fl : k.fr
    const fh = s < 0 ? k.flh : k.frh
    const h: V = [CX + s * 2.6, hip[1]]
    const kn: V = [CX + kx, y(kh)]
    limb(a, [h, kn], [3, 2.8], steel, [s * 0.4, -0.9])
    limb(a, [kn, [CX + fx, y(fh + 1.5)]], [2.5, 1.9], steel, [s * 0.4, -0.9])
    a.rect(kn[0] - 1, kn[1] - 1, 3, 2, steel[2])
  }
  // tabard strip
  for (let i = 0; i < lerp(8, 17, rise); i++) {
    const w = 2.4 - i * 0.03
    const off = rise * flow(i * 0.5) * i * 0.09
    for (let x = -w; x <= w; x++) a.px(CX + x + off, hip[1] - 1 + i, x < -1 ? cloth[0] : x > 1 ? cloth[2] : bright ? c.gown2 : cloth[1])
  }
  // sword (behind the hands)
  const rh: V = [CX + k.rx, y(k.rh)]
  const lh: V = [CX + k.lx, y(k.lh)]
  const tip = polar(rh, k.blade, 17.5)
  const pom = polar(rh, k.blade + 180, 4)
  const side = polar([0, 0], k.blade + 90, 1)
  a.line(rh[0] + side[0], rh[1] + side[1], tip[0] + side[0] * 0.5, tip[1] + side[1] * 0.5, bright ? c.paneL : c.arm2)
  a.line(rh[0], rh[1], tip[0], tip[1], bright ? c.white : c.steel)
  a.line(pom[0], pom[1], rh[0], rh[1], c.lit0)
  const g = polar(rh, k.blade, 2)
  a.line(g[0] - side[0] * 3, g[1] - side[1] * 3, g[0] + side[0] * 3, g[1] + side[1] * 3, c.lit1)
  if (bright && rise > 0.9) {
    a.disc(lh[0] - 1, lh[1] - 4, 2.4, c.glow)
    a.disc(lh[0] - 1, lh[1] - 4, 1.4, c.white)
  }
  // torso, belt, arms, shoulders
  limb(a, [hip, [CX, lerp(hip[1], chest[1], 0.8)]], [3.6, 5.2], steel, L, 0.3)
  a.rect(CX - 3, hip[1] - 1, 7, 1, c.lit1)
  a.line(CX, chest[1] - 1, CX, hip[1] - 3, steel[0])
  if (bright) a.rect(CX - 1, chest[1] + 1, 3, 3, c.eye)
  for (const [s, h] of [[-1, lh], [1, rh]] as [number, V][]) {
    const sh: V = [CX + s * 5.4, chest[1] - 0.5]
    const el = joint(sh, h, 7.4, 7.4, h[1] < sh[1] ? s : -s)
    limb(a, [sh, el, h], [2.3, 2.1, 1.7], steel, [s * 0.3, -0.9])
    a.rect(h[0] - 1, h[1] - 1, 3, 3, bright ? c.lit2 : c.arm2)
    a.ellipse(sh[0] + s * 0.6, sh[1] - 0.6, 3.5, 2.9, steel[0])
    a.ellipse(sh[0] + s * 0.6, sh[1] - 1.2, 3.1, 2.1, steel[1])
    a.ellipse(sh[0] + s * 0.6, sh[1] - 1.8, 2.1, 1.1, steel[2])
  }
  limb(a, [[CX, chest[1] - 4], [CX, chest[1] - 6]], [1.7, 1.7], bright ? [c.lit0, c.skin, c.skin] : steel)
  // head: closed helm, or bare face with long hair
  const hy = Math.round(y(k.head)) - 5
  if (bright && rise > 0.5) {
    for (let i = 0; i < 17; i++) {
      const o = flow(i * 0.7) * i * 0.16
      a.rect(CX - 5 + o - i * 0.12, hy + 3 + i, 2 + (i < 9 ? 1 : 0), 1, i % 5 === 3 ? c.lit1 : c.hair)
      a.rect(CX + 3 + o + i * 0.12, hy + 3 + i, 2 + (i < 9 ? 1 : 0), 1, i % 5 === 1 ? c.lit1 : c.hair)
    }
    a.sprite(['...hhh...', '..hhHhh..', '.hhHHHhh.', '.LLLwLLL.', '.hsssssh.', '.hsesesh.', '.hsssssh.', '..sssss..', '...sSs...'], { h: c.hair, H: c.lit2, L: c.lit1, w: c.eye, s: c.skin, S: c.lit0, e: c.ink }, CX - 4, hy)
  } else
    a.sprite(bright
      ? ['....l....', '...lll...', '..lLLLl..', '.lLLLLLd.', '.lLLLLLd.', '.dkkekkd.', '.lLLLLLd.', '..LLLLd..', '...LLd...']
      : ['....c....', '...ccc...', '..lLcLd..', '.lLLcLLd.', '.lLLLLLd.', '.dkkkkkd.', '.lLLLLdd.', '..LLLdd..', '...Ldd...'],
    { l: steel[2], L: steel[1], d: steel[0], k: c.ink, c: cloth[2], e: c.eye }, CX - 4, hy + 1)
}

// Dissolve order: 0 = goes first. Wing tips and head go early, the kneeling core last.
const order = (x: number, y: number) => clamp(0.85 - Math.hypot((x - CX) / 60, (y - G) / 62) * 0.75) * 0.8 + bayer(x, y) * 0.2
const D0 = 112
const D1 = 130

const inWindow = (x: number, y: number) => Math.hypot(x - CX, y - WY)

export default {
  title: 'Knight awakening',
  w: W, h: H, fps: 12, loop: LOOP, poster: 96,
  palettes,
  layers: [
    {
      name: 'Chapel',
      note: 'Heavy, symmetrical and dark. Everything points at the middle.',
      draw: (p, f) => {
        const { c, t } = f
        const l = light(t)
        for (let y = 0; y < H; y++)
          for (let x = 0; x < W; x++) {
            const r = inWindow(x, y)
            const brick = (x + (Math.floor(y / 6) % 2) * 6) % 12 === 0 || y % 6 === 0
            const v = l * 1.7 - (r - 30) / 34 + (bayer(x, y) - 0.5) * 0.7
            const tone = v > 1 ? c.wall3 : v > 0.35 ? c.wall2 : c.wall1
            p.px(x, y, brick ? (v > 1 ? c.wall2 : v > 0.35 ? c.wall1 : c.wall0) : tone)
          }
        // side arches with thin windows, then ribbed columns
        for (const s of [-1, 1]) {
          for (const d of [67]) {
            const x0 = CX + s * d
            for (let y = 22; y < 70; y++) {
              const w = y < 30 ? Math.sqrt(Math.max(0, 64 - (30 - y) ** 2)) * 0.7 : 5.6
              for (let i = -w; i <= w; i++) p.px(x0 + i, y, Math.abs(i) > w - 1.4 ? c.lead : (y * 7 + Math.round(i) * 3) % 9 === 0 ? c.pane1 : c.pane0)
            }
          }
          for (const d of [50, 80]) {
            const x0 = CX + s * d
            for (let i = -4; i <= 4; i++) {
              const u = -i * s // side that faces the window
              p.rect(x0 + i, 0, 1, 74, u > 2 ? (l > 0.4 ? c.wall4 : c.wall3) : i % 3 === 0 ? c.wall0 : u > -2 ? c.wall2 : c.wall1)
            }
            p.rect(x0 - 6, 14, 13, 2, c.wall3)
            p.rect(x0 - 5, 16, 11, 1, c.wall0)
            p.rect(x0 - 6, 70, 13, 5, c.wall2)
            p.rect(x0 - 6, 70, 13, 1, c.wall3)
          }
        }
      },
    },
    {
      name: 'Rose window',
      note: 'The light source and the halo. It fills with warm color before anything happens to the knight.',
      draw: (p, f) => {
        const { c, t } = f
        const l = light(t)
        for (let y = WY - 34; y <= WY + 34; y++)
          for (let x = CX - 34; x <= CX + 34; x++) {
            const dx = x - CX
            const dy = y - WY
            const r = Math.hypot(dx, dy)
            if (r > 33.5) continue
            const a = (Math.atan2(dy, dx) / Math.PI + 1) * 8 // 16 petals
            const seg = Math.abs(a - Math.round(a)) * r * 0.39
            let col = r > 31 ? c.wall3 : r > 29.5 ? c.lead : ''
            if (!col) {
              const ring = r < 6 ? 0 : r < 17 ? 1 : 2
              const petal = ring === 2 && Math.hypot(r - 23.5, seg * 1.9 - 4.2) > 5.6
              if (Math.abs(r - 6.5) < 0.8 || Math.abs(r - 17.5) < 0.9 || (ring && seg < 0.75) || petal) col = c.lead
              else {
                const n = Math.floor(a) + ring * 5
                const heat = l * 1.25 - r / 62 + (bayer(x, y) - 0.5) * 0.35
                col = heat > 0.72 ? (ring === 0 || n % 2 ? c.paneH : c.paneL) : heat > 0.34 ? (n % 2 ? c.paneL : c.paneM) : [c.pane0, c.pane1, c.pane2][n % 3]
              }
            }
            p.px(x, y, col)
          }
        // stepped stone frame, brightest on top
        for (let a = 0; a < 360; a += 1) {
          const q = polar([CX, WY], a, 35)
          p.px(q[0], q[1], a > 200 && a < 340 ? c.wall4 : c.wall2)
        }
      },
    },
    {
      name: 'Floor',
      note: 'Polished stone: a dithered pool of the window color, brightest under the figure.',
      draw: (p, f) => {
        const { c, t } = f
        const l = light(t)
        for (let y = 74; y < H; y++)
          for (let x = 0; x < W; x++) {
            const d = y - 74
            const v = l * 1.55 - Math.hypot((x - CX) / (34 + d * 1.6), (y - 83) / 12) + (bayer(x, y) - 0.5) * 0.6
            const k = (x - CX) / (1 + d * 0.06)
            const seam = d === 0 || d === 5 || d === 13 || Math.abs(((k % 16) + 16) % 16) < 0.9
            p.px(x, y, d === 0 ? c.wall3 : seam ? (v > 0.6 ? c.floor2 : c.floor0) : v > 0.95 ? c.floorL : v > 0.25 ? c.floor2 : c.floor1)
          }
        // two low steps
        p.ellipse(CX, G + 1, 27, 4.5, c.floor0)
        p.ellipse(CX, G, 26, 4, l > 0.5 ? c.floorL : c.floor2)
        p.ellipse(CX, G + 0.6, 24, 3.2, l > 0.8 ? c.paneL : c.floor2)
      },
    },
    {
      name: 'Rays',
      note: 'They exist only while the light form does, and they turn very slowly.',
      draw: (p, f) => {
        const { c, t } = f
        const s = t < BURST ? 0 : t < 104 ? 0.36 : 0.36 * clamp((124 - t) / 20)
        if (s <= 0) return
        p.dither(0, 0, W, 74, c.glow, (x, y) => {
          const r = inWindow(x, y)
          if (r < 36) return 0
          const a = Math.atan2(y - WY, x - CX) * 7 + (t / LOOP) * Math.PI * 4
          return Math.sin(a) > 0.35 ? s * (1.15 - r / 95) : 0
        })
      },
    },
    {
      name: 'Gathering light',
      note: 'Motes spiral inward and speed up. This is the anticipation, made of particles.',
      draw: (p, f) => {
        const { c, t } = f
        if (t < 24 || t >= BURST) return
        for (let i = 0; i < 44; i++) {
          const start = 22 + hash(i, 11) * 30
          const u = (t - start) / 14
          if (u < 0 || u > 1) continue
          const r = 64 * (1 - easeIn(u))
          for (let k = 0; k < 3; k++) {
            const q = polar([CX, G - 20], hash(i, 12) * 360 + u * 90 - k * 5, r + k * (1 + u * 3))
            p.px(q[0], q[1] * 0.8 + (G - 20) * 0.2, k ? c.spark : c.paneH)
          }
        }
        // a tightening ring in the last ticks
        if (t >= 58) p.ring(CX, G - 20, 34 - (t - 58) * 4, 1.4, c.glow)
      },
    },
    {
      name: 'Dark knight',
      note: 'Before and after. The same pose is waiting under the light when it falls apart.',
      draw: (p, f) => {
        const { c, t } = f
        if (t >= 60 && t < D0) return
        // flicker: single white ticks with shrinking gaps
        const on = [48, 53, 57, 59].includes(t)
        const lit = light(t) > 0.35
        actor(p, (a) => knight(a, t, c, false), { outline: c.ink, solid: on ? c.white : undefined, rim: lit ? c.glow : c.arm3, from: [0, -1] })
      },
    },
    {
      name: 'White silhouette',
      note: 'Six ticks of pure shape. The outline changes from one design to the other where no detail can give it away.',
      draw: (p, f) => {
        const { c, t } = f
        if (t < 60 || t >= BURST) return
        actor(p, (a) => knight(a, t, c, t > 62), { outline: c.glow, solid: c.white })
      },
    },
    {
      name: 'Light form',
      note: 'Revealed at full size with an overshoot, held long enough to enjoy, then eaten away from the wing tips.',
      draw: (p, f) => {
        const { c, t } = f
        if (t < BURST || t >= LOOP) return
        const gone = clamp((t - D0) / (D1 - D0)) * 1.05
        if (t < D1) actor(p, (a) => knight(a, t, c, true), { outline: c.ink, keep: t < D0 ? undefined : (x, y) => order(x, y) > gone })
        if (t < D0) return
        // pixels that have let go drift upward from where they were
        const a = new Painter(W, H)
        knight(a, D0, c, true)
        for (let y = 0; y < H; y += 1)
          for (let x = 0; x < W; x += 1) {
            const v = a.get(x, y)
            if (v < 0 || hash(x + y * W, 77) < 0.86) continue
            const age = t - (D0 + (order(x, y) / 1.05) * (D1 - D0))
            const life = 6 + hash(x + y * W, 78) * 7
            if (age < 0 || age > life) continue
            const yy = y - age * (0.6 + hash(x + y * W, 79)) - age * age * 0.05
            p.px(x + Math.sin(age * 0.5 + x) * 1.6, yy, age < life * 0.45 ? c.white : age < life * 0.8 ? c.glow : c.spark)
          }
      },
    },
    {
      name: 'Burst',
      note: 'Two flash frames with swapped values, then one ring and a spray of sparks.',
      draw: (p, f) => {
        const { c, t } = f
        const d = t - BURST
        if (d < 0 || d > 40) return
        if (d < 2) {
          p.rect(0, 0, W, H, d === 0 ? c.white : c.wall0)
          if (d === 1) for (let i = 0; i < 28; i++) {
            const a0 = i * 12.9 + hash(i, 21) * 8
            const m = polar([CX, G - 34], a0, 30 + hash(i, 22) * 16)
            const e = polar([CX, G - 34], a0, 110)
            p.poly([m, e, polar([CX, G - 34], a0 + 3 + hash(i, 23) * 3, 110)], c.glow)
          }
          actor(p, (a) => knight(a, t, c, true), { solid: d === 0 ? c.ink : c.white })
          return
        }
        if (d < 9) {
          const r = 26 + easeOut((d - 1) / 8) * 62
          p.ring(CX, G - 34, r, 4 - d * 0.35, d < 5 ? c.white : c.glow)
        }
        if (d < 18)
          for (let i = 0; i < 34; i++) {
            const u = 1 - Math.exp(-d * 0.22)
            const q = polar([CX, G - 34], i * 10.6 + hash(i, 24) * 9, 12 + u * (30 + hash(i, 25) * 46))
            p.rect(q[0], q[1] + d * d * 0.03, d < 9 ? 2 : 1, 1, d < 7 ? c.white : d < 13 ? c.glow : c.spark)
          }
      },
    },
    {
      name: 'Feathers',
      note: 'They fall in zigzags and carry the slow end of the burst.',
      draw: (p, f) => {
        const { c, t } = f
        for (let i = 0; i < 11; i++) {
          const d = t - BURST - 4 - i * 2.4
          const y = 12 + hash(i, 31) * 26 + d * 1.35
          if (d < 0 || y > 88) continue
          const sw = Math.sin(d * 0.24 + i)
          const x = 18 + hash(i, 32) * 124 + sw * 6
          const s = Math.cos(d * 0.24 + i) > 0 ? 1 : -1
          for (let k = -2; k <= 2; k++) p.px(x + k * s, y + k * k * 0.3 - k * sw * 0.6, k === -2 ? c.gown0 : c.gown2)
        }
      },
    },
    {
      name: 'Dust',
      note: 'Specks in the window light, moving all the time so no held pose looks frozen.',
      draw: (p, f) => {
        for (let i = 0; i < 22; i++) {
          const x = CX + (hash(i, 41) - 0.5) * 130 + wave(f, 1, hash(i, 42)) * 6
          const y = 72 - ((hash(i, 43) * 70 + cycle(f, 1) * 70) % 70)
          if (f.t === BURST || f.t === BURST + 1) continue
          if (wave(f, 2 + (i % 3), hash(i, 44)) > 0.1 && noise(i, 45) > 0.2) p.px(x, y, light(f.t) > 0.5 ? f.c.glow : f.c.wall4)
        }
      },
    },
  ],
} satisfies SceneDef
