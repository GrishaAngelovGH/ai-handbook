import { useId, useState } from 'react'
import confetti from 'canvas-confetti'
import {
  getQuizProgress,
  isPassingScore,
  recordQuizAttempt,
} from '../persistence/quizProgress'

const optionBaseClass =
  'flex items-start gap-3 rounded-xl border px-3 py-2.5 text-sm transition-colors'

const optionIdleClass =
  'border-gray-200 bg-gray-50/60 text-gray-700 hover:border-purple-200 hover:bg-purple-50/50 has-checked:border-purple-400 has-checked:bg-purple-50 has-checked:text-gray-900 dark:border-gray-700 dark:bg-gray-800/40 dark:text-gray-300 dark:hover:border-purple-800 dark:hover:bg-purple-950/20 dark:has-checked:border-purple-700 dark:has-checked:bg-purple-950/30 dark:has-checked:text-white'

const optionCorrectClass =
  'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-200'

const optionWrongClass =
  'border-red-400 bg-red-50 text-red-900 dark:border-red-700 dark:bg-red-950/30 dark:text-red-200'

const optionMutedClass =
  'border-gray-200 bg-gray-50/60 text-gray-500 dark:border-gray-700 dark:bg-gray-800/40 dark:text-gray-400'

function QuestionIcon() {
  return (
    <svg
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01"
      />
      <circle cx="12" cy="12" r="9" strokeWidth={2} />
    </svg>
  )
}

