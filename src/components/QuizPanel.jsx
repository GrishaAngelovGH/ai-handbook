import { useId, useState } from 'react'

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

function createAttempt(quiz) {
  return quiz.questions.map((question) => ({
    ...question,
    options: shuffle(
      question.options.map((option, index) => ({ ...option, id: index })),
    ),
  }))
}

function QuizAttempt({ quiz }) {
  const id = useId()
  const [questions] = useState(() => createAttempt(quiz))

  return (
    <ol className="space-y-6">
      {questions.map((question, questionIndex) => (
        <li key={questionIndex}>
          <fieldset>
            <legend className="text-sm font-semibold text-gray-900 dark:text-white">
              <span className="mr-2 text-purple-600 dark:text-purple-400">
                {questionIndex + 1}.
              </span>
              {question.question}
            </legend>
            <div className="mt-3 space-y-2">
              {question.options.map((option) => (
                <label
                  key={option.id}
                  className="flex cursor-pointer items-start gap-3 rounded-xl border border-gray-200 bg-gray-50/60 px-3 py-2.5 text-sm text-gray-700 transition-colors hover:border-purple-200 hover:bg-purple-50/50 has-checked:border-purple-400 has-checked:bg-purple-50 has-checked:text-gray-900 dark:border-gray-700 dark:bg-gray-800/40 dark:text-gray-300 dark:hover:border-purple-800 dark:hover:bg-purple-950/20 dark:has-checked:border-purple-700 dark:has-checked:bg-purple-950/30 dark:has-checked:text-white"
                >
                  <input
                    type="radio"
                    name={`${id}-q${questionIndex}`}
                    value={option.id}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-purple-600"
                  />
                  <span>{option.text}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </li>
      ))}
    </ol>
  )
}

export default function QuizPanel({ quiz, open, onToggle }) {
  const id = useId()
  const panelId = `${id}-quiz-panel`

  if (!quiz) return null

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
              {open ? 'Hide quiz' : 'Take a quiz'}
            </span>
            <span className="block text-xs text-gray-500 dark:text-gray-400">
              {quiz.questions.length} questions · {Math.round(quiz.passRatio * 100)}% to pass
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
          <QuizAttempt quiz={quiz} />
        </div>
      )}
    </div>
  )
}
