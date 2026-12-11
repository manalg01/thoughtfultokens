'use client'
import { useState } from 'react'
import { ArrowRight, Check, Star } from 'lucide-react'
import { Eyebrow } from '@/components/site'
import { images } from '@/lib/data'

const RATING_WORDS = ['', 'Not quite', 'Okay', 'Good', 'Lovely', 'Unforgettable']

// Testimonial submission form. Like the contact form, it only validates for now: no details are sent anywhere yet.
export function ShareExperienceForm() {
 const [rating, setRating] = useState(0)
 const [hover, setHover] = useState(0)
 const [sent, setSent] = useState(false)
 const shown = hover || rating
 function submit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault()
  const f = new FormData(e.currentTarget)
  if (!f.get('name') || !f.get('email') || !f.get('story')) return
  setSent(true)
 }
 return (
  <form onSubmit={submit}>
   <Eyebrow>A FEW WORDS FROM YOU</Eyebrow>
   <div className="form-grid">
    <label>Name *<input name="name" required autoComplete="name" placeholder="Your name" /></label>
    <label>Company or organisation<input name="company" autoComplete="organization" placeholder="If relevant" /></label>
    <label>Your role<input name="role" autoComplete="organization-title" placeholder="e.g. HR Lead" /></label>
    <label>Email *<input name="email" type="email" required autoComplete="email" placeholder="Never shown publicly" /></label>
    <label>What did we create for you?<select name="category" defaultValue=""><option value="" disabled>Select a category</option>{images.categories.map(c => <option key={c.slug}>{c.title}</option>)}<option>Something else</option></select></label>
    <label>Occasion or event<input name="occasion" placeholder="e.g. Diwali, a launch" /></label>
    <fieldset className="form-full rating" onMouseLeave={() => setHover(0)}>
     <legend>How was the experience?</legend>
     <div className="rating__stars">
      {[1, 2, 3, 4, 5].map(n => (
       <label key={n} className={n <= shown ? 'is-on' : ''} onMouseEnter={() => setHover(n)}>
        <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} />
        <Star size={24} strokeWidth={1.3} aria-hidden="true" />
        <span className="sr-only">{n} out of 5 — {RATING_WORDS[n]}</span>
       </label>
      ))}
      <span className="rating__word" aria-hidden="true">{RATING_WORDS[shown]}</span>
     </div>
    </fieldset>
    <label className="form-full">Your experience *<textarea name="story" rows={5} required placeholder="What did you gift, how was it received, and what made it feel special?" /></label>
    <label className="form-full form-check"><input type="checkbox" name="consent" /><span>You may feature my words, with my name and company, on the Thoughtful Tokens website.</span></label>
   </div>
   <button className="button-dark" type="submit">Share my experience <ArrowRight size={16} /></button>
   <p className="form-note">* Required. Demo form only — no details are sent yet.</p>
   {sent && <p className="success" role="status"><Check size={18} /> Thank you — your words mean a lot to us. (Demo form: connect an email service to receive these.)</p>}
  </form>
 )
}
