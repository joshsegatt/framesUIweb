import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vitepress'
import { renderPt } from './landing-pt'
import { sidebar } from './theme/menu'

/** O app (downloads, issues). */
const REPO = 'https://github.com/joshsegatt/FramesUI'
/** A página mostra a versão do app: o build troca a que está escrita nos arquivos pela última lançada. Sem resposta do GitHub, fica a escrita. */
async function stampVersion(out: string) {
  try {
    const r = await fetch('https://api.github.com/repos/joshsegatt/FramesUI/releases/latest', { signal: AbortSignal.timeout(8000), headers: { Accept: 'application/vnd.github+json' } })
    const v = /^v(\d+)\.(\d+)\.(\d+)$/.exec(((await r.json()) as { tag_name?: string }).tag_name ?? '')
    if (!v) throw new Error(`resposta ${r.status}`)
    for (const f of ['index.html', 'textos.js', 'pt-BR/index.html']) {
      const p = resolve(out, f)
      writeFileSync(p, readFileSync(p, 'utf8').replace(/Beta \d+\.\d+/g, `Beta ${v[1]}.${v[2]}`).replace(/"softwareVersion":"[\d.]+"/g, `"softwareVersion":"${v[1]}.${v[2]}.${v[3]}"`))
    }
    console.log(`versão do app na página: ${v[0]}`)
  } catch (e) { console.warn(`versão do app: mantida a dos arquivos (${(e as Error).message})`) }
}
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
  // paper first, like the site's own reading sections; the button in the bar keeps the reader's choice
  appearance: { initialValue: 'light' } as never,
  markdown: { theme: 'vesper' },
  cleanUrls: true,
  // only guide/ is the docs; the repo's own notes are not pages
  srcExclude: ['README.md', 'DESIGN.md', 'PRODUCT.md'],
  lastUpdated: true,
  // the landing page (public/index.html) is the home of the site; the docs live under /guide/
  sitemap: { hostname: SITE, transformItems: items => [{ url: '', links: LANGS }, { url: 'pt-BR/', links: LANGS }, ...items] },
  // the Portuguese landing page is written next to the English one
  async buildEnd(site) {
    mkdirSync(resolve(site.outDir, 'pt-BR'), { recursive: true })
    writeFileSync(resolve(site.outDir, 'pt-BR', 'index.html'), renderPt(PUBLIC))
    await stampVersion(site.outDir)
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
    ['link', { rel: 'preload', as: 'font', type: 'font/ttf', href: `${base}fonts/anton.ttf`, crossorigin: '' }],
    ['link', { rel: 'apple-touch-icon', href: `${base}icon.png` }],
    ['meta', { name: 'theme-color', content: '#efece6' }],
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
    search: { provider: 'local', options: { translations: { button: { buttonText: 'Search', buttonAriaLabel: 'Search the guide' } } } },
    sidebar: sidebar(),
    outline: [2, 3],
    notFound: { title: 'This page does not exist', quote: 'The address may have changed. The guide has everything, and the search finds it by name.', link: '/guide/', linkLabel: 'Open the guide', linkText: 'Open the guide' },
    socialLinks: [{ icon: 'github', link: REPO }],
    editLink: { pattern: `${WEB}/edit/main/:path`, text: 'Suggest a change to this page' },
    footer: { message: 'Free software under the GPL-3.0. The engine is Frames Engine, built on ComfyUI. <a href="' + REPO + '">GitHub</a><a href="' + REPO + '/releases">Releases</a>' },
  },
})
