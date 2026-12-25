// A cloaked wanderer in strong wind above a sea of clouds. 12 fps, 144 ticks, one cape wave per 12 ticks.
import { actor, cloth, limb, polar, type V } from './_actors.ts'
import { clamp, cycle, hash, lerp, noise, wave, type Frame, type Painter, type Pal, type SceneDef } from './_painter.ts'

const W = 160
const H = 90
const LOOP = 144
const FX = 100 // feet
const FY = 66
const SUN: V = [132, 46]

const palettes: Record<string, Pal> = {
  Sunrise: {
    sky0: '#23375c', sky1: '#3f5f86', sky2: '#7e93a8', sky3: '#dcb296', sky4: '#ffdc9c', orb: '#fff7da',
    wispD: '#6b7f9c', wispL: '#f3c7a0', far: '#8090a8', farL: '#d3aa97',
    cl0: '#61769a', cl1: '#8fa0b8', cl2: '#c9b8b6', cl3: '#f7d9b2', cl4: '#fff3d4',
    rock0: '#171b30', rock1: '#28304a', rock2: '#444c68', rock3: '#94737a', grass: '#2f4a50', grassL: '#d0a06a',
    cape0: '#4a1530', cape1: '#8c2238', cape2: '#cf3f3f', cape3: '#ff8a55', scarfD: '#c07a2c', scarf: '#ffc04a', scarfL: '#fff0a8',
    cloth0: '#191c30', cloth1: '#2f3650', cloth2: '#576282', skin: '#e8a57c', skinD: '#a8604e', wood: '#5a3a35', woodL: '#c08050', ink: '#0d0f1e',
    bird: '#28304a', dust: '#ffe9c0',
  },
  Storm: {
    sky0: '#12161f', sky1: '#1f2833', sky2: '#364550', sky3: '#5a6d72', sky4: '#93a69a', orb: '#d9e3cf',
    wispD: '#27323d', wispL: '#76898a', far: '#3b4a54', farL: '#5c6f74',
    cl0: '#2c3843', cl1: '#43535d', cl2: '#63767c', cl3: '#8b9e9b', cl4: '#b9c8bb',
    rock0: '#0b0e14', rock1: '#171d26', rock2: '#2a343d', rock3: '#5a6d72', grass: '#1d2c2c', grassL: '#6f8578',
    cape0: '#331226', cape1: '#6b1c30', cape2: '#ab2f3a', cape3: '#e0665a', scarfD: '#8a6a30', scarf: '#d0a548', scarfL: '#f2e2a0',
    cloth0: '#0f121b', cloth1: '#1f2733', cloth2: '#42505d', skin: '#c08a74', skinD: '#7a4a48', wood: '#33262a', woodL: '#7a6458', ink: '#06080c',
    bird: '#12161f', dust: '#b9c8bb',
  },
}

/** Gust strength 0 … 1. One strong gust per loop: quick to arrive, slow to leave. */
function gust(t: number) {
  const u = (((t % LOOP) + LOOP) % LOOP) / LOOP
  const g = u < 0.4 ? 0 : u < 0.5 ? (u - 0.4) / 0.1 : 1 - (u - 0.5) / 0.4
  const s = clamp(g)
  return s * s * (3 - 2 * s)
}
/** Chain of links. Every link repeats what the one before it did `lag` ticks earlier. */
function chain(t: number, root: V, n: number, seg: number, lag: number, period: number, rest: number, lifted: number, amp: number, late = 0): V[] {
  const out: V[] = [root]
  for (let i = 1; i < n; i++) {
    const then = t - (i - 1) * lag - late
    const g = gust(then)
    const swing = Math.sin((then / period) * Math.PI * 2) * amp * (0.35 + (0.65 * i) / n) * (1 - g * 0.25)
    out.push(polar(out[i - 1], lerp(rest, lifted, g) + swing, seg))
  }
  return out
}
const along = (pts: V[]) => (u: number): V => {
  const k = clamp(u) * (pts.length - 1)
  const i = Math.min(pts.length - 2, Math.floor(k))
  return [lerp(pts[i][0], pts[i + 1][0], k - i), lerp(pts[i][1], pts[i + 1][1], k - i)]
}

