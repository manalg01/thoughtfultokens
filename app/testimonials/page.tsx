import type { Metadata } from 'next'
import { Eyebrow, TestimonialList } from '@/components/site'
import { ShareExperienceForm } from '@/components/share-form'
import { getFeedback } from '@/lib/feedback'

export const metadata: Metadata = { title: 'Testimonials — Thoughtful Tokens™' }

// Built on every visit, so feedback posted in the box below shows straight away.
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

   <section className="testimonials-section section-pad" id="wall">
    <TestimonialList fresh={fresh} />
   </section>

   <section className="closing compact" id="share">
    <Eyebrow>GIFTED WITH US?</Eyebrow>
    <h2>We’d love to hear<br /><em>from you.</em></h2>
    <div className="form-wrap testimonial-share"><ShareExperienceForm /></div>
   </section>
  </>
 )
}
