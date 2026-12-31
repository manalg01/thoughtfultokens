'use client'
import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { Eyebrow } from '@/components/site'
import { images } from '@/lib/data'
import { openWhatsapp, whatsappLink, whatsappMessage } from '@/lib/whatsapp'
const LABELS:[string,string][]=[['name','Name'],['company','Company'],['email','Email'],['phone','Contact number'],['location','Location'],['type','Category'],['quantity','Quantity'],['budget','Budget'],['occasion','Occasion'],['message','Details']]

// Sends the enquiry two ways: an email to Thoughtful Tokens (app/api/enquiry) and a WhatsApp chat
// that opens on the visitor's phone with everything already typed.
export default function StartAConversation(){
 const [sent,setSent]=useState(false)
 const [sending,setSending]=useState(false)
 const [error,setError]=useState('')
 const [waLink,setWaLink]=useState('')
 const [emailed,setEmailed]=useState(false)
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault()
  const f=new FormData(e.currentTarget)
  const v=Object.fromEntries(LABELS.map(([k])=>[k,String(f.get(k)||'').trim()]))
  if(!v.name||!v.phone)return
  if(!/^\+?[\d\s()-]{7,20}$/.test(v.phone)){setError('Please enter a valid contact number.');return}
  setError('')
  const link=whatsappLink(whatsappMessage('Hi Thoughtful Tokens! I’d like to start a conversation about gifting.',LABELS.map(([k,label])=>[label,v[k]])))
  setWaLink(link)
  openWhatsapp(link)
  setSending(true)
  let ok=false
  try{ok=(await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...v,website:f.get('website')||''})})).ok}catch{}
  setEmailed(ok)
  setSending(false)
  setSent(true)
 }
 return <><section className="contact-hero"><div><h1>Create Something <em>Thoughtful</em></h1><p>Tell us a little about your gifting requirements. We’ll help you find the perfect gifts for your special moments.</p><div className="contact-direct"><span>OR REACH US DIRECTLY</span><a href="mailto:thoughtfultokenspvt@gmail.com">thoughtfultokenspvt@gmail.com</a><a href="https://www.instagram.com/thoughtfultokenspvt.ltd/" target="_blank" rel="noreferrer">Instagram ↗</a></div></div><div className="form-wrap"><form onSubmit={submit}><Eyebrow>A FEW DETAILS TO GET US STARTED</Eyebrow><div className="form-grid"><label>Name *<input name="name" required autoComplete="name" placeholder="Your name"/></label><label>Company<input name="company" autoComplete="organization" placeholder="Enter company name (if applicable)"/></label><label>Email<input name="email" type="email" autoComplete="email" placeholder="you@company.com"/></label><label>Contact Number *<input name="phone" type="tel" required autoComplete="tel" placeholder="+91"/></label><label>Location<input name="location" autoComplete="address-level2" placeholder="e.g. Jaipur"/></label><label>Category of gifting<select name="type" defaultValue=""><option value="" disabled>Select an option</option>{images.categories.map(c=><option key={c.slug}>{c.title}</option>)}</select></label><label>Approximate quantity<input name="quantity" placeholder="e.g. 50"/></label><label>Budget range<select name="budget" defaultValue=""><option value="" disabled>Select a range</option>{['Under ₹500 per gift','₹500–₹1,000 per gift','₹1,000–₹2,500 per gift','₹2,500–₹5,000 per gift','₹5,000+ per gift','Let’s discuss'].map(x=><option key={x}>{x}</option>)}</select></label><label className="form-full">Occasion or event<input name="occasion" placeholder="e.g. Employee Gifting, Conference, Birthday"/></label><label className="form-full">A little more about what you have in mind<textarea name="message" rows={4} placeholder="Tell us about your personalisation preferences, theme or any specific requirements."/></label></div><input className="feedback-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/><button className="button-dark form-submit" type="submit" disabled={sending}>{sending?'Sending…':<>Submit Enquiry <ArrowRight size={18}/></>}</button>{error&&<p className="form-note feedback-error" role="alert">{error}</p>}<p className="form-note form-note--closing">We look forward to creating something meaningful with you!</p>{sent&&<div className="enquiry-sent" role="status"><p className="enquiry-sent__title"><Check size={18}/> {emailed?'Thank you! Your enquiry has been sent to us on email.':'Thank you! One last step:'}</p><p>{emailed?'Please send it on WhatsApp too, so we can get back to you faster.':'Please send your enquiry on WhatsApp so it reaches us.'}</p><a className="enquiry-sent__wa" href={waLink} target="_blank" rel="noreferrer">Send on WhatsApp</a></div>}</form></div></section></>}


