import { useEffect } from 'react'

export function useKeyboardNavigation(
  index,
  isFirst,
  isLast,
  total,
  setIndex,
) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft' && !isFirst) {
        setIndex((i) => Math.max(i - 1, 0))
      }
      if (event.key === 'ArrowRight' && !isLast) {
        setIndex((i) => Math.min(i + 1, total - 1))
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [index, isFirst, isLast, total])
}
