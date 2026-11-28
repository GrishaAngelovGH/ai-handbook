import { useState } from 'react'
import { getRarity, RARITY_CLASSES } from '../utils/tokenVisualizerColors'

function visible(s) {
  return String(s)
    .replace(/\n/g, '⏎')
    .replace(/\r/g, '␍')
    .replace(/\t/g, '⇥')
    .replace(/ /g, '␣')
}

function hexToBytes(hex) {
  return hex.split(' ').filter(Boolean).map((b) => parseInt(b, 16))
}

export default function TokenIds({ result }) {
  const { tokens, stats, pieces } = result
  const [tokenLimit, setTokenLimit] = useState(400)
  const [selectedToken, setSelectedToken] = useState(null)

  const shownTokens = tokens.slice(0, tokenLimit)
  const hasMore = tokens.length > tokenLimit

  const ids = tokens.map((t) => t.id).join(', ')

  const handleCopy = async () => {
    await navigator.clipboard.writeText(ids)
  }

  const tiles = shownTokens.map((t) => {
    const rar = t.special ? RARITY_CLASSES.special : getRarity(t.id, stats.vocabSize)
    return (
      <button
        key={t.index}
        type="button"
        onClick={() => setSelectedToken(t.index)}
        className={`inline-flex items-center gap-1 px-2 py-1 rounded border text-xs font-mono max-w-[9rem] cursor-pointer hover:opacity-80 ${rar.chip}`}
        title={`id ${t.id}`}
      >
        <span className="truncate">{visible(t.text)}</span>
        <span className="text-[10px] opacity-70">{t.id}</span>
      </button>
    )
  })

  const selectedTokenData = selectedToken !== null ? tokens[selectedToken] : null
  const piece = selectedTokenData && selectedTokenData.pieceIndex >= 0 ? pieces[selectedTokenData.pieceIndex] : null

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
            This is what the model actually receives: a flat list of integers. Click a token to look at its bytes.
            The colour shows how common the token is in the training data – a low id means it was learned early
            because it occurs often, a high id means the model had to learn it from a rare example.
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

          {/* Token detail */}
          {selectedTokenData && (
            <div className="mt-4 rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-50/60 dark:bg-blue-950/40 p-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-base text-gray-900 dark:text-gray-100">{visible(selectedTokenData.text)}</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-[10px] font-medium text-gray-700 dark:text-gray-300">
                  id {selectedTokenData.id}
                </span>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-medium ${selectedTokenData.special ? RARITY_CLASSES.special.badge : getRarity(selectedTokenData.id, stats.vocabSize).badge}`}>
                  {selectedTokenData.special ? 'special token' : getRarity(selectedTokenData.id, stats.vocabSize).label}
                </span>
                {piece && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-[10px] font-medium text-gray-700 dark:text-gray-300">
                    from pre-token <span className="font-mono">{visible(piece.text)}</span>
                  </span>
                )}
              </div>
              <dl className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1 text-xs sm:grid-cols-2">
                <div className="flex gap-2">
                  <dt className="text-gray-500 dark:text-gray-400">Bytes</dt>
                  <dd className="font-mono text-gray-700 dark:text-gray-300">{selectedTokenData.hex}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-gray-500 dark:text-gray-400">Length</dt>
                  <dd className="text-gray-700 dark:text-gray-300">{hexToBytes(selectedTokenData.hex).length} byte{hexToBytes(selectedTokenData.hex).length === 1 ? '' : 's'}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-gray-500 dark:text-gray-400">Byte values</dt>
                  <dd className="font-mono text-gray-700 dark:text-gray-300">[{hexToBytes(selectedTokenData.hex).join(', ')}]</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-gray-500 dark:text-gray-400">Position</dt>
                  <dd className="text-gray-700 dark:text-gray-300">#{selectedTokenData.index} in the stream</dd>
                </div>
              </dl>
            </div>
          )}

          {/* Copy ids */}
          <div className="mt-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/60 dark:bg-gray-800/60 p-3">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-wider text-gray-500 dark:text-gray-400 uppercase">
                The literal payload
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                Copy
              </button>
            </div>
            <code className="block overflow-x-auto text-[11px] leading-relaxed font-mono text-emerald-700 dark:text-emerald-300">
              {ids}
            </code>
          </div>
        </div>
      </div>
    </div>
  )
}
