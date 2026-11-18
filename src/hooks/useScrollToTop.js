import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Scrolls the window to the top on route changes (pathname)
 * or when any passed dependency changes (e.g. topic index).
 *
 * @param {Array} [deps=[]] - Additional dependencies that should trigger a scroll to top.
 */
export function useScrollToTop(deps = []) {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname, ...deps])
}
