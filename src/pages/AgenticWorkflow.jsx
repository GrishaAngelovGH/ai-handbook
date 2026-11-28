import { Link } from 'react-router-dom'
import Card from '../components/Card.jsx'
import MarkdownRenderer from '../components/MarkdownRenderer.jsx'
import BackToTop from '../components/BackToTop'

const content = import.meta.glob('../content/Agentic AI Software Development The Real Workflow.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

export default function AgenticWorkflow() {
  const markdownContent = Object.values(content)[0] || ''

  return (
    <section className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors cursor-default">
      <main className="max-w-5xl mx-auto px-6 py-8 md:py-10 flex flex-col items-center">
        <div className="w-full max-w-3xl flex items-center gap-3 mb-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-8 py-3 rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-600 dark:bg-blue-500 text-white transition-all text-sm font-medium"
          >
            ← Back to home
          </Link>
        </div>
        <Card className="max-w-3xl w-full">
          <MarkdownRenderer>{markdownContent}</MarkdownRenderer>
        </Card>

        <BackToTop ringColor="blue" />
      </main>
    </section>
  )
}
