export default function About() {
  return (
    <section className="flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors">
      <main className="flex-1 max-w-3xl mx-auto px-6 py-20 md:py-32">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight">
            About
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            Built with React, Vite, React Router, and Tailwind CSS.
          </p>
        </div>
      </main>
    </section>
  )
}
