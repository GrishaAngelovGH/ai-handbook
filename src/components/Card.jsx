export default function Card({ className, children }) {
  return (
    <div
      className={`
        relative
        overflow-hidden
        rounded-3xl
        border border-gray-200/60 dark:border-gray-800/60
        bg-white dark:bg-gray-900
        p-8
        shadow-md
        ${className || ''}
      `.trim()}
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-purple-500 via-blue-500 to-pink-500 opacity-60" />
      <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
        {children}
      </div>
    </div>
  )
}
