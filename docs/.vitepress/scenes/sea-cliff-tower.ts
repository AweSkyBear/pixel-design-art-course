// A ruined tower on a sea cliff. The first two palettes show the same picture as a three-value plan
// and as a flat block-in, so a lesson can walk from the plan to the finished scene.
import { cycle, hash, noise, timeline, wave, type Pal, type SceneDef } from './_painter.ts'
import { bake, crag, noise2, puffs, ramp, rough, stamp, tidy, type Puff } from './_sceneries.ts'

const W = 160
const H = 90
const SEA = 61 // horizon
const SUN = 57

const palettes: Record<string, Pal> = {
  Evening: {
    sky0: '#2b3358', sky1: '#56507a', sky2: '#a0647f', sky3: '#e08a6c', sky4: '#ffc987',
    orb: '#fff4cf', cloudD: '#463f68', cloudM: '#7c5678', cloudL: '#d9806f', cloudH: '#ffd9a0',
    farD: '#7a5f86', farL: '#b8788a', seaD: '#2a3a60', seaM: '#46527e', seaL: '#a0647f', glint: '#ffdf9e',
    foam: '#f7dcc8', foamD: '#a88aa0',
    rock0: '#1f1a30', rock1: '#3a2d47', rock2: '#64485c', rock3: '#a86a62', rock4: '#e09a72',
    grassD: '#26303a', grassM: '#47503f', grassL: '#97834a', grassH: '#e0b05c',
    wall0: '#2c2340', wall1: '#5a4560', wall2: '#a87a74', wall3: '#f0b888', lamp: '#ffd166',
    near0: '#120f20', near1: '#251f35', near2: '#54404a', cloak: '#c8453f', cloakD: '#7a2c40', bird: '#231d38',
  },
  'Three values': {
    sky0: '#8f8f98', sky1: '#8f8f98', sky2: '#e9e6da', sky3: '#e9e6da', sky4: '#e9e6da',
    orb: '#e9e6da', cloudD: '#8f8f98', cloudM: '#8f8f98', cloudL: '#8f8f98', cloudH: '#8f8f98',
    farD: '#8f8f98', farL: '#8f8f98', seaD: '#8f8f98', seaM: '#8f8f98', seaL: '#8f8f98', glint: '#e9e6da',
    foam: '#8f8f98', foamD: '#8f8f98',
    rock0: '#26262e', rock1: '#26262e', rock2: '#26262e', rock3: '#26262e', rock4: '#26262e',
    grassD: '#26262e', grassM: '#26262e', grassL: '#26262e', grassH: '#26262e',
    wall0: '#26262e', wall1: '#26262e', wall2: '#26262e', wall3: '#26262e', lamp: '#e9e6da',
    near0: '#26262e', near1: '#26262e', near2: '#26262e', cloak: '#26262e', cloakD: '#26262e', bird: '#26262e',
  },
  'Block-in': {
    sky0: '#56507a', sky1: '#56507a', sky2: '#e08a6c', sky3: '#e08a6c', sky4: '#ffc987',
    orb: '#ffc987', cloudD: '#7c5678', cloudM: '#7c5678', cloudL: '#7c5678', cloudH: '#7c5678',
    farD: '#7a5f86', farL: '#7a5f86', seaD: '#46527e', seaM: '#46527e', seaL: '#46527e', glint: '#ffc987',
    foam: '#46527e', foamD: '#46527e',
    rock0: '#3a2d47', rock1: '#3a2d47', rock2: '#3a2d47', rock3: '#a86a62', rock4: '#a86a62',
    grassD: '#47503f', grassM: '#47503f', grassL: '#47503f', grassH: '#47503f',
    wall0: '#5a4560', wall1: '#5a4560', wall2: '#f0b888', wall3: '#f0b888', lamp: '#ffc987',
    near0: '#120f20', near1: '#120f20', near2: '#120f20', cloak: '#c8453f', cloakD: '#c8453f', bird: '#3a2d47',
  },
  Moonlit: {
    sky0: '#0c1128', sky1: '#16203f', sky2: '#26365c', sky3: '#40597f', sky4: '#7f9fb8',
    orb: '#f3f7ec', cloudD: '#141c38', cloudM: '#243355', cloudL: '#4a6488', cloudH: '#a9c4cf',
    farD: '#26365c', farL: '#3d547c', seaD: '#101a36', seaM: '#1c2b4e', seaL: '#30466f', glint: '#c9dede',
    foam: '#b4cdd6', foamD: '#4a6488',
    rock0: '#090b1a', rock1: '#141a33', rock2: '#26304f', rock3: '#46597a', rock4: '#7893a8',
    grassD: '#0f1a2a', grassM: '#1c2f3c', grassL: '#3c5860', grassH: '#7893a0',
    wall0: '#0e1226', wall1: '#232c4a', wall2: '#50638a', wall3: '#a3bac6', lamp: '#ffc95c',
    near0: '#05060f', near1: '#0d1122', near2: '#26304f', cloak: '#a03a44', cloakD: '#4d2338', bird: '#070916',
  },
}

