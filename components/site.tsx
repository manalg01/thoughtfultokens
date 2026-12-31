'use client'
import Link from 'next/link'
import Image from 'next/image'
import { Suspense, useCallback, useEffect, useId, useRef, useState } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Image as ImageIcon, Menu, X } from 'lucide-react'
import { nav, images, visualJournalItems, clients, testimonials, contactDetails, type NavItem, type Testimonial } from '@/lib/data'
import { SiteSearch } from '@/components/search'
import { lockScroll } from '@/lib/scroll-lock'
import { openWhatsapp, whatsappLink, whatsappMessage } from '@/lib/whatsapp'

export function Header() {
 const [scrolled,setScrolled]=useState(false), [open,setOpen]=useState(false)
 useEffect(()=>{const f=()=>setScrolled(window.scrollY>32);window.addEventListener('scroll',f,{passive:true});return()=>window.removeEventListener('scroll',f)},[])
 const headerNav=nav
 return <header className={`site-header ${scrolled?'is-scrolled':''}`}><div className="nav-wrap">
  <Link className="wordmark" href="/" aria-label="Thoughtful Tokens home"><Image className="brand-mark" src="/images/logo-monogram.png" alt="" width={64} height={52} priority/><Image className="brand-wordmark" src="/images/logo-wordmark.png" alt="" width={138} height={21} priority/></Link>
  <nav className="desktop-nav" aria-label="Main navigation">{headerNav.map(x=>x.children?<NavDropdown key={x.label} item={x}/>:<Link key={x.label} href={x.href}>{x.label}</Link>)}</nav>
  <div className="nav-actions"><SiteSearch/><Link className="nav-cta" href="/start-a-conversation">Let’s start a conversation <ArrowUpRight size={15}/></Link></div>
  <button className="menu-toggle" aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
 </div><AnimatePresence>{open&&<motion.nav className="mobile-nav" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} aria-label="Mobile navigation">{headerNav.map((x,i)=><motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:i*.04}} key={x.label}>{x.children?<MobileNavGroup item={x} onNavigate={()=>setOpen(false)}/>:<Link href={x.href} onClick={()=>setOpen(false)}>{x.label}<ArrowUpRight size={17}/></Link>}</motion.div>)}<Link className="mobile-cta" href="/start-a-conversation" onClick={()=>setOpen(false)}>Let’s start a conversation <ArrowRight size={16}/></Link></motion.nav>}</AnimatePresence></header>
}
// Desktop dropdown: opens on hover or keyboard focus, closes on mouse-out, Escape or picking a link.
function NavDropdown({item}:{item:NavItem}){
 const [open,setOpen]=useState(false)
 const closeTimer=useRef<number|undefined>(undefined)
 const panelId=`nav-${useId().replace(/:/g,'')}`
 const show=()=>{window.clearTimeout(closeTimer.current);setOpen(true)}
 const hide=()=>{window.clearTimeout(closeTimer.current);closeTimer.current=window.setTimeout(()=>setOpen(false),140)}
 useEffect(()=>()=>window.clearTimeout(closeTimer.current),[])
 return <div className={`nav-dropdown${open?' is-open':''}`} onMouseEnter={show} onMouseLeave={hide} onFocus={show}
  onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node|null))setOpen(false)}}
  onKeyDown={e=>{if(e.key==='Escape'&&open){setOpen(false);e.currentTarget.querySelector<HTMLElement>('.nav-dropdown__trigger')?.focus()}}}>
  <Link href={item.href} className="nav-dropdown__trigger" aria-expanded={open} aria-controls={panelId}>{item.label}<ChevronDown size={11} aria-hidden="true"/></Link>
  <AnimatePresence>{open&&<motion.div id={panelId} className="nav-dropdown__panel" initial={{opacity:0,y:-6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.18,ease:[.2,.7,.3,1]}}>
   <div className="nav-dropdown__menu">{item.children?.map(c=><Link key={c.label} href={c.href} onClick={()=>setOpen(false)}>{c.label}</Link>)}</div>
  </motion.div>}</AnimatePresence>
 </div>
}

// Mobile menu group: the label goes to the section; the chevron expands the sub-links.
function MobileNavGroup({item,onNavigate}:{item:NavItem,onNavigate:()=>void}){
 const [open,setOpen]=useState(false)
 const subId=`mnav-${useId().replace(/:/g,'')}`
 return <>
  <div className="mobile-nav__group">
   <Link href={item.href} onClick={onNavigate}>{item.label}</Link>
   <button type="button" className={open?'is-open':''} aria-expanded={open} aria-controls={subId} aria-label={`${open?'Hide':'Show'} ${item.label} links`} onClick={()=>setOpen(o=>!o)}><ChevronDown size={20}/></button>
  </div>
  <AnimatePresence initial={false}>{open&&<motion.div id={subId} className="mobile-nav__sub" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.25}}>
   {item.children?.map(c=><Link key={c.label} href={c.href} onClick={onNavigate}>{c.label}</Link>)}
  </motion.div>}</AnimatePresence>
 </>
}

