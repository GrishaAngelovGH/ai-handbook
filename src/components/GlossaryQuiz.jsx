import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import confetti from 'canvas-confetti'
import { GLOSSARY_TERMS } from '../data/glossary'

function shuffle(items) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
      ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

const CONFETTI_COLORS = ['#7c3aed', '#a78bfa', '#34d399', '#fbbf24', '#f472b6']

function celebrate() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const base = { colors: CONFETTI_COLORS, disableForReducedMotion: true }
  confetti({ ...base, particleCount: 120, spread: 80, origin: { y: 0.5 } })
  confetti({ ...base, particleCount: 60, angle: 60, spread: 60, origin: { x: 0, y: 0.7 } })
  confetti({ ...base, particleCount: 60, angle: 120, spread: 60, origin: { x: 1, y: 0.7 } })
}

const optionBase =
  'flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-sm'

const optionIdle =
  'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 cursor-pointer hover:border-gray-300 dark:hover:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700'

const optionSelected =
  'border-purple-500 dark:border-purple-400 bg-purple-50 dark:bg-purple-900/30 text-gray-900 dark:text-white'

const optionCorrect =
  'border-emerald-400 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-900 dark:text-emerald-200'

const optionWrong =
  'border-red-400 dark:border-red-500 bg-red-50 dark:bg-red-900/20 text-red-900 dark:text-red-200'

function QuizQuestion({ term, options, selectedOption, feedback, currentIndex, total, onSelect, onNext }) {
  const optionClass = (index) => {
    const isCorrect = options[index]?.correct
    const isSelected = index === selectedOption

    if (feedback) {
      if (isCorrect) return `${optionBase} ${optionCorrect}`
      if (isSelected) return `${optionBase} ${optionWrong}`
      return `${optionBase} ${optionIdle} cursor-default`
    }

    return isSelected ? `${optionBase} ${optionSelected}` : `${optionBase} ${optionIdle}`
  }

  return (
    <article
      className="flex-1 rounded-2xl border border-white/30 dark:border-white/10 bg-white/90 dark:bg-gray-900/95 backdrop-blur-md shadow-2xl p-6 md:p-10 text-gray-900 dark:text-gray-100"
    >
      <div className="mb-6 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/30 dark:border-white/10 bg-white/20 dark:bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Question {currentIndex + 1} of {total}
        </span>
      </div>

      <h3 className="text-xl md:text-2xl font-bold mb-6 leading-tight">
        What does{' '}
        <span className="text-purple-600 dark:text-purple-400 italic font-semibold">“{term.term}”</span>
        mean?
      </h3>

      <div className="space-y-3">
        {options.map((option, index) => (
          <label key={index} className={optionClass(index)}>
            <input
              type="radio"
              name="glossary-quiz-answer"
              checked={selectedOption === index}
              onChange={() => onSelect(index)}
              disabled={feedback !== null}
              className="mt-0.5 h-4 w-4 shrink-0 rounded accent-purple-500"
            />
            <span className="flex-1 min-w-0 leading-relaxed">{option.text}</span>
          </label>
        ))}
      </div>

      <footer className="mt-4 flex items-end justify-between pt-4 border-t border-gray-100 dark:border-white/10">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {feedback === null ? 'Tap an answer to find out.' : feedback === 'correct' ? 'Moving on to the next term…' : ''}
        </p>
        <button
          type="button"
          onClick={onNext}
          disabled={feedback !== 'wrong'}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-purple-500 dark:border-purple-400 bg-purple-600 dark:bg-purple-600/90 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-purple-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 dark:focus-visible:ring-purple-400 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-purple-600"
        >
          Next term <span aria-hidden="true">→</span>
        </button>
      </footer>
    </article>
  )
}

function QuizResult({ score, total, percent, onRestart, onClose }) {
  const message =
    percent === 100
      ? 'Perfect score!'
      : percent >= 70
        ? 'Great job!'
        : 'Keep exploring the glossary — you’ll get there.'

  return (
    <article
      className="flex-1 flex flex-col items-center justify-center rounded-2xl border border-white/30 dark:border-white/10 bg-white/90 dark:bg-gray-900/95 backdrop-blur-md shadow-2xl p-8 md:p-12 text-center text-gray-900 dark:text-gray-100"
    >
      <div className="mb-6">
        <span className="text-6xl font-bold text-transparent bg-clip-text bg-linear-to-r from-purple-600 via-blue-500 to-pink-500 dark:from-purple-400 dark:via-blue-400 dark:to-pink-400">
          {score}
        </span>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          of {total} correct
        </p>
      </div>
      <p className="text-lg font-semibold mb-8">{percent}% — {message}</p>
      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
        <button
          type="button"
          onClick={onRestart}
          className="flex-1 rounded-xl border border-purple-500 dark:border-purple-400 bg-purple-600 dark:bg-purple-600/90 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-purple-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 dark:focus-visible:ring-purple-400"
        >
          Play again
        </button>
        <button
          type="button"
          onClick={onClose}
          className="flex-1 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-5 py-3 text-sm font-semibold text-gray-900 dark:text-white transition-all hover:bg-gray-50 dark:hover:bg-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 dark:focus-visible:ring-purple-400"
        >
          Close
        </button>
      </div>
    </article>
  )
}