const LIGHT: [number, number, number] = [-0.8, 0.25, 0.5]
const bank = (list: Puff[], w: number, h: number, flat: number, salt: number) =>
  tidy(puffs(w, h, list, { light: LIGHT, cuts: [0.05, 0.42, 0.8], rag: 1.2, leaf: 0.35, grain: 0.22, flat, salt }), 2)
// A dark shelf of cloud above, lit from below, open sky under it: that opening frames the tower.
const shelf = tidy(
  puffs(200, 30, Array.from({ length: 40 }, (_, i): Puff => {
    const x = (i * 5.3) % 212 - 6
    return [x, 3 + Math.sin((x / 200) * Math.PI * 4) * 4 + hash(i, 1) * 3, 6 + hash(i, 2) * 4, hash(i, 3) * 5]
  }).flatMap(([x, y, r, z]): Puff[] => [[x, y, r, z], [x + 200, y, r, z], [x - 200, y, r, z]]),
  { light: [-0.35, 0.9, 0.12], cuts: [0.3, 0.72, 0.93], rag: 1.4, leaf: 0.3, grain: 0.25, salt: 4 }), 2)
const small = tidy(
  puffs(60, 16, [[5, 11, 2], [11, 10, 3], [17, 8, 4, 1], [22, 7, 4, 2], [29, 9, 3.4, 1], [36, 10, 3.2], [43, 11, 2.6, 1], [50, 11, 2], [55, 11, 1.4]],
    { light: [-0.7, 0.55, 0.35], cuts: [0.1, 0.5, 0.85], rag: 1, leaf: 0.4, grain: 0.25, flat: 11, salt: 9 }), 2)

// --- the cliff: an outline first, then blocks of rock inside it ---
const cliffTop = (x: number) => (x < 84 ? 46 - (x - 76) * 0.7 : x < 124 ? 39.5 + Math.sin(x * 0.2) * 0.7 : 39.5 - (x - 124) * 0.3) + noise(x * 0.4, 3) * 1.4
const cliffLeft = (y: number) => 77 - Math.max(0, y - 44) * 0.42 + (noise(y * 0.35, 8) - 0.5) * 5 - (y > 68 ? (y - 68) * 1.2 : 0)
const cliff = tidy(
  bake(W, H, (x, y) => {
    if (y < cliffTop(x) || x < cliffLeft(y) || y > 79 + noise(x * 0.3, 2) * 2) return -1
    let v = crag(x, y, { bw: 11, bh: 17, salt: 6, lean: 0.25 })
    if (x > 124 + rough(y * 0.2, 1) * 14 && v > 1) v-- // turns away from the sun
    if (y > 72 + noise(x * 0.35, 19) * 4 - 2 && v > 0) v-- // wet and dark near the water
    if (x - cliffLeft(y) < 2.5 && v > 0) v = 4
    return v
  }), 1, 2,
)
const turf = bake(W, H, (x, y) => {
  const top = cliffTop(x)
  const d = y - top
  const drip = 3 + noise(x * 0.5, 12) * 4 + (x > 126 ? 2 : 0)
  if (x < 77 || d < 0 || d > drip) return -1
  if (d < 1) return x < 128 ? 3 : 2
  return d > drip - 1.6 ? 0 : noise2(x * 0.35, y * 0.7, 5) > 0.55 ? 2 : 1
})

