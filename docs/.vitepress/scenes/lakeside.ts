// EXEMPLAR SCENE. A cabin by a lake: the reference for how scenes in this course are structured.
// Order: palettes by role → small sprites → layers, back to front.
import { cycle, hash, hex, mix, noise, snap, wave, type Painter, type Pal, type SceneDef } from './_painter.ts'

const W = 160
const H = 90
const SHORE = 58 // waterline
const SUN = 101 // x of the sun: every lit edge in the scene faces it

const palettes: Record<string, Pal> = {
  Dusk: {
    sky0: '#2f2d4a', sky1: '#5a3f63', sky2: '#a8504f', sky3: '#e58a4e', sky4: '#ffd48a',
    orb: '#fff3c9', star: '#a3aac4', cloudD: '#6e3f5c', cloudL: '#f2a65a',
    farD: '#6b4766', farL: '#c0635a', midD: '#40304f', midL: '#7a4660',
    treeD: '#1c1a2e', treeL: '#3a2a45', water: '#33304f', glint: '#ffd48a',
    wood: '#3a2230', woodL: '#8a4a44', roof: '#241a2b', roofL: '#a8504f', lamp: '#ffd166', lampD: '#e58a4e',
    smoke: '#8d6a7d', ink: '#0d0b14', reed: '#1c1a2e', reedL: '#5a3f63', fly: '#ffe9a0',
  },
  Night: {
    sky0: '#0d0f24', sky1: '#141a38', sky2: '#1d2a50', sky3: '#2b3f6c', sky4: '#43608c',
    orb: '#eef2fb', star: '#dfe3ee', cloudD: '#1d2546', cloudL: '#5b78a3',
    farD: '#1f2c50', farL: '#46618e', midD: '#141b36', midL: '#2b3f6c',
    treeD: '#090b18', treeL: '#1a2443', water: '#121a36', glint: '#b9cdea',
    wood: '#17172b', woodL: '#3d4a70', roof: '#0f1022', roofL: '#5b78a3', lamp: '#ffd166', lampD: '#d9733f',
    smoke: '#3d4a70', ink: '#05060f', reed: '#090b18', reedL: '#2b3f6c', fly: '#d7f28a',
  },
  Dawn: {
    sky0: '#6f8fc0', sky1: '#94a9cf', sky2: '#c5b8d0', sky3: '#f1cbbd', sky4: '#ffe9c4',
    orb: '#fffbe8', star: '#94a9cf', cloudD: '#c5b8d0', cloudL: '#fff3dc',
    farD: '#8b98bd', farL: '#dcbcc4', midD: '#5f7a8f', midL: '#93a9a0',
    treeD: '#2f4d55', treeL: '#557a68', water: '#7f9cc2', glint: '#fffbe8',
    wood: '#5b4048', woodL: '#c08a6c', roof: '#46404f', roofL: '#dcbcc4', lamp: '#ffe9a0', lampD: '#f1b27a',
    smoke: '#e3dbe4', ink: '#22333c', reed: '#2f4d55', reedL: '#6f9468', fly: '#fff3dc',
  },
}

// x, top y, slope of each mountain
const peaks: [number, number, number][] = [
  [18, 30, 0.75], [52, 21, 0.8], [80, 34, 0.75], [131, 24, 0.75], [158, 34, 0.8],
]
/** Ridge height plus which peak it belongs to, so each mountain can have a lit and a dark face. */
function ridge(x: number) {
  let y = 99
  let px = 0
  for (const [cx, top, s] of peaks) {
    const v = top + Math.abs(x - cx) * s
    if (v < y) {
      y = v
      px = cx
    }
  }
  return { y: y + noise(x * 0.45, 3) * 4, px }
}

function pine(p: Painter, x: number, base: number, h: number, c: string, lit: string) {
  for (let i = 0; i < h; i++) {
    const half = Math.floor(i * 0.26 + ((i % 4) / 4) * 1.8) // each tier flares, then steps back in
    for (let dx = -half; dx <= half; dx++) p.px(x + dx, base - h + i, c)
    if (half > 0 && i % 4 >= 2) p.px(x + (x < SUN ? half : -half), base - h + i, lit)
  }
}

const cabin = [
  '....................cc......',
  '....................cc......',
  '......rrrrrrrrrrrrrrccrr....',
  '.....rrrrrrrrrrrrrrrccrrl...',
  '....rrrrrrrrrrrrrrrrrrrrrl..',
  '...rrrrrrrrrrrrrrrrrrrrrrrl.',
  '..rrrrrrrrrrrrrrrrrrrrrrrrrl',
  '....wwwwwwwwwwwwwwwwwwwwwL..',
  '....wwkkkkwwwwwwwwkkkkkwwL..',
  '....wwkyykwwwwwwwwkykykwwL..',
  '....wwkyykwwwwwwwwkykykwwL..',
  '....wwkyykwwwwwwwwkkkkkwwL..',
  '....wwkyykwwwwwwwwwwwwwwwL..',
  '....wwkoykwwwwwwwwwwwwwwwL..',
]
const boat = [
  '.....k......',
  '....kkk....y',
  '....kkkkkkkk',
  '....kkk.....',
  'k..kkkk....k',
  'kkkkkkkkkkkk',
  '.kkkkkkkkkk.',
]

