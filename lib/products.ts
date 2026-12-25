// Server-only: reads the gallery photo folders. Every photo is a product, named by its file.
import crypto from 'node:crypto'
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

// A short fingerprint of the photo's bytes, added to its URL ("?v=1a2b3c4d"). Photos get renumbered and
// replaced under names that were used before; without this, browsers and the image cache keep showing the
// picture that used to have that name (one photo appearing twice, another missing).
function fingerprint(slug: string, file: string) {
 const bytes = fs.readFileSync(path.join(process.cwd(), 'public', 'images', 'gallery', slug, file))
 return crypto.createHash('md5').update(bytes).digest('hex').slice(0, 8)
}

// The file name as it goes in a URL. Commas and plus signs stay as they are: Next's static file server looks
// "Diary%2C Pen" up literally and answers 404, so "25 - Diary, Pen and Tumbler Set.jpg" never showed.
function fileUrlName(file: string) {
 return encodeURIComponent(file).replace(/%2C/gi, ',').replace(/%2B/gi, '+')
}

// One category's photos in gallery order. href opens that photo in its gallery (?photo= counts from 1).
export function galleryProducts(category: { slug: string, title: string }): Product[] {
 return galleryFiles(category.slug).map((file, i) => {
  const title = captionFrom(file, i)
  return {
   title,
   src: `/images/gallery/${category.slug}/${fileUrlName(file)}?v=${fingerprint(category.slug, file)}`,
   alt: `${title} — ${category.title}`,
   category: category.title,
   href: `/gallery/${category.slug}?photo=${i + 1}`,
  }
 })
}

export function allProducts(): Product[] {
 return images.categories.flatMap(galleryProducts)
}
