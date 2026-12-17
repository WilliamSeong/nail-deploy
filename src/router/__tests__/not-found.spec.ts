import { describe, it, expect } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import NotFound from '../../components/NotFound.vue'
import router from '../index'

describe('404 route', () => {
  it('registers a catch-all route', () => {
    expect(router.resolve('/missing/page').name).toBe('not-found')
    expect(router.resolve('/').name).toBe('home')
    expect(router.resolve('/menu').name).toBe('menu')
  })

  it('shows the requested URL and links to Home and Menu', async () => {
    const r = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/', component: { template: '<div />' } },
        { path: '/menu', component: { template: '<div />' } },
        { path: '/:pathMatch(.*)*', component: NotFound },
      ],
    })
    r.push('/missing/page?x=1')
    await r.isReady()
    const w = mount({ template: '<router-view />' }, { global: { plugins: [r] } })
    await flushPromises()
    expect(w.text()).toContain('Page not found')
    expect(w.find('.requested-url').text()).toBe('/missing/page?x=1')
    expect(w.find('.home-link').attributes('href')).toBe('/')
    expect(w.find('.menu-link').attributes('href')).toBe('/menu')
  })
})
