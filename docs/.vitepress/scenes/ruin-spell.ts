// A mage casts one spell across a ruined hall: charge, release, travel, impact, aftermath.
import { clamp, cycle, easeIn, easeOut, hash, lerp, noise, wave, type Frame, type Painter, type Pal, type SceneDef } from './_painter.ts'
import { backOut, cells, envelope, litActor, rampIndex, relight, rock, shock, span, thrown, type Pt } from './_vfx.ts'

const W = 160
const H = 90
const FLOOR = 64
const HIT = { x: 118, y: 57 }
// the five beats, in ticks
const CHARGE = 24
const RELEASE = 62
const TRAVEL = 64
const IMPACT = 72
const FADE = 122

const palettes: Record<string, Pal> = {
  Ice: {
    sky0: '#0b0d20', sky1: '#141a3a', sky2: '#24305c', moon: '#dbe4f5', star: '#8b98c4', far: '#1a2147',
    s0: '#0e0d1c', s1: '#17162b', s2: '#22213c', s3: '#30304f', s4: '#434566',
    l1: '#2f5a86', l2: '#4c8fb8', l3: '#8fd0e4',
    r0: '#1a1433', r1: '#33265c', r2: '#523d85', r3: '#7a5fb0', skin: '#e0ab82', beard: '#cfd0dc', gold: '#d9a13f', wood: '#6b452f',
    g0: '#1d1a24', g1: '#37333f', g2: '#57525d', g3: '#7d7780', eye: '#ff7a3c', eyeD: '#8a3326',
    fx0: '#1d3f7a', fx1: '#2f74b8', fx2: '#56b4e0', fx3: '#a5e6f5', fx4: '#f2fdff', mist: '#3d5f8c', ink: '#07060f',
  },
  Fire: {
    sky0: '#0d0c1e', sky1: '#191635', sky2: '#2c2750', moon: '#e6dfe6', star: '#8d86b0', far: '#1f1b3d',
    s0: '#100c1a', s1: '#1b1628', s2: '#282037', s3: '#392c46', s4: '#4e3c56',
    l1: '#7a3b38', l2: '#b5613a', l3: '#eda052',
    r0: '#2a0f20', r1: '#54182b', r2: '#85293a', r3: '#b34a48', skin: '#dda07a', beard: '#cdbfc4', gold: '#dba648', wood: '#684030',
    g0: '#1c1a26', g1: '#353442', g2: '#545562', g3: '#7a7d86', eye: '#6fe0d0', eyeD: '#2c6b70',
    fx0: '#7c1f2c', fx1: '#c93f2b', fx2: '#f2842f', fx3: '#ffcf57', fx4: '#fff7d6', mist: '#4a3d50', ink: '#08060e',
  },
}
const ramps = (c: Pal) =>
  rampIndex(c, [
    ['s0', 's1', 's2', 's3', 's4', 'l1', 'l2', 'l3'],
    ['r0', 'r1', 'r2', 'r3', 'fx2', 'fx3'],
    ['g0', 'g1', 'g2', 'g3', 'l2', 'l3'],
    ['skin', 'beard', 'fx4'],
  ])

