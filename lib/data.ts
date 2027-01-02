export const images = {
 hero: { src: 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=2200&q=88', alt: 'A thoughtfully wrapped gift, ready to be given' },
 heroStack: [
  { src:'/images/hero/01-golden-jubilee-memento.jpg', alt:'A golden jubilee memento with a gold acrylic 50 years plaque and a camel holding a globe', label:'Mementos for milestones', fit:'contain' },
  { src:'/images/hero/02-travel-gift-kit.jpg', alt:'A blue gift box with a tumbler, cross body bag, passport cover, travel adapter and luggage tag', label:'Curated travel kits', fit:'contain' },
  { src:'/images/hero/03-corporate-diary-mug-set.jpg', alt:'A branded corporate gift box with a personalised diary, pen and mug', label:'Branded corporate sets' },
  { src:'/images/hero/04-cricket-tournament-trophy.jpg', alt:'A best fielder cricket league trophy with a printed glass mug, hanging frame and clock', label:'Tournament trophies', fit:'contain' },
  { src:'/images/hero/05-birthday-hanging-frame.jpg', alt:'A pine wood hanging birthday frame with a photo and a personal message', label:'Personal celebrations' },
  { src:'/images/hero/06-memories-medal-board.jpg', alt:'A wooden memories board with a crossword, photo and three hanging medals', label:'Keepsakes to treasure' },
 ],
 // Founder portrait: public/images/founder.jpg, pre-cropped to 4:5 for the arched frame.
 founder: { src: '/images/founder.jpg' as string, alt: 'Sneha, founder of Thoughtful Tokens' },
 story: { src: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1400&q=85', alt: 'A hand-tied gift with a soft ribbon' },
 detail: { src: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1400&q=85', alt: 'Carefully arranged gift packaging' },
 // Each category links to a photo gallery at /gallery/<slug>. To fill a gallery, drop photos into
 // public/images/gallery/<slug>/ (jpg, png, webp or avif). They appear automatically, sorted by file name.
 categories: [
  { n:'01', title:'Corporate Gifting', desc:'Thoughtfully curated gifts for employees, clients, partners and teams.', slug:'corporate-gifting', href:'/gallery/corporate-gifting', src:'/images/covers/corporate-gifting.jpg', alt:'Two navy gift boxes with acrylic coasters, mugs and a square or circular logo clock', fit:'contain' },
  { n:'02', title:'Mementos', desc:'Unique and customised keepsakes for conferences, corporate events and special recognitions.', slug:'mementos', href:'/gallery/mementos', src:'/images/covers/mementos.jpg', alt:'A personalised stone desk clock memento for a conference speaker, on a navy gift box' },
  { n:'03', title:'Tournament Trophies', desc:'Standout keepsakes for cricket leagues, volleyball championships, pickleball/badminton tournaments, and more.', slug:'trophies', href:'/gallery/trophies', src:'/images/covers/tournament-trophies.jpg', alt:'A gold and black man of the series cricket trophy with a mini clock and money plant tube' },
  { n:'04', title:'Occasions Gift', desc:'Customised hampers for life’s special moments – from birthdays and anniversaries to weddings and festivals.', slug:'occasions-gift', href:'/gallery/occasions-gift', src:'/images/covers/occasions-gift-couple-set.jpg', alt:'A couple gift set with a photo calendar frame, named passport covers and gold cups for Rohit and Radhika', fit:'contain' },
  { n:'05', title:'Kids and Teens Gift', desc:'Customised gifts and delightful return favours for little ones and teenagers.', slug:'kids-gift', href:'/gallery/kids-gift', src:'/images/gallery/kids-gift/06%20-%20Tumbler%20and%20Luggage%20Tag%20Combo.jpg?v=2', alt:'A glass tumbler and luggage tag personalised with the name Ananya' },
  { n:'06', title:'Others', desc:'Creatively curated Invitations, QR Scanners, Acrylic Tokens and more', slug:'launch-invites', href:'/gallery/launch-invites', oneLine:true, src:'/images/covers/launch-invites-hanging-qr-standee.jpg', alt:'A hanging wooden QR code standee with Instagram, WhatsApp and Google review codes' },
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

export const visualJournalItems = [
 { src: '/images/journal/01-cycle-clock-pen-stand.jpg', alt: 'A gold cycle desk clock with a pen stand basket', label: 'Desk accents', width: 196, height: 146, rotation: -5, orbitX: 0.37, orbitY: 0.35, startAngle: 0, duration: 24, delay: 0, objectPosition: 'center 50%' },
 { src: '/images/journal/02-copper-bottles-and-tumblers.jpg', alt: 'Copper bottles, tumblers and printed copper boxes', label: 'Copper collection', width: 172, height: 166, rotation: 4, orbitX: 0.45, orbitY: 0.32, startAngle: 28, duration: 21, delay: 0.2, objectPosition: 'center 50%' },
 { src: '/images/journal/03-elephant-print-tablet-sleeve.jpg', alt: 'A navy tablet sleeve printed with decorated Indian elephants', label: 'Tablet sleeves', width: 172, height: 166, rotation: 2, orbitX: 0.52, orbitY: 0.40, startAngle: 55, duration: 27, delay: 0.5, objectPosition: 'center 50%' },
 { src: '/images/journal/04-personalised-passport-cover.jpg', alt: 'A maroon leather passport cover with a gold plane and the name Megha', label: 'Travel essentials', width: 196, height: 146, rotation: -7, orbitX: 0.36, orbitY: 0.44, startAngle: 83, duration: 19, delay: 0.1, objectPosition: 'center 50%' },
 { src: '/images/journal/05-diary-and-glass-tumbler-set.jpg', alt: 'A gift box with a logo diary and a glass tumbler personalised for Ankit Jain', label: 'Corporate combos', width: 196, height: 146, rotation: 5, orbitX: 0.48, orbitY: 0.29, startAngle: 111, duration: 26, delay: 0.4, objectPosition: 'center 50%' },
 { src: '/images/journal/06-self-affirmation-frame.jpg', alt: 'A rainbow self-affirmation frame personalised for Amaira', label: 'Affirmation frames', width: 150, height: 188, rotation: -3, orbitX: 0.40, orbitY: 0.38, startAngle: 138, duration: 22, delay: 0.3, objectPosition: 'center 50%' },
 { src: '/images/journal/07-rainbow-acrylic-clock.jpg', alt: 'A clear acrylic clock with a rainbow and the names Aashhi and Vidhushi', label: 'Name clocks', width: 172, height: 166, rotation: 6, orbitX: 0.53, orbitY: 0.34, startAngle: 166, duration: 29, delay: 0.6, objectPosition: 'center 50%' },
 { src: '/images/journal/08-birthday-return-gift-tray.jpg', alt: 'A personalised wooden tray with a diary, pen and luggage tag for Hayasya', label: 'Return favours', width: 172, height: 166, rotation: -4, orbitX: 0.34, orbitY: 0.42, startAngle: 194, duration: 20, delay: 0.15, objectPosition: 'center 50%' },
 { src: '/images/journal/09-family-crossword-frame.jpg', alt: 'A Kedia family crossword frame from a Gujarat trip', label: 'Crossword frames', width: 172, height: 166, rotation: 3, orbitX: 0.47, orbitY: 0.45, startAngle: 222, duration: 25, delay: 0.45, objectPosition: 'center 50%' },
 { src: '/images/journal/10-memories-board-with-clock.jpg', alt: 'A wooden memories board with photo pegs and a clock for a networking forum', label: 'Memory boards', width: 150, height: 188, rotation: -6, orbitX: 0.39, orbitY: 0.27, startAngle: 249, duration: 18, delay: 0.25, objectPosition: 'center 50%' },
 { src: '/images/journal/11-convenor-trophy.jpg', alt: 'A convenor trophy for a CA members box cricket tournament', label: 'Tournament trophies', width: 196, height: 146, rotation: 1, orbitX: 0.50, orbitY: 0.37, startAngle: 277, duration: 28, delay: 0.55, objectPosition: 'center 50%' },
 { src: '/images/journal/12-man-of-the-match-trophy.jpg', alt: 'An acrylic man of the match trophy with a money plant tube', label: 'Match awards', width: 150, height: 188, rotation: 7, orbitX: 0.43, orbitY: 0.31, startAngle: 305, duration: 23, delay: 0.35, objectPosition: 'center 50%' },
 { src: '/images/journal/13-gratitude-plaque.jpg', alt: 'A hanging gratitude plaque from a special school managing committee', label: 'Appreciation plaques', width: 150, height: 188, rotation: -2, orbitX: 0.41, orbitY: 0.41, startAngle: 332, duration: 26, delay: 0.05, objectPosition: 'center 50%' },
] as const
// Main menu. Items with `children` open a dropdown (desktop) or an expandable group (mobile menu).
export type NavLink = { label: string; href: string }
export type NavItem = NavLink & { children?: NavLink[] }
// Phone, email, address and Instagram, used by the Contact page and the footer.
const address = ['141, Vrindavan Vihar,', 'DCM, Ajmer Road,', 'Jaipur, Rajasthan – 302019']
export const contactDetails = {
 phones: [{ label: '98298-88814', href: 'tel:+919829888814' }, { label: '95710-08844', href: 'tel:+919571008844' }],
 email: 'thoughtfultokenspvt@gmail.com',
 // Number that enquiry forms open a WhatsApp chat with (country code, no + or spaces).
 whatsapp: '919829888814',
 address,
 mapHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.join(' '))}`,
 instagram: { handle: '@thoughtfultokenspvt.ltd', href: 'https://www.instagram.com/thoughtfultokenspvt.ltd/' },
}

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

// Testimonials shown on /testimonials, word for word as clients sent them (emojis included; only spelling mistakes corrected).
// name: who wrote it, if known.
export type Testimonial = { quote: string; name?: string }
export const testimonials: Testimonial[] = [
 { name: 'Arpita', quote: 'Absolutely in love with these personalized tumblers! 🥹✨\n\nThey turned out even more beautiful than I imagined — neat, classy, affordable, and made on such short notice. Thank you, @Sneha, for adding such a special personal touch to my daughter’s birthday.' },
 { name: 'Pragya', quote: 'It was superb' },
 { name: 'Sanjay Kabra', quote: 'Received beautiful personalised gift 🎁... it’s awesome 🤩\nThank you' },
 { name: 'Shivani', quote: 'Thank you so much ! Sneha, for the lovely customised standees and logo-printed tissues. Everything turned out beautifully! Really appreciate the quality, finishing and attention to detail. It was a pleasure getting these customised through you.' },
 { name: 'Nikita', quote: 'Kids loved the return favours' },
 { name: 'Nidhi', quote: 'Thanks received\nNice Printed' },
 { name: 'Archana', quote: 'Thank you so much 🥰\n@thoughtfultokenspvt.ltd\nFor the Beautiful\nCustomised gift 🥰\nLoving it❤️' },
 { name: 'Kapil Gupta', quote: 'Received it today.  Very nice, thank you' },
 { name: 'Megha', quote: 'Thanks for the beautiful gifts 🎁' },
 { quote: 'Must appreciate the beautiful memento crafted by @thoughtfultokenspvt.ltd' },
 { name: 'Aishwarya', quote: 'Bahot acha di😍' },
 { name: 'Pooja, Nagpur', quote: 'Passport covers received they loved it thank u so much' },
 { name: 'Arpita', quote: 'I absolutely loved the personalised paper napkins created for my birthday! ✨ I shared my own design, and @Sneha executed it beautifully and exactly the way I had envisioned. The quality and finish were lovely, and they added such a chic, personalised touch to the celebrations♥️\n\nThank you, @sneha, for bringing my design to life so beautifully! 🥂' },
 { name: 'Ani', quote: 'Thank you Thoughtful Tokens for such beautiful mementos' },
 { name: 'Garima', quote: 'Thank you Thoughtful Tokens for this lovely piece' },
 { name: 'Dr. Nidha', quote: 'Such natural candid while flaunting beautiful mementos by none other than @thoughtfultokenspvt.ltd .\n@ca.snehaparwal you are so creative ❤️' },
 { name: 'Shivani', quote: 'Such a beautiful and thoughtful token of love' },
 { name: 'Suman', quote: 'Loved them Di! 😍' },
 { name: 'Bhumika', quote: 'Thank you @Sneha for making personalised notepads for teachers day within two day span !!\nSo Cooperative and helpful\nLoved her work ❤️.\nMust Try for Gifting' },
 { name: 'Archana', quote: 'Received 🥰\nAnd it’s\nBeautifullllllll🥰🥰\nLoved it 🥰' },
 { name: 'Shipra', quote: 'Loved this❤️❤️ Truly Awesome' },
 { name: 'Megha', quote: 'Review Alert ‼️\n\nThank you @Sneha for the beautiful vision board for my daughter’s bday.\nEveryone loved the personalised touch added by you.\n\nLove 💕 your designs and promptness always.' },
 { name: 'Gaurav', quote: 'Thank you so much for the gift\nThey are very nice' },
 { name: 'Megha', quote: 'N I owe a big one to u\nLove u loads Sneha' },
 { name: 'Rohit', quote: 'The mementos were admired by all. Keep the great work doing @ca.snehaparwal' },
 { name: 'Archana', quote: 'Wow thank you' },
 { name: 'Prashant', quote: 'Parcel rec Bahoot hi accha lag raha hai' },
 { name: 'Chetna', quote: 'Thank you, Sneha, for the amazing quality and such a beautiful customized gift. I truly loved it!\n\nI would highly recommend everyone to give this thoughtful token of love a try. Thank you so much! ❤️' },
 { name: 'Anushka', quote: 'Pretty 😍' },
 { name: 'Arpita', quote: 'I really really loved the gift🎁' },
 { name: 'Pratibha', quote: 'Such a  beautiful and thoughtful love of token all thanks to🫶\n@thoughtfultokenspvt.ltd' },
 { name: 'Survi', quote: 'Loved it thank you so much 🥰' },
 { name: 'Shilpa', quote: 'Beautiful 😍' },
 { name: 'Shagun', quote: 'Thank you so much @Sneha for always providing me with such amazing scanners... always delivering the bestest possible 😍' },
 { name: 'Priyanka', quote: 'Thank you so much! Really grateful' },
 { name: 'Sandeep', quote: 'Thanks to you also for mementos' },
 { name: 'Apeksha', quote: 'Hey bhabhi\nThanks a lot for the wonderful customised gift...\nThe hamper gave me lots of memories\nThanks a ton' },
 { name: 'Akash', quote: 'Perfect ❤️' },
 { name: 'Shishir', quote: 'Frame was liked by everyone\neveryone appreciated the Concept' },
 { name: 'Pratibha', quote: 'Hi di\nThank you so much for the amazing and thoughtful gift …means a lot ..\nThe way u customised it especially for us …thank u from bottom of my heart ❤️' },
 { name: 'Rohit', quote: 'Good going' },
 { name: 'Sakshi', quote: 'Thank you for the thoughtful Rakhi! ❤️ The personalised gift made it even more special🥰' },
 { name: 'Ankush', quote: 'Awesome. Sabko badiya lage!' },
 { name: 'Meera', quote: 'Thank you so much for the fun filled party!! Had an awesome evening!! Lovely gifts too✨' },
 { name: 'Dilip', quote: 'Received. Superb.\nVery clean and neat!!' },
 { name: 'Pragya', quote: 'Everyone absolutely loved the passport covers. Thank you so much for such prompt and thoughtful service.' },
 { quote: 'Dear Gaurav\nYou have procured excellent memento in the conference\n\nPlease share the name and number of vendor of memento' },
]






