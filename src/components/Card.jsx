export default function Card({ className, progress, children }) {
  return (
    <div
      className={`
        relative
        overflow-hidden
        rounded-3xl
        border border-gray-200/60 dark:border-gray-800/60
        bg-white dark:bg-gray-900
        p-5
        shadow-md
        ${className || ''}
      `.trim()}
    >
      <div className="absolute top-0 left-0 right-0 h-3 bg-gray-100 dark:bg-gray-800 opacity-60" />
      <div className="absolute top-0 left-0 h-3 bg-linear-to-r from-purple-600 via-blue-500 to-pink-600 opacity-90 transition-all duration-300"
        style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
      />
      <div className="pt-4 space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
        {children}
      </div>
    </div>
  )
}