const tower = [
  '.....33..........',
  '....3221.........',
  '....3221....1....',
  '....32210..110...',
  '....32221.2110...',
  '...33222111110...',
  '...32221111110...',
  '...32210001110...',
  '...32210001110...',
  '...32220011100...',
  '...32221111100...',
  '..3332222111100..',
  '..3222211111000..',
  '...22111110000...',
  '...32222111100...',
  '...33222111110...',
  '...32222111100...',
  '...3222L111100...',
  '...322LLL11110...',
  '...322LLL11100...',
  '...322LLL11100...',
  '...32222111110...',
  '...33221111100...',
  '...32222111100...',
  '...32222111100...',
  '..332221111110...',
  '..322221111100...',
  '..322222111100...',
  '..332220011110...',
  '..322200001100...',
  '..32220000110022.',
  '.332220000110032.',
]
const wallBit = ['..32........', '.3221...3...', '.322110321..', '32221132211.', '322211322110']

// Hood, cloak and boots. Only the cloak changes between the frames.
const hood = ['...RR.......', '..RRRR......', '..RkkR......', '..rRRr......']
const walker = [
  [...hood, '.rrrrrr.....', '.rrRrrrr....', '.rrRrrrrr...', '.rrRrrrRrr..', '.rrRrrRR.rr.', '.rrRRr......', '..kk.kk.....', '..kk.kk.....'],
  [...hood, '.rrrrrr.....', '.rrRrrrrrr..', '.rrRrrrrrrr.', '.rrRrrRR.rrr', '.rrRrrR.....', '.rrRRr......', '..kk.kk.....', '..kk.kk.....'],
  [...hood, '.rrrrrr.....', '.rrRrrr.....', '.rrRrrrr....', '.rrRrrrrr...', '.rrRrrRrrr..', '.rrRRr.Rrr..', '..kk.kk.....', '..kk.kk.....'],
]