export function Footer(){return <footer className="footer"><div className="footer-main"><div><Link className="wordmark footer-mark" href="/" aria-label="Thoughtful Tokens home"><Image className="brand-mark" src="/images/logo-monogram-footer.png" alt="" width={78} height={64}/><Image className="brand-wordmark" src="/images/logo-wordmark-footer.png" alt="" width={177} height={27}/></Link><p>Making gifts meaningful & useful.<br/>Har tohfe mein ek ehsaas chupa hota hai.</p></div><div className="footer-links"><div><small>EXPLORE</small>{nav.map(x=><Link key={x.href} href={x.href}>{x.label}</Link>)}</div><div><small>SAY HELLO</small><a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>{contactDetails.phones.map(p=><a key={p.href} href={p.href}>{p.label}</a>)}<a className="footer-address" href={contactDetails.mapHref} target="_blank" rel="noreferrer">{contactDetails.address.map(l=><span key={l}>{l}</span>)}</a><a href={contactDetails.instagram.href} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13}/></a></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Thoughtful Tokens™</span><span>Made with thought, in India.</span><Link href="#top">Back to top ↑</Link></div></footer>}
export function Photo({
 src,
 alt,
 className = '',
 priority = false,
}: {
 src: string
 alt: string
 className?: string
 priority?: boolean
}) {
 return (
  <div className={`photo ${className}`}>
   <Image
    src={src}
    alt={alt}
    fill
    sizes="(max-width: 768px) 100vw, 60vw"
    priority={priority}
    loading={priority ? 'eager' : 'lazy'}
   />
  </div>
 )
}

export function Reveal({
 children,
 className = '',
 delay = 0,
}: {
 children: React.ReactNode
 className?: string
 delay?: number
}) {
 const reduceMotion = useReducedMotion()

 return (
  <motion.div
   className={className}
   initial={reduceMotion ? false : { opacity: 0, y: 16 }}
   whileInView={{ opacity: 1, y: 0 }}
   viewport={{
    once: true,
    amount: 0,
    margin: '0px 0px 100px 0px',
   }}
   transition={{
    duration: reduceMotion ? 0.01 : 0.4,
    delay,
    ease: [0.22, 1, 0.36, 1],
   }}
  >
   {children}
  </motion.div>
 )
}
export function ArrowLink({href,children}:{href:string,children:React.ReactNode}){return <Link className="text-link" href={href}>{children}<span><ArrowUpRight size={17}/></span></Link>}
export function Eyebrow({children}:{children:React.ReactNode}){return <p className="eyebrow">{children}</p>}
export function SectionTitle({eyebrow,title,copy}:{eyebrow:string,title:string,copy?:string}){return <div className="section-title"><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2>{copy&&<p>{copy}</p>}</div>}
const HERO_SLIDE_INTERVAL=2500
// Deck pose for a card `depth` places behind the front (0 = front). When the deck advances, the next
// card swings forward from its tilted spot while the old front card slips out to the left from behind
// it and tucks back into the rear of the deck.
const HERO_DECK=[{x:0,y:0,rotate:0,scale:1},{x:3,y:.6,rotate:3,scale:.985},{x:5.8,y:1.2,rotate:6,scale:.97},{x:8.4,y:1.8,rotate:9,scale:.955}]
function heroCardPose(depth:number,count:number){
 const back=HERO_DECK[HERO_DECK.length-1]
 if(depth===count-1)return {zIndex:0,leaving:true,animate:{x:['0%','-15%',`${back.x}%`],y:['0%','1%',`${back.y}%`],rotate:[0,-7,back.rotate],scale:[1,.96,back.scale],opacity:[1,1,0]}}
 const p=HERO_DECK[Math.min(depth,HERO_DECK.length-1)]
 return {zIndex:count-depth,leaving:false,animate:{x:`${p.x}%`,y:`${p.y}%`,rotate:p.rotate,scale:p.scale,opacity:depth<HERO_DECK.length?1:0}}
}
export function Hero(){
 const reduceMotion=useReducedMotion()
 const [active,setActive]=useState(0)
 const count=images.heroStack.length
 useEffect(()=>{if(reduceMotion)return;const timer=window.setInterval(()=>setActive(i=>(i+1)%count),HERO_SLIDE_INTERVAL);return()=>window.clearInterval(timer)},[reduceMotion,count])
 const current=images.heroStack[active]
 return <section className="hero hero-editorial" id="top"><div className="hero-editorial__inner">
  <div className="hero-side hero-side--left"><div className="hero-side__inner"><h2 className="hero-side__title"><span>THOUGHTFUL</span><span>GIFTING.</span></h2><p className="hero-side__desc"><span>Your Gifts, Our Thoughts</span></p></div></div>
  <div className="hero-stack" aria-label="A changing collection of Thoughtful Tokens gift imagery">
   {images.heroStack.map((img,i)=>{const depth=(i-active+count)%count,pose=heroCardPose(depth,count)
    return <motion.div key={img.src} className="hero-stack__card" aria-hidden={depth!==0} style={{zIndex:pose.zIndex}} initial={false} animate={pose.animate} transition={reduceMotion?{duration:0}:pose.leaving?{duration:1.1,times:[0,.45,1],ease:[.4,0,.2,1]}:{duration:1,ease:[.4,0,.2,1]}}>
     {img.fit==='contain'&&<Image src={img.src} alt="" fill className="hero-stack__backdrop" sizes="(max-width: 700px) 38vw, 16vw" />}
     <Image src={img.src} alt={depth===0?img.alt:''} fill priority={i===0} className={img.fit==='contain'?'hero-stack__contain':undefined} sizes="(max-width: 700px) 76vw, (max-width: 1100px) 38vw, 32vw" />
    </motion.div>})}
   <AnimatePresence initial={false}><motion.span key={current.label} className="hero-stack__caption" initial={reduceMotion?false:{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.6,ease:[.4,0,.2,1]}}>{current.label}</motion.span></AnimatePresence>
  </div>
  <div className="hero-side hero-side--right"><h1><span>CURATE.</span><span>PERSONALIZE.</span><span>CELEBRATE.</span></h1></div>
  <div className="hero-editorial__foot"><span>THOUGHTFUL TOKENS™</span><ScrollRevealText className="hero-foot__tagline" text="MADE WITH MEANING. MADE TO BE USED. MADE TO BE REMEMBERED." from="#aeaba3" to="#111111" offset={['start 0.98','start 0.6']}/><a href="#about">Scroll to discover <ArrowDown size={13}/></a></div>
 </div></section>
}

