import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Eyebrow, TestimonialList, TestimonialRibbon } from '@/components/site'

export const metadata: Metadata = { title: 'Testimonials — Thoughtful Tokens™' }

export default function Testimonials() {
 return (
  <>
   <section className="inner-hero">
    <Eyebrow>TESTIMONIALS</Eyebrow>
    <h1>Thoughts from<br /><em>the Heart</em></h1>
    <p>Stories and smiles shared by the people we’ve had the pleasure of gifting</p>
   </section>

   <TestimonialRibbon />

   <section className="testimonials-section section-pad">
    <TestimonialList />
   </section>

   <section className="closing compact">
    <Eyebrow>GIFTED WITH US?</Eyebrow>
    <h2>We’d love to hear<br /><em>from you.</em></h2>
    <Link className="button-dark" href="/testimonials/share">Share your experience <ArrowRight size={16} /></Link>
   </section>
  </>
 )
}
