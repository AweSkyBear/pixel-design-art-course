// Reference for the module 16 lab: a 64×48 still brought to life in 24 frames, colors from Dusk 24 only.
import { bayer, noise, timeline, type Frame, type Painter, type Pal, type SceneDef } from './_painter.ts'

const W = 64
const H = 48

const palettes: Record<string, Pal> = {
  Evening: {
    skyA: '#163a5c', skyB: '#2a6f97', skyC: '#4fa3c7', pale: '#9ad7e6', white: '#dfe3ee', mist: '#a3aac4',
    ink: '#0d0b14', rock0: '#1c1a2e', rock1: '#2f2d4a', rock2: '#4a4a6e', rock3: '#6f7397',
    moss: '#1f3b2f', green: '#2f6145', leaf: '#4e8a52',
    wood0: '#3a1f2b', wood1: '#6e2f3a', red: '#a8463e', wood2: '#8a5a44', orange: '#d9733f', amber: '#f2a65a', glow: '#ffd48a',
  },
}

const roof = [
  '..............kk..............',
  '............kkrrkk............',
  '.........kkkrrRRrrkkk.........',
  'k.....kkkrrRrrrrrrRrrkkk.....k',
  'kk..kkrrrRrrrrrrrrrrRrrrkk..kk',
  '.kkkrrrRrrrrrrrrrrrrrrRrrrkkk.',
  '..kkkkkkkkkkkkkkkkkkkkkkkkkk..',
]
const walls = [
  '....wkkkkkkwkkkkkkkkwkkkkkw...',
  '....wkaaakawkaakaakawkaaakw...',
  '....wkayykawkaykyyakwkayykw...',
  '....wkkkkkkwkkkkkkkkwkkkkkw...',
  '....wkyyykywkyykyykywkyyykw...',
  '....wkyyykywkyykyykywkyyykw...',
  '....wkkkkkkwkkkkkkkkwkkkkkw...',
  '..wwwwwwwwwwwwwwwwwwwwwwwwww..',
  '..b..b..b..b..b..b..b..b..b...',
]
// banner: six columns wide, one drawing per 2 frames
const banner = [
  ['rrr...', 'rwrrr.', 'rwwrrr', 'rrrrrr', 'd.drrr', '...ddr'],
  ['rrrr..', 'rwrrrr', 'rwwrrd', 'rrrrd.', 'ddrr..', '..dd..'],
  ['.rrrr.', 'rrwrrr', 'rrwwdr', 'rrrd.d', 'drr...', '.dd...'],
]
const steam = [
  ['......', '......', '......', '..s...', '.ss...', '.s....'],
  ['......', '......', '..ss..', '.sss..', '.ss...', '......'],
  ['......', '..sss.', '..sss.', '..ss..', '......', '.s....'],
  ['...s.s', '..s.s.', '......', '......', '.s....', '.ss...'],
]
/** Columns of the fall: neighbors start one slot apart on the same 4-color ramp. */
const strand = [0, 1, 1, 2, 1, 0]

function pad(p: Painter, c: Pal, x: number, y: number, r: number) {
  p.ellipse(x, y, r, r * 0.42, c.moss)
  p.ellipse(x - 0.6, y - 0.8, r - 1, r * 0.3, c.green)
  p.rect(x - r * 0.6, y - Math.max(1, Math.round(r * 0.4)), Math.max(1, Math.round(r * 0.8)), 1, c.leaf)
}

