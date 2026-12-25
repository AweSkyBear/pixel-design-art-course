// A warm cove from above: waves that climb the sand and slide back, a net of light on the seabed, a turtle.
import { clamp, cycle, hash, noise, wave, type Frame, type Pal, type SceneDef } from './_painter.ts'
import { bake, crag, noise2, ramp, rough, stamp, tidy } from './_sceneries.ts'

const W = 160
const H = 90

const palettes: Record<string, Pal> = {
  Noon: {
    s0: '#c89a66', s1: '#e2bd84', s2: '#f4dca8', s3: '#fff0cc', wet: '#a87c5c', wetL: '#c4a07c',
    a0: '#0f4f7c', a1: '#17739a', a2: '#249db0', a3: '#54c4bc', a4: '#9ce4cc', net: '#e8fce0', foam: '#ffffff', foamD: '#bfe4e4',
    r0: '#2c3040', r1: '#4c5260', r2: '#7c7e80', r3: '#b0aa9a', r4: '#e0d8bc', shade: '#8a7a78', shadeW: '#0f5f80',
    t0: '#1d3a34', t1: '#3c6a44', t2: '#7a9a4c', t3: '#d0cc74', fish: '#ffb04a', fishD: '#0c4468', red: '#e2583e', redD: '#983040', shell: '#ffd8c8',
  },
  'Golden hour': {
    s0: '#a8685a', s1: '#d0906a', s2: '#f0ba80', s3: '#ffe0a4', wet: '#7c4a58', wetL: '#a87068',
    a0: '#2c3870', a1: '#48548c', a2: '#7070a0', a3: '#b08ca0', a4: '#e8b49c', net: '#ffe8b8', foam: '#fff6dc', foamD: '#e4bcb0',
    r0: '#2a2038', r1: '#4c3848', r2: '#7c5a58', r3: '#b8846a', r4: '#f4bc80', shade: '#8a5464', shadeW: '#38447c',
    t0: '#28283c', t1: '#4c4c48', t2: '#8c7848', t3: '#f0c06c', fish: '#ffd070', fishD: '#24305c', red: '#d84c40', redD: '#842c44', shell: '#ffe4cc',
  },
  'Glowing tide': {
    s0: '#1c2444', s1: '#2a3558', s2: '#3e4c70', s3: '#5a6c8c', wet: '#141a36', wetL: '#24406a',
    a0: '#071030', a1: '#0b1c44', a2: '#103260', a3: '#18588a', a4: '#2c94b0', net: '#4cd4d0', foam: '#c4fff0', foamD: '#44b8c8',
    r0: '#060a1c', r1: '#101832', r2: '#202c4c', r3: '#3a4c70', r4: '#6c84a4', shade: '#141c3a', shadeW: '#071838',
    t0: '#081a2c', t1: '#103848', t2: '#1f6468', t3: '#6cd8b8', fish: '#6cf0d8', fishD: '#050c24', red: '#8c3c64', redD: '#4c2448', shell: '#a4b8d4',
  },
}

/** x of the dry-land edge for each row: the beach curves around the bay. */
const shore = (y: number) => 40 + Math.sin(y * 0.045 + 0.5) * 16 - y * 0.06
/** One wave: rushes up in 30% of the time, stops, then drains slowly. Returns 0 … 1. */
const rush = (u: number) => (u < 0.3 ? Math.sin((u / 0.3) * (Math.PI / 2)) : u < 0.38 ? 1 : (1 + Math.cos(((u - 0.38) / 0.62) * Math.PI)) / 2)
const WAVES = 4 // per loop
const front = (f: Frame, y: number) => {
  const u = cycle(f, WAVES, -noise(y * 0.03, 3) * 0.12)
  return { u, x: shore(y) + 25 - rush(u) * 22 + (noise(y * 0.14, 4) - 0.5) * 7 }
}

