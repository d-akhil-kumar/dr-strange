import { useEffect } from 'react'

/**
 * Fades `[data-reveal]` elements in as they enter the viewport.
 * Re-scans whenever `key` changes (e.g. on route change).
 * Elements already in or above the viewport reveal immediately.
 */
export default function useReveal(key: unknown) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)'))
    if (!els.length) return

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      els.forEach(el => el.classList.add('is-visible'))
      return
    }

    const io = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -4% 0px', threshold: 0.02 },
    )

    for (const el of els) {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-visible')
      } else {
        io.observe(el)
      }
    }

    return () => io.disconnect()
  }, [key])
}
