// Builds public/cue.js from the app's own mascot code, so the site shows the same Cue as the app.
//   node scripts/cue/build.mjs <folder with the app's src/renderer>
// The clips in public/media/cue are the app's (src/renderer/assets/cue), scaled to 420 px and compressed for the web:
//   ffmpeg -c:v libvpx-vp9 -i cue-X.webm -vf scale=420:420:flags=lanczos -c:v libvpx-vp9 -pix_fmt yuva420p -crf 36 -b:v 0 -g 999 -an out.webm
import { readFileSync } from 'node:fs'
import { basename, resolve } from 'node:path'
import { build } from 'esbuild'

const app = process.argv[2]
if (!app) throw new Error('which folder has the app\'s src/renderer?')
const here = import.meta.dirname
/** The gestures the landing page uses. */
const ACTS = ['parado', 'acena', 'feliz', 'pensa']
const CLIPS = ['parado', 'acena', 'feliz', 'pensa-in', 'pensa-loop', 'pensa-out']

await build({
  stdin: { contents: readFileSync(resolve(here, 'entry.ts'), 'utf8'), resolveDir: resolve(app, 'cue'), loader: 'ts' },
  outfile: resolve(here, '../../public/cue.js'),
  bundle: true, format: 'esm', target: 'es2022', minify: true, charset: 'utf8',
  banner: { js: '// Built by scripts/cue/build.mjs from the mascot of the app (src/renderer/cue, GPL-3.0). Do not edit here.' },
  plugins: [{
    name: 'cue',
    setup(b) {
      b.onLoad({ filter: /\.webp$/ }, a => ({ contents: `export default '/media/cue/${basename(a.path)}'` }))
      b.onLoad({ filter: /cue-rosto\.json$/ }, a => {
        const { gestos } = JSON.parse(readFileSync(a.path, 'utf8'))
        return { contents: `export default ${JSON.stringify({ gestos: Object.fromEntries(ACTS.map(k => [k, gestos[k]])) })}` }
      })
      b.onLoad({ filter: /actor\.ts$/ }, a => {
        const s = readFileSync(a.path, 'utf8')
        const out = s.replace(/^const files = .*$/m, `const files: Record<string, string> = ${JSON.stringify(Object.fromEntries(CLIPS.map(c => [c, `/media/cue/cue-${c}.webm`])))}`)
        if (out === s) throw new Error('actor.ts changed: the list of clips was not found')
        return { contents: out, loader: 'ts' }
      })
    },
  }],
})
