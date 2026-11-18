import { useCallback, useEffect, useRef, useState } from 'react'

export const DEFAULT_SPEECH_RATE = 1.0
export const SPEECH_RATES = [0.75, 0.8, 0.85, 0.9, 0.95, 1.0]

function normalizeText(text) {
  return text.replace(/\s+/g, ' ').trim()
}

/**
 * Sentence fragments that should be joined to the next fragment, such as the
 * "1." in "1. A Different Kind of Developer".
 */
function isIncompleteSentence(text) {
  const trimmed = text.trim()
  return (
    /^\d+(?:\.\d+)*\.$/.test(trimmed) ||
    /^(?:e\.g|i\.e|etc|vs|Mr|Mrs|Ms|Dr|Prof|Fig|Eq|No)\.$/i.test(trimmed)
  )
}

/**
 * Split text into sentences. A whole topic is read as one stream; sentences
 * are only separate utterances so the browser's speech queue stays reliable.
 */
function splitIntoSentences(text) {
  if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'sentence' })
    const parts = Array.from(segmenter.segment(text), (part) => part.segment)

    const merged = []
    parts.forEach((part) => {
      if (merged.length && isIncompleteSentence(merged[merged.length - 1])) {
        merged[merged.length - 1] += part
      } else {
        merged.push(part)
      }
    })

    return merged.map((part) => part.trim()).filter(Boolean)
  }

  return text
    .split(/(?<=[.!?…])\s+/)
    .map((part) => part.trim())
    .filter(Boolean)
}

/**
 * Read the topic as one document, in the order it appears on the page. Block
 * boundaries are kept as separate utterances so headings and paragraphs get a
 * natural pause instead of running into the next sentence.
 */
function buildSpeechSegments(container) {
  const text = container.innerText || container.textContent || ''

  return text
    .split(/\n+/)
    .map((block) => normalizeText(block))
    .filter(Boolean)
    .flatMap((block) => splitIntoSentences(block))
}

const MALE_VOICE_PATTERN =
  /(^|[^a-z])(male|ryan|george|daniel|oliver|arthur|thomas|james|david|guy|alex|fred|tom)([^a-z]|$)/i
const FEMALE_VOICE_PATTERN =
  /(^|[^a-z])(female|libby|sonia|hazel|kate|serena|samantha|martha|moira|tessa|fiona|karen|victoria|susan|zira|aria|jenny|michelle|emma|joanna|salli|kendra|kimberly|ivy|ruth|nova)([^a-z]|$)/i

export function getVoiceGender(voice) {
  const label = `${voice.name} ${voice.voiceURI || ''}`
  if (FEMALE_VOICE_PATTERN.test(label)) return 'female'
  if (MALE_VOICE_PATTERN.test(label)) return 'male'
  return null
}

function sortVoices(voices) {
  return voices.slice().sort((a, b) => {
    const genderRank = (voice) => {
      const gender = getVoiceGender(voice)
      if (gender === 'male') return 0
      if (gender === 'female') return 1
      return 2
    }

    const aGender = genderRank(a)
    const bGender = genderRank(b)
    if (aGender !== bGender) return aGender - bGender

    const aLocal = a.localService === true
    const bLocal = b.localService === true
    if (aLocal !== bLocal) return aLocal ? -1 : 1

    if (a.default !== b.default) return a.default ? -1 : 1
    return a.name.localeCompare(b.name)
  })
}

function pickDefaultVoice(voices) {
  return sortVoices(voices)[0] || null
}

/**
 * Read the current topic aloud with the browser's standard speech synthesis
 * API.
 *
 * The voice is synthesized by the browser. 
 *
 * @param {Object} options
 * @param {React.RefObject<HTMLElement>} options.containerRef - Element that
 *   contains the rendered topic.
 * @param {string|number} options.resetKey - Changes whenever the topic changes
 *   so playback can stop and start from the top of the new topic.
 */