export default {
  title: 'Lakeside cabin',
  w: W,
  h: H,
  fps: 12,
  loop: 240,
  palettes,
  layers: [
    {
      name: 'Sky',
      note: 'Five colors, dithered only where two of them meet.',
      draw: (p, { c }) => p.gradient(0, SHORE + 2, [c.sky0, c.sky1, c.sky2, c.sky3, c.sky4], 0.55),
    },
    {
      name: 'Stars',
      note: 'Each star blinks on its own beat, so you never see a pattern.',
      draw: (p, f) => {
        if (f.variant === 'Dawn') return
        const n = f.variant === 'Night' ? 46 : 16
        for (let i = 0; i < n; i++) {
          if (wave(f, 2 + Math.floor(hash(i, 5) * 5), hash(i, 6)) < -0.75) continue
          p.px(hash(i, 1) * W, hash(i, 2) * (f.variant === 'Night' ? 34 : 16), i % 5 ? f.c.star : f.c.orb)
        }
      },
    },
    {
      name: 'Sun',
      note: 'The one light source. Its glow is dither, not blur.',
      draw: (p, { c }) => {
        p.dither(SUN - 24, 10, 48, 48, c.sky4, (x, y) => 0.8 - Math.hypot(x - SUN, y - 34) / 24)
        p.disc(SUN, 34, 6.4, c.orb)
      },
    },
    {
      name: 'Clouds',
      note: 'Flat bottoms lit from below; one full trip across the sky per loop.',
      draw: (p, f) => {
        for (let i = 0; i < 6; i++) {
          const len = 26 + Math.floor(hash(i, 8) * 26)
          const y = 8 + ((i * 11) % 24)
          const x0 = Math.round((hash(i, 9) * 220 + cycle(f, 1) * 220) % 220) - 45
          for (let x = 0; x < len; x++) {
            const taper = Math.sin((x / (len - 1)) * Math.PI)
            const up = Math.round(taper * (1 + noise(x * 0.28, i) * 5))
            const down = Math.round(taper * noise(x * 0.4, i + 9) * 2)
            for (let k = -down; k <= up; k++) p.px(x0 + x, y - k, f.c.cloudD)
            // light catches only the thicker middle, in broken runs
            if (taper > 0.45 && noise(x * 0.5, i + 20) > 0.35) p.px(x0 + x, y + down, f.c.cloudL)
          }
        }
      },
    },
    {
      name: 'Far mountains',
      note: 'Pale and low in contrast because they are far away. The sun side is lit.',
      draw: (p, { c }) => {
        for (let x = 0; x < W; x++) {
          const r = ridge(x)
          for (let y = Math.round(r.y); y < SHORE; y++) {
            // the border between the lit and dark face wanders down from the summit
            const edge = r.px + (noise(y * 0.5, r.px) - 0.5) * 7
            const lit = r.px < SUN ? x > edge : x < edge
            const streak = noise(x * 0.5 + y * (r.px < SUN ? -0.4 : 0.4), 11) > 0.42
            p.px(x, y, lit && streak ? c.farL : c.farD)
          }
        }
      },
    },
    {
      name: 'Mist',
      note: 'A dithered veil at the foot of the mountains pushes them back.',
      draw: (p, { c }) => p.dither(0, 40, W, SHORE - 40, c.sky3, (_, y) => (y - 42) / 26),
    },
    {
      name: 'Hills',
      note: 'One step darker than the mountains, with a thin lit rim.',
      draw: (p, { c }) => {
        const top = (x: number) => 50 - Math.sin(x * 0.035 + 0.6) * 4 - noise(x * 0.2, 21) * 2
        p.terrain(top, SHORE, c.midD)
        for (let x = 0; x < W; x++) if (noise(x * 0.3, 22) > 0.4) p.px(x, top(x), c.midL)
      },
    },
    {
      name: 'Pines',
      note: 'Clusters of different heights with gaps, never an even picket fence.',
      draw: (p, { c }) => {
        for (let i = 0; i < 34; i++) {
          const x = Math.round(hash(i, 31) * W)
          if (x > 62 && x < 118 && i % 4) continue
          pine(p, x, SHORE, 8 + Math.floor(hash(i, 32) * 9), c.treeD, c.treeL)
        }
        p.rect(0, SHORE - 2, W, 2, c.treeD)
      },
    },
    {
      name: 'Smoke',
      note: 'Six puffs share one path. Each grows, drifts and breaks up.',
      draw: (p, f) => {
        for (let i = 0; i < 6; i++) {
          const u = cycle(f, 5, i / 6)
          const x = 45 + u * 10 + Math.sin(u * 7 + i) * 1.5
          const y = 41 - u * 24
          if (u < 0.6) p.ellipse(x, y, 1 + u * 2.4, 0.8 + u * 2, f.c.smoke)
          else p.dither(x - 4, y - 3, 8, 6, f.c.smoke, (a, b) => (1 - u) * 1.5 - Math.hypot(a - x, b - y) / 12)
        }
      },
    },
    {
      name: 'Cabin',
      note: 'The focal point: the only warm, saturated light on the dark shore.',
      draw: (p, f) => {
        const { c } = f
        const lamp = wave(f, 11) + wave(f, 17, 0.3) > -1.5 ? c.lamp : c.lampD // rare flicker
        p.sprite(cabin, { r: c.roof, l: c.roofL, c: c.wood, w: c.wood, L: c.woodL, k: c.ink, y: lamp, o: c.lampD }, 24, SHORE - 14)
      },
    },
    {
      name: 'Lake',
      note: 'Everything above, flipped, darkened toward the water color and pulled sideways row by row.',
      draw: (p, f) => {
        const s = p.snapshot()
        const pal = Object.keys(f.c).filter((k) => k !== 'smoke').map((k) => f.c[k])
        const water = hex(f.c.water)
        for (let y = SHORE; y < H; y++) {
          const d = y - SHORE
          const pull = Math.round(wave(f, 6, d * 0.13) * (0.4 + d * 0.07)) // ripples widen toward us
          for (let x = 0; x < W; x++) {
            const src = s.get(Math.max(0, Math.min(W - 1, x + pull)), SHORE - 1 - d * 1.15)
            p.px(x, y, snap(mix(src < 0 ? water : src, water, 0.3 + d * 0.012), pal))
          }
        }
        p.rect(0, SHORE, W, 1, f.c.ink)
      },
    },
    {
      name: 'Glitter',
      note: 'Broken dashes under the sun: short near the shore, long near us.',
      draw: (p, f) => {
        for (let y = SHORE + 2; y < H; y++) {
          const d = y - SHORE
          for (let i = 0; i < 2; i++) {
            const on = wave(f, 5 + (y % 3), hash(y, 40 + i)) > 0.1
            const len = 1 + Math.floor(hash(y, 44 + i) * (2 + d * 0.22))
            if (on && (y + i) % 2) p.rect(SUN + (hash(y, 42 + i) - 0.5) * (8 + d * 0.5) - len / 2, y, len, 1, f.c.glint)
          }
        }
      },
    },
    {
      name: 'Boat',
      note: 'One slow bob. Its size tells you how big the lake is.',
      draw: (p, f) => {
        const y = 66 + (wave(f, 5) > 0 ? 1 : 0)
        const x = 78
        p.sprite(boat, { k: f.c.ink, y: f.c.lamp }, x, y)
        p.rect(x - 1 + (y & 1), y + 7, 13, 1, f.c.glint)
        for (let i = 0; i < 4; i++) p.px(x + 11 + (wave(f, 7, i * 0.3) > 0 ? 1 : 0), y + 8 + i * 2, f.c.lampD)
      },
    },
    {
      name: 'Foreground',
      note: 'Near-black shapes frame the view. Reed tips bend, their roots stay put.',
      draw: (p, f) => {
        const { c } = f
        p.terrain((x) => 89 - ((x - 76) / 26) ** 2 + noise(x * 0.15, 51) * 3, H, c.reed)
        for (let i = 0; i < 40; i++) {
          const x = i < 20 ? hash(i, 52) * 34 : 118 + hash(i, 52) * 42
          const tall = 8 + hash(i, 53) * 15
          for (let k = 0; k < tall; k++) {
            const u = k / tall
            const bend = (hash(i, 54) - 0.5) * 6 * u * u + wave(f, 4, x * 0.012 + hash(i, 55) * 0.1) * 2.2 * u * u
            p.px(x + bend, H - k, u > 0.55 && i % 3 === 0 ? c.reedL : c.reed)
            if (i % 5 === 0 && u > 0.78) p.px(x + bend + 1, H - k, c.reed) // cattail head
          }
        }
      },
    },
    {
      name: 'Fireflies',
      note: 'Closed looping paths, each with its own on and off rhythm.',
      draw: (p, f) => {
        if (f.variant === 'Dawn') return
        for (let i = 0; i < 9; i++) {
          const x = (i < 5 ? 8 + hash(i, 61) * 30 : 122 + hash(i, 61) * 32) + wave(f, 1 + (i % 2), hash(i, 62)) * 6
          const y = 68 + hash(i, 63) * 12 + wave(f, 2, hash(i, 64)) * 3
          if (wave(f, 3 + (i % 3), hash(i, 65)) > 0.1) p.px(x, y, f.c.fly)
        }
      },
    },
  ],
} satisfies SceneDef
