// What the site offers, in one place: the docs tabs, the sidebar of each tab and the Product menu.
// The landing page (public/main.js) carries the same Product menu in English and Portuguese.
import { icon } from './icons'

export const GH = 'https://github.com/joshsegatt/FramesUI'

type Page = { title: string; icon: string; desc: string }
export const PAGES: Record<string, Page> = {
  index: { title: 'Overview', icon: 'BookOpen', desc: 'Where everything is.' },
  install: { title: 'Install', icon: 'DownloadSimple', desc: 'What you need, and what happens the first time it opens.' },
  'first-image': { title: 'Your first image', icon: 'ImageSquare', desc: 'From an empty field to a picture.' },
  'first-video': { title: 'Your first video', icon: 'FilmStrip', desc: 'From text or from an image, with Wan 2.2 or LTX 2.3.' },
  'your-card': { title: 'What runs on your card', icon: 'GraphicsCard', desc: 'How to read the labels, and what to do with 6 to 12 GB.' },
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
  troubleshooting: { title: 'Troubleshooting', icon: 'Lifebuoy', desc: 'Each message the app can show, and the way out.' },
}

type Group = { text?: string; pages: string[] }
export type Tab = { key: string; text: string; groups: Group[]; links?: [string, string][] }
export const TABS: Tab[] = [
  { key: 'start', text: 'Get started', groups: [{ text: 'Start here', pages: ['index', 'install', 'first-image', 'first-video', 'your-card'] }] },
  { key: 'create', text: 'Create', groups: [{ text: 'Write', pages: ['prompts', 'styles'] }, { text: 'Change an image', pages: ['edit', 'upscale', 'remove-background'] }, { text: 'Move', pages: ['video'] }] },
  { key: 'workflows', text: 'Workflows', groups: [{ text: 'Workflows', pages: ['templates', 'node-editor', 'comfyui-workflows'] }] },
  { key: 'manage', text: 'Manage', groups: [{ text: 'On your disk', pages: ['models', 'extensions', 'data'] }] },
  {
    key: 'help', text: 'Help', groups: [{ text: 'Help', pages: ['troubleshooting'] }],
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

// the Product menu: every entry is a guide, and its screen of the app shows on the card while it is hovered
export type Entry = { page: string; name: string; desc: string; shot: string; crop?: string }
export const MENU: [string, Entry[]][] = [
  ['Create', [
    { page: 'first-image', name: 'Images', desc: 'Write what you want to see and generate. Each result keeps its text and model.', shot: 'en/result', crop: '2 45% 20%' },
    { page: 'video', name: 'Video', desc: 'Text to video or image to video, with Wan 2.2 or, with sound, LTX 2.3.', shot: 'en/video', crop: '2 45% 20%' },
    { page: 'styles', name: 'Studio styles', desc: 'Each style brings an example and adds the light, lens and finish.', shot: 'en/styles', crop: '1.9 45% 56%' },
    { page: 'prompts', name: 'Write in your language', desc: 'Translated on your computer before generating, in a few seconds.', shot: 'seda' },
  ]],
  ['Change', [
    { page: 'edit', name: 'Edit', desc: 'Say what to change. Outside the change, the pixels stay the same.', shot: 'en/edited', crop: '2 45% 20%' },
    { page: 'upscale', name: 'Upscale', desc: '2x or 4x larger, recreating the detail, side by side with the original.', shot: 'en/upscale', crop: '1.8 45% 20%' },
    { page: 'remove-background', name: 'Remove background', desc: 'Cuts out the subject and saves a transparent PNG in about a second.', shot: 'en/cutout', crop: '2 45% 22%' },
  ]],
  ['Build', [
    { page: 'node-editor', name: 'Node editor', desc: 'Build your own workflow. It stays light even with hundreds of nodes.', shot: 'en/editor', crop: '1.7 50% 35%' },
    { page: 'templates', name: 'Templates', desc: 'More than 270 workflows, each marked fits, slow or does not fit on your card.', shot: 'en/templates', crop: '1.6 62% 42%' },
    { page: 'comfyui-workflows', name: 'ComfyUI workflows', desc: 'Open the .json or the .png you already have, with the models already on your disk.', shot: 'en/simple-mode', crop: '1.7 38% 25%' },
  ]],
  ['Manage', [
    { page: 'models', name: 'Models', desc: 'What each file on your disk is for, and what stops working before you remove it.', shot: 'en/models', crop: '1.7 32% 22%' },
    { page: 'extensions', name: 'Extensions', desc: 'Community node packs, from a curated list and in a reviewed version.', shot: 'en/extensions', crop: '1.7 38% 24%' },
    { page: 'your-card', name: 'Your card', desc: 'What fits, what will be slow, and what to do with 6 to 12 GB.', shot: 'en/home', crop: '1.6 55% 25%' },
  ]],
]
