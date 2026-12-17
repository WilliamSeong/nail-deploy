import { describe, it, expect, vi, afterEach } from 'vitest'
import { defineComponent, h, ref, nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { useScrollReveal } from '../useScrollReveal'

const Host = defineComponent({
  props: { once: { type: Boolean, default: true } },
  setup(props) {
    const el = ref<HTMLElement | null>(null)
    const { isVisible } = useScrollReveal(el, { once: props.once })
    return () => h('div', { ref: el, class: isVisible.value ? 'visible' : '' })
  },
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('useScrollReveal', () => {
  it('shows content immediately when IntersectionObserver is unavailable', async () => {
    vi.stubGlobal('IntersectionObserver', undefined)
    const wrapper = mount(Host)
    await nextTick()
    expect(wrapper.classes()).toContain('visible')
  })

  describe('with IntersectionObserver', () => {
    function stubObserver() {
      const instances: any[] = []
      class MockIO {
        callback: IntersectionObserverCallback
        observe = vi.fn()
        disconnect = vi.fn()
        constructor(cb: IntersectionObserverCallback) {
          this.callback = cb
          instances.push(this)
        }
      }
      vi.stubGlobal('IntersectionObserver', MockIO)
      return instances
    }

    it('stays hidden until intersecting, then reveals and disconnects', async () => {
      const instances = stubObserver()
      const wrapper = mount(Host)
      await nextTick()
      expect(wrapper.classes()).not.toContain('visible')
      expect(instances[0].observe).toHaveBeenCalledOnce()

      instances[0].callback([{ isIntersecting: true }])
      await nextTick()
      expect(wrapper.classes()).toContain('visible')
      expect(instances[0].disconnect).toHaveBeenCalled()
    })

    it('disconnects the observer on unmount', async () => {
      const instances = stubObserver()
      const wrapper = mount(Host)
      await nextTick()
      wrapper.unmount()
      expect(instances[0].disconnect).toHaveBeenCalled()
    })

    it('hides again when not once and element leaves viewport', async () => {
      const instances = stubObserver()
      const wrapper = mount(Host, { props: { once: false } })
      await nextTick()
      instances[0].callback([{ isIntersecting: true }])
      await nextTick()
      expect(wrapper.classes()).toContain('visible')
      instances[0].callback([{ isIntersecting: false }])
      await nextTick()
      expect(wrapper.classes()).not.toContain('visible')
    })
  })
})
