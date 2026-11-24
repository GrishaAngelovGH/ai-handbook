const STORAGE_KEY = 'ai-handbook:quiz-progress:v1'

function readProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

function writeProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // Storage can be unavailable (private mode, quota); progress is best-effort.
  }
}

/**
 * Returns the stored progress entry for a topic, or null when none exists.
 *
 * @param {string} topicId - Topic id, matching the markdown filename without `.md`.
 */
export function getQuizProgress(topicId) {
  return readProgress()[topicId] ?? null
}

/**
 * Records a submitted quiz attempt and returns the updated entry.
 *
 * @param {string} topicId - Topic id, matching the markdown filename without `.md`.
 * @param {number} score - Number of correct answers in this attempt.
 * @param {number} total - Total number of questions in the quiz.
 */
export function recordQuizAttempt(topicId, score, total) {
  const progress = readProgress()
  const previous = progress[topicId]
  const ratio = total > 0 ? score / total : 0
  const entry = {
    bestScore: Math.max(
      previous?.bestScore ?? 0,
      Math.round(ratio * 10000) / 10000,
    ),
    attempts: (previous?.attempts ?? 0) + 1,
    lastAttemptAt: new Date().toISOString(),
  }
  progress[topicId] = entry
  writeProgress(progress)
  return entry
}
