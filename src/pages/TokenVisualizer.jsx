import { Link } from 'react-router-dom'
import BackToTop from '../components/BackToTop'

export default function TokenVisualizer() {
  return (
    <section className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors cursor-default">
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 flex flex-col">
        <div className="w-full flex items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
              Token Visualizer
            </h1>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              An LLM never sees your words. It sees a list of numbers. Here is exactly how your text becomes that list.
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-600 dark:bg-blue-500 text-white transition-all text-sm font-medium hover:bg-blue-700 dark:hover:bg-blue-600 shrink-0"
          >
            ← Back to home
          </Link>
        </div>

        {/* Two-column layout: Input on the left, steps on the right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-8 max-h-[calc(100vh-4rem)] overflow-y-auto">
            <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Input</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Text input, controls and presets will be placed here.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Visualization Steps</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Bytes, pre-tokens, merge trace, and final token IDs will appear here.
              </p>
            </div>
          </div>
        </div>

        <BackToTop ringColor="blue" />
      </main>
    </section>
  )
}
