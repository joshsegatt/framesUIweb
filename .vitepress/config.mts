import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vitepress'
import { renderPt } from './landing-pt'
import { sidebar } from './theme/menu'

/** O app (downloads, issues). */
const REPO = 'https://github.com/joshsegatt/FramesUI'
/** Este repositório: o site e a documentação. */
const WEB = 'https://github.com/joshsegatt/framesUIweb'
/** Endereço no ar (o domínio também está em public/CNAME e nas Pages do GitHub). */
const SITE = 'https://framesui.org/'
const base = new URL(SITE).pathname
const PUBLIC = resolve(__dirname, '../public')
const OG = `${SITE}media/og.jpg`
/** The landing page in its two languages, for the sitemap. */
const LANGS = [{ lang: 'en', url: SITE }, { lang: 'pt-BR', url: `${SITE}pt-BR/` }, { lang: 'x-default', url: SITE }]
const ABOUT = 'AI images and video on your own computer. Local by default, no subscription: your graphics card does the work.'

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
  sitemap: { hostname: SITE, transformItems: items => [{ url: '', links: LANGS }, { url: 'pt-BR/', links: LANGS }, ...items] },
  // the Portuguese landing page is written next to the English one
  buildEnd(site) {
    mkdirSync(resolve(site.outDir, 'pt-BR'), { recursive: true })
    writeFileSync(resolve(site.outDir, 'pt-BR', 'index.html'), renderPt(PUBLIC))
  },
  vite: {
    plugins: [{
      name: 'landing-at-root',
      // in dev, VitePress would answer / with its own 404: hand it the landing page instead
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === '/' && base !== '/') { res.statusCode = 302; res.setHeader('Location', base); return res.end() }
          if (/^\/pt-BR\/?(index\.html)?(\?|$)/.test(req.url ?? '')) {
            res.setHeader('Content-Type', 'text/html; charset=utf-8'); return res.end(renderPt(PUBLIC))
          }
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
    ['meta', { property: 'og:site_name', content: 'FramesUI' }],
    ['meta', { property: 'og:image', content: OG }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: OG }],
  ],
  transformPageData(page) {
    const url = `${SITE}${page.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')}`
    const home = page.relativePath === 'guide/index.md'
    const guide = page.relativePath.startsWith('guide/')
    const title = page.title && page.title !== 'FramesUI' ? page.title : 'Documentation'
    // structured data: every page is a step under Docs; a guide is an article with its date
    const crumbs = [{ name: 'FramesUI', item: SITE }, ...(guide ? [{ name: 'Docs', item: `${SITE}guide/` }] : []), ...(home ? [] : [{ name: title, item: url }])]
    const graph: object[] = [{ '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, ...c })) }]
    if (guide && !home) graph.push({
      '@type': 'TechArticle', headline: title, description: page.description || ABOUT, url, image: OG, inLanguage: 'en',
      ...(page.lastUpdated ? { dateModified: new Date(page.lastUpdated).toISOString() } : {}),
      author: { '@type': 'Organization', name: 'FramesUI', url: SITE }, about: { '@id': `${SITE}#app` },
    })
    page.frontmatter.head ??= []
    page.frontmatter.head.push(
      ['meta', { property: 'og:type', content: guide && !home ? 'article' : 'website' }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:title', content: `${title} · FramesUI` }],
      ['meta', { property: 'og:description', content: page.description || ABOUT }],
      ['link', { rel: 'canonical', href: url }],
      ['script', { type: 'application/ld+json' }, JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })],
    )
  },
  themeConfig: {
    search: { provider: 'local', options: { translations: { button: { buttonText: 'Search the docs', buttonAriaLabel: 'Search the docs' } } } },
    sidebar: sidebar(),
    outline: [2, 3],
    socialLinks: [{ icon: 'github', link: REPO }],
    editLink: { pattern: `${WEB}/edit/main/:path`, text: 'Suggest a change to this page' },
    footer: { message: 'Free software under the GPL-3.0. The engine is Frames Engine, built on ComfyUI.' },
  },
})
