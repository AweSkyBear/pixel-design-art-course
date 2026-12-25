// A windy hilltop: ambient loops of different lengths that all divide one master loop of 240 ticks.
import { cycle, easeInOut, hash, noise, timeline, wave, type Frame, type Painter, type Pal, type SceneDef } from './_painter.ts'
import { cumulus, held, house } from './_living.ts'

const W = 160
const H = 90
const HUB: [number, number] = [109, 25]

const palettes: Record<string, Pal> = {
  Noon: {
    sky0: '#3f8fd2', sky1: '#5fb0e2', sky2: '#93d2ee', sky3: '#c9edf2',
    cloudD: '#a9cfe6', cloudM: '#e2f2f7', cloudL: '#ffffff',
    farA: '#8fc4d0', farB: '#6fb0a8', farC: '#8cc7a0', hill: '#6cb552', hillD: '#4a9450', hillL: '#a5d860', path: '#e0c48a',
    stone: '#f0e3c8', stoneM: '#cdb59b', stoneD: '#8f7a80', wood: '#5a3b3c', woodL: '#93604a', ink: '#2a2438',
    roof: '#d0553f', roofD: '#9c3a3f', roofL: '#f2905a', wall: '#fbf1da', wallD: '#c9b8ae', glass: '#4a6d95',
    cloth: '#fffaf0', clothD: '#b9c6de', red: '#e2504a', redD: '#a8383f', blue: '#4676c4', yellow: '#ffd257',
    grass: '#2f7a48', grassD: '#1d5340', grassL: '#7cc653', smoke: '#dbe3ee', smokeD: '#a3b6cf', bird: '#3b4a6b',
  },
  Golden: {
    sky0: '#6c6aa8', sky1: '#b783ae', sky2: '#f0a98c', sky3: '#ffdc9c',
    cloudD: '#a87aa2', cloudM: '#f0aa92', cloudL: '#fff0c4',
    farA: '#c08a9e', farB: '#94718e', farC: '#a98878', hill: '#9a8a45', hillD: '#665f46', hillL: '#e6bd55', path: '#f0c67c',
    stone: '#ffe2ae', stoneM: '#c9906f', stoneD: '#735066', wood: '#43293a', woodL: '#8f5240', ink: '#241a30',
    roof: '#b4483f', roofD: '#73304a', roofL: '#ff9c58', wall: '#ffe6b8', wallD: '#a47a84', glass: '#ffd46a',
    cloth: '#fff3d2', clothD: '#b592a8', red: '#d8443f', redD: '#8c2f45', blue: '#5a5c9c', yellow: '#ffd257',
    grass: '#4c5540', grassD: '#2a3038', grassL: '#c39a45', smoke: '#ffe3c2', smokeD: '#c99aa0', bird: '#4a3352',
  },
}

const hillY = (x: number) => 73 - 17 * Math.exp(-(((x - 112) / 40) ** 2)) - 3 * Math.sin(x * 0.03 + 0.4)
/** 0 … 1 strength of the one big gust, a rare event in the second half of the loop. */
const gust = (f: Frame) => {
  const u = (f.t - 150) / 60
  return u <= 0 || u >= 1 ? 0 : Math.sin(u * Math.PI)
}

