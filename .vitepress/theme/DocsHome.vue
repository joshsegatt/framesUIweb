<script setup lang="ts">
// The guide's front page: three ways in with a real screen of the app, Cue at work, then every page by what you want to do.
import { withBase } from 'vitepress'
import { PAGES, TABS } from './menu'
import { icon } from './icons'

const START = [
  { page: 'install', shot: 'en/home', crop: '1.25 35% 10%' },
  { page: 'first-image', shot: 'en/result', crop: '1.75 29% 14%' },
  { page: 'first-video', shot: 'en/video', crop: '1.7 28% 12%' },
]
const crop = (c: string) => { const [z, x, y] = c.split(' '); return { transform: `scale(${z})`, transformOrigin: `${x} ${y}` } }
// the pages the three cards do not show, then the other parts
const PARTS = TABS.map(t => ({ key: t.key, text: t.text, pages: t.groups.flatMap(g => g.pages).filter(p => p !== 'index' && !START.some(s => s.page === p)) }))
// the search box listens for Ctrl K on the window, so the big field just presses it
const search = () => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, metaKey: /Mac/.test(navigator.platform) }))
</script>

<template>
  <div class="dh">
    <header class="dh-top">
      <div>
        <h1>Learn<br>FramesUI</h1>
        <p>Install it, make your first image and video, and get the most out of your card. It all runs on your own computer, unless you choose a paid model.</p>
        <button class="dh-search" type="button" @click="search"><span v-html="icon('MagnifyingGlass')" /><span>Search the guide</span><kbd>Ctrl K</kbd></button>
      </div>
      <img class="dh-cue" :src="withBase('/media/novo/cue.webp')" width="1680" height="960" alt="Cue, the glass robot of FramesUI">
    </header>

    <section class="dh-start" aria-labelledby="dh-start">
      <h2 id="dh-start">Start here</h2>
      <ol>
        <li v-for="s in START" :key="s.page">
          <a :href="withBase(`/guide/${s.page}`)">
            <span class="dh-shot"><img :src="withBase(`/media/${s.shot}.jpg`)" alt="" loading="lazy" :style="crop(s.crop)"></span>
            <b>{{ PAGES[s.page].title }}</b><span class="dh-d">{{ PAGES[s.page].desc }}</span>
          </a>
        </li>
      </ol>
    </section>

    <section class="dh-cue-guide" aria-labelledby="dh-cue">
      <div>
        <h2 id="dh-cue">Or just ask Cue</h2>
        <p>Say what you want in your own words. Cue writes the steps, waits for your yes, and looks at the result when it is done.</p>
        <a class="dh-btn" :href="withBase('/guide/agent')">How the agent works</a>
      </div>
      <a class="dh-shot" :href="withBase('/guide/agent')" tabindex="-1" aria-hidden="true"><img :src="withBase('/media/en/agent-plan.jpg')" alt="" loading="lazy" :style="crop('1.5 60% 27%')"></a>
    </section>

    <section v-for="t in PARTS" :key="t.key" class="dh-group" :aria-labelledby="`dh-${t.key}`">
      <h2 :id="`dh-${t.key}`">{{ t.text }}</h2>
      <ul>
        <li v-for="p in t.pages" :key="p">
          <a :href="withBase(`/guide/${p}`)"><span class="dh-i" v-html="icon(PAGES[p].icon)" /><span><b>{{ PAGES[p].title }}</b><span class="dh-d">{{ PAGES[p].desc }}</span></span></a>
        </li>
      </ul>
    </section>
  </div>
</template>
