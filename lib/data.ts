export const images = {
 hero: { src: 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=2200&q=88', alt: 'A thoughtfully wrapped gift, ready to be given' },
 heroStack: [
  { src:'https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=1200&q=85', alt:'A refined gift box tied with a ribbon', label:'Thoughtful details' },
  { src:'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=85', alt:'A colorful wrapped gift ready to be shared', label:'A moment to celebrate' },
  { src:'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1200&q=85', alt:'A curated gift arrangement with personal touches', label:'Made personal' },
  { src:'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85', alt:'Carefully arranged lifestyle objects and keepsakes', label:'Useful, beautifully chosen' },
  { src:'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=85', alt:'Stationery and keepsakes arranged with care', label:'Little things, lasting meaning' },
  { src:'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1200&q=85', alt:'A considered assortment for a thoughtful gift', label:'Curated with intention' },
 ],
 // Founder portrait: put the photo in public/images (e.g. founder.jpg) and set src to '/images/founder.jpg'.
 founder: { src: '' as string, alt: 'Sneha, founder of Thoughtful Tokens' },
 story: { src: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1400&q=85', alt: 'A hand-tied gift with a soft ribbon' },
 detail: { src: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1400&q=85', alt: 'Carefully arranged gift packaging' },
 // Each category links to a photo gallery at /gallery/<slug>. To fill a gallery, drop photos into
 // public/images/gallery/<slug>/ (jpg, png, webp or avif). They appear automatically, sorted by file name.
 categories: [
  { n:'01', title:'Corporate Gifting', desc:'Thoughtfully curated gifts for employees, clients, partners and teams.', slug:'corporate-gifting', href:'/gallery/corporate-gifting', src:'/images/gallery/corporate-gifting/09%20-%20Customised%20Stone%20Desk%20Clock.jpg', alt:'A stone desk clock personalised with a CA firm logo and name' },
  { n:'02', title:'Mementos', desc:'Unique and customised keepsakes for conferences, corporate events and special recognitions.', slug:'mementos', href:'/gallery/mementos', src:'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1100&q=85', alt:'A keepsake displayed on a carved wooden pedestal' },
  { n:'03', title:'Tournament Trophies', desc:'Standout keepsakes for cricket leagues, volleyball championships, pickleball/badminton tournaments, and more.', slug:'trophies', href:'/gallery/trophies', src:'/images/gallery/occasions-gift/35%20-%20Secret%20Santa%20Christmas%20Gifting%20(Trophy%20and%20Certificate).jpg', alt:'A gold star trophy beside a framed certificate of achievement' },
  { n:'04', title:'Occasions Gift', desc:'Customised hampers for life’s special moments – from birthdays and anniversaries to weddings and festivals.', slug:'occasions-gift', href:'/gallery/occasions-gift', src:'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1100&q=85', alt:'A celebration gift with a gold ribbon and confetti' },
  { n:'05', title:'Kids and Teens Gift', desc:'Customised gifts and delightful return favours for little ones and teenagers.', slug:'kids-gift', href:'/gallery/kids-gift', src:'/images/gallery/kids-gift/06%20-%20Tumbler%20and%20Luggage%20Tag%20Combo.jpg', alt:'A glass tumbler and luggage tag personalised with the name Ananya' },
  { n:'06', title:'Launch Invites', desc:'Creatively curated invitations, launch kits and personalised event announcements.', slug:'launch-invites', href:'/gallery/launch-invites', src:'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1100&q=85', alt:'A kraft tote prepared as a launch kit' },
 ],
 collections: [
  { slug:'executive-edit', title:'The executive edit', desc:'Considered essentials for the people who move you forward.', src:'https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=1300&q=85' },
  { slug:'welcome-sets', title:'A warm welcome', desc:'A thoughtful first impression, from day one.', src:'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1300&q=85' },
  { slug:'wellness', title:'Room to reset', desc:'Everyday rituals, made a little more special.', src:'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1300&q=85' },
  { slug:'festive', title:'The festive table', desc:'A season of giving, gathered beautifully.', src:'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1300&q=85' },
  { slug:'personalized', title:'Made just for you', desc:'Personal touches that make a gift truly yours.', src:'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1300&q=85' },
  { slug:'keepsakes', title:'Little keepsakes', desc:'A lasting reminder of a moment well spent.', src:'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1300&q=85' }
 ],
 journal: [
  'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80'
 ]
}
const journalImage = (src: string) => { if (src.startsWith('/')) return src; const url = new URL(src); url.searchParams.set('w', '520'); url.searchParams.set('q', '78'); return url.toString() }

export const visualJournalItems = [
 { src: journalImage(images.hero.src), alt: 'A thoughtful gift box tied with a satin ribbon', label: 'Premium gift boxes', width: 150, height: 112, rotation: -5, orbitX: .37, orbitY: .35, startAngle: 0, duration: 24, delay: 0, objectPosition: 'center 52%' },
 { src: journalImage(images.story.src), alt: 'A carefully wrapped gift, ready to be shared', label: 'Thoughtful details', width: 122, height: 148, rotation: 4, orbitX: .45, orbitY: .32, startAngle: 30, duration: 21, delay: .2, objectPosition: 'center 50%' },
 { src: journalImage(images.detail.src), alt: 'A keepsake arranged with care', label: 'Keepsakes', width: 142, height: 104, rotation: 2, orbitX: .52, orbitY: .40, startAngle: 60, duration: 27, delay: .5, objectPosition: 'center 60%' },
 { src: journalImage(images.categories[5].src), alt: 'A personalized gift detail with a considered finish', label: 'Made personal', width: 108, height: 138, rotation: -7, orbitX: .36, orbitY: .44, startAngle: 90, duration: 19, delay: .1, objectPosition: 'center 45%' },
 { src: journalImage(images.detail.src), alt: 'Stationery and small details for a memorable gift', label: 'Stationery', width: 154, height: 116, rotation: 5, orbitX: .48, orbitY: .29, startAngle: 120, duration: 26, delay: .4, objectPosition: 'center 50%' },
 { src: journalImage(images.collections[2].src), alt: 'A considered lifestyle gift for a quiet moment', label: 'Everyday rituals', width: 120, height: 144, rotation: -3, orbitX: .40, orbitY: .38, startAngle: 150, duration: 22, delay: .3, objectPosition: 'center 50%' },
 { src: journalImage(images.categories[0].src), alt: 'A premium gift prepared for a business relationship', label: 'Corporate gifting', width: 146, height: 108, rotation: 6, orbitX: .53, orbitY: .34, startAngle: 180, duration: 29, delay: .6, objectPosition: 'center 55%' },
 { src: journalImage(images.categories[1].src), alt: 'A gift chosen to celebrate a team milestone', label: 'Employee gifting', width: 112, height: 142, rotation: -4, orbitX: .34, orbitY: .42, startAngle: 210, duration: 20, delay: .15, objectPosition: 'center 45%' },
 { src: journalImage(images.collections[3].src), alt: 'A festive gift finished with a thoughtful ribbon', label: 'Festive gifting', width: 152, height: 112, rotation: 3, orbitX: .47, orbitY: .45, startAngle: 240, duration: 25, delay: .45, objectPosition: 'center 52%' },
 { src: journalImage(images.collections[5].src), alt: 'A small memento selected to make a moment last', label: 'Mementos', width: 118, height: 146, rotation: -6, orbitX: .39, orbitY: .27, startAngle: 270, duration: 18, delay: .25, objectPosition: 'center 50%' },
 { src: journalImage(images.collections[1].src), alt: 'A welcome gift assembled for a new beginning', label: 'Welcome gifts', width: 144, height: 106, rotation: 1, orbitX: .50, orbitY: .37, startAngle: 300, duration: 28, delay: .55, objectPosition: 'center 55%' },
 { src: journalImage(images.collections[4].src), alt: 'A personal touch made for someone special', label: 'Personalized gifts', width: 114, height: 140, rotation: 7, orbitX: .43, orbitY: .31, startAngle: 330, duration: 23, delay: .35, objectPosition: 'center 48%' },
] as const
// Main menu. Items with `children` open a dropdown (desktop) or an expandable group (mobile menu).
export type NavLink = { label: string; href: string }
export type NavItem = NavLink & { children?: NavLink[] }
export const nav: NavItem[] = [
 {label:'Home',href:'/'},
 {label:'About Us',href:'/#about',children:[
  {label:'Our Story',href:'/#about'},
  {label:'What We Do',href:'/#what-we-do'},
  {label:'Why Choose Us',href:'/#why-us'},
  {label:'Our Founder',href:'/#founder'},
 ]},
 {label:'Gifting Categories',href:'/#what-we-do',children:images.categories.map(c=>({label:c.title,href:c.href}))},
 {label:'Our Esteemed Clients',href:'/clients'},
 {label:'Testimonials',href:'/testimonials'},
 {label:'Contact Us',href:'/contact'},
]
// Clients shown on /clients, in the order the client supplied them. Logo files live in public/images/clients/.
// Example: { name: 'Acme Corp', logo: '/images/clients/26-acme.png' }. While empty, the page shows placeholder tiles.
const clientLogo = (file: string) => `/images/clients/${file}.png`
export const clients: { name: string; logo?: string }[] = [
 { name: 'The Institute of Chartered Accountants of India', logo: clientLogo('01-icai') },
 { name: 'The Raj. Tax Consultants’ Association, Jaipur', logo: clientLogo('02-raj-tax-consultants-association') },
 { name: 'All India Federation of Tax Practitioners', logo: clientLogo('03-aiftp') },
 { name: 'Tax Consultants’ Association, Jaipur', logo: clientLogo('04-tax-consultants-association-jaipur') },
 { name: 'Kalani & Co. LLP', logo: clientLogo('05-kalani-and-co') },
 { name: 'Jaipur Chartered Sports Club', logo: clientLogo('06-jaipur-chartered-sports-club') },
 { name: 'Manglam BDL', logo: clientLogo('07-manglam-bdl') },
 { name: 'Hotel Safari', logo: clientLogo('08-hotel-safari') },
 { name: 'Ascend Capital', logo: clientLogo('09-ascend-capital') },
 { name: 'Fit Body & Soul', logo: clientLogo('10-fit-body-and-soul') },
 { name: 'Sagar', logo: clientLogo('11-sagar') },
 { name: 'Shri Maheshwari Navyuvak Mandal, Jaipur', logo: clientLogo('12-maheshwari-navyuvak-mandal') },
 { name: 'K R Memorial Hospital', logo: clientLogo('13-kr-memorial-hospital') },
 { name: 'Synergy', logo: clientLogo('14-synergy') },
 { name: 'Silver Studio', logo: clientLogo('15-silver-studio') },
 { name: 'Wizard Group', logo: clientLogo('16-wizard-group') },
 { name: 'Avenue Constructions', logo: clientLogo('17-avenue-constructions') },
 { name: 'Jaipur Chartered Accountants’ Group', logo: clientLogo('18-jcag') },
 { name: 'HC', logo: clientLogo('19-hc') },
 { name: 'Imperial Group', logo: clientLogo('20-imperial-group') },
 { name: 'LIFL', logo: clientLogo('21-lifl') },
 { name: '3 Stocks', logo: clientLogo('22-3-stocks') },
 { name: 'Digamber Finance', logo: clientLogo('23-digamber-finance') },
 { name: 'On Board Deals', logo: clientLogo('24-on-board-deals') },
 { name: 'Plazer', logo: clientLogo('25-plazer') },
]
// Clients without a logo, listed by name under the logo wall.
export const otherClients: string[] = [
 'North West Jaipur CPE Study Circle',
 'Akhil Bhartiya Khandelwal Vaishya Yuva Jagriti Sangh',
 'Shree Nirmal Vivek Special School',
 'Crown Tours & Travels',
 'GHP Indralok Housing Society',
 'Unistone Jewels',
 'Krishna Kunj Welfare Association',
]

// Testimonials shown on /testimonials. Add real quotes only, with the person's permission.
// Example: { quote: 'The hampers were beautiful…', name: 'Priya Sharma', role: 'HR Lead, Acme Corp' }
export const testimonials: { quote: string; name: string; role?: string }[] = []






