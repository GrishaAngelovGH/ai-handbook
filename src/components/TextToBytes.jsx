/** Step 1 panel: shows how the text becomes UTF-8 bytes, character by character. */
export default function TextToBytes({ result }) {
  const chars = [...result.text]
  const limit = 120
  const shown = chars.slice(0, limit)
  const overflow = chars.length - limit

  const multiByte = chars.filter((c) => new TextEncoder().encode(c).length > 1).length
  const s = result.stats

  function visible(ch) {
    if (ch === '\n') return '⏎'
    if (ch === '\r') return '␍'
    if (ch === '\t') return '⇥'
    if (ch === ' ') return '␣'
    return ch
  }

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-800 shadow-xs">
      <div className="flex items-start gap-3">
        <span className="shrink-0 flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-sm font-bold select-none">
          1
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Text becomes bytes
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            A model has no concept of letters. Everything — your prompt, the weights, the output — is
            bytes. Your text is first normalised to Unicode, then encoded as UTF-8, where every
            character takes between 1 and 4 bytes. A single emoji like 🚀 is 4 bytes and will later
            cost you more tokens.
          </p>

          {/* Stat boxes */}
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { label: 'Characters', value: s.characters.toLocaleString('en-US'), hint: 'UTF-16 code units in the input' },
              { label: 'Code points', value: s.codePoints.toLocaleString('en-US'), hint: 'Actual characters the user sees' },
              { label: 'UTF-8 bytes', value: s.bytes.toLocaleString('en-US'), hint: 'What actually gets tokenised' },
              { label: 'Multi-byte chars', value: multiByte.toLocaleString('en-US'), hint: 'Characters costing more than one byte' },
            ].map(({ label, value, hint }) => (
              <div key={label} className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/60 dark:bg-gray-800/60 p-3">
                <div className="text-[11px] text-gray-500 dark:text-gray-400">{label}</div>
                <div className="mt-0.5 text-xl font-semibold tabular-nums text-gray-900 dark:text-gray-100">{value}</div>
                <div className="mt-0.5 text-[10px] leading-tight text-gray-400 dark:text-gray-500">{hint}</div>
              </div>
            ))}
          </div>

          {/* Byte-by-byte strip */}
          <div className="mt-4">
            <div className="text-[11px] font-semibold tracking-wider text-gray-500 dark:text-gray-400 uppercase mb-2">
              Byte by byte
            </div>
            <div className="flex flex-wrap gap-1.5">
              {shown.map((ch, i) => {
                const bytes = Array.from(new TextEncoder().encode(ch))
                const hex = bytes.map((b) => b.toString(16).padStart(2, '0')).join(' ')
                const isAscii = bytes.length === 1 && bytes[0] >= 32 && bytes[0] <= 126
                const isNewline = ch === '\n' || ch === '\r'
                const isMulti = !isAscii && !isNewline

                return (
                  <div
                    key={i}
                    className={`flex flex-col items-center gap-0.5 rounded-lg px-2 py-1.5 border text-center min-w-[2rem] ${
                      isNewline
                        ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800/50'
                        : isMulti
                        ? 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800/50'
                        : 'bg-gray-50 dark:bg-gray-800/60 border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    <span className="text-sm leading-none font-mono text-gray-900 dark:text-gray-100">
                      {visible(ch)}
                    </span>
                    <span className="text-[10px] opacity-70 font-mono text-gray-500 dark:text-gray-400">
                      {hex}
                    </span>
                  </div>
                )
              })}
            </div>
            {overflow > 0 && (
              <div className="mt-2 text-xs text-gray-400 dark:text-gray-500">
                + {overflow.toLocaleString('en-US')} more characters
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
