import { revalidatePath } from 'next/cache'
import { approve, getPending, reject, validSignature } from '@/lib/feedback'

export const dynamic = 'force-dynamic'

// The Approve / Reject links in the owner's email land here.
// Opening a link only shows a confirmation page; the change happens when the button on it is pressed.
// (Email security scanners open links on their own, so a link alone must never approve anything.)

function escapeHtml(text: string) {
 return text.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!))
}

function page(title: string, body: string, status = 200) {
 const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title} — Thoughtful Tokens</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f7f1e8;color:#20221f;font:16px/1.6 Georgia,serif;padding:24px}main{max-width:560px;width:100%;background:#fff;padding:36px;border:1px solid #e4d3be}small{font:12px Arial,sans-serif;letter-spacing:.14em;color:#9c6b45}h1{font-weight:400;font-size:30px;margin:8px 0 18px}blockquote{margin:0 0 24px;padding:16px 20px;background:#f7f1e8;border-left:3px solid #9c6b45;white-space:pre-line}button,a.btn{display:inline-block;border:0;padding:13px 24px;color:#fff;font:600 14px Arial,sans-serif;border-radius:4px;cursor:pointer;text-decoration:none}a{color:#9c6b45}</style></head><body><main><small>THOUGHTFUL TOKENS · TESTIMONIALS</small>${body}</main></body></html>`
 return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } })
}

async function read(params: URLSearchParams) {
 const id = params.get('id') || ''
 const action = params.get('action') || ''
 const sig = params.get('sig') || ''
 if (!['approve', 'reject'].includes(action) || !id || !validSignature(id, action, sig)) return { error: page('Link not valid', '<h1>This link isn’t valid.</h1><p>Please use the buttons in the email exactly as they were sent.</p>', 403) }
 const entry = await getPending(id)
 if (!entry) return { error: page('Already done', '<h1>Already taken care of.</h1><p>This testimonial was already approved or rejected.</p><p><a href="/testimonials">See the Testimonials page →</a></p>') }
 return { id, action: action as 'approve' | 'reject', sig, entry }
}

export async function GET(req: Request) {
 try {
  const r = await read(new URL(req.url).searchParams)
  if (r.error) return r.error
  const approving = r.action === 'approve'
  return page(approving ? 'Approve testimonial' : 'Reject testimonial', `
   <h1>${approving ? 'Show this on the website?' : 'Reject this testimonial?'}</h1>
   <p><strong>${escapeHtml(r.entry!.name)}</strong> wrote:</p>
   <blockquote>${escapeHtml(r.entry!.quote)}</blockquote>
   <form method="post">
    <input type="hidden" name="id" value="${r.id}"><input type="hidden" name="action" value="${r.action}"><input type="hidden" name="sig" value="${r.sig}">
    <button type="submit" style="background:${approving ? '#3aa86b' : '#8a3b2e'}">${approving ? 'Yes, approve and show it' : 'Yes, reject it'}</button>
   </form>`)
 } catch {
  return page('Something went wrong', '<h1>Something went wrong.</h1><p>Please try the link again in a minute.</p>', 500)
 }
}

export async function POST(req: Request) {
 try {
  const form = await req.formData()
  const params = new URLSearchParams()
  for (const k of ['id', 'action', 'sig']) params.set(k, String(form.get(k) || ''))
  const r = await read(params)
  if (r.error) return r.error
  if (r.action === 'approve') {
   await approve(r.entry!)
   revalidatePath('/testimonials')
   return page('Approved', `<h1>Approved ✓</h1><p>${escapeHtml(r.entry!.name)}’s words are now live on the website.</p><p><a class="btn" style="background:#20221f" href="/testimonials">See it on Testimonials →</a></p>`)
  }
  await reject(r.id!)
  return page('Rejected', '<h1>Rejected.</h1><p>It has been deleted and won’t appear on the website.</p>')
 } catch {
  return page('Something went wrong', '<h1>Something went wrong.</h1><p>Please try again in a minute.</p>', 500)
 }
}