export function useTopicSpeech({ containerRef, resetKey }) {
  const [supported, setSupported] = useState(false)
  const [voices, setVoices] = useState([])
  const [selectedVoiceURI, setSelectedVoiceURI] = useState('')
  const [voice, setVoice] = useState(null)
  const [status, setStatus] = useState('idle')
  const [progress, setProgress] = useState(0)
  const [message, setMessage] = useState('')

  const [rate, setRate] = useState(() => {
    if (typeof window === 'undefined') return DEFAULT_SPEECH_RATE
    try {
      const stored = window.localStorage.getItem('handbook_speech_rate')
      const parsed = parseFloat(stored)
      if (Number.isFinite(parsed) && parsed >= 0.5 && parsed <= 1.0) {
        return parsed
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_SPEECH_RATE
  })

  const statusRef = useRef('idle')
  const sessionRef = useRef(0)
  const segmentsRef = useRef([])
  const segmentIndexRef = useRef(0)
  const speakNextRef = useRef(null)
  const utteranceRef = useRef(null)
  const voicesRef = useRef([])
  const voiceRef = useRef(null)
  const selectedVoiceURIRef = useRef('')
  const rateRef = useRef(rate)

  const updateStatus = useCallback((nextStatus) => {
    statusRef.current = nextStatus
    setStatus(nextStatus)
  }, [])

  const cancelSpeech = useCallback(() => {
    const activeUtterance = utteranceRef.current
    if (activeUtterance) {
      // Remove handlers first so a stale callback cannot start the next
      // sentence while we are stopping.
      activeUtterance.onstart = null
      activeUtterance.onend = null
      activeUtterance.onerror = null
      activeUtterance.onboundary = null
      utteranceRef.current = null
    }

    if (typeof window === 'undefined' || !window.speechSynthesis) return

    const synth = window.speechSynthesis
    // Canceling while paused can leave the browser's queue untouched, so
    // resume first and then clear it.
    if (synth.paused) synth.resume()
    synth.cancel()
  }, [])

  const loadVoices = useCallback(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return []

    const allVoices = window.speechSynthesis.getVoices()
    const ukVoices = allVoices.filter((candidate) => /^en-GB\b/i.test(candidate.lang))
    const englishVoices = allVoices.filter((candidate) => /^en\b/i.test(candidate.lang))

    // Offer UK voices when they exist; otherwise keep the feature usable with
    // another English voice.
    const availableVoices = sortVoices(ukVoices.length ? ukVoices : englishVoices)

    voicesRef.current = availableVoices
    setVoices(availableVoices)

    const currentVoice = availableVoices.find(
      (candidate) => candidate.voiceURI === selectedVoiceURIRef.current
    )
    const nextVoice = currentVoice || pickDefaultVoice(availableVoices)

    selectedVoiceURIRef.current = nextVoice?.voiceURI || ''
    voiceRef.current = nextVoice
    setSelectedVoiceURI(nextVoice?.voiceURI || '')
    setVoice(nextVoice)

    return availableVoices
  }, [])

  // Discover the browser's English speech voices. The default is British
  // English when available, otherwise another English voice.
  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return
    if (typeof window.SpeechSynthesisUtterance !== 'function') return

    setSupported(true)
    loadVoices()

    const handleVoicesChanged = () => loadVoices()
    const synth = window.speechSynthesis
    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', handleVoicesChanged)
      return () => synth.removeEventListener('voiceschanged', handleVoicesChanged)
    }

    synth.onvoiceschanged = handleVoicesChanged
    return () => {
      if (synth.onvoiceschanged === handleVoicesChanged) synth.onvoiceschanged = null
    }
  }, [loadVoices])

  // Stop reading when the reader moves to another topic.
  useEffect(() => {
    sessionRef.current += 1
    segmentIndexRef.current = 0
    segmentsRef.current = []
    updateStatus('idle')
    setProgress(0)
    setMessage('')
    cancelSpeech()
  }, [resetKey, cancelSpeech, updateStatus])

  // Never leave speech running after the reader leaves the page.
  useEffect(() => {
    return () => {
      sessionRef.current += 1
      cancelSpeech()
    }
  }, [cancelSpeech])

  const speakNext = useCallback(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return

    const session = sessionRef.current
    const segments = segmentsRef.current
    const index = segmentIndexRef.current

    if (index >= segments.length) {
      updateStatus('idle')
      setProgress(100)
      return
    }

    const segment = segments[index]
    const utterance = new window.SpeechSynthesisUtterance(segment)
    utterance.rate = rateRef.current
    const voice = voiceRef.current
    if (voice) {
      utterance.voice = voice
      utterance.lang = voice.lang
    }

    utterance.onstart = () => {
      if (session !== sessionRef.current) return
      setProgress(Math.round((index / segments.length) * 100))
    }

    utterance.onend = () => {
      if (session !== sessionRef.current) return
      if (utteranceRef.current === utterance) utteranceRef.current = null
      segmentIndexRef.current = index + 1
      speakNextRef.current?.()
    }

    utterance.onerror = (event) => {
      if (session !== sessionRef.current) return
      if (utteranceRef.current === utterance) utteranceRef.current = null
      if (event.error === 'canceled' || event.error === 'interrupted') return
      updateStatus('idle')
      setMessage('The voice could not finish reading this topic.')
    }

    utteranceRef.current = utterance
    window.speechSynthesis.speak(utterance)
  }, [updateStatus])

  useEffect(() => {
    speakNextRef.current = speakNext
  }, [speakNext])

  const restartCurrentSentence = useCallback(() => {
    cancelSpeech()
    const session = sessionRef.current + 1
    sessionRef.current = session

    window.setTimeout(() => {
      if (session !== sessionRef.current) return
      if (statusRef.current !== 'playing') return
      speakNextRef.current?.()
    }, 0)
  }, [cancelSpeech])

  const togglePlayback = useCallback(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return

    if (statusRef.current === 'playing') {
      cancelSpeech()
      updateStatus('paused')
      return
    }

    if (statusRef.current === 'paused') {
      updateStatus('playing')
      restartCurrentSentence()
      return
    }

    const availableVoices = voicesRef.current.length ? voicesRef.current : loadVoices()
    if (!availableVoices.length) {
      setMessage(
        'No English speech voice is available in this browser. Add an English system voice or enable speech in your browser settings.'
      )
      return
    }

    const segments = containerRef.current
      ? buildSpeechSegments(containerRef.current)
      : []
    if (!segments.length) {
      setMessage('There is no readable text in this topic yet.')
      return
    }

    const selectedVoice =
      availableVoices.find((candidate) => candidate.voiceURI === selectedVoiceURIRef.current) ||
      pickDefaultVoice(availableVoices)

    voiceRef.current = selectedVoice
    setVoice(selectedVoice)
    segmentsRef.current = segments
    segmentIndexRef.current = 0
    setMessage('')

    const session = sessionRef.current + 1
    sessionRef.current = session
    cancelSpeech()
    updateStatus('playing')
    setProgress(0)

    // Cancel and speak in separate ticks avoids a Chrome bug where the new
    // utterance is silently dropped after canceling the previous one.
    window.setTimeout(() => {
      if (session !== sessionRef.current) return
      speakNextRef.current?.()
    }, 0)
  }, [cancelSpeech, containerRef, loadVoices, restartCurrentSentence, updateStatus])

  const stop = useCallback(() => {
    sessionRef.current += 1
    segmentIndexRef.current = 0
    segmentsRef.current = []
    cancelSpeech()

    updateStatus('idle')
    setProgress(0)
    setMessage('')
  }, [cancelSpeech, updateStatus])

  const selectVoice = useCallback(
    (voiceURI) => {
      const nextVoice = voicesRef.current.find((candidate) => candidate.voiceURI === voiceURI)
      if (!nextVoice) return

      selectedVoiceURIRef.current = voiceURI
      voiceRef.current = nextVoice
      setSelectedVoiceURI(voiceURI)
      setVoice(nextVoice)

      if (statusRef.current === 'playing') {
        restartCurrentSentence()
      }
    },
    [restartCurrentSentence]
  )

  const changeRate = useCallback(
    (nextRate) => {
      const parsed = Number(nextRate) || DEFAULT_SPEECH_RATE
      const numericRate = Math.min(1.0, Math.max(0.5, parsed))
      setRate(numericRate)
      rateRef.current = numericRate
      try {
        window.localStorage.setItem('handbook_speech_rate', String(numericRate))
      } catch {
        // Ignore storage errors
      }

      if (statusRef.current === 'playing') {
        restartCurrentSentence()
      }
    },
    [restartCurrentSentence]
  )

  return {
    supported,
    voices,
    selectedVoiceURI,
    selectVoice,
    voice,
    status,
    progress,
    message,
    rate,
    setRate: changeRate,
    rates: SPEECH_RATES,
    togglePlayback,
    stop,
    hasVoice: Boolean(voice),
  }
}
