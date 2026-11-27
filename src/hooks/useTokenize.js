import { useState, useEffect, useRef } from 'react'

/**
 * Custom hook to debounce text tokenization and cancel in-flight requests.
 */
export function useTokenize(text, encoding) {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const abortControllerRef = useRef(null)

  useEffect(() => {
    if (!text.trim()) {
      setResult(null)
      setError(null)
      setLoading(false)
      return
    }

    setLoading(true)

    const timer = setTimeout(async () => {
      // Abort previous in-flight request if any
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }

      const controller = new AbortController()
      abortControllerRef.current = controller

      try {
        const res = await fetch('/api/tokenize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text, encoding }),
          signal: controller.signal,
        })

        let data = null
        try {
          data = await res.json()
        } catch {
          // If server is down, Vite proxy returns 504/502 with empty or HTML body
        }

        if (!res.ok) {
          throw new Error(data?.error || `Server unavailable (${res.status}: ${res.statusText || 'No response'})`)
        }

        setResult(data)
        setError(null)
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error(err)
          setError(err.message || 'Request failed')
          setResult(null)
        }
      } finally {
        if (abortControllerRef.current === controller) {
          setLoading(false)
        }
      }
    }, 220)

    return () => {
      clearTimeout(timer)
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
    }
  }, [text, encoding])

  return { result, loading, error }
}
