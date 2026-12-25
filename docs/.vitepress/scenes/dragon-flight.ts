// A dragon crossing a sea of clouds at dusk. 12 fps, 128 ticks, one wing beat = 16 ticks (6 down, 10 up).
import { actor, facets, joint, keyed, limb, polar, type Ramp, type Shape, type V } from './_actors.ts'
import { cycle, hash, lerp, noise, wave, type Painter, type Pal, type SceneDef } from './_painter.ts'

const W = 160
const H = 90
const LOOP = 128
const BEAT = 16
const SUN: V = [131, 55]

const palettes: Record<string, Pal> = {
  Dusk: {
    sky0: '#2a2350', sky1: '#54346e', sky2: '#97487e', sky3: '#e0707a', sky4: '#ffb27a', orb: '#fff0c8', star: '#a98bc0',
    streak: '#7c3f78', streakL: '#ff9d80',
    cl0: '#5a3a74', cl1: '#8a4d86', cl2: '#c4688a', cl3: '#f59a88', cl4: '#ffd9a0',
    skinD: '#12263f', skin: '#1f5663', skinL: '#3f9a86', belly: '#b7a878', bellyD: '#6f6a62', horn: '#f4dfae', hornD: '#a07a62',
    memD: '#163a55', mem: '#2a7a7c', memL: '#66bd98', memG: '#c9e6a0', farD: '#162444', far: '#264468', farL: '#3a6a80',
    ink: '#0f1130', eye: '#ffe45a', rim: '#ffc98a', bird: '#1e1840',
  },
  Moon: {
    sky0: '#080c22', sky1: '#101a3c', sky2: '#1c305c', sky3: '#35578a', sky4: '#6f97b8', orb: '#f3f8ff', star: '#c6d6ea',
    streak: '#1a2a50', streakL: '#5a80a8',
    cl0: '#16244a', cl1: '#26406e', cl2: '#446a98', cl3: '#7aa2c2', cl4: '#d3e6ee',
    skinD: '#2a0f28', skin: '#6e1f3c', skinL: '#b8424c', belly: '#c0a89a', bellyD: '#6a5664', horn: '#f0e6d8', hornD: '#8a7480',
    memD: '#4a1434', mem: '#962c44', memL: '#dc6a52', memG: '#ffb98a', farD: '#220f2c', far: '#46203e', farL: '#6e3450',
    ink: '#070818', eye: '#b8ffd8', rim: '#a8cce8', bird: '#060818',
  },
}

// ---- Wing beat ----
const beatPose = (t: number) => keyed(t, BEAT, [
  [0, { lift: 78, open: 1 }, 'in'], // top: fully spread
  [3, { lift: 18, open: 1.04 }, 'lin'], // power stroke, fastest through the middle
  [6, { lift: -42, open: 0.98 }, 'out'], // bottom
  [8, { lift: -40, open: 0.8 }, 'io'], // wrists fold
  [13, { lift: 46, open: 0.64 }, 'io'], // dragged up half closed
])
/** The body answers the wings: it rises while they push down and sinks while they come back up. */
const bob = (t: number) => 3 - Math.sin(((t - 3.5) / BEAT) * Math.PI * 2) * 3.2

const SPANW = 50
/**
 * A point on the wing. s = distance from the shoulder toward the tip, c = distance back from the leading edge.
 * The tip copies the shoulder three ticks late, which bends the wing against its own motion.
 */