export function CategoryGallery(){return <div className="category-grid">{images.categories.map((x,i)=><Link href={x.href} className={`category-item category-${i+1}`} key={x.n}><Photo src={x.src} alt={x.alt}/><div className="category-meta"><span>{x.n}</span><h3>{x.title}</h3><ArrowUpRight size={18}/></div><p className="category-description">{x.desc}</p></Link>)}</div>}
export function CollectionGrid({limit}:{limit?:number}){return <div className="collection-grid">{images.collections.slice(0,limit).map((x,i)=><Link href={`/collections/${x.slug}`} className={`collection-item collection-${i+1}`} key={x.slug}><Photo src={x.src} alt={x.title}/><div className="collection-meta"><div><h3>{x.title}</h3><p>{x.desc}</p></div><span className="round-arrow"><ArrowUpRight size={17}/></span></div></Link>)}</div>}
export function JournalGrid(){
 const stageRef=useRef<HTMLDivElement>(null)
 const inView=useInView(stageRef,{once:true,amount:.08})
 const reduceMotion=useReducedMotion()
 const [bounds,setBounds]=useState({width:0,height:0})
 useEffect(()=>{
  const stage=stageRef.current
  if(!stage)return
  const observer=new ResizeObserver(([entry])=>setBounds({width:entry.contentRect.width,height:entry.contentRect.height}))
  observer.observe(stage)
  return()=>observer.disconnect()
 },[])
 return <div className="journal-orbit" ref={stageRef} role="region" aria-label="Thoughtful Tokens visual journal">
  <div className="journal-orbit__field" aria-hidden="true"/>
  <div className="journal-orbit__center-wrap"><motion.div className="journal-orbit__center" initial={{opacity:0,y:16}} animate={inView?{opacity:1,y:0}:{opacity:0,y:16}} transition={{duration:.8,ease:[.22,1,.36,1]}}>
   <span className="journal-orbit__brand">THOUGHTFUL TOKENS™</span>
   <h2>Visual Journal</h2>
   <p>A collection of thoughtful details, meaningful moments and gifts worth remembering.</p>
   <a href="https://www.instagram.com/thoughtfultokenspvt.ltd/" target="_blank" rel="noreferrer">Visit our Instagram <ArrowUpRight size={14}/></a>
  </motion.div></div>
  {visualJournalItems.map((item,index)=>{
   const radiusX=Math.max(0,bounds.width*(item.orbitX+(bounds.width<640?.14:0)))
   const radiusY=Math.max(0,bounds.height*item.orbitY)
   const angle=(deg:number)=>((item.startAngle+deg)*Math.PI)/180
   const frames=Array.from({length:73},(_,step)=>step*5)
   const x=frames.map(deg=>Math.cos(angle(deg))*radiusX)
   const y=frames.map(deg=>Math.sin(angle(deg))*radiusY)
   const depth=frames.map(deg=>.93+((Math.sin(angle(deg))+1)/2)*.08)
   const visibility=frames.map(deg=>.82+((Math.sin(angle(deg))+1)/2)*.18)
   const initialX=x[0]??0,initialY=y[0]??0
   return <motion.div className="journal-orbit__traveler" key={`${item.label}-${index}`} initial={reduceMotion?false:{opacity:0,x:initialX,y:initialY,scale:.88}} animate={reduceMotion?{opacity:1,x:initialX,y:initialY,scale:.97}:{opacity:inView?visibility:0,x:inView?x:initialX,y:inView?y:initialY,scale:inView?depth:.88}} transition={{opacity:{duration:.7,delay:item.delay},scale:reduceMotion?{duration:.3}:{duration:item.duration,ease:'linear',repeat:Infinity,delay:item.delay},x:{duration:item.duration,ease:'linear',repeat:reduceMotion?0:Infinity,delay:item.delay},y:{duration:item.duration,ease:'linear',repeat:reduceMotion?0:Infinity,delay:item.delay}}} style={{left:'50%',top:'50%',zIndex:Math.round(Math.sin(angle(0))*2+3)}}>
    <motion.a className="journal-orbit__image" href="https://www.instagram.com/thoughtfultokenspvt.ltd/" target="_blank" rel="noreferrer" aria-label={`${item.label} — view Thoughtful Tokens on Instagram`} whileHover={reduceMotion?{scale:1.05}:{scale:1.07}} transition={{duration:.3,ease:[.22,1,.36,1]}} style={{width:`min(${item.width}px, var(--journal-image-max))`,height:`min(${item.height}px, var(--journal-image-max-height))`,rotate:`${item.rotation}deg`}}>
     <Image src={item.src} alt={item.alt} fill sizes="(max-width: 640px) 116px, (max-width: 1100px) 160px, 200px" style={{objectFit:'cover',objectPosition:item.objectPosition}}/>
     <span>{item.label}</span>
    </motion.a>
   </motion.div>
  })}
 </div>
}

