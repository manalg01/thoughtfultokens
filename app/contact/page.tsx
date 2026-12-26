import { ArrowUpRight, Gift, HeartHandshake, Instagram, Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import { Eyebrow } from '@/components/site'
import { contactDetails } from '@/lib/data'

// Long addresses may wrap only just before an "@" or a ".", never mid-word ("…pvt" / "@gmail" / ".com").
const breakable = (text: string) => text.split(/(?=[@.])/).flatMap((part, i) => i ? [<wbr key={i} />, part] : [part])

// Contact page: the assist line and three moods on the left, the contact details in a card on the right
// (stacked on phones). Phone, email, address and Instagram come from contactDetails in lib/data.ts.
export default function Contact() {
 const { phones, email, address, mapHref, instagram } = contactDetails
 return (
  <section className="contact-page">
   <div className="contact-page__intro">
    <Eyebrow>CONTACT</Eyebrow>
    <h1>We are here to assist you with your order enquiries.</h1>
    <ul className="contact-moods">
     <li><Gift aria-hidden="true" /><span>Big<br />plans</span></li>
     <li><HeartHandshake aria-hidden="true" /><span>Small<br />gestures</span></li>
     <li><Sparkles aria-hidden="true" /><span>Somewhere<br />in between</span></li>
    </ul>
   </div>
   <div className="contact-card">
    <ul>
     <li>
      <span className="contact-card__icon"><Phone aria-hidden="true" /></span>
      <div><small>Call us</small><p className="contact-card__value">{phones.map(p => <a key={p.href} href={p.href}>{p.label}</a>)}</p></div>
     </li>
     <li>
      <span className="contact-card__icon"><Mail aria-hidden="true" /></span>
      <div><small>Email</small><p className="contact-card__value contact-card__value--email"><a href={`mailto:${email}`}>{breakable(email)}</a></p></div>
     </li>
     <li>
      <span className="contact-card__icon"><MapPin aria-hidden="true" /></span>
      <div><small>Visit us</small><p className="contact-card__value"><a href={mapHref} target="_blank" rel="noreferrer">{address.map(l => <span key={l}>{l}</span>)}</a></p></div>
     </li>
    </ul>
    <a className="contact-card__instagram" href={instagram.href} target="_blank" rel="noreferrer">
     <span className="contact-card__icon"><Instagram aria-hidden="true" /></span>
     <span className="contact-card__handle"><small>Follow us</small>{breakable(instagram.handle)}</span>
     <ArrowUpRight className="contact-card__arrow" aria-hidden="true" />
    </a>
   </div>
  </section>
 )
}