function wingAt(o: V, t: number, s: number, c: number, near: number): V {
  let y = 0
  let x = 0
  const k = beatPose(t)
  const len = s * (s > 18 ? lerp(1, k.open, (s - 18) / 32) : 1)
  const n = 8
  for (let i = 0; i < n; i++) {
    const a = beatPose(t - ((i + 0.5) / n) * (s / SPANW) * 3).lift / 57.3
    y -= (Math.sin(a) * len) / n
    y += (Math.cos(a) * len * 0.34 * near) / n
    x -= (Math.cos(a) * len * 0.12) / n
  }
  return [o[0] + x - c * 0.92 - s * 0.1, o[1] + y + c * 0.12]
}
const lead = (s: number) => (s < 19 ? -s * 0.42 : -8 + ((s - 19) / 31) ** 1.5 * 24)
const ribs: [number, number][] = [[50, 16], [41, 30], [28, 33], [14, 27], [0, 20]] // finger tips: span, chord
function trail(s: number) {
  for (let i = 0; i + 1 < ribs.length; i++) {
    const [s1, c1] = ribs[i]
    const [s0, c0] = ribs[i + 1]
    if (s <= s1 && s >= s0) {
      const u = (s - s0) / (s1 - s0)
      return lerp(c0, c1, u) - Math.sin(u * Math.PI) * 6.5 // skin sags between the fingers
    }
  }
  return 16
}
function wing(p: Painter, o: V, t: number, near: number, c: [string, string, string, string], bone: Ramp) {
  const up = beatPose(t - 1).lift > 4 // raised wing: we see the glowing underside
  for (let s = 0; s <= SPANW; s += 0.55) {
    const a = lead(s)
    const b = trail(s)
    for (let k = a; k <= b; k += 0.55) {
      const v = (k - a) / Math.max(1, b - a)
      // which finger panel are we in? shade each one from its bone toward the sag
      const fan = Math.atan2(s - 19, k + 8)
      const q = ((fan + 1.6) * 1.75) % 1
      const tone = (up ? 0.9 : 0.1) + (q > 0.55 ? 0.9 : 0) + v * 0.9 + (s > 34 ? 0.35 : 0)
      const xy = wingAt(o, t, s, k, near)
      p.px(xy[0], xy[1], c[Math.min(3, Math.floor(tone))])
    }
  }
  const at = (s: number, k: number) => wingAt(o, t, s, k, near)
  const wrist = at(19, -8)
  for (const [s, k] of ribs.slice(0, 4)) {
    const m = at(lerp(19, s, 0.5), lerp(-8, k, 0.42))
    limb(p, [wrist, m, at(s, k)], [1.3, 0.95, 0.6], bone, [0.5, -0.7])
  }
  limb(p, [o, at(9, 1), wrist], [3, 2.2, 1.7], bone, [0.5, -0.7])
  const claw = at(21, -13)
  p.line(wrist[0], wrist[1], claw[0], claw[1], bone[2])
}

// ---- Body ----
function spine(t: number): V[] {
  const b = bob(t)
  const root: V = [66, 46 + b]
  const pts: V[] = [root]
  for (let i = 1; i < 14; i++) {
    const late = t - i * 1.15
    pts.push(polar(pts[i - 1], 176 + Math.sin((late / BEAT) * Math.PI * 2 + 0.6) * (4 + i * 2.5) - i * 0.5, 4.3))
  }
  return pts
}
const headRows = [
  '..H.........................',
  '...HH..H....................',
  '....HHh.HH..................',
  '.....HHh.HHh.......l........',
  '......HHhdHHh...llll........',
  '.......ddddddlllssslll......',
  '..Hh..dddssssskkssssslll.l..',
  '...HhhddsssssskyksssssslllL.',
  '....dhdsssssssskkssssssssksl',
  '....ddsssssssssssssssssssssk',
  '...dddsssddkkkwkwkwkwkwkkkk.',
  '....dddsssdddkkkkkkkkkkk....',
  '.....dddsssddwkwkwkwk.......',
  '......ddddsssssssssss.......',
  '........dddddddddd..........',
]
const spike = (c: string, d: string): Shape[] => [[d, [[-2, 0], [2, 0], [-2.4, -4]]], [c, [[-1, 0], [2, 0], [-2.2, -3.6]]]]

function bank(p: Painter, shift: number, period: number, base: number, size: number, seed: number, tones: string[]) {
  const [body, lit, edge] = tones
  const puffs: V[] = []
  const rad: number[] = []
  for (let k = -1; k <= W / period + 1; k++)
    for (let i = 0; i < 10; i++) {
      puffs.push([((i + hash(i, seed + 1) * 0.8) / 10) * period + k * period + shift, base + hash(i, seed + 2) * size])
      rad.push(size * (0.5 + hash(i, seed) * 0.8) * (i % 4 ? 1 : 1.35))
    }
  puffs.forEach(([x, y], i) => p.ellipse(x, y, rad[i] * 1.45, rad[i], edge))
  puffs.forEach(([x, y], i) => p.ellipse(x - 1.2, y + 1.4, rad[i] * 1.38, rad[i] * 0.95, lit))
  puffs.forEach(([x, y], i) => p.ellipse(x - rad[i] * 0.35, y + rad[i] * 0.45, rad[i] * 1.25, rad[i] * 0.85, body))
  p.rect(0, Math.round(base + size * 1.1), W, H, body)
}