function ribbon(p: Painter, pts: V[], r0: number, r1: number, f: Frame, lag: number) {
  for (let i = 1; i < pts.length; i++) {
    const fold = Math.sin(((f.t - i * lag) / 12) * Math.PI * 2 + 1)
    const c = fold > 0.45 ? f.c.scarfL : fold < -0.5 ? f.c.scarfD : f.c.scarf
    const a = lerp(r0, r1, (i - 1) / pts.length)
    limb(p, [pts[i - 1], pts[i]], [a, a], [f.c.scarfD, c, c])
  }
}

/** Billowing cloud bank that repeats every `period` pixels. */
function bank(p: Painter, shift: number, period: number, base: number, size: number, seed: number, body: string, lit: string, edge: string) {
  const n = 9
  const puffs: [number, number, number][] = []
  for (let k = -1; k <= W / period + 1; k++)
    for (let i = 0; i < n; i++) {
      const r = size * (0.55 + hash(i, seed) * 0.75)
      puffs.push([((i + hash(i, seed + 1) * 0.7) / n) * period + k * period + shift, base + hash(i, seed + 2) * size * 0.8, r])
    }
  for (const [x, y, r] of puffs) p.ellipse(x, y, r * 1.5, r, lit)
  for (const [x, y, r] of puffs) p.ellipse(x - 1.3, y + 2, r * 1.42, r * 0.95, body)
  for (const [x, y, r] of puffs)
    if (r > size * 0.85) for (let a = -75; a < -8; a += 3) p.px(x + Math.cos(a / 57.3) * r * 1.42, y + Math.sin(a / 57.3) * r * 0.95, edge)
  p.rect(0, Math.round(base + size * 0.9), W, H, body)
}

const peaks: [number, number, number][] = [[26, 34, 0.9], [44, 41, 0.8], [78, 45, 0.9], [151, 38, 0.8]]
const ground = (x: number) =>
  x < 116 ? 66 + Math.max(0, (90 - x) * 0.13) + (x > 90 && x < 113 ? 0 : noise(x * 0.25, 4) * 2.2) : 66 + (x - 116) ** 1.5 * 0.9

