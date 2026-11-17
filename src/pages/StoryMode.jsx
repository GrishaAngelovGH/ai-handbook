import { Link } from 'react-router-dom'

export default function StoryMode() {
  return (
    <section className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors cursor-default">
      <main className="max-w-3xl mx-auto px-6 py-12 md:py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight">
            Story Mode
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-10 max-w-xl mx-auto">
            A step-by-step story of building software with an AI agent, from the first prompt to a working project.
          </p>
          <Link
            to="/features"
            className="inline-flex items-center justify-center px-10 py-5 text-lg font-semibold rounded-xl border border-purple-200 dark:border-purple-800 bg-purple-600 dark:bg-purple-500 text-white hover:bg-purple-700 dark:hover:bg-purple-600 hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer min-w-55"
          >
            Begin
          </Link>
        </div>
      </main>
    </section>
  )
}