export default {
  title: 'Dragon over the clouds',
  w: W, h: H, fps: 12, loop: LOOP,
  palettes,
  layers: [
    {
      name: 'Sky',
      note: 'A low sun on the right: every lit edge below faces it.',
      draw: (p, f) => {
        const { c } = f
        p.gradient(0, 66, [c.sky0, c.sky1, c.sky2, c.sky3, c.sky4], 0.5)
        p.rect(0, 66, W, H - 66, c.cl2)
        for (let i = 0; i < 26; i++) if (wave(f, 2 + (i % 4), hash(i, 3)) > -0.6) p.px(hash(i, 1) * W, hash(i, 2) ** 1.5 * 26, c.star)
        p.dither(SUN[0] - 32, SUN[1] - 32, 64, 60, c.sky4, (x, y) => 0.85 - Math.hypot(x - SUN[0], y - SUN[1]) / 32)
        p.disc(SUN[0], SUN[1], 10.4, c.orb)
      },
    },
    {
      name: 'Streaks',
      note: 'Thin high clouds, one slow lap per loop.',
      draw: (p, f) => {
        for (let i = 0; i < 6; i++) {
          const len = 40 + hash(i, 13) * 44
          const x0 = ((hash(i, 14) * 260 - cycle(f, 1) * 260 + 520) % 260) - 90
          for (let x = 0; x < len; x++) {
            const taper = Math.sin((x / len) * Math.PI)
            const y = 10 + i * 6.5 + noise(x * 0.1, i) * 2
            for (let k = 0; k < taper * (0.7 + noise(x * 0.2, i + 9) * 2); k++) p.px(x0 + x, y - k, f.c.streak)
            if (taper > 0.45 && noise(x * 0.3, i + 30) > 0.4) p.px(x0 + x, y + 1, f.c.streakL)
          }
        }
      },
    },
    {
      name: 'Far clouds',
      note: 'Small, bright and slow. They catch the sun first.',
      draw: (p, f) => {
        const { c } = f
        bank(p, -cycle(f, 1) * 80, 80, 66, 5, 21, [c.cl2, c.cl3, c.cl4])
      },
    },
    {
      name: 'Birds',
      note: 'A tiny flock tells you the dragon is enormous.',
      draw: (p, f) => {
        for (let i = 0; i < 5; i++) {
          const x = 34 - Math.abs(i - 2) * 6 + wave(f, 1, 0.1) * 4
          const y = 20 + i * 3 + wave(f, 1, 0.35) * 2
          const b = cycle(f, 16, i * 0.17)
          p.px(x, y, f.c.bird)
          for (const s of [-1, 1]) p.px(x + s, y + (b < 0.4 ? -1 : b < 0.6 ? 0 : 1), f.c.bird)
        }
      },
    },
    {
      name: 'Air',
      note: 'Short wisps rush past behind the dragon, faster than any cloud.',
      draw: (p, f) => {
        for (let i = 0; i < 7; i++) {
          const x = 220 - cycle(f, 4 + (i % 2), hash(i, 41)) * 280
          p.rect(x, 12 + hash(i, 42) * 56, 5 + hash(i, 43) * 9, 1, f.c.cl3)
        }
      },
    },
    {
      name: 'Far wing',
      note: 'The same beat in darker colors. Two wings that match keep the body between them.',
      draw: (p, f) => {
        const { c } = f
        actor(p, (a) => wing(a, [87, 41 + bob(f.t)], f.t, -0.3, [c.farD, c.far, c.farL, c.farL], [c.farD, c.farD, c.far]), { outline: c.ink })
      },
    },
    {
      name: 'Body',
      note: 'It rises on the down stroke and sinks on the up stroke, always against the wings.',
      draw: (p, f) => {
        const { c, t } = f
        const b = bob(t)
        const skin: Ramp = [c.skinD, c.skin, c.skinL]
        const L: V = [0.45, -0.85]
        const tail = spine(t)
        const hip = tail[0]
        const chest: V = [90, 45 + b]
        // the head is a stabiliser: it moves only a third as much as the chest
        const head: V = [118, 35 + b * 0.35]
        const n1: V = [100, 42.5 + b * 0.9]
        const n2: V = [109, 38 + b * 0.6]
        actor(p, (a) => {
          const farFoot: V = [50, 55 + b * 0.8]
          limb(a, [[hip[0] + 1, hip[1] + 3], [60, 55 + b], farFoot], [3.4, 2.4, 1.4], [c.skinD, c.skinD, c.skin], L)
          // tail, with a blade at the end
          const tip = tail[13]
          const deg = Math.atan2(tip[1] - tail[11][1], tip[0] - tail[11][0]) * 57.3
          facets(a, [[c.memD, [[-3, 0], [3, -5], [12, 0], [3, 5]]], [c.memL, [[-1, 0], [3, -4], [11, 0]]]], tip, deg)
          limb(a, tail, tail.map((_, i) => 5.6 * (1 - i / 14.5) ** 0.85), skin, L, 0.42)
          limb(a, [hip, [78, 46.5 + b], chest], [6, 7.2, 7.6], skin, L, 0.42)
          limb(a, [chest, n1, n2, [head[0] - 3, head[1] + 2]], [7.4, 5.4, 4.4, 4], skin, L, 0.42)
          // belly plates: a pale strip cut by dark seams
          const plates: V[] = [[hip[0] + 2, hip[1] + 4.6], [78, 52 + b], [91, 51 + b], [101.5, 46.6 + b * 0.9], [111, 41 + b * 0.6]]
          for (let i = 0; i < 4; i++)
            for (let u = 0; u < 1; u += 0.03) {
              const x = lerp(plates[i][0], plates[i + 1][0], u)
              const y = lerp(plates[i][1], plates[i + 1][1], u)
              const seam = Math.round(x) % 4 === 0
              for (let k = -1; k <= 1; k++) if (a.get(x, y + k) >= 0) a.px(x, y + k, seam ? c.bellyD : k < 1 ? c.belly : c.bellyD)
            }
          // spikes ride on the back line
          for (let i = 11; i > 0; i -= 2) facets(a, spike(c.horn, c.hornD), [tail[i][0], tail[i][1] - 5 * (1 - i / 14.5)], 0, 0.55 + (11 - i) * 0.05, 0.55 + (11 - i) * 0.05)
          for (const [x, y, k] of [[70, 40.5 + b, 1], [77, 39.6 + b, 1], [98, 38 + b * 0.9, 1], [105, 35.4 + b * 0.7, 0.85]]) facets(a, spike(c.horn, c.hornD), [x, y], 0, k, k)
          // near legs tucked against the body
          const knee = joint([hip[0] + 4, hip[1] + 2], [57, 57 + b * 0.8], 9, 9, -1)
          limb(a, [[hip[0] + 4, hip[1] + 2], knee], [5.2, 3.2], skin, L)
          limb(a, [knee, [57, 57 + b * 0.8], [51, 57.5 + b * 0.7]], [3, 1.7, 1.3], skin, L)
          limb(a, [[93, 49 + b], [89, 56 + b], [96, 57.5 + b * 0.8]], [3.6, 2.2, 1.4], skin, L)
          for (const [x, y] of [[49, 58.5 + b * 0.7], [98, 59 + b * 0.8]]) for (let i = 0; i < 3; i++) a.px(x + i * 1.6 - 1, y + (i % 2), c.horn)
          a.sprite(headRows, { H: c.horn, h: c.hornD, d: c.skinD, s: c.skin, l: c.skinL, L: c.skinL, k: c.ink, y: c.eye, w: c.horn }, head[0] - 9, head[1] - 7)
        }, { outline: c.ink, rim: c.rim, from: [1, 1], keep: undefined })
      },
    },
    {
      name: 'Near wing',
      note: 'Six ticks down and wide open, ten ticks up and half folded. The tip trails three ticks behind.',
      draw: (p, f) => {
        const { c } = f
        actor(p, (a) => wing(a, [85, 42 + bob(f.t)], f.t, 1, [c.memD, c.mem, c.memL, c.memG], [c.skinD, c.skin, c.skinL]), { outline: c.ink })
      },
    },
    {
      name: 'Near clouds',
      note: 'Two and four times faster than the far bank. The bottom edge hides nothing important.',
      draw: (p, f) => {
        const { c } = f
        bank(p, -cycle(f, 1) * 160, 160, 76, 6, 24, [c.cl1, c.cl2, c.cl3])
        bank(p, -cycle(f, 2) * 160, 160, 86, 7, 27, [c.cl0, c.cl1, c.cl2])
      },
    },
  ],
} satisfies SceneDef
