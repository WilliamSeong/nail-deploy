import type { RouterScrollBehavior } from 'vue-router'

/** Decode a URL fragment into an element ID without ever throwing. */
export function fragmentToId(hash: string): string {
  const raw = hash.startsWith('#') ? hash.slice(1) : hash
  try {
    return decodeURIComponent(raw)
  } catch {
    return raw
  }
}

export const scrollBehavior: RouterScrollBehavior = (to, _from, savedPosition) => {
  if (savedPosition) return savedPosition
  if (to.hash) {
    return new Promise((resolve) => {
      const scrollToHash = (): void => {
        try {
          const id = fragmentToId(to.hash)
          // Look up by ID, never as a CSS selector, so fragments like "foo[" are safe.
          const el = id ? document.getElementById(id) : null
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' })
            resolve(false)
            return
          }
        } catch {
          // fall through to top
        }
        resolve({ top: 0 })
      }
      // Wait a tick so the menu view has painted (especially on client navigations).
      requestAnimationFrame(() => requestAnimationFrame(scrollToHash))
    })
  }
  return { top: 0 }
}
