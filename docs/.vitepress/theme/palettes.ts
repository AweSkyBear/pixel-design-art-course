// Named palettes used across the course. All of them are original to this course (free to use,
// CC0) except where noted as a generic convention (1-bit, 4-shade green).
// Use them with <PixelEditor palette="craft16" /> or <PaletteSwatch name="craft16" />.

export const palettes: Record<string, { title: string; colors: string[]; note: string }> = {
  craft16: {
    title: 'Craft 16',
    note: 'The course default: hue-shifted ramps for skin, foliage, water, wood, metal and fire.',
    colors: [
      '#1a1423', // ink (outline)
      '#3d2b4a', // deep purple shadow
      '#6b4e71', // dusk
      '#a8a0b8', // light grey-lilac
      '#f4f1e8', // paper white
      '#7a2e3a', // dark red
      '#c83f49', // red
      '#f08a4b', // orange
      '#ffd166', // yellow
      '#2e5c4b', // deep green
      '#4d9b54', // green
      '#a7d468', // light green
      '#1f3f6e', // deep blue
      '#3b7dd8', // blue
      '#7fd1e8', // sky
      '#d9a066', // skin / sand
    ],
  },
  ramp8: {
    title: 'Ramp 8',
    note: 'A tiny palette with one warm and one cool ramp, ideal for shading practice.',
    colors: ['#141018', '#3b2440', '#7a3b4a', '#c46a4f', '#f2b37a', '#2d4a6b', '#5f97b8', '#e8eef2'],
  },
  grey5: {
    title: 'Value 5',
    note: 'Five evenly spaced greys. Use it to practice value before color.',
    colors: ['#111111', '#4a4a4a', '#808080', '#b6b6b6', '#eeeeee'],
  },
  green4: {
    title: 'Handheld 4',
    note: 'Four shades of green, the classic monochrome-handheld convention.',
    colors: ['#0f2a1a', '#306b40', '#8cbf5a', '#d8f0a0'],
  },
  onebit: {
    title: '1-bit',
    note: 'Black and white. Forces you to design with shape and pattern alone.',
    colors: ['#000000', '#ffffff'],
  },
  dusk24: {
    title: 'Dusk 24',
    note: 'A larger palette for scenes: hue-shifted ramps from midnight blues to warm sunset tones.',
    colors: [
      '#0d0b14', '#1c1a2e', '#2f2d4a', '#4a4a6e', '#6f7397', '#a3aac4', '#dfe3ee',
      '#3a1f2b', '#6e2f3a', '#a8463e', '#d9733f', '#f2a65a', '#ffd48a',
      '#1f3b2f', '#2f6145', '#4e8a52', '#8ab858', '#cde37a',
      '#163a5c', '#2a6f97', '#4fa3c7', '#9ad7e6',
      '#8a5a44', '#d8a982',
    ],
  },
}

export function resolvePalette(p: string | string[] | undefined): string[] {
  if (Array.isArray(p)) return p
  return palettes[p ?? 'craft16']?.colors ?? palettes.craft16.colors
}
