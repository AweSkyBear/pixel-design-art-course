// Single source of truth for the curriculum.
// The sidebar, progress tracking and "next lesson" navigation are all generated from this file.
// Every lesson listed here MUST exist as `docs/<base><slug>.md`.

export interface Lesson {
  slug: string // file name without .md ('index' = overview page)
  title: string
  minutes: number // estimated reading + walkthrough + practice time
}

export interface Module {
  id: string // '01'
  title: string
  base: string // url base, e.g. '/modules/01-pixels-canvas/'
  summary: string
  advanced?: boolean // Part 2: shown under its own sidebar heading
  lab?: boolean // module ends with a hands-on lab (lab.md with a <PixelEditor>)
  lessons: Lesson[]
}

export const modules: Module[] = [
  {
    id: '00',
    title: 'Start Here',
    base: '/start/',
    summary: 'How the course works, picking free tools, and learning to think in pixels.',
    lessons: [
      { slug: 'index', title: 'Welcome & how to learn', minutes: 8 },
      { slug: 'setup', title: 'Set up your tools', minutes: 20 },
      { slug: 'mindset', title: 'Thinking in pixels', minutes: 15 },
    ],
  },
  {
    id: '01',
    title: 'Pixels & Canvas',
    base: '/modules/01-pixels-canvas/',
    summary: 'What pixel art really is, choosing a canvas size, and scaling it without blur.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-what-is-pixel-art', title: 'What makes it pixel art', minutes: 15 },
      { slug: '02-canvas-resolution', title: 'Canvas size & resolution', minutes: 15 },
      { slug: '03-scaling-display', title: 'Scaling & displaying pixel art', minutes: 15 },
      { slug: '04-first-sprite', title: 'Your first sprite, start to finish', minutes: 20 },
      { slug: 'lab', title: 'Lab: a 16×16 icon set', minutes: 60 },
    ],
  },
  {
    id: '02',
    title: 'Lines & Shapes',
    base: '/modules/02-lines-shapes/',
    summary: 'Pixel-perfect lines, clean curves, killing jaggies and drawing confident outlines.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-pixel-perfect-lines', title: 'Pixel-perfect lines & slopes', minutes: 18 },
      { slug: '02-curves-circles', title: 'Curves & circles', minutes: 18 },
      { slug: '03-jaggies-doubles', title: 'Jaggies, doubles & orphan pixels', minutes: 15 },
      { slug: '04-outlines', title: 'Outlines that hold a shape', minutes: 15 },
      { slug: 'lab', title: 'Lab: a clean shapes sheet', minutes: 60 },
    ],
  },
  {
    id: '03',
    title: 'Color & Palettes',
    base: '/modules/03-color/',
    summary: 'Hue, saturation and value, color ramps, hue shifting and building your own palette.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-hue-saturation-value', title: 'Hue, saturation & value', minutes: 15 },
      { slug: '02-value-first', title: 'Value first: contrast & readability', minutes: 15 },
      { slug: '03-color-ramps', title: 'Color ramps & hue shifting', minutes: 20 },
      { slug: '04-limited-palettes', title: 'Why limited palettes work', minutes: 15 },
      { slug: '05-building-a-palette', title: 'Building a palette from scratch', minutes: 20 },
      { slug: 'lab', title: 'Lab: your own 16-color palette', minutes: 75 },
    ],
  },
  {
    id: '04',
    title: 'Light & Shading',
    base: '/modules/04-shading/',
    summary: 'Light sources, form shading, avoiding pillow shading and banding, shadows and bounce light.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-light-and-form', title: 'Light, form & the light source', minutes: 15 },
      { slug: '02-shading-primitives', title: 'Shading spheres, cubes & cylinders', minutes: 20 },
      { slug: '03-pillow-shading-banding', title: 'Pillow shading & banding (and fixes)', minutes: 15 },
      { slug: '04-shadows-reflected-light', title: 'Cast shadows, occlusion & reflected light', minutes: 15 },
      { slug: 'lab', title: 'Lab: shade the primitives', minutes: 75 },
    ],
  },
  {
    id: '05',
    title: 'Anti-aliasing, Clusters & Dithering',
    base: '/modules/05-aa-dithering/',
    summary: 'Smoothing edges by hand, selective outlining, clean clusters and when to dither.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-anti-aliasing', title: 'Manual anti-aliasing', minutes: 18 },
      { slug: '02-selective-outlining', title: 'Selective outlining (sel-out)', minutes: 15 },
      { slug: '03-clusters-noise', title: 'Clusters, noise & clean pixel shapes', minutes: 15 },
      { slug: '04-dithering', title: 'Dithering: patterns, gradients & restraint', minutes: 18 },
      { slug: 'lab', title: 'Lab: polish a rough sprite', minutes: 60 },
    ],
  },
  {
    id: '06',
    title: 'Sprites & Readability',
    base: '/modules/06-sprites/',
    summary: 'Silhouettes, proportions at tiny sizes, character design, items and icons.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-silhouette-readability', title: 'Silhouette & readability', minutes: 15 },
      { slug: '02-proportions-small-sprites', title: 'Proportions at 8, 16 & 32 px', minutes: 18 },
      { slug: '03-character-design', title: 'Designing a character sprite', minutes: 20 },
      { slug: '04-items-icons', title: 'Items, pickups & icons', minutes: 15 },
      { slug: 'lab', title: 'Lab: a 32×32 hero', minutes: 90 },
    ],
  },
  {
    id: '07',
    title: 'Textures & Materials',
    base: '/modules/07-materials/',
    summary: 'Suggesting texture without noise: metal, glass, gems, wood, stone, foliage, hair and cloth.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-texture-principles', title: 'Texture principles: suggest, don’t draw', minutes: 15 },
      { slug: '02-metal-glass-gems', title: 'Metal, glass & gems', minutes: 18 },
      { slug: '03-wood-stone-ground', title: 'Wood, stone & ground', minutes: 18 },
      { slug: '04-foliage-hair-cloth', title: 'Foliage, hair & cloth', minutes: 18 },
      { slug: 'lab', title: 'Lab: a material swatch sheet', minutes: 75 },
    ],
  },
  {
    id: '08',
    title: 'Animation Fundamentals',
    base: '/modules/08-animation/',
    summary: 'Frames and timing, the principles of animation at low resolution, idles and onion skinning.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-frames-timing', title: 'Frames, timing & frame rate', minutes: 15 },
      { slug: '02-principles', title: 'Animation principles in pixels', minutes: 20 },
      { slug: '03-idle-animation', title: 'Idle animations that breathe', minutes: 15 },
      { slug: '04-onion-skin-workflow', title: 'Keyframes, in-betweens & onion skinning', minutes: 15 },
      { slug: 'lab', title: 'Lab: a bouncing ball & a breathing idle', minutes: 75 },
    ],
  },
  {
    id: '09',
    title: 'Character Animation',
    base: '/modules/09-character-animation/',
    summary: 'Walk and run cycles, jumps, attacks and smear frames, and sub-pixel animation.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-walk-cycle', title: 'The walk cycle', minutes: 20 },
      { slug: '02-run-jump', title: 'Runs & jumps', minutes: 18 },
      { slug: '03-attacks-smears', title: 'Attacks, impact & smear frames', minutes: 18 },
      { slug: '04-subpixel-animation', title: 'Sub-pixel animation', minutes: 15 },
      { slug: 'lab', title: 'Lab: a 4-direction walk cycle', minutes: 120 },
    ],
  },
  {
    id: '10',
    title: 'Tiles & Environments',
    base: '/modules/10-tiles/',
    summary: 'Tilesets, seamless tiles, autotiling and transitions, backgrounds and parallax.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-tile-basics', title: 'Tile basics & grids', minutes: 15 },
      { slug: '02-seamless-tiles', title: 'Seamless tiles without visible repeats', minutes: 18 },
      { slug: '03-autotiling-transitions', title: 'Autotiling & terrain transitions', minutes: 20 },
      { slug: '04-backgrounds-parallax', title: 'Backgrounds & parallax layers', minutes: 18 },
      { slug: 'lab', title: 'Lab: a grass-and-dirt tileset', minutes: 120 },
    ],
  },
  {
    id: '11',
    title: 'Effects & UI',
    base: '/modules/11-effects-ui/',
    summary: 'Explosions, fire, water and magic; pixel fonts, panels, buttons and HUD icons.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-vfx-basics', title: 'VFX basics: shape, timing & dissipation', minutes: 18 },
      { slug: '02-fire-water-magic', title: 'Fire, water, smoke & magic', minutes: 20 },
      { slug: '03-pixel-fonts', title: 'Pixel fonts & lettering', minutes: 15 },
      { slug: '04-ui-panels-icons', title: 'UI panels, 9-slices, buttons & HUDs', minutes: 18 },
      { slug: 'lab', title: 'Lab: an explosion and a HUD', minutes: 90 },
    ],
  },
  {
    id: '12',
    title: 'Perspective & Scenes',
    base: '/modules/12-scenes/',
    summary: 'Side-view, top-down and isometric projection, composition, lighting and atmosphere.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-perspectives', title: 'Side-view, top-down & three-quarter', minutes: 15 },
      { slug: '02-isometric', title: 'Isometric pixel art', minutes: 20 },
      { slug: '03-composition-lighting', title: 'Composition & scene lighting', minutes: 18 },
      { slug: '04-atmosphere-mood', title: 'Atmosphere, depth & mood', minutes: 15 },
      { slug: 'lab', title: 'Lab: an isometric room', minutes: 120 },
    ],
  },
  {
    id: '13',
    title: 'Workflow, Export & Engines',
    base: '/modules/13-workflow/',
    summary: 'Sprite sheets, export settings, crisp scaling on any screen, game engines and sharing your work.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-sprite-sheets-export', title: 'Sprite sheets, layers & export', minutes: 18 },
      { slug: '02-scaling-for-screens', title: 'Crisp on every screen', minutes: 15 },
      { slug: '03-game-engines', title: 'Pixel art in Godot, Unity & the web', minutes: 18 },
      { slug: '04-sharing-portfolio', title: 'Sharing, critique & your portfolio', minutes: 12 },
      { slug: 'lab', title: 'Lab: ship a sprite sheet', minutes: 60 },
    ],
  },
  {
    id: '14',
    title: 'Capstone: Tiny Quest',
    base: '/modules/14-capstone/',
    summary: 'Design and finish a cohesive mini game asset pack that uses everything you learned.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Capstone overview', minutes: 5 },
      { slug: '01-art-direction', title: 'Brief, art direction & style guide', minutes: 25 },
      { slug: '02-build', title: 'Build guide (milestones)', minutes: 30 },
      { slug: '03-polish-ship', title: 'Polish, present & ship', minutes: 20 },
    ],
  },
  {
    id: '15',
    title: 'Grand Sceneries',
    base: '/modules/15-sceneries/',
    summary: 'Plan and paint whole landscapes: skies, mountains, forests, water, cities and glowing interiors.',
    advanced: true,
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 4 },
      { slug: '01-planning-scenes', title: 'Planning a big scene', minutes: 22 },
      { slug: '02-skies-clouds', title: 'Skies, clouds & celestial light', minutes: 22 },
      { slug: '03-mountains-forests', title: 'Mountains, cliffs & forests', minutes: 24 },
      { slug: '04-water-reflections', title: 'Water, reflections & waterfalls', minutes: 24 },
      { slug: '05-cities-interiors', title: 'Night cities & glowing interiors', minutes: 24 },
      { slug: 'lab', title: 'Lab: a 128×72 landscape', minutes: 180 },
    ],
  },
  {
    id: '16',
    title: 'Living Worlds',
    base: '/modules/16-living-worlds/',
    summary: 'Make a still scene breathe: ambient loops, palette cycling, weather and a full day-night cycle.',
    advanced: true,
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 4 },
      { slug: '01-ambient-loops', title: 'Ambient loops & layered timing', minutes: 22 },
      { slug: '02-palette-cycling', title: 'Palette cycling', minutes: 22 },
      { slug: '03-weather', title: 'Rain, snow, fog & storms', minutes: 24 },
      { slug: '04-day-night', title: 'Day, night & light that moves', minutes: 22 },
      { slug: 'lab', title: 'Lab: bring a scene to life', minutes: 150 },
    ],
  },
  {
    id: '17',
    title: 'Advanced Character Animation',
    base: '/modules/17-advanced-animation/',
    summary: 'Capes and hair, combo attacks, creatures with wings and four legs, bosses and transformations.',
    advanced: true,
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 4 },
      { slug: '01-secondary-motion', title: 'Capes, hair & tails', minutes: 24 },
      { slug: '02-combo-attacks', title: 'Combo attacks that chain', minutes: 24 },
      { slug: '03-creatures', title: 'Four legs, wings & tentacles', minutes: 26 },
      { slug: '04-bosses', title: 'Bosses: big sprites in moving parts', minutes: 26 },
      { slug: '05-hurt-death-transform', title: 'Hurt, death & transformations', minutes: 22 },
      { slug: 'lab', title: 'Lab: a three-hit combo', minutes: 180 },
    ],
  },
  {
    id: '18',
    title: 'Cinematic Effects',
    base: '/modules/18-cinematic-vfx/',
    summary: 'Spells, lightning, giant explosions, hit-stop, screen shake and scene transitions.',
    advanced: true,
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 4 },
      { slug: '01-spell-anatomy', title: 'Anatomy of a spell', minutes: 22 },
      { slug: '02-lightning-beams', title: 'Lightning, beams & energy', minutes: 22 },
      { slug: '03-big-explosions', title: 'Explosions, debris & shockwaves', minutes: 24 },
      { slug: '04-screen-effects', title: 'Hit-stop, shake, flashes & transitions', minutes: 24 },
      { slug: 'lab', title: 'Lab: a summoning spell', minutes: 150 },
    ],
  },
  {
    id: '19',
    title: 'Final Project: Living Diorama',
    base: '/modules/19-diorama/',
    summary: 'Compose, animate and present one complete living scene: the centerpiece of your portfolio.',
    advanced: true,
    lessons: [
      { slug: 'index', title: 'Project overview', minutes: 6 },
      { slug: '01-concept', title: 'Concept, composition & palette', minutes: 30 },
      { slug: '02-build', title: 'Build guide (milestones)', minutes: 35 },
      { slug: '03-finish', title: 'Loop, polish & present', minutes: 25 },
    ],
  },
]

export const reference = {
  title: 'Reference',
  base: '/reference/',
  pages: [
    { slug: 'index', title: 'Reference home' },
    { slug: 'decision-guides', title: 'Decision guides' },
    { slug: 'cheatsheets', title: 'Cheat sheets' },
    { slug: 'palettes', title: 'Course palettes' },
    { slug: 'glossary', title: 'Glossary' },
    { slug: 'resources', title: 'Further resources' },
  ],
}

export function lessonPath(m: Module, l: Lesson): string {
  return l.slug === 'index' ? m.base : `${m.base}${l.slug}`
}

export const allLessons = modules.flatMap((m) =>
  m.lessons.map((l) => ({ module: m, lesson: l, path: lessonPath(m, l) })),
)
