<script setup lang="ts">
// The docs front page: three ways in with a real screen of the app, then every guide by what you want to do.
import { withBase } from 'vitepress'
import { PAGES, TABS } from './menu'
import { icon } from './icons'

const START = [
  { page: 'install', shot: 'en/home', crop: '1.25 35% 10%' },
  { page: 'first-image', shot: 'en/result', crop: '1.75 29% 14%' },
  { page: 'first-video', shot: 'en/video', crop: '1.7 28% 12%' },
]
const crop = (c: string) => { const [z, x, y] = c.split(' '); return { transform: `scale(${z})`, transformOrigin: `${x} ${y}` } }
const rest = TABS.filter(t => t.key !== 'start')
// the search box listens for Ctrl K on the window, so the big field just presses it
const search = () => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, metaKey: /Mac/.test(navigator.platform) }))
</script>

<template>
  <div class="dh">
    <header class="dh-head">
      <h1>Learn FramesUI</h1>
      <p>Install it, make your first image and video, and get the most out of your card. It all runs on your own computer, unless you choose a paid model.</p>
      <button class="dh-search" type="button" @click="search">
        <span v-html="icon('MagnifyingGlass')" />
        <span>Search the docs</span>
        <kbd>Ctrl K</kbd>
      </button>
    </header>

    <section class="dh-start" aria-labelledby="dh-start">
      <h2 id="dh-start">Start here</h2>
      <ol>
        <li v-for="s in START" :key="s.page">
          <a :href="withBase(`/guide/${s.page}`)">
            <span class="dh-shot"><img :src="withBase(`/media/${s.shot}.jpg`)" alt="" loading="lazy" :style="crop(s.crop)" /></span>
            <b>{{ PAGES[s.page].title }}</b>
            <span>{{ PAGES[s.page].desc }}</span>
          </a>
        </li>
      </ol>
    </section>

    <section v-for="t in rest" :key="t.key" class="dh-group" :aria-labelledby="`dh-${t.key}`">
      <h2 :id="`dh-${t.key}`">{{ t.text }}</h2>
      <ul>
        <template v-for="g in t.groups" :key="g.text">
          <li v-for="p in g.pages" :key="p">
            <a :href="withBase(`/guide/${p}`)">
              <span class="dh-i" v-html="icon(PAGES[p].icon)" />
              <b>{{ PAGES[p].title }}</b>
              <span>{{ PAGES[p].desc }}</span>
            </a>
          </li>
        </template>
      </ul>
    </section>
  </div>
</template>
