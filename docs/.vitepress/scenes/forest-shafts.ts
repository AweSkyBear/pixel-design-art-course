// Deep forest at first light: a stag in a clearing, moving shafts of light, drifting motes.
import { clamp, cycle, hash, noise, timeline, wave, type Frame, type Painter, type Pal, type SceneDef } from './_painter.ts'
import { bake, colors, noise2, puffs, ramp, rough, stamp, tidy, tint, type Puff } from './_sceneries.ts'

const W = 160
const H = 90
const CAM = 40
const GLOW = 92 // x of the clearing: every lit edge faces it
const FLOOR = 62

const palettes: Record<string, Pal> = {
  'First light': {
    gl0: '#5d8f78', gl1: '#8ab583', gl2: '#c3d58e', gl3: '#f4efb0', gl4: '#fffbdc',
    ft: '#6b9a80', ftL: '#94bb86', mt: '#3f6c62', mtL: '#7fa674', bush0: '#35605a', bush1: '#4c7d62', bush2: '#7ca866',
    gr0: '#1f423f', gr1: '#34614a', gr2: '#5c8a4c', gr3: '#a3bd58', gr4: '#e8e38a',
    nt0: '#0f1f26', nt1: '#1d3535', nt2: '#3a5444', nt3: '#8a9a58', moss: '#56803f',
    fe0: '#0c1a20', fe1: '#173430', fe2: '#2f5f40', fe3: '#6a9a48',
    deer: '#6b3a30', deerD: '#41232a', deerL: '#d98f4e', white: '#fbe8c0', antlerD: '#8a6a50', ink: '#0a1218', leaf: '#e0a04a',
  },
  'October': {
    gl0: '#a0705c', gl1: '#cf8f58', gl2: '#f0b862', gl3: '#ffdf92', gl4: '#fff6d0',
    ft: '#a87a60', ftL: '#dba066', mt: '#74505a', mtL: '#bd7f56', bush0: '#6e4350', bush1: '#9c5444', bush2: '#d67f42',
    gr0: '#3f2838', gr1: '#6b3c3c', gr2: '#a85f3c', gr3: '#e09a48', gr4: '#ffd884',
    nt0: '#1c1424', nt1: '#33222f', nt2: '#5c3c3c', nt3: '#c08048', moss: '#8a7038',
    fe0: '#170f1e', fe1: '#331d2b', fe2: '#703a34', fe3: '#c8683a',
    deer: '#5a3438', deerD: '#38202c', deerL: '#f0a85a', white: '#fff0cc', antlerD: '#8a5f50', ink: '#120b18', leaf: '#e2603a',
  },
  'Moon glade': {
    gl0: '#24446a', gl1: '#386588', gl2: '#5f93a8', gl3: '#a3cdc8', gl4: '#e6faec',
    ft: '#2b4f74', ftL: '#457698', mt: '#1a3050', mtL: '#386588', bush0: '#152845', bush1: '#20405c', bush2: '#3a6a7c',
    gr0: '#0e1a34', gr1: '#183050', gr2: '#2a5068', gr3: '#5a9094', gr4: '#b0dccc',
    nt0: '#060a18', nt1: '#0e1a30', nt2: '#1e3650', nt3: '#5a8a9c', moss: '#2a5a60',
    fe0: '#040814', fe1: '#0b1a2c', fe2: '#17405a', fe3: '#3a8088',
    deer: '#24304e', deerD: '#141c34', deerL: '#9cc8cc', white: '#e6faec', antlerD: '#4c6a80', ink: '#03060f', leaf: '#c8f07a',
  },
}

const plane = (f: Frame, k: number) => -Math.round((f.cam - CAM / 2) * k)

function trunk(p: Painter, x: number, w: number, base: number, c: { d: string; m: string; l: string }, salt: number, lit: number) {
  for (let y = 0; y <= base; y++) {
    const flare = Math.max(0, y - base + w * 1.1) ** 1.7 * 0.055
    const mx = x + Math.sin(y * 0.035 + salt) * w * 0.16
    const half = w / 2 + flare + (noise(y * 0.12, salt) - 0.5) * w * 0.12
    const a = Math.round(mx - half)
    const b = Math.round(mx + half)
    for (let q = a; q <= b; q++) {
      const u = lit > 0 ? (b - q) / (b - a + 1) : (q - a) / (b - a + 1) // 0 on the lit side
      p.px(q, y, u < 0.16 + noise(y * 0.22, salt + 5) * 0.14 ? c.l : u > 0.66 ? c.d : c.m)
    }
  }
}

