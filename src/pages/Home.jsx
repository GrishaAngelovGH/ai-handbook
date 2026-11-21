import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors cursor-default">
      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-b from-gray-900 dark:from-white via-gray-800 dark:via-gray-800 to-gray-600 dark:to-gray-400 mb-6 leading-tight">
            Introduction to AI Agents
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-600 dark:text-gray-300 mb-10 font-light max-w-xl mx-auto leading-relaxed">
            From First Prompt to Building Real Applications
          </h2>
        </div>

        <div className="max-w-4xl mx-auto mt-12">
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
            A practical, story-driven guide to understanding AI agents, context engineering, agent
            instructions, MCP, development loops, subagents, and the modern AI-assisted software
            development process.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <Link
              to="/story-mode"
              className="inline-flex items-center justify-center px-10 py-5 text-lg font-semibold rounded-xl border border-purple-200 dark:border-purple-800 bg-purple-600 dark:bg-purple-500 text-white hover:bg-purple-700 dark:hover:bg-purple-600 hover:shadow-lg hover:-translate-y-1 transition-all min-w-55 cursor-pointer"
            >
              Story Mode
            </Link>
            <Link
              to="/agentic-workflow"
              className="inline-flex items-center justify-center px-10 py-5 text-lg font-semibold rounded-xl border border-orange-300 dark:border-orange-700 bg-orange-600 text-white hover:bg-orange-500 hover:shadow-lg hover:-translate-y-1 transition-all min-w-55 cursor-pointer"
            >
              Agentic Workflow
            </Link>
            <Link
              to="/glossary"
              className="inline-flex items-center justify-center px-10 py-5 text-lg font-semibold rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-600 dark:bg-blue-500 text-white hover:bg-blue-700 dark:hover:bg-blue-600 hover:shadow-lg hover:-translate-y-1 transition-all min-w-55 cursor-pointer"
            >
              Glossary
            </Link>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-3 text-left">
            <div className="rounded-xl border border-purple-200 dark:border-purple-800 bg-white dark:bg-gray-900 p-5">
              <h3 className="font-semibold text-purple-700 dark:text-purple-300 mb-2">Story Mode</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                A step-by-step story that builds the ideas in order, from the first
                prompt to a working project.
              </p>
            </div>
            <div className="rounded-xl border border-orange-300 dark:border-orange-700 bg-white dark:bg-gray-900 p-5">
              <h3 className="font-semibold text-orange-700 dark:text-orange-300 mb-2">Agentic Workflow</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                A practical walkthrough of the core process: the stages, and the files you create
                at each one.
              </p>
            </div>
            <div className="rounded-xl border border-blue-200 dark:border-blue-800 bg-white dark:bg-gray-900 p-5">
              <h3 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">Glossary</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                Plain-language definitions of the terms used in the guide.
              </p>
            </div>
          </div>
        </div>
      </main>
    </section>
  )
}
