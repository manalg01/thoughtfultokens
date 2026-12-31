import { NextResponse } from 'next/server'
import { allowPost, feedbackConnected } from '@/lib/feedback'
import { clean, emailConnected, escapeHtml, sendOwnerEmail } from '@/lib/mail'

export const dynamic = 'force-dynamic'

// "Let's start a conversation" form: emails the enquiry to Thoughtful Tokens.
const FIELDS: [key: string, label: string, max: number][] = [
 ['name', 'Name', 60], ['company', 'Company', 100], ['email', 'Email', 120], ['phone', 'Contact number', 20],
 ['location', 'Location', 60], ['type', 'Category of gifting', 60], ['quantity', 'Approximate quantity', 40],
 ['budget', 'Budget range', 40], ['occasion', 'Occasion or event', 120], ['message', 'More details', 2000]
]

export async function POST(req: Request) {
 if (!emailConnected) return NextResponse.json({ error: 'not-connected' }, { status: 503 })
 let body: Record<string, unknown>
 try { body = await req.json() } catch { return NextResponse.json({ error: 'bad-request' }, { status: 400 }) }
 if (body.website) return NextResponse.json({ ok: true })
 const v = Object.fromEntries(FIELDS.map(([key, , max]) => [key, clean(body[key], max)]))
 if (!v.name || !/^\+?[\d\s()-]{7,20}$/.test(v.phone)) return NextResponse.json({ error: 'missing' }, { status: 400 })
 if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) v.email = ''
 const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown'
 try {
  if (feedbackConnected && !(await allowPost(`conversation:${ip}`, 10))) return NextResponse.json({ error: 'too-many' }, { status: 429 })
  const digits = v.phone.replace(/\D/g, '')
  const waNumber = digits.length === 10 ? `91${digits}` : digits
  const rows = FIELDS.filter(([key]) => v[key]).map(([key, label]) => {
   let value = escapeHtml(v[key])
   if (key === 'email') value = `<a href="mailto:${value}" style="color:#20221f">${value}</a>`
   if (key === 'phone') value = `<a href="tel:${escapeHtml(v.phone.replace(/[^\d+]/g, ''))}" style="color:#20221f">${value}</a>`
   return `<tr><td style="padding:6px 16px 6px 0;color:#777;font:13px Arial,sans-serif;vertical-align:top;white-space:nowrap">${label}</td><td style="padding:6px 0;white-space:pre-line"><strong>${value}</strong></td></tr>`
  }).join('')
  const html = `
   <p style="font:12px Arial,sans-serif;letter-spacing:.12em;color:#9c6b45">NEW ENQUIRY · LET’S START A CONVERSATION</p>
   <table style="border-collapse:collapse;margin-bottom:20px">${rows}</table>
   <p><a href="https://wa.me/${waNumber}" style="display:inline-block;padding:12px 22px;background:#25d366;color:#fff;text-decoration:none;border-radius:4px;font:600 14px Arial,sans-serif">Reply on WhatsApp</a></p>`
  await sendOwnerEmail(`New enquiry from ${v.name}${v.type ? ` · ${v.type}` : ''}`, html)
 } catch {
  return NextResponse.json({ error: 'failed' }, { status: 502 })
 }
 return NextResponse.json({ ok: true })
}
