import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchTokenize } from '../api/tokenize'

/**
 * Custom hook to debounce text tokenization using React Query.
 */
export function useTokenize(text, encoding) {
  const [debouncedText, setDebouncedText] = useState(text)
  const [debouncedEncoding, setDebouncedEncoding] = useState(encoding)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedText(text)
      setDebouncedEncoding(encoding)
    }, 220)

    return () => clearTimeout(timer)
  }, [text, encoding])

  return useQuery({
    queryKey: ['tokenize', debouncedText, debouncedEncoding],
    queryFn: () => fetchTokenize(debouncedText, debouncedEncoding),
    enabled: Boolean(debouncedText && debouncedText.trim()),
    staleTime: 0,
  })
}
