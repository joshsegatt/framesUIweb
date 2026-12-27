// The Portuguese landing page, /pt-BR/, made from the English one at build time (and on request in dev).
// The words come from public/textos.js, the file the page itself reads, so the two languages never drift apart: a key with
// no Portuguese, or English words in index.html that differ from the ones in textos.js, stop the build.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const SITE = 'https://framesui.org/'
type Words = Record<string, string>

const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const attr = (v: string) => esc(v).replace(/"/g, '&quot;')

export function renderPt(publicDir: string): string {
  let html = readFileSync(resolve(publicDir, 'index.html'), 'utf8')
  const js = readFileSync(resolve(publicDir, 'textos.js'), 'utf8')
  const { en, pt } = new Function(`return (${js.slice(js.indexOf('{', js.indexOf('export const T')))})`)() as { en: Words, pt: Words }
  for (const k of new Set([...Object.keys(en), ...Object.keys(pt)])) if (!en[k] || !pt[k]) throw new Error(`landing-pt: "${k}" is missing in ${en[k] ? 'pt' : 'en'}`)
  const swap = (from: RegExp | string, to: string | ((...m: string[]) => string)) => {
    const next = html.replace(from, to as string)
    if (next === html) throw new Error(`landing-pt: nothing to replace for ${from}`)
    html = next
  }

  // elements with their inner tags (the words are ours, written in textos.js)
  html = html.replace(/(<([a-z0-9]+)\b[^>]*\sdata-t="([^"]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g, (_m, open, _tag, key, inner, close) => {
    if (inner !== en[key]) throw new Error(`landing-pt: index.html and textos.js disagree on "${key}"`)
    return open + pt[key] + close
  })
  html = html.replace(/<[^>]*\sdata-t-aria="([^"]+)"[^>]*>/g, (tag, key) => tag.replace(/\saria-label="[^"]*"/, ` aria-label="${attr(pt[key])}"`))
  html = html.replace(/<[^>]*\sdata-t-alt="([^"]+)"[^>]*>/g, (tag, key) => tag.replace(/\salt="[^"]*"/, ` alt="${attr(pt[key])}"`))

  swap('<html lang="en">', '<html lang="pt-BR">')
  swap(/<title>[^<]*<\/title>/, `<title>${esc(pt.title)}</title>`)
  swap(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${attr(pt.desc)}">`)
  swap(`<link rel="canonical" href="${SITE}">`, `<link rel="canonical" href="${SITE}pt-BR/">`)
  swap(`<meta property="og:locale" content="en_US">`, `<meta property="og:locale" content="pt_BR">`)
  swap(`<meta property="og:locale:alternate" content="pt_BR">`, `<meta property="og:locale:alternate" content="en_US">`)
  swap(`<meta property="og:url" content="${SITE}">`, `<meta property="og:url" content="${SITE}pt-BR/">`)
  html = html.replace(/(<meta (?:property="og|name="twitter):title" content=")[^"]*"/g, `$1${attr(pt.title)}"`)
  html = html.replace(/(<meta (?:property="og|name="twitter):description" content=")[^"]*"/g, `$1${attr(pt.desc)}"`)
  swap(/<meta property="og:image:alt" content="[^"]*">/, `<meta property="og:image:alt" content="${attr(pt.og_alt)}">`)
  swap(/\/media\/og\.jpg/g, '/media/og-pt.jpg')
  swap(/("@type":"SoftwareApplication"[^}]*?"description":")[^"]*/, (_m, a) => a + pt.desc)
  swap('"screenshot":"https://framesui.org/media/en/home.jpg"', '"screenshot":"https://framesui.org/media/pt-BR/home.jpg"')
  swap('/media/novo/app-en-home.webp', '/media/novo/app-pt-home.webp')
  swap(/(<a class="lingua" href=")\/pt-BR\/(" hreflang=")pt-BR("[^>]*>)PT</, '$1/$2en$3EN<')
  return html
}