const idle = [
  '.........1111...........',
  '.......112221...........',
  '......11223221..........',
  '.....1122333221.........',
  '.....12233kkk321........',
  '....112233khhh1.........',
  '....11223kkhkh..........',
  '...11.122khhhhh.........',
  '.......112bbbb..........',
  '......11221bbb..........',
  '.....1122221bb..........',
  '....112233221b1.........',
  '...11233333222111.......',
  '...12233333222222211....',
  '...122333322212222233h..',
  '...12233332210111122hh..',
  '...112333221..0000011...',
  '....11333221............',
  '....0tttttttt...........',
  '....112332220...........',
  '....1123322210..........',
  '...11223322210..........',
  '...11233322221..........',
  '...11233322221..........',
  '..112233222221..........',
  '..1122332212221.........',
  '..1123332211221.........',
  '.11223322211222.........',
  '.112233222112221........',
  '.012233221112221........',
  '.001222211011221........',
  '...kkk.....kkkk.........',
]
const raised = [
  '...............11.......',
  '..............1hh1......',
  '.........111..1331......',
  '.......112221.1331......',
  '......1122332112331.....',
  '.....1122333321233......',
  '.....1223kkk332331......',
  '....11223khhh1331.......',
  '....1122kkhkh331........',
  '...11.12khhhh31.........',
  '.......12bbbb21.........',
  '......1122bbb2..........',
  '....11222221b1..........',
  '...1122333221...........',
  '.1112233332221..........',
  '1222223333222...........',
  '233211233222............',
  'hh1..1123322............',
  '.h...113332.............',
  '....0tttttttt...........',
  '....112332220...........',
  '...1112332221...........',
  '..11123332221...........',
  '..112233322211..........',
  '.1112333222221..........',
  '.11223332222211.........',
  '112233322212221.........',
  '1122332221122211........',
  '1223332211.112221.......',
  '0122322110.012221.......',
  '.00122210...012210......',
  '...kkkk......kkkk.......',
]
const thrust = [
  '...........1111...............',
  '.........1122211..............',
  '........112233221.............',
  '.......11223kkk321............',
  '......111223khhh1.............',
  '.....11.123kkhkh..............',
  '....11...12khhhhh.............',
  '..........12bbbb..............',
  '........1122bbbb..............',
  '......112222211b1111111.......',
  '.....112233322233333333211hh..',
  '...11122333332222222223331hh..',
  '..11223333322211111111111.....',
  '.112333333221.................',
  '1122333332221.................',
  '12210112332210................',
  '1210..1233221.................',
  '10...0tttttttt................',
  '.....112332220................',
  '....11123322210...............',
  '...1112333222110..............',
  '..111223332222110.............',
  '.1112233322222211.............',
  '11122333222212221.............',
  '112233322211122221............',
  '1223332221..0122211...........',
  '223332211....0122211..........',
  '22332210......0122221.........',
  '1222110........0122221........',
  '01110...........012221........',
  '0kkk.............0kkkk........',
]

type Pose = { rows: string[]; x: number; y: number; staff: [number, number, number, number] }
/** Which drawing is on screen, where it stands and where its staff points. The gem is the last point. */
function pose(t: number): Pose {
  if (t < CHARGE + 2) return { rows: idle, x: 18, y: 50, staff: [39, 81, 38, 41] }
  if (t < RELEASE - 4) return { rows: raised, x: 18, y: 50, staff: [27, 66, 39, 33] }
  if (t < RELEASE - 1) return { rows: raised, x: 16, y: 51, staff: [24, 68, 32, 33] } // anticipation: leans back
  if (t < IMPACT + 14) return { rows: thrust, x: t < RELEASE + 2 ? 22 : 20, y: 51, staff: t < RELEASE + 2 ? [32, 65, 66, 57] : [30, 65, 63, 58] }
  if (t < IMPACT + 20) return { rows: raised, x: 18, y: 50, staff: [29, 68, 37, 34] }
  return { rows: idle, x: 18, y: 50, staff: [39, 81, 38, 41] }
}
const gem = (t: number): Pt => {
  const s = pose(t).staff
  return [s[2], s[3]]
}
const orbSize = (t: number) => {
  if (t < CHARGE || t >= RELEASE) return 0
  if (t >= RELEASE - 4) return 2.5 // the inhale just before release
  return 1 + easeIn((t - CHARGE) / (RELEASE - 4 - CHARGE)) * 6 + (t % 4 < 2 ? 0.5 : 0)
}
const boltAt = (t: number): Pt | null => {
  const u = span(t, RELEASE, IMPACT - RELEASE)
  return u < 0 ? null : [lerp(66, HIT.x - 6, u), lerp(57, HIT.y, u)]
}
/** The one moving light of the scene: position, radius and strength in ramp steps. */
function light(t: number): { x: number; y: number; r: number; s: number } {
  const b = boltAt(t)
  if (b) return { x: b[0], y: b[1], r: 74, s: 5.6 }
  if (t >= CHARGE && t < RELEASE) {
    const [x, y] = gem(t)
    const u = (t - CHARGE) / (RELEASE - CHARGE)
    return { x, y, r: 20 + u * 60, s: t >= RELEASE - 4 ? 2.4 : 1.2 + u * 4 }
  }
  if (t >= IMPACT) {
    const u = (t - IMPACT) / (FADE + 16 - IMPACT)
    if (u < 1) return { x: HIT.x, y: 60, r: t < IMPACT + 3 ? 130 : lerp(100, 46, easeOut(u)), s: t < IMPACT + 3 ? 7 : lerp(5.6, 0, u) }
  }
  return { x: 0, y: 0, r: 1, s: 0 }
}
const glow = (t: number, soft = 1) => {
  const l = light(t)
  return (x: number, y: number) => (l.s ? Math.max(0, l.s * soft * (1 - Math.hypot(x - l.x, (y - l.y) * 1.15) / l.r)) : 0)
}

