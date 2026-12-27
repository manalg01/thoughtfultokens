import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ClientWall, Eyebrow, Reveal, ScrollRevealText } from '@/components/site'
import { otherClients } from '@/lib/data'

export const metadata: Metadata = { title: 'Our Esteemed Clients — Thoughtful Tokens™' }

export default function Clients() {
 return (
  <>
   <section className="inner-hero">
    <Eyebrow>OUR ESTEEMED CLIENTS</Eyebrow>
    <h1>Built on Trust.<br /><em>Connected by Thoughtfulness.</em></h1>
    <p>Brands we’ve had the pleasure of creating thoughtful gifts for.</p>
   </section>

   <section className="clients-section section-pad">
    <ClientWall />
    <Reveal className="clients-others">
     <Eyebrow>OTHER CLIENTS</Eyebrow>
     <ol>{otherClients.map(name => <li key={name}>{name}</li>)}</ol>
    </Reveal>
    <div className="clients-closing">
     <ScrollRevealText text="Beyond the brands, we deeply value the individuals who have placed their trust in us. Every association is special, and every individual connection adds a meaningful chapter to our journey." />
    </div>
   </section>

   <section className="closing compact">
    <Eyebrow>YOUR BRAND, NEXT</Eyebrow>
    <h2>Let’s create something<br /><em>worth remembering.</em></h2>
    <Link className="button-dark" href="/start-a-conversation">Start a conversation <ArrowRight size={16} /></Link>
   </section>
  </>
 )
}
