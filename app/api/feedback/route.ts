import { NextResponse } from 'next/server'
import { addPending, allowPost, approvalEmailConnected, feedbackConnected, reject, sendApprovalEmail } from '@/lib/feedback'

export const dynamic = 'force-dynamic'

// Removes control characters (keeping line breaks), trims, and collapses runs of blank lines.
function clean(value: unknown, max: number) {
 if (typeof value !== 'string') return ''
 return value.replace(/[\u0000-\u0009\u000B-\u001F\u007F\u200B-\u200F\u202A-\u202E]/g, '').replace(/\n{3,}/g, '\n\n').trim().slice(0, max)
}

// The site's public address, for the Approve / Reject links in the email.
function siteUrl(req: Request) {
 if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '')
 if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
 return new URL(req.url).origin
}

export async function POST(req: Request) {
 if (!feedbackConnected || !approvalEmailConnected) return NextResponse.json({ error: 'not-connected' }, { status: 503 })
 let body: Record<string, unknown>
 try { body = await req.json() } catch { return NextResponse.json({ error: 'bad-request' }, { status: 400 }) }
 // Hidden field that people never see; bots tend to fill it.
 if (body.website) return NextResponse.json({ ok: true })
 const person = clean(body.name, 60).replace(/\s+/g, ' ')
 const location = clean(body.location, 40).replace(/\s+/g, ' ')
 // Shown on the card as "Name, City", like the existing testimonials.
 const name = person && location ? `${person}, ${location}` : person
 const quote = clean(body.feedback, 1000)
 if (!name || quote.length < 3) return NextResponse.json({ error: 'missing' }, { status: 400 })
 const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown'
 try {
  if (!(await allowPost(ip))) return NextResponse.json({ error: 'too-many' }, { status: 429 })
  const entry = await addPending({ name, quote })
  try {
   await sendApprovalEmail(entry, siteUrl(req))
  } catch (err) {
   // No email means nobody could ever approve it, so don't keep it.
   await reject(entry.id)
   throw err
  }
 } catch {
  return NextResponse.json({ error: 'failed' }, { status: 502 })
 }
 return NextResponse.json({ ok: true })
}
