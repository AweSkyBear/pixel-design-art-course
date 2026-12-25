// A quiet snowfall on a lantern-lit street: snow in three depths, footprints that fill in, a lantern cap that sheds its load.
import { cycle, easeIn, hash, noise, wave, type Frame, type Painter, type Pal, type SceneDef } from './_painter.ts'
import { glow, held } from './_living.ts'

const W = 160
const H = 90
const STREET = 66
const LAMP = { x: 66, y: 33 }
const SHED = 196 // tick when the snow slides off the lantern

const palettes: Record<string, Pal> = {
  Night: {
    sky0: '#0f1330', sky1: '#1a2149', sky2: '#2a3668', sky3: '#425289',
    far0: '#26305f', far1: '#354379', far2: '#5a6ba6',
    wall0: '#28233f', wall1: '#3b3454', wall2: '#564b6b', beam: '#17132a', stone: '#4a4a70',
    snow0: '#43558f', snow1: '#6d82bd', snow2: '#a3b5e2', snow3: '#eaf1ff',
    warm0: '#5e2f41', warm1: '#a8543f', warm2: '#e88d43', warm3: '#ffc862', warm4: '#fff2bd', glowS: '#c69aa4', glowL: '#ffdca8',
    halo: '#41386a', ink: '#0a0b1c', coat: '#b63c48', coatD: '#70263f', brolly: '#2f7f86', brollyD: '#1d4f63', skin: '#f0b48a', leaf: '#23504f', cat: '#d9733f',
  },
  'Blue hour': {
    sky0: '#3b4a86', sky1: '#6470ad', sky2: '#a48fc0', sky3: '#f0b7a6',
    far0: '#5d6ba3', far1: '#7b86ba', far2: '#cfc8e4',
    wall0: '#4a4166', wall1: '#6b5c80', wall2: '#8f7a95', beam: '#2c2542', stone: '#7476a0',
    snow0: '#7286c0', snow1: '#9caedd', snow2: '#ccd6f2', snow3: '#ffffff',
    warm0: '#7a4152', warm1: '#c2644c', warm2: '#f29c52', warm3: '#ffcf70', warm4: '#fff6cf', glowS: '#dfb8bc', glowL: '#ffe6c2',
    halo: '#b09ac4', ink: '#1d1a33', coat: '#cf4a50', coatD: '#8a3149', brolly: '#38939a', brollyD: '#266478', skin: '#f5bf98', leaf: '#38706a', cat: '#e08048',
  },
}

/** A timber-framed gable house seen from the front, with a thick snow roof. x = left wall. */
function gable(p: Painter, c: Pal, x: number, base: number, w: number, wallH: number, roofH: number, tones: [string, string, string]) {
  const [a, b, d] = tones
  const cx = x + (w - 1) / 2
  const eave = base - wallH
  p.rect(x, eave, w, wallH, a)
  p.rect(x + w - 4, eave, 4, wallH, b)
  const slope = (w / 2 + 3) / roofH
  for (let r = 0; r <= roofH; r++) {
    const half = r * slope
    const y = eave - roofH + r
    p.rect(Math.round(cx - half), y, Math.round(half * 2), 1, a)
  }
  for (let r = 0; r <= roofH; r++) {
    const half = r * slope
    const y = eave - roofH + r
    const l = Math.round(cx - half)
    const e = Math.round(cx + half)
    p.rect(l - 1, y - 2, 4, 2, d)
    p.rect(l - 1, y - 3, 4, 1, c.snow3)
    p.rect(e - 2, y - 2, 4, 2, c.snow1)
    p.rect(e - 2, y - 3, 4, 1, c.snow2)
    p.rect(l, y, 3, 1, c.beam)
    p.rect(e - 2, y, 3, 1, c.beam)
  }
  p.rect(cx - 2, eave - roofH - 4, 5, 2, c.snow3)
}

