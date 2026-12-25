// Rig helpers for module 17: bodies built from hard-edged parts, so a pose is just a handful of numbers.
// Angles are in degrees on screen: 0 = right, 90 = down, -90 = up.
import { clamp, easeIn, easeInOut, easeOut, hex, lerp, Painter } from './_painter.ts'

export type V = [number, number]
export type Ramp = [string, string, string] // dark, base, light
const RAD = Math.PI / 180
export const polar = (o: V, deg: number, len: number): V => [o[0] + Math.cos(deg * RAD) * len, o[1] + Math.sin(deg * RAD) * len]
export const angleTo = (a: V, b: V) => Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD
export const mid = (a: V, b: V, u = 0.5): V => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]

/** Elbow or knee between a and b. side = 1 or -1 picks which way the joint bends. */
export function joint(a: V, b: V, l1: number, l2: number, side: number): V {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const d = clamp(Math.hypot(dx, dy), Math.abs(l1 - l2) + 0.01, l1 + l2 - 0.01)
  const cos = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)
  return polar(a, Math.atan2(dy, dx) / RAD + (side * Math.acos(clamp(cos, -1, 1))) / RAD, l1)
}

const eases = { in: easeIn, out: easeOut, io: easeInOut, lin: (u: number) => u, hold: () => 0 }
export type Ease = keyof typeof eases
export type Key<P> = [at: number, pose: P, ease?: Ease] // ease = how we travel FROM this key to the next one
/** Blend keyed poses. The last key travels back to the first one over the loop seam. */
export function keyed<P extends Record<string, number>>(t: number, loop: number, keys: Key<P>[]): P {
  t = ((t % loop) + loop) % loop
  let i = keys.length - 1
  while (i > 0 && keys[i][0] > t) i--
  const [t0, a, e = 'io'] = keys[i]
  const [t1, b] = keys[(i + 1) % keys.length]
  const u = eases[e](clamp((t - t0) / ((i + 1 < keys.length ? t1 : t1 + loop) - t0)))
  const r: Record<string, number> = {}
  for (const k in a) r[k] = lerp(a[k], b[k], u)
  return r as P
}

/** Tapered, rounded limb through several joints with a lit and a shaded side. */
export function limb(p: Painter, pts: V[], r: number[], c: Ramp, light: V = [-0.6, -0.8], edge = 0.45) {
  const R = Math.max(...r) + 1
  const x0 = Math.floor(Math.min(...pts.map((q) => q[0])) - R)
  const x1 = Math.ceil(Math.max(...pts.map((q) => q[0])) + R)
  const y0 = Math.floor(Math.min(...pts.map((q) => q[1])) - R)
  const y1 = Math.ceil(Math.max(...pts.map((q) => q[1])) + R)
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) {
      let best = 0
      let nl = 0
      for (let i = 0; i + 1 < pts.length; i++) {
        const [ax, ay] = pts[i]
        const dx = pts[i + 1][0] - ax
        const dy = pts[i + 1][1] - ay
        const u = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1))
        const ex = x - ax - dx * u
        const ey = y - ay - dy * u
        const rr = lerp(r[i], r[i + 1], u)
        const d = rr - Math.hypot(ex, ey)
        if (d > best) {
          best = d
          nl = (ex * light[0] + ey * light[1]) / rr
        }
      }
      if (best > 0) p.px(x, y, nl > edge ? c[2] : nl < -edge ? c[0] : c[1])
    }
}

export type Shape = [color: string, pts: V[]]
/** Rigid part made of flat facets, turned as geometry (not as pixels), so it stays crisp at any angle. */
export function facets(p: Painter, shapes: Shape[], at: V, deg = 0, sx = 1, sy = 1) {
  const s = Math.sin(deg * RAD)
  const k = Math.cos(deg * RAD)
  for (const [c, pts] of shapes)
    p.poly(pts.map(([x, y]) => [at[0] + x * sx * k - y * sy * s, at[1] + x * sx * s + y * sy * k]), c)
}

/** Cloth between two edges. color(u along, v across) picks the fold. */
export function cloth(p: Painter, top: (u: number) => V, bottom: (u: number) => V, len: number, wide: number, color: (u: number, v: number) => string | null) {
  const n = Math.ceil(len * 2)
  const m = Math.ceil(wide * 2)
  for (let i = 0; i <= n; i++) {
    const a = top(i / n)
    const b = bottom(i / n)
    for (let j = 0; j <= m; j++) {
      const c = color(i / n, j / m)
      if (c) p.px(lerp(a[0], b[0], j / m), lerp(a[1], b[1], j / m), c)
    }
  }
}

/**
 * Hanging chain that is dragged by its root: hair, sashes, tails. Simulated once over a few loops and stored,
 * so looking up tick t is still a pure function of t. Returns chain[t][link].
 */
