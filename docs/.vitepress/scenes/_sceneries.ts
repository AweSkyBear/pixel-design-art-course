// Shared helpers for the landscapes of module 15: tone maps ("which step of the ramp goes here"),
// clouds and foliage built from overlapping balls, rock built from blocks, mountains from ridges.
// A tone map stores ramp steps, not colors, so every palette can paint the same shapes.
import { clamp, hash, hex, mix, snap, type Pal, type Painter } from './_painter.ts'

export interface Tones {
  w: number
  h: number
  d: Int8Array // -1 = empty, 0 = darkest step
}

/** Smooth 2-D noise 0 … 1. */
export function noise2(x: number, y: number, salt = 0): number {
  const i = Math.floor(x)
  const j = Math.floor(y)
  const u = x - i
  const v = y - j
  const s = u * u * (3 - 2 * u)
  const t = v * v * (3 - 2 * v)
  const at = (a: number, b: number) => hash(a + b * 5701, salt)
  return (at(i, j) * (1 - s) + at(i + 1, j) * s) * (1 - t) + (at(i, j + 1) * (1 - s) + at(i + 1, j + 1) * s) * t
}
/** Two octaves of noise. */
export const rough = (x: number, y: number, salt = 0) => noise2(x, y, salt) * 0.65 + noise2(x * 2.1, y * 2.1, salt + 7) * 0.35

export function bake(w: number, h: number, fn: (x: number, y: number) => number): Tones {
  const d = new Int8Array(w * h)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) d[y * w + x] = fn(x, y)
  return { w, h, d }
}
const at = (m: Tones, x: number, y: number) => (x < 0 || y < 0 || x >= m.w || y >= m.h ? -1 : m.d[y * m.w + x])

/** Cluster cleanup: a pixel with fewer than `need` equal neighbours takes the commonest neighbour tone. */
export function tidy(m: Tones, passes = 2, need = 3): Tones {
  let cur = m
  for (let k = 0; k < passes; k++) {
    const src = cur
    cur = bake(m.w, m.h, (x, y) => {
      const v = at(src, x, y)
      const n: number[] = []
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (i || j) n.push(at(src, clamp(x + i, 0, m.w - 1), clamp(y + j, 0, m.h - 1)))
      if (n.filter((a) => a === v).length >= need) return v
      let best = v
      let count = 0
      for (const a of n) {
        const c = n.filter((b) => b === a).length
        if (c > count) {
          count = c
          best = a
        }
      }
      return best
    })
  }
  return cur
}

export interface StampOpts {
  flipX?: boolean
  flipY?: boolean
  wrap?: boolean // repeat sideways forever
}
export function stamp(p: Painter, m: Tones, ramp: (string | null)[], x: number, y: number, o: StampOpts = {}) {
  x = Math.round(x)
  y = Math.round(y)
  const cols = ramp.map((c) => (c ? hex(c) : -1))
  for (let j = 0; j < m.h; j++) {
    const yy = y + j
    if (yy < 0 || yy >= p.h) continue
    const row = (o.flipY ? m.h - 1 - j : j) * m.w
    const from = o.wrap ? 0 : Math.max(0, x)
    const to = o.wrap ? p.w : Math.min(p.w, x + m.w)
    for (let sx = from; sx < to; sx++) {
      let i = sx - x
      if (o.wrap) i = ((i % m.w) + m.w) % m.w
      const v = m.d[row + (o.flipX ? m.w - 1 - i : i)]
      if (v >= 0 && cols[v] >= 0) p.buf[yy * p.w + sx] = cols[v]
    }
  }
}

