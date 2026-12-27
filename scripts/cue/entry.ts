// Cue on the landing page: the app's own mascot (filmed body, live face), fed by the demo in main.js instead of the Agent.
// The still body with live eyes shows first and is all that shows with reduced motion, with data saving, or where the browser cannot
// play a video with a transparent background (Safari); elsewhere the filmed one takes over from the same pose.
import resting from '../assets/cue/cue-corpo.webp'
import { actor, crisp, poseOf, type Actor } from './actor'
import { drawFace, eyesReady } from './face'
import { life } from './life.mjs'
import { pulse } from './pulse'
import { between, BOX, FACES, type Act, type Pose } from './pose.mjs'

const EYES = (0.445 - BOX.top) / BOX.tall
const ACTS: Record<string, Act> = { idle: 'parado', listening: 'parado', thinking: 'pensa', working: 'pensa', happy: 'feliz' }
const load = (src: string) => { const i = new Image(); i.src = src; return i.decode().then(() => i) }

/** Whether the clips come with their transparency: the corner of the first frame must be clear. */
const clear = () => new Promise<boolean>(ok => {
  const v = document.createElement('video')
  if (!('requestVideoFrameCallback' in v) || !v.canPlayType('video/webm; codecs="vp9"')) return ok(false)
  const end = (yes: boolean) => { clearTimeout(late); v.removeAttribute('src'); v.load(); ok(yes) }
  const late = setTimeout(end, 8000, false)
  v.muted = v.playsInline = true
  v.preload = 'auto'
  v.onerror = () => end(false)
  v.onloadeddata = () => {
    const c = document.createElement('canvas')
    c.width = c.height = 32
    const g = c.getContext('2d')!
    g.drawImage(v, 0, 0, 32, 32)
    end(g.getImageData(1, 1, 1, 1).data[3] < 8 && g.getImageData(16, 14, 1, 1).data[3] > 200)
  }
  v.src = '/media/cue/cue-parado.webm'
})

/** The still body with the live face. */
function light(canvas: HTMLCanvasElement, still: boolean) {
  const g = canvas.getContext('2d')!
  const eyes = life()
  const rest = poseOf('parado', 0)
  let [mood, k, seen, gone] = ['idle', 0, true, false]
  let face: Partial<Pose> = {}
  let body: HTMLImageElement | null = null
  let halt = () => {}
  const paint = (dt: number, at: number) => {
    const w = canvas.width
    if (!body || !w || !seen) return
    const want = mood === 'happy' ? FACES.joy : ACTS[mood] === 'pensa' ? { ...FACES.thinking, dt: still ? 0.2 : at / 1000 } : null
    if (want) face = want
    k = still ? (want ? 1 : 0) : k + ((want ? 1 : 0) - k) * (1 - Math.exp(-dt * 8))
    const v = still ? { x: 0, z: 0, lid: 1, joy: 0 } : eyes.tick(Math.min(0.1, dt), 1)
    g.clearRect(0, 0, w, w)
    g.imageSmoothingQuality = 'high'
    g.drawImage(body, 0, 0, w, w)
    drawFace(g, w, between(rest, { ...rest, ...face }, k), { ...v, css: canvas.clientWidth })
    canvas.dataset.ready = ''
  }
  const watch = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (still) paint(0, 0) })
  const sized = new ResizeObserver(() => still && requestAnimationFrame(() => paint(0, 0)))
  void Promise.all([load(resting), eyesReady()]).then(([b]) => {
    if (gone) return
    body = b
    if (still) return paint(0, 0)
    halt = pulse(paint)
  }).catch(() => {})
  watch.observe(canvas)
  sized.observe(canvas)
  return {
    mood(m: string) { mood = m; if (still) paint(0, 0) },
    look: eyes.look,
    stop() { gone = true; halt(); watch.disconnect(); sized.disconnect() },
  }
}

export function cue(host: HTMLElement) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const saving = !!(navigator as { connection?: { saveData?: boolean } }).connection?.saveData
  const canvas = host.querySelector('canvas')!
  crisp(canvas)
  let simple: ReturnType<typeof light> | null = light(canvas, still)
  let film: Actor | null = null
  let act: Act = 'parado'
  let mood = 'idle'
  let pointer = -1e4
  const play = (a: Act) => {
    if (!film) return
    if (a !== 'feliz') return film.act(a)
    // Joy is a passing act: he first lets go of what he was doing, so he rests after it instead of thinking again.
    film.act('parado')
    film.act('feliz')
  }
  if (!still && !saving) void clear().then(yes => {
    if (!yes) return
    simple?.stop()
    simple = null
    film = actor(canvas, { still: () => false })
    if (act === 'parado') film.act('acena')
    else play(act)
  })
  /** A point of the window, from the middle of his eyes. */
  const look = (x: number, y: number) => {
    const b = host.getBoundingClientRect()
    const reach = Math.max(260, b.width * 1.6)
    const to = { x: (x - b.x - b.width / 2) / reach, y: (y - b.y - b.height * EYES) / reach }
    ;(film ?? simple)?.look(to)
  }
  return {
    mood(m: string) {
      mood = m
      simple?.mood(m)
      if (ACTS[m] === act && act !== 'feliz') return
      act = ACTS[m]
      play(act)
    },
    /** What the demo is doing right now: he looks at it, unless the visitor just moved the pointer. */
    watch(x: number, y: number) { if (performance.now() - pointer > 1800 || mood === 'listening') look(x, y) },
    /** The visitor's pointer. */
    point(x: number, y: number) { pointer = performance.now(); if (mood !== 'listening') look(x, y) },
    /** A click: a happy hop, and back to what he was doing. */
    hop() { film?.act('feliz') },
    state: () => (film ? film.state() : { act: 'still' }),
  }
}
