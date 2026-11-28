import { useState } from 'react'
import { getRarity, RARITY_CLASSES } from '../utils/tokenVisualizerColors'

function visible(s) {
  return String(s)
    .replace(/\n/g, '⏎')
    .replace(/\r/g, '␍')
    .replace(/\t/g, '⇥')
    .replace(/ /g, '␣')
}

export default function TokenIds({ result }) {
  const { tokens, stats } = result
  const [tokenLimit, setTokenLimit] = useState(400)

  const shownTokens = tokens.slice(0, tokenLimit)
  const hasMore = tokens.length > tokenLimit

  const tiles = shownTokens.map((t) => {
    const rar = t.special ? RARITY_CLASSES.special : getRarity(t.id, stats.vocabSize)
    return (
      <span
        key={t.index}
        className={`inline-flex items-center gap-1 px-2 py-1 rounded border text-xs font-mono max-w-[9rem] ${rar.chip}`}
        title={`id ${t.id}`}
      >
        <span className="truncate">{visible(t.text)}</span>
        <span className="text-[10px] opacity-70">{t.id}</span>
      </span>
    )
  })

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
      <div className="flex items-start gap-3">
        <span className="shrink-0 flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-sm font-bold select-none">
          4
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            The final token ids
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            This is what the model actually receives: a flat list of integers. The colour shows how common
            the token is in the training data – a low id means it was learned early because it occurs often,
            a high id means the model had to learn it from a rare example.
          </p>

          {/* Legend */}
          <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-gray-600 dark:text-gray-400">
            <span className="flex items-center gap-1.5">
              <span className={`inline-flex items-center px-1.5 py-0.5 rounded border text-[10px] font-mono ${RARITY_CLASSES.common.chip}`}>a</span>
              very common
            </span>
            <span className="flex items-center gap-1.5">
              <span className={`inline-flex items-center px-1.5 py-0.5 rounded border text-[10px] font-mono ${RARITY_CLASSES.mid.chip}`}>a</span>
              common
            </span>
            <span className="flex items-center gap-1.5">
              <span className={`inline-flex items-center px-1.5 py-0.5 rounded border text-[10px] font-mono ${RARITY_CLASSES.slow.chip}`}>a</span>
              less common
            </span>
            <span className="flex items-center gap-1.5">
              <span className={`inline-flex items-center px-1.5 py-0.5 rounded border text-[10px] font-mono ${RARITY_CLASSES.rare.chip}`}>a</span>
              rare
            </span>
            <span className="flex items-center gap-1.5">
              <span className={`inline-flex items-center px-1.5 py-0.5 rounded border text-[10px] font-mono ${RARITY_CLASSES.special.chip}`}>a</span>
              special
            </span>
          </div>

          {/* Token tiles */}
          <div className="mt-4 flex flex-wrap gap-1.5">{tiles}</div>

          {hasMore && (
            <div className="mt-3">
              <button
                type="button"
                onClick={() => setTokenLimit((prev) => prev + 400)}
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                Show more tokens
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
