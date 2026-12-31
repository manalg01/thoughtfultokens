// Emails to Thoughtful Tokens, sent through Resend (RESEND_API_KEY in Vercel). Server only.
import { contactDetails } from '@/lib/data'

const RESEND_KEY = process.env.RESEND_API_KEY
// Resend's free sender can only mail the address the Resend account was made with.
const OWNER_EMAIL = process.env.FEEDBACK_EMAIL || contactDetails.email

export const emailConnected = Boolean(RESEND_KEY)

export function escapeHtml(text: string) {
 return text.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!))
}

export async function sendOwnerEmail(subject: string, html: string) {
 if (!RESEND_KEY) throw new Error('email-not-connected')
 const res = await fetch(process.env.RESEND_API_URL || 'https://api.resend.com/emails', {
  method: 'POST',
  headers: { Authorization: `Bearer ${RESEND_KEY}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({
   from: process.env.FEEDBACK_FROM || 'Thoughtful Tokens Website <onboarding@resend.dev>',
   to: [OWNER_EMAIL],
   subject,
   html: `<div style="font:15px/1.6 Georgia,serif;color:#20221f;max-width:560px">${html}</div>`
  })
 })
 if (!res.ok) throw new Error(`resend ${res.status}`)
}

// Removes control characters (keeping line breaks), trims, and collapses runs of blank lines.
export function clean(value: unknown, max: number) {
 if (typeof value !== 'string') return ''
 return value.replace(/[\u0000-\u0009\u000B-\u001F\u007F\u200B-\u200F\u202A-\u202E]/g, '').replace(/\n{3,}/g, '\n\n').trim().slice(0, max)
}

// The site's public address, for links in emails.
export function siteUrl(req: Request) {
 if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '')
 if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
 return new URL(req.url).origin
}
