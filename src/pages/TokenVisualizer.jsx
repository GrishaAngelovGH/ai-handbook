import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import BackToTop from '../components/BackToTop'
import { useTokenize } from '../hooks/useTokenize'
import { EXAMPLE_TEXTS } from '../data/examples'

export default function TokenVisualizer() {
  const [text, setText] = useState(EXAMPLE_TEXTS[0].text)
  const [encoding, setEncoding] = useState('o200k_base')
  const [encodings, setEncodings] = useState([])
  const [examples, setExamples] = useState(EXAMPLE_TEXTS)
  const { result, loading, error } = useTokenize(text, encoding)
  const encodingInfo = encodings.find((e) => e.id === encoding)

  useEffect(() => {
    fetch('/api/encodings')
      .then((res) => {
        if (!res.ok) throw new Error('API unavailable')
        return res.json()
      })
      .then((data) => {
        if (data.examples && data.examples.length > 0) {
          setExamples(data.examples)
        }
        if (data.encodings && data.encodings.length > 0) {
          setEncodings(data.encodings)
        }
      })
      .catch((err) => {
        // Fallback to local examples if server is starting or restarting
        console.warn('API encodings fetch failed, using local presets:', err)
      })
  }, [])

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault()
    }
  }

  const handleClear = () => {
    setText('')
  }

  const handleSelectExample = (exampleText) => {
    setText(exampleText)
  }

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
            <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs flex flex-col gap-4">
              {/* Examples row */}
              {examples.length > 0 && (
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Examples
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {examples.map((ex, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectExample(ex.text)}
                        className={`text-xs px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                          text === ex.text
                            ? 'bg-blue-50 border-blue-300 text-blue-700 dark:bg-blue-950/60 dark:border-blue-700 dark:text-blue-300 font-medium'
                            : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300 dark:bg-gray-800/60 dark:border-gray-700 dark:text-gray-400 dark:hover:border-gray-600'
                        }`}
                      >
                        {ex.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800">
                <label htmlFor="token-input" className="text-xs font-semibold text-gray-900 dark:text-gray-100 uppercase tracking-wider">
                  Input Text
                </label>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-500 dark:text-gray-400 tabular-nums">
                    {text.length.toLocaleString('en-US')} characters
                  </span>
                  {text && (
                    <button
                      type="button"
                      onClick={handleClear}
                      className="text-xs text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 underline cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              <textarea
                id="token-input"
                rows={6}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type or paste text here to see how it tokenizes..."
                className="w-full p-3.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 text-gray-900 dark:text-gray-100 text-sm font-mono focus:outline-hidden focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 resize-y"
              />

              {loading && (
                <div className="text-xs text-blue-600 dark:text-blue-400 flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  Tokenizing...
                </div>
              )}

              {error && (
                <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 text-xs text-red-600 dark:text-red-400">
                  {error}
                </div>
              )}

              {encodings.length > 0 && (
                <div className="flex flex-col gap-2 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <label htmlFor="encoding-select" className="text-xs font-semibold text-gray-900 dark:text-gray-100 uppercase tracking-wider">
                    Vocabulary
                  </label>
                  <select
                    id="encoding-select"
                    value={encoding}
                    onChange={(e) => setEncoding(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 text-gray-900 dark:text-gray-100 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 cursor-pointer"
                  >
                    {encodings.map((enc) => (
                      <option key={enc.id} value={enc.id}>
                        {enc.label} — {enc.usedBy.split(',')[0]}
                      </option>
                    ))}
                  </select>
                  {encodingInfo && (
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Used by: {encodingInfo.usedBy}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Visualization Steps</h2>
              {result ? (
                <div className="flex flex-col gap-3">
                  <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                    ✓ Analysis ready ({result.tokens.length} tokens, {result.pieces.length} pre-tokens)
                  </p>
                  <div className="flex flex-wrap gap-1.5 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/40 border border-gray-200 dark:border-gray-800 font-mono text-xs">
                    {result.tokens.map((tok, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 rounded bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                      >
                        {tok.text || `[id:${tok.id}]`}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {text ? 'Waiting for result...' : 'Enter some text on the left to see the step-by-step tokenization process.'}
                </p>
              )}
            </div>
          </div>
        </div>

        <BackToTop ringColor="blue" />
      </main>
    </section>
  )
}
