import Card from '../components/Card.jsx'
import MarkdownRenderer from '../components/MarkdownRenderer.jsx'

const topicModules = import.meta.glob('../content/topics/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

const topics = Object.entries(topicModules)
  .map(([path, content]) => ({
    id: path.split('/').pop()?.replace(/\.md$/, '') || 'topic',
    content: content || '',
  }))
  .sort((a, b) => a.id.localeCompare(b.id))

export default function Features() {
  const topic = topics[0] ?? { content: '' }

  return (
    <section className="flex flex-col bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors cursor-default">
      <main className="max-w-5xl mx-auto px-6 py-8 md:py-10 flex flex-col items-center">
        <Card className="max-w-3xl w-full">
          <MarkdownRenderer>{topic.content}</MarkdownRenderer>
        </Card>
      </main>
    </section>
  )
}
