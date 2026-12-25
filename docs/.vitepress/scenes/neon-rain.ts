// A rainy side street at night: one warm food stall between cold neon signs, all of it doubled by the wet ground.
import { clamp, cycle, hash, hex, mix, snap, timeline, wave, type Frame, type Painter, type Pal, type SceneDef } from './_painter.ts'
import { colors, noise2, tint } from './_sceneries.ts'

const W = 160
const H = 90
const CURB = 63

const palettes: Record<string, Pal> = {
  Neon: {
    sky0: '#120f2a', sky1: '#1f1a44', sky2: '#3a2660', sky3: '#6a3478',
    t0: '#2a2150', t1: '#1e1a40', t2: '#171432', winF: '#8a5a94', winC: '#5a7ac0',
    b0: '#0d0c1e', b1: '#17162e', b2: '#25233f', b3: '#3a3858', b4: '#5a587c',
    pink: '#ff4f9a', pinkD: '#a02a70', cyan: '#4fe6e0', cyanD: '#1f7f98', vio: '#8f5ae8',
    lamp: '#ffd98a', lampM: '#ff9f4a', lampD: '#c4502f', lampS: '#6e2a2c', cloth: '#d8383f', clothL: '#ffe6bc',
    st0: '#0f0e22', st1: '#1b1a36', st2: '#2c2b50', drop: '#7f8fc4', dropL: '#d6e4ff', steam: '#c49a94', ink: '#07060f', skin: '#d8885a',
  },
  'Sodium night': {
    sky0: '#141420', sky1: '#24222c', sky2: '#403430', sky3: '#6a4c34',
    t0: '#2f2a2e', t1: '#232128', t2: '#1a1a22', winF: '#a07848', winC: '#6a7a80',
    b0: '#0e0e16', b1: '#1a1a22', b2: '#2a282e', b3: '#433e40', b4: '#6a605a',
    pink: '#ff7a3a', pinkD: '#94401f', cyan: '#f4e08a', cyanD: '#8f7a3f', vio: '#b0603a',
    lamp: '#ffe6a4', lampM: '#ffae4e', lampD: '#b8582c', lampS: '#64302a', cloth: '#a8403a', clothL: '#ffe6bc',
    st0: '#111118', st1: '#1f1e26', st2: '#34302f', drop: '#94897c', dropL: '#f0e4cc', steam: '#b89a84', ink: '#08080d', skin: '#d8885a',
  },
  'Green district': {
    sky0: '#0a1620', sky1: '#10262f', sky2: '#1a4044', sky3: '#2f6a5c',
    t0: '#173438', t1: '#11282e', t2: '#0d1e26', winF: '#5a9a70', winC: '#4a8f9c',
    b0: '#070f16', b1: '#0e1c24', b2: '#1a2e36', b3: '#2d4a50', b4: '#4f7474',
    pink: '#7dff8a', pinkD: '#2a8a54', cyan: '#5ad0ff', cyanD: '#1f6a94', vio: '#38b0a0',
    lamp: '#ffd98a', lampM: '#ff9f4a', lampD: '#c4502f', lampS: '#5e2f2c', cloth: '#d8383f', clothL: '#ffe6bc',
    st0: '#081218', st1: '#10222a', st2: '#1d3c40', drop: '#6fa4a4', dropL: '#d4fff0', steam: '#b0a48c', ink: '#04090d', skin: '#d8885a',
  },
}

// Signs on their own beat: long on, two quick drops, on again.
const flick = (f: Frame, i: number) => timeline(f.t + i * 41, [[1, 78], [0, 2], [1, 3], [0, 3], [1, 34]] as [number, number][])

/** Colored light on whatever is already painted, in two flat steps instead of a smooth blur. */
function glow(p: Painter, f: Frame, cx: number, cy: number, rx: number, ry: number, c: string, k: number, warm = false) {
  const pal = colors(f.c, 'drop', 'dropL', 'steam', 'skin', 'clothL', 'lamp', 'cloth', ...(warm ? ['pinkD'] : ['lampS', 'lampD', 'lampM']))
  for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
    const d = Math.hypot((x - cx) / rx, (y - cy) / ry) + (noise2(x * 0.3, y * 0.3, 4) - 0.5) * 0.16
    if (d < 1) tint(p, x, y, c, d < 0.55 ? k : k * 0.5, pal)
  }
}