export type Puff = [x: number, y: number, r: number, z?: number]
export interface PuffOpts {
  light?: [number, number, number] // toward the light; z points at the viewer
  cuts: number[] // brightness limits between ramp steps, dark to light
  rag?: number // how ragged the edge is, in pixels
  leaf?: number // how much noise breaks up the shading
  grain?: number // size of that noise
  salt?: number
  flat?: number // nothing below this y (flat cloud base)
  under?: number // darkens toward the bottom of the whole mass
}
/** A mass of overlapping balls, each shaded from the light side: cumulus clouds, bushes, tree crowns. */
export function puffs(w: number, h: number, list: Puff[], o: PuffOpts): Tones {
  const [lx, ly, lz] = o.light ?? [-0.6, -0.65, 0.45]
  const ln = Math.hypot(lx, ly, lz)
  const rag = o.rag ?? 0
  const leaf = o.leaf ?? 0
  const g = o.grain ?? 0.5
  const salt = o.salt ?? 1
  let top = 999
  let bot = -999
  for (const [, y, r] of list) {
    top = Math.min(top, y - r)
    bot = Math.max(bot, y + r)
  }
  if (o.flat !== undefined) bot = Math.min(bot, o.flat)
  const depth = new Float32Array(w * h).fill(-1e9)
  const lum = new Float32Array(w * h)
  for (const [cx, cy, r, z = 0] of list) {
    const reach = r + rag
    for (let y = Math.max(0, Math.floor(cy - reach)); y <= Math.min(h - 1, cy + reach); y++)
      for (let x = Math.max(0, Math.floor(cx - reach)); x <= Math.min(w - 1, cx + reach); x++) {
        if (o.flat !== undefined && y > o.flat) continue
        const rr = rag ? r + (noise2(x * g * 1.3, y * g * 1.3, salt + 3) - 0.5) * 2 * rag : r
        const dx = x - cx
        const dy = y - cy
        const q = rr * rr - dx * dx - dy * dy
        if (q < 0) continue
        const dz = Math.sqrt(q)
        const i = y * w + x
        if (z + dz <= depth[i]) continue
        depth[i] = z + dz
        lum[i] = (dx * lx + dy * ly + dz * lz) / (rr * ln)
      }
  }
  return bake(w, h, (x, y) => {
    const i = y * w + x
    if (depth[i] < -1e8) return -1
    const v = lum[i] + (leaf ? (noise2(x * g, y * g, salt) - 0.5) * leaf : 0) - (o.under ?? 0) * ((y - top) / Math.max(1, bot - top))
    let s = 0
    while (s < o.cuts.length && v > o.cuts[s]) s++
    return s
  })
}

/**
 * Rock face made of leaning blocks: 0 crack, 1 shadow side, 2 face, 3 lit side, 4 top edge.
 * `dir` = -1 when the light comes from the left, 1 from the right.
 */
export function crag(x: number, y: number, o: { bw?: number; bh?: number; salt?: number; dir?: number; lean?: number } = {}): number {
  const { bw = 9, bh = 15, salt = 1, dir = -1, lean = 0 } = o
  const wx = x + y * lean + (rough(x * 0.09, y * 0.13, salt) - 0.5) * bw * 1.3
  const wy = y + (rough(x * 0.12, y * 0.09, salt + 5) - 0.5) * bh * 0.9
  const col = Math.floor(wx / bw)
  const oy = wy + hash(col, salt) * bh
  const row = Math.floor(oy / bh)
  let u = wx / bw - col
  if (dir > 0) u = 1 - u
  const v = oy / bh - row
  const tilt = hash(col * 31 + row, salt + 2) // some blocks turn toward the light, some away
  if (v < 1.2 / bh) return tilt > 0.3 ? 4 : 3
  if (v > 1 - 1.3 / bh || u > 1 - 0.8 / bw) return 0
  if (u < 0.18 + tilt * 0.3) return 3
  if (u < 0.55 + tilt * 0.3) return 2
  return 1
}

export interface Peak {
  x: number
  z: number // depth: 0 = near
  h: number
  s: number // steepness: pixels down per pixel out
}
export interface RangeOpts {
  base: number // y of the foot
  depth: number // how many depth rows to draw
  tilt: number // pixels up per depth row
  peaks: Peak[]
  rough: number // height of the smaller ridges
  scale?: number // width of the smaller ridges
  salt?: number
  light: [number, number, number] // toward the light: x right, y up, z toward the viewer
  shade: (lum: number, height: number, steep: number, x: number, y: number) => number
}
/** A mountain range with real ridges: heights first, then every slope is lit from one side. */
export function range(w: number, h: number, o: RangeOpts): Tones {
  const sc = o.scale ?? 0.06
  const salt = o.salt ?? 1
  const ridged = (a: number, b: number, k: number) => 1 - Math.abs(noise2(a, b, k) * 2 - 1)
  const H = (px: number, z: number) => {
    const x = px + (noise2(px * 0.07, z * 0.14, salt + 9) - 0.5) * 13 // ridges wander instead of running straight
    let m = -99
    for (const k of o.peaks) {
      const a = Math.atan2(z - k.z, x - k.x)
      const spur = 1 + 0.28 * Math.sin(a * 3 + k.x) + 0.16 * Math.sin(a * 7 + k.h) // ridges run out from the summit
      m = Math.max(m, k.h - Math.hypot(x - k.x, (z - k.z) * 0.9) * k.s * spur)
    }
    const n = ridged(x * sc, z * sc, salt) * 0.6 + ridged(x * sc * 2.2, z * sc * 2.2, salt + 1) * 0.3 + ridged(x * sc * 4.6, z * sc * 4.6, salt + 2) * 0.12
    return Math.max(0, m) + (n - 0.5) * o.rough * clamp(0.35 + m / 40)
  }
  const [lx, ly, lz] = o.light
  const ln = Math.hypot(lx, ly, lz)
  const out: Tones = { w, h, d: new Int8Array(w * h).fill(-1) }
  for (let x = 0; x < w; x++) {
    let ceil = h
    for (let z = 0; z < o.depth; z++) {
      const e = H(x, z)
      const y = Math.round(o.base - e - z * o.tilt)
      if (y >= ceil) continue
      const gx = (H(x + 1, z) - H(x - 1, z)) / 2
      const gz = (H(x, z + 1) - H(x, z - 1)) / 2
      const lum = (-gx * lx + ly + gz * lz) / (Math.hypot(gx, 1, gz) * ln)
      for (let yy = Math.max(0, y); yy < ceil; yy++) out.d[yy * w + x] = o.shade(lum, o.base - yy, Math.hypot(gx, gz), x, yy)
      ceil = Math.max(0, y)
    }
    for (let yy = o.base; yy < h; yy++) if (out.d[yy * w + x] < 0) out.d[yy * w + x] = o.shade(0.4, 0, 0, x, yy)
  }
  return out
}

