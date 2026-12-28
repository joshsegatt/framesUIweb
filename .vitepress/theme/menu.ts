// The guide in one place: its parts (the tabs in the bar), and the sidebar of each part.
import { icon } from './icons'

export const GH = 'https://github.com/joshsegatt/FramesUI'

type Page = { title: string; icon: string; desc: string }
export const PAGES: Record<string, Page> = {
  index: { title: 'Overview', icon: 'BookOpen', desc: 'Where everything is.' },
  install: { title: 'Install', icon: 'DownloadSimple', desc: 'What you need, and what happens the first time it opens.' },
  'first-image': { title: 'Your first image', icon: 'ImageSquare', desc: 'From an empty field to a picture.' },
  'first-video': { title: 'Your first video', icon: 'FilmStrip', desc: 'From text or from an image, with Wan 2.2 or LTX 2.3.' },
  'your-card': { title: 'What runs on your card', icon: 'GraphicsCard', desc: 'How to read the labels, and what to do with 6 to 12 GB.' },
  shortcuts: { title: 'Keyboard shortcuts', icon: 'Keyboard', desc: 'For Image, Edit, the Agent and the node editor.' },
  amd: { title: 'On an AMD card', icon: 'Cpu', desc: 'Which cards work, the times on an RX 9070, and what is not tested yet.' },
  'framesui-and-comfyui': { title: 'FramesUI and ComfyUI', icon: 'Scales', desc: 'What each one is for, and how to use both with the same models.' },
  agent: { title: 'Agent', icon: 'Sparkle', desc: 'Ask Cue in your own words: it plans the steps, you approve, it checks the result.' },
  carousel: { title: 'Carousel', icon: 'Slideshow', desc: 'An Instagram carousel from a topic: the slides planned, the images in one look, the text set by FramesUI.' },
  director: { title: 'Director', icon: 'FilmReel', desc: 'A short film from one idea: script, cast, storyboard and shots, in Studio.' },
  'guide-photo': { title: 'Guide from a photo', icon: 'PersonArmsSpread', desc: 'Follow the outline, the depth or the pose of a photo.' },
  batch: { title: 'Batch', icon: 'Stack', desc: 'Upscale, cut out or edit every image of a folder at once.' },
  sound: { title: 'Sound', icon: 'MusicNotes', desc: 'Songs with lyrics, talking photos and soundtracks.' },
  'paid-models': { title: 'Paid models', icon: 'CreditCard', desc: 'Optional: your own OpenRouter account, with the price before each request.' },
  measured: { title: 'Measured, not promised', icon: 'Ruler', desc: 'The tests behind each model, with the scores and the limits.' },
  compare: { title: 'Compare models', icon: 'Columns', desc: 'The same prompt in two to four models, side by side.' },
  references: { title: 'References', icon: 'UserFocus', desc: 'Keep a person, a style or a product from up to three photos.' },
  expand: { title: 'Expand', icon: 'FrameCorners', desc: 'More scene around an image, in a new format.' },
  relight: { title: 'Relight', icon: 'Sun', desc: 'Change the light, from golden hour to neon, keeping the rest.' },
  agents: { title: 'Outside agents (MCP)', icon: 'Plugs', desc: 'Let Claude, Cursor and other agents use FramesUI, asking you first.' },
  prompts: { title: 'Write a good prompt', icon: 'Translate', desc: 'Describe the picture, write text inside it, and how translation works.' },
  styles: { title: 'Styles and settings', icon: 'Palette', desc: 'Style cards, format, quality, steps, seed, CFG and LoRA.' },
  edit: { title: 'Edit', icon: 'PaintBrush', desc: 'Say what to change, with or without painting the place.' },
  upscale: { title: 'Upscale', icon: 'ArrowsOut', desc: '2x or 4x larger, recreating the detail.' },
  'remove-background': { title: 'Remove background', icon: 'Scissors', desc: 'Cut out the subject and save a transparent PNG.' },
  video: { title: 'Video', icon: 'FilmSlate', desc: 'Format, quality, duration, first frame and sound.' },
  templates: { title: 'Templates', icon: 'SquaresFour', desc: 'More than 270 workflows, each marked for your card.' },
  'node-editor': { title: 'Node editor', icon: 'Graph', desc: 'Build and run your own workflows.' },
  'comfyui-workflows': { title: 'Open a ComfyUI workflow', icon: 'FileArrowUp', desc: 'Bring the .json or the .png you already have.' },
  models: { title: 'Models', icon: 'Cube', desc: 'What each file is for, and freeing up space safely.' },
  extensions: { title: 'Extensions', icon: 'PuzzlePiece', desc: 'Reviewed node packs, and how they are checked.' },
  data: { title: 'Updates and your data', icon: 'ClockCounterClockwise', desc: 'Where things live, and what leaves your computer.' },
  'frames-engine': { title: 'Frames Engine', icon: 'Engine', desc: 'The engine FramesUI runs on, and what happens when you update.' },
  cli: { title: 'Command line (CLI)', icon: 'TerminalWindow', desc: 'Generate, upscale and cut out from a terminal or a script.' },
  troubleshooting: { title: 'Troubleshooting', icon: 'Lifebuoy', desc: 'Each message the app can show, and the way out.' },
}

