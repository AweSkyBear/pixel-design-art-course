// Palette cycling: every moving thing here is a fixed map of color indexes. Per tick only the colors shift.
import { hash, noise, type Frame, type Painter, type Pal, type SceneDef } from './_painter.ts'
import { basalt, glow, noise2 } from './_living.ts'

const W = 160
const H = 90
const GATE = { x: 112, y: 33, r: 15 }
const FALL = 45 // center of the big fall
const LAKE = 57

const palettes: Record<string, Pal> = {
  Molten: {
    ink: '#0c0711', wall0: '#160c1c', wall1: '#23122a', wall2: '#3a1a35', haze: '#5c2136',
    rock0: '#1a0f20', rock1: '#33203a', rock2: '#573149', rim: '#d9552f', rimHot: '#ffa347',
    hot0: '#3b0f1c', hot1: '#7a1a22', hot2: '#c23420', hot3: '#f0701f', hot4: '#ffb62e', hot5: '#fff09a',
    stone0: '#241c33', stone1: '#3f3650', stone2: '#6a5f7c', stone3: '#9c93a8',
    rune0: '#1b2f48', rune1: '#1f5f86', rune2: '#27a3b8', rune3: '#7af0dc', rune4: '#f0fff4',
  },
  Glacier: {
    ink: '#050914', wall0: '#0a1226', wall1: '#111f3c', wall2: '#1b3358', haze: '#26507c',
    rock0: '#0d1730', rock1: '#1f3457', rock2: '#3b5b85', rim: '#5fb6df', rimHot: '#c6f3ff',
    hot0: '#0d2a55', hot1: '#17508c', hot2: '#2a86c4', hot3: '#5cc0e6', hot4: '#a6ecf7', hot5: '#ffffff',
    stone0: '#1e2138', stone1: '#363c5a', stone2: '#5d6687', stone3: '#939dba',
    rune0: '#43203a', rune1: '#8c2f45', rune2: '#e06038', rune3: '#ffb84a', rune4: '#fff6cf',
  },
  Venom: {
    ink: '#07090d', wall0: '#0d1418', wall1: '#142227', wall2: '#1d3836', haze: '#275442',
    rock0: '#10191f', rock1: '#223538', rock2: '#3d5650', rim: '#6cb445', rimHot: '#c8ee62',
    hot0: '#12331f', hot1: '#1e5c2b', hot2: '#3c9434', hot3: '#80ca38', hot4: '#c8ee62', hot5: '#fbffd0',
    stone0: '#211d33', stone1: '#3a3450', stone2: '#62597a', stone3: '#9990ab',
    rune0: '#36174d', rune1: '#6a2a8c', rune2: '#b045c4', rune3: '#f08ae0', rune4: '#fff0fb',
  },
}

// The cycling blocks. The last role runs into the first without a jump: loopable ramps.
const LAVA = ['hot0', 'hot1', 'hot2', 'hot3', 'hot4', 'hot3', 'hot2', 'hot1']
const FALLS = ['hot2', 'hot3', 'hot4', 'hot5', 'hot4', 'hot3', 'hot3', 'hot4']
const RUNES = ['rune4', 'rune3', 'rune2', 'rune1', 'rune1', 'rune1', 'rune1', 'rune1', 'rune1', 'rune1', 'rune1', 'rune2']
const SWIRL = ['rune3', 'rune2', 'rune1', 'rune0', 'rune0', 'rune1', 'rune4', 'rune3', 'rune1', 'rune0', 'rune0', 'rune2']
const SPARK = 16 // one lit slot followed by fifteen that match the wall
const shift = (ramp: string[], slot: number, f: Frame, ticks: number) =>
  f.c[ramp[(((slot - Math.floor(f.t / ticks)) % ramp.length) + ramp.length) % ramp.length]]

// Index maps, painted once.
const lake = new Int8Array(W * H).fill(-1)
for (let y = LAKE; y < H; y++)
  for (let x = 0; x < W; x++) {
    const d = Math.hypot((x - FALL) * 0.55, (y - LAKE + 2) * 1.9)
    const s = 17 * Math.log(1 + d / 9) + noise2(x * 0.075, y * 0.2, 4) * 9 + noise2(x * 0.2, y * 0.45, 9) * 2.6
    lake[y * W + x] = Math.floor(s) & 7
  }
/** A fall is a set of 1–3 px strands; neighbors start one or two slots apart, all run down one slot per pixel. */
function fallMap(cx: number, half: number, salt: number) {
  const m: [number, number][] = []
  let x = -half
  let i = 0
  let off = 8
  while (x <= half) {
    const w = 1 + Math.floor(hash(i, salt) * 2.4)
    off += hash(i, salt + 1) > 0.5 ? 2 : -1 // neighbors stay close, so streaks connect into long tongues
    for (let k = 0; k < w && x <= half; k++) m.push([cx + x++, off])
    i++
  }
  return m
}
const bigFall = fallMap(FALL, 8, 11)
const thinFall = fallMap(16, 2, 21)
const farFall = fallMap(77, 2, 41)

