import DefaultTheme from 'vitepress/theme-without-fonts'
import type { Theme } from 'vitepress'
import Clip from './Clip.vue'
import DocsHome from './DocsHome.vue'
import Layout from './Layout.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('Clip', Clip)
    app.component('DocsHome', DocsHome)
  },
} satisfies Theme
