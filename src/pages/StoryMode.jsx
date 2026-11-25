import { Link } from 'react-router-dom'
import { topics } from '../data/topics'
import {
  getAllQuizProgress,
  isTopicComplete,
} from '../persistence/quizProgress'

function CheckIcon() {
  return (
    <svg
      className="h-3 w-3 shrink-0"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        d="M5 13l4 4L19 7"
      />
    </svg>
  )
}

function CircleIcon() {
  return (
    <svg
      className="h-3 w-3 shrink-0"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8" strokeWidth={2} />
    </svg>
  )
}

export default function StoryMode() {
  const progressMap = getAllQuizProgress()
  const completedCount = topics.filter((topic) =>
    isTopicComplete(topic.id, progressMap[topic.id] ?? null),
  ).length
  const progress = (completedCount / topics.length) * 100

  const anyComplete = completedCount > 0

  const firstIncompleteTopic = topics.find((topic) =>
    !isTopicComplete(topic.id, progressMap[topic.id] ?? null)
  )

  const buttonTo = anyComplete
    ? `/features?topic=${encodeURIComponent(
      firstIncompleteTopic?.id ?? topics[topics.length - 1].id
    )}`
    : '/features'

  const buttonLabel = anyComplete ? 'Continue' : 'Begin'

  return (
    <section className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors cursor-default">
      <main className="max-w-5xl mx-auto px-6 py-12 md:py-16 w-full">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight">
            Story Mode
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-10 max-w-xl mx-auto">
            A step-by-step story of building software with an AI agent, from the first prompt to a working project.
          </p>
          <Link
            to={buttonTo}
            className="inline-flex items-center justify-center px-10 py-5 text-lg font-semibold rounded-xl border border-purple-200 dark:border-purple-800 bg-purple-600 dark:bg-purple-500 text-white hover:bg-purple-700 dark:hover:bg-purple-600 hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer min-w-55"
          >
            {buttonLabel}
          </Link>
        </div>

        <div className="mt-14 md:mt-16">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              All topics
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {completedCount} of {topics.length} topics complete
            </p>
          </div>
          <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-gray-800 overflow-hidden mb-8">
            <div
              className="h-full rounded-full bg-linear-to-r from-purple-600 via-blue-500 to-pink-600 transition-all duration-300"
              style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((topicItem) => {
              const completed = isTopicComplete(
                topicItem.id,
                progressMap[topicItem.id] ?? null,
              )
              return (
                <div
                  key={topicItem.id}
                  className={`flex flex-col justify-between items-center h-full rounded-xl border p-4 ${completed
                    ? 'border-emerald-300/80 border-l-4 border-l-emerald-500 bg-emerald-50/70 dark:border-emerald-800/70 dark:border-l-emerald-500 dark:bg-emerald-950/20'
                    : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900'
                    }`}
                >
                  <span className="block text-sm font-semibold leading-snug text-center text-gray-900 dark:text-white min-h-[2.75rem]">
                    {topicItem.title}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${completed
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
                      }`}
                  >
                    {completed ? <CheckIcon /> : <CircleIcon />}
                    {completed ? 'Completed' : 'Not completed'}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </main>
    </section>
  )
}