const bushes = tidy(puffs(W + 40, 40, Array.from({ length: 34 }, (_, i): Puff => {
  const x = (i / 33) * 200
  const open = clamp(1 - Math.abs(x - 112) / 34) // the clearing stays open
  return [x, 26 + open * 9 + hash(i, 3) * 4, 8 - open * 3 + hash(i, 4) * 4, hash(i, 5) * 4]
}), { light: [0.1, -0.85, 0.4], cuts: [0.2, 0.62], rag: 2, leaf: 0.9, grain: 0.42, salt: 6 }), 1, 3)

const ground = tidy(bake(W + 40, H - FLOOR + 4, (x, y) => {
  if (y < 1.6 + Math.sin(x * 0.06) * 1.3 + noise(x * 0.3, 11)) return -1
  const near = Math.hypot((x - 110) / 46, (y - 9) / 9)
  const v = 1.02 - near * 0.62 + (rough(x * 0.07, y * 0.3, 12) - 0.5) * 0.9 - y * 0.012
  return v > 0.86 ? 4 : v > 0.6 ? 3 : v > 0.34 ? 2 : v > 0.06 ? 1 : 0
}), 2)
const canopy = tidy(puffs(W + 70, 34, Array.from({ length: 44 }, (_, i): Puff => {
  const x = (i / 43) * 230
  const edge = Math.abs(x - 122) / 110
  return [x, -1 + hash(i, 21) * 4 + edge * 12, 6 + edge * 7 + hash(i, 22) * 4, hash(i, 23) * 5]
}), { light: [0, 0.9, 0.35], cuts: [0.45, 0.82], rag: 3, leaf: 1, grain: 0.5, salt: 24 }), 1, 3)

const head = [
  '.h...h....h...h..........',
  '.h.h.h....h.h.h..........',
  '.hhh.hh..hh.hhh..........',
  '...hHhh..hhHh............',
  '.....Hh..hH..............',
  '......HhhH...............',
]
const face = [
  ['...ee.bbbb.ee............', '....eebbbbee.............', '.....bbbbbl..............', '....bbkbbbl..............', '..bbbbbbbl...............', '..kbbbbbbl...............'],
  ['......bbbb.ee............', '..eeeebbbbee.............', '.....bbbbbl..............', '....bbkbbbl..............', '..bbbbbbbl...............', '..kbbbbbbl...............'],
]
const body = [
  ['....bbbbbbl..............', '......bbbbll.............', '......bbbbbllllllllll....', '......bbbbbbbbbbbbbbbll..', '......wbbbbbbbbbbbbbbbbl.', '......wbbbbbbbbbbbbbbbbbw', '......wwbbbbbbbbbbbbbbbww', '.......wbbbbbbbbbbbbbbb.w', '.......bbbbbddddddbbbbb..', '.......bbbd......dbbbb...'],
  ['....bbbbbbl..............', '......bbbbll.............', '......bbbbbllllllllll....', '......bbbbbbbbbbbbbbbll..', '......wbbbbbbbbbbbbbbbbww', '......wbbbbbbbbbbbbbbbbbw', '......wwbbbbbbbbbbbbbbb..', '.......wbbbbbbbbbbbbbbb..', '.......bbbbbddddddbbbbb..', '.......bbbd......dbbbb...'],
]
const legs = ['.......bb.dd......bb.dd..', '.......bb.dd......bb..dd.', '.......b...d......b...d..', '.......b...d......b...d..', '.......b...d......b...d..', '......kk..kk.....kk..kk..']

/** One shaft: x where it enters at the top, how wide, and how strong it is right now. */
const shaft = (f: Frame, i: number) => {
  const beat = wave(f, 1 + (i % 3), hash(i, 31))
  return { x: 58 + i * 21 + hash(i, 32) * 9 + wave(f, 1, hash(i, 33)) * 5, w: 5 + hash(i, 34) * 8 + beat * 1.6, k: clamp(0.62 + beat * 0.55) }
}
const SLANT = 0.5 // pixels to the left for every pixel down

