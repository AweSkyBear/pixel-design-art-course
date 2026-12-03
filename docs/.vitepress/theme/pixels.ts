// Shared helpers for the pixel components.
//
// Art is authored as an array of equal-length strings ("rows"). Every character is one pixel and
// maps to a color through a `colors` object, e.g. { k: '#1a1423', r: '#c83f49' }.
// '.' and ' ' are always transparent. Short rows are padded with transparency.

export type Colors = Record<string, string>
export type Grid = (string | null)[][] // [y][x] → hex color or null (transparent)

export function parseRows(rows: string[] | undefined, colors: Colors): Grid {
  if (!rows || !rows.length) return []
  const w = Math.max(...rows.map((r) => [...r].length))
  return rows.map((r) => {
    const chars = [...r]
    const line: (string | null)[] = []
    for (let x = 0; x < w; x++) {
      const ch = chars[x]
      line.push(ch === undefined || ch === '.' || ch === ' ' ? null : (colors[ch] ?? '#ff00ff'))
    }
    return line
  })
}

export function sizeOf(grid: Grid) {
  return { w: grid[0]?.length ?? 0, h: grid.length }
}

/** Merge horizontal runs of equal color into rects (fewer SVG nodes). */
export function toRuns(grid: Grid) {
  const out: { x: number; y: number; w: number; c: string }[] = []
  grid.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const c = row[x]
      if (!c) {
        x++
        continue
      }
      let w = 1
      while (x + w < row.length && row[x + w] === c) w++
      out.push({ x, y, w, c })
      x += w
    }
  })
  return out
}

/** Pixels that differ between two grids of the same size. */
export function diff(a: Grid | undefined, b: Grid): [number, number][] {
  const out: [number, number][] = []
  b.forEach((row, y) =>
    row.forEach((c, x) => {
      if ((a?.[y]?.[x] ?? null) !== c) out.push([x, y])
    }),
  )
  return out
}

/** A pixel size that makes art of `n` pixels about `target` CSS px wide, as an integer. */
export function autoScale(n: number, target = 256, min = 2, max = 24) {
  return Math.max(min, Math.min(max, Math.floor(target / Math.max(1, n))))
}

let uidCounter = 0
export const uid = (p: string) => `${p}${++uidCounter}${Math.random().toString(36).slice(2, 6)}`
