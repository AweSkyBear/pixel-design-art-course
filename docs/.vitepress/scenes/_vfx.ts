// Shared drawing helpers for module 18 (cinematic effects). Every helper is a pure function of its
// arguments: particles, bolts and blasts are computed from the tick, never stored.
import { bayer, clamp, hash, hex, noise, Painter, type Pal } from './_painter.ts'

export type Pt = [number, number]

/** 0 … 1 while `t` is inside [start, start + dur), otherwise -1. */
export const span = (t: number, start: number, dur: number) => (t < start || t >= start + dur ? -1 : (t - start) / dur)
/** Ramp up over [a, b], stay at 1, ramp down over [c, d]. */
export const envelope = (t: number, a: number, b: number, c: number, d: number) =>
  t < a || t >= d ? 0 : t < b ? (t - a) / (b - a) : t < c ? 1 : 1 - (t - c) / (d - c)
/** Ease out with a small overshoot: crystals, pops, stamps. */
export const backOut = (u: number, s = 1.7) => 1 + (s + 1) * (u - 1) ** 3 + s * (u - 1) ** 2
/** Position on a thrown arc after `age` ticks. */
export const thrown = (x: number, y: number, vx: number, vy: number, g: number, age: number): Pt => [
  x + vx * age,
  y + vy * age + 0.5 * g * age * age,
]

/** Hard steps with a narrow dithered seam, the way light is banded by hand. */
export const banded = (v: number, x: number, y: number, seam = 0.35) => {
  const i = Math.floor(v)
  return i + ((v - i - (1 - seam)) / seam > bayer(x, y) ? 1 : 0)
}

type Index = Map<number, [string[], number]>
export function rampIndex(c: Pal, ramps: string[][]): Index {
  const m: Index = new Map()
  for (const r of ramps) {
    const cols = r.map((k) => c[k])
    cols.forEach((v, i) => m.has(hex(v)) || m.set(hex(v), [cols, i]))
  }
  return m
}
/** Light by hand: move every pixel `level` steps along the color ramp of its own material. */
export function relight(p: Painter, ix: Index, level: (x: number, y: number) => number, x = 0, y = 0, w = p.w, h = p.h) {
  p.recolor(x, y, w, h, (a, b, n) => {
    const e = ix.get(n)
    if (!e) return null
    const v = banded(level(a, b), a, b)
    return v ? e[0][clamp(e[1] + v, 0, e[0].length - 1)] : null
  })
}
/** Draw an actor on its own, light it, add a rim on the side facing (lx, ly), then stamp it. */
export function litActor(
  p: Painter,
  ix: Index,
  draw: (m: Painter) => void,
  o: { level?: (x: number, y: number) => number; rim?: number; lx?: number; ly?: number; post?: (x: number, y: number, n: number) => string | null } = {},
) {
  const m = new Painter(p.w, p.h)
  draw(m)
  const { level = () => 0, rim = 0, lx = 0, ly = 0, post } = o
  for (let y = 0; y < p.h; y++)
    for (let x = 0; x < p.w; x++) {
      const n = m.buf[y * p.w + x]
      if (n < 0) continue
      let v = level(x, y)
      if (rim) {
        const sx = Math.sign(Math.round((lx - x) / 6))
        const sy = Math.sign(Math.round((ly - y) / 14))
        if ((sx && m.get(x + sx, y) < 0) || (sy && m.get(x, y + sy) < 0)) v += rim
      }
      const e = ix.get(n)
      const k = e ? banded(v, x, y, 0.12) : 0
      let out = e && k ? hex(e[0][clamp(e[1] + k, 0, e[0].length - 1)]) : n
      const q = post?.(x, y, out)
      if (q) out = hex(q)
      p.buf[y * p.w + x] = out
    }
}

