import { getQuiz } from '../data/quizzes'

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
 * Returns the full progress map keyed by topic id. Prefer this over repeated
 * `getQuizProgress` calls when checking many topics in one pass.
 */
export function getAllQuizProgress() {
  return readProgress()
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

/**
 * Returns whether a best score meets a quiz's pass ratio.
 *
 * @param {number|null|undefined} bestScore - Best score/total ratio, or null when unattempted.
 * @param {number} passRatio - The quiz's required score/total ratio.
 */
export function isPassingScore(bestScore, passRatio) {
  return bestScore != null && bestScore >= passRatio
}

/**
 * Clears all stored quiz progress.
 */
export function clearQuizProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Storage can be unavailable (private mode, quota); progress is best-effort.
  }
}

/**
 * Returns whether a topic is complete: its quiz exists and the stored best
 * score meets the pass ratio. Completion is derived, never stored directly.
 *
 * @param {string} topicId - Topic id, matching the markdown filename without `.md`.
 * @param {object|null} [entry] - Prefetched progress entry from `getAllQuizProgress`;
 *   pass `null` for topics with no stored entry. Defaults to reading storage.
 */
export function isTopicComplete(topicId, entry = getQuizProgress(topicId)) {
  const quiz = getQuiz(topicId)
  if (!quiz) return false
  return isPassingScore(entry?.bestScore, quiz.passRatio)
}