// invented letters: they only have to feel like writing
const glyphs = [
  ['x.xxx', 'x...x', 'xxxxx', '..x..', 'xxxxx'], ['.xxx.', '..x..', 'xxxxx', '.x.x.', 'x...x'], ['xxxxx', 'x.x.x', 'xxxxx', '..x..', '.xxx.'],
  ['..x..', 'xxxxx', '.x.x.', '.xxx.', 'x...x'], ['xx.xx', '.x.x.', 'xxxxx', 'x...x', 'x.xxx'],
]
const koi = [
  '.........................',
  '............xxxx.........',
  'xx.......xxxx..xxxx......',
  'x.xx...xxx........xxx....',
  'x...xxxx...x..x.....xxx..',
  '.x...x....x..x....o...xx.',
  '.x........x..x.........xx',
  'x...xxxx...x..x.......xx.',
  'x.xx...xxx........xxxxx..',
  'xx.......xxxx..xxxx......',
  '...........xxxxx.........',
  '...........x..x..........',
]

const walker = [
  ['....uuuuuuu....', '..uuuuuUuuuuu..', '.uuuuuuUuuuuuu.', 'uuuuuuUUUuuuuuu', 'u..u...h...u..u', '.......h.......', '.....kkh.......', '....kkkk.......', '....ksss.......', '.....kk........', '....cccck......', '...ccccckh.....', '...cccccc......', '...ccccc.......', '...ccccc.......', '...ccccc.......', '....cccc.......', '....kkkk.......', '....kkkk.......', '...kk.kk.......', '...kk..kk......', '..kk....kk.....', '..k.....kk.....'],
  ['....uuuuuuu....', '..uuuuuUuuuuu..', '.uuuuuuUuuuuuu.', 'uuuuuuUUUuuuuuu', 'u..u...h...u..u', '.......h.......', '.....kkh.......', '....kkkk.......', '....ksss.......', '.....kk........', '....cccck......', '...ccccckh.....', '...cccccc......', '...ccccc.......', '...ccccc.......', '...ccccc.......', '....cccc.......', '....kkkk.......', '....kkkk.......', '....kkkk.......', '....kkkk.......', '...kk.kk.......', '......kk.......'],
]

