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
 */
export function useListNavigation({ items, initialIndex = 0, onSelect, onClose }) {
  const [highlightedIndex, setHighlightedIndex] = useState(initialIndex)
  const listRef = useRef(null)

  // Auto-scroll the highlighted item into view whenever it changes
  useEffect(() => {
    if (!listRef.current) return
    const buttons = listRef.current.querySelectorAll('button')
    const button = buttons[highlightedIndex]
    if (button) {
      button.scrollIntoView({ block: 'nearest' })
    }
  }, [highlightedIndex, items.length])

  // Keyboard navigation
  useEffect(() => {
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
  }, [items.length, highlightedIndex, onSelect, onClose])

  return { highlightedIndex, setHighlightedIndex, listRef }
}
