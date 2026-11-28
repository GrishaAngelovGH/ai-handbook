import { useState, useRef, forwardRef, useImperativeHandle } from 'react'
import { getRarity, RARITY_CLASSES } from '../utils/tokenVisualizerColors'
import { getBranchStyle } from '../utils/tokenVisualizerColors'

function visible(s) {
  return String(s)
    .replace(/\n/g, '⏎')
    .replace(/\r/g, '␍')
    .replace(/\t/g, '⇥')
    .replace(/ /g, '␣')
}

const MergeTrace = forwardRef(({ result }, ref) => {
  const { pieces, stats } = result
  const [pieceLimit, setPieceLimit] = useState(8)
  const chunkRefs = useRef({})

  useImperativeHandle(ref, () => chunkRefs.current)

  const scrollToChunk = (index) => {
    const ref = chunkRefs.current[index]
    if (ref) {
      ref.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  // Show only the first pieceLimit pieces
  const shownPieces = pieces.slice(0, pieceLimit)
  const hasMore = pieces.length > pieceLimit

  // Group tokens by piece index (for showing final result tokens)
  const tokensByPiece = new Map()
  for (const token of result.tokens) {
    if (token.pieceIndex < 0) continue
    if (!tokensByPiece.has(token.pieceIndex)) tokensByPiece.set(token.pieceIndex, [])
    tokensByPiece.get(token.pieceIndex).push(token)
  }

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-800 shadow-xs">
      <div className="flex items-start gap-3">
        <span className="shrink-0 flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-sm font-bold select-none">
          3
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Byte Pair Encoding merges the bytes
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            Each pre-token starts as a pile of single bytes. The tokenizer repeatedly finds the pair of adjacent
            pieces whose combination exists in the vocabulary and is <em>most frequent</em>, and merges it. Repeating
            that turns a word like <code className="font-mono text-gray-600 dark:text-gray-400">unbelievable</code> into a couple of tokens
            instead of eleven.
          </p>

          <div className="mt-4 space-y-2.5">
            {shownPieces.map((p) => {
              const header = (
                <div className="flex flex-wrap items-center gap-2">
                  <code className="font-mono rounded bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 text-sm text-gray-900 dark:text-gray-100">
                    {visible(p.text)}
                  </code>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-medium ${getBranchStyle(p.branch)}`}>
                    {p.branch}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {p.byteCount} byte{p.byteCount === 1 ? '' : 's'}
                  </span>
                  <span className="ml-auto text-xs text-gray-600 dark:text-gray-400">
                    {p.rounds.length === 0 && p.roundsOmitted
                      ? 'merge trace omitted'
                      : p.rounds.length === 0
                        ? 'already in the vocabulary'
                        : `${p.totalRounds} merge${p.totalRounds === 1 ? '' : 's'}`
                    }
                  </span>
                </div>
              )

              // Omitted piece
              if (p.rounds.length === 0 && p.roundsOmitted) {
                return (
                  <div
                    key={p.index}
                    ref={(el) => (chunkRefs.current[p.index] = el)}
                    className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/60 dark:bg-gray-800/60 p-3"
                  >
                    {header}
                    <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
                      The merge trace for this pre-token is not included (there are a lot of them) – it becomes
                      {p.tokenIds.map((id) => (
                        <span key={id} className="font-mono text-emerald-700 dark:text-emerald-300">
                          {id}
                        </span>
                      )).reduce((acc, curr, i) => (
                        <span key={i}>
                          {acc}{i > 0 && ', '}{curr}
                        </span>
                      ), null)}.
                    </p>
                  </div>
                )
              }

              // Already in vocabulary (no rounds needed)
              if (p.rounds.length === 0) {
                const token = p.tokenIds[0]
                return (
                  <div
                    key={p.index}
                    ref={(el) => (chunkRefs.current[p.index] = el)}
                    className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/60 dark:bg-gray-800/60 p-3"
                  >
                    {header}
                    <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
                      These bytes exist verbatim in the vocabulary, so no merging was needed –
                      it becomes token <span className="font-mono text-emerald-700 dark:text-emerald-300">{token}</span>.
                    </p>
                  </div>
                )
              }

              // Has merge rounds
              const rows = p.rounds.map((r) => {
                const rar = getRarity(r.id, stats.vocabSize)
                return (
                  <div key={r.round} className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="rounded bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 text-gray-700 dark:text-gray-300">
                      {visible(r.left.text)}
                    </span>
                    <span className="text-gray-400 dark:text-gray-500">+</span>
                    <span className="rounded bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 text-gray-700 dark:text-gray-300">
                      {visible(r.right.text)}
                    </span>
                    <span className="text-gray-400 dark:text-gray-500">→</span>
                    <span className={`rounded px-1.5 py-0.5 ${rar.chip}`}>
                      {visible(r.merged.text)}
                    </span>
                    <span className="ml-auto text-gray-500 dark:text-gray-400 text-[10px]">
                      id {r.id}
                    </span>
                  </div>
                )
              })

              const resultTokens = (tokensByPiece.get(p.index) ?? []).map((t) => {
                const rar = t.special ? RARITY_CLASSES.special : getRarity(t.id, stats.vocabSize)
                return (
                  <span key={t.index} className={`inline-flex items-center gap-1 px-2 py-1 rounded border text-xs font-mono ${rar.chip} !cursor-default`}>
                    <span>{visible(t.text)}</span>
                    <span className="text-[10px] opacity-70">{t.id}</span>
                  </span>
                )
              })

              return (
                <div
                  key={p.index}
                  ref={(el) => (chunkRefs.current[p.index] = el)}
                  className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/60 dark:bg-gray-800/60 p-3"
                >
                  {header}
                  <div className="mt-2.5 space-y-1.5">{rows}</div>
                  {p.roundsTruncated && (
                    <p className="mt-2 text-[11px] text-amber-700 dark:text-amber-400">
                      Showing the first {p.rounds.length} of {p.totalRounds} merge rounds.
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] text-gray-500 dark:text-gray-400">result:</span>
                    {resultTokens}
                  </div>
                </div>
              )
            })}
          </div>

          {hasMore && (
            <div className="mt-3">
              <button
                type="button"
                onClick={() => setPieceLimit((prev) => Math.min(prev * 2, pieces.length))}
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                Show {Math.min(pieceLimit * 2, pieces.length) - pieceLimit} more pre-tokens
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
})

MergeTrace.displayName = 'MergeTrace'

export default MergeTrace
