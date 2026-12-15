<script setup lang="ts">
import DefaultTheme from 'vitepress/theme-without-fonts'
import { computed } from 'vue'
import { useRoute, withBase } from 'vitepress'
import SiteHeader from './SiteHeader.vue'
import { TABS, tabLink, tabOf } from './menu'

const { Layout } = DefaultTheme
const route = useRoute()
const current = computed(() => tabOf(route.path.replace(/^.*\/guide\/?/, '').replace(/\.html$/, '') || 'index')?.key)
</script>

<template>
  <Layout>
    <template #layout-top><SiteHeader /></template>
    <!-- on phones the tabs leave the bar and open the sidebar instead -->
    <template #sidebar-nav-before>
      <nav class="fx-side-tabs" aria-label="Documentation">
        <a v-for="t in TABS" :key="t.key" :href="withBase(tabLink(t))" :class="{ on: t.key === current }">{{ t.text }}</a>
      </nav>
    </template>
  </Layout>
</template>
