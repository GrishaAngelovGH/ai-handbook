const quizModules = import.meta.glob('../content/quizzes/*.json', {
  eager: true,
  import: 'default',
})

export const quizzes = Object.fromEntries(
  Object.entries(quizModules).map(([path, quiz]) => [
    path.split('/').pop().replace(/\.json$/, ''),
    quiz,
  ]),
)

/**
 * Returns the quiz for a topic, or null when the topic has no quiz yet.
 *
 * @param {string} topicId - Topic id, matching the markdown filename without `.md`.
 */
export function getQuiz(topicId) {
  return quizzes[topicId] ?? null
}