export function dragged(loop: number, n: number, seg: number, root: (t: number) => V, force: (t: number, i: number) => V, keep = 0.86): V[][] {
  const sub = 4
  let pts: V[] = Array.from({ length: n }, (_, i) => [root(0)[0], root(0)[1] + i * seg])
  let old = pts.map((q) => [...q] as V)
  const out: V[][] = []
  for (let k = 0; k < loop * sub * 5; k++) {
    const t = (k / sub) % loop
    pts = pts.map((q, i) => {
      const g = force(t, i)
      const v: V = [q[0] + (q[0] - old[i][0]) * keep ** (1 / sub) + g[0] / (sub * sub), q[1] + (q[1] - old[i][1]) * keep ** (1 / sub) + g[1] / (sub * sub)]
      return v
    }).map((v, i) => ((old[i] = pts[i]), v))
    pts[0] = root(t)
    for (let pass = 0; pass < 6; pass++)
      for (let i = 1; i < n; i++) {
        const a = pts[i - 1]
        const b = pts[i]
        const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
        const w = i === 1 ? 1 : 0.6
        const ox = ((b[0] - a[0]) / d) * (d - seg)
        const oy = ((b[1] - a[1]) / d) * (d - seg)
        pts[i] = [b[0] - ox * w, b[1] - oy * w]
        if (i > 1) pts[i - 1] = [a[0] + ox * (1 - w), a[1] + oy * (1 - w)]
      }
    if (k >= loop * sub * 4 && k % sub === 0) out.push(pts.map((q) => [...q] as V))
  }
  return out
}

/** Draw an actor on its own sheet, then add outline and rim light around the finished silhouette and stamp it. */
export function actor(p: Painter, draw: (a: Painter) => void, o: { outline?: string; rim?: string; from?: V; solid?: string; keep?: (x: number, y: number) => boolean } = {}): Painter {
  const a = new Painter(p.w, p.h)
  draw(a)
  const from = o.from ?? [-1, 0]
  const dark = o.outline ? hex(o.outline) : -2
  for (let y = 0; y < p.h; y++)
    for (let x = 0; x < p.w; x++) {
      const v = a.buf[y * p.w + x]
      if (o.keep && !o.keep(x, y)) continue
      if (v < 0) {
        if (o.outline && (a.get(x - 1, y) >= 0 || a.get(x + 1, y) >= 0 || a.get(x, y - 1) >= 0 || a.get(x, y + 1) >= 0)) p.px(x, y, o.solid ?? o.outline)
        continue
      }
      if (o.solid) p.px(x, y, o.solid)
      else if (o.rim && v !== dark && a.get(x + from[0], y + from[1]) < 0) p.px(x, y, o.rim)
      else p.buf[y * p.w + x] = v
    }
  return a
}

/** Crescent swept by a blade from angle a0 to a1: fat and bright at the leading end, thin at the tail. */
export function crescent(p: Painter, o: V, a0: number, a1: number, r: number, wide: number, colors: string[], squash = 1) {
  const span = a1 - a0
  const steps = Math.ceil(Math.abs(span) * RAD * r * 2)
  for (let i = 0; i <= steps; i++) {
    const u = i / steps
    const w = wide * Math.pow(u, 0.8) * (u > 0.93 ? (1 - u) / 0.07 : 1)
    for (let k = 0; k <= w; k += 0.5) {
      const q = polar([0, 0], a0 + span * u, r - k)
      const v = k / Math.max(1, wide)
      const tone = clamp((1 - u) * 1.15 + v * 0.9, 0, 0.999)
      p.px(o[0] + q[0], o[1] + q[1] * squash, colors[Math.floor(tone * colors.length)])
    }
  }
}

