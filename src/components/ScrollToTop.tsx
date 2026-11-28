import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const keyFor = (key: string) => `scroll:${key}`

/**
 * Scroll behavior:
 *  - PUSH/REPLACE navigations scroll to the top instantly
 *  - POP (back/forward) restores the exact scroll position of that history entry
 *  - position is remembered per entry in sessionStorage as you scroll
 */
export default function ScrollToTop() {
  const location = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    if (navigationType === 'POP') {
      let y = 0
      try {
        y = Number(sessionStorage.getItem(keyFor(location.key)) ?? '0') || 0
      } catch {
        y = 0
      }
      window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [location.key, location.pathname, navigationType])

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        try {
          sessionStorage.setItem(keyFor(location.key), String(window.scrollY))
        } catch {
          // best-effort persistence
        }
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [location.key])

  return null
}
