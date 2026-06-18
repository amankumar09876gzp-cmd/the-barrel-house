import { 
  Room, 
  RoomCategory, 
  GalleryItem, 
  VideoItem, 
  BlogPost, 
  Amenity, 
  LuxuryOffer, 
  EventService, 
  Testimonial, 
  FAQ, 
  RestaurantItem, 
  HomepageContent, 
  SEOMetadata, 
  SMTPSettings,
  BookingInquiry,
  ContactRequest
} from './types';

export const INITIAL_ROOM_CATEGORIES: RoomCategory[] = [
  { id: 'cat-1', name: 'Executive Suites', description: 'Immersive luxury tailored for high-profile travelers and corporate elites.' },
  { id: 'cat-2', name: 'Deluxe Stays', description: 'Charming comfort blended with bespoke hospitality design.' },
  { id: 'cat-3', name: 'Presidential Suites', description: 'The pinnacle of exclusivity, offering sweeping views and private butler service.' }
];

export const INITIAL_ROOMS: Room[] = [
  {
    id: 'room-executive',
    name: 'Executive Sanctuary Suite',
    description: 'Perfected for business magnates and refined travelers, featuring an integrated walnut workstation, customized automated climate control, high-end Italian upholstery, and direct private concierge line. A marble bar area presents craft bitters, making it truly reminiscent of old-world sophistication.',
    category: 'Executive Suites',
    size: '55 sq m / 592 sq ft',
    bedType: 'Custom California King-Size',
    capacity: '2 Adults, 1 Child',
    amenities: ['24/7 Butler Service', 'High-Speed Wi-Fi 6', '4K Smart Mirror TV', 'Espresso Atelier Bar', 'En-suite Luxury Tub', 'Pillow Concierge Menu'],
    images: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true
  },
  {
    id: 'room-deluxe',
    name: 'Deluxe Heritage Chamber',
    description: 'Imbued with classic charm and warm visual elements, the Chamber embraces you with beautiful mood-lighting, thick hand-woven rugs, and panoramic glass vistas overlooking beautifully landscaped private micro-gardens. Ideal for couples seeking a tranquil and romantic getaway.',
    category: 'Deluxe Stays',
    size: '42 sq m / 452 sq ft',
    bedType: 'Plush King-Size Bedding',
    capacity: '2 Adults',
    amenities: ['Smart Climate Control', 'Ultra-premium sound system', 'Organic bath products', '24-hour room service', 'Fully Stocked Premium Pantry'],
    images: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true
  },
  {
    id: 'room-premium',
    name: 'Premium Horizon Vista Room',
    description: 'Gazing through absolute ceiling-to-floor soundproof smart-glass windows, guests are treated to direct views of the skyline. Elegantly layered in muted charcoal, deep copper, and signature gold trims, this premium room offers both spacious luxury and contemporary digital-nomad convenience.',
    category: 'Deluxe Stays',
    size: '48 sq m / 516 sq ft',
    bedType: 'Super King-Size Imperial',
    capacity: '2 Adults, 2 Children',
    amenities: ['Breathtaking Skyline View', 'Automated blackout drapes', 'Walk-in rain shower', 'Personal Digital Valet', 'Fresh Flower Service'],
    images: [
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: false
  },
  {
    id: 'room-suite',
    name: 'The Barrel House Presidential Suite',
    description: 'Our crown jewel. Spanning a sprawling footprint with separate living salon, private chef counter, customized massage lounge, and an open-sky terrace featuring a heated plunge pool. This suite represents the sheer heights of upscale hospitality, curated for state leaders, icons, and exquisite celebrations.',
    category: 'Presidential Suites',
    size: '120 sq m / 1,291 sq ft',
    bedType: 'Grand Emperor Memory-Pocket King',
    capacity: '4 Adults',
    amenities: ['Dedicated Chef & Sommelier', 'Private Skydome Plunge Pool', 'Biometric Security Foyer', 'Private Airport Chauffeur', 'Surround Sound Media Lounge', 'Rare Spirit collection access'],
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true
  }
];

export const INITIAL_RESTAURANT_CONTENT: RestaurantItem[] = [
  {
    id: 'dining-fine',
    name: 'The Reserve Tasting Room',
    description: 'An elite multi-sensory culinary saga curated by Michelin-star culinary designers. Each course is paired with aging reserve spirits and vintage nectars in a dimly glowing, high-contrast gold lounge environment.',
    diningType: 'Fine Dining',
    timing: '06:30 PM - 11:30 PM (Prior inquiry mandatory)',
    dressCode: 'Black Tie / Evening Formal',
    signatureDish: 'Smoked Truffle Filet & Aged Oak Barrel Dessert',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80',
    menuItems: [
      { name: 'Cold-Smoked Lobster Tartare', description: 'Adorned with gold leaf, white sturgeon caviar, citrus oil infusion.', tag: 'Appetizer' },
      { name: 'Slow-Aged Tenderloin of Wagyu', description: 'Sous-vide with charred rosemary, reduction of estate vintage port brew.', tag: 'Entrée' },
      { name: 'The Golden Barrel Cacao Dome', description: 'Dark single-origin chocolate shell cracked open with warm salted caramel sauce.', tag: 'Dessert' }
    ]
  },
  {
    id: 'dining-family',
    name: 'Atrium Artisan Bistro',
    description: 'A warm, relaxed atmosphere for gourmet family get-togethers. Blending multi-cuisine favorites with artisanal methods, charcoal ovens, and classic recipes that charm everyone.',
    diningType: 'Family Dining',
    timing: '07:00 AM - 10:30 PM',
    dressCode: 'Smart Casual',
    signatureDish: 'Charcoal-Fired Artisan Feast Boards',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    menuItems: [
      { name: 'Wild Mushroom Flatbread', description: 'Freshly stretched sourdough, truffle aioli, farm-fresh mozzarella.', tag: 'Appetizer' },
      { name: 'Rosemary-Crusted Roasted Poulet', description: 'Served with heritage fingerling copper potatoes, caramelized baby heirloom carrots.', tag: 'Entrée' },
      { name: 'Rich Bourbon Vanilla Crème Brûlée', description: 'With macerated blackberries and crisp golden sugarcane crystal sheets.', tag: 'Dessert' }
    ]
  },
  {
    id: 'dining-corporate',
    name: 'Executive Boardroom Lounge',
    description: 'An architectural marvel designed for corporate leaders. Seamless technical integration combined with private tables allows quick meetings over exquisite bento-style fine bites, single-malts, and cold presses.',
    diningType: 'Corporate Dining',
    timing: '11:30 AM - 09:00 PM',
    dressCode: 'Business Professional',
    signatureDish: 'Elite Business Bento & Single-Malt Flight',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80',
    menuItems: [
      { name: 'Artisanal Smoked Salmon Carpaccio', description: 'Capers, compressed cucumber dill discs, preserved lemon.', tag: 'Light Bite' },
      { name: 'Pan-Seared Chilean Sea Bass', description: 'Over saffron risotto counter, ginger-lemongrass dashi reduction.', tag: 'Main' }
    ]
  },
  {
    id: 'dining-private',
    name: 'Celestial Alcove Private Dinners',
    description: 'Intimate exclusive dining cells completely shrouded in lush sound-absorbing velvet and starlight mood-lighting. Your personal butler coordinates an unforgettable custom menu crafted on demand.',
    diningType: 'Private Dining',
    timing: 'By Exclusive Reservation Only',
    dressCode: 'Elegant Attire',
    signatureDish: 'Custom Curated Multi-Course Omnivore/Vegan Opera',
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1200&q=80',
    menuItems: [
      { name: 'The Seasonal Gastronomy Opera', description: 'Tailored 7-course live menu created uniquely for the booking party by our master chef.', tag: 'Curated' }
    ]
  }
];

export const INITIAL_EVENTS: EventService[] = [
  {
    id: 'event-wedding',
    title: 'Gala & Evening Celebrations',
    description: 'Host mesmerizing receptions, milestone birthdays, or elite wedding afterparties in a space optimized for high-end acoustic balance, custom golden accent drapes, and customized staging configurations.',
    capacity: 'Up to 350 Guests',
    services: ['Luxury Floral Scenovision', 'State-of-the-Art Line Array Audio', 'Custom-tailored Gala Banquet Catering', 'Dedicated Guest VIP Valet Parking', 'On-Site Celebration Coordinators'],
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'event-corporate',
    title: 'Prestigious Corporate Summits',
    description: 'Project absolute brand authority by hosting your next dynamic annual board meeting, tech keynote pitch, or premium networking roundtable with high-frame-rate screens, private breakrooms, and secure fiber-optic channels.',
    capacity: 'Up to 150 Guests',
    services: ['4K Video-Wall Projection', 'Secure Global Satellite Broadcast Sync', 'Bespoke Executive Dining Menus', 'Multi-Language Live Interpretation Booths', 'Ultra-Private VIP Holding Lounge'],
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'event-private',
    title: 'Intimate Anniversary Dinners',
    description: 'Honor profound milestones with premium micro-gatherings. Combining handpicked live acoustic string pairings, rare spirits tasting tables, and private entry points to maintain supreme security and discretion.',
    capacity: '10 to 45 Guests',
    services: ['Handmade Calligraphy Menu Design', 'Custom Aged Spirit Flights', 'Pianist or Harpist Live Performance', 'Professional Cinematic Photographer', 'Secret VVIP Secure Access Gated Foyer'],
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'event-gatherings',
    title: 'Signature Elite Socials',
    description: 'Host art previews, high-fashion launches, or exclusive premium gatherings. The modern layout fits sleek champagne counters and interactive media showcases seamlessly.',
    capacity: '50 to 120 Guests',
    services: ['Champagne Butler Towers', 'Bespoke Mood Dynamic Uplighting', 'Interactive Hologram Projectors', 'Decadent Canapé Hors d’oeuvres', 'Ambient DJ Lounge Setup'],
    image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1200&q=80'
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  { id: 'gal-1', url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80', category: 'exterior', title: 'The Grand Facade', description: 'Noble structural silhouette highlighting classical architectural symmetry illuminated under twilight gold beams.', order: 1 },
  { id: 'gal-2', url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80', category: 'rooms', title: 'Executive Sanctuary', description: 'Lavish interior showcasing integrated velvet partitions and warm-toned LED profiles.', order: 2 },
  { id: 'gal-3', url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80', category: 'dining', title: 'The Tasting Board', description: 'A close-up view of handpicked culinary mastery presented on tailored stoneware.', order: 3 },
  { id: 'gal-4', url: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80', category: 'reception', title: 'The Golden Foyer', description: 'High ceilings clad in brass mesh, where guests are welcomed into instant comfort.', order: 4 },
  { id: 'gal-5', url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80', category: 'party_hall', title: 'Varanasi Celebration Salon', description: 'Draped in golden lighting and modern banquet styling, prepared for a magnificent social.', order: 5 },
  { id: 'gal-6', url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80', category: 'guest_experience', title: 'Infinity Plunge', description: 'Guests unwinding beside the master pool reflecting the starlit sky.', order: 6 },
  { id: 'gal-7', url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80', category: 'rooms', title: 'Deluxe Heritage Chamber', description: 'Plush bedding layered with premium Egyptian linen.', order: 7 },
  { id: 'gal-8', url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80', category: 'dining', title: 'Aged Spirits cabinet', description: 'Handcrafted bourbon bottles nestled in warm oak cabinets.', order: 8 }
];

export const INITIAL_VIDEOS: VideoItem[] = [
  { id: 'vid-1', title: 'The Barrel House Immersive Experience', url: 'https://www.w3schools.com/html/mov_bbb.mp4', thumbnail: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=500&q=80' },
  { id: 'vid-2', title: 'Culinary Masterpieces Behind the Scenes', url: 'https://www.w3schools.com/html/mov_bbb.mp4', thumbnail: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=500&q=80' }
];

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'The Golden Art of Hospitality: Modernizing the Guest Journey',
    content: 'Luxury is not merely defined by premium marble fixtures and high thread counts; it resides deep in the silent, anticipator-rich details that acknowledge a guest before they formulate an active request. At The Barrel House, we cultivate of highly localized bespoke journeys. This narrative explores our pursuit of personalized service, from pillow scents customized to biometric sleeping preferences to dining schedules curated through close conversation with the head chef. Here, classic luxury meets contemporary tech in a balanced dance...',
    excerpt: 'Explore how personalized butler service, customized pillow menus, and predictive hospitality are transforming the luxury hotel experience.',
    featuredImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
    author: 'Chef Sommelier Rajesh',
    date: 'June 10, 2026',
    tags: ['Hospitality', 'Luxury Travel', 'Bespoke Experience'],
    readTime: '4 min'
  },
  {
    id: 'blog-2',
    title: 'Designing Fine Dining: The Intricacies of Flavor & Barrel Aging',
    content: 'When smoke is captured inside an oak vessel and released slowly over premium cured steak dining plates, several chemical transformations take place. The charcoal elements bind with natural fats to release rich, buttery caramel notes. Our signature Reserve Tasting Room harnesses these specific chemical pathways to craft memorable menus. We explain the process of wood selections, the charring of barrels, and why our local guests find each tasting course to be an inspiring symphony for the senses...',
    excerpt: 'Uncover the culinary secrets of smoked truffle fillets, aged malt menus, and sensory culinary staging in our elite tasting rooms.',
    featuredImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
    author: 'Master Chef de Cuisine',
    date: 'May 28, 2026',
    tags: ['Fine Dining', 'Gastronomy', 'Oak Smoked'],
    readTime: '6 min'
  },
  {
    id: 'blog-3',
    title: 'Curating Unforgettable Anniversaries and Event Venues',
    content: 'The architectural acoustics of event halls dictate how memories are formed. If the music echoes too aggressively, the guest retreats inward; if too flat, the mood dies. Balancing elegant acoustic wood paneling with soft silk drapes creates the ultimate environment. This post reviews structural design tips for celebratory venues looking to provide maximum emotional warmth and privacy for family and guests...',
    excerpt: 'A deep dive into acoustic elegance, golden ratio seating, and personalized catering coordination for high-society socials.',
    featuredImage: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
    author: 'Gala Host Priya',
    date: 'April 15, 2026',
    tags: ['Event design', 'Party Hall', 'Elite Socials'],
    readTime: '5 min'
  }
];

export const INITIAL_AMENITIES: Amenity[] = [
  { id: 'am-1', name: 'Free High-Speed WiFi 6', iconName: 'Wifi', category: 'Hotel', description: 'Enterprise-grade wireless coverage throughout the estate.' },
  { id: 'am-2', name: 'Zoned Air Conditioning', iconName: 'Wind', category: 'Room', description: 'Automated whisper-quiet climate control with clean-air filtration.' },
  { id: 'am-3', name: '4K Ambient Smart TV', iconName: 'Tv', category: 'Room', description: 'Connected entertainment with pre-authenticated luxury streaming catalogs.' },
  { id: 'am-4', name: 'Personalized Butler Service', iconName: 'UserCheck', category: 'Room', description: 'Bespoke 24-hour single-point-of-contact support and packing help.' },
  { id: 'am-5', name: 'Fine Dining Restaurant', iconName: 'Utensils', category: 'Dining', description: 'World-class gastronomy rooms and master reserve aging spirits.' },
  { id: 'am-6', name: 'Secure Private Parking', iconName: 'Car', category: 'Hotel', description: 'Secured gated lot with active biometric validation and EV rapid charger ports.' },
  { id: 'am-7', name: 'Acoustic Sound-Proofed Event Space', iconName: 'Calendar', category: 'Hotel', description: 'Exquisite banquets and boardrooms optimized for maximum audio/video fidelity.' },
  { id: 'am-8', name: 'Daily Luxury Housekeeping', iconName: 'Sparkles', category: 'Room', description: 'Twice-daily room configuration with turn-down amenities.' }
];

export const INITIAL_OFFERS: LuxuryOffer[] = [
  { id: 'off-1', title: 'The Royal Welcome Greeting', description: 'Enjoy complimentary premium flight transfers and champagne upon your arrival.', validity: 'Ongoing Promotion', code: 'ROYALWELCOME' },
  { id: 'off-2', title: 'Artisanal Tasting Masterclass', description: 'Dedicated personal cooking presentation and single-malt tasting inside the Master Reserve lounge included with suite bookings.', validity: 'Bespoke Private Offer', code: 'BARRELTASTE' }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  { id: 'tes-1', author: 'Vikramaditya Birla', role: 'Chairman, Birla Capital Holdings', rating: 5, content: 'The Barrel House redefine luxury. The privacy level in the Executive Sanctuary was absolute. The staff treated my security team and family with stellar hospitality. Every meal was masterfully crafted. An incredible gem in Varanasi for premium stays.', date: 'June 01, 2026', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
  { id: 'tes-2', author: 'Elena Rostova', role: 'Globetrotting Luxury Columnist', rating: 5, content: 'I have evaluated properties from Geneva to Tokyo. Understated elegance radiates from every corner of this building. There are no tacky flashing screens, only soothing golden wood, and incredible, predictive service. The private tasting alcove was breathtaking.', date: 'May 12, 2026', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
  { id: 'tes-3', author: 'Aditya Sen', role: 'Managing Director, TechVanguard', rating: 5, content: 'We organized a corporate leadership retreat here. The technological capability, board meeting space acoustics, and post-conference private dining were perfect. It streamlined our retreat beautifully. Book with complete confidence.', date: 'March 19, 2026', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80' }
];

export const INITIAL_FAQS: FAQ[] = [
  { id: 'faq-1', question: 'How can I secure a reservation at The Barrel House?', answer: 'To protect the privacy of our distinguished guests, we operate purely on inquiry-based booking. Simply click on "Book Now" or "Enquire Now" on any room or dining feature, submit your contact parameters, and our dedicated concierge concierge team will contact you within the hour.', category: 'booking' },
  { id: 'faq-2', question: 'What is the dress code policy for the Reserve Tasting Room?', answer: 'We preserve an exquisite evening formal / black-tie attire standard inside our primary fine dining spaces to ensure the ambiance remains cohesive. Casual wear is warmly welcomed at our Atrium Artisan Bistro during regular daytime hours.', category: 'dining' },
  { id: 'faq-3', question: 'Do you design custom events and celebrations?', answer: 'Absolutely. We support tailor-made wedding banquets, corporate roundtables, product launches, and personal milestones. All bookings include an on-site celebration coordinator who coordinates security, acoustics, and chef menus.', category: 'event' },
  { id: 'faq-4', question: 'Where is the property situated?', answer: 'The Barrel House is situated in a premium accessible district of Varanasi, close to DLW, Chitaipur, and BHU. It is designed to act as an oasis of absolute calm, offering secured private parking and 24/7 client security.', category: 'facilities' }
];

export const DEFAULT_HOMEPAGE_CONTENT: HomepageContent = {
  logoName: 'THE BARREL HOUSE',
  tagline: 'Stay • Dine • Celebrate',
  shortDescription: 'The Barrel House is a premium luxury hotel, restaurant, and event destination offering elegant rooms, fine dining, modern amenities, and exceptional hospitality.',
  detailedAbout: 'Welcome to an oasis of elite design and exceptional hospitality. Rooted in the rich cultural backdrop of Varanasi yet speaking directly to modern international architectural standards, The Barrel House stands as a monument to tasteful craftsmanship. We accommodate premium luxury travelers, high-profile corporate delegates, gourmet enthusiasts, and milestone celebrations. Our facilities are curated carefully to respect your desire for flawless utility, quiet, and comfort. Step inside, let the outside noise fade, and experience absolute peace.',
  aboutImage1: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
  aboutImage2: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80',
  addressLines: [
    'The Barrel House Estate',
    'Chitaipur-DLW Luxury Avenue',
    'Near Banaras Hindu University (BHU)',
    'Varanasi, Uttar Pradesh, PIN 221005',
    'India'
  ],
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
  email: 'concierge@thebarrelhousehotel.com',
  googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.3789427301053!2d82.9554316!3d25.2678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e3230c1be7b11%3A0xe5108cbafb0df1f3!2sBanaras%20Hindu%20University!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  bannerImages: [
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80'
  ]
};

export const DEFAULT_SEO_METADATA: SEOMetadata = {
  metaTitle: 'The Barrel House | Luxury Hotel, Fine Dining & Events Varanasi',
  metaDescription: 'Book your elite stay at The Barrel House, Varanasi. Offering premium California King suites, private Michelin-inspired tasting rooms, and acoustic banquets near BHU, DLW, and Chitaipur.',
  ogTitle: 'The Barrel House Hotel, Restaurant & Event Space',
  ogDescription: 'Experience five-star luxury hospitality under one roof. Stay, dine, and celebrate with state-of-the-art automation and unmatched privacy.',
  ogImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
  keywords: [
    'The Barrel House',
    'The Barrel House Hotel',
    'Luxury Hotel Varanasi',
    'Best Hotel in Varanasi',
    'Premium Hotel Varanasi',
    'Hotel Near BHU',
    'Hotel Near Chitaipur',
    'Hotel Near DLW',
    'Hotel Booking Varanasi',
    'Luxury Rooms Varanasi',
    'Fine Dining Restaurant Varanasi',
    'Party Hall Varanasi',
    'Event Venue Varanasi'
  ]
};

export const DEFAULT_SMTP_SETTINGS: SMTPSettings = {
  host: 'smtp.luxuryhotelrelay.com',
  port: 587,
  username: 'notifier@thebarrelhousehotel.com',
  sender: 'concierge-alerts@thebarrelhousehotel.com',
  testEmailStatus: 'Not Verified (Simulation Ready)'
};

export const INITIAL_BOOKINGS: BookingInquiry[] = [
  {
    id: 'bk-1',
    customerName: 'Samrath Goenka',
    customerEmail: 'samrath.g@goenkagroup.com',
    customerPhone: '+91 99001 22334',
    serviceType: 'room',
    checkIn: '2026-07-15',
    checkOut: '2026-07-20',
    guests: 2,
    selectedItemName: 'The Barrel House Presidential Suite',
    status: 'pending',
    notes: 'Requires dual VIP security shuttle alignment and a gluten-free private pantry roster.',
    timestamp: '2026-06-17T02:30:00-07:00'
  },
  {
    id: 'bk-2',
    customerName: 'Maya Kapoor',
    customerEmail: 'maya.kapoor@cinevibe.co.in',
    customerPhone: '+91 88776 55443',
    serviceType: 'restaurant',
    bookingDate: '2026-06-25T19:30',
    guests: 4,
    selectedItemName: 'The Reserve Tasting Room',
    status: 'confirmed',
    notes: 'Celebrating high-profile movie signing. Chef choice reserve steak selection aligned.',
    timestamp: '2026-06-16T15:10:00-07:00'
  }
];

export const INITIAL_CONTACTS: ContactRequest[] = [
  {
    id: 'ct-1',
    name: 'Anjali Sharma',
    email: 'anjali.s@designstudio.in',
    phone: '+91 77665 44332',
    subject: 'Gala Gathering Collaboration Booking',
    message: 'Hello, we are hoping to inspect the party hall and premium courtyard to capture high-fashion catalog layouts. Please connect us with your Events Coordinator.',
    status: 'unread',
    timestamp: '2026-06-17T01:45:00-07:00'
  }
];