function ChevronIcon({ open }) {
  return (
    <svg
      className={`h-5 w-5 shrink-0 text-purple-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
    </svg>
  )
}

function shuffle(items) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

const CONFETTI_COLORS = ['#7c3aed', '#a78bfa', '#34d399', '#fbbf24', '#f472b6']

function celebratePass() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const base = { colors: CONFETTI_COLORS, disableForReducedMotion: true }
  confetti({ ...base, particleCount: 120, spread: 75, origin: { y: 0.6 } })
  confetti({ ...base, particleCount: 60, angle: 60, spread: 60, origin: { x: 0, y: 0.8 } })
  confetti({ ...base, particleCount: 60, angle: 120, spread: 60, origin: { x: 1, y: 0.8 } })
}

function createAttempt(quiz) {
  return quiz.questions.map((question) => ({
    ...question,
    options: shuffle(
      question.options.map((option, index) => ({ ...option, id: index })),
    ),
  }))
}

function getOptionClass({ option, selectedId, submitted }) {
  if (!submitted) {
    return `${optionBaseClass} cursor-pointer ${optionIdleClass}`
  }

  if (option.correct) {
    return `${optionBaseClass} cursor-default ${optionCorrectClass}`
  }

  if (option.id === selectedId) {
    return `${optionBaseClass} cursor-default ${optionWrongClass}`
  }

  return `${optionBaseClass} cursor-default ${optionMutedClass}`
}

function QuizAttempt({ quiz, topicId, onReview, onAttemptRecorded }) {
  const id = useId()
  const [questions, setQuestions] = useState(() => createAttempt(quiz))
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const total = questions.length
  const answeredCount = questions.reduce(
    (count, _question, index) => count + (answers[index] === undefined ? 0 : 1),
    0,
  )
  const allAnswered = answeredCount === total

  const score = questions.reduce((count, question, index) => {
    const selected = question.options.find((option) => option.id === answers[index])
    return count + (selected?.correct ? 1 : 0)
  }, 0)
  const scorePercent = Math.round((score / total) * 100)
  const passed = score / total >= quiz.passRatio

  function handleSubmit(event) {
    event.preventDefault()
    if (!allAnswered) return
    const entry = recordQuizAttempt(topicId, score, total)
    onAttemptRecorded?.(entry)
    if (passed) celebratePass()
    setSubmitted(true)
  }

  function handleRetry() {
    setQuestions(createAttempt(quiz))
    setAnswers({})
    setSubmitted(false)
  }

  function handleAnswer(questionIndex, optionId) {
    if (submitted) return
    setAnswers((current) => ({ ...current, [questionIndex]: optionId }))
  }

  return (
    <form onSubmit={handleSubmit}>
      <ol className="space-y-6">
        {questions.map((question, questionIndex) => {
          const selectedId = answers[questionIndex]
          const selectedOption = question.options.find(
            (option) => option.id === selectedId,
          )
          const isCorrect = selectedOption?.correct === true

          return (
            <li key={questionIndex}>
              <fieldset disabled={submitted}>
                <legend className="text-sm font-semibold text-gray-900 dark:text-white">
                  <span className="mr-2 text-purple-600 dark:text-purple-400">
                    {questionIndex + 1}.
                  </span>
                  {question.question}
                  {submitted && (
                    <span
                      className={`ml-2 inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${
                        isCorrect
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-red-200 bg-red-50 text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300'
                      }`}
                    >
                      {isCorrect ? 'Correct' : 'Incorrect'}
                    </span>
                  )}
                </legend>
                <div className="mt-3 space-y-2">
                  {question.options.map((option) => (
                    <label
                      key={option.id}
                      className={getOptionClass({
                        option,
                        selectedId,
                        submitted,
                      })}
                    >
                      <input
                        type="radio"
                        name={`${id}-q${questionIndex}`}
                        value={option.id}
                        checked={selectedId === option.id}
                        onChange={() => handleAnswer(questionIndex, option.id)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-purple-600"
                      />
                      <span className="flex-1">{option.text}</span>
                      {submitted && option.correct && (
                        <span
                          className="mt-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400"
                          aria-hidden="true"
                        >
                          ✓
                        </span>
                      )}
                      {submitted && selectedId === option.id && !option.correct && (
                        <span
                          className="mt-0.5 text-xs font-bold text-red-600 dark:text-red-400"
                          aria-hidden="true"
                        >
                          ✗
                        </span>
                      )}
                    </label>
                  ))}
                </div>
                {submitted && (
                  <p className="mt-3 rounded-xl border border-gray-200/70 bg-gray-50/70 px-3 py-2 text-xs leading-relaxed text-gray-600 dark:border-gray-700/70 dark:bg-gray-800/40 dark:text-gray-300">
                    <span className="font-semibold text-gray-700 dark:text-gray-200">
                      Explanation:{' '}
                    </span>
                    {question.explanation}
                  </p>
                )}
              </fieldset>
            </li>
          )
        })}
      </ol>

      {!submitted ? (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4 dark:border-gray-800">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {answeredCount} of {total} answered
          </p>
          <button
            type="submit"
            disabled={!allAnswered}
            className="inline-flex items-center justify-center rounded-xl bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-700 focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500 dark:disabled:bg-gray-700 dark:disabled:text-gray-400"
          >
            Check answers
          </button>
        </div>
      ) : (
        <div
          className={`mt-6 rounded-2xl border p-4 ${
            passed
              ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/20'
              : 'border-amber-200 bg-amber-50/70 dark:border-amber-900/60 dark:bg-amber-950/20'
          }`}
          aria-live="polite"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p
                className={`text-sm font-semibold ${
                  passed
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-amber-700 dark:text-amber-300'
                }`}
              >
                {passed ? 'You passed this quiz' : 'Not quite yet'}
              </p>
              <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                {score} of {total} correct ({scorePercent}%) · pass mark{' '}
                {Math.round(quiz.passRatio * 100)}%
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
              >
                Try again
              </button>
              <button
                type="button"
                onClick={onReview}
                className="inline-flex items-center justify-center rounded-xl border border-purple-200 bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-700 focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:outline-none dark:border-purple-800"
              >
                Review this topic
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  )
}

export default function QuizPanel({
  quiz,
  topicId,
  open,
  onToggle,
  onReview,
  onAttemptSubmitted,
}) {
  const id = useId()
  const panelId = `${id}-quiz-panel`
  const [progress, setProgress] = useState(() => getQuizProgress(topicId))

  if (!quiz) return null

  const bestScore = progress?.bestScore ?? null
  const completed = isPassingScore(bestScore, quiz.passRatio)

  return (
    <div className="mt-6 w-full max-w-3xl">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-purple-200/80 bg-linear-to-r from-purple-50 via-white to-blue-50 px-4 py-3.5 text-left shadow-xs transition-all hover:border-purple-300 hover:shadow-md focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:outline-none dark:border-purple-900/60 dark:from-purple-950/40 dark:via-gray-900 dark:to-blue-950/30 dark:hover:border-purple-800"
      >
        <span className="flex items-center gap-3">
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-600 text-white shadow-sm"
            aria-hidden="true"
          >
            <QuestionIcon />
          </span>
          <span>
            <span className="block text-sm font-semibold text-gray-900 dark:text-white">
              {open ? 'Hide quiz' : completed ? 'Retake quiz' : 'Take a quiz'}
            </span>
            <span className="block text-xs text-gray-500 dark:text-gray-400">
              {completed
                ? `Completed · best ${Math.round(bestScore * 100)}%`
                : `${quiz.questions.length} questions · ${Math.round(quiz.passRatio * 100)}% to pass`}
            </span>
          </span>
        </span>
        <ChevronIcon open={open} />
      </button>

      {open && (
        <div
          id={panelId}
          className="mt-3 rounded-3xl border border-gray-200/60 bg-white p-5 shadow-md dark:border-gray-800/60 dark:bg-gray-900 md:p-6"
        >
          <QuizAttempt
            quiz={quiz}
            topicId={topicId}
            onReview={onReview}
            onAttemptRecorded={(entry) => {
              setProgress(entry)
              onAttemptSubmitted?.()
            }}
          />
        </div>
      )}
    </div>
  )
}