// Broken arches: center x, half width, spring height, top
const arches: [number, number, number, number][] = [[25, 13, 34, 14], [80, 22, 34, 6], [135, 13, 34, 14]]
const inArch = (x: number, y: number) =>
  arches.some(([cx, hw, sp, top]) => {
    const d = Math.abs(x - cx)
    if (d > hw || y > 52) return false
    if (y >= sp) return true
    const u = (sp - y) / (sp - top)
    return d <= hw * Math.sqrt(1 - u ** 1.6) + 0.01 && u <= 1
  })
const brokenTop = (x: number) => 7 + noise(x * 0.09, 2) * 9 - (Math.abs(x - 80) > 58 ? 9 : 0) - (Math.floor(x / 5) % 2) * 2

const golem = (m: Painter, c: Pal, t: number) => {
  const hit = t >= IMPACT && t < IMPACT + 5
  const dx = hit ? 3 : t >= IMPACT + 5 && t < FADE + 8 ? 2 : 0
  const br = t < IMPACT || t > FADE + 12 ? (Math.floor(t / 25) % 2 ? 1 : 0) : 0
  const g: [string, string, string] = [c.g0, c.g1, c.g2]
  const hi: [string, string, string] = [c.g1, c.g2, c.g3]
  const X = 122 + dx
  const o = (pts: Pt[]): Pt[] => pts.map(([x, y]) => [X + x, y])
  rock(m, o([[8, 42 + br], [18, 41 + br], [24, 47 + br], [23, 58], [18, 60], [11, 57]]), g, 1) // far arm
  rock(m, o([[12, 59], [21, 58], [25, 66], [24, 77], [12, 77], [10, 68]]), g, 2)
  rock(m, o([[2, 66], [12, 66], [13, 78], [15, 82], [1, 82], [2, 74]]), g, 3) // legs
  rock(m, o([[-9, 66], [1, 66], [1, 78], [2, 82], [-12, 82], [-9, 75]]), hi, 4)
  rock(m, o([[-10, 41 + br], [2, 36 + br], [13, 40 + br], [16, 52 + br], [11, 66], [-7, 67], [-12, 56 + br]]), hi, 5) // torso
  m.line(X - 3, 50 + br, X + 2, 56 + br, c.g0)
  m.line(X + 2, 56 + br, X + 1, 62, c.g0)
  m.line(X + 2, 56 + br, X + 8, 58, c.g0)
  // head sits low, in front of the shoulders
  rock(m, o([[-14, 41 + br], [-8, 37 + br], [-1, 39 + br], [1, 47 + br], [-3, 52 + br], [-12, 51 + br], [-16, 47 + br]]), hi, 6)
  m.rect(X - 14, 45 + br, 10, 2, c.ink)
  const awake = t < IMPACT || t > FADE + 10
  m.rect(X - 13, 45 + br, 2, 2, awake ? c.eye : c.ink)
  m.rect(X - 8, 45 + br, 2, 2, awake ? c.eye : c.ink)
  rock(m, o([[-14, 52 + br], [-24, 56 + br], [-27, 63], [-21, 67], [-13, 63], [-9, 58 + br]]), hi, 7) // near arm
  rock(m, o([[-28, 64], [-19, 63], [-16, 71], [-18, 80], [-29, 80], [-32, 72]]), hi, 8)
  m.line(X - 26, 74, X - 26, 79, c.g0)
  m.line(X - 22, 75, X - 22, 79, c.g0)
  rock(m, o([[-12, 53 + br], [-7, 47 + br], [2, 47 + br], [3, 55 + br], [-5, 60 + br], [-12, 58 + br]]), hi, 9) // shoulder
}
// angle, length, width and birth delay of each ice spike or flame, from the ground up
const spikesBack: [number, number, number, number, number][] = [[106, 80, -0.5, 36, 9], [122, 78, -0.08, 52, 11], [138, 80, 0.32, 40, 10], [148, 82, 0.75, 26, 8]]
const spikesFront: [number, number, number, number, number][] = [[98, 85, -0.85, 22, 7], [110, 86, -0.28, 25, 8], [128, 87, 0.12, 22, 8], [142, 86, 0.5, 23, 7], [154, 85, 0.95, 14, 5]]

