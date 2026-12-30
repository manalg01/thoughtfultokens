import type { Metadata } from 'next'
import Link from 'next/link'
import { Eyebrow } from '@/components/site'
import { ShareExperienceForm } from '@/components/share-form'

export const metadata: Metadata = { title: 'Share your experience — Thoughtful Tokens™' }

export default function ShareExperience() {
 return (
  <section className="contact-hero share-hero">
   <div>
    <Eyebrow>SHARE YOUR EXPERIENCE</Eyebrow>
    <h1>Tell us how<br />it <em>felt.</em></h1>
    <p>Every gift we make is meant for a moment. If ours made yours a little more special, we’d love to hear about it.</p>
    <div className="contact-direct">
     <span>YOUR WORDS, YOUR CHOICE</span>
     <p className="share-hero__note">Your words appear on our Testimonials page as soon as you share them.</p>
     <Link href="/testimonials">← Back to testimonials</Link>
    </div>
   </div>
   <div className="form-wrap"><ShareExperienceForm /></div>
  </section>
 )
}
