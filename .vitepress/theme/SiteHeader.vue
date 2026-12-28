<script setup lang="ts">
// The landing page's bar, on every page of the guide: the same brand and buttons, with the guide's parts, search and light or dark.
import { computed } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import { VPNavBarSearch } from 'vitepress/theme-without-fonts'
import { GH, TABS, tabLink, tabOf } from './menu'

const route = useRoute()
const { isDark } = useData()
const page = computed(() => route.path.replace(/^.*\/guide\/?/, '').replace(/\.html$/, '') || 'index')
const current = computed(() => tabOf(page.value)?.key)
const skip = (e: Event) => {
  const el = document.getElementById('VPContent'); if (!el) return
  e.preventDefault(); el.setAttribute('tabindex', '-1'); el.focus(); el.addEventListener('blur', () => el.removeAttribute('tabindex'), { once: true })
}
</script>

<template>
  <header class="fx-head" :class="{ 'is-front': page === 'index' }">
    <a class="fx-skip" href="#VPContent" @click="skip">Skip to content</a>
    <a class="fx-brand" :href="withBase('/')" target="_self" aria-label="FramesUI, back to the site">
      <svg viewBox="0 0 176 153" fill="currentColor" aria-hidden="true"><path d="M44 0h132v44H46v109H0V44A44 44 0 0 1 44 0Z" /><path d="M60 60h108v40H60z" /></svg>
      <span>Frames<i>UI</i></span>
    </a>
    <nav class="fx-tabs" aria-label="Guide">
      <a v-for="t in TABS" :key="t.key" :href="withBase(tabLink(t))" :class="{ on: t.key === current }" :aria-current="t.key === current ? 'true' : undefined">{{ t.text }}</a>
    </nav>
    <VPNavBarSearch />
    <button class="fx-mode" type="button" aria-label="Switch between light and dark" @click="isDark = !isDark">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" stroke-width="1.8" /><path d="M12 3.8a8.2 8.2 0 0 1 0 16.4z" fill="currentColor" /></svg>
    </button>
    <a class="fx-dl" :href="`${GH}/releases/latest/download/FramesUI-Setup.exe`">Download</a>
  </header>
</template>
