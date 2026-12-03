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
    text: `${m.id} · ${m.title}`,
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
  },
  themeConfig: {
    courseRepo,
    logo: '/favicon.svg',
    nav: [
      { text: 'Start', link: '/start/' },
      { text: 'Modules', link: '/progress' },
      { text: 'Sketchbook', link: '/sketchbook' },
      { text: 'Capstone', link: '/modules/14-capstone/' },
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