export default {
  title: 'Teahouse above the falls',
  w: W,
  h: H,
  fps: 8,
  loop: 24,
  palettes,
  layers: [
    {
      name: 'Sky and moon',
      note: 'Still. One drawing for all 24 frames.',
      draw: (p, { c }) => {
        p.gradient(0, 36, [c.skyA, c.skyB, c.skyC], 0.35)
        for (let y = 2; y < 26; y++) for (let x = 34; x < 60; x++) if (1.1 - Math.hypot(x - 46, y - 13) / 12 > bayer(x, y)) p.px(x, y, c.skyC)
        p.disc(46, 13, 6.4, c.white)
        p.sprite(['mm..', 'mmm.', '.m..', '...m'], { m: c.pale }, 44, 11)
        p.rect(48, 9, 2, 1, c.pale)
      },
    },
    {
      name: 'Far ridge',
      note: 'Still. Only a step darker than the sky behind it.',
      draw: (p, { c }) => {
        p.terrain((x) => 27 - Math.abs(((x + 6) % 34) - 17) * 0.45 - noise(x * 0.4, 2) * 2, 44, c.skyB)
        p.terrain((x) => 33 - Math.abs(((x + 22) % 30) - 15) * 0.3 - noise(x * 0.5, 4) * 2, 46, c.skyA)
      },
    },
    {
      name: 'Mist',
      note: '24-frame loop: the whole band slides 2 px right, 4 px left and home again.',
      draw: (p, f) => {
        const dx = Math.round(Math.sin((f.t / 24) * Math.PI * 2) * 2)
        for (const [x, y, w] of [[36, 30, 30], [40, 31, 26], [33, 34, 18], [52, 35, 14]]) p.rect(x + dx, y, w, 1, f.c.rock3)
        p.rect(44 + dx, 29, 12, 1, f.c.mist)
        p.rect(37 + dx, 33, 9, 1, f.c.mist)
      },
    },
    {
      name: 'Cliff',
      note: 'Still. The lit edges face the moon; the pool and the bank sit below.',
      draw: (p, { c }) => {
        p.poly([[-1, 31], [44, 31], [45, 36], [43, 41], [45, 49], [-1, 49]], c.rock1)
        p.poly([[-1, 34], [9, 33], [14, 39], [9, 49], [-1, 49]], c.rock0)
        p.poly([[18, 35], [27, 34], [31, 41], [26, 49], [17, 49], [15, 42]], c.rock2)
        p.poly([[20, 38], [28, 37], [31, 42], [27, 49], [20, 49]], c.rock1)
        p.poly([[34, 34], [43, 33], [43, 41], [38, 44], [34, 40]], c.rock2)
        p.line(44, 32, 45, 36, c.rock3)
        p.line(45, 36, 43, 41, c.rock3)
        p.line(18, 35, 26, 34, c.rock3)
        p.line(34, 34, 42, 33, c.rock3)
        // turf on top, hanging over in uneven tufts
        p.rect(0, 29, 45, 2, c.green)
        for (let x = 0; x < 45; x++) {
          if (noise(x * 0.4, 8) > 0.45) p.px(x, 29, c.leaf)
          p.rect(x, 31, 1, Math.floor(noise(x * 0.6, 9) * 3.4), c.moss)
        }
        // right bank
        p.poly([[52, 34], [57, 31], [64, 30], [64, 49], [54, 49], [51, 41]], c.rock1)
        p.poly([[57, 34], [64, 33], [64, 43], [59, 45]], c.rock0)
        p.line(52, 34, 51, 41, c.rock3)
        p.rect(56, 30, 8, 2, c.moss)
        p.rect(58, 30, 5, 1, c.green)
      },
    },
    {
      name: 'Waterfall',
      note: 'Palette cycling, 4 colors, 4 frames, one step per frame: it runs 6 times per loop.',
      draw: (p, f) => {
        const ramp = [f.c.skyB, f.c.skyC, f.c.white, f.c.pale]
        strand.forEach((s, i) => {
          for (let y = 30; y < 43; y++) p.px(45 + i, y, ramp[(((Math.floor(y / 2) + s - f.t) % 4) + 4) % 4])
        })
      },
    },
    {
      name: 'Pool',
      note: '4 frames held for 2 each: rings of the same ramp run outward from the foot of the fall.',
      draw: (p, f) => {
        const ramp = [f.c.skyB, f.c.skyA, f.c.skyA, f.c.skyC]
        for (let y = 42; y < H; y++)
          for (let x = 34; x < W; x++) {
            const d = Math.hypot((x - 47.5) * 0.55, (y - 42) * 1.5)
            if (d < 11) p.px(x, y, d > 8.7 ? f.c.skyA : ramp[(((Math.floor(d * 0.8) - Math.floor(f.t / 2)) % 4) + 4) % 4])
          }
        const splash = Math.floor(f.t / 2) % 2
        p.rect(44, 42, 8, 1, f.c.white)
        p.rect(43 + splash, 43, 3, 1, f.c.white)
        p.rect(49 + splash, 43, 3, 1, f.c.white)
        p.px(43 + splash * 9, 40, f.c.pale)
        p.px(52 - splash * 8, 41, f.c.pale)
      },
    },
    {
      name: 'Teahouse',
      note: 'Still, and the only warm area. The eye rests here while everything else moves.',
      draw: (p, { c }) => {
        p.sprite(walls, { w: c.wood1, k: c.wood0, a: c.amber, y: c.glow, b: c.ink }, 3, 21)
        p.rect(5, 28, 26, 1, c.wood2)
        p.sprite(roof, { k: c.ink, r: c.rock1, R: c.rock3 }, 3, 14)
      },
    },
    {
      name: 'Guest',
      note: 'The surprise: a shadow crosses the middle window in frames 13 to 20, then nothing for 16 frames.',
      draw: (p, f) => {
        if (f.t < 12 || f.t >= 20) return
        const x = 16 + Math.floor((f.t - 12) / 2) * 2
        p.sprite(['.o.', 'ooo', 'ooo', 'ooo'], { o: f.c.orange }, x - 1, 23)
        p.rect(15, 24, 8, 1, f.c.wood0) // the window bar stays in front
      },
    },
    {
      name: 'Lanterns',
      note: 'Brightness only. Left and right use the same score, half a loop apart.',
      draw: (p, f) => {
        const { c } = f
        for (const [x, off] of [[5, 0], [30, 12]]) {
          const lvl = timeline(f.t + off, [[2, 9], [1, 2], [2, 7], [1, 1], [2, 2], [1, 3]] as [number, number][])
          p.px(x, 20, c.ink)
          p.rect(x - 1, 21, 3, 3, lvl === 2 ? c.amber : c.orange)
          p.px(x, 22, lvl === 2 ? c.glow : c.amber)
          p.rect(x - 1, 24, 3, 1, c.red)
        }
      },
    },
    {
      name: 'Steam',
      note: '4 drawings held for 2 frames: an 8-frame loop that runs 3 times.',
      draw: (p, f) => {
        p.rect(24, 13, 3, 3, f.c.rock0)
        p.rect(24, 13, 3, 1, f.c.rock3)
        p.sprite(steam[Math.floor(f.t / 2) % 4], { s: f.c.mist }, 23, 7)
      },
    },
    {
      name: 'Banner',
      note: '3 drawings held for 2 frames: a 6-frame loop that runs 4 times. The pole never moves.',
      draw: (p, f) => {
        p.rect(36, 16, 1, 14, f.c.wood0)
        p.px(36, 15, f.c.amber)
        p.sprite(banner[Math.floor(f.t / 2) % 3], { r: f.c.red, w: f.c.glow, d: f.c.wood1 }, 37, 17)
      },
    },
    {
      name: 'Pine',
      note: '12-frame loop, only 1 px of sway. The top pads move first, the lower ones follow 2 and 4 frames later.',
      draw: (p, f: Frame) => {
        const { c } = f
        const sway = (lag: number) => timeline(f.t - lag, [[0, 4], [1, 2], [1, 4], [0, 2]] as [number, number][])
        p.line(61, 31, 60, 25, c.ink)
        p.line(62, 31, 61, 25, c.wood0)
        p.line(60, 25, 57, 20, c.ink)
        p.line(61, 25, 58, 20, c.wood0)
        p.line(57, 20, 59, 13, c.ink)
        p.line(58, 21, 52, 19, c.ink)
        p.line(60, 25, 54, 25, c.ink)
        pad(p, c, 61 + sway(2), 19, 4)
        pad(p, c, 53 + sway(4), 24, 4)
        pad(p, c, 52 + sway(2), 18, 4.4)
        pad(p, c, 59 + sway(0), 12, 5)
        pad(p, c, 58 + sway(0), 9, 3)
      },
    },
  ],
} satisfies SceneDef
