import { Link } from 'react-router-dom'
import { useState, useMemo, useCallback } from 'react'
import { GLOSSARY_TERMS, GLOSSARY_CATEGORIES, getCategoryColor } from '../data/glossary'
import HighlightText, { getHighlightRegex } from '../components/HighlightText'
import GlossaryQuiz from '../components/GlossaryQuiz'

export default function Glossary() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [quizOpen, setQuizOpen] = useState(false)
  const closeQuiz = useCallback(() => setQuizOpen(false), [])

  const filteredTerms = useMemo(() => {
    const trimmed = search.trim()
    const query = trimmed.toLowerCase()
    const highlightRegex = getHighlightRegex(trimmed)

    return GLOSSARY_TERMS.filter((term) => {
      const matchesSearch =
        !query ||
        term.term.toLowerCase().includes(query) ||
        term.definition.toLowerCase().includes(query) ||
        term.category.toLowerCase().includes(query) ||
        (highlightRegex &&
          (highlightRegex.phraseRegex.test(term.term) ||
            highlightRegex.phraseRegex.test(term.definition) ||
            highlightRegex.phraseRegex.test(term.category)))
      const matchesCategory = category === 'all' || term.category === category
      return matchesSearch && matchesCategory
    })
  }, [search, category])

  const clearSearch = useCallback(() => {
    setSearch('')
  }, [])

  return (
    <section className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors cursor-default">
      <main className="max-w-7xl mx-auto px-6 py-8 md:py-16 flex flex-col">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-b from-gray-900 dark:from-white via-gray-800 dark:via-gray-800 to-gray-600 dark:to-gray-400 mb-6 leading-tight">
            AI Agent Glossary
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto">
            Key terms and concepts used throughout the AI agent guide. Search by term, definition, or
            category to explore the vocabulary of AI-assisted software development.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              className="mt-0 sm:mt-0 inline-flex items-center justify-center px-8 py-3 rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-600 dark:bg-blue-500 text-white transition-all text-sm font-medium"
            >
              ← Back to home
            </Link>
            <button
              onClick={() => setQuizOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-purple-200 dark:border-purple-800 bg-linear-to-r from-purple-600 via-purple-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:opacity-90 focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:outline-none"
            >
              <span aria-hidden="true">✨</span> Generate quiz
            </button>
          </div>
        </div>

        {/* Search & filters */}
        <div className="max-w-3xl mx-auto mb-10 md:mb-14">
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search terms, definitions, categories…"
              className="w-full pl-10 pr-4 py-3.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 dark:focus:border-blue-400 outline-none transition-all shadow-sm"
            />
            {search && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                aria-label="Clear search"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => setCategory('all')}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all ${category === 'all'
                  ? 'bg-blue-600 dark:bg-blue-500 text-white shadow-sm'
                  : 'border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
            >
              All categories ({GLOSSARY_TERMS.length})
            </button>
            {GLOSSARY_CATEGORIES.map((cat) => {
              const count = GLOSSARY_TERMS.filter((t) => t.category === cat.id).length
              return (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`px-5 py-2 rounded-xl text-sm font-medium transition-all border ${category === cat.id
                      ? cat.selected
                      : `${cat.color} bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700`
                    }`}
                >
                  {cat.label} ({count})
                </button>
              )
            })}
          </div>
        </div>

        {/* Results count */}
        <div className="max-w-3xl mx-auto mb-8 md:mb-12">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {filteredTerms.length} term{filteredTerms.length !== 1 ? 's' : ''}
            {search || category !== 'all' ? ` matching your search` : ''}
          </p>
        </div>

        {/* Glossary cards grid */}
        <div className="grid grid-cols-1 gap-5 md:gap-6">
          {filteredTerms.length === 0 ? (
            <div
              className="col-span-full flex flex-col items-center justify-center py-24 text-center rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-900/50"
            >
              <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4 text-gray-400 dark:text-gray-500">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 12H4"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                No terms found
              </h3>
              <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
                Try adjusting your search or select a different category.
              </p>
              {search && (
                <button
                  onClick={clearSearch}
                  className="mt-5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline transition-colors"
                >
                  Clear search
                </button>
              )}
            </div>
          ) : (
            filteredTerms.map((term) => (
              <GlossaryCard key={term.id} term={term} searchQuery={search} />
            ))
          )}
        </div>

        <GlossaryQuiz open={quizOpen} onClose={closeQuiz} />
      </main>
    </section>
  )
}

function GlossaryCard({ term, searchQuery }) {
  const categoryColor = getCategoryColor(term.category)

  return (
    <article
      className="group relative flex flex-col rounded-3xl border border-gray-200/70 dark:border-gray-800/60 bg-white dark:bg-gray-900 p-6 shadow-sm hover:shadow-lg transition-all duration-200 cursor-default"
    >
      {/* Category accent */}
      <div className={`absolute top-0 left-0 right-0 h-1 ${categoryColor} opacity-90`} />

      <div className="relative z-10 flex flex-col">
        <div className="flex items-start gap-2 mb-3">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${categoryColor}`}>
            {term.category
              .split('&')
              .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
              .join('&')}
          </span>
        </div>

        <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          <HighlightText text={term.term} query={searchQuery} />
        </h3>

        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm md:text-base mb-4">
          <HighlightText text={term.definition} query={searchQuery} />
        </p>
      </div>
    </article>
  )
}
