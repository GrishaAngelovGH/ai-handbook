import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation.jsx'
import Card from '../components/Card.jsx'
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

export default function Features() {
  const [index, setIndex] = useState(0)
  const topic = topics[index]
  const isFirst = index === 0
  const isLast = index === topics.length - 1

  const progress = ((index + 1) / topics.length) * 100

  useKeyboardNavigation(index, isFirst, isLast, topics.length, setIndex)

  return (
    <section className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors cursor-default">
      <main className="max-w-5xl mx-auto px-6 py-8 md:py-10 flex flex-col items-center">
        <Card className="max-w-3xl w-full" progress={progress}>
          <MarkdownRenderer>{topic.content}</MarkdownRenderer>
        </Card>

        <div className="mt-10 flex w-full justify-between items-center max-w-3xl gap-4">
          <button
            disabled={isFirst}
            onClick={() => setIndex((i) => Math.max(i - 1, 0))}
            className="px-8 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          <Link
            to="/"
            className="px-8 py-3 rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-600 dark:bg-blue-500 text-white hover:bg-blue-700 dark:hover:bg-blue-600 hover:shadow-lg hover:-translate-y-1 transition-all text-center"
          >
            Home
          </Link>

          {
            isLast ? (
              <Link
                to="/agentic-workflow"
                className="px-8 py-3 rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-600 dark:bg-rose-500 text-white hover:bg-rose-700 dark:hover:bg-rose-600 transition-all"
              >
                Agentic Workflow
              </Link>
            ) : (
              <button
                onClick={() => setIndex((i) => Math.min(i + 1, topics.length - 1))}
                className="px-8 py-3 rounded-xl border border-purple-200 dark:border-purple-800 bg-purple-600 dark:bg-purple-500 text-white hover:bg-purple-700 dark:hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Next
              </button>
            )
          }
        </div>
      </main>
    </section>
  )
}
