// One hammer blow, twice: left without screen effects, right with all of them. Same drawings, same swing.
import { clamp, cycle, easeOut, hash, lerp, noise, Painter, wave, type Frame, type Pal, type SceneDef } from './_painter.ts'
import { shock, thrown, type Pt } from './_vfx.ts'

const PW = 79 // each panel
const W = 160
const H = 90
const FLOOR = 70
const WIND = 22
const SWING = 37
const HIT = 39
const STOP = 5 // ticks of hit-stop on the right
const BACK = 90 // the plain beetle walks home
const SPOT: Pt = [47, 60]

const palettes: Record<string, Pal> = {
  Grove: {
    sky0: '#1d2b45', sky1: '#2f4a63', sky2: '#4f7580', sky3: '#8fb39a', tr0: '#1a2238', tr1: '#25344c', tr2: '#34505e',
    g0: '#17202c', g1: '#25343a', g2: '#38504a', g3: '#5b7a58', g4: '#93ad69',
    hair: '#c9503a', hairL: '#f08a4b', skin: '#e8b48c', skinD: '#b87860', scarf: '#ffd166', c0: '#1d3557', c1: '#2f6690', c2: '#5fa8c9', glove: '#7a4a35', boot: '#4a2d2a', pants: '#3a3350',
    ir0: '#3c3f55', ir1: '#6b7088', ir2: '#a9b0c4', ir3: '#e8ecf4', wood: '#8a5a3c',
    b0: '#3a1740', b1: '#6b2a5c', b2: '#a8477a', b3: '#e58aa0', horn: '#e3d3b0', hornD: '#9c8468', belly: '#2a1a30',
    x0: '#c84b31', x1: '#f58a3c', x2: '#ffd35c', x3: '#fffbe6', ink: '#0b0d16',
  },
  Ember: {
    sky0: '#2b1330', sky1: '#55203c', sky2: '#94393f', sky3: '#dd7a4a', tr0: '#1c0f24', tr1: '#331a33', tr2: '#552a3c',
    g0: '#1d1220', g1: '#33202c', g2: '#523338', g3: '#855046', g4: '#c98a5a',
    hair: '#dcdce8', hairL: '#ffffff', skin: '#e0a07c', skinD: '#a4604f', scarf: '#64c7c0', c0: '#3d1f2b', c1: '#7c2f3a', c2: '#c2524a', glove: '#6a4538', boot: '#38242a', pants: '#2e2838',
    ir0: '#38364a', ir1: '#62627a', ir2: '#a3a4b8', ir3: '#eceaf2', wood: '#8a5a3c',
    b0: '#0f2f38', b1: '#1d5a5c', b2: '#38908a', b3: '#8ad0b8', horn: '#ead8a8', hornD: '#a08058', belly: '#12202a',
    x0: '#3a5fc0', x1: '#4fa0ec', x2: '#a0e2fa', x3: '#fbffff', ink: '#0d0812',
  },
}

