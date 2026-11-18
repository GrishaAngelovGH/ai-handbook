import { getVoiceGender, useTopicSpeech } from '../hooks/useTopicSpeech.jsx'

function getVoiceLabel(voice) {
  const gender = getVoiceGender(voice)
  if (!gender || /\b(male|female)\b/i.test(voice.name)) return voice.name
  return `${gender === 'male' ? 'Male' : 'Female'} — ${voice.name}`
}

function SpeakerIcon({ muted = false }) {
  return (
    <svg
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M11 5L6 9H3v6h3l5 4V5z"
      />
      {muted ? (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 9l5 6m0-6l-5 6" />
      ) : (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13"
        />
      )}
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
    </svg>
  )
}

function StopIcon() {
  return (
    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="6" y="6" width="12" height="12" rx="1.5" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 11V7a4 4 0 118 0v4m-9 0h10a2 2 0 012 2v6a2 2 0 01-2 2H7a2 2 0 01-2-2v-6a2 2 0 012-2z"
      />
    </svg>
  )
}

/**
 * Per-topic Listen controls. Speech uses the browser's standard speech
 * synthesis API with an English voice, preferring a British male voice.
 */
export default function ListenControls({ containerRef, resetKey }) {
  const {
    supported,
    voices,
    selectedVoiceURI,
    selectVoice,
    voice,
    status,
    progress,
    message,
    togglePlayback,
    stop,
    hasVoice,
    rate,
    setRate,
    rates,
  } = useTopicSpeech({ containerRef, resetKey })

  const isLocalVoice = voice?.localService === true

  const isPlaying = status === 'playing'
  const isPaused = status === 'paused'
  const isActive = isPlaying || isPaused

  let listenLabel = 'Listen'
  if (isPlaying) listenLabel = 'Pause'
  else if (isPaused) listenLabel = 'Resume'

  let listenTitle = voice
    ? `Read this topic aloud with ${voice.name}`
    : 'Read this topic aloud with the browser speech voice'
  if (!supported) listenTitle = 'Listen mode is not supported in this browser'
  else if (!hasVoice) listenTitle = 'No English speech voice is available in this browser'

  return (
    <div className="w-full max-w-3xl mb-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={togglePlayback}
          disabled={!supported}
          title={listenTitle}
          aria-label={
            isPlaying ? 'Pause listening' : isPaused ? 'Resume listening' : 'Listen to this topic'
          }
          className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
            isActive
              ? 'border-purple-300 bg-purple-50 text-purple-700 hover:bg-purple-100 dark:border-purple-800 dark:bg-purple-900/30 dark:text-purple-300 dark:hover:bg-purple-900/50'
              : 'border-gray-200 bg-white text-gray-900 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700'
          }`}
        >
          {isPlaying ? <PauseIcon /> : <SpeakerIcon muted={isPaused} />}
          {listenLabel}
        </button>

        {isActive && (
          <button
            type="button"
            onClick={stop}
            aria-label="Stop listening"
            title="Stop listening"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
          >
            <StopIcon />
          </button>
        )}

        <label className="inline-flex items-center">
          <span className="sr-only">Reading speed</span>
          <select
            value={rate}
            onChange={(event) => setRate(Number(event.target.value))}
            disabled={!supported}
            title="Reading speed"
            className="h-9 rounded-xl border border-gray-200 bg-white px-2.5 text-xs font-medium text-gray-700 outline-none transition-colors hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-purple-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
          >
            {rates.map((r) => (
              <option key={r} value={r}>
                {r}×
              </option>
            ))}
          </select>
        </label>

        {voices.length > 1 && (
          <label className="inline-flex items-center">
            <span className="sr-only">UK voice</span>
            <select
              value={selectedVoiceURI}
              onChange={(event) => selectVoice(event.target.value)}
              title="Choose a UK voice"
              className="h-9 max-w-56 rounded-xl border border-gray-200 bg-white px-3 text-xs font-medium text-gray-700 outline-none transition-colors hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-purple-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
            >
              {voices.map((candidate) => (
                <option key={candidate.voiceURI} value={candidate.voiceURI}>
                  {getVoiceLabel(candidate)}
                </option>
              ))}
            </select>
          </label>
        )}

        {isLocalVoice && (          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
            title="This English voice runs on your device. No text or audio leaves your browser."
          >
            <LockIcon />
            100% local
          </span>
        )}

        {isActive && (
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400" aria-live="polite">
            {isPaused ? `Paused at ${progress}%` : `Reading ${progress}%`}
          </span>
        )}
      </div>

      {message && (
        <p className="mt-2 text-xs text-amber-700 dark:text-amber-400" role="status">
          {message}
        </p>
      )}
    </div>
  )
}
