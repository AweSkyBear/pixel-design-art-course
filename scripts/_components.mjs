// Finds the course components in a lesson and evaluates their bound attributes as JavaScript.
export function componentData(text) {
  const out = []
  const prose = text.replace(/^(`{3,})[\s\S]*?^\1/gm, (m) => m.replace(/[^\n]/g, ' ')) // ignore code fences
  for (const m of prose.matchAll(/<(PixelArt|PixelAnim|PixelPlayer|PixelScene|PixelEditor|Quiz|PaletteSwatch)\b((?:\s+[:\w-]+(?:="[^"]*")?)*)\s*\/>/g)) {
    const c = { tag: m[1], line: prose.slice(0, m.index).split('\n').length, raw: m[0] }
    for (const a of m[2].matchAll(/(:?)([\w-]+)(?:="([^"]*)")?/g)) {
      if (!a[1]) c[a[2]] = a[3] ?? true
      else
        try {
          c[a[2]] = new Function(`return (${a[3].replace(/&amp;/g, '&').replace(/&quot;/g, '"')})`)()
        } catch (e) {
          c.error = `:${a[2]} does not parse: ${e.message}`
        }
    }
    out.push(c)
  }
  return out
}
