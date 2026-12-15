import { defineConfig } from 'vitepress'
import { sidebar } from './theme/menu'

/** O app (downloads, issues). */
const REPO = 'https://github.com/joshsegatt/FramesUI'
/** Este repositório: o site e a documentação. */
const WEB = 'https://github.com/joshsegatt/framesUIweb'
/** Endereço no ar. Mudar para framesui.org é trocar esta linha (e public/CNAME). */
const SITE = 'https://joshsegatt.github.io/framesUIweb/'
const base = new URL(SITE).pathname
const ABOUT = 'AI images and video on your own computer. No cloud, no subscription: your graphics card does the work.'

export default defineConfig({
  base,
  lang: 'en',
  title: 'FramesUI',
  description: ABOUT,
  appearance: 'force-dark',
  cleanUrls: true,
  // only guide/ is the docs; the repo's own notes are not pages
  srcExclude: ['README.md', 'DESIGN.md', 'PRODUCT.md'],
  lastUpdated: true,
  // the landing page (public/index.html) is the home of the site; the docs live under /guide/
  sitemap: { hostname: SITE, transformItems: items => [{ url: '' }, ...items] },
  vite: {
    plugins: [{
      name: 'landing-at-root',
      // in dev, VitePress would answer / with its own 404: hand it the landing page instead
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === '/') { res.statusCode = 302; res.setHeader('Location', base); return res.end() }
          if (req.url === base || req.url?.startsWith(`${base}?`)) req.url = `${base}index.html`
          next()
        })
      },
    }],
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['link', { rel: 'apple-touch-icon', href: `${base}icon.png` }],
    ['meta', { name: 'theme-color', content: '#0a0a0c' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'FramesUI' }],
    ['meta', { property: 'og:image', content: `${SITE}media/en/home.jpg` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ],
  transformPageData(page) {
    page.frontmatter.head ??= []
    page.frontmatter.head.push(
      ['meta', { property: 'og:title', content: page.title && page.title !== 'FramesUI' ? `${page.title} · FramesUI` : 'FramesUI' }],
      ['meta', { property: 'og:description', content: page.description || ABOUT }],
      ['link', { rel: 'canonical', href: `${SITE}${page.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')}` }],
    )
  },
  themeConfig: {
    search: { provider: 'local', options: { translations: { button: { buttonText: 'Search the docs', buttonAriaLabel: 'Search the docs' } } } },
    sidebar: sidebar(),
    outline: [2, 3],
    socialLinks: [{ icon: 'github', link: REPO }],
    editLink: { pattern: `${WEB}/edit/main/:path`, text: 'Suggest a change to this page' },
    footer: { message: 'Free software under the GPL-3.0. The engine is ComfyUI, used with no changes.' },
  },
})
