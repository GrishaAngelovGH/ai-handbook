export default function SummaryStrip({ result }) {
  if (!result) return null

  const { stats, comparison, encoding } = result

  // Ranked cheapest-first
  const ranked = [...comparison].sort((a, b) => a.count - b.count)
  const max = Math.max(...ranked.map((c) => c.count), 1)

  const comparisonBars = ranked.map((c) => {
    const active = c.id === encoding
    const width = Math.max((c.count / max) * 100, 3)
    return (
      <div key={c.id} className="flex items-center gap-2 text-xs">
        <span className={`w-24 shrink-0 truncate ${active ? 'text-blue-700 dark:text-blue-300 font-semibold' : 'text-gray-600 dark:text-gray-400'}`}>
          {c.label}
        </span>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
          <div className={`h-full rounded-full ${active ? 'bg-blue-600 dark:bg-blue-500' : 'bg-gray-400 dark:bg-gray-600'}`} style={{ width: `${width}%` }} />
        </div>
        <span className={`w-8 shrink-0 text-right tabular-nums ${active ? 'text-blue-700 dark:text-blue-300' : 'text-gray-600 dark:text-gray-400'}`}>
          {c.count.toLocaleString('en-US')}
        </span>
      </div>
    )
  })

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-semibold tabular-nums text-gray-900 dark:text-gray-100">
            {stats.tokens.toLocaleString('en-US')}
          </span>
          <span className="text-sm text-blue-700 dark:text-blue-300">tokens</span>
        </div>
        <dl className="grid flex-1 grid-cols-2 gap-x-6 gap-y-2 text-sm text-gray-600 dark:text-gray-400 sm:grid-cols-4">
          <div className="text-center">
            <dt className="text-gray-500 dark:text-gray-500">Characters</dt>
            <dd className="text-base tabular-nums text-gray-900 dark:text-gray-100">{stats.characters.toLocaleString('en-US')}</dd>
          </div>
          <div className="text-center">
            <dt className="text-gray-500 dark:text-gray-500">UTF-8 bytes</dt>
            <dd className="text-base tabular-nums text-gray-900 dark:text-gray-100">{stats.bytes.toLocaleString('en-US')}</dd>
          </div>
          <div className="text-center">
            <dt className="text-gray-500 dark:text-gray-500">Pre-tokens</dt>
            <dd className="text-base tabular-nums text-gray-900 dark:text-gray-100">{stats.pieces.toLocaleString('en-US')}</dd>
          </div>
          <div className="text-center">
            <dt className="text-gray-500 dark:text-gray-500">Chars / token</dt>
            <dd className="text-base tabular-nums text-gray-900 dark:text-gray-100">{stats.charsPerToken}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-4 border-t border-gray-200 dark:border-gray-700 pt-4">
        <div className="text-[11px] font-semibold tracking-wider text-gray-500 dark:text-gray-400 uppercase mb-2">
          Same text, other vocabularies
        </div>
        <div className="grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">{comparisonBars}</div>
        <p className="mt-3 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
          Ranked by token count — fewer tokens means your text fits in fewer slots, so the top row is the
          cheapest for <em>this</em> text. The highlighted row is the vocabulary in use.
        </p>
      </div>
    </div>
  )
}
