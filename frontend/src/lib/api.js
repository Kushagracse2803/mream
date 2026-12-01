// Talks to the FastAPI backend. In development Vite proxies /api to port 8000.
// In production set VITE_API_URL (for example https://api.yourdomain.com).
const BASE = import.meta.env.VITE_API_URL || ''

export async function submitEnquiry(payload) {
  const res = await fetch(`${BASE}/api/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  let data = null
  try { data = await res.json() } catch { /* ignore empty body */ }
  if (!res.ok) {
    const detail = data?.detail
    let message = 'Something went wrong. Please try again or email us directly.'
    if (typeof detail === 'string') message = detail
    else if (Array.isArray(detail) && detail[0]?.msg) message = detail[0].msg.replace(/^Value error, /, '')
    const err = new Error(message)
    err.status = res.status
    throw err
  }
  return data
}