const CATEGORY_INTERVAL=5000
export function CategoryIndex(){
 const categories=images.categories
 const [active,setActive]=useState(0)
 const [paused,setPaused]=useState(false)
 const reduceMotion=useReducedMotion()
 const ref=useRef<HTMLDivElement>(null)
 const inView=useInView(ref,{amount:.35})
 const auto=!reduceMotion&&!paused&&inView
 useEffect(()=>{if(!auto)return;const timer=window.setTimeout(()=>setActive(i=>(i+1)%categories.length),CATEGORY_INTERVAL);return()=>window.clearTimeout(timer)},[auto,active,categories.length])
 const current=categories[active]
 const select=(i:number)=>{setActive(i);setPaused(true)}
 return <div className={`category-index${auto?' is-auto':''}`} ref={ref} onMouseLeave={()=>setPaused(false)}>
  <div className="category-index__preview">
   <span className="category-index__frame" aria-hidden="true"/>
   <div className="category-index__media">
    <AnimatePresence initial={false}>
     <motion.div key={current.n} className="category-index__image" initial={reduceMotion?false:{clipPath:'inset(0% 0% 100% 0%)',zIndex:2}} animate={{clipPath:'inset(0% 0% 0% 0%)',zIndex:2}} exit={{zIndex:1,transition:{duration:1.1}}} transition={{duration:1,ease:[.65,0,.35,1]}}>
      <motion.div className="category-index__zoom" initial={reduceMotion?false:{scale:1.14}} animate={{scale:1}} transition={{duration:1.6,ease:[.2,.7,.3,1]}}>
       {current.fit==='contain'&&<Image src={current.src} alt="" fill className="category-index__backdrop" sizes="(max-width: 700px) 45vw, 20vw"/>}
       <Image src={current.src} alt={current.alt} fill className={current.fit==='contain'?'category-index__contain':undefined} sizes="(max-width: 700px) 90vw, 40vw"/>
      </motion.div>
     </motion.div>
    </AnimatePresence>
    <div className="category-index__caption"><span>{current.n} / {String(categories.length).padStart(2,'0')}</span><span>{current.title}</span></div>
   </div>
  </div>
  <div className="category-index__list">
   <p className="category-index__label">Explore our six distinctive categories</p>
   <ol>{categories.map((c,i)=><li key={c.n} className={i===active?'is-active':''}>
    <Link href={c.href} className="category-row" onMouseEnter={()=>select(i)} onFocus={()=>select(i)}>
     <span className="category-row__thumb"><Image src={c.src} alt="" fill sizes="90vw"/></span>
     <span className="category-row__n">{c.n}</span>
     <span className="category-row__body"><h3>{c.title}</h3><span className="category-row__desc"><span><p>{c.desc}</p></span></span></span>
     <span className="category-row__arrow"><ArrowUpRight size={18}/></span>
     <span className="category-row__progress" aria-hidden="true"/>
    </Link>
   </li>)}</ol>
  </div>
 </div>
}

// Text that darkens letter by letter as it scrolls up through the viewport.
type RevealOffset=NonNullable<NonNullable<Parameters<typeof useScroll>[0]>['offset']>
function RevealChar({char,progress,range,colors}:{char:string,progress:MotionValue<number>,range:[number,number],colors:[string,string]}){
 const color=useTransform(progress,range,colors)
 return <motion.span style={{color}}>{char}</motion.span>
}
export function ScrollRevealText({text,className='',from='#cdcac2',to='#20221f',offset=['start 0.85','end 0.5']}:{text:string,className?:string,from?:string,to?:string,offset?:RevealOffset}){
 const ref=useRef<HTMLParagraphElement>(null)
 const reduceMotion=useReducedMotion()
 const {scrollYProgress}=useScroll({target:ref,offset})
 if(reduceMotion)return <p ref={ref} className={className}>{text}</p>
 const words=text.split(' ')
 const total=text.length
 let index=0
 return <p ref={ref} className={className}>
  <span className="sr-only">{text}</span>
  <span aria-hidden="true">{words.map((word,w)=>{
   const chars=[...word].map((char,c)=>{const start=(index+c)/total*.85;return <RevealChar key={c} char={char} progress={scrollYProgress} range={[start,Math.min(1,start+.15)]} colors={[from,to]}/>})
   index+=word.length+1
   return <span key={w}><span className="reveal-word">{chars}</span>{w<words.length-1?' ':''}</span>
  })}</span>
 </p>
}

const WHY_PILLARS=[{n:'01',word:'Useful,',line:'with beauty'},{n:'02',word:'Personal,',line:'by nature'},{n:'03',word:'Thoughtful,',line:'at every scale'}]
export function WhyPillars(){
 const reduceMotion=useReducedMotion()
 return <div className="why-pillars-wrap">
  <p className="why-label">Our gifts are</p>
  <ol className="why-pillars">{WHY_PILLARS.map((p,i)=><motion.li key={p.n} className="why-pillar" initial={reduceMotion?false:{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.4}} transition={{duration:.9,delay:i*.14,ease:[.22,1,.36,1]}}>
   <motion.span className="why-pillar__line" aria-hidden="true" initial={reduceMotion?false:{scaleX:0}} whileInView={{scaleX:1}} viewport={{once:true,amount:.4}} transition={{duration:1.1,delay:.15+i*.14,ease:[.65,0,.35,1]}}/>
   <span className="why-pillar__n">{p.n}</span>
   <h3>{p.word}</h3>
   <p>{p.line}</p>
  </motion.li>)}</ol>
 </div>
}

export function FounderPortrait(){
 const reduceMotion=useReducedMotion()
 const {src,alt}=images.founder
 return <motion.figure className="founder-portrait" initial={reduceMotion?false:{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:1,ease:[.22,1,.36,1]}}>
  <div className="founder-portrait__frame">
   <span className="founder-portrait__outline" aria-hidden="true"/>
   <SpinBadge className="founder-portrait__badge"/>
   <div className="founder-portrait__media">{src
    ?<Image src={src} alt={alt} fill sizes="(max-width: 700px) 80vw, 34vw"/>
    :<div className="founder-portrait__placeholder" role="img" aria-label="Founder portrait coming soon"><span>S</span><small>Founder portrait</small></div>}</div>
  </div>
 </motion.figure>
}

