'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { images } from '@/lib/data'
import { lockScroll } from '@/lib/scroll-lock'

type Product = { title: string, src: string, alt: string, category: string, href: string }

// Shown before anything is typed. Each one matches products in the galleries.
const SUGGESTIONS = ['Clock', 'Diary', 'Bottle', 'German Silver', 'Desk Calendar', 'Hamper', 'Tumbler', 'Personalised']

// Lowercase, no accents or punctuation, and British spelling ("customized" finds "Customised").
const normalise = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/iz/g, 'is').replace(/[^a-z0-9]+/g, ' ').trim()
// "mugs" -> "mug", "diaries" -> "diary", "boxes" -> "box", so plurals find singular names.
const singular = (w: string) => w.length <= 3 ? w : w.replace(/ies$/, 'y').replace(/(x|ss|sh|ch)es$/, '$1').replace(/s$/, '')

// Every typed word must start a word in the product's name or category. Name matches are listed first.
function searchProducts(products: Product[], query: string) {
 const terms = normalise(query).split(' ').filter(Boolean).map(singular)
 if (!terms.length) return []
 const hits = (words: string[], t: string) => words.some(w => w.startsWith(t))
 return products
  .map((p, order) => {
   const name = normalise(p.title).split(' '), all = name.concat(normalise(p.category).split(' '))
   return { p, order, ok: terms.every(t => hits(all, t)), score: terms.filter(t => hits(name, t)).length }
  })
  .filter(r => r.ok)
  .sort((a, b) => b.score - a.score || a.order - b.order)
  .map(r => r.p)
}

let cache: Promise<Product[]> | null = null
const loadProducts = () => (cache ??= fetch('/api/products').then(r => r.ok ? r.json() : Promise.reject(r.status)).catch(e => { cache = null; throw e }))

export function SiteSearch() {
 const [open, setOpen] = useState(false)
 const [mounted, setMounted] = useState(false)
 const button = useRef<HTMLButtonElement>(null)
 useEffect(() => setMounted(true), [])
 const close = useCallback(() => { setOpen(false); button.current?.focus() }, [])
 return <>
  <button ref={button} type="button" className="search-toggle" aria-label="Search products" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}><Search size={17} /></button>
  {mounted && createPortal(<AnimatePresence>{open && <SearchPanel onClose={close} />}</AnimatePresence>, document.body)}
 </>
}

function SearchPanel({ onClose }: { onClose: () => void }) {
 const reduceMotion = useReducedMotion()
 const [query, setQuery] = useState('')
 const [products, setProducts] = useState<Product[] | null>(null)
 const [failed, setFailed] = useState(false)
 const input = useRef<HTMLInputElement>(null)

 useEffect(() => {
  let live = true
  loadProducts().then(p => { if (live) setProducts(p) }, () => { if (live) setFailed(true) })
  input.current?.focus()
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
  document.addEventListener('keydown', onKey)
  const unlock = lockScroll()
  return () => { live = false; document.removeEventListener('keydown', onKey); unlock() }
 }, [onClose])

 const results = useMemo(() => products ? searchProducts(products, query) : [], [products, query])
 const typed = query.trim()

 return <motion.div className="search-panel" role="dialog" aria-modal="true" aria-label="Search products"
  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .2 }}>
  <div className="search-panel__inner">
   <motion.form className="search-panel__bar" role="search" onSubmit={e => e.preventDefault()}
    initial={reduceMotion ? false : { y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .3, ease: [.2, .7, .3, 1] }}>
    <Search size={20} aria-hidden="true" />
    <input ref={input} type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search gifts…" aria-label="Search products" autoComplete="off" enterKeyHint="search" />
    {query && <button type="button" className="search-panel__clear" onClick={() => { setQuery(''); input.current?.focus() }}>Clear</button>}
    <button type="button" className="search-panel__close" aria-label="Close search" onClick={onClose}><X size={20} /></button>
   </motion.form>

   <p className="search-panel__status" aria-live="polite">
    {failed ? 'Search couldn’t load. Please try again.'
     : !typed ? ''
     : !products ? 'Searching…'
     : results.length ? `${results.length} ${results.length === 1 ? 'product' : 'products'} for “${typed}”`
     : ''}
   </p>

   {!typed && <div className="search-panel__start">
    <div>
     <p className="eyebrow">Popular searches</p>
     <ul className="search-chips">{SUGGESTIONS.map(s => <li key={s}><button type="button" onClick={() => { setQuery(s); input.current?.focus() }}>{s}</button></li>)}</ul>
    </div>
    <div>
     <p className="eyebrow">Browse by category</p>
     <ul className="search-categories">{images.categories.map(c => <li key={c.slug}><Link href={c.href} onClick={onClose}>{c.title}<ArrowUpRight size={15} /></Link></li>)}</ul>
    </div>
   </div>}

   {typed && products && !results.length && <div className="search-panel__empty">
    <p>Nothing matches “{typed}” yet.</p>
    <span>Try another word, or tell us what you have in mind — we make custom gifts too.</span>
    <Link href="/start-a-conversation" onClick={onClose}>Start a conversation <ArrowUpRight size={15} /></Link>
   </div>}

   {results.length > 0 && <ul className="search-results">{results.map(p => <li key={p.src}>
    <Link href={p.href} onClick={onClose}>
     <span className="search-results__img"><Image src={p.src} alt={p.alt} fill sizes="(max-width: 700px) 45vw, 240px" style={{ objectFit: 'cover' }} /></span>
     <h3>{p.title}</h3>
     <p>{p.category}</p>
    </Link>
   </li>)}</ul>}
  </div>
 </motion.div>
}
