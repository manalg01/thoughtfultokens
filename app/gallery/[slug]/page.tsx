import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { Eyebrow, WashingLineGallery } from '@/components/site'
import { images } from '@/lib/data'
import { galleryProducts } from '@/lib/products'

const findCategory = (slug: string) => images.categories.find(c => c.slug === slug)

export const dynamicParams = false
export function generateStaticParams() {
 return images.categories.map(c => ({ slug: c.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
 const category = findCategory(params.slug)
 return { title: category ? `${category.title} — Thoughtful Tokens™` : 'Gallery — Thoughtful Tokens™' }
}

export default function GalleryPage({ params }: { params: { slug: string } }) {
 const category = findCategory(params.slug)
 if (!category) notFound()
 const items = galleryProducts(category).map(p => ({ src: p.src, alt: p.alt, title: p.title, subtitle: p.category }))
 const words = category.title.split(' ')
 const last = words.pop()
 const others = images.categories.filter(c => c.slug !== category.slug)
 return (
  <>
   <section className="gallery-hero">
    <div className="gallery-hero__copy">
     <Eyebrow>GIFTING CATEGORIES / {category.n}</Eyebrow>
     <h1>{words.join(' ')} <em>{last}</em></h1>
    </div>
    <div className="gallery-hero__aside">
     <p>{category.desc}</p>
     <p className="gallery-hero__meta">
      <span>{items.length ? `${items.length} ${items.length === 1 ? 'piece' : 'pieces'}` : 'Gallery coming soon'}</span>
      <span>Drag the line · tap a piece to view</span>
     </p>
    </div>
   </section>

   <WashingLineGallery items={items} label={`${category.title} gallery`} emptySubtitle={category.title} oneLine={'oneLine' in category && category.oneLine} />

   <nav className="gallery-more" aria-label="Other gifting categories">
    <Eyebrow>MORE CATEGORIES</Eyebrow>
    <ul>
     {others.map(c => (
      <li key={c.slug}>
       <Link href={c.href}><span>{c.n}</span>{c.title}<ArrowUpRight size={16} /></Link>
      </li>
     ))}
    </ul>
   </nav>
  </>
 )
}
