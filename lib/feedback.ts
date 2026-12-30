// Visitor feedback, stored in an Upstash Redis database (connected through Vercel → Storage).
// Server only: the token must never reach the browser.
import type { Testimonial } from '@/lib/data'

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN
const KEY = 'feedback'

export const feedbackConnected = Boolean(URL_ && TOKEN)

async function redis(command: (string | number)[]) {
 if (!URL_ || !TOKEN) throw new Error('not-connected')
 const res = await fetch(URL_, {
  method: 'POST',
  headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
  body: JSON.stringify(command),
  cache: 'no-store'
 })
 if (!res.ok) throw new Error(`redis ${res.status}`)
 return (await res.json()).result
}

// Newest first. Returns nothing (rather than failing the page) if the database is missing or down.
export async function getFeedback(): Promise<Testimonial[]> {
 if (!feedbackConnected) return []
 try {
  const rows: string[] = await redis(['LRANGE', KEY, 0, 299])
  return rows.flatMap(row => {
   try {
    const t = JSON.parse(row)
    return typeof t.quote === 'string' && t.quote ? [{ quote: t.quote, name: typeof t.name === 'string' ? t.name : undefined }] : []
   } catch { return [] }
  })
 } catch { return [] }
}

export async function addFeedback(entry: { name: string; quote: string }) {
 await redis(['LPUSH', KEY, JSON.stringify({ ...entry, at: new Date().toISOString() })])
}

// At most `limit` posts per IP per hour.
export async function allowPost(ip: string, limit = 5) {
 const key = `feedback-rate:${ip}`
 const count = Number(await redis(['INCR', key]))
 if (count === 1) await redis(['EXPIRE', key, 3600])
 return count <= limit
}
