import { getVoiceGender, useTopicSpeech } from '../hooks/useTopicSpeech'

function getVoiceLabel(voice) {
  const gender = getVoiceGender(voice)
  if (!gender || /\b(male|female)\b/i.test(voice.name)) return voice.name
  return `${gender === 'male' ? 'Male' : 'Female'} — ${voice.name}`
}

function SpeakerIcon({ muted = false }) {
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
    <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
    </svg>
  )
}

function StopIcon() {
  return (
    <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="6" y="6" width="12" height="12" rx="1.5" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg
      className="h-3 w-3"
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

function SearchIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
  )
}

function ChevronDownIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  )
}

export default function TopicHeader({
  topicIndex,
  totalTopics,
  progress,
  onOpenFinder,
  containerRef,
  resetKey,
}) {
  const {
    supported,
    voices,
    selectedVoiceURI,
    selectVoice,
    voice,
    status,
    progress: speechProgress,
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
    <div className="w-full max-w-3xl mb-5 rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white dark:bg-gray-900 shadow-xs transition-colors overflow-hidden">
      {/* Top tier: Topic navigation status & Topic Finder */}
      <div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-900">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
            Topic <span className="font-bold text-gray-900 dark:text-white">{topicIndex + 1}</span> of {totalTopics}
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200/60 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-800/60">
            {Math.round(progress)}%
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenFinder}
          className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-xl border border-gray-200 dark:border-gray-700/80 bg-gray-50/60 dark:bg-gray-800/60 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-600 transition-all shadow-2xs group cursor-pointer"
          aria-label="Open topic finder (Ctrl+F)"
        >
          <SearchIcon className="h-3.5 w-3.5 text-gray-400 group-hover:text-gray-600 dark:text-gray-500 dark:group-hover:text-gray-300 transition-colors" />
          <span>Find topic</span>
          <kbd className="hidden sm:inline-block text-[10px] font-mono text-gray-400 dark:text-gray-400 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-700/80 px-1.5 py-0.5 rounded shadow-2xs">
            Ctrl+F
          </kbd>
        </button>
      </div>

      {/* Subtle Hairline divider */}
      <div className="h-px w-full bg-gray-100 dark:bg-gray-800/80" />

      {/* Bottom tier: Unified audio reading toolbar */}
      <div className="flex flex-wrap items-center gap-2 px-4 py-2.5 bg-gray-50/60 dark:bg-gray-950/40">
        <button
          type="button"
          onClick={togglePlayback}
          disabled={!supported}
          title={listenTitle}
          aria-label={
            isPlaying ? 'Pause listening' : isPaused ? 'Resume listening' : 'Listen to this topic'
          }
          className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all shadow-2xs disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer ${
            isActive
              ? 'border-purple-300 bg-purple-50 text-purple-700 hover:bg-purple-100 dark:border-purple-800 dark:bg-purple-900/30 dark:text-purple-300 dark:hover:bg-purple-900/50'
              : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 dark:hover:text-white'
          }`}
        >
          {isPlaying ? <PauseIcon /> : <SpeakerIcon muted={isPaused} />}
          <span>{listenLabel}</span>
        </button>

        {isActive && (
          <button
            type="button"
            onClick={stop}
            aria-label="Stop listening"
            title="Stop listening"
            className="inline-flex h-7.5 w-7.5 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition-all hover:bg-red-50 hover:border-red-200 hover:text-red-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-red-950/40 dark:hover:border-red-900 dark:hover:text-red-400 shadow-2xs cursor-pointer"
          >
            <StopIcon />
          </button>
        )}

        <div className="relative inline-flex items-center">
          <span className="sr-only">Reading speed</span>
          <select
            value={rate}
            onChange={(event) => setRate(Number(event.target.value))}
            disabled={!supported}
            title="Reading speed"
            className="h-7.5 appearance-none rounded-xl border border-gray-200 bg-white pl-2.5 pr-6 text-xs font-medium text-gray-700 outline-none transition-colors hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-purple-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 shadow-2xs cursor-pointer"
          >
            {rates.map((r) => (
              <option key={r} value={r}>
                {r}×
              </option>
            ))}
          </select>
          <ChevronDownIcon className="pointer-events-none absolute right-1.5 h-3.5 w-3.5 text-gray-400 dark:text-gray-500" />
        </div>

        {voices.length > 1 && (
          <div className="relative inline-flex items-center">
            <span className="sr-only">Speech voice</span>
            <select
              value={selectedVoiceURI}
              onChange={(event) => selectVoice(event.target.value)}
              title="Choose a voice"
              className="h-7.5 max-w-44 sm:max-w-60 appearance-none rounded-xl border border-gray-200 bg-white pl-2.5 pr-6 text-xs font-medium text-gray-700 outline-none transition-colors hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-purple-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 truncate shadow-2xs cursor-pointer"
            >
              {voices.map((candidate) => (
                <option key={candidate.voiceURI} value={candidate.voiceURI}>
                  {getVoiceLabel(candidate)}
                </option>
              ))}
            </select>
            <ChevronDownIcon className="pointer-events-none absolute right-1.5 h-3.5 w-3.5 text-gray-400 dark:text-gray-500" />
          </div>
        )}

        {isLocalVoice && (
          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
            title="This English voice runs on your device. No text or audio leaves your browser."
          >
            <LockIcon />
            100% local
          </span>
        )}

        {isActive && (
          <div className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-purple-600 dark:text-purple-400" aria-live="polite">
            <span className="relative flex h-2 w-2">
              {isPlaying && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
              )}
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500" />
            </span>
            <span>{isPaused ? `Paused at ${speechProgress}%` : `Reading ${speechProgress}%`}</span>
          </div>
        )}
      </div>

      {message && (
        <div className="px-4 py-2 border-t border-gray-100 dark:border-gray-800/80 bg-amber-50/50 dark:bg-amber-950/20">
          <p className="text-xs text-amber-700 dark:text-amber-400" role="status">
            {message}
          </p>
        </div>
      )}
    </div>
  )
}
