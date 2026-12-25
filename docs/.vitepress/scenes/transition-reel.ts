// A traveler walks between two places through four transitions: iris, dither wipe, tile wipe, blade wipe.
import { bayer, clamp, cycle, easeIn, easeInOut, easeOut, hash, noise, Painter, wave, type Frame, type Pal, type SceneDef } from './_painter.ts'

const W = 160
const H = 90
const FLOOR = 72
const HERO = { x: 74, y: FLOOR - 21 }
const IRIS = 38
const DITHER = 98
const TILES = 158
const BLADE = 222

const palettes: Record<string, Pal> = {
  Journey: {
    sky0: '#4d86c4', sky1: '#7db1dc', sky2: '#b3d7ea', sky3: '#e3f1f0', cloud: '#f7fbf8', cloudD: '#c9dfee',
    far: '#9fbedb', farS: '#e9f3f6', mid: '#5f86ad', midS: '#c3dcec', pineD: '#234560', pine: '#2f6170', snowL: '#f2f8f8', snow: '#c8ddec', snowD: '#8fb0cf', rockD: '#3d4f70',
    v0: '#0f0c22', v1: '#1c1638', v2: '#2d2352', v3: '#46366f', v4: '#6d5794', pool: '#123a5c', poolL: '#2f86a8',
    q0: '#7a2f86', q1: '#c04fa8', q2: '#f58fc4', q3: '#ffe0f0', a0: '#1f7a8c', a1: '#46c4c4', a2: '#b8f7e6', shroom: '#5ad0b0',
    cloak: '#c9463f', cloakL: '#ee7c4c', cloakD: '#7a2a3c', hat: '#5a3a2e', hatL: '#8d5f41', skin: '#e9b58c', lamp: '#ffd873', boot: '#33222b', ink: '#0a0815', edge: '#ffe9a8',
  },
}
/** Which place shows at a pixel (0 = snow pass, 1 = cave). Transitions only ever edit this one answer. */
function place(t: number, x: number, y: number): number {
  if (t < IRIS + 12) return 0
  if (t < DITHER) return 1
  if (t < DITHER + 20) return wipe(t, x) > bayer(x, y) ? 0 : 1
  if (t < TILES) return 0
  if (t < TILES + 32) return tile(t, x, y) > 0 ? 1 : 0
  if (t < BLADE) return 1
  return t >= BLADE + 14 || Math.abs(diag(x, y)) < bladeGap(t) ? 0 : 1
}
/** Dither wipe: 0 … 1 density in a band 48 px wide that crosses in twenty ticks. */
const wipe = (t: number, x: number) => clamp((((t - DITHER) / 19) * (W + 48) - x) / 48)
/** Tile wipe: each 10 px tile closes (negative) then opens (positive), later toward the lower right. */
function tile(t: number, x: number, y: number) {
  const cx = Math.floor(x / 10)
  const cy = Math.floor(y / 10)
  const u = (t - TILES - 8 - (cx + cy) * 0.62) / 8
  return u
}
const diag = (x: number, y: number) => (x - 80) * 0.5 + (y - 45) * 0.86
const bladeGap = (t: number) => (t < BLADE + 3 ? 0 : easeIn((t - BLADE - 2) / 12) * 84)
const irisR = (t: number) => {
  const a = t - IRIS
  if (a < 0 || a >= 24) return 999
  if (a < 7) return 100 - easeInOut(a / 7) * 82 // closes to a peephole
  if (a < 10) return 18 // holds on the hero
  if (a < 12) return [9, 0][a - 10]
  return easeIn((a - 11) / 12) * 104
}

function pineTree(m: Painter, x: number, y: number, h: number, c: Pal, body: string, snow: string) {
  for (let i = 0; i < h; i++) {
    const w = Math.floor(i * 0.24 + ((i % 5) / 5) * 2.2)
    for (let k = -w; k <= w; k++) m.px(x + k, y - h + i, i % 5 < 2 && k > -w * 0.2 && w ? snow : body)
  }
  m.rect(x - 1, y, 2, 2, c.rockD)
}
const wrap = (v: number, n: number) => ((v % n) + n) % n

