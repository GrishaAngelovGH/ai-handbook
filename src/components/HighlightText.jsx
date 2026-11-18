function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const regexCache = new Map()

export function getHighlightRegex(query) {
  if (!query || typeof query !== 'string') return null
  const trimmed = query.trim()
  if (!trimmed) return null

  if (regexCache.has(trimmed)) {
    return regexCache.get(trimmed)
  }

  if (regexCache.size > 100) {
    regexCache.clear()
  }

  const rawTokens = trimmed.split(/[\s-]+/).filter(Boolean)
  if (rawTokens.length === 0) return null

  const phrasePattern = rawTokens.map(escapeRegExp).join('[\\s-]+')

  const result = {
    splitRegex: new RegExp(`(${phrasePattern})`, 'gi'),
    testRegex: new RegExp(`^(${phrasePattern})$`, 'i'),
    phraseRegex: new RegExp(phrasePattern, 'i')
  }

  regexCache.set(trimmed, result)
  return result
}

export default function HighlightText({ text, query, className = '' }) {
  if (!text || typeof text !== 'string') return text || null
  const highlightRegex = getHighlightRegex(query)
  if (!highlightRegex) return text

  const { splitRegex, testRegex } = highlightRegex
  const parts = text.split(splitRegex)

  if (parts.length <= 1) return text

  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null
        if (testRegex.test(part)) {
          return (
            <mark
              key={index}
              className={`bg-yellow-200 text-gray-900 dark:bg-yellow-500/30 dark:text-yellow-200 rounded-sm px-0.5 font-medium ${className}`}
            >
              {part}
            </mark>
          )
        }
        return <span key={index}>{part}</span>
      })}
    </>
  )
}
