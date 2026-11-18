import { useState, useEffect, useRef } from 'react'

/**
 * Hook for keyboard-driven list navigation inside modals, dropdowns, or
 * any focus-trapped list.
 *
 * - ArrowUp / ArrowDown move the highlight (wraps at edges)
 * - Enter selects the highlighted item
 * - Escape closes the list
 * - Highlighted item is auto-scrolled into view
 *
 * @param {Array} items - The list of items to navigate
 * @param {number} initialIndex - Index to highlight when the list opens
 * @param {Function} onSelect - Called with the selected index on Enter
 * @param {Function} onClose - Called on Escape
 * @param {boolean} enabled - When false, listeners are detached so the list
 *   does not hijack global keys (e.g. page scrolling) while it is closed
 */
export function useListNavigation({
  items,
  initialIndex = 0,
  onSelect,
  onClose,
  enabled = true,
}) {
  const [highlightedIndex, setHighlightedIndex] = useState(initialIndex)
  const listRef = useRef(null)

  // Auto-scroll the highlighted item into view whenever it changes
  useEffect(() => {
    if (!enabled || !listRef.current) return
    const buttons = listRef.current.querySelectorAll('button')
    const button = buttons[highlightedIndex]
    if (button) {
      button.scrollIntoView({ block: 'nearest' })
    }
  }, [enabled, highlightedIndex, items.length])

  // Keyboard navigation
  useEffect(() => {
    if (!enabled) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.()
        return
      }

      if (event.key === 'ArrowUp') {
        event.preventDefault()
        setHighlightedIndex((prev) => (prev - 1 + items.length) % items.length)
        return
      }

      if (event.key === 'ArrowDown') {
        event.preventDefault()
        setHighlightedIndex((prev) => (prev + 1) % items.length)
        return
      }

      if (event.key === 'Enter') {
        event.preventDefault()
        onSelect?.(highlightedIndex)
        return
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [enabled, items.length, highlightedIndex, onSelect, onClose])

  return { highlightedIndex, setHighlightedIndex, listRef }
}