function mill(p: Painter, c: Pal) {
  const [cx] = HUB
  const top = 27
  const bottom = 59
  for (let y = top; y < bottom; y++) {
    const half = 6 + ((y - top) / (bottom - top)) * 4.5
    const l = Math.round(cx - half)
    const r = Math.round(cx + half)
    for (let x = l; x <= r; x++) {
      const u = (x - l) / (r - l)
      let col = u < 0.42 ? c.stone : u < 0.74 ? c.stoneM : c.stoneD
      // a few stones, only where light meets shade
      if (y % 4 === 0 && noise(x * 0.5, y) > 0.62 && u > 0.1) col = u < 0.42 ? c.stoneM : c.stoneD
      p.px(x, y, col)
    }
  }
  // gallery
  p.rect(cx - 12, 46, 25, 1, c.woodL)
  p.rect(cx - 12, 47, 25, 1, c.wood)
  for (let i = -12; i <= 12; i += 4) p.rect(cx + i, 43, 1, 3, c.wood)
  p.rect(cx - 12, 43, 25, 1, c.wood)
  for (let i = 0; i < 3; i++) {
    p.px(cx - 11 + i, 48 + i, c.wood)
    p.px(cx + 11 - i, 48 + i, c.wood)
  }
  p.rect(cx - 9, 48, 19, 1, c.stoneD)
  // door, window
  p.rect(cx - 4, 51, 5, 8, c.wood)
  p.rect(cx - 3, 50, 3, 1, c.wood)
  p.rect(cx - 3, 52, 2, 7, c.woodL)
  p.rect(cx - 3, 36, 3, 4, c.ink)
  p.rect(cx - 3, 36, 3, 1, c.wood)
  p.px(cx - 3, 38, c.glass)
  // cap
  const cap = ['....rrrr......', '..lrrrrrrd....', '.lrrrrrrrrdd..', '.lrrrrrrrrddd.', 'lrrrrrrrrrdddd', 'ddddddddddddkk']
  p.sprite(cap, { l: c.roofL, r: c.roof, d: c.roofD, k: c.ink }, cx - 7, 21)
}
// blade seen from the front: v = 0 is the spar, 1–4 the canvas
const blade = ['ssssssssssssssssssssss', '....ccccccccccccccccc.', '....cccccccccccccccc..', '....dcccdcccdcccdccc..', '....dddddddddddddddd..']
function sails(p: Painter, f: Frame) {
  const { c } = f
  const a = ((Math.floor(f.t / 3) * 3) / 60) * (Math.PI / 2)
  const [cx, cy] = HUB
  for (let y = -24; y <= 24; y++)
    for (let x = -24; x <= 24; x++) {
      for (let k = 0; k < 4; k++) {
        const b = a + (k * Math.PI) / 2
        const u = Math.round(x * Math.cos(b) + y * Math.sin(b))
        const v = Math.round(-x * Math.sin(b) + y * Math.cos(b))
        if (u < 1 || v < 0) continue
        const ch = blade[v]?.[u - 1]
        if (!ch || ch === '.') continue
        const lit = Math.cos(b) + Math.sin(b) < 0.5 // blades on the upper left face the sun
        p.px(cx + x, cy + y, ch === 's' ? c.wood : ch === 'd' ? (lit ? c.woodL : c.wood) : lit ? c.cloth : c.clothD)
      }
    }
  p.rect(cx - 1, cy - 1, 3, 3, c.ink)
  p.px(cx - 1, cy - 1, c.woodL)
}

const sheepA = ['..wwwww....', '.wwwwwwwkk.', '.wwwwwwwkkk', 'dwwwwwwwkk.', '.ddwwwdd...', '..k.k.k.k..']
const sheepB = ['...........', '..wwwww....', '.wwwwwww...', 'dwwwwwwwkk.', '.ddwwwddkkk', '..k.k.k.kk.']
const birdPoses = [['k...k', '.k.k.', '..k..'], ['.....', 'kkkkk', '..k..'], ['.....', '.kkk.', 'k...k']]

