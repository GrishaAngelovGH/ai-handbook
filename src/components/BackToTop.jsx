import { useBackToTop } from '../hooks/useBackToTop'

export default function BackToTop({
  hideNearRef,
  triggerOffset,
  ringColor = 'purple',
  className = '',
}) {
  const { visible, scrollToTop } = useBackToTop({ hideNearRef, triggerOffset })

  const ringClass =
    ringColor === 'blue'
      ? 'focus-visible:ring-blue-500'
      : 'focus-visible:ring-purple-500'

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-lg transition-all duration-200 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 ${ringClass} focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 dark:focus-visible:ring-offset-gray-950 ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-2 opacity-0'
      } ${className}`.trim()}
    >
      <svg
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
      </svg>
    </button>
  )
}
