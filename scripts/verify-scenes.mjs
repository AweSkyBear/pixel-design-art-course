// Checks every scene: loops without a jump, is deterministic, really moves, stays in its palette and is fast enough.
// Usage: node scripts/verify-scenes.mjs [scene …]
import { readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const dir = resolve('docs/.vitepress/scenes')
const load = (f) => import(pathToFileURL(resolve(dir, f)).href)
const { renderScene, hex } = await load('_painter.ts')
const ids = process.argv.slice(2)
const files = ids.length ? ids.map((i) => i + '.ts') : readdirSync(dir).filter((f) => f.endsWith('.ts') && !f.startsWith('_'))
let problems = 0
for (const file of files) {
  const bad = (m) => (problems++, console.log(`✘ ${file}: ${m}`))
  try {
    const d = (await load(file)).default
    if (d.w > 320 || d.h > 180) bad('bigger than 320×180')
    if (new Set(d.layers.map((l) => l.name)).size !== d.layers.length) bad('layer names must be unique')
    const roles = Object.keys(Object.values(d.palettes)[0]).sort().join()
    let slowest = 0
    let max = 0
    for (const [variant, pal] of Object.entries(d.palettes)) {
      if (Object.keys(pal).sort().join() !== roles) bad(`palette ${variant} has different roles`)
      const at = (t) => renderScene(d, t, { variant }).buf
      const a = at(0)
      const end = at(d.loop)
      let jump = 0
      a.forEach((v, i) => (jump += v !== end[i]))
      if (jump) bad(`${variant}: ${jump} pixels jump where the loop restarts`)
      if (at(7).join() !== at(7).join()) bad(`${variant}: the same tick renders differently (Math.random or stored state?)`)
      const allowed = new Set(Object.values(pal).map(hex))
      const seen = new Set()
      const looks = new Set()
      let empty = 0
      for (let i = 0; i < 16; i++) {
        // best of three, so other programs on the computer do not make a scene look slow
        let b
        let ms = Infinity
        for (let k = 0; k < 3; k++) {
          const t0 = performance.now()
          b = at(Math.floor((i * d.loop) / 16))
          ms = Math.min(ms, performance.now() - t0)
        }
        if (i > 2) slowest = Math.max(slowest, ms)
        for (const v of b) v < 0 ? empty++ : seen.add(v)
        looks.add(b.join())
      }
      max = Math.max(max, seen.size)
      if (looks.size < 3) bad(`${variant}: hardly moves (${looks.size} different frames)`)
      if (empty) bad(`${variant}: ${Math.round(empty / 16)} unpainted pixels per frame; paint a background`)
      const extra = [...seen].filter((v) => !allowed.has(v))
      if (extra.length) bad(`${variant}: ${extra.length} colors outside the palette, e.g. #${extra[0].toString(16).padStart(6, '0')}`)
      if (seen.size > 48) bad(`${variant}: ${seen.size} colors (max 48)`)
    }
    if (slowest > 40) bad(`slow: ${slowest.toFixed(0)} ms for one frame (max 40)`)
    console.log(`  ${file.padEnd(28)} ${d.w}×${d.h}  ${(d.loop / d.fps).toFixed(1)} s loop  ${max} colors  ${Object.keys(d.palettes).length} palettes  ${slowest.toFixed(1)} ms`)
  } catch (e) {
    bad(e.stack.split('\n').slice(0, 3).join(' '))
  }
}
console.log(problems ? `\n${problems} problem(s)` : `✔ ${files.length} scenes OK`)
process.exitCode = problems ? 1 : 0
