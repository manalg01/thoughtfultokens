import fs from 'node:fs'
import path from 'node:path'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { GalleryGrid } from '@/components/site'
import { images } from '@/lib/data'

const IMAGE_FILE = /\.(jpe?g|png|webp|avif)$/i

// Photos are read from public/images/gallery/<slug>/, so adding a file is all it takes to show it.
function galleryPhotos(slug: string) {
 const dir = path.join(process.cwd(), 'public', 'images', 'gallery', slug)
 try {
  return fs
   .readdirSync(dir)
   .filter(file => IMAGE_FILE.test(file))
   .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
   .map(file => `/images/gallery/${slug}/${encodeURIComponent(file)}`)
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
 const items = galleryPhotos(category.slug).map((src, i) => ({ src, alt: `${category.title} — piece ${i + 1}` }))
 return (
  <section className="gallery-page">
   <h1 className="sr-only">{category.title}</h1>
   <GalleryGrid items={items} label={`${category.title} gallery`} />
  </section>
 )
}