const FOUNDER_JOURNEY=[
 {n:'01',title:'A dream',text:'No workspace, no team, no machinery – just creativity and determination.'},
 {n:'02',title:'Small orders',text:'Every creation made with love, and happy customers as our ambassadors.'},
 {n:'03',title:'In-house',text:'Self-owned machinery and customisation, all under one roof.'},
 {n:'04',title:'Our studio',text:'A space where clients can explore and experience Thoughtful Tokens.'},
]
export function FounderJourney(){
 const reduceMotion=useReducedMotion()
 return <div className="founder-journey">
  <p className="founder-journey__label">The journey</p>
  <ol>
   <motion.span className="founder-journey__line" aria-hidden="true" initial={reduceMotion?false:{scaleY:0}} whileInView={{scaleY:1}} viewport={{once:true,amount:.3}} transition={{duration:1.6,ease:[.65,0,.35,1]}}/>
   {FOUNDER_JOURNEY.map((step,i)=><motion.li key={step.n} initial={reduceMotion?false:{opacity:0,x:-12}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.6}} transition={{duration:.7,delay:.2+i*.18,ease:[.22,1,.36,1]}}>
    <span className="founder-journey__dot" aria-hidden="true"/>
    <span className="founder-journey__n">{step.n}</span>
    <h3>{step.title}</h3>
    <p>{step.text}</p>
   </motion.li>)}
  </ol>
 </div>
}

// Rotating circular badge: "HAR TOHFE MEIN EK EHSAAS · MADE WITH MEANING ·" around an italic TT.
export function SpinBadge({className=''}:{className?:string}){
 const reduceMotion=useReducedMotion()
 const pathId=`spin-badge-${useId().replace(/:/g,'')}`
 return <motion.div className={`spin-badge ${className}`} aria-hidden="true" initial={reduceMotion?false:{opacity:0,scale:.6}} whileInView={{opacity:1,scale:1}} viewport={{once:true,amount:.5}} transition={{duration:.8,delay:.5,ease:[.2,.7,.3,1]}}>
  <svg viewBox="0 0 120 120"><defs><path id={pathId} d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"/></defs><text><textPath href={`#${pathId}`} textLength="272" lengthAdjust="spacingAndGlyphs">HAR TOHFE MEIN EK EHSAAS · MADE WITH MEANING · </textPath></text></svg>
  <Image className="spin-badge__logo" src="/images/logo-monogram.png" alt="" width={56} height={46}/>
 </motion.div>
}

const CLIENT_PLACEHOLDER_COUNT=8
export function ClientWall(){
 const reduceMotion=useReducedMotion()
 const tiles=clients.length?clients:Array.from({length:CLIENT_PLACEHOLDER_COUNT},()=>({name:'',logo:undefined as string|undefined}))
 return <ul className="client-wall" aria-label={clients.length?'Our clients':'Client logos coming soon'}>{tiles.map((c,i)=><motion.li key={c.name||i} initial={reduceMotion?false:{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.4}} transition={{duration:.7,delay:(i%4)*.08,ease:[.22,1,.36,1]}}>
  {c.logo?<span className="client-wall__logo"><Image src={c.logo} alt={c.name} fill sizes="(max-width: 700px) 40vw, 18vw"/></span>
   :c.name?<span className="client-wall__name">{c.name}</span>
   :<span className="client-wall__placeholder">Client logo</span>}
 </motion.li>)}</ul>
}

// Clients' words, kept exactly as sent. @mentions are picked out in colour.
function withMentions(text:string){return text.split(/(@[A-Za-z0-9_.]*[A-Za-z0-9_])/).map((part,i)=>i%2?<span key={i} className="tw-mention">{part}</span>:part)}
// `fresh`: feedback visitors have posted through the share page, newest first, shown above the rest.
export function TestimonialList({fresh=[]}:{fresh?:Testimonial[]}){
 const reduceMotion=useReducedMotion()
 const all=[...fresh,...testimonials]
 if(!all.length)return <Reveal className="testimonial-empty">
  <span className="testimonial-empty__mark" aria-hidden="true">“</span>
  <Eyebrow>YOUR STORY COULD BE HERE</Eyebrow>
  <p className="testimonial-empty__text">We’re gathering notes from the people we’ve had the pleasure of gifting with. Kind words from our clients will live here soon.</p>
 </Reveal>
 const fade=(i:number)=>reduceMotion?{}:{initial:{opacity:0,y:24},whileInView:{opacity:1,y:0},viewport:{once:true,amount:.2},transition:{duration:.8,delay:(i%3)*.08,ease:[.22,1,.36,1]}}
 return <>
  <div className="tw">{all.map((t,i)=><motion.figure key={i} className="tw-card" {...fade(i)}>
   <blockquote>{withMentions(t.quote)}</blockquote>
   {t.name&&<figcaption><strong>{t.name}</strong></figcaption>}
  </motion.figure>)}</div>
 </>
}

// Category gallery: polaroid cards pinned to a sagging line that drifts on its own.
// Drag it (mouse or touch) and the cards swing on their pins; click a card to view it full screen.
export type LinePhoto={src:string,alt:string,title:string,subtitle:string}
type LineEntry={photo:LinePhoto,index:number}