export default {
  title: 'Wanderer on the ridge',
  w: W, h: H, fps: 12, loop: LOOP,
  palettes,
  layers: [
    {
      name: 'Sky',
      note: 'Cold above, warm at the sun. The red cape will be the only strong red.',
      draw: (p, { c }) => {
        p.gradient(0, 62, [c.sky0, c.sky1, c.sky2, c.sky3, c.sky4], 0.45)
        p.rect(0, 62, W, H - 62, c.cl1)
        p.dither(SUN[0] - 34, SUN[1] - 30, 62, 60, c.sky4, (x, y) => 0.85 - Math.hypot(x - SUN[0], y - SUN[1]) / 30)
        p.disc(SUN[0], SUN[1], 7.4, c.orb)
      },
    },
    {
      name: 'High clouds',
      note: 'Long streaks point in the wind direction before anything moves.',
      draw: (p, f) => {
        for (let i = 0; i < 7; i++) {
          const len = 34 + hash(i, 3) * 40
          const x0 = ((hash(i, 4) * 240 - cycle(f, 1) * 240 + 480) % 240) - 75
          const y0 = 5 + i * 4.4
          for (let x = 0; x < len; x++) {
            const taper = Math.sin((x / len) * Math.PI)
            const y = y0 - x * 0.06 + noise(x * 0.12, i) * 2
            const h = taper * (0.6 + noise(x * 0.2, i + 9) * 2.2)
            for (let k = 0; k < h; k++) p.px(x0 + x, y - k, f.c.wispD)
            if (taper > 0.5 && noise(x * 0.35, i + 30) > 0.45) p.px(x0 + x, y + 1, f.c.wispL)
          }
        }
      },
    },
    {
      name: 'Far peaks',
      note: 'Islands in the clouds. Only the side facing the sun is warm.',
      draw: (p, { c }) => {
        for (const [cx, top, s] of peaks)
          for (let x = cx - 40; x < cx + 40; x++) {
            const y0 = top + Math.abs(x - cx) * s + noise(x * 0.5, cx) * 3
            for (let y = Math.round(y0); y < 66; y++) {
              const edge = cx + (noise(y * 0.45, cx) - 0.5) * 7
              const lit = cx < SUN[0] ? x > edge : x < edge
              p.px(x, y, lit && noise(x * 0.5 - y * 0.4, 7) > 0.35 ? c.farL : c.far)
            }
          }
      },
    },
    {
      name: 'Cloud sea',
      note: 'Three banks. Near ones are larger and travel further in the same time.',
      draw: (p, f) => {
        const { c } = f
        bank(p, -cycle(f, 1) * 40, 40, 61, 5, 11, c.cl1, c.cl3, c.cl4)
        p.dither(0, 58, W, 10, c.cl3, (x) => 0.75 - Math.abs(x - SUN[0]) / 50)
        bank(p, -cycle(f, 1) * 80, 80, 69, 7, 14, c.cl1, c.cl2, c.cl3)
        bank(p, -cycle(f, 1) * 160, 160, 80, 9, 17, c.cl0, c.cl1, c.cl2)
      },
    },
    {
      name: 'Birds',
      note: 'Tiny, slow and far: they give the drop its size.',
      draw: (p, f) => {
        for (let i = 0; i < 4; i++) {
          const x = 62 - i * 6 + wave(f, 1, i * 0.05) * 5
          const y = 27 + [0, 3, -2, 5][i] + wave(f, 2, i * 0.1) * 1.5
          const beat = cycle(f, 12, i * 0.21)
          const up = beat < 0.35 ? -1 : beat < 0.7 ? 1 : 0
          p.px(x, y, f.c.bird)
          for (const s of [-1, 1]) {
            p.px(x + s, y + (up < 0 ? -1 : 0), f.c.bird)
            p.px(x + s * 2, y + up, f.c.bird)
          }
        }
      },
    },
    {
      name: 'Ridge',
      note: 'A dark wedge that points at the figure, with a warm rim where the sun touches it.',
      draw: (p, { c }) => {
        p.terrain(ground, H, c.rock1)
        for (let x = 0; x < W; x++) {
          const y0 = Math.round(ground(x))
          for (let y = y0; y < H; y++) {
            const d = y - y0
            const s = x * 0.6 + y * 1.1 + noise(y * 0.3, 8) * 5
            const slab = Math.floor(s / 11)
            const u = s - slab * 11
            if (d > 2 && hash(slab, 40) > 0.35 && u < 2 + hash(slab, 41) * 3) p.px(x, y, c.rock2)
            if (d > 9 + noise(x * 0.12, 42) * 12 || (d > 3 && u > 9.6)) p.px(x, y, c.rock0)
          }
          if (x > 60 && noise(x * 0.4, 43) > 0.25) p.px(x, y0, x > 84 ? c.rock3 : c.rock2)
          if (x > 112) for (let y = y0; y < Math.min(H, ground(x + 1)); y++) p.px(x, y, c.rock3)
        }
      },
    },
    {
      name: 'Cape',
      note: 'Twelve links. Each one copies its neighbour one tick later, so the wave runs from shoulder to hem.',
      draw: (p, f) => {
        const { c, t } = f
        const top = chain(t, [FX - 1, FY - 26], 13, 3.5, 1, 12, 158, 181, 24)
        const low = chain(t, [FX - 3, FY - 22], 13, 2.9, 1, 12, 134, 155, 17, 2)
        actor(p, (a) => cloth(a, along(top), along(low), 42, 24, (u, v) => {
          // torn hem: the last tenth is cut into tongues
          if (u > 0.87 + 0.13 * Math.abs(Math.sin(v * 9 + 0.6))) return null
          const s = Math.sin(((t - u * 12) / 12) * Math.PI * 2 + v * 2.6)
          const k = s + (v < 0.12 ? 0.9 : 0) - v * 0.35
          return k > 0.78 ? c.cape3 : k > 0.05 ? c.cape2 : k > -0.72 ? c.cape1 : c.cape0
        }), { outline: c.ink })
      },
    },
    {
      name: 'Wanderer',
      note: 'The body hardly moves: it leans into the wind and gives one pixel when the gust hits.',
      draw: (p, f) => {
        const { c, t } = f
        const lean = Math.round(gust(t) * 2)
        const breath = wave(f, 4) > 0.2 ? 1 : 0
        const L: V = [0.8, -0.5]
        const cl: [string, string, string] = [c.cloth0, c.cloth1, c.cloth2]
        actor(p, (a) => {
          const hip: V = [FX + lean * 0.5, FY - 14]
          const sh: V = [FX + 1 + lean, FY - 23 - breath * 0.6]
          limb(a, [hip, [FX - 5, FY - 7], [FX - 7, FY - 2]], [3, 2.4, 1.9], [c.cloth0, c.cloth0, c.cloth1], L)
          a.rect(FX - 9, FY - 2, 5, 2, c.ink)
          limb(a, [hip, [FX + 5, FY - 8], [FX + 5, FY - 2]], [3.2, 2.6, 2], cl, L)
          a.rect(FX + 3, FY - 2, 6, 2, c.ink)
          a.rect(FX + 3, FY - 4, 5, 1, c.wood)
          // tunic, belt, mantle over the shoulders
          limb(a, [hip, sh], [4, 4.6], cl, L)
          a.rect(hip[0] - 4, hip[1], 9, 2, c.wood)
          a.px(hip[0] + 2, hip[1], c.scarfL)
          limb(a, [[sh[0] - 3, sh[1] + 2], [sh[0] + 2, sh[1] + 1]], [3.6, 3.4], [c.cape0, c.cape1, c.cape2], L, 0.4)
          // staff and arm
          const hand: V = [FX + 11 + lean * 0.5, FY - 17]
          a.line(hand[0] - 1, FY - 36, hand[0] + 1, FY, c.wood)
          a.line(hand[0], FY - 36, hand[0] + 2, FY, c.woodL)
          a.rect(hand[0] - 2, FY - 38, 4, 2, c.wood)
          a.rect(hand[0] - 1, FY - 39, 3, 1, c.woodL)
          limb(a, [[sh[0] + 2, sh[1] + 2], [sh[0] + 5, sh[1] + 8], hand], [2.4, 2.1, 1.6], cl, L)
          limb(a, [hand, hand], [1.7, 1.7], [c.skinD, c.skin, c.skin], L)
          a.sprite([
            '...ccccc...',
            '..cccccCC..',
            '.ccccccCCC.',
            '.cccccckkC.',
            'dccccckkss.',
            'dcccckkske.',
            'ddccckkssss',
            '.dcccckSss.',
            '.ddccccSS..',
            '..ddccc....',
          ], { c: c.cape1, C: c.cape2, d: c.cape0, k: c.ink, s: c.skin, S: c.skinD, e: c.ink }, Math.round(sh[0] + 2) - 6, Math.round(sh[1] - 11))
        }, { outline: c.ink, rim: c.cape3, from: [1, -1] })
      },
    },
    {
      name: 'Scarf',
      note: 'Lighter than the cape, so it has more links, bigger swings and never quite agrees with it.',
      draw: (p, f) => {
        const neck: V = [FX - 2 + Math.round(gust(f.t) * 2), FY - 25]
        actor(p, (a) => {
          ribbon(a, chain(f.t, [neck[0], neck[1] + 1], 14, 2.7, 1.4, 12, 172, 190, 32, 3), 1.3, 0.8, f, 1.4)
          ribbon(a, chain(f.t, neck, 18, 2.8, 1.2, 12, 184, 197, 34), 1.6, 1, f, 1.2)
          limb(a, [[neck[0], neck[1]], [neck[0] + 6, neck[1] + 1]], [1.8, 1.7], [f.c.scarfD, f.c.scarf, f.c.scarfL], [0.8, -0.5])
        }, { outline: f.c.ink })
      },
    },
    {
      name: 'Grass',
      note: 'The gust runs along the ridge: blades near the edge bend first, the ones behind follow.',
      draw: (p, f) => {
        for (let i = 0; i < 70; i++) {
          const x = 4 + hash(i, 60) * 112
          if (x > 90 && x < 113 && i % 3) continue
          const tall = 3 + hash(i, 61) * (x < 60 ? 7 : 4)
          const g = gust(f.t - (118 - x) * 0.12)
          const flick = wave(f, 12, x * 0.02) * (0.6 + g)
          for (let k = 0; k <= tall; k++) {
            const u = k / tall
            p.px(x - u * u * (2.5 + g * 3.5 + flick), ground(x) - k * (1 - g * 0.25), i % 3 === 0 && u > 0.5 ? f.c.grassL : f.c.grass)
          }
        }
      },
    },
    {
      name: 'Wind',
      note: 'A few specks and thin lines on the gust only. Quiet wind needs none.',
      draw: (p, f) => {
        const g = gust(f.t)
        for (let i = 0; i < 16; i++) {
          const u = cycle(f, 3, hash(i, 70))
          const x = W + 10 - u * 190
          const y = 20 + hash(i, 71) * 48 + Math.sin(u * 9 + i) * 2.5
          if (i < 10) {
            if (g > 0.15 || i % 3 === 0) p.px(x, y, f.c.dust)
          } else if (g > 0.45) p.rect(x, y, 6 + hash(i, 72) * 8, 1, f.c.cl4)
        }
      },
    },
  ],
} satisfies SceneDef
