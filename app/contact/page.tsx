import { ArrowUpRight, Gift, HeartHandshake, Instagram, Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import { Eyebrow } from '@/components/site'
import { contactDetails } from '@/lib/data'
export default function Contact(){return <section className="contact-hero contact-hero--solo"><div className="contact-intro"><Eyebrow>CONTACT</Eyebrow>
  <ul className="contact-moods">
   <li><Gift aria-hidden="true"/><span>Big<br/>plans</span></li>
   <li><HeartHandshake aria-hidden="true"/><span>Small<br/>gestures</span></li>
   <li><Sparkles aria-hidden="true"/><span>Somewhere<br/>in between</span></li>
  </ul>
  <h1 className="contact-assist">We are here to assist you with your order enquiries.</h1>
  <ul className="contact-lines">
   <li><Phone aria-hidden="true"/><span>{contactDetails.phones.map(p=><a key={p.href} href={p.href}>{p.label}</a>)}</span></li>
   <li><Mail aria-hidden="true"/><span><a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a></span></li>
   <li><MapPin aria-hidden="true"/><span><a href={contactDetails.mapHref} target="_blank" rel="noreferrer">{contactDetails.address.map(l=><span key={l}>{l}</span>)}</a></span></li>
  </ul>
  <a className="contact-instagram" href={contactDetails.instagram.href} target="_blank" rel="noreferrer"><Instagram aria-hidden="true"/>{contactDetails.instagram.handle}<ArrowUpRight size={18} aria-hidden="true"/></a>
 </div></section>}