const layersA = {
  sky(m: Painter, f: Frame) {
    const { c } = f
    m.gradient(0, 60, [c.sky0, c.sky1, c.sky2, c.sky3], 0.45)
    for (let i = 0; i < 4; i++) {
      const x0 = wrap(hash(i, 1) * 220 - cycle(f, 1) * 220, 220) - 50
      const y = 9 + i * 7
      const n = 30 + i * 6
      for (let x = 0; x < n; x++) {
        const e = Math.sin((x / (n - 1)) * Math.PI) ** 0.7
        const up = Math.round(e * (1 + noise(x * 0.24, i + 3) * 6))
        for (let k = -1; k < up; k++) m.px(x0 + x, y - k, k < up * 0.35 ? c.cloudD : c.cloud)
      }
    }
  },
  peaks(m: Painter, f: Frame) {
    const { c } = f
    const range = (speed: number, base: number, amp: number, peaks: number, rock: string, snow: string, seed: number) => {
      const off = cycle(f, speed) * W
      for (let x = 0; x < W; x++) {
        const u = wrap(x + off, W)
        let top = 99
        let px0 = 0
        for (let i = -1; i <= peaks; i++) {
          const k = wrap(i, peaks)
          const cx = ((i + 0.2 + hash(k, seed) * 0.6) / peaks) * W
          const v = base - amp * (0.6 + hash(k, seed + 1) * 0.4) + Math.abs(u - cx) * 0.85
          if (v < top) {
            top = v
            px0 = cx
          }
        }
        top += Math.sin(u * 0.55) * 0.8 + Math.sin((u / W) * Math.PI * 2 * 31) * 0.8
        for (let y = Math.max(0, Math.round(top)); y < FLOOR; y++) {
          const d = y - top
          const edge = px0 + Math.sin(y * 0.8 + px0) * 2
          const lit = u < edge
          m.px(x, y, d < amp * 0.42 + Math.sin(u * 0.9) * 3 && (lit || d < 4) ? snow : lit && d < amp * 0.7 && Math.sin(u * 1.1 + y * 0.6) > 0.55 ? snow : rock)
        }
      }
    }
    range(1, 58, 40, 4, c.far, c.farS, 21)
    range(2, 66, 26, 5, c.mid, c.midS, 31)
    for (let i = 0; i < 16; i++) {
      const x = wrap(i * 11.25 + hash(i, 41) * 6 - cycle(f, 3) * 180, 180) - 10
      pineTree(m, Math.round(x), FLOOR - 2, 12 + Math.floor(hash(i, 42) * 12), c, i % 2 ? c.pineD : c.pine, c.midS)
    }
  },
  path(m: Painter, f: Frame) {
    const { c } = f
    const off = cycle(f, 4) * W
    for (let x = 0; x < W; x++) {
      const u = ((x + off) / W) * Math.PI * 2
      const top = FLOOR - 1 + Math.sin(u * 2) * 0.8
      for (let y = Math.round(top); y < H; y++) {
        const d = y - top
        m.px(x, y, d < 3 ? c.snowL : d < 7 + Math.sin(u * 7) * 1.5 ? c.snow : d < 13 + Math.sin(u * 5 + 1) * 2 ? c.snowD : c.rockD)
      }
    }
    for (let i = 0; i < 26; i++) {
      // snowfall with a sideways sway
      const v = cycle(f, 3 + (i % 3), hash(i, 51))
      m.px(wrap(hash(i, 52) * W - cycle(f, 2) * W + Math.sin(v * 9 + i) * 3, W), v * 94 - 2, c.cloud)
    }
  },
}
function crystal(m: Painter, x: number, y: number, h: number, lean: number, lo: string, mi: string, hi: string) {
  for (let i = 0; i < h; i++) {
    const w = Math.min(h * 0.16 + 0.6, (h - i) * 0.55)
    const cx = x + (i / h) * lean
    for (let k = -Math.round(w); k <= w; k++) m.px(cx + k, y - i, k < -w * 0.3 ? hi : k < w * 0.4 ? mi : lo)
  }
}
const layersB = {
  sky(m: Painter, f: Frame) {
    const { c } = f
    m.rect(0, 0, W, H, c.v1)
    const off = cycle(f, 1) * W
    for (let x = 0; x < W; x++) {
      const u = ((x + off) / W) * Math.PI * 2
      const lo = 58 + Math.sin(u * 3) * 5 + Math.sin(u * 11) * 1.5
      const hi = 20 + Math.sin(u * 2 + 1) * 7 + Math.abs(Math.sin(u * 9)) * 6
      for (let y = Math.round(hi); y < lo; y++) m.px(x, y, c.v2)
      if (Math.sin(u * 5) > -0.2) m.px(x, hi, c.v3)
    }
    const gx = 112
    m.dither(gx - 60, 0, 120, 74, c.v3, (x, y) => (m.get(x, y) === parseInt(c.v2.slice(1), 16) ? 0.95 - Math.hypot(x - gx, (y - 44) * 1.3) / (42 + wave(f, 4) * 2) : 0))
    for (let i = 0; i < 6; i++) {
      const x = wrap(i * 30 + hash(i, 61) * 14 - off, 180) - 10
      crystal(m, x, 62, 8 + hash(i, 62) * 10, (hash(i, 63) - 0.5) * 8, c.v3, c.v4, c.q0)
    }
  },
  peaks(m: Painter, f: Frame) {
    const { c } = f
    const off = cycle(f, 2) * W
    for (let x = 0; x < W; x++) {
      const u = ((x + off) / W) * Math.PI * 2
      const spike = Math.max(0, Math.sin(u * 7)) ** 5 * 13 + Math.max(0, Math.sin(u * 4 + 2)) ** 8 * 20
      const d = 9 + Math.sin(u * 2) * 3 + spike
      for (let y = 0; y < d; y++) m.px(x, y, y > d - 2 ? c.v2 : c.v0)
    }
    const p3 = cycle(f, 3) * 180
    for (let i = 0; i < 5; i++) {
      const x = wrap(i * 36 + hash(i, 71) * 12 - p3, 180) - 10
      const teal = i % 2
      const [a, b, d] = teal ? [c.a0, c.a1, c.a2] : [c.q0, c.q1, c.q2]
      m.dither(x - 20, FLOOR - 34, 40, 36, teal ? c.a0 : c.q0, (q, r) => 0.5 - Math.hypot(q - x, (r - FLOOR + 10) * 0.9) / 34)
      crystal(m, x - 6, FLOOR, 13, -6, a, b, d)
      crystal(m, x + 6, FLOOR, 16, 7, a, b, d)
      crystal(m, x, FLOOR, 25, 1, a, b, d)
      if ((f.t + i * 13) % 40 < 3) m.px(x - 2, FLOOR - 16, c.q3)
    }
  },
  path(m: Painter, f: Frame) {
    const { c } = f
    const off = cycle(f, 4) * W
    for (let x = 0; x < W; x++) {
      const u = ((x + off) / W) * Math.PI * 2
      const top = FLOOR - 1 + Math.sin(u * 2) * 0.8
      const q = (((u * 3) / (Math.PI * 2)) % 1) * 53 - 26 // three oval pools per width
      const pool = Math.abs(q) < 17 ? Math.sqrt(1 - (q / 17) ** 2) * 3.4 : 0
      for (let y = Math.round(top); y < H; y++) {
        const d = y - top
        if (Math.abs(d - 10) < pool) m.px(x, y, d - 10 < -pool + 1 ? c.v0 : Math.sin(q * 0.5 + y * 2.4 + Math.floor(f.t / 5) * 0.785) > 0.72 ? c.poolL : c.pool)
        else m.px(x, y, d < 1 ? c.v4 : d < 3 ? c.v3 : d < 8 + Math.sin(u * 8) * 2 ? c.v2 : c.v1)
      }
    }
    for (let i = 0; i < 8; i++) {
      const x = wrap(i * 20 + hash(i, 81) * 9 - off, W)
      m.rect(x, FLOOR - 4, 1, 3, c.v4)
      m.rect(x - 1, FLOOR - 5, 3, 1, c.shroom)
      m.px(x, FLOOR - 6, c.a2)
    }
    for (let i = 0; i < 14; i++) {
      const v = cycle(f, 2 + (i % 2), hash(i, 82))
      m.px(hash(i, 83) * W + Math.sin(v * 7 + i) * 5, FLOOR - v * 60, i % 2 ? c.q2 : c.a1)
    }
  },
}
/** Paint one layer of both places, each only where that place is showing. */
function both(p: Painter, f: Frame, k: 'sky' | 'peaks' | 'path') {
  layersA[k](p2(p, f, 0), f)
  layersB[k](p2(p, f, 1), f)
}
class Masked extends Painter {
  to: Painter
  f: Frame
  side: number
  constructor(to: Painter, f: Frame, side: number) {
    super(to.w, to.h)
    this.buf = to.buf
    this.to = to
    this.f = f
    this.side = side
  }
  px(x: number, y: number, c: string) {
    x = Math.round(x)
    y = Math.round(y)
    if (x >= 0 && y >= 0 && x < this.w && y < this.h && place(this.f.t, x, y) === this.side) this.to.px(x, y, c)
  }
}
const p2 = (p: Painter, f: Frame, side: number) => new Masked(p, f, side)

