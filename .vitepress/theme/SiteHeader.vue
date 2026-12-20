<script setup lang="ts">
// The landing page's bar, on every docs page: the same brand, the same Product menu, plus search and the docs tabs.
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, withBase } from 'vitepress'
import { VPNavBarSearch } from 'vitepress/theme-without-fonts'
import { GH, MENU, TABS, tabLink, tabOf, type Entry } from './menu'
import { icon } from './icons'

const route = useRoute()
const page = computed(() => route.path.replace(/^.*\/guide\/?/, '').replace(/\.html$/, '') || 'index')
const current = computed(() => tabOf(page.value)?.key)

const open = ref(false)
const hot = ref<Entry | null>(null)
const pics = ref(['/media/baleia.jpg', ''])
const crops = ref(['', ''])
const on = ref(0)
let timer = 0
let openedAt = 0
const wide = () => innerWidth >= 1200
const hover = typeof matchMedia !== 'undefined' && matchMedia('(hover: hover)').matches

function setOpen(v: boolean) {
  clearTimeout(timer)
  if (v === open.value) return
  open.value = v
  if (v) openedAt = performance.now()
  else timer = window.setTimeout(() => show(null), 450)
  document.documentElement.classList.toggle('fx-locked', v && !wide())
}
const later = (v: boolean, ms: number) => { clearTimeout(timer); timer = window.setTimeout(() => setOpen(v), ms) }
const stay = () => clearTimeout(timer)
// hover intent only for a real mouse: a touchscreen laptop also reports (hover: hover), and its tap ends in a pointerleave
const enter = (e: PointerEvent) => { if (!hover || e.pointerType !== 'mouse') return; if (open.value) stay(); else later(true, 90) }
const leave = (e: PointerEvent) => { if (hover && e.pointerType === 'mouse' && wide()) later(false, 240) }
const click = () => { if (open.value && performance.now() - openedAt < 400) return; setOpen(!open.value) }

// two stacked images: the next one loads hidden and crossfades in once it has arrived
function show(e: Entry | null) {
  hot.value = e
  const src = e ? `/media/${e.shot}.jpg` : '/media/baleia.jpg'
  if (pics.value[on.value] === src) return
  const n = 1 - on.value
  const img = new Image()
  img.onload = () => {
    if ((hot.value ? `/media/${hot.value.shot}.jpg` : '/media/baleia.jpg') !== src) return
    pics.value[n] = src; crops.value[n] = e?.crop ?? ''; on.value = n
  }
  img.src = withBase(src)
}
const cropStyle = (c: string) => {
  const [z = '1', x = '50%', y = '50%'] = c.split(' ').filter(Boolean)
  return { transformOrigin: `${x} ${y}`, transform: `scale(${z})` }
}

// keyboard: the panel sits after the tabs in the page, so Tab is steered from the button into it and back out
const btn = ref<HTMLButtonElement>()
const burger = ref<HTMLButtonElement>()
const panel = ref<HTMLElement>()
const after = ref<HTMLAnchorElement>()
const items = () => [...(panel.value?.querySelectorAll<HTMLElement>('a[href]') ?? [])].filter(a => a.getClientRects().length)
const btnKey = (e: KeyboardEvent) => {
  if (e.key === 'ArrowDown' || (e.key === 'Tab' && !e.shiftKey && open.value)) {
    e.preventDefault(); setOpen(true); setTimeout(() => items()[0]?.focus(), 30)
  }
}
const panelKey = (e: KeyboardEvent) => {
  if (e.key !== 'Tab' || !wide()) return
  const f = items(), i = f.indexOf(document.activeElement as HTMLElement)
  if (e.shiftKey && i === 0) { e.preventDefault(); btn.value?.focus() }
  else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); setOpen(false); after.value?.focus() }
}
const onKey = (e: KeyboardEvent) => {
  if (e.key !== 'Escape' || !open.value) return
  setOpen(false); (wide() ? btn.value : burger.value)?.focus()
}
const onFocus = (e: FocusEvent) => { if (open.value && !(e.target as Element).closest?.('.fx-mega, .fx-tr, .fx-burger')) setOpen(false) }
const skip = (e: Event) => {
  const el = document.getElementById('VPContent'); if (!el) return
  e.preventDefault(); el.setAttribute('tabindex', '-1'); el.focus(); el.addEventListener('blur', () => el.removeAttribute('tabindex'), { once: true })
}
const onDown = (e: PointerEvent) => { if (open.value && !(e.target as Element).closest('.fx-mega, .fx-tr, .fx-burger')) setOpen(false) }
const onResize = () => { if (open.value) setOpen(false) }
onMounted(() => { addEventListener('keydown', onKey); document.addEventListener('focusin', onFocus); document.addEventListener('pointerdown', onDown); addEventListener('resize', onResize) })
onUnmounted(() => { removeEventListener('keydown', onKey); document.removeEventListener('focusin', onFocus); document.removeEventListener('pointerdown', onDown); removeEventListener('resize', onResize) })
watch(() => route.path, () => setOpen(false))

