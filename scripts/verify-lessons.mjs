// Checks that every lesson in docs/.vitepress/course.ts exists, every module has a SPEC.md,
// every lesson contains the required building blocks, and pixel rows are rectangular.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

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
    const isLesson = /^\d\d-/.test(slug) && m.id !== '14'
    if (isLesson) {
      if (!t.includes('<PixelPlayer')) warn(`${file}: no <PixelPlayer> walkthrough`)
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
