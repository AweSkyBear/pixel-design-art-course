// A small library on a snowy night: warm firelight against a cold window, a cat between the two.
import { clamp, cycle, hash, noise, timeline, wave, type Frame, type Painter, type Pal, type SceneDef } from './_painter.ts'
import { colors, noise2, tint } from './_sceneries.ts'

const W = 160
const H = 90
const FLOOR = 65
const FX = 40 // center of the fire
const FY = 58

const palettes: Record<string, Pal> = {
  'Snowy night': {
    wall0: '#2a1f33', wall1: '#3d2a3a', wall2: '#573a40', wood0: '#1f1526', wood1: '#38222c', wood2: '#5c3730', wood3: '#8a5638', wood4: '#c08048',
    st0: '#2c2636', st1: '#4a4050', st2: '#6f6066', st3: '#9f8a80', fl0: '#2e1c28', fl1: '#4a2c2e', fl2: '#6b4134',
    rug: '#7c2f3a', rugD: '#4c2030', rugL: '#c8683c', book1: '#8f3a3a', book2: '#3f5a5c', book3: '#b08040', book4: '#4a3a62', book5: '#5f7048', page: '#e0c49a',
    sky0: '#14234a', sky1: '#24407a', sky2: '#4a74a8', snow: '#e4f0fa', snowD: '#8ab0d0', hill: '#1b3058',
    fire0: '#a8342a', fire1: '#e8652c', fire2: '#ffa63c', fire3: '#ffe27a', fire4: '#fffbe0', dark: '#120d1e', warm: '#ff9a48', cloth: '#3f6470', clothL: '#6f9a94', clothD: '#26404e',
    cat: '#1a1220', catL: '#6a86b0',
  },
  'Blue morning': {
    wall0: '#4a5068', wall1: '#646a80', wall2: '#828698', wood0: '#322c3c', wood1: '#4c4048', wood2: '#6c5650', wood3: '#94745c', wood4: '#c4a078',
    st0: '#474a5c', st1: '#666a7a', st2: '#8a8c96', st3: '#b8b6b4', fl0: '#483c48', fl1: '#665450', fl2: '#8a7060',
    rug: '#8a4a52', rugD: '#5c3644', rugL: '#c8845c', book1: '#94504c', book2: '#53787a', book3: '#bc9458', book4: '#625a80', book5: '#748860', page: '#ecdcc0',
    sky0: '#8fbce0', sky1: '#b8d8ec', sky2: '#e0eef4', snow: '#ffffff', snowD: '#c4dcea', hill: '#7f9cbc',
    fire0: '#a8483a', fire1: '#dc7440', fire2: '#f8ac54', fire3: '#ffdc8c', fire4: '#fffbe0', dark: '#2c2a3c', warm: '#f8b070', cloth: '#54808c', clothL: '#8cb4ac', clothD: '#3a5866',
    cat: '#2a2430', catL: '#a4bccc',
  },
  'Witching hour': {
    wall0: '#1c1836', wall1: '#2a2248', wall2: '#40315c', wood0: '#120e26', wood1: '#231a36', wood2: '#3c2b48', wood3: '#604660', wood4: '#927080',
    st0: '#1e1c3a', st1: '#343054', st2: '#524a70', st3: '#80749a', fl0: '#1c1532', fl1: '#2e2242', fl2: '#46355a',
    rug: '#4c2a6a', rugD: '#2e1c4a', rugL: '#8a50a4', book1: '#6a3464', book2: '#2c5470', book3: '#7a6a80', book4: '#3c3478', book5: '#3a6464', page: '#c4c0dc',
    sky0: '#101436', sky1: '#20285c', sky2: '#48508c', snow: '#e0e0ff', snowD: '#8c90c8', hill: '#181c44',
    fire0: '#1c6a5a', fire1: '#2ea874', fire2: '#6ae08c', fire3: '#c4ffa8', fire4: '#f8ffe4', dark: '#0a0818', warm: '#5ad08c', cloth: '#5a3c7a', clothL: '#8c68ac', clothD: '#382456',
    cat: '#0c0a1a', catL: '#8c90c8',
  },
}

/** Fire strength in three held steps. Uneven holds feel alive, equal ones look like a blinking sign. */
const flame = (f: Frame) => timeline(f.t, [[1, 9], [2, 5], [1, 4], [0, 3], [1, 8], [2, 3], [0, 2], [2, 6], [1, 7], [0, 4], [1, 6], [2, 3]] as [number, number][])

