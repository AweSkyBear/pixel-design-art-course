// Checks that every lesson in docs/.vitepress/course.ts exists, every module has a SPEC.md,
// every lesson contains the required building blocks, and pixel rows are rectangular.
import { existsSync, readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { join, resolve } from 'node:path'
import { componentData } from './_components.mjs'

const src = readFileSync('docs/.vitepress/course.ts', 'utf8')
const modules = [...src.matchAll(/id: '(\d\d)',[\s\S]*?base: '([^']+)',[\s\S]*?lessons: \[([\s\S]*?)\n    \]/g)].map(
  (m) => ({ id: m[1], base: m[2], slugs: [...m[3].matchAll(/slug: '([^']+)'/g)].map((s) => s[1]) }),
)

let problems = 0
const warn = (msg) => {
  problems++
  console.log('✘ ' + msg)
}

/** Every :rows="[...]" array (and each frame / step rows) must have equal-length strings. */
function checkRows(file, text) {
  for (const m of text.matchAll(/rows: \[([^\]]*)\]|:rows="\[([^\]]*)\]"/g)) {
    const body = m[1] ?? m[2]
    const rows = [...body.matchAll(/'([^']*)'/g)].map((r) => [...r[1]].length)
    if (rows.length && new Set(rows).size > 1) {
      const line = text.slice(0, m.index).split('\n').length
      warn(`${file}:${line}: pixel rows have different lengths (${[...new Set(rows)].join(', ')})`)
    }
  }
  for (const m of text.matchAll(/:frames="\[([\s\S]*?)\]"\s*\/?>/g)) {
    for (const f of m[1].matchAll(/\[([^\[\]]*)\]/g)) {
      const rows = [...f[1].matchAll(/'([^']*)'/g)].map((r) => [...r[1]].length)
      if (rows.length && new Set(rows).size > 1) {
        const line = text.slice(0, m.index).split('\n').length
        warn(`${file}:${line}: animation frame rows have different lengths (${[...new Set(rows)].join(', ')})`)
      }
    }
  }
}

const editorIds = new Map()
/** Attributes parse, every pixel has a color, frames match in size, scenes and layer names exist. */
async function checkComponents(file, text) {
  for (const c of componentData(text)) {
    const bad = (msg) => warn(`${file}:${c.line}: <${c.tag}> ${msg}`)
    if (c.error) {
      bad(c.error)
      continue
    }
    if (/\n\s*\n/.test(c.raw)) bad('has a blank line inside the tag')
    const frames = c.tag === 'PixelArt' ? [c.rows] : c.tag === 'PixelAnim' ? c.frames.map((f) => f.rows ?? f) : c.tag === 'PixelPlayer' ? c.steps.map((s) => s.rows).filter(Boolean) : []
    const missing = new Set(frames.flat().join('').replace(/[. ]/g, '').split('').filter((ch) => !c.colors[ch]))
    if (missing.size) bad(`uses characters without a color: ${[...missing].join(' ')}`)
    if (new Set(frames.map((r) => `${r[0].length}x${r.length}`)).size > 1) bad('has frames of different sizes')
    if (c.tag === 'PixelEditor') {
      if (editorIds.has(c.id)) bad(`id "${c.id}" is already used in ${editorIds.get(c.id)}`)
      editorIds.set(c.id, file)
    }
    if (c.tag === 'Quiz') for (const q of c.questions) if (!q.options[q.answer]) bad(`quiz answer out of range: ${q.q}`)
    if (c.tag === 'PixelScene') {
      const path = `docs/.vitepress/scenes/${c.scene}.ts`
      if (!existsSync(path)) {
        bad(`scene "${c.scene}" does not exist`)
        continue
      }
      const def = (await import(pathToFileURL(resolve(path)).href)).default
      const names = def.layers.map((l) => l.name)
      for (const s of c.steps ?? []) {
        for (const n of s.show ?? []) if (!names.includes(n)) bad(`step shows unknown layer "${n}" (has: ${names.join(', ')})`)
        if (s.variant && !def.palettes[s.variant]) bad(`unknown palette "${s.variant}"`)
      }
      if (c.variant && !def.palettes[c.variant]) bad(`unknown palette "${c.variant}"`)
    }
  }
}

for (const m of modules) {
  const dir = join('docs', m.base)
  if (!existsSync(join(dir, 'SPEC.md'))) warn(`${dir}SPEC.md missing`)
  for (const slug of m.slugs) {
    const file = join(dir, `${slug}.md`)
    if (!existsSync(file)) {
      warn(`${file} missing`)
      continue
    }
    const t = readFileSync(file, 'utf8')
    checkRows(file, t)
    await checkComponents(file, t)
    const isLesson = /^\d\d-/.test(slug) && m.id !== '14' && m.id !== '19'
    if (isLesson) {
      if (!t.includes('<PixelPlayer') && !/<PixelScene[^>]*:steps=/.test(t)) warn(`${file}: no walkthrough (<PixelPlayer> or <PixelScene :steps>)`)
      if (+m.id >= 15 && !t.includes('<PixelScene')) warn(`${file}: advanced lesson without a <PixelScene>`)
      if (!t.includes('<Quiz')) warn(`${file}: no <Quiz>`)
      if (!/## Key takeaways/i.test(t)) warn(`${file}: no "Key takeaways" section`)
      const words = t.split(/\s+/).length
      if (words < 900) warn(`${file}: only ${words} words`)
    }
    if (slug === 'lab' && !t.includes('<PixelEditor')) warn(`${file}: no <PixelEditor>`)
  }
}
console.log(problems ? `\n${problems} problem(s)` : `✔ ${modules.length} modules look complete`)
process.exit(problems ? 1 : 0)
