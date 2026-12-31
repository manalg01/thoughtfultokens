import { NextResponse } from 'next/server'
import { addPending, allowPost, approvalEmailConnected, feedbackConnected, reject, sendApprovalEmail } from '@/lib/feedback'
import { clean, siteUrl } from '@/lib/mail'

export const dynamic = 'force-dynamic'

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
