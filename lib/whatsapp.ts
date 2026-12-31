import { contactDetails } from '@/lib/data'

// A wa.me link that opens WhatsApp with `text` already typed, addressed to Thoughtful Tokens.
export function whatsappLink(text: string) {
 return `https://wa.me/${contactDetails.whatsapp}?text=${encodeURIComponent(text)}`
}

// Builds the message from label/value pairs, skipping empty ones.
export function whatsappMessage(intro: string, fields: [string, string][]) {
 return [intro, '', ...fields.filter(([, v]) => v).map(([k, v]) => `*${k}:* ${v}`)].join('\n')
}

// Opens WhatsApp in a new tab. Must be called straight from the click/submit, or browsers block it.
export function openWhatsapp(link: string) {
 const w = window.open(link, '_blank')
 if (w) w.opener = null
}
