// Lab reference: a summoning in five beats on a 64×64 canvas.
import { bayer, clamp, easeIn, easeOut, hash, noise, wave, type Painter, type Pal, type SceneDef } from './_painter.ts'
import { backOut, envelope, rampIndex, relight, shock, span } from './_vfx.ts'

const N = 64
const CX = 31.5
const CY = 50
const RX = 25
const RY = 8.5
// five beats
const DRAW = 6
const RUNES = 22
const GATHER = 34
const RELEASE = 42
const FORM = 47
const FADE = 78

const palettes: Record<string, Pal> = {
  Moon: {
    w0: '#0c0d1f', w1: '#141733', w2: '#1f2549', w3: '#313a66', w4: '#4c5a8a', l1: '#2c7590', l2: '#5cc0c8', l3: '#b5f2e4',
    e0: '#1b4a78', e1: '#2a86ac', e2: '#5fd3d6', e3: '#c4fbe9', e4: '#fbfff6',
    d: '#28508c', m: '#4b8fc4', l: '#9adcea', gold: '#ffc95c', candle: '#e9dcc0', flame: '#ff9a4a', ink: '#060714',
  },
  Ember: {
    w0: '#150b18', w1: '#241226', w2: '#391e36', w3: '#573049', w4: '#7d4a5c', l1: '#a5483c', l2: '#ea8a42', l3: '#ffd98a',
    e0: '#7a2440', e1: '#c94438', e2: '#ff9440', e3: '#ffdf85', e4: '#fffdf0',
    d: '#8a2f45', m: '#d2603f', l: '#ffb65c', gold: '#8fe0e8', candle: '#e4d2c2', flame: '#ffd05c', ink: '#0a050d',
  },
}
const half = {
  up: [
    '.ll......l....', 'lmml.....ll...', 'lmmml....lml..', 'lmdmml...lmmll', 'llmdmml..lmmmm', '.lmmdmml.wwwmm', '.llmmdmmlwkewm', '..lmmmdmmwewwm', '..llmmmdmmwwmh', '...lmmmmdmmmhh',
    '....lmmmmdmmmh', '.....ddmmmlmlm', '.......dmmmlml', '........dmlmlm', '........ddmmlm', '.........ddmmm', '..........dddm', '.........h.hdd', '............dd', '.............d',
  ],
  down: [
    '.........l....', '.........ll...', '.........lml..', '....llll.lmmll', '..llmmmmllmmmm', '.lmmmmmmmwwwmm', 'lmmddmmmmwkewm', 'lmd..ddmmwewwm', 'lm....dmmmwwmh', 'lm....dmmmmmhh',
    'l.....ddmmmmmh', '.......dmmlmlm', '.......dmmmlml', '........dmlmlm', '........ddmmlm', '.........ddmmm', '..........dddm', '.........h.hdd', '............dd', '.............d',
  ],
}
const mirror = (rows: string[]) => rows.map((r) => r + [...r].reverse().join(''))
const owl = { up: mirror(half.up), down: mirror(half.down) }
// small invented marks, 3 wide and 4 high
const marks = [['#.#', '.#.', '.#.', '#.#'], ['##.', '.#.', '.##', '.#.'], ['#.#', '###', '.#.', '##.'], ['#..', '##.', '#.#', '#..'], ['.#.', '#.#', '.#.', '###'], ['#..', '.##', '##.', '..#'], ['#.#', '#.#', '.#.', '.#.'], ['.##', '#..', '###', '..#']]

/** How brightly the circle lights the room, 0 … 1. */
function power(t: number) {
  if (t < RUNES) return 0.28 * clamp((t - DRAW) / 14)
  if (t < GATHER) return 0.28 + 0.22 * ((t - RUNES) / 12)
  if (t < RELEASE - 3) return 0.5 + 0.15 * ((t - GATHER) / 5)
  if (t < RELEASE) return 0.2 // the inhale
  if (t < RELEASE + 3) return 1
  if (t < FADE) return 0.62 + 0.38 * clamp(1 - (t - RELEASE - 3) / 14)
  return 0.62 * clamp(1 - (t - FADE) / 13)
}
const ringPoint = (a: number, k = 1): [number, number] => [CX + Math.cos(a) * RX * k, CY + Math.sin(a) * RY * k]
const hover = (t: number) => Math.round(Math.sin((t - FORM) * 0.26) * 1.4)

