// Stops the page scrolling behind full-screen layers (search, photo viewer).
// Counted, so layers that open and close in overlapping order (search fading out as a photo opens) never leave the page stuck.
let locks = 0
let saved = ''

export function lockScroll() {
 if (locks++ === 0) { saved = document.body.style.overflow; document.body.style.overflow = 'hidden' }
 let released = false
 return () => {
  if (released) return
  released = true
  if (--locks === 0) document.body.style.overflow = saved
 }
}