const uneven = Array.from({ length: W * H }, (_, i) => noise2((i % W) * 0.16, Math.floor(i / W) * 0.16, 41) - 0.5) // breaks up the edges of light and dark

function books(p: Painter, c: Pal, x0: number, y: number, w: number, h: number, salt: number) {
  p.rect(x0, y, w, h, c.wood0)
  let x = x0
  for (let i = 0; x < x0 + w - 1; i++) {
    const k = hash(i, salt)
    const bw = 1 + Math.floor(hash(i, salt + 1) * 2.4)
    const bh = h - 1 - Math.floor(hash(i, salt + 2) * 3)
    if (x + bw > x0 + w) break
    if (k > 0.93) {
      x += 2 // a gap, or a book that leans
      p.line(x - 2, y + h - 1, x, y + h - bh, c.book3)
      x += 1
      continue
    }
    const col = [c.book1, c.book2, c.book3, c.book4, c.book5, c.wood3][Math.floor(hash(i, salt + 3) * 6)]
    p.rect(x, y + h - bh, bw, bh, col)
    if (bw > 1) p.px(x, y + h - bh + 1, c.page)
    if (bw > 1) p.rect(x + bw - 1, y + h - bh, 1, bh, c.wood1)
    x += bw
  }
}

const cat = [
  [
    '..k...k.....',
    '..kk.kk.....',
    '..kkkkkl....',
    '..kkkkkl....',
    '...kkkkl....',
    '....kkkkl...',
    '...kkkkkkl..',
    '...kkkkkkkl.',
    '..kkkkkkkkl.',
    '..kkkkkkkkkl',
    '..kkkkkkkkkl',
    '..kkkkkkkkkl',
    '..kkkkkkkkk.',
  ],
  [
    '......k.....',
    '..kkkkk.....',
    '..kkkkkl....',
    '..kkkkkl....',
    '...kkkkl....',
    '....kkkkl...',
    '...kkkkkkl..',
    '...kkkkkkkl.',
    '..kkkkkkkkl.',
    '..kkkkkkkkkl',
    '..kkkkkkkkkl',
    '..kkkkkkkkkl',
    '..kkkkkkkkk.',
  ],
]
const tails = [
  ['.kk', '..k', '..k', '..k', '..k', '.kk', 'kk.'],
  ['kk.', '.kk', '..k', '..k', '..k', '..k', '..k'],
  ['.kk', '..k', '..k', '..k', '..k', '..kk', '...'].map((r) => r.slice(0, 3)),
]
const chair = [
  '.....lCCCCCCCC......',
  '....lCcccccccCd.....',
  '...lCcccccccccDd....',
  '...lcccccccccccD....',
  '...lcccCccccCccD....',
  '...lcccccccccccD....',
  '...lcccccccccccD....',
  '...lcccccccccccDd...',
  '..llcccccccccccDCCd.',
  '.lCCdcccccccccDcccD.',
  '.lccdDDDDDDDDDDcccD.',
  '.lccdCCCCCCCCCCcccD.',
  '.lccdccccccccccdccD.',
  '.lccdDDDDDDDDDDdccD.',
  '.lccccccccccccccccD.',
  '.lddddddddddddddddD.',
  '..DDDDDDDDDDDDDDDD..',
  '...w............w...',
  '...w............w...',
]