/** Net of light: borders between cells whose centers move on small circles. */
function net(f: Frame, x: number, y: number): number {
  const g = 11
  const T = (f.t / f.loop) * Math.PI * 2
  const wx = x + Math.sin(y * 0.16 + T * 3) * 1.4
  const wy = y * 1.35 + Math.sin(x * 0.13 - T * 2) * 1.4
  const ci = Math.floor(wx / g)
  const cj = Math.floor(wy / g)
  let a = 1e9
  let b = 1e9
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
    const k = (ci + i) * 131 + cj + j
    const ph = hash(k, 7) * Math.PI * 2
    const cyc = 3 + Math.floor(hash(k, 8) * 3)
    const dx = (ci + i + 0.5 + (hash(k, 5) - 0.5) * 0.5 + Math.cos(T * cyc + ph) * 0.24) * g - wx
    const dy = (cj + j + 0.5 + (hash(k, 6) - 0.5) * 0.5 + Math.sin(T * cyc + ph) * 0.24) * g - wy
    const d = Math.sqrt(dx * dx + dy * dy)
    if (d < a) {
      b = a
      a = d
    } else if (d < b) b = d
  }
  return b - a
}
const depth = tidy(bake(W, H, (x, y) => {
  const d = x - shore(y) - 26 + (rough(x * 0.04, y * 0.05, 9) - 0.5) * 34
  const reef = noise2(x * 0.055, y * 0.07, 10) > 0.72 && d > 20 ? 1 : 0
  return clamp((d < 14 ? 4 : d < 32 ? 3 : d < 58 ? 2 : d < 86 ? 1 : 0) - reef, 0, 4)
}), 2)
const rockMask = (x: number, y: number, cx: number, cy: number, rx: number, ry: number) => Math.hypot((x - cx) / rx, (y - cy) / ry) + (noise2(x * 0.2, y * 0.2, 12) - 0.5) * 0.5
const rocks = tidy(bake(W, H, (x, y) => {
  let hit = false
  for (const [cx, cy, rx, ry] of [[132, 6, 26, 13], [152, 16, 13, 10], [111, 3, 8, 6], [118, 22, 6, 4]]) if (rockMask(x, y, cx, cy, rx, ry) < 1) hit = true
  if (!hit) return -1
  const below = [[132, 6, 26, 13], [152, 16, 13, 10], [111, 3, 8, 6], [118, 22, 6, 4]].some(([cx, cy, rx, ry]) => rockMask(x, y + 4, cx, cy, rx, ry) < 1)
  const v = crag(x, y, { bw: 10, bh: 9, salt: 17 })
  return below ? v : Math.min(1, v) // the side that faces us is dark and wet
}), 1, 2)

// top view, swimming to the left
const turtle = [
  '..........aaa.........',
  '.........aaaa.........',
  '........aaaa..........',
  '........aaabbbb....a..',
  '..aa...bbccccccbb.aa..',
  '.aaaa.bcccdccdcccbaa..',
  'aakaaabccdddcdddccb...',
  'aaaaaabcdddccdddccb...',
  'aakaaabccdddcdddccb...',
  '.aaaa.bcccdccdcccbaa..',
  '..aa...bbccccccbb.aa..',
  '........aaabbbb....a..',
  '........aaaa..........',
  '.........aaaa.........',
  '..........aaa.........',
]
const turtleB = [
  '......................',
  '......................',
  '.........aaaaaa.......',
  '........aaabbbbaaa..a.',
  '..aa...bbccccccbb.aa..',
  '.aaaa.bcccdccdcccba...',
  'aakaaabccdddcdddccb...',
  'aaaaaabcdddccdddccb...',
  'aakaaabccdddcdddccb...',
  '.aaaa.bcccdccdcccba...',
  '..aa...bbccccccbb.aa..',
  '........aaabbbbaaa..a.',
  '.........aaaaaa.......',
  '......................',
  '......................',
]