const ready = [
  '.......aaaa.......', '.....aaaAAaa......', '....aaaAAaaaa.....', '...aaaaaassss.....', '..aaaaasssksk.....', '..aa.aassssss.....',
  '.aa...aDsssD......', '......tttttt......', '....tcccccctt.....', '...ttCCCccccc.....', '..tccCCCcccccc....', '..tcCCcccccgg.....',
  '...cCCccccggg.....', '...ccCcccdgg......', '....cccccd........', '....bbbybb........', '...dcccccdd.......', '...dcccdccd.......',
  '...dccddccdd......', '...ddd..dddd......', '...ppp...ppp......', '...ppp...ppp......', '..bbbb...bbbb.....', '..bbbbb..bbbbb....',
]
const windup = [
  '..gg..............', '.gggc.aaaa........', '..gcccaAAaaa......', '...cCcaAAaaaa.....', '...ccCaaassss.....', '....cCcasssksk....',
  '....ccCassssss....', '.....ccDsssD......', '....tttttttt......', '..tttccccccc......', '.tt.cCCCccccc.....', '....cCCCccccd.....',
  '....cCCccccdd.....', '....ccCcccdd......', '....cccccdd.......', '....bbbybb........', '...dcccccdd.......', '..dcccdcccd.......',
  '..dccdddcccd......', '..dddd..dddd......', '..ppp....pppp.....', '.ppp......ppp.....', 'bbbb.......bbbb...', 'bbbbb......bbbbb..',
]
const strike = [
  '......................', '......................', '......................', '......................',
  '...........aaaa.......', '.........aaaAAaa......', '........aaaAAaaaa.....', '...tt..aaaaaassss.....', '..ttttaaaaasssksk.....', '.tt..tt.aaassssss.....',
  '.......cttDsssD.......', '......cCCcttt.........', '.....cCCCccccccgg.....', '....ccCCccccccccggg...', '....cCCcccccc..ggg....', '...ccccccccd..........',
  '...bbbybbbd...........', '..dccccccdd...........', '.dcccddcccdd..........', '.dddd...dcccd.........', 'pppp.....ddppp........', 'ppp.........ppp.......',
  'bbbb........bbbb......', 'bbbbb.......bbbbb.....',
]
const beetle = [
  '..............bbbbbbb.......', '...........bbbBBBBbbbb......', '.h........bBWWBBBbbbdbb.....', 'hh.......bBWWBBBbbbdbbbb....',
  'hH......bBBBBBBbbbdbbbbdd...', 'hH.....bBBBBBbbbbdbbbbbddd..', 'hHh...nbBBBbbbbbbdbbbbbddd..', '.hHh.nnnbbbbbbbbdbbbbbdddd..',
  '.hHHhnnnnbbbbbbbdbbbbddddd..', '..hHHnnennbbbbbbdbbbdddddd..', '...hHnnennnbbbbbdbbddddddd..', '....nnnnnnnddddddddddddd....',
  '.....nnnnnkkkkkkkkkkkkk.....', '......nn.kk..kk...kk..kk....', '........kk..kk.....kk..kk...', '........k...k.......k...k...',
]
/** Nearest-pixel stretch, used for two drawings only: squashed and stretched. */
const stretch = (rows: string[], w: number, h: number) =>
  Array.from({ length: h }, (_, j) => Array.from({ length: w }, (_, i) => rows[Math.floor((j * rows.length) / h)][Math.floor((i * rows[0].length) / w)]).join(''))
const flat = stretch(beetle, 33, 12)
const wide = stretch(beetle, 31, 14)

function hammer(m: Painter, c: Pal, hx: number, hy: number, a: number, len: number) {
  const ux = Math.cos(a)
  const uy = Math.sin(a)
  const q = (l: number, s: number): Pt => [hx + ux * l - uy * s, hy + uy * l + ux * s]
  m.line(...q(-4, 0), ...q(len, 0), c.wood)
  m.line(...q(-4, 1), ...q(len, 1), c.boot)
  m.poly([q(len - 4, -8), q(len + 5, -8), q(len + 5, 8), q(len - 4, 8)], c.ir1)
  m.poly([q(len - 4, -8), q(len - 1, -8), q(len - 1, 8), q(len - 4, 8)], c.ir2)
  m.poly([q(len + 3, -8), q(len + 5, -8), q(len + 5, 8), q(len + 3, 8)], c.ir0)
  m.line(...q(len - 4, -8), ...q(len + 5, -8), c.ir3)
  m.line(...q(len - 4, -5), ...q(len + 5, -5), c.ir0)
  m.line(...q(len - 4, 5), ...q(len + 5, 5), c.ir0)
}
const body = (c: Pal): Pal => ({ a: c.hair, A: c.hairL, s: c.skin, D: c.skinD, k: c.ink, t: c.scarf, c: c.c1, C: c.c2, d: c.c0, g: c.glove, b: c.boot, y: c.scarf, p: c.pants })
const shell = (c: Pal): Pal => ({ b: c.b1, B: c.b2, W: c.b3, d: c.b0, h: c.horn, H: c.hornD, n: c.belly, e: c.x2, k: c.ink })

