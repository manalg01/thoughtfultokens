import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Eyebrow, TestimonialList } from '@/components/site'
import { getFeedback } from '@/lib/feedback'

export const metadata: Metadata = { title: 'Testimonials — Thoughtful Tokens™' }

// Built on every visit, so feedback posted on the share page shows straight away.
export const dynamic = 'force-dynamic'

export default async function Testimonials() {
 const fresh = await getFeedback()
 return (
  <>
   <section className="inner-hero">
    <Eyebrow>TESTIMONIALS</Eyebrow>
    <h1>Thoughts from<br /><em>the Heart</em></h1>
    <p>Stories and smiles shared by the people we’ve had the pleasure of gifting.</p>
   </section>

   <section className="testimonials-section section-pad">
    <TestimonialList fresh={fresh} />
   </section>

   <section className="closing compact">
    <Eyebrow>GIFTED WITH US?</Eyebrow>
    <h2>We’d love to hear<br /><em>from you.</em></h2>
    <Link className="button-dark" href="/testimonials/share">Share your experience <ArrowRight size={16} /></Link>
   </section>
  </>
 )
}
