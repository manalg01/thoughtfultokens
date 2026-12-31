import { NextResponse } from 'next/server'
import { allowPost, feedbackConnected } from '@/lib/feedback'
import { clean, emailConnected, escapeHtml, sendOwnerEmail, siteUrl } from '@/lib/mail'

export const dynamic = 'force-dynamic'

// "Enquire for Price" on any product photo: emails the enquiry to Thoughtful Tokens.
export async function POST(req: Request) {
 if (!emailConnected) return NextResponse.json({ error: 'not-connected' }, { status: 503 })
 let body: Record<string, unknown>
 try { body = await req.json() } catch { return NextResponse.json({ error: 'bad-request' }, { status: 400 }) }
 if (body.website) return NextResponse.json({ ok: true })
 const name = clean(body.name, 60).replace(/\s+/g, ' ')
 const qty = clean(body.qty, 7)
 const phone = clean(body.phone, 20)
 const place = clean(body.location, 40).replace(/\s+/g, ' ')
 const item = clean(body.item, 140)
 const category = clean(body.category, 60)
 const page = clean(body.page, 300)
 if (!name || !/^\d{1,6}$/.test(qty) || Number(qty) < 1 || !/^\+?[\d\s()-]{7,20}$/.test(phone) || !item) {
  return NextResponse.json({ error: 'missing' }, { status: 400 })
 }
 const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown'
 try {
  if (feedbackConnected && !(await allowPost(`enquiry:${ip}`, 10))) return NextResponse.json({ error: 'too-many' }, { status: 429 })
  // Only link to pages on this site.
  const site = siteUrl(req)
  const photoLink = page.startsWith('/') ? `${site}${page}` : ''
  const digits = phone.replace(/\D/g, '')
  const waNumber = digits.length === 10 ? `91${digits}` : digits
  const row = (label: string, value: string) => `<tr><td style="padding:6px 16px 6px 0;color:#777;font:13px Arial,sans-serif">${label}</td><td style="padding:6px 0"><strong>${value}</strong></td></tr>`
  const html = `
   <p style="font:12px Arial,sans-serif;letter-spacing:.12em;color:#9c6b45">NEW PRICE ENQUIRY</p>
   <table style="border-collapse:collapse;margin-bottom:20px">
    ${row('Product', escapeHtml(item))}
    ${category ? row('Category', escapeHtml(category)) : ''}
    ${row('Quantity', escapeHtml(qty))}
    ${row('Name', escapeHtml(name))}
    ${row('Contact number', `<a href="tel:${escapeHtml(phone.replace(/[^\d+]/g, ''))}" style="color:#20221f">${escapeHtml(phone)}</a>`)}
    ${place ? row('Location', escapeHtml(place)) : ''}
   </table>
   <p>
    <a href="https://wa.me/${waNumber}" style="display:inline-block;padding:12px 22px;margin-right:10px;background:#25d366;color:#fff;text-decoration:none;border-radius:4px;font:600 14px Arial,sans-serif">Reply on WhatsApp</a>
    ${photoLink ? `<a href="${escapeHtml(photoLink)}" style="display:inline-block;padding:12px 22px;background:#20221f;color:#fff;text-decoration:none;border-radius:4px;font:600 14px Arial,sans-serif">See the product</a>` : ''}
   </p>`
  await sendOwnerEmail(`Price enquiry: ${item} × ${qty} (${name})`, html)
 } catch {
  return NextResponse.json({ error: 'failed' }, { status: 502 })
 }
 return NextResponse.json({ ok: true })
}
