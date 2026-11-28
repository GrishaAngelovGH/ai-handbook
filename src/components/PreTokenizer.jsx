import { getBranchStyle } from '../utils/tokenVisualizerColors'

function visible(s) {
  return String(s)
    .replace(/\n/g, '⏎')
    .replace(/\r/g, '␍')
    .replace(/\t/g, '⇥')
    .replace(/ /g, '␣')
}

export default function PreTokenizer({ result }) {
  const { pieces, branches, patStr, stats, encoding } = result

  const spaceGlued = pieces.filter(
    (p) => p.text.startsWith(' ') && p.text.trim() !== ''
  )

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
      <div className="flex items-start gap-3">
        <span className="shrink-0 flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-sm font-bold select-none">
          2
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            A regex splits the text into pre-tokens
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            Before any merging happens, the text is cut into chunks with a single regular
            expression. The pattern keeps common words together, groups digits, and treats
            punctuation and whitespace separately. This is why never putting a space after a
            comma can save you tokens.
          </p>

          {/* Pattern box */}
          <div className="mt-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/60 dark:bg-gray-800/60 p-3">
            <div className="text-[11px] font-semibold tracking-wider text-gray-500 dark:text-gray-400 uppercase mb-1">
              Pattern used for <span className="text-blue-600 dark:text-blue-400 font-mono normal-case">{encoding}</span>
            </div>
            <code className="block text-[11px] leading-relaxed break-all whitespace-pre-wrap font-mono text-gray-700 dark:text-gray-300">
              {patStr}
            </code>
            <p className="mt-2 text-[11px] leading-relaxed text-gray-400 dark:text-gray-500">
              Every vocabulary ships its own pattern — that is why the cut points differ from one
              model to the next.
            </p>
          </div>

          {/* Branch list */}
          <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
            {branches.map((b) => (
              <li
                key={b.label}
                className="rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50/60 dark:bg-gray-800/60 px-2.5 py-2"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <code className="font-mono break-all text-[11px] text-gray-500 dark:text-gray-400">
                    {b.pattern}
                  </code>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-medium ${getBranchStyle(b.label)}`}>
                    {b.label}
                  </span>
                </div>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{b.explanation}</p>
              </li>
            ))}
          </ul>

          {/* Chunk list */}
          <div className="mt-4">
            <div className="text-[11px] font-semibold tracking-wider text-gray-500 dark:text-gray-400 uppercase mb-2">
              {stats.pieces.toLocaleString('en-US')} pre-tokens
            </div>
            <div className="flex flex-wrap gap-1.5">
              {pieces.map((p) => {
                const label = p.tokenIds.length === 1 ? '1 token' : `${p.tokenIds.length} tokens`
                return (
                  <div
                    key={p.index}
                    className={`inline-flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg border text-center cursor-default ${getBranchStyle(p.branch)}`}
                  >
                    <span className="text-sm font-mono leading-none">{visible(p.text)}</span>
                    <span className="text-[9px] opacity-70">{p.branch}</span>
                    <span className="text-[9px] opacity-60">{label}</span>
                  </div>
                )
              })}
            </div>

            {spaceGlued.length > 0 && (
              <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                Notice how a leading space is <em>not</em> a token of its own — it is glued to the
                word that follows it (<code className="font-mono">{visible(spaceGlued[0].text)}</code> is a single pre-token).
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
