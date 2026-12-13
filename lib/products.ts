// Server-only: reads the gallery photo folders. Every photo is a product, named by its file.
import fs from 'node:fs'
import path from 'node:path'
import { images } from '@/lib/data'

const IMAGE_FILE = /\.(jpe?g|png|webp|avif)$/i

export type Product = { title: string, src: string, alt: string, category: string, href: string }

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

// One category's photos in gallery order. href opens that photo in its gallery (?photo= counts from 1).
export function galleryProducts(category: { slug: string, title: string }): Product[] {
 return galleryFiles(category.slug).map((file, i) => {
  const title = captionFrom(file, i)
  return {
   title,
   src: `/images/gallery/${category.slug}/${encodeURIComponent(file)}`,
   alt: `${title} — ${category.title}`,
   category: category.title,
   href: `/gallery/${category.slug}?photo=${i + 1}`,
  }
 })
}

export function allProducts(): Product[] {
 return images.categories.flatMap(galleryProducts)
}
