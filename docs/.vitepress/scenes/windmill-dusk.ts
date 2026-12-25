// Reference picture for the module lab: a windmill at sunset. Nine layers = nine milestones.
// Only colors of the course palette Dusk 24, so a learner can rebuild every pixel in the editor.
import { bayer, cycle, hash, noise, wave, type Pal, type SceneDef } from './_painter.ts'
import { bake, noise2, puffs, ramp, rough, stamp, tidy, type Puff } from './_sceneries.ts'

const W = 128
const H = 72
const HOR = 45
const SUN = 40

const palettes: Record<string, Pal> = {
  'Dusk 24': {
    sky0: '#2f2d4a', sky1: '#6e2f3a', sky2: '#a8463e', sky3: '#d9733f', sky4: '#f2a65a', sun: '#ffd48a',
    cl0: '#6e2f3a', cl1: '#d9733f', cl2: '#ffd48a', far: '#a8463e', farL: '#d9733f', mid: '#6e2f3a', midL: '#a8463e',
    wa0: '#4a4a6e', wa1: '#a8463e', wa2: '#ffd48a', f0: '#1f3b2f', f1: '#2f6145', f2: '#8a5a44', f3: '#d8a982',
    m0: '#3a1f2b', m1: '#8a5a44', m2: '#d8a982', m3: '#ffd48a', sail: '#dfe3ee', sailD: '#a3aac4', beam: '#1c1a2e', lamp: '#ffd48a',
    g0: '#0d0b14', g1: '#1c1a2e', g2: '#1f3b2f', g3: '#8a5a44', bird: '#1c1a2e',
  },
  'Dusk 24, daylight': {
    sky0: '#2a6f97', sky1: '#4fa3c7', sky2: '#9ad7e6', sky3: '#9ad7e6', sky4: '#dfe3ee', sun: '#ffd48a',
    cl0: '#a3aac4', cl1: '#dfe3ee', cl2: '#dfe3ee', far: '#a3aac4', farL: '#dfe3ee', mid: '#6f7397', midL: '#a3aac4',
    wa0: '#2a6f97', wa1: '#4fa3c7', wa2: '#dfe3ee', f0: '#2f6145', f1: '#4e8a52', f2: '#8ab858', f3: '#cde37a',
    m0: '#4a4a6e', m1: '#a3aac4', m2: '#dfe3ee', m3: '#dfe3ee', sail: '#dfe3ee', sailD: '#d8a982', beam: '#3a1f2b', lamp: '#163a5c',
    g0: '#1f3b2f', g1: '#1f3b2f', g2: '#2f6145', g3: '#8ab858', bird: '#2f2d4a',
  },
}

const cloudA = tidy(puffs(64, 16, ([[5, 12, 3], [11, 10, 4.6], [18, 8, 5.4, 1], [26, 7, 6], [34, 9, 5.4, 1], [42, 10, 4.6], [50, 11, 3.6, 1], [57, 12, 2.4]] as Puff[]), { light: [-0.4, 0.85, 0.2], cuts: [0.25, 0.8], rag: 1, leaf: 0.3, grain: 0.25, flat: 13, salt: 4 }), 2)
const cloudB = tidy(puffs(40, 10, ([[4, 7, 2.4], [10, 6, 3.4], [16, 5, 4, 1], [22, 6, 3.8], [28, 7, 3, 1], [34, 7, 2]] as Puff[]), { light: [-0.4, 0.85, 0.2], cuts: [0.25, 0.8], rag: 1, leaf: 0.3, grain: 0.25, flat: 8, salt: 9 }), 2)

const hillTop = (x: number) => (x < 56 ? 57 + (56 - x) * 0.03 : 57 - Math.sin(Math.min(1, (x - 56) / 38) * (Math.PI / 2)) * 17 + Math.max(0, x - 108) * 0.2) + noise(x * 0.3, 11) * 1.2
const hill = tidy(bake(W, H, (x, y) => {
  const d = y - hillTop(x)
  if (d < 0) return -1
  const v = rough(x * 0.06 + y * 0.03, y * 0.2, 12) - d * 0.016 + Math.max(-0.12, Math.min(0.24, (90 - x) * 0.012))
  return d < 1 ? (x < 100 ? 3 : 2) : v > 0.6 ? 2 : v > 0.34 ? 1 : 0
}), 2)