export default {
  title: 'Summoning the spirit owl',
  w: N, h: N, fps: 12, loop: 96, poster: 64, palettes,
  layers: [
    {
      name: 'Chamber',
      note: 'Five dark stone colors. One drawing that never changes.',
      draw: (p, { c }) => {
        for (let y = 0; y < 40; y++)
          for (let x = 0; x < N; x++) {
            const row = Math.floor(y / 5)
            const joint = y % 5 === 4 || (x + (row % 2) * 5) % 10 === 0
            p.px(x, y, joint ? c.w0 : hash(row * 9 + Math.floor((x + (row % 2) * 5) / 10), 3) > 0.6 ? c.w2 : c.w1)
          }
        // round niche in the middle of the wall
        p.disc(CX, 21, 18, c.w3)
        p.rect(13, 21, 38, 19, c.w3)
        p.disc(CX, 21, 16, c.w0)
        p.rect(16, 21, 32, 19, c.w0)
        p.disc(CX, 22, 14.5, c.w1)
        p.rect(17, 22, 30, 18, c.w1)
        for (const x of [3, 55]) {
          p.rect(x, 0, 6, 40, c.w2)
          p.rect(x, 0, 2, 40, c.w3)
          p.rect(x + 5, 0, 1, 40, c.w0)
          p.rect(x - 1, 37, 8, 3, c.w3)
          p.rect(x - 1, 37, 8, 1, c.w4)
        }
        for (let y = 40; y < N; y++)
          for (let x = 0; x < N; x++) {
            const k = [40, 43, 47, 53, 61].filter((v) => v <= y)
            const top = k[k.length - 1]
            const u = (x - CX) / (0.6 + (y - 40) * 0.04) + (k.length % 2) * 6 + 300
            p.px(x, y, y === top || u % 12 < 0.9 ? c.w0 : hash(k.length * 50 + Math.floor(u / 12), 4) > 0.55 ? c.w3 : c.w2)
          }
      },
    },
    {
      name: 'Room light',
      note: 'Follows the plan of the five beats: rises, dips for three ticks, jumps, then fades.',
      draw: (p, { c, t }) => {
        const v = power(t)
        if (v <= 0) return
        relight(p, rampIndex(c, [['w0', 'w1', 'w2', 'w3', 'w4', 'l1', 'l2', 'l3']]), (x, y) => v * 5.4 * clamp(1 - Math.hypot(x - CX, (y - CY) * (y > CY ? 1.7 : 0.8)) / (20 + v * 28)))
      },
    },
    {
      name: 'Candles',
      note: 'They burn quietly and lean away when the pillar bursts.',
      draw: (p, f) => {
        const { c, t } = f
        for (const [x, y, s] of [[5, 47, -1], [58, 47, 1], [10, 58, -1], [53, 58, 1]]) {
          p.rect(x, y - 3, 2, 4, c.candle)
          p.rect(x - 1, y + 1, 4, 1, c.w0)
          const lean = t >= RELEASE && t < RELEASE + 6 ? s * 2 : wave(f, 8, x * 0.13) > 0.5 ? 1 : 0
          p.rect(x, y - 5, 2, 2, c.flame)
          p.px(x + (lean > 0 ? 1 : 0) + (Math.abs(lean) > 1 ? s : 0), y - 6, c.flame)
          p.px(x, y - 4, c.e4)
        }
      },
    },
    {
      name: 'Circle',
      note: 'Beat 1: two strokes start at the back and meet in front. A bright tip leads each stroke.',
      draw: (p, { c, t }) => {
        const u = easeOut(clamp((t - DRAW) / 14))
        if (u <= 0) return
        const gone = clamp((t - FADE) / 13)
        const hot = t >= RELEASE && t < RELEASE + 10
        const n = 180
        for (let i = 0; i <= n * u; i++)
          for (const s of [-1, 1]) {
            const a = -Math.PI / 2 + s * (i / n) * Math.PI
            if (gone && noise(i * 0.22, s + 6) < gone * 1.15) continue
            const tip = u < 1 && i > n * u - 7
            const [x, y] = ringPoint(a)
            p.px(x, y, tip ? c.e4 : hot ? c.e3 : c.e2)
            const [q, r] = ringPoint(a, 0.7)
            if (u > 0.4 && i < n * (u - 0.4) / 0.6) p.px(q, r, hot ? c.e2 : c.e1)
          }
        // turning triangle inside, only after the ring is closed
        if (t >= RUNES && !(gone > 0.4)) {
          const k = clamp((t - RUNES) / 10)
          for (let i = 0; i < 3; i++) {
            const a0 = -Math.PI / 2 + (i * Math.PI * 2) / 3 + t * 0.065
            const [x0, y0] = ringPoint(a0, 0.68)
            const [x1, y1] = ringPoint(a0 + (Math.PI * 2) / 3, 0.68)
            p.line(x0, y0, x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, hot ? c.e3 : c.e1)
          }
        }
      },
    },
    {
      name: 'Pillar back',
      note: 'Beat 4: the column of light starts at full width and thins, never the other way round.',
      draw: (p, { c, t }) => {
        const a = t - RELEASE
        if (a < 0 || a >= 14) return
        const w = [16, 20, 19][a] ?? 18 * (1 - (a - 3) / 11)
        for (let y = 0; y < CY + 5; y++)
          for (let x = Math.floor(CX - w - 5); x <= CX + w + 5; x++) {
            const d = Math.abs(x - CX) / w
            const flare = (y / CY) ** 6 * 0.25
            const streak = noise(x * 0.7, 11) * 0.3 + noise(y * 0.12 + a * 0.9 + x * 0.05, 12) * 0.16
            const v = 1.06 + flare - d - streak * (a < 3 ? 0.5 : 1)
            if (v <= 0 || y > CY + 4 * Math.sqrt(Math.max(0, 1.1 - d * d))) continue // rounded foot
            const col = v > 0.72 ? c.e4 : v > 0.46 ? c.e3 : v > 0.22 ? c.e2 : c.e1
            if (v > 0.12 || v * 8 > bayer(x, y)) p.px(x, y, col)
          }
      },
    },
    {
      name: 'Owl',
      note: 'White silhouette for five ticks, flat color for three, then full color. It leaves as sparks.',
      draw: (p, { c, t }) => {
        if (t < FORM || t >= FADE + 11) return
        const a = t - FORM
        const y = 15 + hover(t) - Math.round(a < 6 ? (1 - backOut(clamp(a / 6))) * -8 : 0)
        const rows = Math.floor(a / 5) % 2 ? owl.down : owl.up
        const pal = { l: c.l, m: c.m, d: c.d, w: c.e3, k: c.ink, e: c.gold, h: c.gold }
        const gone = clamp((t - FADE) / 11)
        const cut = rows.map((r, j) => [...r].map((ch, i) => (gone && noise(i * 0.45 + 3, 14) * 0.6 + noise(j * 0.45, 15) * 0.4 + (1 - j / 20) * 0.35 < gone * 1.3 ? '.' : ch)).join(''))
        p.sprite(cut, pal, 18, y, a < 5 ? { solid: c.e4 } : a < 8 ? { solid: c.l } : gone > 0.25 ? { solid: gone > 0.6 ? c.e2 : c.l } : {})
        if (a > 14 && t < FADE && a % 24 < 2) p.rect(18, y + 6, 28, 1, c.m) // blink
      },
    },
    {
      name: 'Circle flash',
      note: 'Beat 3 and 4: rings run inward, stop, then one wide ring runs out over the floor.',
      draw: (p, { c, t }) => {
        for (const s of [GATHER - 4, GATHER, GATHER + 3]) {
          const u = span(t, s, 5)
          if (u >= 0) shock(p, CX, CY, RX * (0.95 - easeIn(u) * 0.8), RY * (0.95 - easeIn(u) * 0.8), 1.2, u > 0.5 ? c.e4 : c.e3)
        }
        if (t >= RELEASE - 3 && t < RELEASE) p.ellipse(CX, CY, 3, 1.3, c.e4)
        const a = t - RELEASE
        if (a >= 0 && a < 10) {
          const u = easeOut(a / 10)
          shock(p, CX, CY, 12 + u * 34, 4 + u * 12, 3 - u * 2, a < 4 ? c.e4 : c.e2, u * 0.55, 4)
        }
      },
    },
    {
      name: 'Runes',
      note: 'Beat 2: eight marks light up one after another, white first, then settle and float.',
      draw: (p, { c, t }) => {
        for (let i = 0; i < 8; i++) {
          const on = RUNES + i * 1.5
          if (t < on) continue
          const out = FADE + 2 + i
          if (t >= out + 5) continue
          const a = (((i * 3) % 8) / 8) * Math.PI * 2 + 0.39
          const [x, y] = ringPoint(a)
          const age = t - on
          const lift = Math.min(4, age * 0.5) + (t >= RELEASE && t < RELEASE + 8 ? 3 : 0) + (t > out ? (t - out) * 1.5 : 0) + (Math.sin(t * 0.3 + i) > 0 ? 1 : 0)
          const col = age < 2 ? c.e4 : t > out ? c.e1 : t >= RELEASE && t < RELEASE + 9 ? c.e4 : c.e3
          marks[i].forEach((r, j) => [...r].forEach((ch, k) => ch === '#' && p.px(x - 1 + k, y - 3 + j - lift, col)))
          if (age > 3 && t < out) p.px(x, y + 1, c.e1)
        }
      },
    },
    {
      name: 'Motes',
      note: 'They rise while the circle charges, get sucked in, burst out, and drift away with the owl.',
      draw: (p, { c, t }) => {
        for (let i = 0; i < 18; i++) {
          const u = span(t, RUNES + hash(i, 21) * 9, 11)
          if (u < 0) continue
          const a = hash(i, 22) * 6.28
          const d = 1.25 * (1 - easeIn(u))
          p.px(CX + Math.cos(a) * RX * d, CY + Math.sin(a) * RY * d - Math.sin(u * Math.PI) * 12, u > 0.6 ? c.e4 : c.e2)
        }
        for (let i = 0; i < 26; i++) {
          const u = span(t, RELEASE + hash(i, 23) * 3, 12 + hash(i, 24) * 12)
          if (u < 0) continue
          const a = hash(i, 25) * 6.28
          const d = easeOut(u) * (14 + hash(i, 26) * 20)
          p.px(CX + Math.cos(a) * d, 30 + Math.sin(a) * d * 0.9 + u * u * 14, u < 0.35 ? c.e4 : u < 0.7 ? c.e2 : c.e0)
        }
        for (let i = 0; i < 24; i++) {
          const u = span(t, FADE + hash(i, 27) * 6, 11)
          if (u < 0) continue
          p.px(20 + hash(i, 28) * 24 + Math.sin(u * 5 + i) * 3, 34 - hash(i, 29) * 18 - easeIn(u) * 14, u < 0.5 ? c.e3 : c.e1)
        }
        const e = envelope(t, FORM + 6, FORM + 12, FADE - 4, FADE + 4)
        if (e) for (let i = 0; i < 6; i++) p.px(CX + Math.cos(t * 0.13 + i * 1.047) * 19, 30 + Math.sin(t * 0.13 + i * 1.047) * 6 + i - 3, i % 2 ? c.e3 : c.e2)
      },
    },
  ],
} satisfies SceneDef