// ---- The swordfighter: about 38 px tall, faces right. (0, 0) of a pose is the ground under the body. ----
export type Stance = {
  x: number; hip: number; lean: number; head: number // hip height above ground, torso lean, head nod in px
  fx: number; fy: number; bx: number; by: number // front and back foot, relative to x; fy/by = height off the ground
  hx: number; hy: number; blade: number // sword hand relative to the shoulder, blade angle
}
export interface FighterLook {
  coat: Ramp; legs: Ramp; skin: Ramp; hair: string; hairL: string; band: string; sash: Ramp; ink: string
  steel: string; steelL: string; grip: string
}
const headRows = [
  '...hhhhh..',
  '..hhHHhhh.',
  '.hhHhhhhh.',
  '.hhhhhhsh.',
  'bbbbbbbbbb',
  '.hhhsskss.',
  '.hhshsksss',
  '..hsssssS.',
  '...ssssS..',
  '....SSS...',
]
export const shoulderOf = (s: Stance, ox: number, oy: number): V => polar([ox + s.x, oy - s.hip], -90 + s.lean, 11)
export const handOf = (s: Stance, ox: number, oy: number): V => {
  const q = shoulderOf(s, ox, oy)
  return [q[0] + s.hx, q[1] + s.hy]
}
export const napeOf = (s: Stance, ox: number, oy: number): V => {
  const q = polar(shoulderOf(s, ox, oy), -90 + s.lean, 6)
  return [q[0] - 4, q[1] - 2 + s.head]
}
export function fighter(p: Painter, s: Stance, k: FighterLook, ox: number, oy: number, o: { light?: V; blade?: number; tail?: V[]; sash?: V[] } = {}) {
  const light = o.light ?? [-0.6, -0.8]
  const len = o.blade ?? 21
  const hip: V = [ox + s.x, oy - s.hip]
  const sh = shoulderOf(s, ox, oy)
  const hand = handOf(s, ox, oy)
  const off = polar(hand, s.blade + 180, 3.5)
  const far: Ramp = [k.legs[0], k.legs[0], k.legs[1]]
  const leg = (fx: number, fy: number, c: Ramp, dx: number) => {
    const foot: V = [ox + s.x + fx, oy - fy - 2.5]
    const h: V = [hip[0] + dx, hip[1]]
    const knee = joint(h, foot, 8.6, 8.6, -1)
    limb(p, [h, knee, foot], [3.6, 3.7, 3.3], c, light)
    const fx0 = Math.round(foot[0])
    const fy0 = Math.round(oy - fy)
    p.rect(fx0 - 2, fy0 - 1, 6, 1, k.ink)
    p.rect(fx0 - 2, fy0 - 2, 4, 1, k.skin[1])
  }
  const arm = (from: V, to: V, c: Ramp) => {
    const el = joint(from, to, 7, 7, 1)
    limb(p, [from, el], [2.9, 2.9], c, light)
    limb(p, [el, mid(el, to, 0.85)], [2.6, 1.7], c, light)
    limb(p, [to, to], [1.8, 1.8], k.skin, light)
  }
  if (o.tail) o.tail.forEach((q, i) => i && limb(p, [o.tail![i - 1], q], [i < 3 ? 1.6 : 1.2, i < 3 ? 1.5 : 0.8], [k.hair, k.hair, k.hairL], light))
  arm([sh[0] + 1.5, sh[1] + 1], off, [k.coat[0], k.coat[0], k.coat[1]])
  leg(s.bx, s.by, far, -1)
  leg(s.fx, s.fy, k.legs, 1)
  // torso with a wrapped collar
  limb(p, [hip, mid(hip, sh, 0.9)], [4.2, 5.2], k.coat, light)
  p.line(sh[0] + 1, sh[1] - 2, sh[0] + 3, sh[1] + 3, k.skin[2])
  p.line(sh[0] + 2, sh[1] - 2, sh[0] + 4, sh[1] + 2, k.skin[1])
  const up = polar(hip, -90 + s.lean, 1)
  limb(p, [[up[0] - 3.5, up[1]], [up[0] + 3.5, up[1]]], [1.6, 1.6], k.sash, light)
  if (o.sash) o.sash.forEach((q, i) => i && limb(p, [o.sash![i - 1], q], [1.4, 1.1], k.sash, light))
  const nk = polar(sh, -90 + s.lean, 3)
  limb(p, [sh, nk], [1.8, 1.8], [k.skin[0], k.skin[0], k.skin[1]], light)
  p.sprite(headRows, { h: k.hair, H: k.hairL, s: k.skin[1], S: k.skin[0], k: k.ink, b: k.band }, nk[0] - 4 + s.lean / 14, nk[1] - 9 + s.head)
  // sword: guard, then a two-pixel blade with a bright edge
  const tip = polar(hand, s.blade, len)
  const root = polar(hand, s.blade, 2)
  const side = polar([0, 0], s.blade + 90, 1)
  p.line(off[0], off[1], hand[0], hand[1], k.grip)
  p.line(root[0] + side[0] * 0.8, root[1] + side[1] * 0.8, tip[0] - Math.cos(s.blade / 57.3) * 2, tip[1] - Math.sin(s.blade / 57.3) * 2, k.steel)
  p.line(root[0], root[1], tip[0], tip[1], k.steelL)
  p.line(root[0] - side[0] * 2, root[1] - side[1] * 2, root[0] + side[0] * 2, root[1] + side[1] * 2, k.grip)
  arm([sh[0] - 1.5, sh[1] + 1], hand, k.coat)
}

/** Screen shake by whole pixels; edges repeat, so no empty bar shows. */
export function shake(p: Painter, dx: number, dy: number) {
  const s = p.buf.slice()
  for (let y = 0; y < p.h; y++)
    for (let x = 0; x < p.w; x++) p.buf[y * p.w + x] = s[clamp(y - dy, 0, p.h - 1) * p.w + clamp(x - dx, 0, p.w - 1)]
}

/** A lumpy dust puff: three overlapping lobes, lit on top. u: 0 fresh … 1 gone (it shrinks and lifts). */
export function puff(p: Painter, x: number, y: number, r: number, u: number, dark: string, lit: string) {
  const q = r * (u < 0.25 ? 0.6 + u * 1.6 : 1.15 - u)
  if (q < 0.7) return
  const lobes: [number, number, number][] = [[-0.9, 0.15, 0.7], [0.1, -0.35, 1], [1.05, 0.2, 0.62]]
  for (const [a, b, k] of lobes) p.ellipse(x + a * q, y + b * q, q * k, q * k * 0.8, dark)
  for (const [a, b, k] of lobes) if (q * k > 1.1) p.ellipse(x + a * q, y + b * q - q * k * 0.35, q * k * 0.65, q * k * 0.4, lit)
}