export default {
  title: 'Windmill hill',
  w: W,
  h: H,
  fps: 12,
  loop: 240,
  palettes,
  layers: [
    {
      name: 'Sky',
      note: 'Never moves. A calm area is what makes the wind elsewhere readable.',
      draw: (p, { c }) => p.gradient(0, 66, [c.sky0, c.sky1, c.sky2, c.sky3], 0.3),
    },
    {
      name: 'Cloud bank',
      note: 'The big cumulus stands still; three passes of the same puffs give it volume.',
      draw: (p, { c }) =>
        cumulus(p, 30, 58, [[-22, -4, 9], [-10, -11, 12], [4, -20, 13], [17, -13, 11], [30, -7, 9], [41, -3, 6], [-32, -1, 5], [8, -8, 12]], [c.cloudD, c.cloudM, c.cloudL]),
    },
    {
      name: 'Drifting clouds',
      note: 'Background motion: one trip across the picture per 240 ticks, less than a pixel per tick.',
      draw: (p, f) => {
        const { c } = f
        const small: [number, number, number][][] = [
          [[0, -2, 4], [6, -4, 5], [13, -2, 4], [19, -1, 3]],
          [[0, -1, 3], [5, -3, 4], [11, -1, 3]],
          [[0, -1, 3], [7, -3, 5], [15, -3, 4], [22, -1, 3], [28, 0, 2]],
        ]
        small.forEach((puffs, i) => {
          const x = ((i * 77 + 20 + cycle(f, 1) * 210) % 210) - 35
          cumulus(p, Math.round(x), [12, 27, 19][i], puffs, [c.cloudD, c.cloudL])
        })
      },
    },
    {
      name: 'Far hills',
      note: 'Pale, blue and completely still. Distance removes motion as well as contrast.',
      draw: (p, { c }) => {
        p.terrain((x) => 57 - 5 * Math.sin(x * 0.045 + 1.3) - noise(x * 0.12, 3) * 3, 80, c.farA)
        p.terrain((x) => 63 - 4 * Math.sin(x * 0.05 + 3.6) - noise(x * 0.1, 5) * 2, 84, c.farB)
        for (let i = 0; i < 7; i++) p.poly([[i * 24 - 6, 66 + (i % 2)], [i * 24 + 7, 65], [i * 24 + 11, 69], [i * 24 - 9, 70]], c.farC)
      },
    },
    {
      name: 'Birds',
      note: 'A rare event: they cross once per loop, flap in bursts and glide in between.',
      draw: (p, f) => {
        const u = (f.t - 20) / 110
        if (u <= 0 || u >= 1) return
        for (let i = 0; i < 5; i++) {
          const side = i % 2 ? 1 : -1
          const row = Math.ceil(i / 2)
          const x = -14 + u * 200 - row * 7
          const y = 21 - Math.sin(u * Math.PI) * 9 + side * row * 3.4 + Math.sin(u * 14 + i) * 0.8
          const pose = timeline(f.t + i * 2, [[0, 2], [1, 2], [2, 2], [1, 2], [0, 2], [1, 2], [2, 2], [1, 16]] as [number, number][])
          p.sprite(birdPoses[pose], { k: f.c.bird }, x, y)
        }
      },
    },
    {
      name: 'Hill',
      note: 'Bands of light run over the grass every 48 ticks. That is the wind made visible.',
      draw: (p, f) => {
        const { c } = f
        for (let x = 0; x < W; x++) {
          const top = Math.round(hillY(x))
          for (let y = top; y < H; y++) p.px(x, y, x + y * 0.4 > 142 + noise(y * 0.3, 2) * 10 ? c.hillD : c.hill)
          p.px(x, top, x < 116 ? c.hillL : c.hill)
        }
        // path from the mill door down to the cottage
        for (let y = 59; y < 84; y++) {
          const u = (y - 59) / 25
          const x = 108 - easeInOut(u) * 34
          p.rect(x - 1 - u * 2, y, 3 + u * 4, 1, c.path)
        }
        const g = held(f, 2)
        for (let i = 0; i < 330; i++) {
          const x = Math.floor(hash(i, 1) * W)
          const y = Math.floor(hillY(x) + 2 + hash(i, 2) * (H - hillY(x)))
          const at = p.get(x, y)
          if (at === parseInt(c.path.slice(1), 16)) continue
          const v = wave(g, 5, -x * 0.012 - y * 0.012)
          if (v > 0.35) {
            // bent over: a flat bright dash
            p.rect(x, y, v > 0.8 ? 4 : 3, 1, c.hillL)
          } else if (i % 3 === 0) {
            p.px(x, y, c.hillD)
            p.px(x + 1, y - 1, c.hillD)
          }
        }
      },
    },
    {
      name: 'Sheep',
      note: 'Mostly held. One lifts its head for 40 ticks, and nothing else announces it.',
      draw: (p, f) => {
        const cols = { w: f.c.cloth, d: f.c.clothD, k: f.c.ink }
        p.sprite(f.t >= 60 && f.t < 100 ? sheepA : sheepB, cols, 128, 60)
        p.sprite(f.t >= 160 && f.t < 214 ? sheepA : sheepB, cols, 140, 68, { flipX: true })
      },
    },
    {
      name: 'Windmill',
      note: 'The focal point: the strongest light and dark sit side by side on the tower.',
      draw: (p, { c }) => mill(p, c),
    },
    {
      name: 'Sails',
      note: 'Accent motion. Four equal blades: a quarter turn (60 ticks) already loops.',
      draw: sails,
    },
    {
      name: 'Smoke',
      note: 'Loops every 48 ticks. The wind bends the column hard to the right.',
      draw: (p, f) => {
        for (let i = 7; i >= 0; i--) {
          const u = cycle(held(f, 2), 5, i / 8)
          const x = 37 + u * (18 + 16 * u)
          const y = 49 - Math.sin(u * 1.7) * 15 + Math.sin(u * 9 + i) * 0.8
          const r = u < 0.75 ? 1.2 + u * 3.4 : (1 - u) * 13
          p.ellipse(x, y, r * 1.25, r * 0.9, f.c.smokeD)
          p.ellipse(x - 0.8, y - 0.9, r * 0.9, r * 0.55, f.c.smoke)
        }
      },
    },
    {
      name: 'Cottage',
      note: 'Still. Everything that moves here is attached to something that does not.',
      draw: (p, { c }) => {
        const cols = { wall: c.wall, wallD: c.wallD, roof: c.roof, roofD: c.roofD, roofL: c.roofL, beam: c.stoneD }
        house(p, -3, 71, 11, 9, 6, cols)
        p.rect(1, 66, 3, 3, c.glass)
        // chimney
        p.rect(35, 52, 5, 10, c.stoneM)
        p.rect(35, 52, 2, 9, c.stone)
        p.rect(34, 51, 7, 2, c.stoneD)
        p.rect(35, 61, 5, 1, c.roofD)
        house(p, 13, 77, 17, 19, 10, cols)
        // front window with shutters, door, side windows
        p.rect(17, 68, 9, 5, c.blue)
        p.rect(19, 68, 5, 5, c.glass)
        p.rect(21, 68, 1, 5, c.wall)
        p.rect(19, 70, 5, 1, c.wall)
        p.rect(17, 73, 9, 1, c.woodL)
        p.px(18, 73, c.red)
        p.px(21, 73, c.red)
        p.px(24, 73, c.yellow)
        p.rect(20, 61, 3, 3, c.glass)
        p.rect(33, 69, 5, 8, c.wood)
        p.rect(34, 70, 3, 7, c.woodL)
        p.px(36, 74, c.yellow)
        p.rect(42, 70, 4, 4, c.glass)
        p.rect(43, 70, 1, 4, c.wallD)
        p.rect(12, 77, 38, 1, c.hillD)
      },
    },
    {
      name: 'Laundry',
      note: 'Every cloth plays the same 40-tick swing, each one 5 ticks after its neighbor.',
      draw: (p, f) => {
        const { c } = f
        const line = (x: number) => 65 + Math.sin(((x - 49) / 41) * Math.PI) * 2.5
        p.rect(90, 63, 1, 18, c.wood)
        p.rect(91, 64, 1, 17, c.woodL)
        for (let x = 49; x <= 90; x++) p.px(x, line(x), c.ink)
        const cloths: [number, number, number, string, string][] = [[53, 8, 9, c.cloth, c.clothD], [64, 6, 6, c.red, c.redD], [73, 5, 10, c.yellow, c.roofL], [81, 6, 7, c.cloth, c.clothD]]
        const g = held(f, 2)
        cloths.forEach(([x, w, h, a, b], n) => {
          const swing = 0.55 + 0.45 * wave(g, 6, -n / 8) + gust(f) * 0.9
          for (let j = 0; j < h; j++) {
            const u = j / (h - 1)
            const dx = u * u * swing * 4 + Math.sin(u * 4 - (g.t / 40) * Math.PI * 2 - n) * 0.7 * u
            const lift = Math.round(u * swing * 1.2)
            for (let i = 0; i < w; i++) {
              const fold = (i + Math.round(dx)) % 4 === 3 || j === h - 1
              p.px(x + i + dx, line(x + i) + 1 + j - lift, fold ? b : a)
            }
          }
          p.px(x, line(x), c.wood)
          p.px(x + w - 1, line(x + w - 1), c.wood)
        })
      },
    },
    {
      name: 'Flag',
      note: 'The fastest loop here, 16 ticks. The wave grows from the pole to the tip.',
      draw: (p, f) => {
        const { c } = f
        const g = held(f, 2)
        p.rect(140, 34, 1, 30, c.wood)
        p.px(140, 33, c.yellow)
        for (let i = 0; i < 15; i++) {
          const u = i / 14
          const ph = i * 0.62 - (g.t / 16) * Math.PI * 2
          const y = 35 + Math.sin(ph) * (0.3 + u * 1.7) + (1 - gust(f)) * u * 2
          const h = 7 - Math.floor(u * 4)
          for (let j = 0; j < h; j++) p.px(141 + i, y + j + u * 2, Math.cos(ph) > 0.1 ? c.red : c.redD)
          if (h > 4) p.px(141 + i, y + 3 + u * 2, c.yellow)
        }
      },
    },
    {
      name: 'Foreground grass',
      note: 'Tall blades bend in a ripple from left to right; the roots never move.',
      draw: (p, f) => {
        const { c } = f
        const g = held(f, 2)
        p.terrain((x) => 85 - noise(x * 0.09, 40) * 4 + 2 * Math.sin(x * 0.04), H, c.grassD)
        for (let i = 0; i < 130; i++) {
          // blades grow in clumps of five that share a root, with gaps between the clumps
          const clump = Math.floor(i / 5)
          const x = clump * 6.6 - 6 + (i % 5) * 1.4 + hash(clump, 44) * 4
          const edge = Math.abs(x - 80) / 80
          const tall = (5 + hash(clump, 41) * 7 + edge * edge * 9) * (i % 5 === 2 ? 1.15 : 0.6 + hash(i, 42) * 0.4)
          const fan = ((i % 5) - 2) * 0.9
          const push = fan + 2.4 + 2 * wave(g, 5, -x * 0.012) + gust(f) * 3.5
          const col = i % 5 === 1 && clump % 2 ? c.grassL : i % 5 < 3 ? c.grass : c.grassD
          for (let k = 0; k < tall; k++) {
            const u = k / tall
            p.px(x + push * u * u, H - 1 - k + push * 0.3 * u * u, k < 4 ? c.grassD : col)
            if (u < 0.6) p.px(x + 1 + push * u * u, H - 1 - k, k < 5 || col === c.grassD ? c.grassD : c.grass)
          }
          if (i % 5 === 2 && hash(clump, 45) > 0.45) {
            const fx = x + push
            const fy = H - 1 - tall + push * 0.3
            const [a, b] = hash(clump, 46) > 0.4 ? [c.red, c.redD] : [c.cloth, c.yellow]
            p.rect(fx - 1, fy - 1, 3, 2, a)
            p.px(fx, fy - 1, b)
            p.px(fx, fy + 1, b)
          }
        }
      },
    },
    {
      name: 'Petals',
      note: 'Only during the gust (ticks 150 to 210): a surprise once every 20 seconds.',
      draw: (p, f) => {
        for (let i = 0; i < 26; i++) {
          const u = (f.t - 150 - hash(i, 70) * 26) / 34
          if (u <= 0 || u >= 1) continue
          const x = -8 + u * 178 + hash(i, 71) * 14
          const y = 82 - hash(i, 72) * 34 - Math.sin(u * Math.PI * (1 + hash(i, 73))) * 13
          const flat = Math.floor(f.t / 2 + i) % 3
          p.rect(x, y, flat === 0 ? 1 : 2, flat === 2 ? 2 : 1, i % 3 ? f.c.cloth : f.c.red)
        }
      },
    },
  ],
} satisfies SceneDef
