import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Eyebrow, TestimonialList } from '@/components/site'

export const metadata: Metadata = { title: 'Testimonials — Thoughtful Tokens™' }

export default function Testimonials() {
 return (
  <>
   <section className="inner-hero">
    <Eyebrow>THOUGHTFUL TOKENS™ / TESTIMONIALS</Eyebrow>
    <h1>Kind<br /><em>words.</em></h1>
    <p>Notes from the people we’ve had the pleasure of gifting with.</p>
   </section>

   <section className="testimonials-section section-pad">
    <TestimonialList />
   </section>

   <section className="closing compact">
    <Eyebrow>GIFTED WITH US?</Eyebrow>
    <h2>We’d love to hear<br /><em>your story.</em></h2>
    <Link className="button-dark" href="/contact">Share your experience <ArrowRight size={16} /></Link>
   </section>
  </>
 )
}
