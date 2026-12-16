import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import DefaultLayout from '@/layouts/Default.vue'
import Index from '@/pages/Index.vue'
import Agenda from '@/pages/Agenda.vue'
import Imprint from '@/pages/Imprint.vue'
import NotFound from '@/pages/NotFound.vue'
import Sessions from '@/pages/Sessions.vue'
import Speakers from '@/pages/Speakers.vue'
import Sponsors from '@/pages/Sponsors.vue'
import Support from '@/pages/Support.vue'
import BlogPost from '@/templates/BlogPost.vue'
import Session from '@/templates/Session.vue'
import Speaker from '@/templates/Speaker.vue'
import { blogPosts, sessions, speakers } from 'virtual:content'
import './styles.css'

const routes = [
  { path: '/', component: Index },
  { path: '/agenda/', component: Agenda },
  { path: '/sessions/', component: Sessions },
  { path: '/speakers/', component: Speakers },
  { path: '/sponsors/', component: Sponsors },
  { path: '/support/', component: Support },
  { path: '/imprint/', component: Imprint },
  { path: '/blog/:slug/', component: BlogPost },
  { path: '/session/:slug/', component: Session },
  { path: '/speaker/:slug/', component: Speaker },
  { path: '/404/', component: NotFound },
  { path: '/:pathMatch(.*)*', component: NotFound }
]

export const includedRoutes = (paths) => [
  ...paths.filter((p) => !p.includes(':') && !p.includes('*')),
  ...blogPosts.map((p) => p.path),
  ...sessions.map((s) => s.path),
  ...speakers.map((s) => s.path)
]

export const createApp = ViteSSG(App, { routes }, ({ app }) => {
  app.component('Layout', DefaultLayout)
})