/** Draw into one panel. Both panels see the same local coordinates. */
function panel(p: Painter, side: number, draw: (m: Painter) => void) {
  const ox = side * (PW + 2)
  const m = new Painter(PW, H)
  for (let y = 0; y < H; y++) for (let x = 0; x < PW; x++) m.buf[y * PW + x] = p.get(ox + x, y)
  draw(m)
  for (let y = 0; y < H; y++) for (let x = 0; x < PW; x++) p.buf[y * W + ox + x] = m.buf[y * PW + x]
}
/** Local time: the right panel freezes for the hit-stop, then runs five ticks late. */
const local = (t: number, side: number) => (!side || t < HIT ? t : t < HIT + STOP ? HIT : t - STOP)

function fighter(m: Painter, c: Pal, t: number, now = t) {
  const br = Math.floor(now / 10) % 2
  if (t < WIND || t >= HIT + 26) {
    hammer(m, c, 24, 54, 1.5, 11)
    m.sprite(ready.slice(0, 20), body(c), 7, FLOOR - 24 + br)
    m.sprite(ready.slice(20), body(c), 7, FLOOR - 4)
  } else if (t < SWING) {
    const deep = t >= SWING - 4 ? 1 : 0
    hammer(m, c, 8 - deep, 48 + deep, -1.62 - deep * 0.22, 16)
    m.sprite(windup.slice(0, 20), body(c), 4 - deep, FLOOR - 24 + deep)
    m.sprite(windup.slice(20), body(c), 4, FLOOR - 4)
  } else {
    if (t < HIT) {
      // smear: one crescent of metal color from the shoulder to the target
      const n = t - SWING
      const a0 = -2.4 + n * 1.0
      const a1 = -0.9 + n * 0.75
      for (let a = a0; a < a1; a += 0.03) {
        const u = (a - a0) / (a1 - a0)
        for (let r = 24 - u * 9; r < 29; r += 0.7) m.px(24 + Math.cos(a) * r, 58 + Math.sin(a) * r, u > 0.7 ? c.ir3 : u > 0.35 ? c.ir2 : c.ir1)
      }
      if (n) hammer(m, c, 26, 57, -0.5, 16)
    } else hammer(m, c, 27, 60, t < HIT + 5 ? 0.12 : 0.3, 16)
    m.sprite(strike, body(c), 9, FLOOR - 24)
  }
}
/** Where the beetle is. `full` = it reacts with squash, a high arc, a bounce and a slide. */
function foe(t: number, full: boolean, now = t): { rows: string[]; x: number; y: number } {
  const age = t - HIT
  if (t >= HIT + 69) return foe(0, full, now)
  const step = Math.floor(t / 6) % 2
  if (age < 0) return { rows: beetle, x: 46, y: FLOOR - 16 + (Math.floor(now / 12) % 2 ? 1 : 0) }
  if (!full) return { rows: beetle, x: 46 + (t < BACK ? Math.min(8, age * 1.6) : Math.max(0, 8 - (t - BACK) * 0.5)), y: FLOOR - 16 + (t >= BACK && step ? 1 : 0) }
  if (age < 1) return { rows: flat, x: 47, y: FLOOR - 12 }
  if (age < 3) return { rows: wide, x: 48 + age * 3, y: FLOOR - 17 - age * 3 }
  if (age < 12) return { rows: beetle, x: 54 + (age - 3) * 1.5, y: FLOOR - 25 - Math.sin(((age - 3) / 9) * Math.PI) * 9 + ((age - 3) / 9) * 9 }
  if (age < 14) return { rows: wide, x: 66, y: FLOOR - 14 }
  if (age < 19) return { rows: beetle, x: 67 + (age - 14) * 0.6, y: FLOOR - 16 - Math.sin(((age - 14) / 5) * Math.PI) * 3 }
  const home = clamp((t - HIT - 34) / 34)
  return { rows: beetle, x: Math.round(lerp(70, 46, home)), y: FLOOR - 16 + (home > 0 && home < 1 && step ? 1 : 0) }
}
const letters: Record<string, string> = { P: '110101110100100', L: '100100100100111', A: '010101111101101', I: '111010010010111', N: '101111111101101', F: '111100110100100', U: '101101101101111', X: '101101010101101' }
function label(m: Painter, s: string, c: Pal, bg: string) {
  m.rect(3, 3, s.length * 4 + 3, 9, bg)
  ;[...s].forEach((ch, i) => [...(letters[ch] ?? '')].forEach((b, k) => b === '1' && m.px(5 + i * 4 + (k % 3), 5 + Math.floor(k / 3), c.x3)))
}
const full = (p: Painter, f: Frame, draw: (m: Painter, age: number) => void) => f.t >= HIT && panel(p, 1, (m) => draw(m, f.t - HIT))