export default {
  title: 'Sunlit cove',
  w: W,
  h: H,
  fps: 12,
  loop: 240,
  palettes,
  layers: [
    {
      name: 'Seabed',
      note: 'Depth is only color: sandy green near the beach, blue where it drops away.',
      draw: (p, { c }) => stamp(p, depth, ramp(c, 'a0', 'a1', 'a2', 'a3', 'a4'), 0, 0),
    },
    {
      name: 'Caustics',
      note: 'A net of light lines. Thin and bright in the shallows, wider and dimmer with depth.',
      draw: (p, f) => {
        const up: Record<number, string> = { 1: f.c.a2, 2: f.c.a3, 3: f.c.a4, 4: f.c.net }
        for (let y = 0; y < H; y++) for (let x = 28; x < W; x++) {
          const v = depth.d[y * W + x]
          if (v < 1) continue
          const e = net(f, x, y)
          if (e < (v === 4 ? 1.3 : v === 3 ? 1.5 : v === 2 ? 1.2 : 0.7)) p.px(x, y, up[v])
        }
      },
    },
    {
      name: 'Fish',
      note: 'One school, one path. Each fish follows a few ticks behind, with its shadow on the sand.',
      draw: (p, f) => {
        for (let i = 0; i < 11; i++) {
          const a = cycle(f, 2, -i * 0.021) * Math.PI * 2
          const x = 106 + Math.cos(a) * 36 + (hash(i, 21) - 0.5) * 13
          const y = 62 + Math.sin(a * 2) * 13 + (hash(i, 22) - 0.5) * 11
          const left = Math.sin(a) > 0
          const wag = Math.floor((f.t + i * 2) / 3) % 2
          p.rect(x + 1, y + 4, 3, 1, f.c.shadeW)
          p.sprite(wag ? ['f.ff.', '.ffff', 'f.ff.'] : ['..ff.', 'ffff' + 'f', '..ff.'], { f: f.c.fish }, x, y, { flipX: left })
        }
      },
    },
    {
      name: 'Turtle',
      note: 'Two drawings of the flippers: a slow pull, a long glide. The shadow far below gives it height.',
      draw: (p, f) => {
        const { c } = f
        const u = cycle(f, 1, 0.36)
        const x = 172 - u * 108
        const y = 28 + u ** 1.6 * 74 + Math.sin(u * Math.PI * 3) * 3
        const pull = f.t % 40
        const s = pull < 12 ? turtleB : turtle
        p.sprite(s, {}, x + 5, y + 9, { solid: c.shadeW })
        p.sprite(s, { a: c.t2, b: c.t0, c: c.t1, d: c.t3, k: c.t0 }, x, y)
      },
    },
    {
      name: 'Beach',
      note: 'Four steps of sand: a dry ridge, small dunes and prints. The wet strip belongs to the waves.',
      draw: (p, { c }) => {
        for (let y = 0; y < H; y++) for (let x = 0; x < shore(y) + 13; x++) {
          const v = rough(x * 0.09, y * 0.16, 31) + (shore(y) - x) * 0.004
          p.px(x, y, v > 0.68 ? c.s3 : v > 0.42 ? c.s2 : c.s1)
        }
        for (let i = 0; i < 12; i++) { // footprints
          const y = 86 - i * 7.4
          const x = shore(y) - 14 + (i % 2) * 4
          p.rect(x, y, 2, 3, c.s0)
          p.rect(x, y + 3, 2, 1, c.s3)
        }
        p.sprite(['..r..', '..r..', 'rrRrr', '.rRr.', 'r...r'], { r: c.red, R: c.shell }, 30, 30)
        p.sprite(['.ss.', 'sSsS', '.ss.'], { s: c.shell, S: c.s0 }, 20, 66)
        p.sprite(['ss', 's.'], { s: c.shell }, 38, 74)
      },
    },
    {
      name: 'Waves',
      note: 'Up in 18 ticks, a pause of 5, back in 37. Wet sand stays dark and dries behind the water.',
      draw: (p, f) => {
        const { c } = f
        for (let y = 0; y < H; y++) {
          const { u, x } = front(f, y)
          const high = shore(y) + 3 + (noise(y * 0.14, 4) - 0.5) * 7
          const dry = u > 0.38 ? high + (u - 0.38) * 7 : high + 4.4 * (1 - u / 0.38)
          for (let q = Math.round(dry); q < x; q++) p.px(q, y, q < dry + 1.5 ? c.s0 : u > 0.38 && q > x - 7 ? c.wetL : c.wet)
          // the sheet of water: foam edge, then thin clear water with torn foam behind it
          const thick = u < 0.38 ? 3 : 1.4
          for (let q = Math.round(x); q < shore(y) + 34; q++) {
            const d = q - x
            const lace = noise2(q * 0.22 + (u < 0.38 ? 0 : (u - 0.38) * 5), y * 0.22, 41)
            if (d < thick) p.px(q, y, c.foam)
            else if (d < thick + 1.5) p.px(q, y, c.foamD)
            else if (lace > 0.6 + d * 0.006 && lace < 0.72) p.px(q, y, c.foam)
            else if (d < 9 && u < 0.6) p.px(q, y, lace > 0.5 ? c.a4 : c.foamD)
            else if (q < shore(y) + 14) p.px(q, y, net(f, q, y) < 1.3 ? c.net : c.a4)
          }
          // the next wave is already on its way
          const v = cycle(f, WAVES, -noise(y * 0.03, 3) * 0.12 + 0.02)
          const nx = shore(y) + 62 - v * 36 + (noise(y * 0.1, 5) - 0.5) * 8
          if (v > 0.25) {
            const w = 1 + (v - 0.25) * 4
            p.rect(nx, y, w, 1, v > 0.6 || noise(y * 0.3, 6) > 0.5 ? c.foam : c.foamD)
            p.rect(nx + w, y, 3, 1, c.a4)
            p.rect(nx - 2, y, 2, 1, c.a2)
          }
        }
      },
    },
    {
      name: 'Rocks',
      note: 'Lit from the upper left. A ring of foam breathes around them in time with the waves.',
      draw: (p, f) => {
        const { c } = f
        const s = wave(f, WAVES, 0.1) * 0.13
        for (let y = 0; y < 34; y++) for (let x = 96; x < W; x++) {
          let d = 9
          for (const [cx, cy, rx, ry] of [[132, 8, 26, 13], [152, 18, 13, 10], [111, 5, 8, 6], [118, 24, 6, 4]]) d = Math.min(d, (rockMask(x, y, cx, cy, rx, ry) - 1) * Math.min(1.6, rx / 12))
          if (d < 0.12 + s * 0.5) p.px(x, y, c.foam)
          else if (d < 0.26 + s && noise2(x * 0.4, y * 0.4, 14) > 0.4) p.px(x, y, c.foamD)
        }
        stamp(p, rocks, ramp(c, 'r0', 'r1', 'r2', 'r3', 'r4'), 0, 0)
      },
    },
    {
      name: 'Crab',
      note: 'Runs in short bursts and stops. Holding still for a second is what makes it a crab.',
      draw: (p, f) => {
        const { c } = f
        const path = [0, 0, 9, 9, 9, 15, 15, 6, 6, 6, 0, 0]
        const k = Math.floor(f.t / 20)
        const u = clamp((f.t % 20) / 7)
        const x = 9 + path[k % 12] + (path[(k + 1) % 12] - path[k % 12]) * u
        const run = u < 1 && path[k % 12] !== path[(k + 1) % 12]
        const y = 46 + x * 0.18
        p.rect(x + 1, y + 6, 8, 1, c.s0)
        const step = run && f.t % 4 < 2
        p.sprite(['r........r', 'rr.k..k.rr', '.r.rrrr.r.', '..rrrrrr..', step ? '.r.rrrr.r.' : '..rrrrrr..', step ? 'd..d..d..d' : '.d.d..d.d.'], { r: c.red, k: c.r0, d: c.redD }, x, y)
      },
    },
    {
      name: 'Palm shadow',
      note: 'The tree itself is out of frame. Its shadow sways on the sand and says noon, wind, shade.',
      draw: (p, f) => {
        const { c } = f
        const map = new Map([[c.s3, c.s1], [c.s2, c.s0], [c.s1, c.s0], [c.s0, c.shade], [c.wet, c.shade], [c.wetL, c.wet]].map(([a, b]) => [parseInt(a.slice(1), 16), b]))
        const hit = new Uint8Array(W * H)
        const dot = (x: number, y: number) => {
          x = Math.round(x)
          y = Math.round(y)
          if (x >= 0 && y >= 0 && x < W && y < H) hit[y * W + x] = 1
        }
        for (let k = 0; k < 7; k++) {
          const a = -0.55 + k * 0.42 + wave(f, 2, k * 0.06) * 0.05
          for (let r = 0; r < 34; r += 0.6) {
            const u = r / 34
            const x = -2 + Math.cos(a) * r
            const y = 4 + Math.sin(a) * r + u * u * 9
            dot(x, y)
            if (Math.floor(r) % 3 !== 2) for (let q = 0; q < Math.sin(Math.min(1, u + 0.1) * Math.PI) * 6; q += 0.7) {
              dot(x + q * 0.5, y + q * 0.9)
              dot(x + q * 0.7, y - q * 0.7)
            }
          }
        }
        p.recolor(0, 0, 60, 60, (x, y, v) => (hit[y * W + x] ? map.get(v) ?? null : null))
      },
    },
    {
      name: 'Sparkle',
      note: 'Sun glints on the surface: a dot, a cross, a dot. Three ticks each, then gone.',
      draw: (p, f) => {
        for (let i = 0; i < 16; i++) {
          const k = Math.floor(cycle(f, 3 + (i % 3), hash(i, 51)) * 26)
          const x = 86 + hash(i, 52) * 72
          const y = 24 + hash(i, 53) * 62
          if (k < 3) p.px(x, y, f.c.foam)
          if (k === 1) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) p.px(x + a, y + b, f.c.net)
        }
      },
    },
  ],
} satisfies SceneDef
