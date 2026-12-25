// Renders a scene to a PNG so you can LOOK at it. Usage (from the project root):
//   node scripts/render-scene.mjs lakeside --out out.png                 6 frames spread over the loop
//   node scripts/render-scene.mjs lakeside --ticks 0,8,16 --scale 4 --cols 3 --variant Night --out out.png
//   node scripts/render-scene.mjs lakeside --show "Sky,Lake" --grey --cam 20 --out out.png
//   node scripts/render-scene.mjs --md docs/modules/x/01-y.md --out out.png   every PixelArt / PixelAnim / PixelPlayer in a lesson
import { deflateSync } from 'node:zlib'
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { componentData } from './_components.mjs'

const args = process.argv.slice(2)
const opt = (n, d) => (args.includes('--' + n) ? args[args.indexOf('--' + n) + 1] : d)

function png(w, h, rgb) {
  const crcT = Array.from({ length: 256 }, (_, n) => {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    return c >>> 0
  })
  const chunk = (type, data) => {
    const b = Buffer.concat([Buffer.from(type), data])
    let c = 0xffffffff
    for (const v of b) c = crcT[(c ^ v) & 255] ^ (c >>> 8)
    const len = Buffer.alloc(4)
    len.writeUInt32BE(data.length)
    const crc = Buffer.alloc(4)
    crc.writeUInt32BE((c ^ 0xffffffff) >>> 0)
    return Buffer.concat([len, b, crc])
  }
  const head = Buffer.alloc(13)
  head.writeUInt32BE(w, 0)
  head.writeUInt32BE(h, 4)
  head[8] = 8
  head[9] = 2
  const raw = Buffer.alloc(h * (w * 3 + 1))
  for (let y = 0; y < h; y++) rgb.copy(raw, y * (w * 3 + 1) + 1, y * w * 3, (y + 1) * w * 3)
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))])
}

/** images: { w, h, at(x, y) → 0xRRGGBB or -1 }[] laid out in a grid. */
function sheet(images, cols, scale, grey) {
  const gap = 6
  const rows = []
  for (let i = 0; i < images.length; i += cols) rows.push(images.slice(i, i + cols))
  const W = Math.max(...rows.map((r) => r.reduce((a, m) => a + m.w * scale + gap, gap)))
  const H = rows.reduce((a, r) => a + Math.max(...r.map((m) => m.h)) * scale + gap, gap)
  const rgb = Buffer.alloc(W * H * 3, 0x60)
  let oy = gap
  for (const r of rows) {
    let ox = gap
    for (const m of r) {
      for (let y = 0; y < m.h * scale; y++)
        for (let x = 0; x < m.w * scale; x++) {
          let c = m.at(Math.floor(x / scale), Math.floor(y / scale))
          if (c < 0) c = (Math.floor(x / 8) + Math.floor(y / 8)) % 2 ? 0xe3e3e8 : 0xf4f4f6
          if (grey) {
            const l = Math.round(0.2126 * (c >> 16) + 0.7152 * ((c >> 8) & 255) + 0.0722 * (c & 255))
            c = (l << 16) | (l << 8) | l
          }
          const i = ((oy + y) * W + ox + x) * 3
          rgb[i] = c >> 16
          rgb[i + 1] = (c >> 8) & 255
          rgb[i + 2] = c & 255
        }
      ox += m.w * scale + gap
    }
    oy += Math.max(...r.map((m) => m.h)) * scale + gap
  }
  return png(W, H, rgb)
}

const fromRows = (rows, colors) => ({
  w: Math.max(...rows.map((r) => r.length)),
  h: rows.length,
  at: (x, y) => {
    const ch = rows[y]?.[x]
    return !ch || ch === '.' || ch === ' ' ? -1 : parseInt((colors[ch] ?? '#ff00ff').slice(1), 16)
  },
})

const out = opt('out', 'scene.png')
if (opt('md')) {
  const images = []
  for (const c of componentData(readFileSync(opt('md'), 'utf8'))) {
    if (c.tag === 'PixelArt') images.push(fromRows(c.rows, c.colors))
    if (c.tag === 'PixelAnim') for (const f of c.frames) images.push(fromRows(f.rows ?? f, c.colors))
    if (c.tag === 'PixelPlayer') for (const s of c.steps) if (s.rows) images.push(fromRows(s.rows, c.colors))
  }
  if (!images.length) throw new Error('No inline pixel figures in that file')
  writeFileSync(out, sheet(images, +opt('cols', 6), +opt('scale', 6), args.includes('--grey')))
  console.log(`${images.length} figures → ${out}`)
} else {
  const { renderScene } = await import(pathToFileURL(resolve('docs/.vitepress/scenes/_painter.ts')).href)
  const def = (await import(pathToFileURL(resolve(`docs/.vitepress/scenes/${args[0]}.ts`)).href)).default
  const n = +opt('frames', 6)
  const ticks = opt('ticks') ? opt('ticks').split(',').map(Number) : Array.from({ length: n }, (_, i) => Math.floor((i * def.loop) / n))
  const images = ticks.map((t) => {
    const p = renderScene(def, t, { variant: opt('variant'), cam: +opt('cam', 0), show: opt('show')?.split(',').map((s) => s.trim()) })
    return { w: p.w, h: p.h, at: (x, y) => p.buf[y * p.w + x] }
  })
  writeFileSync(out, sheet(images, +opt('cols', 2), +opt('scale', 4), args.includes('--grey')))
  console.log(`${def.title} ${def.w}×${def.h}, ticks ${ticks.join(', ')} of ${def.loop} → ${out}`)
}