const top = [
  '......HHHH......', '.....HhhhhH.....', '....HhhhhhhH....', '..HHHHHHHHHHHH..', '....kksssk......', '....cksksk......', '...cccssss......',
  '..cCCcccccc.....', '..cCCCccccccs...', '.cCCCcccccdcs...', '.cCCccccccd.l...', '.cCCccccccdlLl..', '.cCcccccccdlLl..', '.cCcccccccd.l...', 'ccCccccccdd.....', 'cccccccccd......',
]
const legs = [
  ['.ccccccccd......', '...bb..bbb......', '..bb.....bb.....', '..bb......bb....', '.bbb......bbb...'],
  ['.ccccccccd......', '....bb.bb.......', '....bb..bb......', '...bb...bb......', '...bbb..bbb.....'],
  ['.ccccccccd......', '.....bbb........', '.....bbb........', '.....bbb........', '.....bbbb.......'],
  ['.ccccccccd......', '....bbbb........', '...bb..bb.......', '...bb..bb.......', '....bb.bbb......'],
]

export default {
  title: 'Four ways to change place',
  w: W, h: H, fps: 15, loop: 240, poster: 106, palettes,
  layers: [
    { name: 'Far view', note: 'Sky and clouds in the pass, the back wall in the cave. Slowest scroll.', draw: (p, f) => both(p, f, 'sky') },
    { name: 'Middle view', note: 'Peaks and pines, or glowing crystals. Scrolls two to three times as fast.', draw: (p, f) => both(p, f, 'peaks') },
    { name: 'Path', note: 'The floor line stays at the same height in both places, so the walk never breaks.', draw: (p, f) => both(p, f, 'path') },
    {
      name: 'Traveler',
      note: 'Keeps walking through every transition. That is what ties the two places together.',
      draw: (p, f) => {
        const { c, t } = f
        const k = Math.floor(t / 5) % 4
        const cave = place(t, HERO.x + 8, HERO.y + 10)
        const bob = k % 2 ? 1 : 0
        const pal = { H: cave ? c.hat : c.hatL, h: c.hat, k: c.ink, s: c.skin, c: cave ? c.cloakD : c.cloak, C: cave ? c.cloak : c.cloakL, d: c.cloakD, l: c.boot, L: c.lamp, b: c.boot }
        p.ellipse(HERO.x + 7, FLOOR, 7, 1.2, cave ? c.v1 : c.snowD)
        if (cave) p.dither(HERO.x - 6, HERO.y - 8, 38, 32, c.lamp, (x, y) => 0.42 - Math.hypot(x - HERO.x - 12, y - HERO.y - 11) / 24)
        p.sprite(legs[k], pal, HERO.x, HERO.y + 16)
        p.sprite(top, pal, HERO.x, HERO.y - bob + 1)
      },
    },
    {
      name: 'Iris',
      note: 'A circle closes on the hero, waits three ticks at peephole size, shuts, then opens on the new place.',
      draw: (p, f) => {
        const r = irisR(f.t)
        if (r > 200) return
        const cx = HERO.x + 7
        const cy = HERO.y + 10
        for (let y = 0; y < H; y++)
          for (let x = 0; x < W; x++) {
            const d = Math.hypot(x - cx, y - cy)
            if (d > r) p.px(x, y, d < r + 1.6 && r > 2 ? f.c.edge : f.c.ink)
          }
      },
    },
    {
      name: 'Dither wipe',
      note: 'A 48-pixel band of ordered dither sweeps across. Nothing goes black, so it feels gentle.',
      draw: (p, f) => {
        const { t, c } = f
        if (t < DITHER || t >= DITHER + 20) return
        for (let y = 0; y < H; y++)
          for (let x = 0; x < W; x++) {
            const u = wipe(t, x)
            if (u > 0.02 && u < 0.98 && u > bayer(x, y) && u - 0.13 < bayer(x, y)) p.px(x, y, c.edge) // glittering front
          }
      },
    },
    {
      name: 'Tile wipe',
      note: 'Each ten-pixel tile shuts and opens like a small shutter. The start delay runs along the diagonal.',
      draw: (p, f) => {
        const { t, c } = f
        if (t < TILES || t >= TILES + 32) return
        for (let y = 0; y < H; y++)
          for (let x = 0; x < W; x++) {
            const u = tile(t, x, y)
            if (u <= -1 || u >= 1) continue
            const d = Math.abs((x % 10) - 4.5) + Math.abs((y % 10) - 4.5) // diamond distance inside the tile
            const open = Math.abs(u) * 10
            if (d >= open) p.px(x, y, d < open + 1 ? c.q1 : c.ink)
          }
      },
    },
    {
      name: 'Blade wipe',
      note: 'A bright cut for three ticks, then the two halves of the old picture slide apart.',
      draw: (p, f) => {
        const { t, c } = f
        const a = t - BLADE
        if (a < 0 || a >= 14) return
        const g = bladeGap(t)
        const reach = easeOut(clamp((a + 1) / 3))
        for (let y = 0; y < H; y++)
          for (let x = 0; x < W; x++) {
            const d = Math.abs(diag(x, y))
            const along = ((x - 80) * 0.86 - (y - 45) * 0.5 + 92) / 184
            if (a < 3 ? d < 1.4 - Math.abs(along - 0.5) * 1.6 + a * 0.4 && along < reach : d >= g && d < g + 2.2) p.px(x, y, a < 3 || d < g + 1 ? c.cloud : c.edge)
          }
      },
    },
  ],
} satisfies SceneDef
