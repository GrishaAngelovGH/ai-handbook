import { Link } from 'react-router-dom'
import { useState, useEffect, useCallback, useRef } from 'react'
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation.jsx'
import { useListNavigation } from '../hooks/useListNavigation.jsx'
import { useBackToTop } from '../hooks/useBackToTop.jsx'
import Card from '../components/Card.jsx'
import ListenControls from '../components/ListenControls.jsx'
import MarkdownRenderer from '../components/MarkdownRenderer.jsx'

const topicModules = import.meta.glob('../content/topics/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

const topics = Object.entries(topicModules)
  .map(([path, content]) => ({
    id: path.split('/').pop()?.replace(/\.md$/, '') || 'topic',
    content: content || '',
  }))
  .sort((a, b) => {
    const numA = parseFloat(a.id.replace(/^topic-/, ''))
    const numB = parseFloat(b.id.replace(/^topic-/, ''))
    if (!isNaN(numA) && !isNaN(numB) && numA !== numB) {
      return numA - numB
    }
    return a.id.localeCompare(b.id)
  })

function extractTitle(markdown) {
  const headingMatch = markdown.match(/^(#{1,3})\s+(.+)/m)
  if (headingMatch) {
    return headingMatch[2].trim().replace(/\*\*/g, '')
  }
  const firstLine = markdown.trim().split('\n')[0]
  return firstLine || 'Untitled'
}

export default function Features() {
  const [index, setIndex] = useState(0)
  const [showTopicModal, setShowTopicModal] = useState(false)
  const topic = topics[index]
  const isFirst = index === 0
  const isLast = index === topics.length - 1
  const articleRef = useRef(null)

  const progress = ((index + 1) / topics.length) * 100

  useKeyboardNavigation(index, isFirst, isLast, topics.length, setIndex)

  const footerRef = useRef(null)
  const { visible: showScrollTop, scrollToTop } = useBackToTop({
    hideNearRef: footerRef,
  })

  // Scroll to top when changing topics so each new topic starts at the top
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [index])

  const {
    highlightedIndex,
    setHighlightedIndex,
    listRef,
  } = useListNavigation({
    items: topics,
    initialIndex: index,
    enabled: showTopicModal,
    onSelect: (topicIndex) => {
      setIndex(topicIndex)
      setShowTopicModal(false)
    },
    onClose: () => setShowTopicModal(false),
  })

  const openTopicModal = useCallback(() => {
    setHighlightedIndex(index)
    setShowTopicModal(true)
  }, [index, setHighlightedIndex])

  const closeTopicModal = useCallback(() => setShowTopicModal(false), [])

  // Ctrl+F to open topic finder (page-specific, stays in component)
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.ctrlKey && event.key === 'f') {
        event.preventDefault()
        setShowTopicModal(true)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleBackdropClick = useCallback(
    (event) => {
      if (event.target === event.currentTarget) {
        setShowTopicModal(false)
      }
    },
    []
  )

  return (
    <section className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors cursor-default">
      <main className="max-w-5xl mx-auto px-6 py-8 md:py-10 flex flex-col items-center w-full">
        <div className="w-full max-w-3xl flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Topic {index + 1} of {topics.length}
            </span>
          </div>
          <span className="text-xs font-bold text-gray-600 dark:text-gray-300">
            {Math.round(progress)}%
          </span>
          <button
            onClick={openTopicModal}
            className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            aria-label="Open topic finder"
          >
            Find topic
          </button>
        </div>

        <ListenControls containerRef={articleRef} resetKey={index} />

        <Card className="max-w-3xl w-full" progress={progress}>
          <div ref={articleRef}>
            <MarkdownRenderer>{topic.content}</MarkdownRenderer>
          </div>
        </Card>

        <div
          ref={footerRef}
          className="mt-10 grid w-full grid-cols-3 items-center max-w-3xl gap-4"
        >
          <button
            disabled={isFirst}
            onClick={() => setIndex((i) => Math.max(i - 1, 0))}
            className="w-full px-8 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-200 dark:bg-gray-700 text-sm font-medium text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600 disabled:bg-gray-100 dark:disabled:bg-gray-800/60 disabled:text-gray-400 dark:disabled:text-gray-500 disabled:border-gray-200 dark:disabled:border-gray-700 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          <Link
            to="/"
            className="w-full text-center px-8 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm font-medium text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            Home
          </Link>

          {isLast ? (
            <Link
              to="/agentic-workflow"
              className="w-full text-center px-8 py-3 rounded-xl border border-purple-200 dark:border-purple-800 bg-purple-600 text-white transition-all text-sm font-medium"
            >
              Agentic Workflow
            </Link>
          ) : (
            <button
              onClick={() => setIndex((i) => Math.min(i + 1, topics.length - 1))}
              className="w-full px-8 py-3 rounded-xl border border-purple-200 dark:border-purple-800 bg-purple-600 text-white transition-all text-sm font-medium"
            >
              Next
            </button>
          )}
        </div>

        {/* Topic finder modal */}
        {showTopicModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label="Choose a topic"
          >
            <div
              className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm"
              onClick={handleBackdropClick}
            />
            <div
              className="relative w-full max-w-md max-h-[90vh] bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-2xl p-6 mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Choose a topic
                </h2>
                <button
                  onClick={closeTopicModal}
                  className="rounded-full p-2 text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                  aria-label="Close topic finder"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <div
                ref={listRef}
                className="overflow-y-auto pr-2 max-h-[calc(90vh-10rem)] custom-scrollbar"
              >
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                  Press Esc to close
                </p>
                {topics.map((topicItem, topicIndex) => {
                  const isActive = topicIndex === index
                  const isHighlighted = topicIndex === highlightedIndex
                  const topicClass = isActive
                    ? 'bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300'
                    : isHighlighted
                      ? 'bg-gray-200 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white'
                      : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                  return (
                    <button
                      key={topicItem.id}
                      onClick={() => {
                        setIndex(topicIndex)
                        setShowTopicModal(false)
                      }}
                      onMouseEnter={() => setHighlightedIndex(topicIndex)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left transition-colors mb-2 ${
                        topicIndex === topics.length - 1 ? 'mb-0' : ''
                      } ${topicClass}`}
                    >
                      <span className="text-sm font-medium">
                        {extractTitle(topicItem.content)}
                      </span>
                      <span className="text-[10px] font-bold tracking-wider text-gray-400 dark:text-gray-500">
                        {topicIndex + 1}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          aria-hidden={!showScrollTop}
          tabIndex={showScrollTop ? 0 : -1}
          className={`fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-lg transition-all duration-200 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 dark:focus-visible:ring-offset-gray-950 ${
            showScrollTop
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-2 opacity-0'
          }`}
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
      </main>
    </section>
  )
}
