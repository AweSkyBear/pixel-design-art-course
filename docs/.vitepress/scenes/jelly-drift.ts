// Three jellyfish in deep water. 12 fps, 192 ticks. The big bell pulses every 32 ticks: 6 to close, 26 to open.
import { limb, type Ramp, type V } from './_actors.ts'
import { bayer, clamp, cycle, easeIn, easeOut, hash, lerp, noise, wave, type Frame, type Painter, type Pal, type SceneDef } from './_painter.ts'

const W = 160
const H = 96
const LOOP = 192

const palettes: Record<string, Pal> = {
  Deep: {
    w0: '#0a1030', w1: '#0f1f4a', w2: '#14386a', w3: '#1f5f8a', w4: '#3f94a8', ray: '#6cc4c0',
    rockF: '#12305c', rockM: '#0d1f48', rockN: '#080c26', rim: '#2a6a94', weed: '#0c1a3e', weedL: '#1f5f7a',
    b0: '#4a2a78', b1: '#8a3f9c', b2: '#d65fa8', b3: '#ff9fb8', b4: '#ffe4d0', core: '#ffc46a',
    t0: '#3a2a70', t1: '#7a4aa8', t2: '#d68ac8', far0: '#1c3f78', far1: '#3568a0', far2: '#62a0c0', plk: '#7ad0c8', fish: '#0e2a54',
  },
  Ember: {
    w0: '#1a0a1e', w1: '#30122e', w2: '#54203c', w3: '#84364a', w4: '#b85c58', ray: '#e89a78',
    rockF: '#461a38', rockM: '#2c1029', rockN: '#120714', rim: '#94445a', weed: '#260d24', weedL: '#7a3448',
    b0: '#174a5e', b1: '#1f7f86', b2: '#45bfa8', b3: '#a4ecc0', b4: '#fbffe0', core: '#fff08a',
    t0: '#1a4258', t1: '#2c8088', t2: '#86d8c0', far0: '#6a2a4a', far1: '#a04a5e', far2: '#d88a7c', plk: '#ffc890', fish: '#3c1530',
  },
}

/** 0 = wide open, 1 = squeezed. Fast in, slow out. */
function squeeze(u: number) {
  u = u - Math.floor(u)
  return u < 0.19 ? easeOut(u / 0.19) : 1 - easeOut((u - 0.19) / 0.81) ** 1.6
}
/** Each squeeze throws the body up; then it sinks back. Lags the squeeze a little. */
const climb = (u: number) => {
  u = u - 0.06 - Math.floor(u - 0.06)
  return u < 0.3 ? easeOut(u / 0.3) : 1 - easeIn((u - 0.3) / 0.7) * 0.55 - ((u - 0.3) / 0.7) * 0.45
}

interface Jelly { x: number; y: number; r: number; pulses: number; phase: number; kick: number; ropes: number; long: number; tones: string[]; rope: Ramp; frills: boolean }

