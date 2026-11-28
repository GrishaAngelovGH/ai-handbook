export async function fetchTokenize(text, encoding, signal) {
  const res = await fetch('/api/tokenize', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, encoding }),
    signal,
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

  return data
}
