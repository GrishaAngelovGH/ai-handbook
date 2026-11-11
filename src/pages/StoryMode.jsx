export default function StoryMode() {
  return (
    <section className="flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors cursor-default">
      <main className="max-w-3xl mx-auto px-6 py-12 md:py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight">
            Story Mode
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            A hands-on walkthrough of building an AI agent from the ground up.
          </p>
        </div>
      </main>
    </section>
  )
}