function growth(t: number, i: number) {
  const age = t - IMPACT - 1 - i * 0.7
  if (age <= 0 || t >= FADE + 14) return 0
  if (age < 6) return backOut(age / 6)
  return t < FADE - 12 ? 1 : 1 - easeIn(clamp((t - FADE + 12 - i) / 22))
}
function spike(p: Painter, c: Pal, [x, y, a, len, wid]: number[], g: number) {
  if (g <= 0.05) return
  const tx = x + Math.sin(a) * len * g
  const ty = y - Math.cos(a) * len * g
  const w = (wid / 2) * Math.min(1, g + 0.2)
  const sx = x + Math.sin(a) * len * g * 0.62
  const sy = y - Math.cos(a) * len * g * 0.62
  p.poly([[x - w, y], [sx - w, sy], [tx, ty], [sx + w, sy], [x + w, y]], c.fx1)
  p.poly([[x - w, y], [sx - w, sy], [tx, ty], [sx - w * 0.2, sy + 2], [x - w * 0.2, y]], c.fx2)
  p.line(sx - w, sy, tx, ty, c.fx4)
  p.line(x - w, y, sx - w, sy, c.fx3)
  p.line(x - w * 0.2, y, sx - w * 0.2, sy + 2, c.fx3)
  p.line(x + w, y, sx + w, sy, c.fx0)
}
function flame(p: Painter, c: Pal, [x, y, a, len, wid]: number[], g: number, t: number, i: number) {
  if (g <= 0.05) return
  const L = len * g * (0.72 + 0.14 * Math.sin(t * 1.9 + i * 2))
  const cols = [c.fx0, c.fx1, c.fx2, c.fx3]
  cols.forEach((col, k) => {
    const l = L * (1 - k * 0.2)
    const w0 = (wid * 0.72) * (1 - k * 0.24)
    for (let j = 0; j < l; j++) {
      const u = j / l
      const w = w0 * Math.sin(Math.min(1, u * 1.5 + 0.35) * Math.PI * 0.5) * (1 - u) ** 0.8
      const cx = x + Math.sin(a * 0.5) * j + Math.sin(u * 5 - t * 0.9 + i) * u * 3
      for (let q = -w; q <= w; q++) p.px(cx + q, y - j, col)
    }
  })
}
const burst = (p: Painter, f: Frame, list: number[][], off: number) =>
  list.forEach((s, i) => (f.variant === 'Fire' ? flame(p, f.c, s, growth(f.t, i + off), f.t, i + off) : spike(p, f.c, s, growth(f.t, i + off))))

