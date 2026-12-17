import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { RouteLocationNormalized } from 'vue-router'
import { fragmentToId, scrollBehavior } from '../scroll'

const route = (hash: string) => ({ path: '/menu', hash }) as RouteLocationNormalized
const run = (hash: string, saved: { left: number; top: number } | null = null) =>
  scrollBehavior(route(hash), route(''), saved) as Promise<unknown> | unknown

describe('scrollBehavior', () => {
  beforeEach(() => {
    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
      cb(0)
      return 0
    })
    document.body.innerHTML = '<section id="dazzle-dry"></section>'
  })
  afterEach(() => {
    vi.unstubAllGlobals()
    document.body.innerHTML = ''
  })

  it.each(['#foo[', '#missing', '#%E0%A4%A'])('resolves %s to the top', async (hash) => {
    await expect(run(hash)).resolves.toEqual({ top: 0 })
  })

  it('scrolls to an existing section by id', async () => {
    const el = document.getElementById('dazzle-dry') as HTMLElement
    el.scrollIntoView = vi.fn()
    await expect(run('#dazzle-dry')).resolves.toBe(false)
    expect(el.scrollIntoView).toHaveBeenCalledOnce()
  })

  it('restores saved positions on history navigation', () => {
    const saved = { left: 0, top: 420 }
    expect(run('#dazzle-dry', saved)).toBe(saved)
  })

  it('returns top without a hash', () => {
    expect(run('')).toEqual({ top: 0 })
  })

  it('decodes fragments safely', () => {
    expect(fragmentToId('#a%20b')).toBe('a b')
    expect(fragmentToId('#%E0%A4%A')).toBe('%E0%A4%A')
  })
})
