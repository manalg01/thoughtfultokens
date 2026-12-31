'use client'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { Eyebrow } from '@/components/site'

const ERRORS: Record<string, string> = {
 'not-connected': 'Sharing isn’t switched on yet. Please try again soon.',
 'too-many': 'Thank you! You’ve shared a lot already. Please try again in an hour.',
 missing: 'Please add your name and a few words.'
}

// A simple feedback box on the Testimonials page. Posts are emailed to Thoughtful Tokens and appear once approved.
export function ShareExperienceForm() {
 const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')
 const [error, setError] = useState('')
 // The experience box starts just tall enough for its hint text and grows as the person types.
 const box = useRef<HTMLTextAreaElement>(null)
 function fit() {
  const t = box.current
  if (!t) return
  const typed = t.value
  if (!typed) t.value = t.placeholder
  t.style.height = 'auto'
  t.style.height = `${t.scrollHeight}px`
  t.value = typed
 }
 useEffect(() => {
  fit()
  window.addEventListener('resize', fit)
  return () => window.removeEventListener('resize', fit)
 }, [state])
 async function submit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault()
  const f = new FormData(e.currentTarget)
  const name = String(f.get('name') || '').trim()
  const feedback = String(f.get('feedback') || '').trim()
  if (!name || feedback.length < 3) { setError(ERRORS.missing); return }
  setError('')
  setState('sending')
  try {
   const res = await fetch('/api/feedback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, location: String(f.get('location') || '').trim(), feedback, website: f.get('website') || '' })
   })
   if (res.ok) { setState('sent'); return }
   const data = await res.json().catch(() => ({}))
   setError(ERRORS[data.error] || 'Something went wrong. Please try again.')
  } catch {
   setError('Something went wrong. Please check your connection and try again.')
  }
  setState('idle')
 }
 if (state === 'sent') return (
  <div className="feedback-done" role="status">
   <Check size={28} strokeWidth={1.4} aria-hidden="true" />
   <h2>Thank you!</h2>
   <p>Your words have reached us. They’ll appear on this page as soon as we’ve had a look.</p>
  </div>
 )
 return (
  <form onSubmit={submit} className="feedback-box">
   <Eyebrow>A FEW WORDS FROM YOU</Eyebrow>
   <div className="form-grid">
    <label className="form-full">Your name *<input name="name" required maxLength={60} autoComplete="name" placeholder="Your name" /></label>
    <label className="form-full">Your location<input name="location" maxLength={40} autoComplete="address-level2" placeholder="e.g. Jaipur" /></label>
    <label className="form-full">Your experience *<textarea ref={box} name="feedback" rows={1} onInput={fit} required minLength={3} maxLength={1000} placeholder="Tell us what you unwrapped and the feeling that hit first." /></label>
    <input className="feedback-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
   </div>
   <button className="button-dark" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sharing…' : 'Share my experience'} <ArrowRight size={16} /></button>
   {error && <p className="form-note feedback-error" role="alert">{error}</p>}
  </form>
 )
}
