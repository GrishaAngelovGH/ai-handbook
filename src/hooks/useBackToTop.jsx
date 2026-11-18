import { useCallback, useEffect, useState } from 'react'

/**
 * Tracks whether a back-to-top control should be shown.
 *
 * The control appears once the page is scrolled past `triggerOffset`. When
 * `hideNearRef` points at an element (for example a footer navigation), the
 * control is hidden while that element is in the viewport so it never covers it.
 *
 * @param {Object} [options]
 * @param {number} [options.triggerOffset] - Scroll distance in pixels before
 *   showing the control. Defaults to 75% of the viewport height.
 * @param {React.RefObject<HTMLElement>} [options.hideNearRef] - Element whose
 *   visibility hides the control.
 * @returns {{ visible: boolean, scrollToTop: () => void }}
 */
export function useBackToTop({ triggerOffset, hideNearRef } = {}) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const offset = triggerOffset ?? window.innerHeight * 0.75
      const past = window.scrollY > offset
      const hideElement = hideNearRef?.current
      const hideElementInView = hideElement
        ? hideElement.getBoundingClientRect().top < window.innerHeight
        : false
      setVisible(past && !hideElementInView)
    }

    const handleScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [triggerOffset, hideNearRef])

  const scrollToTop = useCallback(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [])

  return { visible, scrollToTop }
}
