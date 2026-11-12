import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const components = {
  h1: ({ children }) => (
    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
      {children}
    </h2>
  ),
  h2: ({ children }) => (
    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 tracking-tight">
      {children}
    </h3>
  ),
  h3: ({ children }) => (
    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{children}</h4>
  ),
  p: ({ children }) => (
    <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300 mb-4">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-300 mb-4">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="text-gray-600 dark:text-gray-300">{children}</li>
  ),
  strong: ({ children }) => (
    <strong className="text-gray-900 dark:text-white">{children}</strong>
  ),
  em: ({ children }) => (
    <em className="italic text-gray-600 dark:text-gray-300">{children}</em>
  ),
  a: ({ children, href }) => (
    <a
      href={href}
      className="text-purple-600 dark:text-purple-400 underline hover:text-purple-700 dark:hover:text-purple-300"
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  ),
  table: ({ children }) => (
    <table className="w-full border-collapse border border-gray-200 dark:border-gray-700 mb-4">
      {children}
    </table>
  ),
  th: ({ children }) => (
    <th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left text-gray-900 dark:text-white">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-gray-600 dark:text-gray-300">
      {children}
    </td>
  ),
}

export default function MarkdownRenderer({ children }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {children}
    </ReactMarkdown>
  )
}
