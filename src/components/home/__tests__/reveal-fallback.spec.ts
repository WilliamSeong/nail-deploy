import { describe, it, expect, vi, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import HomeSecond from '../HomeSecond.vue'
import HomeThird from '../HomeThird.vue'
import HomeGallery from '../HomeGallery.vue'
import HomeReviews from '../HomeReviews.vue'
import HomeSixth from '../HomeSixth.vue'

afterEach(() => vi.unstubAllGlobals())

describe('home sections without IntersectionObserver', () => {
  const cases = [
    ['Welcome', HomeSecond, '.about'],
    ['Hours', HomeThird, '.hours-card'],
    ['Gallery', HomeGallery, '.gallery-section'],
    ['Reviews', HomeReviews, '.reviews-section'],
    ['Contact', HomeSixth, '.contact'],
  ] as const

  it.each(cases)('%s is revealed', async (_name, Comp, selector) => {
    vi.stubGlobal('IntersectionObserver', undefined)
    const wrapper = mount(Comp as any, { global: { stubs: { RouterLink: true } } })
    await nextTick()
    expect(wrapper.find(selector).classes()).toContain('reveal--visible')
  })
})