export default {
  title: 'Noodle stall in the rain',
  w: W,
  h: H,
  fps: 12,
  loop: 240,
  palettes,
  layers: [
    {
      name: 'Sky',
      note: 'A city sky is lightest at the bottom: the clouds glow from the streets below.',
      draw: (p, { c }) => {
        const cols = [c.sky0, c.sky1, c.sky2, c.sky3]
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
          const v = y + (noise2(x * 0.05, y * 0.13, 2) - 0.5) * 17
          p.px(x, y, cols[v < 9 ? 0 : v < 23 ? 1 : v < 41 ? 2 : 3])
        }
      },
    },
    {
      name: 'Skyline',
      note: 'Three planes. Windows sit on a strict grid; which ones are lit is irregular.',
      draw: (p, f) => {
        const { c } = f
        const tower = (x: number, y: number, w: number, col: string, gx: number, gy: number, seed: number, win: number) => {
          p.rect(x, y, w, H - y, col)
          for (let j = 0; y + 3 + j * gy < 62; j++) for (let i = 0; i * gx < w - 3; i++) {
            const k = seed * 97 + j * 13 + i
            const floorLit = hash(seed * 31 + j, 6) > 0.72 // offices light whole floors
            const on = floorLit || hash(k, 7) > 1 - win
            if (on && wave(f, 1, hash(k, 8)) > -0.97) p.rect(x + 2 + i * gx, y + 3 + j * gy, gx > 3 ? 2 : 1, 1, hash(k, 9) > 0.6 ? c.winC : c.winF)
          }
        }
        tower(62, 17, 11, c.t0, 2, 3, 1, 0.26)
        tower(86, 9, 13, c.t0, 3, 3, 2, 0.22)
        tower(100, 22, 10, c.t0, 2, 3, 3, 0.2)
        p.rect(92, 1, 1, 8, c.t0)
        if (cycle(f, 6) < 0.3) p.px(92, 0, c.pink)
        tower(70, 27, 14, c.t1, 3, 4, 4, 0.3)
        tower(94, 33, 14, c.t1, 4, 4, 5, 0.3)
        tower(60, 38, 9, c.t2, 3, 4, 6, 0.3)
        p.rect(76, 22, 4, 5, c.t1)
        tower(82, 45, 13, c.t2, 4, 5, 7, 0.34)
      },
    },
    {
      name: 'Left building',
      note: 'Old brick: pipes, a balcony, one lit window. Mostly dark, so the signs can work.',
      draw: (p, f) => {
        const { c } = f
        p.rect(0, 0, 62, CURB, c.b1)
        for (let y = 0; y < 40; y += 3) for (let i = 0; i < 9; i++) if (hash(y * 9 + i, 11) > 0.62) p.rect(i * 7 + (y % 2) * 3, y, 4, 1, c.b2)
        p.rect(59, 0, 3, CURB, c.b2)
        p.rect(61, 0, 1, CURB, c.b3)
        for (const [x, y, lit] of [[6, 4, 0], [23, 4, 1], [40, 4, 0], [6, 21, 0], [23, 21, 0]] as [number, number, number][]) {
          p.rect(x, y, 11, 11, c.b3)
          p.rect(x + 1, y + 1, 9, 9, lit ? c.lampM : c.b0)
          if (lit) {
            p.rect(x + 1, y + 1, 9, 3, c.lamp)
            p.sprite(['..kk...', '..kk...', '.kkkk..', 'kkkkkk.'], { k: c.lampS }, x + 2, y + 6) // someone at the window
          } else for (let k = 0; k < 4; k++) p.px(x + 2 + k, y + 7 - k, c.b2)
          p.rect(x + 5, y + 1, 1, 9, c.b3)
          p.rect(x - 1, y + 11, 13, 1, c.b4)
        }
        p.rect(36, 0, 2, 40, c.b2)
        p.rect(36, 0, 1, 40, c.b3)
        for (const y of [8, 22, 34]) p.rect(35, y, 4, 1, c.b4)
        p.rect(4, 33, 16, 1, c.b4) // balcony
        for (let x = 4; x < 20; x += 2) p.rect(x, 28, 1, 5, c.b3)
        p.rect(4, 28, 16, 1, c.b4)
        p.sprite(['bbbbbbbb', 'b.oo..kb', 'boooo.kb', 'b.oo..kb', 'bbbbbbbb'], { b: c.b3, o: c.b0, k: c.b1 }, 24, 34) // air conditioner
      },
    },
    {
      name: 'Right building',
      note: 'Concrete and glass: bigger, simpler shapes and one cold shop window.',
      draw: (p, f) => {
        const { c } = f
        p.rect(108, 0, 52, CURB, c.b1)
        p.rect(108, 0, 3, CURB, c.b2)
        p.rect(108, 0, 1, CURB, c.b3)
        p.rect(108, 37, 52, 3, c.b2)
        p.rect(108, 37, 52, 1, c.b4)
        for (let i = 0; i < 4; i++) for (const y of [2, 9]) {
          p.rect(115 + i * 11, y, 8, 4, c.b0)
          p.rect(115 + i * 11, y + 4, 8, 1, c.b2)
        }
        p.rect(115, 43, 26, 20, c.cyanD) // shop window
        p.rect(116, 44, 24, 9, c.cyan)
        for (let i = 0; i < 6; i++) p.rect(117 + i * 4, 47 + (i % 2), 2, 6 - (i % 2), i % 3 ? c.b3 : c.vio)
        p.rect(115, 53, 26, 1, c.b2)
        for (let i = 0; i < 7; i++) p.rect(117 + i * 3.4, 57, 2, 5, i % 2 ? c.b2 : c.b1)
        p.rect(127, 43, 1, 20, c.b2)
        p.rect(114, 42, 28, 1, c.b4)
        for (const x of [146, 153]) { // vending machines
          const on = x === 146 || flick(f, 5)
          p.rect(x, 47, 6, 16, x === 146 ? c.cloth : c.b3)
          p.rect(x + 1, 48, 4, 8, on ? c.dropL : c.b0)
          for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) p.px(x + 1 + i * 2, 49 + j * 3, [c.pink, c.cyanD, c.lampM][(i + j) % 3])
          p.rect(x + 1, 59, 4, 2, c.b0)
        }
      },
    },
    {
      name: 'Neon signs',
      note: 'White-hot is not needed: a clean bright line plus two flat steps of glow reads as light.',
      draw: (p, f) => {
        const { c } = f
        // the big fish
        const on = flick(f, 0)
        p.rect(117, 15, 33, 18, c.b0)
        p.frame(117, 15, 33, 18, c.b2)
        if (on) glow(p, f, 133, 24, 30, 19, c.pinkD, 0.55)
        p.sprite(koi, { x: on ? c.pink : c.pinkD, o: on ? c.clothL : c.pinkD }, 121, 17)
        for (let i = 0; i < 3; i++) { // chasing waves under the fish
          const lit = Math.floor(f.t / 5) % 3 === i
          p.sprite(['.xx....xx.', 'x..xxxx..x'], { x: lit ? c.cyan : c.cyanD }, 119 + i * 10, 30)
        }
        // vertical letter sign
        const on2 = flick(f, 2)
        p.rect(48, 1, 9, 36, c.b0)
        if (on2) glow(p, f, 52, 19, 17, 26, c.cyanD, 0.5)
        p.frame(48, 1, 9, 36, on2 ? c.cyan : c.cyanD)
        glyphs.forEach((g, i) => p.sprite(g, { x: on2 ? c.cyan : c.cyanD }, 50, 4 + i * 6.6))
        // small far signs
        p.rect(96, 40, 3, 13, flick(f, 1) ? c.vio : c.t2)
        p.rect(74, 43, 6, 3, flick(f, 3) ? c.pinkD : c.t2)
        p.rect(66, 50, 2, 8, c.lampD)
      },
    },
    {
      name: 'Cables',
      note: 'Hanging curves tie both sides together and give the sky a scale.',
      draw: (p, { c }) => {
        for (const [x0, y0, x1, y1, sag] of [[61, 8, 109, 5, 6], [61, 13, 109, 16, 8], [61, 24, 109, 21, 5]])
          for (let x = x0; x <= x1; x++) {
            const u = (x - x0) / (x1 - x0)
            p.px(x, y0 + (y1 - y0) * u + Math.sin(u * Math.PI) * sag, c.b0)
          }
      },
    },
    {
      name: 'Noodle stall',
      note: 'The focal point: the largest warm area. Everything around it is blue or violet.',
      draw: (p, f) => {
        const { c } = f
        glow(p, f, 31, 53, 41, 22, c.lampD, 0.42, true)
        p.rect(9, 44, 44, 13, c.lampM)
        p.rect(9, 44, 44, 5, c.lamp)
        p.rect(9, 47, 44, 1, c.lampD) // shelf
        for (let i = 0; i < 12; i++) p.rect(11 + i * 3.6, 45 - (i % 3 === 0 ? 0 : -1), 2, i % 3 === 0 ? 2 : 1, i % 4 ? c.lampD : c.cloth)
        const stir = Math.round(wave(f, 10))
        p.sprite(['..www..', '.wwwww.', '..sss..', '..sss..', '.wwwww.', 'wwwwwww', 'wwwwwww', 'wwwwwww'], { w: c.clothL, s: c.skin }, 33, 48) // the cook
        p.line(39, 54, 43 + stir, 54, c.skin)
        p.rect(42, 54, 8, 3, c.b3) // pot
        p.rect(42, 54, 8, 1, c.b4)
        p.rect(7, 57, 48, 1, c.clothL) // counter
        p.rect(8, 58, 46, 5, c.lampS)
        for (let x = 9; x < 54; x += 6) p.rect(x, 58, 1, 5, c.lampD)
        for (let x = 4; x < 58; x++) { // awning with scalloped edge
          const s = Math.floor((x - 4) / 6) % 2
          const drop = 43 + ([0, 1, 2, 2, 1, 0][(x - 4) % 6] ? 1 : 0)
          for (let y = 38; y <= drop; y++) if (x > 6 - (y - 38) && x < 55 + (y - 38)) p.px(x, y, y === 38 ? c.b4 : s ? c.clothL : c.cloth)
        }
        for (const [x, ph] of [[7, 0], [30, 0.3], [54, 0.6]]) { // paper lanterns swing a little
          const o = Math.round(wave(f, 4, ph) * 0.8)
          p.px(x, 45, c.ink)
          p.sprite(['.kk.', 'cLLc', 'cLLc', 'cLLc', '.kk.'], { k: c.ink, c: c.cloth, L: c.lampM }, x - 1.5 + o, 46)
        }
        // two guests on stools, dark against the light
        const guest = ['..hhh..', '.hhhhh.', '.hhhhh.', '..hhs..', '.ccccc.', 'cccccCl', 'cccccCl', 'cccccCl', '.cccCC.', '.kkkkk.', '...k...', '..kkk..']
        const nod = timeline(f.t, [[0, 40], [1, 6], [0, 26], [1, 6], [0, 42]] as [number, number][])
        p.sprite(guest.slice(4), { c: c.cyanD, C: c.b2, l: c.lamp, k: c.ink }, 13, 55)
        p.sprite(guest.slice(0, 4), { h: c.ink, s: c.skin }, 13, 51 + nod)
        p.sprite(guest, { c: c.pinkD, C: c.lampS, l: c.lamp, k: c.ink, h: c.lampS, s: c.skin }, 23, 51)
        for (let i = 0; i < 6; i++) { // steam
          const u = cycle(f, 5, i / 6)
          const r = 0.8 + u * 2.2
          p.dither(46 + Math.sin(u * 6 + i) * 1.6 + u * 5 - r, 52 - u * 21 - r, r * 2 + 1, r * 2, c.steam, (1 - u) * 0.75)
        }
      },
    },
    {
      name: 'Wet street',
      note: 'The upper picture mirrored, squashed and torn into rows. Bright signs also pull long streaks toward us.',
      draw: (p, f) => {
        const { c } = f
        const s = p.snapshot()
        const pal = colors(c, 'drop', 'dropL', 'steam', 'skin', 'clothL')
        const base = hex(c.st0)
        p.rect(0, CURB, W, 2, c.b3)
        p.rect(0, CURB + 1, W, 1, c.b0)
        for (let y = CURB + 2; y < H; y++) {
          const d = y - CURB - 2
          for (let x = 0; x < W; x++) {
            const puddle = noise2(x * 0.045, y * 0.16, 21) // smooth water or rough asphalt
            const pull = Math.round(Math.sin(y * 1.7 + (f.t / f.loop) * Math.PI * 2 * 8) * (0.5 + d * 0.05) + (hash(y, 22) - 0.5) * 2)
            const src = s.get(clamp(x + pull, 0, W - 1), CURB - 1 - d * 1.75)
            const lum = src < 0 ? 0 : ((src >> 16) * 0.35 + ((src >> 8) & 255) * 0.5 + (src & 255) * 0.15) / 255
            const keep = clamp((lum - 0.1) * 1.9) * (puddle > 0.44 ? 0.95 : 0.55) * (1 - d * 0.012)
            const ground = puddle > 0.44 ? base : hex(noise2(x * 0.35, y * 0.8, 23) > 0.56 ? c.st2 : c.st1)
            p.px(x, y, snap(mix(ground, src < 0 ? base : src, keep), pal))
          }
        }
        // every light also pulls a long broken streak toward us
        const lights: [number, number, string, number][] = [
          [52, 5, flick(f, 2) ? c.cyan : c.cyanD, 26], [133, 9, flick(f, 0) ? c.pink : c.pinkD, 25], [122, 6, c.cyanD, 19], [134, 5, c.cyanD, 17],
          [97, 3, flick(f, 1) ? c.vio : c.t2, 22], [149, 4, c.cloth, 20], [76, 4, c.pinkD, 15], [30, 5, c.lamp, 23], [15, 4, c.lampM, 19], [46, 4, c.lampM, 20], [66, 2, c.lampD, 14],
        ]
        for (const [lx, w, col, len] of lights) for (let k = 1; k < len; k++) {
          const y = CURB + 2 + k
          const n = noise2(lx, k * 0.55 - Math.sin((f.t / f.loop) * Math.PI * 2 * 4 + k * 0.3) * 0.5, 27)
          if (n < 0.3 + (k / len) * 0.32) continue
          const half = (w / 2) * (0.35 + n * 0.75)
          p.rect(lx - half + Math.sin((f.t / f.loop) * Math.PI * 2 * 6 + k * 0.9) * 1.2, y, half * 2, 1, col)
        }
      },
    },
    {
      name: 'Ripples',
      note: 'Three frames each: a dot, a small ring, a wide broken ring. Never two in step.',
      draw: (p, f) => {
        for (let i = 0; i < 30; i++) {
          const k = Math.floor(cycle(f, 10, hash(i, 31)) * 24)
          const cell = Math.floor((f.t / f.loop) * 10 + hash(i, 31)) % 10
          if (k > 5) continue
          const y = 67 + hash(i + cell * 50, 33) * 22
          const x = hash(i + cell * 50, 32) * W
          const r = 1 + Math.floor(k / 2) * (0.8 + (y - 64) * 0.05)
          if (k < 2) p.rect(x, y - 1, 1, 2, f.c.dropL)
          else {
            p.rect(x - r, y, 1, 1, f.c.drop)
            p.rect(x + r, y, 1, 1, f.c.drop)
            p.rect(x - r + 1, y + 1, r * 2 - 1, 1, f.c.drop)
            if (k < 4) p.rect(x - r + 1, y - 1, r * 2 - 1, 1, f.c.drop)
          }
        }
      },
    },
    {
      name: 'Walker',
      note: 'Two step drawings, five ticks each, with a one-pixel rise. The red umbrella crosses the cold side.',
      draw: (p, f) => {
        const { c } = f
        const k = Math.floor(f.t / 5) % 2
        const x = 184 - cycle(f, 1, 0.42) * 214
        const y = 53 - k
        const cols = { u: c.cloth, U: c.lampM, h: c.b4, k: c.ink, s: c.skin, c: c.b4 }
        const rows = walker[k]
        for (let j = 0; j < 12; j++) { // reflection: every second row
          const row = rows[rows.length - 1 - j * 2]
          if (row && j % 3 !== 2) for (let i = 0; i < row.length; i++) if (row[i] !== '.') p.px(x + 14 - i + Math.round(wave(f, 8, j * 0.2)), 77 + j, row[i] === 'u' ? c.lampS : c.st0)
        }
        p.sprite(rows, cols, x, y, { flipX: true })
      },
    },
    {
      name: 'Rain',
      note: 'Two depths: short dim streaks far away, long bright ones near us. All at one angle.',
      draw: (p, f) => {
        for (let i = 0; i < 90; i++) {
          const near = i % 4 === 0
          const u = cycle(f, near ? 15 : 10, hash(i, 41))
          const len = near ? 7 : 3
          const y = u * (H + 20) - 10
          const x = hash(i, 42) * (W + 30) - y * 0.18
          for (let k = 0; k < len; k++) if (near || y + k < 74) p.px(x - k * 0.18, y + k, near && k > 3 ? f.c.dropL : near ? f.c.drop : f.c.b4)
        }
      },
    },
    {
      name: 'Dark frame',
      note: 'A post and an awning edge in black. They put the viewer under a roof, out of the rain.',
      draw: (p, f) => {
        const { c } = f
        p.rect(0, 0, W, 3, c.ink)
        for (let x = 0; x < W; x++) if (x % 9 < 7) p.px(x, 3, c.ink)
        p.rect(153, 0, 7, H, c.ink)
        p.rect(152, 0, 1, H, c.b2)
        p.rect(149, 82, 11, 8, c.ink)
        for (let i = 0; i < 6; i++) { // drips from the roof edge gather, then drop
          const x = 12 + i * 23 + hash(i, 51) * 9
          const u = cycle(f, 5, hash(i, 52))
          if (u < 0.6) p.rect(x, 3, 1, u > 0.35 ? 2 : 1, c.drop)
          else p.rect(x, 5 + ((u - 0.6) / 0.4) ** 2 * 86, 1, 3, c.dropL)
        }
      },
    },
  ],
} satisfies SceneDef
