// Helpers for module 16 (Living Worlds).
import { bayer, hash, hex, mix, noise, snap, type Frame, type Painter } from './_painter.ts'

/** The same frame, but time only advances every n ticks ("animated on twos, threes…"). n must divide the loop. */
export const held = (f: Frame, n: number): Frame => ({ ...f, t: Math.floor(f.t / n) * n })

/** Recolor an area, looking every source color up only once. */
export function remap(p: Painter, x: number, y: number, w: number, h: number, fn: (c: number) => string | null) {
  const seen = new Map<number, string | null>()
  p.recolor(x, y, w, h, (_x, _y, c) => {
    let r = seen.get(c)
    if (r === undefined) seen.set(c, (r = fn(c)))
    return r
  })
}
/** Mix an area toward one color, snapped to a set of allowed colors. */
export const tint = (p: Painter, x: number, y: number, w: number, h: number, to: string, u: number, pal: string[]) =>
  remap(p, x, y, w, h, (c) => snap(mix(c, hex(to), u), pal))

/** A cumulus cloud: the same puffs three times, each pass smaller and nearer the light. dx/dy point to the light. */
export function cumulus(p: Painter, x: number, y: number, puffs: [number, number, number][], cols: string[], dx = -1, dy = -1) {
  cols.forEach((c, i) => {
    for (const [px, py, r] of puffs) {
      const rr = r - i * 1.6
      if (rr <= 0.6) continue
      const cx = x + px + dx * i * 1.3
      const cy = y + py + dy * i * 1.5
      for (let b = Math.floor(cy - rr); b <= Math.min(y, cy + rr); b++)
        for (let a = Math.floor(cx - rr); a <= cx + rr; a++) if ((a - cx) ** 2 + (b - cy) ** 2 <= rr * rr) p.px(a, b, c)
    }
  })
}

export interface HouseColors {
  wall: string
  wallD: string
  roof: string
  roofD: string
  roofL: string
  beam: string
}
/** A small house in side view: gable end on the left (lit), long roof running right. base = ground line. */
export function house(p: Painter, x: number, base: number, gw: number, len: number, wallH: number, c: HouseColors) {
  const half = Math.floor(gw / 2)
  const peak = base - wallH - half
  p.rect(x + gw, base - wallH, len, wallH, c.wallD)
  p.rect(x, base - wallH, gw, wallH, c.wall)
  p.rect(x + gw, base - wallH, len, 1, c.beam) // shadow under the eave
  for (let r = 0; r <= half; r++) {
    p.rect(x + half - r, peak + r, r * 2 + 1, 1, c.wall)
    const a = x + half + r
    for (let i = 0; i <= len + 1; i++) {
      const course = r % 3 === 2 && noise(i * 0.7 + r * 3, 7) > 0.35
      p.px(a + i, peak + r, r === 0 ? c.roofL : course ? c.roofD : c.roof)
    }
    p.px(x + half - r - 1, peak + r, c.roofL)
    p.px(x + half - r, peak + r, c.roof)
    p.px(x + half + r, peak + r, c.roofD)
  }
  p.px(x - 1, base - wallH, c.roofL)
}

/** Dithered glow around a light. */
export function glow(p: Painter, x: number, y: number, r: number, c: string, power = 0.8, sy = 1) {
  for (let b = Math.floor(y - r / sy); b <= y + r / sy; b++)
    for (let a = Math.floor(x - r); a <= x + r; a++) {
      const d = Math.hypot(a - x, (b - y) * sy) / r
      if (d < 1 && power * (1 - d) > bayer(a, b)) p.px(a, b, c)
    }
}

/** Smooth 2-D noise 0 … 1. */
export function noise2(x: number, y: number, salt = 0): number {
  const j = Math.floor(y)
  const u = y - j
  const s = u * u * (3 - 2 * u)
  return noise(x + j * 57.31, salt + (j & 7)) * (1 - s) + noise(x + (j + 1) * 57.31, salt + ((j + 1) & 7)) * s
}

/** Basalt columns between x0 and x1: flat shapes with one lit and one dark edge. lightX = where the light is. */
export function basalt(
  p: Painter, x0: number, x1: number, top: (x: number) => number, bottom: (x: number) => number,
  [dark, mid, lit]: string[], lightX: number, salt: number, minW = 4, maxW = 8,
) {
  let x = x0
  let i = 0
  while (x <= x1) {
    const w = minW + Math.floor(hash(i, salt) * (maxW - minW + 1))
    const t = Math.round(top(x + w / 2) + (hash(i, salt + 1) - 0.5) * 5)
    const b = Math.round(bottom(x + w / 2) + (hash(i, salt + 2) - 0.5) * 5)
    const left = lightX < x
    for (let y = t; y <= b; y++) {
      p.rect(x, y, w, 1, mid)
      p.px(left ? x + w - 1 : x, y, dark)
      if (w > 5) p.px(left ? x + w - 2 : x + 1, y, dark)
      if (hash(Math.floor(y / 5) + i * 31, salt + 3) > 0.25) p.px(left ? x : x + w - 1, y, lit)
    }
    p.rect(x + 1, t, w - 2, 1, lit)
    for (let k = 0; k < 3; k++) if (b - t > 8) p.rect(x + 1, Math.floor(t + 4 + hash(i * 3 + k, salt + 4) * (b - t - 5)), w - 2, 1, dark)
    x += w
    i++
  }
}