export default {
  title: 'The same hit, twice',
  w: W, h: H, fps: 20, loop: 120, poster: 53, palettes,
  layers: [
    {
      name: 'Grove',
      note: 'Identical in both panels: soft, pale and low in contrast behind the fighters.',
      draw: (p, f) => {
        const { c } = f
        p.rect(0, 0, W, H, c.ink)
        for (const s of [0, 1])
          panel(p, s, (m) => {
            m.gradient(0, FLOOR, [c.sky0, c.sky1, c.sky2, c.sky3], 0.4)
            for (const [x, w] of [[12, 3], [31, 2], [52, 4], [70, 2]]) {
              m.rect(x, 0, w, FLOOR, c.tr2)
              m.line(x, 26 + x * 0.2, x - 7, 14 + x * 0.2, c.tr2)
            }
            m.terrain((x) => FLOOR - 7 - noise(x * 0.17, 5) * 7, FLOOR, c.tr2)
            for (const [x, w] of [[-2, 8], [41, 6], [74, 9]]) {
              for (let y = 0; y < FLOOR + 1; y++) {
                const k = y > 60 ? (y - 60) * 0.4 : 0
                m.rect(x - k, y, w + k * 2, 1, c.tr1)
                m.rect(x + w * 0.6, y, w * 0.4 + k, 1, c.tr0)
              }
            }
            for (let x = 0; x < PW; x++) {
              const d = 12 + noise(x * 0.12, 7) * 9 + Math.abs(Math.sin(x * 0.4)) * 3
              for (let y = 0; y < d; y++) m.px(x, y, y > d - 2 && x % 7 < 4 ? c.tr2 : y > d - 6 ? c.tr1 : c.tr0)
            }
          })
      },
    },
    {
      name: 'Ground',
      note: 'A mossy slab with a light top edge: the strongest line in the background.',
      draw: (p, { c }) => {
        for (const s of [0, 1])
          panel(p, s, (m) => {
            for (let x = 0; x < PW; x++)
              for (let y = FLOOR; y < H; y++) {
                const d = y - FLOOR
                const row = Math.floor(d / 6)
                const joint = d > 2 && (d % 6 === 2 || (x + row * 9) % 19 === 0)
                m.px(x, y, d === 0 ? c.g4 : d < 2 + noise(x * 0.5, 9) * 2 ? c.g3 : joint ? c.g0 : d > 12 ? c.g1 : c.g2)
              }
          })
      },
    },
    {
      name: 'Shadows',
      note: 'The beetle shadow stays on the ground while it flies. Without it, the arc looks like a slide.',
      draw: (p, { c, t }) => {
        for (const s of [0, 1])
          panel(p, s, (m) => {
            const e = foe(local(t, s), s === 1, t)
            const up = clamp((FLOOR - 16 - e.y) / 22)
            m.ellipse(16, FLOOR + 1, 13, 1.4, c.g0)
            m.ellipse(e.x + 15, FLOOR + 1, 12 - up * 6, 1.4, c.g0)
          })
      },
    },
    {
      name: 'Beetle',
      note: 'Left: it only slides back. Right: squash, flight, bounce, and a white silhouette for two ticks.',
      draw: (p, { c, t }) => {
        for (const s of [0, 1])
          panel(p, s, (m) => {
            const e = foe(local(t, s), s === 1, t)
            const shiver = s && t > HIT + 1 && t < HIT + STOP ? (t % 2 ? 1 : -1) : 0
            m.sprite(e.rows, shell(c), e.x + shiver, e.y, s && t >= HIT + 2 && t < HIT + 4 ? { solid: c.x3 } : {})
          })
      },
    },
    {
      name: 'Fighter',
      note: 'Exactly the same drawings on both sides: ready, wind-up, smear, contact.',
      draw: (p, { c, t }) => {
        for (const s of [0, 1]) panel(p, s, (m) => fighter(m, c, local(t, s), t))
      },
    },
    {
      name: 'Speed lines',
      note: 'They point at the contact point, leave a clear hole around it and last four ticks.',
      draw: (p, f) =>
        full(p, f, (m, age) => {
          if (age < 1 || age > 4) return
          for (let i = 0; i < 26; i++) {
            const a = (i / 26) * 6.283 + hash(i, 21 + (age >> 1)) * 0.18
            const near = 27 + hash(i, 23 + (age >> 1)) * 13 + age * 2
            const w = 0.022 + hash(i, 24) * 0.022
            m.poly([[SPOT[0] + Math.cos(a) * near, SPOT[1] + Math.sin(a) * near], [SPOT[0] + Math.cos(a - w) * 100, SPOT[1] + Math.sin(a - w) * 100], [SPOT[0] + Math.cos(a + w) * 100, SPOT[1] + Math.sin(a + w) * 100]], age < 3 ? f.c.x3 : f.c.sky3)
          }
        }),
    },
    {
      name: 'Hit spark',
      note: 'A spiky star for four ticks, a ring for seven, then sparks on arcs.',
      draw: (p, f) =>
        full(p, f, (m, age) => {
          const { c } = f
          const [x, y] = SPOT
          if (age < 4) {
            const r = [8, 11, 9, 5][age]
            const star = (k: number, col: string) =>
              m.poly(Array.from({ length: 16 }, (_, i): Pt => {
                const a = (i / 16) * 6.283 + 0.15 + age * 0.05
                const l = (i % 2 ? 0.45 : i % 4 ? 1.35 : 2) * r * k
                return [x + Math.cos(a) * l, y + Math.sin(a) * l]
              }), col)
            star(1.2, c.x1)
            star(0.95, c.x2)
            star(0.65, c.x3)
          }
          if (age > 1 && age < 9) shock(m, x, y, 9 + easeOut((age - 1) / 8) * 23, 9 + easeOut((age - 1) / 8) * 19, 2.4 - age * 0.2, age < 5 ? c.x3 : c.x1, age * 0.06, 3)
          const go = age < STOP ? age * 0.35 : age - STOP + 1.4 // sparks crawl during the freeze
          for (let i = 0; i < 18; i++) {
            if (go > 7 + hash(i, 31) * 12) continue
            const a = -2.8 + hash(i, 32) * 2.7
            const v = 2 + hash(i, 33) * 3.4
            const [q, r] = thrown(x, y, Math.cos(a) * v, Math.sin(a) * v, 0.32, go)
            if (r > FLOOR) continue
            m.line(q, r, q - Math.cos(a) * 2, r - Math.sin(a) * 2 - go * 0.1, go < 4 ? c.x3 : go < 9 ? c.x2 : c.x0)
          }
          // dust under the landing beetle
          for (const [at, dx] of [[STOP + 1, 48], [STOP + 12, 78]]) {
            const u = (age - at) / 14
            if (u < 0 || u >= 1) continue
            for (let i = 0; i < 7; i++) {
              const side = i % 2 ? 1 : -1
              m.disc(dx + side * (3 + easeOut(u) * (6 + i * 2.4)), FLOOR - 1 - u * hash(i, 41) * 7, (1 - u) * (2.2 + hash(i, 42) * 1.6), i % 3 ? c.g4 : c.sky3)
            }
          }
        }),
    },
    {
      name: 'Impact frame',
      note: 'One tick (50 ms), two colors, neither of them red. Shape only: silhouettes and the star.',
      draw: (p, f) =>
        f.t === HIT + 1 &&
        panel(p, 1, (m) => {
          const { c } = f
          m.rect(0, 0, PW, H, c.ink)
          for (let i = 0; i < 22; i++) {
            const a = (i / 22) * 6.283 + 0.1
            const w = 0.03 + hash(i, 51) * 0.05
            const near = 24 + hash(i, 52) * 12
            m.poly([[SPOT[0] + Math.cos(a) * near, SPOT[1] + Math.sin(a) * near], [SPOT[0] + Math.cos(a - w) * 110, SPOT[1] + Math.sin(a - w) * 110], [SPOT[0] + Math.cos(a + w) * 110, SPOT[1] + Math.sin(a + w) * 110]], c.ir2)
          }
          const s = new Painter(PW, H)
          fighter(s, c, HIT)
          s.sprite(flat, shell(c), 47, FLOOR - 12)
          for (let y = 0; y < H; y++) for (let x = 0; x < PW; x++) if (s.get(x, y) >= 0) m.px(x, y, c.ir2)
          m.poly(Array.from({ length: 20 }, (_, i): Pt => {
            const a = (i / 20) * 6.283
            const l = i % 2 ? 7 : i % 4 ? 15 : 24
            return [SPOT[0] + Math.cos(a) * l, SPOT[1] + Math.sin(a) * l]
          }), c.ir2)
          m.disc(SPOT[0], SPOT[1], 5, c.ink)
        }),
    },
    {
      name: 'Punch frame',
      note: 'Replaces a camera zoom: dark edges close in by six pixels, then ease back in ten ticks.',
      draw: (p, f) =>
        full(p, f, (m, age) => {
          if (age < 2 || age > 14) return
          const n = Math.round(6 * (1 - easeOut((age - 2) / 12)))
          for (let i = 0; i < n; i++) m.frame(i, i, PW - i * 2, H - i * 2, f.c.ink)
        }),
    },
    {
      name: 'Shake',
      note: 'Starts when the freeze ends: 4, 3, 3, 2, 2, 1, 1 pixels, changing direction every tick.',
      draw: (p, f) =>
        full(p, f, (m, age) => {
          const k = age - STOP
          const amp = [4, 3, 3, 2, 2, 1, 1][k]
          if (!amp) return
          m.shift(k % 2 ? -amp : amp, [1, -2, 1, 1, -1, 0, 0][k], f.c.ink)
        }),
    },
    {
      name: 'Labels',
      note: 'Compare the two sides at half speed and count what changes.',
      draw: (p, f) => {
        const { c } = f
        panel(p, 0, (m) => label(m, 'PLAIN', c, c.ink))
        panel(p, 1, (m) => label(m, 'FULL', c, c.x0))
        p.rect(PW, 0, 2, H, c.ink)
        // motes keep the quiet part of the loop alive
        for (let i = 0; i < 12; i++) {
          const x = hash(i, 61) * W + wave(f, 1, hash(i, 62)) * 4
          const y = 66 - cycle(f, 1, hash(i, 63)) * 44
          if (Math.abs(x - 80) > 3) p.px(x, y, c.g4)
        }
      },
    },
  ],
} satisfies SceneDef
