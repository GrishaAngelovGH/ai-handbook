import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { fetchEncodings } from '../api/encodings'
import BackToTop from '../components/BackToTop'
import { useTokenize } from '../hooks/useTokenize'
import { EXAMPLE_TEXTS } from '../data/examples'
import TextToBytes from '../components/TextToBytes'
import PreTokenizer from '../components/PreTokenizer'
import MergeTrace from '../components/MergeTrace'
import TokenIds from '../components/TokenIds'
import SummaryStrip from '../components/SummaryStrip'

export default function TokenVisualizer() {
  const [text, setText] = useState(EXAMPLE_TEXTS[0].text)
  const [encoding, setEncoding] = useState('o200k_base')
  const { data } = useQuery({
    queryKey: ['encodings'],
    queryFn: fetchEncodings,
  })
  const encodings = data?.encodings ?? []
  const { data: tokenizeData, isFetching: loading, error: tokenizeError } = useTokenize(text, encoding)
  const result = (text.trim() && !tokenizeError) ? tokenizeData : null
  const encodingInfo = encodings.find((e) => e.id === encoding)
  const comparisonCounts = result ? result.comparison.map((c) => c.count) : []
  const cheapestCount = comparisonCounts.length ? Math.min(...comparisonCounts) : 0
  const countsDiffer = comparisonCounts.length ? cheapestCount !== Math.max(...comparisonCounts) : false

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
    <section className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors cursor-default">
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
            <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-800 shadow-xs flex flex-col gap-4">
              {/* Examples row */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Examples
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {EXAMPLE_TEXTS.map((ex) => (
                    <button
                      key={ex.label}
                      type="button"
                      onClick={() => handleSelectExample(ex.text)}
                      className={`text-xs px-2.5 py-1 rounded-full border transition-all cursor-pointer ${text === ex.text
                        ? 'bg-blue-50 border-blue-300 text-blue-700 dark:bg-blue-950/60 dark:border-blue-700 dark:text-blue-300 font-medium'
                        : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300 dark:bg-gray-800/60 dark:border-gray-700 dark:text-gray-400 dark:hover:border-gray-600'
                        }`}
                    >
                      {ex.label}
                    </button>
                  ))}
                </div>
              </div>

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

              {tokenizeError && (
                <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 text-xs text-red-600 dark:text-red-400">
                  {tokenizeError?.message}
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

              {encodings.length > 0 && (
                <details className="group rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/60 dark:bg-gray-800/60 p-3">
                  <summary className="cursor-pointer list-none text-[11px] font-semibold tracking-wider text-gray-500 dark:text-gray-400 uppercase select-none group-open:mb-2">
                    What is a vocabulary?
                    <span className="float-right font-normal normal-case group-open:hidden">show</span>
                    <span className="float-right hidden font-normal normal-case group-open:inline">hide</span>
                  </summary>
                  <div className="space-y-2 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                    <p>
                      A vocabulary is the model's dictionary: the set of byte sequences it knows, each one
                      <em> ranked</em> by how often it appeared in the training data. The tokenizer consults it
                      twice — once to decide where to cut your text into pre-tokens, and again to decide which
                      byte pairs to merge into a single token.
                    </p>
                    <p>
                      A bigger dictionary means more of your text fits into fewer tokens. That is the only
                      reason the same sentence can cost 12 tokens on one model and 9 on another.
                    </p>
                    <p className="text-gray-400 dark:text-gray-500">
                      The six options are compared on the right, and the one in use is listed above.
                    </p>
                  </div>
                </details>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            {!result && !tokenizeError && (
              <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-800 shadow-xs">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {text.trim() ? 'Waiting for result…' : 'Enter some text on the left to see the step-by-step tokenization process.'}
                </p>
              </div>
            )}

            {tokenizeError && (
              <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-800 shadow-xs">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Tokenization failed</h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  The result could not be computed. The rest of the handbook continues to work.
                </p>
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  Error: {tokenizeError?.message}
                </p>
              </div>
            )}

            {result?.truncated && (
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-800 dark:text-amber-300">
                Your text has {result.originalLength.toLocaleString('en-US')} characters. Only the first 10,000 are tokenized.
              </div>
            )}

            {result && <SummaryStrip result={result} />}

            {result && <TextToBytes result={result} />}

            {result && <PreTokenizer result={result} />}

            {result && <MergeTrace result={result} />}

            {result && <TokenIds result={result} />}

            {result && result.comparison && (
              <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-800 shadow-xs">
                <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">The six vocabularies</h2>
                <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                  Each one is a different dictionary with a different pre-tokenisation pattern. The token count
                  for <em>your</em> text is shown for each — click any row to switch to it.
                </p>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-136 text-sm">
                    <thead>
                      <tr className="text-left text-[11px] tracking-wider text-gray-500 dark:text-gray-400 uppercase">
                        <th className="py-1 pr-3 font-semibold">Vocabulary</th>
                        <th className="py-1 pr-3 text-right font-semibold">Entries</th>
                        <th className="py-1 pr-3 text-center font-semibold">Produced tokens</th>
                        <th className="py-1 font-semibold">Used by</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.comparison.map((c) => {
                        const active = c.id === encoding
                        const isCheapest = countsDiffer && c.count === cheapestCount
                        return (
                          <tr
                            key={c.id}
                            className={`border-t border-gray-100 dark:border-gray-800 ${active ? 'bg-blue-50/60 dark:bg-blue-950/40' : ''}`}
                          >
                            <td className="py-2 pr-3">
                              <button
                                type="button"
                                onClick={() => setEncoding(c.id)}
                                title={`Switch to ${c.label}`}
                                className={`font-mono text-[12px] transition-colors cursor-pointer ${active
                                  ? 'font-semibold text-blue-700 dark:text-blue-300'
                                  : 'text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400'
                                  }`}
                              >
                                {c.label}
                              </button>
                            </td>
                            <td className="py-2 pr-3 text-right text-[11px] tabular-nums text-gray-500 dark:text-gray-400">
                              {c.vocabSize.toLocaleString('en-US')}
                            </td>
                            <td className={`py-2 pr-3 text-center text-[11px] tabular-nums ${active ? 'font-semibold text-blue-700 dark:text-blue-300' : 'text-gray-600 dark:text-gray-400'}`}>
                              {c.count.toLocaleString('en-US')}
                              {isCheapest && (
                                <span className="ml-1 text-[10px] text-emerald-600 dark:text-emerald-400">fewest</span>
                              )}
                            </td>
                            <td className="py-2 text-[11px] leading-snug text-gray-500 dark:text-gray-400">
                              {c.usedBy}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>

        <BackToTop ringColor="blue" />
      </main>
    </section>
  )
}