/** A lit window: frame, panes brighter low down where the lamp stands, snow on the sill. */
function lightWindow(p: Painter, c: Pal, x: number, y: number, w: number, h: number, cols = 2) {
  p.rect(x - 1, y - 1, w + 2, h + 2, c.beam)
  p.rect(x, y, w, h, c.warm2)
  p.rect(x, y + Math.floor(h / 3), w, h - Math.floor(h / 3), c.warm3)
  p.rect(x + 1, y + h - Math.ceil(h / 3), w - 2, Math.ceil(h / 3), c.warm4)
  for (let i = 1; i < cols; i++) p.rect(x + Math.round((w * i) / cols) - (cols === 2 ? 0 : 0), y, 1, h, c.beam)
  p.rect(x, y + Math.floor(h / 2), w, 1, c.beam)
  p.rect(x - 2, y + h + 1, w + 4, 1, c.snow3)
  p.rect(x - 1, y + h + 2, w + 2, 1, c.snow1)
}

/** Snow load on the lantern: grows a pixel at a time, then slides off. */
const load = (t: number) => (t >= SHED ? (t < SHED + 30 ? 0 : 1) : Math.min(4, 1 + Math.floor(t / 50)))
/** The post shivers for a moment when the load drops. */
const shiver = (t: number) => (t >= SHED && t < SHED + 12 ? [1, 1, -1, -1, 1, 0][Math.floor((t - SHED) / 2)] : 0)

const top = [
  '......sssss......',
  '...sssSSSSsss....',
  '..uuuuuuuuuuuuu..',
  '.uuuUuuuuuuUuuuu.',
  'uuuUuuuuuuuuUuuuu',
  'U.U..U..k..U..U.U',
  '........k........',
  '....hhhhk........',
  '...hhhhhk........',
  '...fhhhhk........',
  '...ffhh.k........',
  '...rrrrrk........',
  '..ccccrrfr.......',
  '..cccccCfrr......',
  '..ccccCCc.r......',
  '..ccccCCc........',
  '..cccccCCc.......',
  '.ccccccCCc.......',
  '.ccccccCCc.......',
  '.cccccCCCcc......',
]
const legs = [
  ['...kk..kk........', '..kk....kk.......', '.kkk....kkk......'],
  ['...kk.kk.........', '...kk..kk........', '..kkk..k.........'],
  ['....kkk..........', '....kkk..........', '...kkkk..........'],
  ['...kkkk..........', '..kk.kk..........', '..k.kkk..........'],
]
const walkerX = (t: number) => 172 - (t / 240) * 204