const glyphs = [['x.x', '.x.', 'x..'], ['.x.', 'xxx', '.x.'], ['xx.', '.x.', '.xx'], ['x.x', 'xxx', 'x.x'], ['.x.', 'x.x', '.x.'], ['xx.', 'x..', 'xxx']]

function drawFall(p: Painter, f: Frame, map: [number, number][], y0: number, y1: number, stretch: number) {
  map.forEach(([x, off], i) => {
    const edge = i === 0 || i === map.length - 1
    for (let y = y0; y < y1; y++) p.px(x, y, shift(edge ? LAVA : FALLS, Math.floor(y / stretch + noise2(x * 0.45, y * 0.09, 60) * 7 + off / 6), f, 1))
  })
}

const man = [
  '...kkk.....',
  '..kkkkr....',
  '..kkkkr....',
  '...kkk.....',
  '..kkkkkr...',
  '.kkkkkkkr.k',
  '.kkkkkkkkkk',
  '.kkkkkkkr.k',
  '.kkkkkkkr.k',
  'kkkkkkkkr.k',
  'kkkkkkkkr.k',
  'kkkkkkkkr.k',
  'kkkkkkkk..k',
  '..kk.kk...k',
]

export default {
  title: 'The gate under the lava',
  w: W,
  h: H,
  fps: 10,
  loop: 96,
  palettes,
  layers: [
    {
      name: 'Back wall',
      note: 'Static. Flat, dark basalt so that the glowing indexes have something to glow against.',
      draw: (p, { c }) => {
        p.rect(0, 0, W, H, c.wall0)
        basalt(p, 0, W, () => -6, () => 70, [c.wall0, c.wall1, c.wall2], FALL, 100, 5, 10)
        glow(p, FALL, 40, 40, c.haze, 0.4, 0.8)
        glow(p, FALL, 54, 26, c.hot1, 0.5)
      },
    },
    {
      name: 'Sparks',
      note: 'Dotted tracks with 16 slots. One slot is bright, the others are left unpainted.',
      draw: (p, f) => {
        for (let i = 0; i < 26; i++) {
          const x0 = 14 + hash(i, 31) * 74
          const off = Math.floor(hash(i, 32) * SPARK)
          for (let k = 0; k < SPARK * 2; k++) {
            if ((k + off - Math.floor(f.t / 2) + 960) % SPARK) continue
            p.px(x0 + Math.sin(k * 0.32 + i) * 3.5 + k * 0.25, 58 - k * 1.7, k < 12 ? f.c.hot4 : k < 22 ? f.c.hot3 : f.c.hot2)
          }
        }
      },
    },
    {
      name: 'Lava falls',
      note: 'Block A, 8 slots, one step per tick. Strands share the ramp but start on different slots.',
      draw: (p, f) => {
        drawFall(p, f, farFall, 0, LAKE, 1)
        drawFall(p, f, thinFall, 0, LAKE + 1, 1)
        drawFall(p, f, bigFall, 0, LAKE + 2, 3)
      },
    },
    {
      name: 'Lava lake',
      note: 'Block B, 8 slots, one step every 3 ticks. Bands spread from the fall and widen toward you.',
      draw: (p, f) => {
        for (let y = LAKE; y < H; y++) for (let x = 0; x < W; x++) p.px(x, y, shift(LAVA, lake[y * W + x], f, 3))
        // foam where the fall lands, on the fast block
        for (let y = LAKE - 3; y < LAKE + 4; y++)
          for (let x = FALL - 14; x < FALL + 15; x++) {
            const d = Math.hypot((x - FALL) / 14, (y - LAKE) / 3.6)
            if (d < 0.75 + noise(x * 0.6, 5) * 0.3) p.px(x, y, shift(FALLS, Math.floor(d * 7 + noise(x * 0.5, 6) * 4), f, 1))
          }
      },
    },
    {
      name: 'Rocks and ledge',
      note: 'Static. Every edge that faces the lava carries a warm rim; nothing about it moves.',
      draw: (p, { c }) => {
        basalt(p, 24, 35, () => -8, (x) => 20 + (x - 24) * 0.6, [c.rock0, c.rock1, c.rim], FALL, 210, 4, 6)
        basalt(p, 54, 66, () => -8, (x) => 30 - (x - 54) * 0.9, [c.rock0, c.rock1, c.rim], FALL, 211, 4, 6)
        for (const [x, y, w] of [[73, 66, 5], [20, 68, 6]]) {
          basalt(p, x - w, x + w - 4, () => y - 5, () => y + 1, [c.rock0, c.rock1, c.rim], FALL, 230 + x, 3, 5)
          p.rect(x - w, y + 3, w * 2 + 2, 1, c.hot0)
        }
        // the ledge
        basalt(p, 87, W, () => 57, (x) => 73 + (x - 87) * 0.12, [c.rock0, c.rock1, c.rock2], FALL, 250, 5, 8)
        p.rect(86, 53, W - 86, 3, c.stone1)
        p.rect(86, 53, W - 86, 1, c.stone2)
        p.rect(86, 56, W - 86, 1, c.ink)
        p.rect(86, 53, 1, 3, c.rimHot)
        for (let i = 0; i < 3; i++) p.rect(GATE.x - 16 + i * 3, 52 - i, 33 - i * 6, 1, i === 2 ? c.stone3 : c.stone2)
      },
    },
    {
      name: 'Gate',
      note: 'Carved stone ring and two pillars. The plain faces are where the runes will sit.',
      draw: (p, { c }) => {
        const { x, y, r } = GATE
        for (const s of [-1, 1]) {
          const px = x + s * 25 - 4
          p.rect(px, 17, 9, 36, c.stone1)
          p.rect(px, 17, 2, 36, c.stone2)
          p.rect(px + 7, 17, 2, 36, c.stone0)
          p.rect(px - 1, 14, 11, 3, c.stone2)
          p.rect(px - 1, 14, 11, 1, c.stone3)
          p.rect(px - 1, 50, 11, 3, c.stone1)
          p.rect(px - 1, 50, 11, 1, c.stone2)
          p.rect(px + 1, 11, 7, 3, c.stone1)
        }
        for (let b = -r - 6; b <= r + 6; b++)
          for (let a = -r - 6; a <= r + 6; a++) {
            const d = Math.hypot(a, b)
            if (d > r + 5.6 || y + b > 52) continue
            const l = (-a - b) / (d + 0.1) // lit from the upper left
            let col = c.stone1
            if (d > r + 4.6) col = l > 0.5 ? c.stone3 : l > -0.5 ? c.stone2 : c.stone0
            else if (d < r + 0.8) col = l > 0.4 ? c.stone0 : l > -0.7 ? c.stone1 : c.stone2
            p.px(x + a, y + b, col)
          }
        p.disc(x, y, r, c.ink)
      },
    },
    {
      name: 'Portal',
      note: 'Block C, 12 slots, one step every 2 ticks. The map is a spiral, so shifting the ramp makes it turn.',
      draw: (p, f) => {
        const { x, y, r } = GATE
        for (let b = -r; b <= r; b++)
          for (let a = -r; a <= r; a++) {
            const d = Math.hypot(a, b)
            if (d > r - 0.5) continue
            const s = (Math.atan2(b, a) / (Math.PI * 2)) * 24 - 9 * Math.log(1 + d * 0.9)
            p.px(x + a, y + b, d < 2.2 ? f.c.rune4 : shift(SWIRL, Math.floor(240 - s) % 12, f, 2))
          }
      },
    },
    {
      name: 'Runes',
      note: 'Block D, 12 slots, one step every 4 ticks: one light runs around the ring, up the pillars and along the floor.',
      draw: (p, f) => {
        const { x, y, r } = GATE
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2 - Math.PI / 2 + Math.PI / 12
          if (Math.sin(a) > 0.9) continue // hidden behind the steps
          p.sprite(glyphs[i % 6], { x: shift(RUNES, i, f, 4) }, x + Math.cos(a) * (r + 2.9) - 1, y + Math.sin(a) * (r + 2.9) - 1)
        }
        for (const s of [-1, 1]) for (let i = 0; i < 6; i++) p.sprite(glyphs[(i + 2) % 6], { x: shift(RUNES, 11 - i, f, 4) }, x + s * 25 - 1, 20 + i * 5)
        for (let i = 0; i < 12; i++) p.rect(88 + i * 6, 54, 3, 1, shift(RUNES, i, f, 4))
      },
    },
    {
      name: 'Traveler',
      note: 'Completely still, and the darkest shape on the brightest one: the focal point.',
      draw: (p, { c }) => {
        p.sprite(man, { k: c.ink, r: c.rune3 }, GATE.x - 6, 37)
        p.px(GATE.x + 4, 41, c.rune4)
      },
    },
    {
      name: 'Foreground',
      note: 'Near-black columns frame the view, with a one-pixel hot edge toward the lake.',
      draw: (p, { c }) => {
        basalt(p, -2, 8, (x) => 26 + x * 2.4, () => H + 4, [c.ink, c.ink, c.rim], 60, 300, 5, 7)
        basalt(p, 12, 38, (x) => 80 + (x - 14) * 0.3, () => H + 4, [c.ink, c.ink, c.rim], 70, 310, 5, 7)
        basalt(p, 112, W, (x) => 88 - (x - 112) * 0.42, () => H + 4, [c.ink, c.ink, c.rim], 60, 320, 5, 8)
        basalt(p, 0, 22, () => -8, (x) => 13 - x * 0.45, [c.ink, c.ink, c.rock1], 60, 330, 4, 6)
        basalt(p, 70, W, () => -9, (x) => 1 + Math.abs(x - 108) * 0.17, [c.ink, c.ink, c.rock1], FALL, 340, 4, 7)
      },
    },
  ],
} satisfies SceneDef
