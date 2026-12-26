'use client'
import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, Gift, HeartHandshake, Instagram, Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import { Eyebrow } from '@/components/site'
import { contactDetails } from '@/lib/data'
export default function Contact(){const [sent,setSent]=useState(false);function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const f=new FormData(e.currentTarget);if(!f.get('name')||!f.get('email'))return;setSent(true)}return <><section className="contact-hero"><div className="contact-intro"><Eyebrow>CONTACT</Eyebrow>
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
 </div><div className="form-wrap"><form onSubmit={submit}><Eyebrow>A FEW DETAILS TO GET US STARTED</Eyebrow><div className="form-grid"><label>Name *<input name="name" required autoComplete="name" placeholder="Your name"/></label><label>Company<input name="company" autoComplete="organization" placeholder="Your company"/></label><label>Email *<input name="email" type="email" required autoComplete="email" placeholder="you@company.com"/></label><label>Phone<input name="phone" type="tel" autoComplete="tel" placeholder="+91"/></label><label>Category of gifting<select name="type" defaultValue=""><option value="" disabled>Select an option</option>{['Corporate Gifting','Mementos','Tournament Trophies','Kids and Teens Gifts','Occasion Gifts','Customized Gifts'].map(x=><option key={x}>{x}</option>)}</select></label><label>Approximate quantity<input name="quantity" placeholder="e.g. 50"/></label><label>Budget range<select name="budget" defaultValue=""><option value="" disabled>Select a range</option>{['Under ₹1,000 per gift','₹1,000–₹2,500 per gift','₹2,500–₹5,000 per gift','₹5,000+ per gift','Let’s discuss'].map(x=><option key={x}>{x}</option>)}</select></label><label>Occasion or event<input name="occasion" placeholder="What are we celebrating?"/></label><label className="form-full">A little more about what you have in mind<textarea name="message" rows={4} placeholder="Tell us about the people, the moment, or any ideas you have…"/></label></div><button className="button-dark" type="submit">Send enquiry <ArrowRight size={16}/></button><p className="form-note">* Required. Demo form only — no details are sent yet.</p>{sent&&<p className="success" role="status"><Check size={18}/> Thanks — your enquiry is validated in this demo. Connect an email service to receive submissions.</p>}</form></div></section></>}


