import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="min-h-screen flex flex-col justify-center bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors cursor-default">
      <main className="max-w-5xl mx-auto px-6 py-6 md:py-8 w-full">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-b from-gray-900 dark:from-white via-gray-800 dark:via-gray-800 to-gray-600 dark:to-gray-400 mb-3 leading-tight">
            Introduction to AI Agents
          </h1>
          <h2 className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-4 font-light max-w-xl mx-auto leading-relaxed">
            From First Prompt to Building Real Applications
          </h2>
        </div>

        <div className="max-w-4xl mx-auto mt-6">
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-6 text-center">
            A practical, story-driven guide to understanding AI agents, context engineering, agent
            instructions, MCP, development loops, subagents, and the modern AI-assisted software
            development process.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 justify-center mt-6">
            <Link
              to="/story-mode"
              className="inline-flex items-center justify-center px-4 py-3 text-base font-semibold rounded-xl border border-purple-200 dark:border-purple-800 bg-purple-600 dark:bg-purple-500 text-white hover:bg-purple-700 dark:hover:bg-purple-600 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer text-center"
            >
              Story Mode
            </Link>
            <Link
              to="/agentic-workflow"
              className="inline-flex items-center justify-center px-4 py-3 text-base font-semibold rounded-xl border border-orange-300 dark:border-orange-700 bg-orange-600 text-white hover:bg-orange-500 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer text-center"
            >
              Agentic Workflow
            </Link>
            <Link
              to="/glossary"
              className="inline-flex items-center justify-center px-4 py-3 text-base font-semibold rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-600 dark:bg-blue-500 text-white hover:bg-blue-700 dark:hover:bg-blue-600 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer text-center"
            >
              Glossary
            </Link>
            <Link
              to="/token-visualizer"
              className="inline-flex items-center justify-center px-4 py-3 text-base font-semibold rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-600 dark:bg-emerald-500 text-white hover:bg-emerald-700 dark:hover:bg-emerald-600 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer text-center"
            >
              Token Visualizer
            </Link>
          </div>
          <div className="mt-6 grid gap-3 grid-cols-1 md:grid-cols-2 text-left">
            <div className="rounded-xl border border-purple-200 dark:border-purple-800 bg-white dark:bg-gray-900 p-4">
              <h3 className="font-semibold text-purple-700 dark:text-purple-300 mb-1">Story Mode</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                A step-by-step story that builds the ideas in order, from the first
                prompt to a working project.
              </p>
            </div>
            <div className="rounded-xl border border-orange-300 dark:border-orange-700 bg-white dark:bg-gray-900 p-4">
              <h3 className="font-semibold text-orange-700 dark:text-orange-300 mb-1">Agentic Workflow</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                A practical walkthrough of the core process: the stages, and the files you create
                at each one.
              </p>
            </div>
            <div className="rounded-xl border border-blue-200 dark:border-blue-800 bg-white dark:bg-gray-900 p-4">
              <h3 className="font-semibold text-blue-700 dark:text-blue-300 mb-1">Glossary</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                Plain-language definitions of the terms used in the guide.
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-gray-900 p-4">
              <h3 className="font-semibold text-emerald-700 dark:text-emerald-300 mb-1">Token Visualizer</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                An interactive look at how text becomes tokens, byte by byte and merge by merge.
              </p>
            </div>
          </div>
        </div>
      </main>
    </section>
  )
}
