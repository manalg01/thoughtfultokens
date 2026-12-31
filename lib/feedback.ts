// Visitor feedback, stored in an Upstash Redis database (connected through Vercel → Storage).
// New posts wait for approval: the owner gets an email with Approve / Reject links, and only
// approved posts are shown on the Testimonials page.
// Server only: the tokens must never reach the browser.
import { createHmac, randomUUID, timingSafeEqual } from 'crypto'
import { contactDetails, type Testimonial } from '@/lib/data'

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN
const RESEND_KEY = process.env.RESEND_API_KEY
// Resend's free sender can only mail the address the Resend account was made with.
const OWNER_EMAIL = process.env.FEEDBACK_EMAIL || contactDetails.email
const LIVE = 'feedback'
const PENDING = 'feedback-pending'

export const feedbackConnected = Boolean(URL_ && TOKEN)
export const approvalEmailConnected = Boolean(RESEND_KEY)

export type PendingFeedback = { id: string; name: string; quote: string; at: string }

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

// Approved posts, newest first. Returns nothing (rather than failing the page) if the database is missing or down.
export async function getFeedback(): Promise<Testimonial[]> {
 if (!feedbackConnected) return []
 try {
  const rows: string[] = await redis(['LRANGE', LIVE, 0, 299])
  return rows.flatMap(row => {
   try {
    const t = JSON.parse(row)
    return typeof t.quote === 'string' && t.quote ? [{ quote: t.quote, name: typeof t.name === 'string' ? t.name : undefined }] : []
   } catch { return [] }
  })
 } catch { return [] }
}

export async function addPending(entry: { name: string; quote: string }): Promise<PendingFeedback> {
 const pending = { id: randomUUID(), ...entry, at: new Date().toISOString() }
 await redis(['HSET', PENDING, pending.id, JSON.stringify(pending)])
 return pending
}

export async function getPending(id: string): Promise<PendingFeedback | null> {
 const row: string | null = await redis(['HGET', PENDING, id])
 if (!row) return null
 try { return JSON.parse(row) } catch { return null }
}

export async function approve(entry: PendingFeedback) {
 await redis(['LPUSH', LIVE, JSON.stringify({ name: entry.name, quote: entry.quote, at: entry.at })])
 await redis(['HDEL', PENDING, entry.id])
}

export async function reject(id: string) {
 await redis(['HDEL', PENDING, id])
}

// Approve / Reject links carry a signature so nobody else can approve posts.
export function sign(id: string, action: string) {
 return createHmac('sha256', `${TOKEN}:feedback-review`).update(`${id}:${action}`).digest('hex')
}
export function validSignature(id: string, action: string, sig: string) {
 const good = Buffer.from(sign(id, action))
 const given = Buffer.from(sig)
 return good.length === given.length && timingSafeEqual(good, given)
}

function escapeHtml(text: string) {
 return text.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!))
}

export async function sendApprovalEmail(entry: PendingFeedback, siteUrl: string) {
 if (!RESEND_KEY) throw new Error('email-not-connected')
 const link = (action: 'approve' | 'reject') =>
  `${siteUrl}/api/feedback/review?id=${entry.id}&action=${action}&sig=${sign(entry.id, action)}`
 const button = (href: string, label: string, bg: string) =>
  `<a href="${href}" style="display:inline-block;padding:12px 22px;margin-right:10px;background:${bg};color:#fff;text-decoration:none;border-radius:4px;font:600 14px Arial,sans-serif">${label}</a>`
 const html = `<div style="font:15px/1.6 Georgia,serif;color:#20221f;max-width:560px">
  <p style="font:12px Arial,sans-serif;letter-spacing:.12em;color:#9c6b45">NEW TESTIMONIAL WAITING FOR APPROVAL</p>
  <p><strong>${escapeHtml(entry.name)}</strong> shared:</p>
  <blockquote style="margin:0 0 24px;padding:16px 20px;background:#f7f1e8;border-left:3px solid #9c6b45;white-space:pre-line">${escapeHtml(entry.quote)}</blockquote>
  <p>${button(link('approve'), 'Approve and show on website', '#3aa86b')}${button(link('reject'), 'Reject', '#8a3b2e')}</p>
  <p style="font:12px Arial,sans-serif;color:#777">Nothing appears on the website until you approve it.</p>
 </div>`
 const res = await fetch(process.env.RESEND_API_URL || 'https://api.resend.com/emails', {
  method: 'POST',
  headers: { Authorization: `Bearer ${RESEND_KEY}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({
   from: process.env.FEEDBACK_FROM || 'Thoughtful Tokens Website <onboarding@resend.dev>',
   to: [OWNER_EMAIL],
   subject: `New testimonial from ${entry.name}: approve?`,
   html
  })
 })
 if (!res.ok) throw new Error(`resend ${res.status}`)
}

// At most `limit` posts per IP per hour.
export async function allowPost(ip: string, limit = 5) {
 const key = `feedback-rate:${ip}`
 const count = Number(await redis(['INCR', key]))
 if (count === 1) await redis(['EXPIRE', key, 3600])
 return count <= limit
}
