import { defineConfig, type DefaultTheme } from 'vitepress'
import { modules, reference, lessonPath } from './course'

// For GitHub Pages project sites set DOCS_BASE=/<repo-name>/ (the deploy workflow does this automatically).
const base = process.env.DOCS_BASE || '/'
const courseRepo = process.env.COURSE_REPO || 'https://github.com/YOUR-USER/pixel-craft'

const sidebar: DefaultTheme.SidebarItem[] = [
  {
    text: '🧭 Your progress',
    link: '/progress',
  },
  ...modules.map((m) => ({
    text: `${m.advanced ? '★ ' : ''}${m.id} · ${m.title}`,
    collapsed: m.id !== '00',
    items: m.lessons.map((l) => ({
      text: l.slug === 'lab' ? `🧪 ${l.title}` : l.title,
      link: lessonPath(m, l),
    })),
  })),
  {
    text: `📚 ${reference.title}`,
    collapsed: true,
    items: reference.pages.map((p) => ({
      text: p.title,
      link: p.slug === 'index' ? reference.base : reference.base + p.slug,
    })),
  },
]

export default defineConfig({
  title: 'Pixel Craft',
  description: 'Pixel art from your first pixel to finished game assets — a free, hands-on course.',
  base,
  cleanUrls: true,
  lang: 'en-US',
  srcExclude: ['**/SPEC.md', '**/README.md'],
  lastUpdated: false,
  head: [
    ['link', { rel: 'icon', href: `${base}favicon.svg` }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;600;700&display=swap',
      },
    ],
  ],
  markdown: {
    lineNumbers: false,
    config(md) {
      // "- [ ] item" → a real checkbox (self-review checklists)
      md.core.ruler.after('inline', 'task-lists', (state) => {
        state.tokens.forEach((tok, i) => {
          const text = tok.children?.[0]
          if (tok.type !== 'inline' || state.tokens[i - 2]?.type !== 'list_item_open' || !text) return
          const m = /^\[( |x)\] /.exec(text.content)
          if (!m) return
          text.content = text.content.slice(4)
          const box = new state.Token('html_inline', '', 0)
          box.content = `<input type="checkbox" class="task"${m[1] === 'x' ? ' checked' : ''}> `
          tok.children!.unshift(box)
          state.tokens[i - 2].attrJoin('class', 'task-item')
        })
      })
    },
  },
  themeConfig: {
    courseRepo,
    logo: '/favicon.svg',
    nav: [
      { text: 'Start', link: '/start/' },
      { text: 'Modules', link: '/progress' },
      { text: 'Gallery', link: '/gallery' },
      { text: 'Sketchbook', link: '/sketchbook' },
      { text: 'Advanced', link: '/modules/15-sceneries/' },
      { text: 'Reference', link: '/reference/' },
    ],
    sidebar,
    search: { provider: 'local' },
    outline: { level: [2, 3], label: 'On this page' },
    socialLinks: [{ icon: 'github', link: courseRepo }],
    footer: {
      message: 'Free & open course. Text, animated pixel walkthroughs, curated videos and in-browser practice canvases.',
    },
    docFooter: { prev: 'Previous', next: 'Next' },
  },
} as any)
