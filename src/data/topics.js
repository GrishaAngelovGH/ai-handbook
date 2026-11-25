const topicModules = import.meta.glob('../content/topics/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

export function extractTitle(markdown) {
  const headings = []
  let inCodeFence = false

  for (const line of markdown.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) {
      inCodeFence = !inCodeFence
      continue
    }
    if (inCodeFence) continue

    const headingMatch = line.match(/^#{1,3}\s+(.+)/)
    if (headingMatch) {
      headings.push(headingMatch[1].trim().replace(/\*\*/g, ''))
    }
  }

  // Some topic files open with a "# Part N — ..." chapter divider before the
  // actual topic heading. Skip those so the lists show the numbered topics.
  const title = headings.find((heading) => !/^Part\s+\d+\b/i.test(heading))
  if (title) return title

  const firstLine = markdown.trim().split('\n')[0]
  return headings[0] || firstLine || 'Untitled'
}

export const topics = Object.entries(topicModules)
  .map(([path, content]) => {
    const id = path.split('/').pop()?.replace(/\.md$/, '') || 'topic'
    const markdown = content || ''
    return {
      id,
      content: markdown,
      title: extractTitle(markdown),
    }
  })
  .sort((a, b) => {
    const numA = parseFloat(a.id.replace(/^topic-/, ''))
    const numB = parseFloat(b.id.replace(/^topic-/, ''))
    if (!isNaN(numA) && !isNaN(numB) && numA !== numB) {
      return numA - numB
    }
    return a.id.localeCompare(b.id)
  })
