import fs from 'node:fs'
import path from 'node:path'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { Eyebrow, WashingLineGallery } from '@/components/site'
import { images } from '@/lib/data'

const IMAGE_FILE = /\.(jpe?g|png|webp|avif)$/i

// The leading number only sets the order and is dropped from the caption.
// "02 - Diary, Pen and Mug Set.jpg" -> "Diary, Pen and Mug Set" (names with capitals are shown exactly as written).
// "02-brass-desk-clock.jpg" -> "Brass Desk Clock". Files named only with numbers become "Piece 01".
function captionFrom(file: string, i: number) {
 const name = file.replace(IMAGE_FILE, '').replace(/^\d+(?:[\s._-]+|$)/, '').trim()
 if (/[A-Z]/.test(name)) return name
 const words = name.replace(/[-_]+/g, ' ').trim()
 return words ? words.replace(/(^|\s)\S/g, ch => ch.toUpperCase()) : `Piece ${String(i + 1).padStart(2, '0')}`
}

// Photos are read from public/images/gallery/<slug>/, so adding a file is all it takes to show it.
function galleryFiles(slug: string) {
 const dir = path.join(process.cwd(), 'public', 'images', 'gallery', slug)
 try {
  return fs
   .readdirSync(dir)
   .filter(file => IMAGE_FILE.test(file))
   .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
 } catch {
  return []
 }
}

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
 const items = galleryFiles(category.slug).map((file, i) => {
  const title = captionFrom(file, i)
  return { src: `/images/gallery/${category.slug}/${encodeURIComponent(file)}`, alt: `${title} — ${category.title}`, title, subtitle: category.title }
 })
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

   <WashingLineGallery items={items} label={`${category.title} gallery`} emptySubtitle={category.title} />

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