const home = (hash = '') => withBase(`/${hash}`)
</script>

<template>
  <header class="fx-head" :class="{ 'is-menu': open }">
    <a class="fx-skip" href="#VPContent" @click="skip">Skip to content</a>
    <div class="fx-bar">
      <a class="fx-brand" :href="home()" target="_self" aria-label="FramesUI home">
        <svg class="fx-mark" viewBox="0 0 176 153" aria-hidden="true"><path fill="#ff6200" d="M44 0h132v44H46v109H0V44A44 44 0 0 1 44 0Z" /><path fill="#ff6200" d="M60 60h108v40H60z" /></svg>
        <span class="fx-word">Frames<b>UI</b></span>
      </a>
      <nav class="fx-links" aria-label="Site">
        <button ref="btn" class="fx-tr" type="button" :aria-expanded="open" aria-controls="fx-mega" @click="click"
          @keydown="btnKey" @pointerenter="enter" @pointerleave="leave">
          Product<span v-html="icon('CaretDown')" />
        </button>
        <a ref="after" :href="home('#how')" target="_self">How it works</a>
        <a :href="home('#app')" target="_self">The app</a>
        <a :href="withBase('/guide/')" :aria-current="page === 'index' ? 'page' : undefined">Docs</a>
      </nav>
      <div class="fx-search"><VPNavBarSearch /></div>
      <div class="fx-end">
        <a class="fx-gh" :href="GH" aria-label="FramesUI on GitHub" v-html="icon('GithubLogo')" />
        <a class="fx-dl" :href="`${GH}/releases/latest/download/FramesUI-Setup.exe`">Download</a>
        <button ref="burger" class="fx-burger" type="button" :aria-expanded="open" aria-controls="fx-mega" aria-label="Menu" @click="setOpen(!open)"
          v-html="icon(open ? 'X' : 'List')" />
      </div>
    </div>

    <nav class="fx-tabs" aria-label="Documentation">
      <a v-for="t in TABS" :key="t.key" :href="withBase(tabLink(t))" :class="{ on: t.key === current }" :aria-current="t.key === current ? 'true' : undefined">{{ t.text }}</a>
    </nav>

    <div id="fx-mega" ref="panel" class="fx-mega" :class="{ 'is-open': open }" :inert="!open"
      @keydown="panelKey" @pointerenter="stay" @pointerleave="leave">
      <div class="fx-mega-in">
        <a class="fx-card" :href="withBase(hot ? `/guide/${hot.page}` : '/guide/first-image')" @click="setOpen(false)">
          <span class="fx-media">
            <img v-for="i in [0, 1]" :key="i" v-show="pics[i]" :src="pics[i] ? withBase(pics[i]) : undefined" alt="" :class="{ on: on === i }" :style="cropStyle(crops[i])" />
          </span>
          <b>{{ hot ? hot.name : 'Every scene here was made in FramesUI' }}</b>
          <span class="fx-card-d">{{ hot ? hot.desc : 'Whale above the clouds · Z-Image Turbo + LTX 2.3' }}</span>
          <span class="fx-go">{{ hot ? 'Read the guide' : 'Make your first image' }}<span v-html="icon('ArrowRight')" /></span>
        </a>
        <ul class="fx-sec">
          <li><a :href="home('#how')" target="_self" @click="setOpen(false)">How it works</a></li>
          <li><a :href="home('#app')" target="_self" @click="setOpen(false)">The app</a></li>
          <li><a :href="home('#video')" target="_self" @click="setOpen(false)">Video</a></li>
          <li><a :href="withBase('/guide/')" @click="setOpen(false)">Docs</a></li>
        </ul>
        <div class="fx-cols">
          <div v-for="([k, es], gi) in MENU" :key="k">
            <p class="fx-k">{{ k }}</p>
            <ul>
              <li v-for="(e, ei) in es" :key="e.page" :style="{ '--i': gi * 4 + ei }">
                <a :href="withBase(`/guide/${e.page}`)" :class="{ on: hot === e }" @pointerover="show(e)" @focus="show(e)" @click="setOpen(false)">{{ e.name }}</a>
              </li>
            </ul>
          </div>
        </div>
        <div class="fx-res">
          <span class="fx-k">Resources</span>
          <a :href="withBase('/guide/install')" @click="setOpen(false)">Install</a>
          <a :href="withBase('/guide/troubleshooting')" @click="setOpen(false)">Troubleshooting</a>
          <a :href="`${GH}/releases/latest`">Releases<span v-html="icon('ArrowUpRight')" /></a>
          <a :href="GH">GitHub<span v-html="icon('ArrowUpRight')" /></a>
        </div>
      </div>
    </div>
  </header>
  <div class="fx-scrim" :class="{ on: open }" aria-hidden="true" @click="setOpen(false)" />
</template>
