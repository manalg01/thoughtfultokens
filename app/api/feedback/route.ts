import { NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { addFeedback, allowPost, feedbackConnected } from '@/lib/feedback'

export const dynamic = 'force-dynamic'

// Removes control characters (keeping line breaks), trims, and collapses runs of blank lines.
function clean(value: unknown, max: number) {
 if (typeof value !== 'string') return ''
 return value.replace(/[\u0000-\u0009\u000B-\u001F\u007F\u200B-\u200F\u202A-\u202E]/g, '').replace(/\n{3,}/g, '\n\n').trim().slice(0, max)
}

export async function POST(req: Request) {
 if (!feedbackConnected) return NextResponse.json({ error: 'not-connected' }, { status: 503 })
 let body: Record<string, unknown>
 try { body = await req.json() } catch { return NextResponse.json({ error: 'bad-request' }, { status: 400 }) }
 // Hidden field that people never see; bots tend to fill it.
 if (body.website) return NextResponse.json({ ok: true })
 const name = clean(body.name, 60).replace(/\s+/g, ' ')
 const quote = clean(body.feedback, 1000)
 if (!name || quote.length < 3) return NextResponse.json({ error: 'missing' }, { status: 400 })
 const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown'
 try {
  if (!(await allowPost(ip))) return NextResponse.json({ error: 'too-many' }, { status: 429 })
  await addFeedback({ name, quote })
 } catch {
  return NextResponse.json({ error: 'failed' }, { status: 502 })
 }
 revalidatePath('/testimonials')
 return NextResponse.json({ ok: true })
}
