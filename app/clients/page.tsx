import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ClientWall, Eyebrow, Reveal } from '@/components/site'

export const metadata: Metadata = { title: 'Our Esteemed Clients — Thoughtful Tokens™' }

export default function Clients() {
 return (
  <>
   <section className="inner-hero">
    <Eyebrow>THOUGHTFUL TOKENS™ / OUR ESTEEMED CLIENTS</Eyebrow>
    <h1>In good<br /><em>company.</em></h1>
    <p>A selection of brands, teams and people we’ve had the privilege of creating thoughtful gifts for.</p>
   </section>

   <section className="clients-section section-pad">
    <Reveal className="clients-intro">
     <Eyebrow>TRUSTED BY</Eyebrow>
     <p>From corporate teams and conferences to celebrations and launches, every partnership is a story of gifting done with care.</p>
    </Reveal>
    <ClientWall />
   </section>

   <section className="closing compact">
    <Eyebrow>YOUR BRAND, NEXT</Eyebrow>
    <h2>Let’s create something<br /><em>worth remembering.</em></h2>
    <Link className="button-dark" href="/contact">Start a conversation <ArrowRight size={16} /></Link>
   </section>
  </>
 )
}
