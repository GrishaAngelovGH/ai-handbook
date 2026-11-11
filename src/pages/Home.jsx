export default function Home() {
  return (
    <section className="flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors">
      <main className="flex-1 max-w-5xl mx-auto px-6 py-20 md:py-32">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block px-4 py-1.5 mb-8 text-xs font-medium tracking-widest uppercase text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20 rounded-full border border-purple-100 dark:border-purple-800">
            Guide
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-gray-900 dark:from-white via-gray-800 dark:via-gray-800 to-gray-600 dark:to-gray-400 mb-6 leading-tight">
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
        </div>
      </main>
    </section>
  )
}