/** Step of a ramp for a brightness 0 … 1 given the limits between steps. */
export const step = (v: number, cuts: number[]) => {
  let s = 0
  while (s < cuts.length && v > cuts[s]) s++
  return s
}
const tintCache = new Map<string, Map<number, number>>()
let lastPal: string[] = []
let palKey = ''
/** Tint one painted pixel toward a color, staying inside the palette. Strength is rounded to 1/32. */
export function tint(p: Painter, x: number, y: number, c: string, u: number, pal: string[]) {
  const v = p.get(x, y)
  if (v < 0) return
  if (pal !== lastPal) {
    lastPal = pal
    palKey = pal.join()
  }
  const k = Math.round(u * 32)
  const key = c + k + palKey
  let m = tintCache.get(key)
  if (!m) tintCache.set(key, (m = new Map()))
  let r = m.get(v)
  if (r === undefined) m.set(v, (r = hex(snap(mix(v, hex(c), k / 32), pal))))
  p.buf[Math.round(y) * p.w + Math.round(x)] = r
}
export const colors = (c: Pal, ...skip: string[]) => Object.keys(c).filter((k) => !skip.includes(k)).map((k) => c[k])
/** Read a list of roles as a ramp. */
export const ramp = (c: Pal, ...roles: string[]) => roles.map((r) => (r ? c[r] : null))

/** A slope covered in small conifers, painted back row first: 0 gap, 1 tree, 2 lit side, 3 bright tip. */
export function conifers(w: number, h: number, top: (x: number) => number, bottom: (x: number) => number, o: { size?: number; salt?: number; sun?: (x: number, y: number) => number } = {}): Tones {
  const { size = 6, salt = 1 } = o
  const sun = o.sun ?? (() => 0.5)
  const m = bake(w, h, (x, y) => (y >= top(x) && y <= bottom(x) ? 0 : -1))
  const set = (x: number, y: number, v: number) => {
    if (x >= 0 && y >= 0 && x < w && y < h) m.d[y * w + x] = v
  }
  for (let r = 0; r < h + size; r += size * 0.5)
    for (let i = 0; i * size * 0.62 < w + size; i++) {
      const k = i + Math.round(r * 97)
      const x = Math.round(i * size * 0.62 + (hash(k, salt) - 0.5) * size * 0.7)
      const base = Math.round(r + (hash(k, salt + 1) - 0.5) * size * 0.4)
      if (base < top(x) || base > bottom(x) + 1) continue
      const tall = Math.round(size * (0.8 + hash(k, salt + 2) * 0.6))
      const lit = sun(x, base) + (hash(k, salt + 3) - 0.5) * 0.5
      for (let j = 0; j < tall; j++) {
        const half = Math.floor((j / tall) * size * 0.36 + (j % 3) * 0.3)
        for (let a = -half; a <= half; a++) set(x + a, base - tall + j, a > half * 0.3 && half > 0 ? 0 : lit > 0.5 && (a < 0 || half === 0) ? (lit > 0.8 && j < tall * 0.5 ? 3 : 2) : 1)
      }
    }
  return m
}
