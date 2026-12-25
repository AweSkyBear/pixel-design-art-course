// The scene engine: a tiny software "canvas" that only knows opaque pixels.
// No canvas API, no transparency, no smoothing, so whatever a scene draws is real pixel art and the
// same code runs in the browser (<PixelScene>) and in Node (scripts/render-scene.mjs).
// Erasable TypeScript only (no enums / parameter properties): Node runs this file directly.

export type Pal = Record<string, string>

export interface Frame {
  t: number // current tick, 0 … loop
  loop: number // ticks in the full loop
  c: Pal // colors of the active palette, by role name
  variant: string // name of the active palette
  cam: number // camera x in pixels (0 when the scene has no camera)
}

export interface Layer {
  name: string
  note?: string // one line shown when the learner solos / hovers the layer
  draw: (p: Painter, f: Frame) => void
}

export interface SceneDef {
  title: string
  w: number
  h: number
  fps: number
  loop: number
  /** Tick shown as the still in the gallery (default 0). */
  poster?: number
  camera?: number // max camera offset; adds a camera slider
  palettes: Record<string, Pal> // first one is the default
  layers: Layer[] // back to front
}

export interface SpriteOpts {
  flipX?: boolean
  flipY?: boolean
  solid?: string // draw the silhouette in one color (hit flash, shadow, afterimage)
}

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
/** Ordered-dither threshold (0 … 1) for a pixel. */
export const bayer = (x: number, y: number) => (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16

const hexCache = new Map<string, number>()
export function hex(c: string): number {
  let n = hexCache.get(c)
  if (n === undefined) {
    if (!/^#[0-9a-f]{6}$/i.test(c)) throw new Error(`Scene colors must be #rrggbb, got "${c}"`)
    n = parseInt(c.slice(1), 16)
    hexCache.set(c, n)
  }
  return n
}

/** Repeatable pseudo-random number 0 … 1 for an integer seed. */
export function hash(n: number, salt = 0): number {
  let h = Math.imul(n | 0, 374761393) ^ Math.imul((salt | 0) + 1, 668265263)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}
/** Smooth 1-D noise 0 … 1. */
export function noise(x: number, salt = 0): number {
  const i = Math.floor(x)
  const u = x - i
  const s = u * u * (3 - 2 * u)
  return hash(i, salt) * (1 - s) + hash(i + 1, salt) * s
}
/** Sine that completes `cycles` whole turns per loop, so it always loops cleanly. */
export const wave = (f: Frame, cycles: number, offset = 0) => Math.sin(((f.t / f.loop) * cycles + offset) * Math.PI * 2)
/** 0 … 1 progress that repeats `cycles` times per loop. */
export const cycle = (f: Frame, cycles: number, offset = 0) => {
  const v = (f.t / f.loop) * cycles + offset
  return v - Math.floor(v)
}
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v))
export const easeOut = (u: number) => 1 - (1 - u) * (1 - u)
export const easeIn = (u: number) => u * u
export const easeInOut = (u: number) => (u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u))
/** Pick the entry for tick `t` from [[value, ticks], …]; repeats. */
export function timeline<T>(t: number, keys: [T, number][]): T {
  const total = keys.reduce((a, k) => a + k[1], 0)
  let r = ((t % total) + total) % total
  for (const [v, d] of keys) {
    if (r < d) return v
    r -= d
  }
  return keys[keys.length - 1][0]
}

export class Painter {
  w: number
  h: number
  buf: Int32Array // 0xRRGGBB, or -1 for "nothing drawn yet"
  constructor(w: number, h: number) {
    this.w = w
    this.h = h
    this.buf = new Int32Array(w * h).fill(-1)
  }