function Lightbox({items,index,setIndex,label}:{items:LinePhoto[],index:number|null,setIndex:React.Dispatch<React.SetStateAction<number|null>>,label:string}){
 const reduceMotion=useReducedMotion()
 const count=items.length
 const isOpen=index!==null
 // "Enquire for Price" opens a small window over the photo asking for quantity and a contact number.
 const [enquiring,setEnquiring]=useState(false)
 const enquiringRef=useRef(false)
 enquiringRef.current=enquiring
 useEffect(()=>{setEnquiring(false)},[index])
 useEffect(()=>{
  if(!isOpen)return
  const onKey=(e:KeyboardEvent)=>{if(enquiringRef.current){if(e.key==='Escape')setEnquiring(false);return}if(e.key==='Escape')setIndex(null);else if(e.key==='ArrowRight')setIndex(i=>i===null?i:(i+1)%count);else if(e.key==='ArrowLeft')setIndex(i=>i===null?i:(i-1+count)%count)}
  document.addEventListener('keydown',onKey)
  const unlock=lockScroll()
  return()=>{document.removeEventListener('keydown',onKey);unlock()}
 },[isOpen,count,setIndex])
 // Keep the highlighted thumbnail in view as the photo changes (tap, arrow keys).
 const thumbRefs=useRef<(HTMLButtonElement|null)[]>([])
 useEffect(()=>{if(index!==null)thumbRefs.current[index]?.scrollIntoView({block:'nearest',inline:'nearest',behavior:reduceMotion?'auto':'smooth'})},[index,reduceMotion])
 const stop=(e:React.MouseEvent)=>e.stopPropagation()
 // The open photo sits large, with every photo in the gallery as a thumbnail grid beside it (a strip below it on phones).
 return <AnimatePresence>{index!==null&&items[index]&&<motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={label} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.25}} onClick={()=>setIndex(null)}>
  <button type="button" className="lightbox__btn lightbox__close" aria-label="Close" onClick={()=>setIndex(null)}><X size={20}/></button>
  <div className={`lightbox__layout${count>1?'':' lightbox__layout--single'}`}>
   <div className="lightbox__stage">
    <AnimatePresence mode="wait" initial={false}><motion.div key={index} className="lightbox__media" onClick={stop} initial={reduceMotion?false:{opacity:0,scale:.97}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.97}} transition={{duration:.3,ease:[.4,0,.2,1]}}>
     <Image src={items[index].src} alt={items[index].alt} fill sizes="(max-width: 700px) 94vw, 70vw" style={{objectFit:'contain'}}/>
    </motion.div></AnimatePresence>
    <p className="lightbox__caption" onClick={stop}>{items[index].title}<span>{index+1} / {count}</span></p>
    <button type="button" className="enquire-price" onClick={e=>{stop(e);setEnquiring(true)}}>Enquire for Price</button>
   </div>
   {count>1&&<ul className="lightbox__grid" aria-label="All photos" onClick={stop}>{items.map((item,i)=><li key={item.src}>
    <button type="button" ref={el=>{thumbRefs.current[i]=el}} className={i===index?'is-active':undefined} aria-label={`View ${item.title}`} aria-current={i===index||undefined} onClick={()=>setIndex(i)}>
     <Image src={item.src} alt="" fill sizes="120px" style={{objectFit:'cover'}}/>
    </button>
   </li>)}</ul>}
  </div>
  <AnimatePresence>{enquiring&&<PriceEnquiry key={items[index].src} item={items[index]} photoNumber={index+1} category={label.replace(/ gallery$/,"")} onClose={()=>setEnquiring(false)}/>}</AnimatePresence>
 </motion.div>}</AnimatePresence>
}

// Sends the enquiry two ways: an email to Thoughtful Tokens (app/api/price-enquiry) and a WhatsApp chat
// that opens on the visitor's phone with the product and details already typed.
function PriceEnquiry({item,photoNumber,category,onClose}:{item:LinePhoto,photoNumber:number,category:string,onClose:()=>void}){
 const [sent,setSent]=useState(false)
 const [sending,setSending]=useState(false)
 const [error,setError]=useState('')
 const [waLink,setWaLink]=useState('')
 const [emailed,setEmailed]=useState(false)
 const titleId=useId()
 const firstField=useRef<HTMLInputElement>(null)
 useEffect(()=>{firstField.current?.focus()},[])
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();const f=new FormData(e.currentTarget)
  const name=String(f.get('name')||'').trim(),qty=String(f.get('qty')||'').trim(),phone=String(f.get('phone')||'').trim(),place=String(f.get('location')||'').trim()
  if(!name||!qty||!phone)return
  if(!/^\+?[\d\s()-]{7,20}$/.test(phone)){setError('Please enter a valid contact number.');return}
  setError('')
  const page=`${location.pathname}?photo=${photoNumber}`
  const link=whatsappLink(whatsappMessage('Hi Thoughtful Tokens! I’d like to know the price for this:',[['Product',item.title],['Category',category],['Quantity',qty],['Name',name],['Contact number',phone],['Location',place],['Link',location.origin+page]]))
  setWaLink(link)
  openWhatsapp(link)
  setSending(true)
  let ok=false
  try{ok=(await fetch('/api/price-enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,qty,phone,location:place,item:item.title,category,page,website:f.get('website')||''})})).ok}catch{}
  setEmailed(ok)
  setSending(false)
  setSent(true)
 }
 return <motion.div className="price-enquiry" role="dialog" aria-modal="true" aria-labelledby={titleId} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.2}} onClick={e=>{e.stopPropagation();onClose()}}>
  <motion.div className="price-enquiry__card" onClick={e=>e.stopPropagation()} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:16}} transition={{duration:.25,ease:[.4,0,.2,1]}}>
   <button type="button" className="price-enquiry__close" aria-label="Close" onClick={onClose}><X size={18}/></button>
   <p className="price-enquiry__eyebrow" id={titleId}>Enquire for Price</p>
   <div className="price-enquiry__item">
    <span className="price-enquiry__thumb"><Image src={item.src} alt="" fill sizes="64px" style={{objectFit:'cover'}}/></span>
    <p>{item.title}</p>
   </div>
   {sent?<div className="price-enquiry__done" role="status"><p>{emailed?'Thank you! Your enquiry has been sent to us on email.':'Thank you! One last step:'}</p><p className="price-enquiry__wa">{emailed?'Please send it on WhatsApp too, so we can share the price faster.':'Please send your enquiry on WhatsApp so it reaches us.'}</p><a className="enquiry-sent__wa" href={waLink} target="_blank" rel="noreferrer">Send on WhatsApp</a></div>:<form onSubmit={submit}>
    <label>Name *<input ref={firstField} name="name" autoComplete="name" required placeholder="Your name"/></label>
    <label>Qty *<input name="qty" type="number" inputMode="numeric" min={1} required placeholder="e.g. 50"/></label>
    <label>Contact Number *<input name="phone" type="tel" autoComplete="tel" required placeholder="+91"/></label>
    <label>Location<input name="location" autoComplete="address-level2" placeholder="e.g. Jaipur"/></label>
    <input className="feedback-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
    <button type="submit" className="enquire-price" disabled={sending}>{sending?'Sending…':'Send Enquiry'}</button>
    {error&&<p className="price-enquiry__error" role="alert">{error}</p>}
   </form>}
  </motion.div>
 </motion.div>
}