export default {
  title: 'Lantern street in the snow',
  w: W,
  h: H,
  fps: 12,
  loop: 240,
  poster: 150,
  palettes,
  layers: [
    {
      name: 'Sky',
      note: 'Snow clouds hold the light of the town, so the sky is palest just above the roofs.',
      draw: (p, { c }) => p.gradient(0, 62, [c.sky0, c.sky1, c.sky2, c.sky3], 0.4),
    },
    {
      name: 'Far town',
      note: 'Three blue values, no warm light except two tiny windows. Pale means far.',
      draw: (p, { c }) => {
        p.terrain((x) => 47 - Math.sin(x * 0.05 + 0.5) * 6 - noise(x * 0.1, 3) * 4, 70, c.far1)
        // chapel tower
        p.rect(91, 26, 9, 34, c.far0)
        p.rect(91, 26, 2, 34, c.far1)
        for (let r = 0; r < 15; r++) {
          p.rect(95 - Math.floor(r / 3), 11 + r, Math.floor(r / 3) * 2 + 1, 1, c.far0)
          p.rect(95 - Math.floor(r / 3), 11 + r, 1 + Math.floor(r / 5), 1, c.far2)
        }
        p.rect(90, 26, 11, 1, c.far2)
        p.rect(94, 31, 3, 4, c.warm1)
        for (const [x, y, w] of [[74, 47, 16], [98, 49, 13], [57, 50, 15], [84, 53, 12]]) {
          for (let r = 0; r < 7; r++) p.rect(x + 6 - r, y - 7 + r, w - 12 + r * 2, 1, r < 2 ? c.snow2 : c.far2)
          p.rect(x + 1, y, w - 2, 20, c.far0)
        }
        p.rect(79, 51, 2, 3, c.warm2)
        p.rect(103, 53, 2, 3, c.warm1)
      },
    },
    {
      name: 'Far snow',
      note: 'Depth 1: single pixels only a little lighter than the sky, one screen height per loop.',
      draw: (p, f) => {
        for (let i = 0; i < 90; i++) {
          const y = ((hash(i, 1) + cycle(f, 1)) % 1) * 74 - 4
          p.px(hash(i, 2) * W + wave(f, 2, hash(i, 3)) * 2, y, i % 3 ? f.c.snow0 : f.c.snow1)
        }
      },
    },
    {
      name: 'Houses',
      note: 'Dark walls on both sides close the view like curtains and leave the lamp in the gap.',
      draw: (p, { c }) => {
        const t1: [string, string, string] = [c.wall1, c.wall0, c.snow2]
        // right: tall house behind, shop in front
        gable(p, c, 135, 68, 34, 40, 20, [c.wall0, c.beam, c.snow1])
        gable(p, c, 109, 68, 32, 28, 17, t1)
        // left: inn
        gable(p, c, -9, 68, 46, 35, 21, t1)
        const post = (x: number, y: number, h: number) => p.rect(x, y, 2, h, c.beam)
        const rail = (x: number, y: number, w: number) => p.rect(x, y, w, 2, c.beam)
        // inn timber
        rail(-9, 33, 46)
        rail(-9, 49, 46)
        for (const x of [0, 18, 35]) post(x, 33, 35)
        p.line(3, 48, 9, 35, c.beam)
        p.line(34, 48, 29, 35, c.beam)
        post(13, 17, 16)
        rail(4, 24, 20)
        p.rect(0, 64, 37, 4, c.stone)
        lightWindow(p, c, 10, 37, 7, 8)
        lightWindow(p, c, 22, 37, 7, 8)
        lightWindow(p, c, 21, 53, 11, 9, 3)
        lightWindow(p, c, 11, 27, 5, 4)
        // inn door with wreath
        p.rect(4, 52, 10, 16, c.beam)
        p.rect(5, 53, 8, 15, c.warm0)
        p.rect(5, 53, 1, 15, c.warm1)
        p.ring(9, 57, 2.6, 1.4, c.leaf)
        p.px(9, 60, c.coat)
        p.px(12, 62, c.warm3)
        p.rect(2, 50, 14, 1, c.snow3)
        // shop timber
        rail(109, 40, 32)
        rail(109, 50, 32)
        for (const x of [109, 124, 139]) post(x, 40, 12)
        lightWindow(p, c, 114, 43, 6, 5)
        lightWindow(p, c, 130, 43, 6, 5)
        lightWindow(p, c, 122, 30, 5, 5)
        // shop front: wide window with goods, door
        p.rect(109, 52, 32, 16, c.wall0)
        lightWindow(p, c, 112, 55, 16, 8, 4)
        p.rect(113, 61, 14, 2, c.warm1)
        for (const [x, y, col] of [[113, 60, 'coat'], [117, 59, 'brolly'], [118, 60, 'brolly'], [121, 60, 'warm2'], [125, 59, 'coat'], [125, 60, 'coat']] as [number, number, string][]) p.px(x, y, c[col])
        p.rect(131, 54, 8, 14, c.beam)
        p.rect(132, 55, 6, 13, c.brollyD)
        p.rect(133, 56, 4, 4, c.warm3)
        p.rect(135, 56, 1, 4, c.brollyD)
        // striped awning with a snow load
        for (let i = 0; i < 20; i++) for (let j = 0; j < 3; j++) p.px(110 + i, 52 + j, Math.floor(i / 2) % 2 ? c.coat : c.snow2)
        p.rect(110, 51, 20, 1, c.snow3)
        // the tall house behind
        lightWindow(p, c, 147, 35, 6, 8)
        lightWindow(p, c, 147, 53, 8, 8)
      },
    },
    {
      name: 'Cat',
      note: 'A tiny accent in the inn window: the tail flicks twice per loop, for 12 ticks.',
      draw: (p, f) => {
        const { c } = f
        p.sprite(['k.k..', 'kkk..', 'kkkk.', 'kkkkk', 'kkkkk'], { k: c.ink }, 22, 57)
        const u = f.t % 120
        const tail = u > 70 && u < 82 ? Math.floor((u - 70) / 3) % 4 : 0
        p.sprite([['....', '...k', 'kkkk'], ['...k', '..kk', 'kkk.'], ['..k.', '..k.', 'kkk.'], ['...k', '..kk', 'kkk.']][tail], { k: c.ink }, 26, 59)
      },
    },
    {
      name: 'Shop sign',
      note: 'Swings 1 pixel each way every 60 ticks. In calm air, big movement would feel wrong.',
      draw: (p, f) => {
        const { c } = f
        const dx = Math.round(wave(held(f, 4), 4) * 1.2)
        p.rect(101, 41, 9, 1, c.ink)
        p.rect(101, 40, 9, 1, c.snow3)
        p.px(103, 42, c.ink)
        p.px(107, 42, c.ink)
        p.rect(101 + dx, 43, 9, 6, c.beam)
        p.rect(102 + dx, 44, 7, 4, c.warm1)
        p.sprite(['w.w.w', '.www.'], { w: c.warm3 }, 103 + dx, 45) // a crown
      },
    },
    {
      name: 'Street',
      note: 'Blue snow by default. Only lamps and windows are allowed to turn it warm.',
      draw: (p, { c }) => {
        p.rect(0, STREET, W, H - STREET, c.snow1)
        p.dither(0, 78, W, 12, c.snow0, (_, y) => (y - 81) / 6)
        // banks along the houses
        for (let x = 0; x < W; x++) {
          const side = x < 44 || x > 106
          const b = Math.round((side ? 66 : 65) + Math.sin(x * 0.4) * 0.6 - noise(x * 0.2, 8) * 2)
          p.rect(x, b, 1, 3, c.snow2)
          p.px(x, b, c.snow3)
          p.px(x, b + 3 + (noise(x * 0.3, 9) > 0.5 ? 1 : 0), c.snow0)
        }
        // pool of lamplight, then window light, widest and dimmest first
        for (const [rx, ry, col] of [[44, 10.5, c.glowS], [28, 7, c.glowL], [13, 3.4, c.warm4]] as [number, number, string][])
          for (let y = STREET + 1; y < H; y++)
            for (let x = 0; x < W; x++) {
              const d = Math.hypot((x - LAMP.x) / rx, (y - 75) / ry)
              if (d < 0.86 || (d < 1 && (x + y) % 2)) p.px(x, y, col)
            }
        for (const [x, w] of [[21, 11], [112, 16], [133, 4]]) for (let j = 0; j < 7; j++) p.rect(x - j * 0.7, 71 + j, w + j * 1.4, 1, j > 4 && j % 2 ? c.snow1 : j < 3 ? c.glowL : c.glowS)
        // soft drifts and wheel ruts
        for (const [x, y, w] of [[8, 82, 22], [96, 84, 26], [130, 80, 18], [44, 87, 20]]) {
          p.rect(x, y, w, 1, c.snow2)
          p.rect(x + 3, y - 1, w - 8, 1, c.snow2)
          p.rect(x + 2, y + 1, w - 2, 1, c.snow0)
        }
      },
    },
    {
      name: 'Footprints',
      note: 'Fresh prints are dark and 2 px wide, then 1 px, then gone: snow piling up, in three drawings.',
      draw: (p, f) => {
        for (let i = 0; i < 27; i++) {
          const x = 158 - i * 6
          const made = ((172 - x) / 204) * 240 + 9
          const age = (((f.t - made) % 240) + 240) % 240
          if (age > 130) continue
          const y = 82 + (i % 2) * 2
          const near = Math.hypot((x - LAMP.x) / 40, (y - 75) / 10) < 0.9
          if (age < 45) {
            p.rect(x, y, 3, 1, near ? f.c.warm1 : f.c.snow0)
            p.rect(x, y + 1, 2, 1, near ? f.c.glowS : f.c.snow2)
          } else if (age < 90) p.rect(x, y, 2, 1, near ? f.c.glowS : f.c.snow0)
          else p.px(x, y, near ? f.c.glowS : f.c.snow0)
        }
      },
    },
    {
      name: 'Street lamp',
      note: 'The focal point. Its glow breathes by one pixel of radius, six times per loop.',
      draw: (p, f) => {
        const { c } = f
        const { x, y } = LAMP
        const s = shiver(f.t)
        const breath = Math.round(wave(held(f, 4), 6))
        glow(p, x + s, y, 25 + breath, c.halo, 2)
        glow(p, x + s, y, 16 + breath, c.warm0, 1.8)
        glow(p, x + s, y, 10, c.warm1, 1.6)
        glow(p, x + s, y, 6, c.warm2, 1.6)
        p.rect(x - 1, y + 6, 2, 36, c.ink)
        p.px(x - 1, y + 10, c.warm2)
        for (let k = 0; k < 24; k += 5) p.rect(x - 1, y + 12 + k, 1, 3, c.warm1)
        p.rect(x - 3, y + 14, 7, 1, c.ink)
        p.rect(x - 2, y + 38, 4, 4, c.ink)
        p.rect(x - 4, y + 41, 8, 2, c.ink)
        p.rect(x - 5, y + 41, 2, 1, c.snow3)
        p.rect(x + 3, y + 41, 3, 1, c.snow2)
        p.sprite(
          ['....k....', '..kkkkk..', '.kkkkkkk.', 'kkkkkkkkk', '.kwwkwwk.', '.kwWkWwk.', '.kyWkWyk.', '.kyWkWyk.', '..kykyk..', '..kkkkk..', '...kkk...'],
          { k: c.ink, w: c.warm4, W: c.warm4, y: c.warm3 }, x - 4 + s, y - 5,
        )
        // snow load on the cap
        const n = load(f.t)
        const widths = [9, 9, 7, 5]
        for (let j = 0; j < n; j++) p.rect(x - Math.floor(widths[j] / 2) + s, y - 3 - j, widths[j], 1, j === n - 1 ? c.snow3 : c.snow2)
        // the load slides off to the right and lands
        const u = f.t - SHED
        if (u >= 0 && u < 14) {
          const v = easeIn(u / 14)
          const cx = x + 4 + u * 0.35
          const cy = y - 3 + v * 44
          p.ellipse(cx, cy, 3.4 - v, 1.8 + v, c.snow2)
          p.rect(cx - 2, cy - 1, 4, 1, c.snow3)
          for (let i = 0; i < 6; i++) p.px(cx - 3 + hash(i, 81) * 7, cy - 4 - hash(i, 82) * 9 * v, c.snow3)
        } else if (u >= 14 && u < 26) {
          const v = (u - 14) / 12
          for (let i = 0; i < 12; i++) p.px(x + 9 + (hash(i, 83) - 0.5) * 22 * v, 75 - Math.sin(v * Math.PI) * hash(i, 84) * 7, c.snow3)
        }
        if (u >= 14 && u < 38) p.ellipse(x + 9, 75, 4 - (u > 28 ? 2 : 0), u > 28 ? 0.6 : 1.4, c.snow3)
      },
    },
    {
      name: 'Walker',
      note: 'Four drawings of 4 ticks each. The street is quiet, so one walker carries the whole story.',
      draw: (p, f) => {
        const { c } = f
        const step = Math.floor(f.t / 4) % 4
        const x = Math.round(walkerX(f.t))
        const y = 60 + (step % 2 ? 0 : 1)
        p.rect(x + 2, 84, 11, 1, c.snow0)
        p.sprite(legs[step], { k: c.ink }, x, 81)
        p.sprite(top, { s: c.snow3, S: c.snow2, u: c.brolly, U: c.brollyD, k: c.ink, h: c.wall0, f: c.skin, r: c.warm3, c: c.coat, C: c.coatD }, x, y)
      },
    },
    {
      name: 'Mid snow',
      note: 'Depth 2: brighter pixels, two screen heights per loop. Flakes near the lamp turn gold.',
      draw: (p, f) => {
        for (let i = 0; i < 80; i++) {
          const v = (hash(i, 11) + cycle(f, 2)) % 1
          const x = hash(i, 12) * W + wave(f, 3, hash(i, 13)) * 4
          const y = v * 98 - 4
          const d = Math.hypot(x - LAMP.x, y - LAMP.y)
          p.px(x, y, d < 14 ? f.c.warm4 : d < 26 ? f.c.warm3 : f.c.snow3)
        }
      },
    },
    {
      name: 'Near snow',
      note: 'Depth 3: a dozen 2×2 flakes, four heights per loop, with the widest sway.',
      draw: (p, f) => {
        for (let i = 0; i < 13; i++) {
          const v = (hash(i, 21) + cycle(f, 4)) % 1
          const x = hash(i, 22) * W + wave(f, 4, hash(i, 23)) * 7
          p.rect(x, v * 100 - 5, 2, 2, f.c.snow3)
        }
      },
    },
  ],
} satisfies SceneDef