  px(x: number, y: number, c: string) {
    x = Math.round(x)
    y = Math.round(y)
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return
    this.buf[y * this.w + x] = hex(c)
  }
  /** Raw color number under a pixel (-1 if empty or outside). Compare with hex('#…'). */
  get(x: number, y: number): number {
    x = Math.round(x)
    y = Math.round(y)
    return x < 0 || y < 0 || x >= this.w || y >= this.h ? -1 : this.buf[y * this.w + x]
  }
  rect(x: number, y: number, w: number, h: number, c: string) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, c)
  }
  frame(x: number, y: number, w: number, h: number, c: string) {
    this.rect(x, y, w, 1, c)
    this.rect(x, y + h - 1, w, 1, c)
    this.rect(x, y, 1, h, c)
    this.rect(x + w - 1, y, 1, h, c)
  }
  line(x0: number, y0: number, x1: number, y1: number, c: string) {
    x0 = Math.round(x0)
    y0 = Math.round(y0)
    x1 = Math.round(x1)
    y1 = Math.round(y1)
    const dx = Math.abs(x1 - x0)
    const dy = -Math.abs(y1 - y0)
    const sx = x0 < x1 ? 1 : -1
    const sy = y0 < y1 ? 1 : -1
    let err = dx + dy
    for (;;) {
      this.px(x0, y0, c)
      if (x0 === x1 && y0 === y1) break
      const e2 = 2 * err
      if (e2 >= dy) {
        err += dy
        x0 += sx
      }
      if (e2 <= dx) {
        err += dx
        y0 += sy
      }
    }
  }
  ellipse(cx: number, cy: number, rx: number, ry: number, c: string) {
    if (rx <= 0 || ry <= 0) return
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
      for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
        const a = (x - cx) / rx
        const b = (y - cy) / ry
        if (a * a + b * b <= 1) this.px(x, y, c)
      }
  }
  disc(cx: number, cy: number, r: number, c: string) {
    this.ellipse(cx, cy, r, r, c)
  }
  ring(cx: number, cy: number, r: number, width: number, c: string) {
    for (let y = Math.floor(cy - r); y <= cy + r; y++)
      for (let x = Math.floor(cx - r); x <= cx + r; x++) {
        const d = Math.hypot(x - cx, y - cy)
        if (d <= r && d > r - width) this.px(x, y, c)
      }
  }
  /** Filled polygon (even-odd). */
  poly(pts: [number, number][], c: string) {
    const ys = pts.map((p) => p[1])
    for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
      const xs: number[] = []
      for (let i = 0; i < pts.length; i++) {
        const [x1, y1] = pts[i]
        const [x2, y2] = pts[(i + 1) % pts.length]
        if (y1 <= y !== y2 <= y) xs.push(x1 + ((y - y1) / (y2 - y1)) * (x2 - x1))
      }
      xs.sort((a, b) => a - b)
      for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.ceil(xs[i]); x <= xs[i + 1]; x++) this.px(x, y, c)
    }
  }
  /** Fill from a height line down to `bottom`: hills, mountains, water lines, treetops. */
  terrain(top: (x: number) => number, bottom: number, c: string) {
    for (let x = 0; x < this.w; x++) for (let y = Math.max(0, Math.round(top(x))); y < bottom; y++) this.px(x, y, c)
  }
  /** Ordered-dither a rectangle. density: 0 = nothing, 1 = solid; may be a function of position. */
  dither(x: number, y: number, w: number, h: number, c: string, density: number | ((x: number, y: number) => number)) {
    for (let j = Math.round(y); j < y + h; j++)
      for (let i = Math.round(x); i < x + w; i++) {
        const d = typeof density === 'number' ? density : density(i, j)
        if (d > bayer(i, j)) this.px(i, j, c)
      }
  }
  /** Vertical gradient through `colors`. soft: 0 = hard bands, 1 = dithered all the way. */
  gradient(y0: number, y1: number, colors: string[], soft = 0.5) {
    const n = colors.length
    for (let y = Math.round(y0); y < y1; y++) {
      const v = ((y - y0) / (y1 - y0)) * (n - 1)
      const i = Math.min(n - 2, Math.floor(v))
      const u = soft <= 0 ? (v - i < 0.5 ? 0 : 1) : clamp((v - i - 0.5) / soft + 0.5)
      for (let x = 0; x < this.w; x++) this.px(x, y, u > bayer(x, y) ? colors[i + 1] : colors[i])
    }
  }
  /** Stamp a text sprite: rows of characters, '.' or ' ' = transparent. */
  sprite(rows: string[], colors: Pal, x: number, y: number, o: SpriteOpts = {}) {
    x = Math.round(x)
    y = Math.round(y)
    rows.forEach((row, j) => {
      const yy = o.flipY ? rows.length - 1 - j : j
      for (let i = 0; i < row.length; i++) {
        const ch = row[i]
        if (ch === '.' || ch === ' ') continue
        const col = o.solid ?? colors[ch]
        if (!col) throw new Error(`Sprite character "${ch}" has no color`)
        this.px(x + (o.flipX ? row.length - 1 - i : i), y + yy, col)
      }
    })
  }
  /** Recolor what is already painted: fn gets (x, y, color number) and returns a hex string or null to keep it. */
  recolor(x: number, y: number, w: number, h: number, fn: (x: number, y: number, c: number) => string | null) {
    for (let j = Math.max(0, Math.round(y)); j < Math.min(this.h, y + h); j++)
      for (let i = Math.max(0, Math.round(x)); i < Math.min(this.w, x + w); i++) {
        const r = fn(i, j, this.buf[j * this.w + i])
        if (r) this.buf[j * this.w + i] = hex(r)
      }
  }
  /** Copy of the current pixels, for reflections, trails and screen shake. */
  snapshot(): Painter {
    const p = new Painter(this.w, this.h)
    p.buf.set(this.buf)
    return p
  }
  /** Redraw everything shifted by whole pixels (screen shake). Uncovered edges get `fill`. */
  shift(dx: number, dy: number, fill: string) {
    const s = this.snapshot()
    for (let y = 0; y < this.h; y++)
      for (let x = 0; x < this.w; x++) {
        const v = s.get(x - Math.round(dx), y - Math.round(dy))
        this.buf[y * this.w + x] = v < 0 ? hex(fill) : v
      }
  }
}