export default {
  title: 'Forest at first light',
  w: W,
  h: H,
  fps: 12,
  loop: 480,
  camera: CAM,
  palettes,
  layers: [
    {
      name: 'Glow',
      note: 'The opening in the trees. The brightest thing in a forest is the hole in it.',
      draw: (p, f) => {
        const { c } = f
        const cols = [c.gl4, c.gl3, c.gl2, c.gl1, c.gl0]
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
          const d = Math.hypot((x - GLOW - plane(f, 0.1)) / 1.05, (y - 38) / 0.95) + (noise2(x * 0.11, y * 0.11, 2) - 0.5) * 15
          p.px(x, y, cols[d < 13 ? 0 : d < 26 ? 1 : d < 43 ? 2 : d < 64 ? 3 : 4])
        }
      },
    },
    {
      name: 'Far trunks',
      note: 'Camera 0.25. Thin, many, almost the color of the air.',
      draw: (p, f) => {
        for (let i = 0; i < 30; i++) {
          const x = -14 + i * 6.4 + hash(i, 41) * 5
          if (Math.abs(x - GLOW) < 8) continue
          trunk(p, x + plane(f, 0.25), 1 + hash(i, 42) * 1.6, FLOOR, { d: f.c.ft, m: f.c.ft, l: f.c.ftL }, i, GLOW - x)
        }
      },
    },
    {
      name: 'Middle trunks',
      note: 'Camera 0.5. Darker, wider apart, with a lit edge toward the clearing.',
      draw: (p, f) => {
        for (let i = 0; i < 13; i++) {
          const x = -16 + i * 16 + hash(i, 43) * 9
          if (Math.abs(x - GLOW) < 15) continue
          const px = x + plane(f, 0.5)
          trunk(p, px, 4 + hash(i, 44) * 2.4, FLOOR + 1, { d: f.c.mt, m: f.c.mt, l: f.c.mtL }, i + 50, GLOW - x)
          const y = 12 + hash(i, 45) * 26 // a dead branch or two
          const s = i % 2 ? 1 : -1
          p.line(px, y + 4, px + s * 7, y, f.c.mt)
          p.line(px + s * 4, y + 1, px + s * 6, y - 4, f.c.mt)
        }
      },
    },
    {
      name: 'Undergrowth',
      note: 'Bushes as one mass with three steps. Single leaves only at the edge.',
      draw: (p, f) => stamp(p, bushes, ramp(f.c, 'bush0', 'bush1', 'bush2'), -20 + plane(f, 0.6), 30),
    },
    {
      name: 'Forest floor',
      note: 'The light pool: a bright patch with ragged edges that falls off in five steps.',
      draw: (p, f) => stamp(p, ground, ramp(f.c, 'gr0', 'gr1', 'gr2', 'gr3', 'gr4'), -20 + plane(f, 0.7), FLOOR - 4),
    },
    {
      name: 'Light shafts',
      note: 'Parallel, slanted, soft at the end. Each widens and fades on its own slow beat.',
      draw: (p, f) => {
        const pal = colors(f.c, 'deer', 'deerD', 'deerL', 'antlerD', 'leaf', 'white', 'ink')
        for (let i = 0; i < 6; i++) {
          const s = shaft(f, i)
          for (let y = 0; y < 80; y++) {
            const x0 = s.x - y * SLANT + plane(f, 0.4)
            const w = s.w * (1 + y * 0.007)
            for (let x = Math.round(x0 - w / 2); x < x0 + w / 2; x++) {
              const core = Math.abs(x - x0) < w * 0.27
              const u = (core ? 0.56 : 0.32) * s.k * (y > 58 ? 1 - (y - 58) / 24 : 1)
              if (u > 0.05) tint(p, x, y, f.c.gl3, u, pal)
            }
          }
        }
      },
    },
    {
      name: 'Stag',
      note: 'Warm on green, dark on bright, lit along the back. An ear and the tail flick, nothing else.',
      draw: (p, f) => {
        const { c } = f
        const ear = timeline(f.t, [[0, 50], [1, 3], [0, 4], [1, 3], [0, 60]] as [number, number][])
        const tail = timeline(f.t, [[0, 86], [1, 4], [0, 3], [1, 4], [0, 63]] as [number, number][])
        const dip = timeline(f.t, [[0, 90], [1, 60], [0, 90]] as [number, number][])
        const x = 78 + plane(f, 0.7)
        const y = 41
        const cols = { b: c.deer, d: c.deerD, l: c.deerL, w: c.white, h: c.antlerD, H: c.deerD, e: c.deerL, k: c.ink }
        p.rect(x + 5, y + 28, 19, 2, c.gr1)
        p.sprite(legs, cols, x, y + 22)
        p.sprite(body[tail], cols, x, y + 12)
        p.sprite(face[ear], cols, x, y + 6 + dip)
        p.sprite(head, cols, x, y + dip)
      },
    },
    {
      name: 'Motes',
      note: 'Dust is only visible where light hits it, so dots switch on inside a shaft.',
      draw: (p, f) => {
        const s = Array.from({ length: 6 }, (_, i) => shaft(f, i))
        for (let i = 0; i < 70; i++) {
          const x = hash(i, 61) * 170 - 5 + wave(f, 1 + (i % 3), hash(i, 62)) * 6
          const y = ((hash(i, 63) - cycle(f, 1 + (i % 2)) + 2) % 1) * 78
          const lit = s.some((a) => a.k > 0.3 && Math.abs(x - (a.x - y * SLANT + plane(f, 0.4))) < a.w / 2)
          if (lit) p.px(x, y, i % 4 ? f.c.gl3 : f.c.gl4)
        }
      },
    },
    {
      name: 'Falling leaves',
      note: 'They swing left and right, and hang still for a moment at each end of the swing.',
      draw: (p, f) => {
        for (let i = 0; i < 6; i++) {
          const u = cycle(f, 2, hash(i, 71))
          const sw = Math.sin(u * Math.PI * 2 * 5)
          const x = 30 + hash(i, 72) * 105 + sw * 6
          const y = u * 92 - 4 + Math.abs(sw) * -2
          p.px(x, y, f.c.leaf)
          p.px(x + (Math.cos(u * Math.PI * 10) > 0 ? 1 : -1), y + (Math.abs(sw) > 0.6 ? 0 : 1), f.c.leaf)
        }
      },
    },
    {
      name: 'Giant trunks',
      note: 'Camera 1.2. Bark in long broken strips, moss on one side, roots that grip the ground.',
      draw: (p, f) => {
        const { c } = f
        for (const [x, w, salt] of [[18, 19, 3], [151, 23, 8], [-24, 16, 5], [190, 18, 6]]) {
          const px = x + plane(f, 1.2)
          const s = x < GLOW ? 1 : -1
          for (let y = 0; y < H; y++) {
            const flare = Math.max(0, y - 56) ** 1.75 * 0.035
            const mx = px + Math.sin(y * 0.03 + salt) * 2.4
            const half = w / 2 + flare + (noise(y * 0.09, salt) - 0.5) * 2
            for (let q = Math.round(mx - half); q <= mx + half; q++) {
              const u = ((q - mx) / half) * s // 1 = toward the light
              const strip = noise2((q - mx) * (w / (2 * half)) * 0.62, y * 0.055, salt)
              const crack = noise2((q - mx) * (w / (2 * half)) * 0.9 + 40, y * 0.09, salt + 1)
              let col = u > 0.86 ? c.nt3 : u > 0.42 ? (strip > 0.5 ? c.nt2 : c.nt1) : u > -0.35 ? (strip > 0.56 ? c.nt2 : c.nt1) : strip > 0.62 ? c.nt1 : c.nt0
              if (crack < 0.24 && u < 0.86) col = c.nt0
              if (u > 0.5 && u < 0.95 && noise2(q * 0.3, y * 0.14, salt + 2) > 0.66 - y * 0.0016) col = u > 0.78 ? c.fe3 : c.moss
              p.px(q, y, col)
            }
          }
        }
      },
    },
    {
      name: 'Canopy',
      note: 'Camera 1.3. A dark ragged roof. It shades the top so the eye stays on the clearing.',
      draw: (p, f) => stamp(p, canopy, ramp(f.c, 'fe0', 'fe1', 'fe2'), -35 + plane(f, 1.3), -4),
    },
    {
      name: 'Ferns',
      note: 'Camera 1.5. Curved stems with leaflets that shrink to the tip. Tips bend, roots stay.',
      draw: (p, f) => {
        const { c } = f
        const o = plane(f, 1.5)
        p.terrain((x) => 88 - Math.abs(x - 86) ** 1.5 * 0.007 + noise((x - o) * 0.2, 81) * 2, H, c.fe0)
        for (let i = 0; i < 64; i++) {
          const x0 = -30 + hash(i, 82) * 220
          if (Math.abs(x0 - 88) < 26 && i % 5) continue
          const len = (Math.abs(x0 - 88) < 30 ? 7 : 11) + hash(i, 83) * 12
          const dir = (hash(i, 84) - 0.5) * 2
          const front = i > 34
          for (let k = 0; k < len; k++) {
            const u = k / len
            const x = x0 + o + dir * u * len * 0.8 + wave(f, 5, x0 * 0.008) * u * u * 2
            const y = 90 - Math.sin(u * 1.9) * len * 0.95
            const l = Math.sin(Math.min(1, u * 1.1 + 0.12) * Math.PI) * len * 0.2
            p.px(x, y, front ? c.fe2 : c.fe1)
            if (k % 3 !== 2) for (let q = 1; q <= l; q++) {
              p.px(x - q, y + q * 0.6, front && k % 3 === 0 && q > l * 0.4 ? c.fe3 : front ? c.fe2 : c.fe1)
              p.px(x + q, y + q * 0.6, front && k % 3 === 0 ? c.fe2 : c.fe1)
            }
          }
        }
      },
    },
  ],
} satisfies SceneDef