export default {
  title: 'A spell in the ruin',
  w: W, h: H, fps: 15, loop: 150, poster: 83, palettes,
  layers: [
    {
      name: 'Night sky',
      note: 'Dark and quiet. Nothing here is allowed to compete with the spell.',
      draw: (p, f) => {
        const { c } = f
        p.gradient(0, 54, [c.sky0, c.sky1, c.sky2], 0.4)
        for (let i = 0; i < 26; i++) if (wave(f, 2 + (i % 4), hash(i, 3)) > -0.8) p.px(hash(i, 1) * W, hash(i, 2) * 40, c.star)
        p.disc(88, 21, 6, c.moon)
        p.disc(91, 19, 5, c.sky1)
        p.terrain((x) => 44 - noise(x * 0.07, 4) * 10 - Math.abs(Math.sin(x * 0.05)) * 3, 56, c.far)
      },
    },
    {
      name: 'Ruined wall',
      note: 'Large blocks in two close values, so there is room to light them up later.',
      draw: (p, { c }) => {
        for (let y = 0; y < FLOOR; y++)
          for (let x = 0; x < W; x++) {
            if (y < brokenTop(x) || inArch(x, y)) continue
            const row = Math.floor(y / 6)
            const bx = x + (row % 2) * 6
            const id = hash(row * 40 + Math.floor(bx / 12), 7)
            const joint = y % 6 === 5 || bx % 12 === 11
            p.px(x, y, joint ? c.s0 : id > 0.72 ? c.s2 : id < 0.1 ? c.s0 : c.s1)
            if (!joint && y % 6 === 0 && id > 0.45) p.px(x, y, c.s2)
          }
        for (const [cx, hw, sp, top] of arches) // carved rim around each opening
          for (let y = top - 3; y <= 52; y++)
            for (let x = cx - hw - 3; x <= cx + hw + 3; x++) {
              if (inArch(x, y) || y < brokenTop(x)) continue
              const near = [[3, 0], [-3, 0], [0, 3], [2, 2], [-2, 2]].some(([a, b]) => inArch(x + a, y + b))
              if (near) p.px(x, y, y < sp && Math.floor((x + y) / 4) % 3 === 0 ? c.s1 : c.s3)
            }
        for (const [cx, hw] of arches) {
          p.rect(cx - hw - 3, 53, hw * 2 + 7, 2, c.s3)
          p.rect(cx - hw - 3, 55, hw * 2 + 7, 1, c.s0)
        }
      },
    },
    {
      name: 'Columns',
      note: 'Fluted shafts turn the flat wall into a hall with depth.',
      draw: (p, { c }) => {
        for (const [x, top] of [[48, 0], [112, 17]] as Pt[]) {
          for (let y = top; y < FLOOR + 3; y++)
            for (let i = 0; i < 9; i++) {
              if (y < top + 4 && noise(i * 0.7 + top, 9) * 5 > y - top) continue
              p.px(x - 4 + i, y, i === 0 || i === 8 ? c.s0 : i % 3 === 2 ? c.s1 : i < 5 ? c.s3 : c.s2)
            }
          p.rect(x - 6, FLOOR, 13, 2, c.s4)
          p.rect(x - 7, FLOOR + 2, 15, 3, c.s2)
          p.rect(x - 7, FLOOR + 5, 15, 1, c.s0)
        }
        p.rect(42, 5, 13, 2, c.s4)
        p.rect(43, 7, 11, 2, c.s2)
      },
    },
    {
      name: 'Floor',
      note: 'Slabs get longer toward us. The joints will carry the light.',
      draw: (p, { c }) => {
        const rows = [FLOOR, 67, 71, 77, 85, 95]
        for (let r = 0; r < 5; r++)
          for (let y = rows[r]; y < Math.min(H, rows[r + 1]); y++)
            for (let x = 0; x < W; x++) {
              const u = (x - 80) / (0.55 + (y - FLOOR) * 0.034) + (r % 2) * 11 + 440
              const id = hash(r * 60 + Math.floor(u / 22), 12)
              const joint = y === rows[r + 1] - 1 || u % 22 < 1
              p.px(x, y, joint ? c.s0 : y === rows[r] && id > 0.3 ? c.s3 : id > 0.55 ? c.s2 : c.s1)
            }
        p.rect(0, FLOOR, 42, 1, c.s0)
        p.rect(56, FLOOR, 49, 1, c.s0)
        p.rect(120, FLOOR, 40, 1, c.s0)
      },
    },
    {
      name: 'Rubble',
      note: 'Fallen blocks tell us something was fought here before.',
      draw: (p, { c }) => {
        const g: [string, string, string] = [c.s0, c.s2, c.s4]
        rock(p, [[64, 62], [73, 60], [77, 66], [74, 70], [63, 70]], g, 2)
        rock(p, [[75, 66], [83, 65], [85, 70], [74, 71]], g, 3)
        rock(p, [[84, 67], [88, 67], [89, 70], [84, 70]], g, 4)
        rock(p, [[1, 60], [10, 58], [13, 66], [0, 68]], g, 5)
        rock(p, [[151, 59], [160, 57], [162, 67], [150, 67]], g, 6)
      },
    },
    {
      name: 'Spell light',
      note: 'No new shapes. Every stone just moves one to five steps up its own color ramp.',
      draw: (p, f) => {
        const g = glow(f.t)
        if (!light(f.t).s) return
        // floor catches more light than the wall behind it
        relight(p, ramps(f.c), (x, y) => (y >= FLOOR ? g(x, y) * 1.1 : g(x, y) * 0.85))
      },
    },
    {
      name: 'Cast shadows',
      note: 'They point away from the spell and swing as it flies past.',
      draw: (p, f) => {
        const { c } = f
        const l = light(f.t)
        for (const [x, y, w] of [[31, 82, 9], [116, 82, 20]]) {
          p.ellipse(x, y, w, 1.6, c.s0)
          if (l.s < 1.8) continue
          const dir = Math.sign(x - l.x) || 1
          if (Math.abs(x - l.x) < 14) continue
          const len = Math.min(44, 12 + l.s * 6)
          for (let i = 0; i < len; i++) {
            const hw = 1.4 + (i / len) * 2.2
            for (let k = -hw; k <= hw; k++) p.px(x + dir * (w * 0.5 + i), y + k + 0.5, c.s0)
          }
        }
      },
    },
    {
      name: 'Burst behind',
      note: 'Half of the ice stands behind the target and half in front, so the target is inside it.',
      draw: (p, f) => burst(p, f, spikesBack, 0),
    },
    {
      name: 'Guardian',
      note: 'The target recoils three pixels on contact, then stays pinned until the spell lets go.',
      draw: (p, f) => {
        const { c, t } = f
        const l = light(t)
        const cover = t < IMPACT ? 0 : t < FADE - 6 ? clamp((t - IMPACT) / 8) : 1 - clamp((t - FADE + 6) / 18)
        const swap: Record<string, string> = f.variant === 'Fire' ? { [c.g0]: c.ink, [c.g1]: c.g0, [c.g2]: c.g1 } : { [c.g0]: c.fx0, [c.g1]: c.fx0, [c.g2]: c.fx1, [c.g3]: c.fx2, [c.l2]: c.fx2, [c.l3]: c.fx3 }
        const to = new Map(Object.entries(swap).map(([a, b]) => [parseInt(a.slice(1), 16), b]))
        litActor(p, ramps(c), (m) => golem(m, c, t), {
          level: (x, y) => glow(t, 0.4)(x, y),
          rim: l.s > 1 && l.x < 112 && Math.hypot(l.x - 112, l.y - 58) < l.r * 1.4 ? 2 : 0,
          lx: l.x, ly: 40,
          post: (x, y, n) => (cover > 0 && noise(x * 0.16, 5) * 0.35 + (90 - y) / 100 < cover * 1.1 ? to.get(n) ?? null : null),
        })
      },
    },
    {
      name: 'Mage',
      note: 'Four drawings: idle, staff raised, lean back, thrust. The rim light changes sides with the spell.',
      draw: (p, f) => {
        const { c, t } = f
        const l = light(t)
        const s = pose(t)
        const breathe = s.rows === idle && Math.floor(t / 15) % 2 ? 1 : 0
        const pal = { 0: c.r0, 1: c.r1, 2: c.r2, 3: c.r3, k: c.ink, h: c.skin, b: c.beard, t: c.gold }
        const near = Math.hypot(l.x - 32, l.y - 62) < l.r * 1.3 && l.s > 0.9
        const shake = t >= RELEASE - 14 && t < RELEASE - 4 ? t % 2 : 0 // the power is hard to hold
        litActor(p, ramps(c), (m) => {
          const [x0, y0, x1, y1] = s.staff
          m.line(x0, y0, x1, y1, c.wood)
          if (Math.abs(x1 - x0) < 14) m.line(x0 + 1, y0, x1 + 1, y1, c.gold)
          m.sprite(s.rows.slice(0, 18), pal, s.x + shake, s.y + breathe)
          m.sprite(s.rows.slice(18), pal, s.x, s.y + 18)
          m.disc(x1, y1, 2, c.gold)
          m.px(x1, y1, t >= CHARGE && t < IMPACT + 6 ? c.fx4 : c.fx1)
          m.px(x1, y1 - 1, t >= CHARGE && t < IMPACT + 6 ? c.fx3 : c.fx2)
        }, { level: glow(t, 0.3), rim: near ? 2 : 0, lx: l.x, ly: l.y })
      },
    },
    {
      name: 'Charge',
      note: 'Motes spiral inward and speed up, the core swells, then shrinks for four ticks before release.',
      draw: (p, f) => {
        const { c, t } = f
        const r = orbSize(t)
        if (!r) return
        const [gx, gy] = gem(t)
        for (let i = 0; i < 26; i++) {
          const born = CHARGE + 1 + hash(i, 20) * 24
          const u = span(t, born, 12)
          if (u < 0) continue
          const a = hash(i, 21) * 6.28 + u * 1.6
          const d = 26 * (1 - easeIn(u)) + 2
          const x = gx + Math.cos(a) * d
          const y = gy + Math.sin(a) * d * 0.8
          const tail = u > 0.5 ? 2 : 1
          p.line(x, y, x + Math.cos(a - 0.5) * tail, y + Math.sin(a - 0.5) * tail, u > 0.6 ? c.fx3 : c.fx2)
        }
        p.dither(gx - 14, gy - 14, 28, 28, c.fx1, (x, y) => (r > 3 ? 0.62 : 0.3) - Math.hypot(x - gx, y - gy) / (r * 3.4))
        p.disc(gx, gy, r, c.fx1)
        p.disc(gx, gy, r * 0.8, c.fx2)
        p.disc(gx, gy, r * 0.58, c.fx3)
        p.disc(gx, gy, r * 0.34, c.fx4)
        if (f.variant === 'Fire') {
          for (let i = 0; i < 5; i++) p.line(gx - 3 + i * 1.5, gy - r * 0.7, gx - 3 + i * 1.5 + Math.sin(t + i), gy - r - 1 - ((i * 7 + t) % 4), i % 2 ? c.fx2 : c.fx1)
        } else {
          for (let i = 0; i < 4; i++) {
            const a = i * 1.571 + 0.785 + t * 0.06 // a square frame of ice needles
            p.line(gx + Math.cos(a) * r, gy + Math.sin(a) * r, gx + Math.cos(a) * (r + 3), gy + Math.sin(a) * (r + 3), c.fx3)
          }
        }
      },
    },
    {
      name: 'Projectile',
      note: 'On screen for ten ticks. Ice is long, straight and pointed; fire is round with a torn tail.',
      draw: (p, f) => {
        const { c, t } = f
        const b = boltAt(t)
        if (!b) return
        const [x, y] = b
        const grow = clamp((t - RELEASE + 1) / 3)
        if (t < TRAVEL + 1) shock(p, 68, 57, 3 + (t - RELEASE), 9 + (t - RELEASE) * 3, 1.2, c.fx3)
        if (f.variant === 'Fire') {
          const tail = 24 * grow
          for (let i = Math.floor(tail); i > 0; i--) {
            const w = 6 * (1 - i / tail) ** 0.7
            const yy = y + Math.sin(i * 0.5 + t * 1.7) * (i / tail) * 2.6
            for (let k = -w; k <= w; k++) if (noise(i * 0.5 + t * 2, Math.floor(k / 2) + 20) > (i / tail - 0.35) * 0.9) p.px(x - i, yy + k, Math.abs(k) > w * 0.6 ? c.fx1 : c.fx2)
          }
          p.disc(x, y, 6, c.fx1)
          p.disc(x + 1, y, 5, c.fx2)
          p.disc(x + 1.5, y, 3.6, c.fx3)
          p.disc(x + 2, y, 2, c.fx4)
        } else {
          const tail = 30 * grow
          p.poly([[x + 11, y], [x, y - 4], [x - tail, y - 1], [x - tail, y], [x, y + 4]], c.fx1)
          p.poly([[x + 11, y], [x, y - 4], [x - tail * 0.7, y - 1], [x, y]], c.fx3)
          p.line(x - tail * 0.8, y, x + 9, y, c.fx4)
          p.line(x, y + 3, x + 9, y + 1, c.fx2)
          p.line(x - 4, y - 7, x + 1, y - 4, c.fx2) // side barbs
          p.line(x - 4, y + 7, x + 1, y + 4, c.fx1)
        }
        for (let i = 0; i < 12; i++) {
          const age = (t - RELEASE) - i * 0.7
          if (age < 0) continue
          const px = lerp(66, HIT.x, i / 12)
          p.px(px + hash(i, 31) * 4, 57 + (hash(i, 32) - 0.5) * 14 + age * 0.4, i % 2 ? c.fx2 : c.fx3)
        }
      },
    },
    {
      name: 'Burst in front',
      note: 'Each spike overshoots its length and settles, a fraction of a tick after its neighbour.',
      draw: (p, f) => burst(p, f, spikesFront, 2),
    },
    {
      name: 'Impact',
      note: 'Three ticks of white core, a broken ring, then debris on arcs that slows and falls.',
      draw: (p, f) => {
        const { c, t } = f
        const age = t - IMPACT
        if (age < 0 || age > 34) return
        const x = HIT.x - 8
        const y = HIT.y
        if (age < 3) {
          const r = [9, 15, 11][age]
          for (let i = 0; i < 10; i++) {
            const a = i * 0.628 + 0.2
            const l = r * (i % 2 ? 2.3 : 1.5)
            p.poly([[x + Math.cos(a - 0.16) * r * 0.7, y + Math.sin(a - 0.16) * r * 0.7], [x + Math.cos(a) * l, y + Math.sin(a) * l], [x + Math.cos(a + 0.16) * r * 0.7, y + Math.sin(a + 0.16) * r * 0.7]], c.fx3)
          }
          p.disc(x, y, r, c.fx3)
          p.disc(x, y, r * 0.75, c.fx4)
        }
        if (age < 10) {
          const u = easeOut((age + 1) / 10)
          shock(p, x + 6, 82, 8 + u * 58, 2 + u * 9, 3.4 - u * 2.4, age < 4 ? c.fx4 : c.fx3, u * 0.6, 5)
        }
        for (let i = 0; i < 20; i++) {
          const life = 12 + hash(i, 40) * 20
          if (age > life || age < 1) continue
          const a = -2.7 + hash(i, 41) * 2.4
          const v = 1.6 + hash(i, 42) * 2.4
          const [px, py] = thrown(x, y, Math.cos(a) * v, Math.sin(a) * v, 0.22, age)
          const yy = py > 84 ? 84 : py
          const col = age < life * 0.35 ? c.fx4 : age < life * 0.7 ? c.fx3 : c.fx1
          if (i % 3) p.px(px, yy, col)
          else if (f.variant === 'Fire') p.rect(px, yy, 2, 2, col)
          else p.line(px, yy, px + Math.cos(a) * 3, yy + 2, col)
        }
      },
    },
    {
      name: 'Aftermath',
      note: 'Cold mist slides along the floor, or smoke climbs. It lasts longer than everything before it.',
      draw: (p, f) => {
        const { c, t } = f
        const e = envelope(t, IMPACT + 4, IMPACT + 16, FADE, FADE + 24)
        if (!e) return
        if (f.variant === 'Fire') {
          const list = []
          for (let i = 0; i < 9; i++) {
            const u = span(t, IMPACT + 8 + i * 5, 34)
            if (u >= 0) list.push({ x: 116 + (hash(i, 50) - 0.5) * 26 + u * 9, y: 52 - easeOut(u) * 46, r: u > 0.6 ? (1 - u) * 16 : 2 + u * 9, heat: 0.45 - u * 0.4 })
          }
          cells(p, list, [c.s2, c.s3, c.mist, c.s4], 0.2, 0.9, 1.2)
          for (let i = 0; i < 16; i++) {
            const u = cycle(f, 5, hash(i, 51))
            if (u < 0.8 * e) p.px(100 + hash(i, 52) * 44 + Math.sin(u * 8 + i) * 3, 82 - u * 58, u < 0.4 ? c.fx3 : c.fx1)
          }
          return
        }
        for (let i = 0; i < 9; i++) {
          const u = span(t, IMPACT + 4 + i * 5, 36)
          if (u < 0) continue
          const side = i % 2 ? 1 : -1
          const cx = 120 + side * (10 + easeOut(u) * 52)
          const cy = 81 + (i % 3) * 2.5
          const s = Math.sin(u * Math.PI)
          for (let x = -14; x <= 14; x++) {
            const h = Math.round(s * (5.5 * Math.sqrt(1 - (x / 14.5) ** 2) + noise(x * 0.35 + i * 9, 53) * 4 - 1.5))
            for (let k = 0; k < h; k++) p.px(cx + x * (0.6 + s * 0.5), cy - k, k === h - 1 && h > 2 && noise(x * 0.5, i + 54) > 0.4 ? c.fx1 : c.mist)
          }
        }
        for (let i = 0; i < 14; i++) {
          // glints on the ice, each one a two-tick cross
          const k = (t + i * 9) % 26
          if (k < 3 && t < FADE) {
            const x = 98 + hash(i, 54) * 52
            const y = 32 + hash(i, 55) * 48
            if (p.get(x, y) < 0) continue
            p.px(x, y, c.fx4)
            if (k === 1) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) p.px(x + a, y + b, c.fx3)
          }
        }
      },
    },
    {
      name: 'Dark frame',
      note: 'Near-black shapes at the edges never get lit, which makes the light look brighter.',
      draw: (p, { c }) => {
        for (let y = 0; y < H; y++) {
          const w = 5 + noise(y * 0.12, 61) * 3 - (y < 60 ? 0 : (60 - y) * 0.25)
          for (let x = 0; x < w; x++) p.px(x, y, c.ink)
          const v = 3 + noise(y * 0.14, 62) * 3 - (y < 66 ? 0 : (66 - y) * 0.3)
          for (let x = 0; x < v; x++) p.px(W - 1 - x, y, c.ink)
        }
        p.terrain((x) => 90 - noise(x * 0.11, 63) * 4 + (x > 24 && x < 150 ? 2 : 0), H, c.ink)
      },
    },
  ],
} satisfies SceneDef