/** Jagged path from a to b: split in half, push the middle sideways, repeat. */
export function boltPath(x0: number, y0: number, x1: number, y1: number, rough: number, seed: number, depth = 4): Pt[] {
  let pts: Pt[] = [[x0, y0], [x1, y1]]
  let k = 0
  for (let d = 0; d < depth; d++) {
    const next: Pt[] = [pts[0]]
    for (let i = 0; i + 1 < pts.length; i++) {
      const [ax, ay] = pts[i]
      const [bx, by] = pts[i + 1]
      const len = Math.hypot(bx - ax, by - ay) || 1
      const off = (hash(k++, seed) - 0.5) * 2 * rough * len
      next.push([(ax + bx) / 2 - ((by - ay) / len) * off, (ay + by) / 2 + ((bx - ax) / len) * off], pts[i + 1])
    }
    pts = next
  }
  return pts
}
export function polyline(p: Painter, pts: Pt[], c: string, dx = 0, dy = 0) {
  for (let i = 0; i + 1 < pts.length; i++) p.line(pts[i][0] + dx, pts[i][1] + dy, pts[i + 1][0] + dx, pts[i + 1][1] + dy, c)
}
/** Main path plus side branches. Branches leave at an angle, always travel onward, and are thinner. */
export function bolt(
  p: Painter,
  x0: number, y0: number, x1: number, y1: number,
  o: { seed: number; core: string; mid: string; edge: string; rough?: number; branches?: number; thick?: number; depth?: number },
) {
  const { seed, core, mid, edge, rough = 0.2, branches = 4, thick = 2, depth = 4 } = o
  const main = boltPath(x0, y0, x1, y1, rough, seed, depth)
  const len = Math.hypot(x1 - x0, y1 - y0)
  const ang = Math.atan2(y1 - y0, x1 - x0)
  for (let b = 0; b < branches; b++) {
    const at = main[Math.floor(main.length * (0.15 + 0.6 * ((b + hash(b, seed + 1)) / branches)))]
    const side = (b + seed) % 2 ? 1 : -1
    const a = ang + side * (0.45 + hash(b, seed + 2) * 0.5)
    const l = len * (0.16 + hash(b, seed + 3) * 0.2)
    const path = boltPath(at[0], at[1], at[0] + Math.cos(a) * l, at[1] + Math.sin(a) * l, 0.22, seed + 10 + b, 3)
    polyline(p, path, edge)
    polyline(p, path.slice(0, 4), mid)
  }
  const flat = Math.abs(x1 - x0) > Math.abs(y1 - y0)
  if (thick > 1) for (const s of [-1, 1]) polyline(p, main, edge, flat ? 0 : s, flat ? s : 0)
  if (thick > 2) polyline(p, main, mid, flat ? 0 : 1, flat ? 1 : 0)
  polyline(p, main, core)
  return main
}

export interface Cell { x: number; y: number; r: number; heat: number; id?: number }
/** Rolling cells: overlapping balls, later ones in front, each shaded on its own so creases stay dark. */
export function cells(p: Painter, list: Cell[], ramp: string[], lx: number, ly: number, contrast = 1.6) {
  const n = ramp.length - 1
  for (const c of list) {
    if (c.r < 0.6) continue
    const s = c.id ?? 0
    const lump = c.r > 4 ? 0.34 : 0.12
    for (let y = Math.floor(c.y - c.r); y <= c.y + c.r; y++)
      for (let x = Math.floor(c.x - c.r); x <= c.x + c.r; x++) {
        const dx = (x - c.x) / c.r
        const dy = (y - c.y) / c.r
        // the outline is a wobbly ring of small bumps, never a clean circle
        const a = (Math.atan2(dy, dx) + Math.PI) * 1.1
        const edge = 1 - lump * noise(a * 1.9, s) - lump * 0.4 * noise(a * 5, s + 1)
        const d = (dx * dx + dy * dy) / (edge * edge)
        if (d > 1) continue
        const lit = dx * lx + dy * ly + Math.sqrt(1 - d) * 0.45 - 0.25 + (noise(dx * 3 + 9, s + 2) + noise(dy * 3 + 9, s + 3) - 1) * 0.5
        const v = c.heat * n + lit * contrast - (d > 0.72 ? 0.8 : 0) + 0.5
        p.px(x, y, ramp[clamp(Math.floor(v), 0, n)])
      }
  }
}
/** Expanding ellipse that is broken by gaps: thick at birth, thin and full of holes at the end. */
export function shock(p: Painter, cx: number, cy: number, rx: number, ry: number, width: number, c: string, gaps = 0, seed = 0, front = 0) {
  const R = Math.ceil(rx)
  for (let y = Math.floor(cy - ry - 1); y <= cy + ry + 1; y++) {
    if (front > 0 && y < cy) continue
    if (front < 0 && y >= cy) continue
    for (let x = Math.floor(cx) - R - 1; x <= cx + R + 1; x++) {
      const d = Math.hypot((x - cx) / rx, (y - cy) / ry)
      const wy = Math.max(0.8, Math.min(width, (width * ry) / rx + 0.5)) // flat rings are thinner front and back
      if (d > 1 || (rx > width && ry > wy && Math.hypot((x - cx) / (rx - width), (y - cy) / (ry - wy)) <= 1)) continue
      if (gaps && noise((Math.atan2((y - cy) / ry, (x - cx) / rx) + 3.2) * 4, seed) < gaps) continue
      p.px(x, y, c)
    }
  }
}
/** Rounded stone block: top-left planes light, bottom-right planes dark. */
export function rock(p: Painter, pts: Pt[], c: [string, string, string], seed = 0) {
  const m = new Painter(p.w, p.h)
  m.poly(pts, c[1])
  const ys = pts.map((q) => q[1])
  const xs = pts.map((q) => q[0])
  const y1 = Math.max(...ys)
  const y0 = Math.min(...ys)
  for (let y = Math.floor(y0); y <= y1; y++)
    for (let x = Math.floor(Math.min(...xs)); x <= Math.max(...xs) + 1; x++) {
      if (m.get(x, y) < 0) continue
      const up = m.get(x, y - 1) < 0 || m.get(x, y - 2) < 0
      const low = m.get(x, y + 1) < 0 || m.get(x + 1, y) < 0 || (y - y0) / (y1 - y0) > 0.72 + noise(x * 0.4, seed) * 0.25
      p.px(x, y, up ? c[2] : low ? c[0] : c[1])
    }
}