export default {
  title: 'Library by the fire',
  w: W,
  h: H,
  fps: 12,
  loop: 240,
  palettes,
  layers: [
    {
      name: 'Room',
      note: 'Walls, beams and floorboards in quiet middle values. The light comes later.',
      draw: (p, { c }) => {
        p.rect(0, 0, W, FLOOR, c.wall1)
        for (let x = 0; x < W; x += 8) p.rect(x, 0, 1, FLOOR, c.wall0) // striped wallpaper
        for (let i = 0; i < 60; i++) p.sprite(['.w.', 'w.w', '.w.'], { w: c.wall2 }, 2 + (i % 20) * 8, 10 + Math.floor(i / 20) * 18 + (i % 2) * 9)
        p.rect(0, 0, W, 6, c.wood1)
        p.rect(0, 5, W, 1, c.wood3)
        for (let x = 6; x < W; x += 36) {
          p.rect(x, 0, 7, 9, c.wood2)
          p.rect(x, 0, 1, 9, c.wood3)
          p.rect(x, 8, 7, 1, c.wood0)
        }
        p.rect(0, 48, W, 1, c.wood3)
        p.rect(0, 49, W, 16, c.wood1) // paneling
        for (let x = 3; x < W; x += 13) {
          p.frame(x, 52, 10, 10, c.wood0)
          p.rect(x, 61, 10, 1, c.wood2)
        }
        for (let y = FLOOR; y < H; y++) for (let x = 0; x < W; x++) { // boards run to a point behind the wall
          const d = y - FLOOR + 14
          const b = (x - 80) / d
          const k = Math.floor(b * 5 + 200)
          const edge = (b * 5 + 200) - k < 0.55 / (d * 0.2)
          p.px(x, y, edge ? c.fl0 : hash(k, 3) > 0.62 ? c.fl2 : c.fl1)
        }
        p.rect(0, FLOOR - 1, W, 1, c.wood2)
        p.rect(0, FLOOR, W, 1, c.fl0)
      },
    },
    {
      name: 'Window',
      note: 'The cold light source. Snow falls in three sizes at three speeds, slower when smaller.',
      draw: (p, f) => {
        const { c } = f
        const x0 = 106
        const inArch = (x: number, y: number) => x >= x0 && x < x0 + 32 && y < 49 && (y >= 25 || Math.hypot((x - x0 - 15.5) / 16, (y - 25) / 14) < 1)
        for (let y = 9; y < 51; y++) for (let x = x0 - 3; x < x0 + 35; x++) if (inArch(x, y) || inArch(x - 2, y) || inArch(x + 2, y) || inArch(x, y + 2)) p.px(x, y, c.wood3)
        for (let y = 9; y < 49; y++) for (let x = x0; x < x0 + 32; x++) {
          if (!inArch(x, y)) continue
          const hill = 40 - Math.sin((x - x0) * 0.13) * 3 - noise(x * 0.4, 5) * 1.5
          p.px(x, y, y > hill ? (y < hill + 1.2 ? c.snowD : c.hill) : y < 19 + noise(x * 0.2, 6) * 3 ? c.sky0 : y < 31 + noise(x * 0.2, 7) * 3 ? c.sky1 : c.sky2)
        }
        for (const [x, h] of [[112, 8], [117, 12], [131, 10], [135, 7]]) for (let k = 0; k < h; k++) {
          const q = Math.floor(k * 0.28 + (k % 3) * 0.5)
          p.rect(x - q, 42 - h + k, q * 2 + 1, 1, k % 3 === 0 ? c.snowD : c.sky0)
        }
        for (let i = 0; i < 44; i++) {
          const near = i % 3
          const y = 10 + ((hash(i, 11) + (f.t / f.loop) * (1 + near)) % 1) * 40
          const x = x0 + ((hash(i, 12) * 32 + wave(f, 1 + (i % 2), hash(i, 13)) * 2 + 34) % 32)
          if (!inArch(x, y)) continue
          p.px(x, y, near ? c.snow : c.snowD)
          if (near === 2 && i % 2) p.px(x + 1, y, c.snow)
        }
        p.rect(x0 + 15, 10, 2, 39, c.wood3)
        p.rect(x0 + 15, 10, 1, 39, c.wood2)
        for (const y of [24, 36]) p.rect(x0, y, 32, 1, c.wood3)
        p.rect(x0 - 3, 49, 38, 3, c.wood4) // sill
        p.rect(x0 - 3, 51, 38, 1, c.wood1)
        for (let i = 0; i < 9; i++) p.rect(x0 + i * 3.6, 47 + (hash(i, 14) > 0.5 ? 1 : 0), 4, 2, c.snow) // snow on the outer ledge
        for (const [cx, s] of [[x0 - 8, 1], [x0 + 33, -1]]) for (let y = 8; y < 60; y++) { // curtains
          const w = 7 - Math.sin(clamp((y - 8) / 34) * Math.PI) * 1.6 + (y > 46 ? 1 : 0)
          for (let k = 0; k < w; k++) p.px(s > 0 ? cx + k : cx + 6 - k, y, k === 0 || k === 3 ? c.rugD : k === 5 ? c.rugL : c.rug)
        }
        p.rect(x0 - 11, 7, 53, 1, c.wood4)
      },
    },
    {
      name: 'Bookshelves',
      note: 'Books are 1 to 3 pixels wide. Uneven heights, gaps and a leaning one break the grid.',
      draw: (p, { c }) => {
        const shelf = (x: number, w: number, rows: number, salt: number) => {
          p.rect(x, 9, w, 56, c.wood2)
          p.rect(x, 9, 1, 56, c.wood3)
          p.rect(x + w - 1, 9, 1, 56, c.wood1)
          p.rect(x - 1, 8, w + 2, 2, c.wood3)
          for (let i = 0; i < rows; i++) {
            const y = 11 + i * 9
            books(p, c, x + 2, y, w - 4, 8, salt + i * 10)
            p.rect(x + 1, y + 8, w - 2, 1, c.wood3)
          }
        }
        shelf(67, 28, 6, 20)
        shelf(0, 12, 6, 90)
        shelf(149, 11, 6, 160)
        p.sprite(['.pp.', 'pbbp', 'bbbp', '.bp.', '..w.', '.www'], { p: c.book2, b: c.snowD, w: c.wood4 }, 84, 13) // a globe instead of books
        for (let y = 12; y < 65; y++) { // ladder
          const x = 88 + (y - 12) * 0.17
          p.px(x, y, c.wood4)
          p.px(x + 7, y, c.wood4)
          p.px(x + 8, y, c.wood0)
          if (y % 6 === 0) p.rect(x + 1, y, 6, 1, c.wood4)
        }
      },
    },
    {
      name: 'Fireplace',
      note: 'Stone blocks around a black hole. The darkest shape in the room holds the brightest.',
      draw: (p, { c }) => {
        p.rect(24, 6, 32, 24, c.st1) // chimney
        p.rect(18, 30, 44, 35, c.st1)
        for (let j = 0; j < 10; j++) for (let i = -1; i < 7; i++) {
          const y = 6 + j * 6
          const bx = 18 + i * 9 + (j % 2) * 4
          for (let q = 0; q < 8; q++) for (let r = 0; r < 5; r++) {
            const x = bx + q
            const inside = y + r < 30 ? x >= 24 && x < 56 : x >= 18 && x < 62
            if (inside && y + r < 65) p.px(x, y + r, r === 0 ? c.st3 : hash(i + j * 9, 31) > 0.5 ? c.st2 : c.st1)
          }
          if (y + 5 < 65) for (let q = -1; q < 9; q++) if (y + 5 < 30 ? bx + q >= 24 && bx + q < 56 : bx + q >= 18 && bx + q < 62) p.px(bx + q, y + 5, c.st0)
        }
        for (let y = 40; y < 65; y++) for (let x = 27; x < 54; x++) if (y > 46 || Math.hypot((x - 40) / 13, (y - 47) / 7) < 1) p.px(x, y, c.dark)
        for (let x = 26; x < 55; x++) { // arch stones
          const y = 47 - Math.sqrt(Math.max(0, 1 - ((x - 40) / 14) ** 2)) * 8
          p.rect(x, y - 2, 1, 2, x % 4 ? c.st3 : c.st0)
        }
        p.rect(14, 27, 52, 3, c.wood3) // mantel
        p.rect(14, 27, 52, 1, c.wood4)
        p.rect(16, 30, 48, 1, c.wood0)
        p.rect(29, 10, 22, 14, c.wood4) // painting: the tower by the sea
        p.rect(31, 12, 18, 10, c.sky2)
        p.rect(31, 18, 18, 4, c.sky1)
        p.sprite(['....w...', '....w...', '...ww...', '..wwwww.', '.wwwwwww', 'wwwwwwww'], { w: c.wall0 }, 41, 16)
        p.disc(36, 16, 1.4, c.fire3)
        p.sprite(['.www.', 'wpppw', 'wpkpw', 'wppkw', '.www.', 'wwwww'], { w: c.wood4, p: c.page, k: c.dark }, 54, 21) // clock
        p.rect(18, 22, 2, 5, c.page) // candles
        p.rect(22, 24, 2, 3, c.page)
        p.rect(20, 63, 40, 3, c.st2)
        p.rect(20, 63, 40, 1, c.st3)
      },
    },
    {
      name: 'Rug',
      note: 'A flat ellipse. It shows where the floor is and gives the light something red to land on.',
      draw: (p, { c }) => {
        for (let y = 69; y < 86; y++) for (let x = 8; x < 104; x++) {
          const d = Math.hypot((x - 54) / 46, (y - 77) / 8)
          if (d < 1) p.px(x, y, d > 0.92 ? c.rugD : d > 0.8 ? c.rugL : d > 0.72 ? c.rugD : (Math.floor(d * 13) % 4 === 0 && (x + y) % 4 < 2) ? c.rugL : c.rug)
        }
      },
    },
    {
      name: 'Dark',
      note: 'Everything far from both lights sinks two steps toward night. This is what makes light glow.',
      draw: (p, f) => {
        const pal = colors(f.c, 'fire1', 'fire2', 'fire3', 'fire4', 'warm', 'cat', 'catL')
        const day = f.variant === 'Blue morning' ? 0.6 : 1
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
          if (x >= 106 && x < 138 && y < 49 && y > 10) continue
          const fire = Math.hypot((x - FX) / 1.35, y - FY)
          const cold = Math.hypot((x - 118) * 0.9, (y - 64) * 1.1) + 17
          const d = Math.min(fire, cold) + uneven[y * W + x] * 7
          const u = d < 30 ? 0 : d < 43 ? 0.32 : 0.56
          if (u) tint(p, x, y, f.c.dark, u * day, pal)
        }
        for (let y = 52; y < 90; y++) { // window light falls across the floor
          const x0 = 112 - (y - 62) * 0.5
          for (let x = Math.round(x0); x < x0 + 30; x++) if (y > 66 && Math.abs(x - x0 - 14.5) > 1 && Math.abs(y - 76) > 0.6) tint(p, x, y, f.c.sky2, 0.42, pal)
        }
      },
    },
    {
      name: 'Firelight',
      note: 'Three strengths, held for 2 to 9 ticks each. The edge of the glow moves by two pixels.',
      draw: (p, f) => {
        const s = flame(f)
        const pal = colors(f.c, 'fire2', 'fire3', 'fire4', 'cat', 'catL', 'snow', 'snowD', 'sky0', 'sky1', 'sky2', 'hill')
        const r = 41 + s * 2.4
        for (let y = 24; y < H; y++) for (let x = 0; x < 106; x++) {
          const d = Math.hypot((x - FX) / 1.3, (y - FY - 3) / (y > FY ? 0.85 : 1)) + uneven[(H - 1 - y) * W + x] * 6
          if (d > r || (x > 26 && x < 54 && y > 40 && y < 63)) continue
          tint(p, x, y, f.c.warm, d < r * 0.5 ? 0.42 : d < r * 0.76 ? 0.27 : 0.13, pal)
        }
      },
    },
    {
      name: 'Armchair and tea',
      note: 'Lit by hand, not tinted: teal in shadow, a warm left edge that follows the fire.',
      draw: (p, f) => {
        const { c } = f
        const s = flame(f)
        const lit = s ? c.warm : c.rugL
        for (let y = 76; y < 80; y++) for (let x = 66; x < 104; x++) if (Math.hypot((x - 86) / 19, (y - 77.5) / 2.4) < 1) p.px(x, y, c.rugD)
        p.sprite(chair, { c: c.cloth, C: c.clothL, d: c.clothD, D: c.clothD, w: c.wood3, l: lit }, 66, 58)
        p.sprite(['.rrrr..', 'rrlrrr.', 'rrlrrrr', 'rlrrrrr', 'r.rr.rr'], { r: c.rug, l: c.rugL }, 77, 65) // blanket
        p.rect(90, 66, 14, 1, c.wood4) // side table
        p.rect(91, 67, 12, 1, c.wood2)
        p.rect(96, 68, 2, 11, c.wood3)
        p.rect(97, 68, 1, 11, c.wood1)
        p.rect(93, 79, 8, 1, c.wood3)
        p.sprite(['cccc.', 'cccck', 'cccc.', '.cc..'], { c: c.page, k: c.page }, 98, 62)
        p.sprite(['bbbbbb', 'pppppp', 'gggggg'], { b: c.book1, p: c.page, g: c.book2 }, 91, 63)
      },
    },
    {
      name: 'Fire',
      note: 'Five steps from dark red to white. Tongues rise, lean and break off at the top.',
      draw: (p, f) => {
        const { c } = f
        const s = flame(f)
        const cols = [c.fire0, c.fire1, c.fire2, c.fire3, c.fire4]
        for (let q = 0; q < 5; q++) for (let x = 29; x < 52; x++) {
          const u = (x - FX) / (11.5 - q * 1.7)
          if (Math.abs(u) > 1) continue
          const tongue = 0.55 + 0.45 * Math.sin(x * 0.95 + (f.t / f.loop) * Math.PI * 2 * 26) * Math.sin(x * 0.43 - (f.t / f.loop) * Math.PI * 2 * 17 + 1)
          const hgt = (1 - u * u) ** 0.6 * (15.5 - q * 2.9 + s * 1.5) * (0.45 + tongue * 0.62)
          for (let k = 0; k < hgt; k++) p.px(x + Math.sin(k * 0.4 - (f.t / f.loop) * Math.PI * 2 * 20) * k * 0.07, 61 - k, cols[q])
        }
        for (let i = 0; i < 5; i++) { // sparks
          const u = cycle(f, 9 + i, hash(i, 51))
          if (u < 0.7) p.px(FX - 7 + hash(i, 52) * 15 + Math.sin(u * 9 + i) * 2, 52 - u * 14, u < 0.35 ? c.fire3 : c.fire1)
        }
        p.sprite(['..oo.........oo..', '.rwoowwwwwwwoowr.', 'rwwwwwwwwwwwwwwwr', '.rrdddrrddddrrr..'], { w: c.wood2, o: c.fire2, r: c.fire0, d: c.dark }, 32, 59)
        for (const [x, y, ph] of [[18, 21, 0], [22, 23, 0.4]]) {
          const on = wave(f, 13, ph) > -0.5
          p.rect(x, y - (on ? 2 : 1), 1, on ? 3 : 2, c.fire2)
          p.px(x, y, c.fire4)
        }
      },
    },
    {
      name: 'Cat',
      note: 'Black shape on the cold window with one blue edge. The tail swings slowly, the ear flicks once.',
      draw: (p, f) => {
        const { c } = f
        const ear = timeline(f.t, [[0, 104], [1, 3], [0, 5], [1, 3], [0, 125]] as [number, number][])
        const tail = timeline(f.t, [[0, 18], [2, 5], [1, 16], [2, 5], [0, 36]] as [number, number][])
        p.sprite(tails[tail], { k: c.cat }, 124, 49)
        p.sprite(cat[ear], { k: c.cat, l: c.catL }, 115, 36)
      },
    },
    {
      name: 'Tea and dust',
      note: 'Steam from the cup and a few warm motes: the smallest movements, on the longest paths.',
      draw: (p, f) => {
        const { c } = f
        for (let i = 0; i < 8; i++) {
          const u = cycle(f, 4, i / 8)
          if (u < 0.85) p.px(100 + Math.sin(u * 8 + (f.t / f.loop) * Math.PI * 4) * (0.6 + u * 1.6), 61 - u * 11, u < 0.5 ? c.page : c.st3)
        }
        for (let i = 0; i < 12; i++) {
          const u = cycle(f, 1, hash(i, 61))
          const x = 14 + hash(i, 62) * 78 + wave(f, 1, hash(i, 63)) * 6
          if (wave(f, 3, hash(i, 64)) > -0.1) p.px(x, 66 - u * 44, c.warm)
        }
      },
    },
    {
      name: 'Dark frame',
      note: 'A desk edge, books and a hanging plant, nearly black. We look in from a quiet corner.',
      draw: (p, f) => {
        const { c } = f
        p.rect(112, 84, 48, 6, c.dark)
        p.rect(112, 84, 48, 1, c.wood2)
        p.sprite(['....kkkkkkkk....', '....kkkkkkkkl...', '..kkkkkkkkkkkk..', '..kkkkkkkkkkkkl.', 'kkkkkkkkkkkkk...', 'kkkkkkkkkkkkkl..'], { k: c.dark, l: c.wood2 }, 138, 78)
        p.sprite(['...f....', '..ff....', '.fff....', '.ff.kk..', 'ff..kk..', 'f..kkk..', '...kkk..', '..kkkkk.', '..kkkkk.', '..kkkkk.'], { f: c.sky1, k: c.dark }, 121, 75) // quill and ink
        for (let i = 0; i < 9; i++) { // trailing plant
          const x = 2 + i * 2.6
          const len = 7 + hash(i, 71) * 19
          for (let k = 0; k < len; k++) {
            const q = x + wave(f, 2, i * 0.07) * (k / 26) ** 2 * 2 + (i - 4) * k * 0.03
            p.px(q, 5 + k, c.dark)
            if (k % 3 === i % 3) p.rect(q - 1, 5 + k, 3, 1, c.dark)
          }
        }
        p.rect(3, 0, 20, 7, c.dark)
      },
    },
  ],
} satisfies SceneDef