const mill = [
  '......lll......',
  '.....lmmdd.....',
  '....lmmmddd....',
  '....lmmmddd....',
  '...bbbbbbbbb...',
  '....lmmmmdd....',
  '....lmmmmdd....',
  '....lmyymdd....',
  '....lmyymdd....',
  '...llmmmmddd...',
  '...lmmmmmddd...',
  '...lmmmmmddd...',
  '...lmmmmmddd...',
  '..bbbbbbbbbbb..',
  '..b.lmmmmdd.b..',
  '..llmmmmmmddd..',
  '..lmmmyymmddd..',
  '..lmmmyymmddd..',
  '.llmmmmmmmdddd.',
  '.lmmmmmmmmdddd.',
  '.lmmmkkkmmdddd.',
  '.lmmmkkkmmdddd.',
  'llmmmkkkmmmdddd',
  'lmmmmkkkmmmdddd',
]
const cottage = ['..rrrrrrrr..', '.rrrrrrrrrr.', 'rrrrrrrrrrrr', '.lmmmmmmmdd.', '.lmyymmkmdd.', '.lmyymmkmdd.']

export default {
  title: 'Windmill at dusk',
  w: W,
  h: H,
  fps: 12,
  loop: 240,
  palettes,
  layers: [
    {
      name: '1 Sky',
      note: 'Five bands, uneven heights, three rows of dither at each border.',
      draw: (p, { c }) => {
        const cols = [c.sky0, c.sky1, c.sky2, c.sky3, c.sky4]
        const at = [0, 9, 19, 29, 38]
        for (let y = 0; y <= HOR; y++) for (let x = 0; x < W; x++) {
          let i = 0
          while (i < 4 && y >= at[i + 1]) i++
          const left = i < 4 ? at[i + 1] - y : 9
          p.px(x, y, left < 4 && 1 - left * 0.25 > bayer(x, y) ? cols[i + 1] : cols[i])
        }
      },
    },
    {
      name: '2 Sun',
      note: 'A disc of 11 pixels, a third of the way in, half sunk behind the hills.',
      draw: (p, { c }) => {
        p.dither(SUN - 17, 26, 34, 20, c.sun, (x, y) => 0.62 - Math.hypot((x - SUN) / 17, (y - 40) / 12) * 0.62)
        p.disc(SUN, 40, 5.4, c.sun)
      },
    },
    {
      name: '3 Clouds',
      note: 'Lit from below, because the sun is lower than they are.',
      draw: (p, f) => {
        const r = ramp(f.c, 'cl0', 'cl1', 'cl2')
        for (const [m, x, y, fl] of [[cloudA, 74, 6, 0], [cloudB, 12, 14, 1], [cloudB, 150, 18, 0], [cloudB, 48, 1, 0]] as [typeof cloudA, number, number, number][])
          stamp(p, m, r, ((x + cycle(f, 1) * 192) % 192) - 64, y, { flipX: !!fl })
      },
    },
    {
      name: '4 Far hills',
      note: 'Two flat shapes. The far one is almost the color of the sky.',
      draw: (p, { c }) => {
        const a = (x: number) => 40 - Math.sin(x * 0.055 + 2.4) * 4 - noise(x * 0.16, 21) * 3
        const b = (x: number) => 44 - Math.sin(x * 0.04 + 0.2) * 3 - noise(x * 0.12, 22) * 2
        p.terrain(a, HOR + 2, c.far)
        for (let x = 0; x < W; x++) if (noise(x * 0.25, 23) > 0.45) p.px(x, a(x), c.farL)
        p.terrain(b, HOR + 3, c.mid)
        for (let x = 0; x < W; x++) if (noise(x * 0.25, 24) > 0.5) p.px(x, b(x), c.midL)
      },
    },
    {
      name: '5 Fields and river',
      note: 'Horizontal bands get taller toward us. The river carries the sun into the foreground.',
      draw: (p, f) => {
        const { c } = f
        for (let y = HOR + 1; y < H; y++) for (let x = 0; x < W; x++) {
          const d = y - HOR
          const v = noise2(x * 0.05, Math.log2(d + 1) * 3.2, 31)
          p.px(x, y, v > 0.7 ? c.f2 : v > 0.5 ? c.f1 : c.f0)
        }
        for (let y = HOR + 1; y < H; y++) {
          const d = y - HOR
          const x = SUN - 2 + Math.sin(d * 0.3) * (2 + d * 0.35)
          const w = 3 + d * 0.62
          p.rect(x - w / 2, y, w, 1, c.wa0)
          p.rect(x - w / 2 + 1, y, w - 2, 1, y % 3 ? c.wa1 : c.wa0)
          for (let k = 0; k < 2; k++) if (wave(f, 6 + ((y + k) % 4), hash(y, 32 + k)) > 0.05) p.rect(x - w * 0.36 + hash(y, 34 + k) * w * 0.5, y, 1 + d * 0.12, 1, c.wa2)
        }
        for (let i = 0; i < 16; i++) { // hedges and trees
          const x = hash(i, 35) * 66
          const d = 1 + hash(i, 36) * 6
          if (Math.abs(x - SUN) < 6) continue
          p.ellipse(x, HOR + d, 1.2 + d * 0.3, 0.8 + d * 0.25, c.f0)
        }
      },
    },
    {
      name: '6 Mill hill',
      note: 'The slope leads the eye up to the mill. Lit on the left, dark on the right.',
      draw: (p, { c }) => {
        stamp(p, hill, ramp(c, 'f0', 'f1', 'f2', 'f3'), 0, 0)
        for (let k = 0; k < 29; k++) p.rect(94 - k * 1.05 - Math.sin(k * 0.22) * 5, 42 + k, 1 + k * 0.17, 1, c.f3) // path
      },
    },
    {
      name: '7 Windmill',
      note: 'Focal point: the tallest, lightest, most detailed thing, two thirds of the way across.',
      draw: (p, f) => {
        const { c } = f
        const cols = { l: c.m3, m: c.m2, d: c.m1, b: c.beam, k: c.m0, y: c.lamp, r: c.m0 }
        p.sprite(cottage, cols, 107, 37)
        p.sprite(mill, cols, 87, 18)
        // six drawings make a quarter turn; the four sails look alike, so then it starts again
        const step = Math.floor(f.t / 5) % 6
        for (let k = 0; k < 4; k++) {
          const a = ((step / 6 + k) * Math.PI) / 2 + 0.3
          const dx = Math.cos(a)
          const dy = Math.sin(a)
          for (let r = 0; r < 18; r += 0.5) {
            const x = 94 + dx * r
            const y = 23 + dy * r
            if (r > 4) for (let q = 1; q < 4.2; q += 0.5) p.px(x - dy * q, y + dx * q, Math.floor(r) % 4 === 0 || q > 3.6 ? c.sailD : c.sail)
            p.px(x, y, c.beam)
          }
        }
        p.rect(93, 22, 3, 3, c.beam)
        p.px(94, 23, c.m3)
      },
    },
    {
      name: '8 Dark foreground',
      note: 'The darkest value, only at the edges. Fence posts repeat the upright of the mill.',
      draw: (p, f) => {
        const { c } = f
        const top = (x: number) => 71 - ((x - 74) / 26) ** 2 * 1.5 - noise(x * 0.25, 51) * 2
        p.terrain(top, H, c.g0)
        for (let i = 0; i < 44; i++) {
          const x = i < 26 ? hash(i, 52) * 40 : 104 + hash(i, 52) * 24
          const tall = 3 + hash(i, 53) * 7
          for (let k = 0; k < tall; k++) p.px(x + (wave(f, 4, x * 0.02) * 1.2 + 0.8) * (k / tall) ** 2, top(x) - k, k > tall - 2.5 && i % 3 === 0 ? c.g3 : i % 2 ? c.g1 : c.g2)
        }
        for (const [x, y] of [[4, 56], [14, 59], [24, 62]]) {
          p.rect(x, y, 2, 12, c.g0)
          p.px(x + 1, y, c.g3)
        }
        p.line(0, 58, 25, 65, c.g0)
        p.line(0, 62, 25, 69, c.g0)
      },
    },
    {
      name: '9 Life',
      note: 'Birds and a thread of smoke. Small, few, and added last.',
      draw: (p, f) => {
        const { c } = f
        for (let i = 0; i < 5; i++) {
          const x = -14 + cycle(f, 1, 0.3) * 160 + Math.abs(i - 2) * -4 + i
          const y = 18 + i * 2 - wave(f, 2) * 2
          const k = Math.floor((f.t + i * 4) / 4) % 4
          p.sprite(k === 0 ? ['b.b', '.b.'] : k === 2 ? ['.b.', 'b.b'] : ['...', 'bbb'], { b: c.bird }, x, y)
        }
        for (let i = 0; i < 6; i++) {
          const u = cycle(f, 4, i / 6)
          const r = 0.4 + u * 1.3
          if (u < 0.9) p.ellipse(116 + u * u * 10 + Math.sin(u * 6) * 0.7, 35 - u * 15, r, r * 0.8, c.cl0)
        }
      },
    },
  ],
} satisfies SceneDef