export default function GlossaryQuiz({ open = false, onClose }) {
  const [isOpen, setIsOpen] = useState(open)
  const [order, setOrder] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [feedback, setFeedback] = useState(null) // 'correct' | 'wrong'
  const [score, setScore] = useState(0)
  const [options, setOptions] = useState([])
  const finishedRef = useRef(false)

  const closeQuiz = useCallback(() => {
    setIsOpen(false)
    onClose()
  }, [onClose])

  // Mirror the open prop into local state
  useEffect(() => {
    setIsOpen(open)
  }, [open])

  // Start a fresh shuffled quiz whenever the modal opens
  useEffect(() => {
    if (!isOpen) return

    const shuffled = shuffle(GLOSSARY_TERMS)
    setOrder(shuffled.map((term) => term.id))
    setCurrentIndex(0)
    setSelectedOption(null)
    setFeedback(null)
    setScore(0)
    finishedRef.current = false
  }, [isOpen])

  const term = useMemo(
    () => GLOSSARY_TERMS.find((t) => t.id === order[currentIndex]),
    [order, currentIndex],
  )

  // Build randomized answers for the current term: its own definition plus
  // three definitions from other terms, all shuffled.
  useEffect(() => {
    if (!term) return

    const correct = { text: term.definition, correct: true }
    const distractors = shuffle(GLOSSARY_TERMS.filter((t) => t.id !== term.id))
      .slice(0, 3)
      .map((t) => ({ text: t.definition, correct: false }))

    setOptions(shuffle([correct, ...distractors]))
    setSelectedOption(null)
    setFeedback(null)
  }, [term])

  // Auto-advance to the next term after a correct answer
  useEffect(() => {
    if (feedback !== 'correct') return

    const timer = setTimeout(() => {
      setCurrentIndex((i) => i + 1)
      if (currentIndex + 1 >= order.length) {
        finishedRef.current = true
        celebrate()
      }
    }, 900)

    return () => clearTimeout(timer)
  }, [feedback, currentIndex, order.length])

  // Prevent background scroll while the modal is open
  useEffect(() => {
    if (!isOpen) return

    const scrollY = window.scrollY
    document.body.style.top = `-${scrollY}px`
    document.body.style.position = 'fixed'
    document.body.style.width = '100%'
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    return () => {
      document.body.style.top = ''
      document.body.style.position = ''
      document.body.style.width = ''
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
      window.scrollTo(0, scrollY)
    }
  }, [isOpen])

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeQuiz()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, closeQuiz])

  const handleBackdropClick = useCallback(
    (event) => {
      if (event.target === event.currentTarget) closeQuiz()
    },
    [closeQuiz],
  )

  const handleSelect = (index) => {
    if (feedback) return

    setSelectedOption(index)
    const isCorrect = options[index]?.correct
    setFeedback(isCorrect ? 'correct' : 'wrong')
    if (isCorrect) setScore((current) => current + 1)
  }

  const goNext = () => {
    setCurrentIndex((i) => i + 1)
    setSelectedOption(null)
    setFeedback(null)
  }

  const restartQuiz = () => {
    const shuffled = shuffle(GLOSSARY_TERMS)
    setOrder(shuffled.map((term) => term.id))
    setCurrentIndex(0)
    setSelectedOption(null)
    setFeedback(null)
    setScore(0)
    finishedRef.current = false
  }

  const total = order.length
  const finished = currentIndex >= total && total > 0
  const percent = total ? Math.round((score / total) * 100) : 0

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Glossary quiz"
      onClick={handleBackdropClick}
    >
      {/* Dimming backdrop that hides the page behind the quiz */}
      <div
        className="fixed inset-0 -z-10 bg-black/45 dark:bg-black/65 backdrop-blur-md transition-opacity"
        onClick={handleBackdropClick}
        aria-hidden="true"
      />

      {/* Fancy animated background behind the card only */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-8%] left-[-8%] w-160 h-160 rounded-full bg-purple-500/20 blur-[128px] animate-pulse" aria-hidden="true" />
        <div className="absolute bottom-[-8%] right-[-8%] w-xl h-144 rounded-full bg-blue-500/20 blur-[120px] animate-[spin_12s_linear_infinite]" aria-hidden="true" />
        <div className="absolute top-[30%] left-[40%] w-md h-112 rounded-full bg-pink-500/20 blur-[96px] animate-[spin_16s_linear_infinite_reverse]" aria-hidden="true" />
      </div>

      <div
        className="relative z-10 w-full max-w-4xl rounded-3xl border border-white/30 dark:border-white/10 bg-white/20 dark:bg-gray-900/80 backdrop-blur-lg shadow-2xl p-6 md:p-10 transition-all"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-8">
          <div>
            <h2 id="glossary-quiz-title" className="text-2xl font-bold tracking-tight text-white">
              Glossary Quiz
            </h2>
            <p className="text-sm text-white mt-1 opacity-90">
              {total} terms · {score} correct
            </p>
          </div>
          <button
            type="button"
            onClick={closeQuiz}
            className="rounded-xl p-2 bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 shadow-lg hover:bg-purple-200 dark:hover:bg-purple-900/60 hover:text-purple-900 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 dark:focus-visible:ring-purple-400"
            aria-label="Close quiz"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div aria-labelledby="glossary-quiz-title">
          {finished ? (
            <QuizResult
              score={score}
              total={total}
              percent={percent}
              onRestart={restartQuiz}
              onClose={closeQuiz}
            />
          ) : term ? (
            <QuizQuestion
              term={term}
              options={options}
              selectedOption={selectedOption}
              feedback={feedback}
              currentIndex={currentIndex}
              total={total}
              onSelect={handleSelect}
              onNext={goNext}
            />
          ) : null}
        </div>
      </div>
    </div>
  )
}
