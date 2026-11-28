export async function fetchEncodings() {
  const res = await fetch('/api/encodings')
  if (!res.ok) throw new Error('API unavailable')
  return res.json()
}