function jelly(p: Painter, f: Frame, j: Jelly) {
  f = { ...f, t: f.t % LOOP }
  const u = cycle(f, j.pulses, j.phase)
  const s = squeeze(u)
  const cx = j.x + wave(f, 1, j.phase) * 3
  const cy = j.y - climb(u) * j.kick + wave(f, 1, j.phase + 0.3) * 2
  const rx = j.r * (1.1 - s * 0.32)
  const ry = j.r * (0.72 + s * 0.26)
  const flare = 1 - s
  const [d, m, l, h, w] = j.tones
  const period = LOOP / j.pulses
  // ropes hang from the rim; the wave travels down them, one tick per pixel and a half
  const rope = (k: number, n: number, len: number, r: number, amp: number, ramp: Ramp, step: number) => {
    const side = (k / (n - 1)) * 2 - 1
    let prev: V = [cx + side * rx * 0.82, cy + 1 + (1 - side * side) * 1.5]
    const root = prev[0]
    const pts: V[] = [prev]
    for (let i = 1; i <= len / step; i++) {
      const y = i * step
      const late = f.t - y / 1.5
      const sv = squeeze(late / period + j.phase)
      const inward = side * j.r * 0.13 * (1.1 - sv) * Math.min(1, y / 14)
      const sway = Math.sin((late / 48 + k * 0.07 + j.phase) * Math.PI * 2) * amp * Math.min(1, y / 20)
      const drag = (climb(late / period + j.phase) - climb(u)) * -j.kick * 0.4 * Math.min(1, y / 18)
      prev = [root + inward + sway, cy + 2 + y * (1 - s * 0.05) - drag]
      pts.push(prev)
    }
    limb(p, pts, pts.map((_, i) => lerp(r, r * 0.45, i / pts.length)), ramp, [0, -1], 2)
    return pts
  }
  for (let k = 0; k < j.ropes; k++) {
    const pts = rope(k, j.ropes, j.long * (0.75 + hash(k, 7) * 0.45), 0.75, 3.2, [j.rope[0], j.rope[k % 2 ? 0 : 1], j.rope[1]], 2)
    if (j.frills) pts.forEach((q, i) => i % 6 === (k + Math.floor(f.t / 4)) % 6 && p.px(q[0], q[1], j.rope[2]))
  }
  if (j.frills)
    for (let k = 0; k < 4; k++) {
      const side = (k - 1.5) * 0.36
      for (let y = 0; y < j.long * 0.62; y += 0.5) {
        const late = f.t - y / 1.3
        const x = cx + side * rx * (1 - y / 90) + Math.sin((late / 32 + k * 0.21) * Math.PI * 2) * 2.4 * Math.min(1, y / 12)
        const wide = (2.7 + Math.sin(y * 0.8 + k * 2 - f.t * (Math.PI / 12)) * 1.2) * (1 - y / (j.long * 0.64)) + 0.3
        const c = Math.sin(y * 0.8 + k * 2 - f.t * (Math.PI / 12)) > 0.25 ? h : k % 2 ? l : m
        p.rect(x - wide, cy + 1 + y, wide * 2, 1, c)
        p.px(x - wide, cy + 1 + y, m)
      }
    }
  // bell: dome above, soft open rim below
  for (let y = Math.floor(-ry); y <= 4; y++) {
    const v = y < 0 ? Math.sqrt(1 - (y / ry) ** 2) : 1
    const out = y < 0 ? rx * v * (1 + flare * 0.1 * (1 + y / ry)) : rx * (1.06 + flare * 0.1 - s * 0.1) - y * lerp(1.6, 0.4, s)
    for (let x = Math.ceil(-out); x <= out; x++) {
      const n = x / out
      const scallop = 2.1 + Math.abs(Math.sin((n * 4.5 + 0.5) * Math.PI)) * 1.7
      if (y > scallop) continue
      const up = -y / ry
      const lit = up * 0.85 - n * 0.35 - Math.abs(n) * 0.25 + 0.28
      let c = lit > 0.86 ? h : lit > 0.4 ? l : lit > 0.02 ? m : d
      const rib = Math.abs(Math.sin(n * 7.5)) < 0.13 && up < 0.72
      if (rib) c = lit > 0.4 ? m : d
      if (Math.abs(n) > 0.93 && y < 1) c = n < 0 ? h : l
      if (y >= scallop - 1.2) c = h
      p.px(cx + x, cy + y, c)
    }
  }
  p.ellipse(cx - rx * 0.36, cy - ry * 0.66, rx * 0.22, ry * 0.12, w)
  // organs glow brighter on the squeeze
  if (j.frills) for (const [ox, oy, r] of [[-5, -6, 2.4], [1, -8, 2.6], [6, -5.4, 2.1]]) {
    p.disc(cx + ox * (rx / j.r), cy + oy * (ry / j.r) * 1.15, r + s * 0.7, j.tones[5] ?? h)
    p.disc(cx + ox * (rx / j.r), cy + oy * (ry / j.r) * 1.15, r - 1.1 + s * 0.6, w)
  }
}