const mod=(a:number,b:number)=>((a%b)+b)%b
const clamp=(v:number,lo:number,hi:number)=>Math.min(hi,Math.max(lo,v))
function lineCardWidth(w:number){return w<560?158:w<900?180:Math.round(clamp(w*.15,196,236))}

function WashingLine({entries,direction,onOpen}:{entries:LineEntry[],direction:1|-1,onOpen:(i:number)=>void}){
 const reduceMotion=!!useReducedMotion()
 const stageRef=useRef<HTMLDivElement>(null)
 const pathRef=useRef<SVGPathElement>(null)
 const cardRefs=useRef<(HTMLDivElement|null)[]>([])
 const offsetRef=useRef(0)
 const suppressClick=useRef(false)
 const [size,setSize]=useState({w:0,card:220})
 const n=entries.length
 const pitch=size.card+Math.round(size.card*.2)
 // Repeat the photos until the loop is wider than the screen, so the line never shows a gap.
 const copies=size.w?Math.max(1,Math.ceil((size.w+pitch*2)/(n*pitch))):1
 const slots=n*copies

 useEffect(()=>{
  const el=stageRef.current;if(!el)return
  const ro=new ResizeObserver(([entry])=>{const w=Math.round(entry.contentRect.width);setSize(s=>s.w===w?s:{w,card:lineCardWidth(w)})})
  ro.observe(el);return()=>ro.disconnect()
 },[])

 useEffect(()=>{
  const stage=stageRef.current,path=pathRef.current
  if(!stage||!path||!size.w)return
  const {w,card}=size
  const loop=slots*pitch
  const top=30,sag=clamp(w*.045,26,72),wave=reduceMotion?0:Math.min(7,w*.005)
  // Drift speed in px per second (phones, then larger screens).
  const auto=reduceMotion?0:direction*(w<560?66:90)
  const angle=new Float32Array(slots),spin=new Float32Array(slots)
  const yAt=(x:number,t:number)=>{const u=x/w,s=1-(2*u-1)**2;return top+sag*s+wave*Math.sin(u*7.5-t*.8)*Math.max(0,s)}
  let vel=auto,prevVel=auto,hover=false,visible=true,raf=0,last=0,t=0,ready=false
  const drag={active:false,x:0,time:0,moved:0,vel:0}

  const frame=(now:number)=>{
   const dt=last?Math.min(.05,(now-last)/1000):1/60;last=now;t+=dt
   if(!drag.active){
    const target=hover?auto*.25:auto
    vel+=(target-vel)*(1-Math.exp(-dt*(Math.abs(vel)>Math.abs(target)?2.4:1.4)))
    offsetRef.current+=vel*dt
   }else vel=drag.vel
   const acc=clamp((vel-prevVel)/dt,-5000,5000);prevVel=vel
   let d=''
   for(let x=-40;x<=w+40;x+=20)d+=`${x<-39?'M':'L'}${x} ${yAt(x,t).toFixed(1)}`
   path.setAttribute('d',d)
   for(let k=0;k<slots;k++){
    const el=cardRefs.current[k];if(!el)continue
    const x=mod(k*pitch-offsetRef.current+pitch,loop)-pitch
    const pin=x+card/2,y=yAt(pin,t)
    const slope=Math.atan((yAt(pin+4,t)-yAt(pin-4,t))/8)*57.3
    const target=slope*.55+(reduceMotion?0:1.8*Math.sin(t*1.1+k*1.7))-clamp(vel*.012,-11,11)
    spin[k]+=(-28*(angle[k]-target)-3.2*spin[k]-acc*.018)*dt
    angle[k]=clamp(angle[k]+spin[k]*dt,-16,16)
    el.style.transform=`translate3d(${x.toFixed(1)}px,${(y-4).toFixed(1)}px,0) rotate(${angle[k].toFixed(2)}deg)`
   }
   if(!ready){ready=true;stage.classList.add('is-ready')}
   raf=visible?requestAnimationFrame(frame):0
  }
  const start=()=>{if(!raf){last=0;raf=requestAnimationFrame(frame)}}

  const move=(e:PointerEvent)=>{
   const now=performance.now(),dx=e.clientX-drag.x
   drag.x=e.clientX;drag.moved+=Math.abs(dx);offsetRef.current-=dx
   drag.vel=drag.vel*.6+(-dx/Math.max(.008,(now-drag.time)/1000))*.4;drag.time=now
   if(drag.moved>6)stage.classList.add('is-dragging')
  }
  const up=()=>{
   window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up)
   suppressClick.current=drag.moved>6
   vel=performance.now()-drag.time>90?0:clamp(drag.vel,-2400,2400)
   drag.active=false;stage.classList.remove('is-dragging')
  }
  const down=(e:PointerEvent)=>{
   if(e.button!==0)return
   suppressClick.current=false
   Object.assign(drag,{active:true,x:e.clientX,time:performance.now(),moved:0,vel:0})
   window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up)
  }
  const enter=(e:PointerEvent)=>{if(e.pointerType==='mouse')hover=true}
  const leave=()=>{hover=false}
  const focusIn=()=>{hover=true}
  stage.addEventListener('pointerdown',down);stage.addEventListener('pointerenter',enter);stage.addEventListener('pointerleave',leave);stage.addEventListener('focusin',focusIn);stage.addEventListener('focusout',leave)
  const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)start()})
  io.observe(stage);start()
  return()=>{
   cancelAnimationFrame(raf);io.disconnect();up()
   stage.removeEventListener('pointerdown',down);stage.removeEventListener('pointerenter',enter);stage.removeEventListener('pointerleave',leave);stage.removeEventListener('focusin',focusIn);stage.removeEventListener('focusout',leave)
  }
 },[size,slots,pitch,direction,reduceMotion])

 return <div ref={stageRef} className="line-stage" style={{'--card':`${size.card}px`} as React.CSSProperties}>
  <svg className="line-stage__string" aria-hidden="true"><path ref={pathRef}/></svg>
  {Array.from({length:slots},(_,k)=>{
   const {photo,index}=entries[k%n],clone=k>=n
   return <div key={k} ref={el=>{cardRefs.current[k]=el}} className="line-card" aria-hidden={clone||undefined}>
    <span className="line-card__pin" aria-hidden="true"/>
    {photo.src?<button type="button" className="line-card__body" tabIndex={clone?-1:undefined} aria-label={`View ${photo.title}`} onClick={()=>{if(suppressClick.current){suppressClick.current=false;return}onOpen(index)}}>
     <span className="line-card__photo"><Image src={photo.src} alt={photo.alt} fill sizes={`${size.card}px`} draggable={false}/></span>
     <span className="line-card__title">{photo.title}</span>
     <span className="line-card__sub">{photo.subtitle}</span>
    </button>:<div className="line-card__body line-card__body--empty">
     <span className="line-card__photo" style={{background:LINE_TINTS[index%LINE_TINTS.length]}}><ImageIcon strokeWidth={1.2}/></span>
     <span className="line-card__title">{photo.title}</span>
     <span className="line-card__sub">{photo.subtitle}</span>
    </div>}
   </div>
  })}
 </div>
}

