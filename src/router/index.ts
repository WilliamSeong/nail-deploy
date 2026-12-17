import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/HomePage.vue'
import Menu from '../components/menu/MainMenu.vue'
import { scrollBehavior } from './scroll'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/menu', name: 'menu', component: Menu },
  ],
  scrollBehavior,
})

export default router
