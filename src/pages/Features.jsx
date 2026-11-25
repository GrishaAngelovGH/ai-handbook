import { Link } from 'react-router-dom'
import { useState, useEffect, useCallback, useRef } from 'react'
import { useListNavigation } from '../hooks/useListNavigation'
import { useScrollToTop } from '../hooks/useScrollToTop'
import BackToTop from '../components/BackToTop'
import Card from '../components/Card.jsx'
import TopicHeader from '../components/TopicHeader.jsx'
import MarkdownRenderer from '../components/MarkdownRenderer.jsx'
import QuizPanel from '../components/QuizPanel.jsx'
import { getQuiz } from '../data/quizzes'
import {
  getAllQuizProgress,
  isTopicComplete,
} from '../persistence/quizProgress'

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
  const headings = []
  let inCodeFence = false

  for (const line of markdown.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) {
      inCodeFence = !inCodeFence
      continue
    }
    if (inCodeFence) continue

    const headingMatch = line.match(/^#{1,3}\s+(.+)/)
    if (headingMatch) {
      headings.push(headingMatch[1].trim().replace(/\*\*/g, ''))
    }
  }

  // Some topic files open with a "# Part N — ..." chapter divider before the
  // actual topic heading. Skip those so the finder lists the numbered topics.
  const title = headings.find((heading) => !/^Part\s+\d+\b/i.test(heading))
  if (title) return title

  const firstLine = markdown.trim().split('\n')[0]
  return headings[0] || firstLine || 'Untitled'
}

function LockIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
      />
    </svg>
  )
}

export default function Features() {
  const [index, setIndex] = useState(0)
  const [showTopicModal, setShowTopicModal] = useState(false)
  const [openQuizId, setOpenQuizId] = useState(null)
  const [gateHint, setGateHint] = useState(false)
  const [, setProgressTick] = useState(0)
  const topic = topics[index]
  const quiz = getQuiz(topic.id)
  const progressMap = getAllQuizProgress()
  const canAdvance = !quiz || isTopicComplete(topic.id, progressMap[topic.id] ?? null)
  const isSelectableTopic = (topicIndex) =>
    topicIndex === index ||
    isTopicComplete(topics[topicIndex].id, progressMap[topics[topicIndex].id] ?? null)
  const isFirst = index === 0
  const isLast = index === topics.length - 1
  const articleRef = useRef(null)

  const completedCount = topics.filter((item) =>
    isTopicComplete(item.id, progressMap[item.id] ?? null),
  ).length
  const progress = (completedCount / topics.length) * 100

  const footerRef = useRef(null)

  // Scroll to top when changing topics so each new topic starts at the top
  useScrollToTop([index])

  // Close the quiz when the topic changes so it does not reopen on a later visit
  useEffect(() => {
    setOpenQuizId(null)
    setGateHint(false)
  }, [topic.id])

  const {
    highlightedIndex,
    setHighlightedIndex,
    listRef,
  } = useListNavigation({
    items: topics,
    initialIndex: index,
    enabled: showTopicModal,
    onSelect: (topicIndex) => {
      if (!isSelectableTopic(topicIndex)) return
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

  const openQuizWithHint = useCallback(() => {
    setOpenQuizId(topic.id)
    setGateHint(true)
  }, [topic.id])

  const handleNext = useCallback(() => {
    if (canAdvance) {
      setGateHint(false)
      setIndex((i) => Math.min(i + 1, topics.length - 1))
    } else {
      openQuizWithHint()
    }
  }, [canAdvance, openQuizWithHint])

  return (
    <section className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors cursor-default">
      <main className="max-w-5xl mx-auto px-6 py-8 md:py-10 flex flex-col items-center w-full">
        <TopicHeader
          topicIndex={index}
          totalTopics={topics.length}
          progress={progress}
          onOpenFinder={openTopicModal}
          containerRef={articleRef}
          resetKey={index}
        />

        <Card className="max-w-3xl w-full" progress={progress}>
          <div ref={articleRef}>
            <MarkdownRenderer>{topic.content}</MarkdownRenderer>
          </div>
        </Card>

        <QuizPanel
          key={topic.id}
          quiz={quiz}
          topicId={topic.id}
          open={openQuizId === topic.id}
          onToggle={() =>
            setOpenQuizId((current) => (current === topic.id ? null : topic.id))
          }
          onAttemptSubmitted={() => setProgressTick((tick) => tick + 1)}
          onReview={() => {
            setOpenQuizId(null)
            articleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }}
        />

        {gateHint && !canAdvance && (
          <p
            role="status"
            className="mt-4 w-full max-w-3xl text-center text-sm font-medium text-amber-600 dark:text-amber-400"
          >
            Pass the quiz to continue.
          </p>
        )}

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
              onClick={(event) => {
                if (!canAdvance) {
                  event.preventDefault()
                  openQuizWithHint()
                }
              }}
              className="w-full text-center px-8 py-3 rounded-xl border border-purple-200 dark:border-purple-800 bg-purple-600 text-white transition-all text-sm font-medium"
            >
              Agentic Workflow
            </Link>
          ) : (
            <button
              onClick={handleNext}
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
                  const selectable = isSelectableTopic(topicIndex)
                  const topicClass = !selectable
                    ? 'bg-gray-50 dark:bg-gray-800/40 border border-gray-200 dark:border-gray-700/60 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                    : isActive
                      ? 'bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300'
                      : isHighlighted
                        ? 'bg-gray-200 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white'
                        : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                  return (
                    <button
                      key={topicItem.id}
                      onClick={() => {
                        if (!selectable) return
                        setIndex(topicIndex)
                        setShowTopicModal(false)
                      }}
                      onMouseEnter={() => {
                        if (selectable) setHighlightedIndex(topicIndex)
                      }}
                      aria-disabled={!selectable || undefined}
                      title={
                        selectable
                          ? undefined
                          : 'Locked — pass the required quizzes to unlock'
                      }
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left transition-colors mb-2 ${
                        topicIndex === topics.length - 1 ? 'mb-0' : ''
                      } ${topicClass}`}
                    >
                      <span className="flex items-center gap-2 text-sm font-medium">
                        {!selectable && <LockIcon />}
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

        <BackToTop hideNearRef={footerRef} ringColor="purple" />
      </main>
    </section>
  )
}