export default {
  title: 'Jellyfish drift',
  w: W, h: H, fps: 12, loop: LOOP,
  palettes,
  layers: [
    {
      name: 'Water',
      note: 'Light falls from the top left and is gone two thirds of the way down.',
      draw: (p, { c }) => {
        const tones = [c.w4, c.w3, c.w2, c.w1, c.w0]
        for (let y = 0; y < H; y++)
          for (let x = 0; x < W; x++) {
            const v = clamp((Math.hypot((x - 40) * 0.62, y * 1.25 + 14) - 12) / 108) * 4
            const i = Math.min(3, Math.floor(v))
            p.px(x, y, clamp((v - i - 0.5) / 0.55 + 0.5) > bayer(x, y) ? tones[i + 1] : tones[i])
          }
      },
    },
    {
      name: 'Light rays',
      note: 'Long and faint. They swing by a few pixels as the surface moves.',
      draw: (p, f) => {
        for (let i = 0; i < 6; i++) {
          const x0 = Math.round((2 + i * 17 + wave(f, 1, i * 0.19) * 4) * 100) / 100
          const w = 4 + hash(i, 3) * 7
          const len = 44 + hash(i, 4) * 34
          p.dither(0, 0, W, len, f.c.ray, (x, y) => {
            const u = x - x0 - y * 0.42
            return u > 0 && u < w + y * 0.06 ? (0.42 + Math.round(wave(f, 2, i * 0.3) * 100) / 1000) * (1 - y / len) : 0
          })
        }
      },
    },
    {
      name: 'Far reef',
      note: 'Two flat shapes barely lighter than the water.',
      draw: (p, { c }) => {
        p.terrain((x) => 80 - Math.abs(Math.sin(x * 0.045 + 1)) * 16 - noise(x * 0.25, 5) * 5, H, c.rockF)
        p.terrain((x) => 90 - Math.abs(Math.sin(x * 0.033 + 2.2)) * 12 - noise(x * 0.3, 6) * 4, H, c.rockM)
      },
    },
    {
      name: 'Fish',
      note: 'A shoal is one shape: each fish only lags the one in front.',
      draw: (p, f) => {
        for (let i = 0; i < 16; i++) {
          const u = cycle(f, 1, -i * 0.009 - hash(i, 9) * 0.02)
          const x = -20 + u * 210
          const y = 52 + Math.sin(u * 9) * 8 + (hash(i, 10) - 0.5) * 17
          p.rect(x, y, 4, 1, f.c.fish)
          p.rect(x + 1, y - 1, 2, 1, f.c.fish)
          p.px(x - 1, y + (wave(f, 24, i * 0.3) > 0 ? -1 : 1), f.c.fish)
        }
      },
    },
    {
      name: 'Far jelly',
      note: 'Three close blues only. Distance removes contrast, not motion.',
      draw: (p, f) => {
        const { c } = f
        jelly(p, f, { x: 139, y: 33, r: 9, pulses: 8, phase: 0.4, kick: 4, ropes: 6, long: 25, tones: [c.far0, c.far0, c.far1, c.far2, c.far2], rope: [c.far0, c.far1, c.far1], frills: false })
        jelly(p, f, { x: 22, y: 60, r: 6, pulses: 12, phase: 0.1, kick: 3, ropes: 5, long: 16, tones: [c.far0, c.far0, c.far1, c.far2, c.far2], rope: [c.far0, c.far1, c.far1], frills: false })
      },
    },
    {
      name: 'Big jelly',
      note: 'The bell closes in 6 ticks and opens in 26. The same squeeze then runs down every tentacle.',
      draw: (p, f) => {
        const { c } = f
        jelly(p, f, { x: 80, y: 40, r: 20, pulses: 6, phase: 0, kick: 9, ropes: 11, long: 46, tones: [c.b0, c.b1, c.b2, c.b3, c.b4, c.core], rope: [c.t0, c.t1, c.t2], frills: true })
      },
    },
    {
      name: 'Seaweed',
      note: 'Rooted waves: no motion at the bottom, most at the tip.',
      draw: (p, f) => {
        const { c } = f
        p.terrain((x) => 97 - ((x - 84) / 22) ** 2 * 1.5 - noise(x * 0.2, 14) * 4, H, c.rockN)
        for (let i = 0; i < 17; i++) {
          const x0 = i < 9 ? 1 + i * 4.3 : 122 + (i - 9) * 5
          const tall = 20 + hash(i, 15) * 34
          for (let k = 0; k < tall; k++) {
            const u = k / tall
            const x = x0 + Math.sin(((f.t % LOOP) / 64 - k * 0.022 + hash(i, 16) * 0.3) * Math.PI * 2) * 5 * u + Math.sin(k * 0.2 + i) * 0.8
            const w = i % 3 ? 1 : 2
            p.rect(x, H - k, w, 1, u > 0.45 && i % 4 === 0 ? c.weedL : c.weed)
            if (k % 5 === 2 && u > 0.12) p.rect(x + (Math.floor(k / 5) % 2 ? w : -2), H - k - 1, 2, 2, u > 0.55 && i % 2 === 0 ? c.weedL : c.weed)
          }
        }
      },
    },
    {
      name: 'Plankton',
      note: 'Specks that sink slowly. Against them you can see the jelly climb.',
      draw: (p, f) => {
        for (let i = 0; i < 34; i++) {
          const x = hash(i, 21) * W + wave(f, 1 + (i % 3), hash(i, 22)) * 4
          const y = (hash(i, 23) * H + cycle(f, 1) * H) % H
          if (wave(f, 2 + (i % 4), hash(i, 24)) > -0.2) p.px(x, y, i % 6 ? f.c.plk : f.c.b4)
        }
      },
    },
  ],
} satisfies SceneDef
