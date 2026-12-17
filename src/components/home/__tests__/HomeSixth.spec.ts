import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { mount } from '@vue/test-utils'
import HomeSixth from '../HomeSixth.vue'

const mailtoOf = (a: Element) => (a.getAttribute('href') ?? '').replace(/^mailto:/, '')

describe('HomeSixth contact email', () => {
  it('rendered mailto links point to the visible address', () => {
    const wrapper = mount(HomeSixth)
    for (const a of wrapper.findAll('a[href^="mailto:"]')) {
      expect(mailtoOf(a.element)).toBe(a.text().trim())
    }
  })

  it('mailto targets match visible text in the source, including the disabled email card', () => {
    const src = readFileSync(resolve(process.cwd(), 'src/components/home/HomeSixth.vue'), 'utf8')
    const re = /<a[^>]*href="mailto:([^"]+)"[^>]*>([^<]+)<\/a>/g
    for (const m of src.matchAll(re)) {
      expect(m[1]).toBe(m[2]!.trim())
    }
  })
})