type Group = { text?: string; pages: string[] }
export type Tab = { key: string; text: string; groups: Group[]; links?: [string, string][] }
export const TABS: Tab[] = [
  { key: 'start', text: 'Get started', groups: [{ text: 'Start here', pages: ['index', 'install', 'first-image', 'first-video', 'shortcuts'] }, { text: 'Your computer', pages: ['your-card', 'amd', 'framesui-and-comfyui'] }] },
  { key: 'create', text: 'Create', groups: [{ text: 'Ask', pages: ['agent', 'director', 'carousel'] }, { text: 'Write', pages: ['prompts', 'styles', 'compare', 'references', 'guide-photo'] }, { text: 'Change an image', pages: ['edit', 'upscale', 'remove-background', 'expand', 'relight', 'batch'] }, { text: 'Video and sound', pages: ['video', 'sound'] }] },
  { key: 'workflows', text: 'Workflows', groups: [{ text: 'Workflows', pages: ['templates', 'node-editor', 'comfyui-workflows'] }] },
  { key: 'manage', text: 'Manage', groups: [{ text: 'On your disk', pages: ['models', 'extensions', 'data', 'frames-engine'] }, { text: 'Connect', pages: ['agents', 'cli', 'paid-models'] }] },
  {
    key: 'help', text: 'Help', groups: [{ text: 'Help', pages: ['troubleshooting', 'measured'] }],
    links: [['Tell us how your card ran', `${GH}/issues/new?template=tested-on-my-card.yml`], ['Report a problem', `${GH}/issues`], ['Releases', `${GH}/releases`]],
  },
]
export const tabLink = (t: Tab) => `/guide/${t.groups[0].pages[0] === 'index' ? '' : t.groups[0].pages[0]}`
export const tabOf = (page: string) => TABS.find(t => t.groups.some(g => g.pages.includes(page)))

const item = (p: string) => ({
  text: `${icon(PAGES[p].icon)}<span>${PAGES[p].title}</span>`,
  link: `/guide/${p === 'index' ? '' : p}`,
})
// one sidebar per tab, keyed by every page of that tab (VitePress picks the first key the path starts with)
export function sidebar() {
  const out: Record<string, unknown[]> = {}
  for (const t of TABS) {
    const bar = t.groups.map(g => (g.text ? { text: g.text, items: g.pages.map(item) } : { items: g.pages.map(item) }))
    if (t.links) bar.push({ text: 'Elsewhere', items: t.links.map(([text, link]) => ({ text: `${icon('ArrowUpRight')}<span>${text}</span>`, link })) } as never)
    for (const g of t.groups) for (const p of g.pages) out[`/guide/${p}`] = bar
  }
  return out
}
