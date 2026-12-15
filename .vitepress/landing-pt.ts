// The Portuguese landing page, /pt-BR/, made from the English one at build time (and on request in dev).
// The words come from the same dictionary main.js switches with, so the two pages never drift apart:
// search engines get real Portuguese text, and main.js takes over in the browser as usual.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const SITE = 'https://framesui.org/'

const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const attr = (v: string) => esc(v).replace(/"/g, '&quot;')

/** The I18N object literal of main.js, read as data. */
function dictionary(js: string): Record<string, Record<string, string>> {
  const start = js.indexOf('const I18N = {')
  const end = js.indexOf('\n  let lang', start)
  if (start < 0 || end < 0) throw new Error('landing-pt: I18N not found in main.js')
  const literal = js.slice(start + 'const I18N = '.length, end).trim().replace(/;$/, '')
  return new Function(`return (${literal})`)()
}

export function renderPt(publicDir: string): string {
  let html = readFileSync(resolve(publicDir, 'index.html'), 'utf8')
  const pt = dictionary(readFileSync(resolve(publicDir, 'main.js'), 'utf8')).pt
  const swap = (from: RegExp | string, to: string) => {
    const next = html.replace(from, to)
    if (next === html) throw new Error(`landing-pt: nothing to replace for ${from}`)
    html = next
  }

  // text-only elements, the same ones setLang() fills with textContent
  html = html.replace(/(<([a-z0-9]+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g,
    (m, open, _tag, key, _text, close) => (pt[key] != null ? open + esc(pt[key]) + close : m))
  // aria-label and alt
  html = html.replace(/<[^>]*\sdata-i18n-aria="([^"]+)"[^>]*>/g, (tag, key) =>
    pt[key] == null ? tag : /\saria-label="/.test(tag) ? tag.replace(/\saria-label="[^"]*"/, ` aria-label="${attr(pt[key])}"`) : tag.replace(/>$/, ` aria-label="${attr(pt[key])}">`))
  html = html.replace(/<[^>]*\sdata-i18n-alt="([^"]+)"[^>]*>/g, (tag, key) =>
    pt[key] == null ? tag : tag.replace(/\salt="[^"]*"/, ` alt="${attr(pt[key])}"`))

  swap('<html lang="en">', '<html lang="pt-BR">')
  swap(/<title>[^<]*<\/title>/, `<title>${esc(pt.title)}</title>`)
  swap(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${attr(pt.desc)}">`)
  swap(`<link rel="canonical" href="${SITE}">`, `<link rel="canonical" href="${SITE}pt-BR/">`)
  swap(`<meta property="og:locale" content="en_US">`, `<meta property="og:locale" content="pt_BR">`)
  swap(`<meta property="og:locale:alternate" content="pt_BR">`, `<meta property="og:locale:alternate" content="en_US">`)
  swap(`<meta property="og:url" content="${SITE}">`, `<meta property="og:url" content="${SITE}pt-BR/">`)
  html = html.replace(/(<meta (?:property="og|name="twitter):title" content=")[^"]*"/g, `$1${attr(pt.title)}"`)
  html = html.replace(/(<meta (?:property="og|name="twitter):description" content=")[^"]*"/g, `$1${attr(pt.desc)}"`)
  swap('<button type="button" data-lang="en" aria-pressed="true">', '<button type="button" data-lang="en" aria-pressed="false">')
  swap('<button type="button" data-lang="pt" aria-pressed="false">', '<button type="button" data-lang="pt" aria-pressed="true">')
  return html
}