export interface RenderOpts {
  variant?: string
  cam?: number
  show?: string[] // layer names; omit for all
}

export function renderScene(def: SceneDef, t: number, o: RenderOpts = {}): Painter {
  const variant = o.variant && def.palettes[o.variant] ? o.variant : Object.keys(def.palettes)[0]
  const p = new Painter(def.w, def.h)
  const f: Frame = { t, loop: def.loop, c: def.palettes[variant], variant, cam: o.cam ?? 0 }
  for (const l of def.layers) if (!o.show || o.show.includes(l.name)) l.draw(p, f)
  return p
}

/** Mix two color numbers. Snap the result with `snap` so the scene stays inside its palette. */
export function mix(a: number, b: number, u: number): number {
  const m = (s: number) => Math.round(((a >> s) & 255) * (1 - u) + ((b >> s) & 255) * u)
  return (m(16) << 16) | (m(8) << 8) | m(0)
}
const snapCache = new Map<string, Map<number, string>>()
const snapByArray = new WeakMap<string[], Map<number, string>>()
/** Closest color of a palette to a color number: tint, fog or light without inventing new colors. */
export function snap(n: number, palette: string[]): string {
  let cache = snapByArray.get(palette) // same array as last time: no need to build the key
  if (!cache) {
    const key = palette.join()
    cache = snapCache.get(key)
    if (!cache) snapCache.set(key, (cache = new Map()))
    snapByArray.set(palette, cache)
  }
  let best = cache.get(n)
  if (!best) {
    let bd = Infinity
    for (const c of palette) {
      const v = hex(c)
      const dr = (v >> 16) - (n >> 16)
      const dg = ((v >> 8) & 255) - ((n >> 8) & 255)
      const db = (v & 255) - (n & 255)
      const d = 2 * dr * dr + 4 * dg * dg + 3 * db * db
      if (d < bd) {
        bd = d
        best = c
      }
    }
    cache.set(n, best!)
  }
  return best!
}