export default {
  title: 'Ruined tower by the sea',
  w: W,
  h: H,
  fps: 12,
  loop: 480,
  palettes,
  layers: [
    {
      name: 'Sky',
      note: 'Five steps. The lightest one sits at the horizon, right behind the story.',
      draw: (p, { c }) => {
        p.gradient(0, SEA + 1, [c.sky0, c.sky1, c.sky2, c.sky3, c.sky4], 0.3)
      },
    },
    {
      name: 'Sun',
      note: 'Low and off center. Everything in the picture is lit from this side.',
      draw: (p, { c }) => {
        p.dither(SUN - 30, 34, 60, 27, c.sky4, (x, y) => 1.05 - Math.hypot((x - SUN) / 26, (y - 53) / 13))
        p.disc(SUN, 53, 5.4, c.orb)
      },
    },
    {
      name: 'Clouds',
      note: 'A dark shelf on top, small lit clouds below. Two layers, two speeds.',
      draw: (p, f) => {
        const r = ramp(f.c, 'cloudD', 'cloudM', 'cloudL', 'cloudH')
        for (const [x, y, flip] of [[30, 28, 0], [96, 33, 1], [165, 24, 1]]) stamp(p, small, r, ((x + cycle(f, 1) * 220) % 220) - 60, y, { flipX: !!flip })
        stamp(p, shelf, r, cycle(f, 1) * 200, -4, { wrap: true })
      },
    },
    {
      name: 'Far coast',
      note: 'One pale shape. It only says: the sea goes on behind the cliff.',
      draw: (p, { c }) => {
        for (let x = 0; x < 48; x++) {
          const y = SEA - (48 - x) * 0.16 - noise(x * 0.25, 5) * 2.4
          for (let k = Math.round(y); k < SEA; k++) p.px(x, k, k === Math.round(y) && noise(x * 0.4, 6) > 0.35 ? c.farL : c.farD)
        }
      },
    },
    {
      name: 'Sea',
      note: 'Dashes get longer and further apart toward us. That spacing is the perspective.',
      draw: (p, f) => {
        const { c } = f
        p.rect(0, SEA, W, H - SEA, c.seaD)
        for (let y = SEA; y < H; y++) {
          const d = y - SEA
          const near = 0.5 + d * 0.09
          for (let x = 0; x < W; x++) {
            // swell: a slow band pattern that rolls toward the shore
            const s = Math.sin(d * 1.35 - (f.t / f.loop) * Math.PI * 2 * 10 + rough(x * 0.05, d * 0.3, 3) * 5)
            const n = noise2(x / (5 * near), y, 14)
            if (s > 0.1 && n > 0.42) p.px(x, y, d < 5 ? c.seaL : c.seaM)
          }
          for (let i = 0; i < 3; i++) {
            const on = wave(f, 8 + ((y + i) % 7), hash(y, 40 + i)) > -0.1
            const len = 1 + Math.floor(hash(y, 44 + i) * (2 + d * 0.35))
            if (on && (d < 3 || (y + i) % 3)) p.rect(SUN + (hash(y, 42 + i) - 0.5) * (7 + d * 0.75) - len / 2, y, len, 1, c.glint)
          }
        }
      },
    },
    {
      name: 'Sea stack',
      note: 'A small echo of the cliff. It gives the eye a step across the water.',
      draw: (p, f) => {
        const { c } = f
        const shape = ['...34....', '..3432...', '..33211..', '.332210..', '.3322100.', '.33211000', '332211000', '322110000']
        p.sprite(shape, { 0: c.rock0, 1: c.rock1, 2: c.rock2, 3: c.rock3, 4: c.rock4 }, 27, 58)
        const s = wave(f, 12, 0.2) > 0 ? 1 : 0
        p.rect(26 - s, 66, 11 + s * 2, 1, c.foam)
        p.rect(28 + s, 67, 7, 1, c.foamD)
      },
    },
    {
      name: 'Cliff',
      note: 'Leaning blocks: a lit left side, a face and a dark right side on each.',
      draw: (p, { c }) => {
        stamp(p, cliff, ramp(c, 'rock0', 'rock1', 'rock2', 'rock3', 'rock4'), 0, 0)
        stamp(p, turf, ramp(c, 'grassD', 'grassM', 'grassL', 'grassH'), 0, 0)
      },
    },
    {
      name: 'Surf',
      note: 'Foam climbs the rock fast, hangs for a moment and slides back slowly.',
      draw: (p, f) => {
        const { c } = f
        for (let x = 64; x < W; x++) {
          const edge = 78 + noise(x * 0.3, 2) * 2 - (x < 69 ? (69 - x) * 0.5 : 0)
          const u = cycle(f, 12, -x * 0.012)
          const up = u < 0.2 ? u / 0.2 : u < 0.35 ? 1 : 1 - (u - 0.35) / 0.65
          const hgt = Math.round(1 + up * (1.5 + noise(x * 0.45, 7) * 4))
          for (let k = 0; k < hgt; k++) p.px(x, edge - k, k > hgt - 2 && up < 0.8 ? c.foamD : c.foam)
          if (noise(x * 0.35, 21) > 0.3) p.px(x, edge + 1 + (up > 0.5 ? 1 : 0), c.foam)
          if (noise(x * 0.3, 22) > 0.55) p.px(x, edge + 3, c.foamD)
        }
        // spray at the point that faces the swell
        for (let i = 0; i < 12; i++) {
          const u = cycle(f, 12, -0.78) * 2.2 - hash(i, 71) * 0.35
          if (u < 0 || u > 1) continue
          p.px(68 - hash(i, 72) * 11 * u, 76 - (hash(i, 73) * 13 + 5) * 4 * u * (1 - u) + u * 3, i % 3 ? c.foam : c.foamD)
        }
      },
    },
    {
      name: 'Tower',
      note: 'The focal point: the hardest edges, straight lines and the only lit window.',
      draw: (p, f) => {
        const { c } = f
        const lamp = timeline(f.t, [[c.lamp, 26], [c.wall3, 2], [c.lamp, 9], [c.wall3, 3]] as [string, number][])
        const cols = { 0: c.wall0, 1: c.wall1, 2: c.wall2, 3: c.wall3, L: lamp }
        p.sprite(wallBit, cols, 117, 36)
        p.sprite(tower, cols, 99, 9)
        p.sprite(['.g..gg..g..g....g.', 'gGgGggGgGGggGg.gGg'], { g: c.grassL, G: c.grassM }, 99, 39)
      },
    },
    {
      name: 'Birds',
      note: 'Three frames of flapping, then a long glide. They circle the tower.',
      draw: (p, f) => {
        const glide = ['u...u', '.uuu.', '.....']
        const frames = [['u...u', '.u.u.', '..u..'], glide, ['.....', '.uuu.', 'u...u'], glide]
        for (let i = 0; i < 5; i++) {
          const a = (cycle(f, i % 2 ? 2 : 3, i * 0.21)) * Math.PI * 2
          const x = 106 + Math.cos(a) * (20 + i * 5)
          const y = 14 + i * 2 + Math.sin(a) * (4 + i)
          const beat = (f.t + i * 13) % 40
          p.sprite(frames[beat < 16 ? Math.floor(beat / 2) % 4 : 1], { u: f.c.bird }, x, y)
        }
      },
    },
    {
      name: 'Near ledge',
      note: 'Almost black, with a thin lit rim. A dark corner makes the light look brighter.',
      draw: (p, f) => {
        const { c } = f
        const top = (x: number) => 74 + (x > 34 ? (x - 34) ** 1.35 * 0.13 : Math.sin(x * 0.12) * 1.2) + noise(x * 0.35, 31) * 1.6
        for (let x = 0; x < 92; x++) {
          const y0 = Math.round(top(x))
          for (let y = y0; y < H; y++) p.px(x, y, y - y0 < 1 ? c.near2 : y - y0 < 4 + noise(x * 0.3, 33) * 4 ? c.near1 : c.near0)
        }
        for (let i = 0; i < 46; i++) {
          const x = hash(i, 34) * 84
          if (Math.abs(x - 26) < 7) continue
          const tall = 2 + hash(i, 35) * (x < 16 ? 11 : 5)
          for (let k = 0; k < tall; k++) {
            const u = k / tall
            p.px(x + (wave(f, 10, x * 0.02) * 1.3 + 1.6) * u * u * (tall / 6), top(x) - k, u > 0.6 && i % 2 ? c.near2 : c.near1)
          }
        }
      },
    },
    {
      name: 'Traveler',
      note: 'Twelve pixels tall. One small person tells you how big everything else is.',
      draw: (p, f) => {
        const { c } = f
        const i = timeline(f.t, [[0, 5], [1, 4], [2, 5], [1, 4], [0, 4], [2, 4], [1, 4]] as [number, number][])
        p.line(20, 61, 20, 75, c.near0)
        p.px(20, 61, c.near2)
        p.sprite(walker[i], { k: c.near0, r: c.cloak, R: c.cloakD }, 20, 63)
      },
    },
  ],
} satisfies SceneDef