const LINE_TINTS=['#fff2d7','#ffe0b5','#f8c794','#ffe8c4','#fbd5a6','#f3d2a8']
const LINE_PLACEHOLDERS=8
// A search result links to "?photo=12": open that photo (counting from 1) as soon as the gallery loads.
function OpenPhotoFromLink({count,onOpen}:{count:number,onOpen:(i:number)=>void}){
 const photo=useSearchParams().get('photo')
 useEffect(()=>{const n=Number(photo);if(Number.isInteger(n)&&n>=1&&n<=count)onOpen(n-1)},[photo,count,onOpen])
 return null
}
export function WashingLineGallery({items,label,emptySubtitle,oneLine=false}:{items:LinePhoto[],label:string,emptySubtitle:string,oneLine?:boolean}){
 const [open,setOpenState]=useState<number|null>(null)
 const router=useRouter(), pathname=usePathname()
 // Closing a photo opened from a link drops "?photo=" so the same search result can open it again.
 const setOpen=useCallback<React.Dispatch<React.SetStateAction<number|null>>>(v=>{
  setOpenState(v)
  if(v===null&&new URLSearchParams(window.location.search).has('photo'))router.replace(pathname,{scroll:false})
 },[router,pathname])
 const list=items.length?items:Array.from({length:LINE_PLACEHOLDERS},()=>({src:'',alt:'',title:'Photo coming soon',subtitle:emptySubtitle}))
 const entries=list.map((photo,index)=>({photo,index}))
 // Lots of photos? Hang them on two lines drifting in opposite directions: the first half on top, the rest below, so the order reads straight through.
 // A category with oneLine set keeps every photo on a single line however many there are.
 const half=Math.ceil(entries.length/2)
 const rows=entries.length>10&&!oneLine?[entries.slice(0,half),entries.slice(half)]:[entries]
 return <div className="line-gallery" role="region" aria-label={label}>
  {rows.map((row,i)=><WashingLine key={i} entries={row} direction={i?-1:1} onOpen={setOpen}/>)}
  {items.length>0&&<><Lightbox items={items} index={open} setIndex={setOpen} label={label}/><Suspense fallback={null}><OpenPhotoFromLink count={items.length} onOpen={setOpenState}/></Suspense></>}
 </div>
}
