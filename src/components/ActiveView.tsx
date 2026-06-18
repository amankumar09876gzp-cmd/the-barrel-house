import React, { useState } from 'react';
import { 
  Wifi, Wind, Tv, UserCheck, Utensils, Car, Calendar, Sparkles, Star, MapPin, 
  Mail, Phone, Clock, Search, BookOpen, Heart, ChevronRight, Check, CheckCircle2,
  X, AlertCircle, MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Room, RestaurantItem, EventService, GalleryItem, BlogPost, Amenity, 
  Testimonial, FAQ, BookingInquiry, ContactRequest, HomepageContent, SEOMetadata 
} from '../types';

interface ActiveViewProps {
  id: string; // Current view tag
  rooms: Room[];
  restaurant: RestaurantItem[];
  events: EventService[];
  gallery: GalleryItem[];
  blogs: BlogPost[];
  amenities: Amenity[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  homepageContent: HomepageContent;
  seoMetadata: SEOMetadata;
  onSubmitBooking: (booking: Omit<BookingInquiry, 'id' | 'status' | 'timestamp'>) => void;
  onSubmitContact: (contact: Omit<ContactRequest, 'id' | 'status' | 'timestamp'>) => void;
  setActiveView: (view: string) => void;
  onOpenBookingModal: (itemName?: string) => void;
  bookingFormPreloadItem?: string;
  setBookingFormPreloadItem: (item: string) => void;
}

export default function ActiveView({
  id,
  rooms,
  restaurant,
  events,
  gallery,
  blogs,
  amenities,
  testimonials,
  faqs,
  homepageContent,
  seoMetadata,
  onSubmitBooking,
  onSubmitContact,
  setActiveView,
  onOpenBookingModal,
  bookingFormPreloadItem,
  setBookingFormPreloadItem
}: ActiveViewProps) {

  // Gallery view State
  const [galleryFilter, setGalleryFilter] = useState<string>('all');
  const [selectedGalleryImg, setSelectedGalleryImg] = useState<string | null>(null);

  // FAQ Expanded State
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  // Blog Detail State
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);

  // Contact Form Inputs
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactSubject, setContactSubject] = useState('Room Inquiry');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  // Dedicated Booking Page Form Inputs
  const [bookServiceType, setBookServiceType] = useState<'room' | 'restaurant' | 'event'>('room');
  const [bookSelectedItem, setBookSelectedItem] = useState('');
  const [bookName, setBookName] = useState('');
  const [bookEmail, setBookEmail] = useState('');
  const [bookPhone, setBookPhone] = useState('');
  const [bookCheckIn, setBookCheckIn] = useState('');
  const [bookCheckOut, setBookCheckOut] = useState('');
  const [bookGuests, setBookGuests] = useState(1);
  const [bookNotes, setBookNotes] = useState('');
  const [bookSuccess, setBookSuccess] = useState(false);

  // Set selected item on first load or drop-down change
  const handleServiceTypeChange = (type: 'room' | 'restaurant' | 'event') => {
    setBookServiceType(type);
    if (type === 'room' && rooms.length > 0) setBookSelectedItem(rooms[0].name);
    else if (type === 'restaurant' && restaurant.length > 0) setBookSelectedItem(restaurant[0].name);
    else if (type === 'event' && events.length > 0) setBookSelectedItem(events[0].title);
  };

  // Pre-populate if preset from elsewhere
  useState(() => {
    if (bookingFormPreloadItem) {
      // Find what type it is
      const matchesRoom = rooms.some(r => r.name === bookingFormPreloadItem);
      const matchesRest = restaurant.some(r => r.name === bookingFormPreloadItem);
      const matchesEvent = events.some(e => e.title === bookingFormPreloadItem);

      if (matchesRoom) {
        setBookServiceType('room');
        setBookSelectedItem(bookingFormPreloadItem);
      } else if (matchesRest) {
        setBookServiceType('restaurant');
        setBookSelectedItem(bookingFormPreloadItem);
      } else if (matchesEvent) {
        setBookServiceType('event');
        setBookSelectedItem(bookingFormPreloadItem);
      } else {
        setBookSelectedItem(bookingFormPreloadItem);
      }
    } else {
      if (rooms.length > 0) setBookSelectedItem(rooms[0].name);
    }
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMsg) return;
    onSubmitContact({
      name: contactName,
      email: contactEmail,
      phone: contactPhone,
      subject: contactSubject,
      message: contactMsg
    });
    setContactSuccess(true);
    // Reset Form
    setContactName('');
    setContactEmail('');
    setContactPhone('');
    setContactMsg('');
    setTimeout(() => setContactSuccess(false), 5000);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookName || !bookEmail || !bookPhone || !bookSelectedItem) return;
    
    onSubmitBooking({
      customerName: bookName,
      customerEmail: bookEmail,
      customerPhone: bookPhone,
      serviceType: bookServiceType,
      checkIn: bookServiceType === 'room' ? bookCheckIn : undefined,
      checkOut: bookServiceType === 'room' ? bookCheckOut : undefined,
      bookingDate: bookServiceType !== 'room' ? bookCheckIn : undefined, // Reuse input
      guests: Number(bookGuests),
      selectedItemName: bookSelectedItem,
      notes: bookNotes
    });
    setBookSuccess(true);
    // Reset
    setBookName('');
    setBookEmail('');
    setBookPhone('');
    setBookCheckIn('');
    setBookCheckOut('');
    setBookNotes('');
    setBookGuests(1);
    setBookingFormPreloadItem('');
    setTimeout(() => setBookSuccess(false), 5000);
  };

  // Helper helper to dynamically map icon name strings to Lucide elements
  const renderIconComponent = (name: string) => {
    const iconClass = "w-5 h-5 text-[#D4AF37]";
    switch(name) {
      case 'Wifi': return <Wifi className={iconClass} />;
      case 'Wind': return <Wind className={iconClass} />;
      case 'Tv': return <Tv className={iconClass} />;
      case 'UserCheck': return <UserCheck className={iconClass} />;
      case 'Utensils': return <Utensils className={iconClass} />;
      case 'Car': return <Car className={iconClass} />;
      case 'Calendar': return <Calendar className={iconClass} />;
      case 'Sparkles': return <Sparkles className={iconClass} />;
      default: return <Sparkles className={iconClass} />;
    }
  };

  // Split gallery categories nicely
  const getSubcategories = () => {
    const list = new Set(gallery.map(item => item.category));
    return ['all', ...Array.from(list)];
  };

  const activeCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'exterior': return 'Exterior';
      case 'rooms': return 'Luxury Chambers';
      case 'dining': return 'Restaurant & Reserve Bar';
      case 'reception': return 'Grand Lobby';
      case 'party_hall': return 'Banquet Salon';
      case 'guest_experience': return 'Bespoke Experience';
      default: return cat.toUpperCase();
    }
  };

  const filteredGallery = galleryFilter === 'all' 
    ? gallery 
    : gallery.filter(item => item.category === galleryFilter);

  // Helper helper to simulate a beautiful custom star-rating component
  const renderStars = (num: number) => {
    return (
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={`w-4 h-4 ${i < num ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-zinc-650'}`} />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#0F1115] text-[#F8F8F8] pb-12">
      
      {/* View Title Hero Banner banner */}
      {id !== 'home' && (
        <section className="relative h-64 md:h-80 flex items-center justify-center bg-cover bg-center border-b border-[#D4AF37]/15 overflow-hidden"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80')` }}>
          <div className="absolute inset-0 bg-[#0F1115]/85" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1115] via-transparent to-[#0F1115]/40" />
          <div className="relative z-10 text-center px-4 space-y-2">
            <h1 className="text-3xl md:text-5xl font-serif tracking-widest text-[#F8F8F8] uppercase font-bold">
              {id === 'rooms' && 'CHAMBERS & SUITES'}
              {id === 'dining' && 'FINE RESTAURANT & BAR'}
              {id === 'events' && 'PARTY & SPECIAL EVENTS'}
              {id === 'gallery' && 'ESTATE GALLERY'}
              {id === 'about' && 'ABOUT LEGACY'}
              {id === 'contact' && 'CONCIERGE & SECURE INQUIRY'}
              {id === 'booking' && 'RESERVE EXPERIENCE'}
              {id === 'blog' && 'THE BARREL CHRONICLES'}
              {id === 'privacy' && 'PRIVACY POLICY'}
              {id === 'terms' && 'TERMS & CONDITIONS'}
            </h1>
            <p className="text-[#D4AF37] tracking-[0.2em] text-[10px] md:text-xs uppercase font-mono">
              THE BARREL HOUSE • STAY • DINE • CELEBRATE
            </p>
          </div>
        </section>
      )}

      {/* VIEW: HOME PAGE */}
      {id === 'home' && (
        <div className="space-y-24">
          
          {/* ⚜️ PROFESSIONAL POLISH: TOP HIGHLIGHTS GRID ⚜️ */}
          <section className="border-b border-[#D4AF37]/20 bg-[#1A1D24]">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-[#D4AF37]/15">
              
              <div 
                id="luxury_highlight_rooms"
                onClick={() => { setActiveView('rooms'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="bg-[#1A1D24] hover:bg-[#23272F] p-8 md:p-12 flex flex-col justify-between transition-colors duration-300 cursor-pointer min-h-[220px] group"
              >
                <div>
                  <span className="text-[10px] md:text-xs text-[#D4AF37] uppercase tracking-[2px] block mb-3 font-mono font-medium">Accommodations</span>
                  <h3 className="font-serif text-2xl md:text-3xl text-white font-normal mb-3 group-hover:text-[#D4AF37] transition-colors">The Suite Collection</h3>
                  <p className="text-xs md:text-sm text-[#B0B3B8] leading-relaxed mb-6">Refined elegance and modern amenities for a superior stay.</p>
                </div>
                <span className="text-xs uppercase tracking-widest text-[#B0B3B8] group-hover:text-[#D4AF37] transition-colors font-mono mt-auto flex items-center gap-1.5">
                  View Rooms <span className="text-[#D4AF37]">&rarr;</span>
                </span>
              </div>

              <div 
                id="luxury_highlight_dining"
                onClick={() => { setActiveView('dining'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="bg-[#1A1D24] hover:bg-[#23272F] p-8 md:p-12 flex flex-col justify-between transition-colors duration-300 cursor-pointer min-h-[220px] group"
              >
                <div>
                  <span className="text-[10px] md:text-xs text-[#D4AF37] uppercase tracking-[2px] block mb-3 font-mono font-medium">Fine Dining</span>
                  <h3 className="font-serif text-2xl md:text-3xl text-white font-normal mb-3 group-hover:text-[#D4AF37] transition-colors">Epicurean Journey</h3>
                  <p className="text-xs md:text-sm text-[#B0B3B8] leading-relaxed mb-6">Award-winning cuisine prepared by world-class chefs.</p>
                </div>
                <span className="text-xs uppercase tracking-widest text-[#B0B3B8] group-hover:text-[#D4AF37] transition-colors font-mono mt-auto flex items-center gap-1.5">
                  Reserve Now <span className="text-[#D4AF37]">&rarr;</span>
                </span>
              </div>

              <div 
                id="luxury_highlight_events"
                onClick={() => { setActiveView('events'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="bg-[#1A1D24] hover:bg-[#23272F] p-8 md:p-12 flex flex-col justify-between transition-colors duration-300 cursor-pointer min-h-[220px] group"
              >
                <div>
                  <span className="text-[10px] md:text-xs text-[#D4AF37] uppercase tracking-[2px] block mb-3 font-mono font-medium">Celebrations</span>
                  <h3 className="font-serif text-2xl md:text-3xl text-white font-normal mb-3 group-hover:text-[#D4AF37] transition-colors">Bespoke Events</h3>
                  <p className="text-xs md:text-sm text-[#B0B3B8] leading-relaxed mb-6">Luxury venues for corporate events and private parties.</p>
                </div>
                <span className="text-xs uppercase tracking-widest text-[#B0B3B8] group-hover:text-[#D4AF37] transition-colors font-mono mt-auto flex items-center gap-1.5">
                  Enquire Today <span className="text-[#D4AF37]">&rarr;</span>
                </span>
              </div>

            </div>
          </section>

          {/* Section: Elegant Narrative (Welcome) */}
          <section id="section_about_home" className="max-w-7xl mx-auto px-4 md:px-8 mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[#D4AF37] text-xs font-mono tracking-[0.3em] uppercase block">
                AN UNFORGETTABLE SANCTUARY
              </span>
              <h2 className="text-3xl md:text-4.5xl font-serif font-bold text-white tracking-wide">
                Welcome To the Pinnacle of <br className="hidden sm:inline"/>Tasteful Craftsmanship
              </h2>
              <p className="text-sm md:text-base text-[#B0B3B8] leading-relaxed">
                {homepageContent.detailedAbout}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/5 font-serif">
                <div className="space-y-1">
                  <div className="text-lg text-white font-medium flex items-center gap-1.5 pt-1">
                    <span className="text-[#D4AF37] font-black">✔</span> Exceptional Comfort
                  </div>
                  <p className="text-xs text-[#B0B3B8]">California King memory pocket bedding and bespoke acoustics.</p>
                </div>
                <div className="space-y-1">
                  <div className="text-lg text-white font-medium flex items-center gap-1.5 pt-1">
                    <span className="text-[#D4AF37] font-black">✔</span> Elite Master Sommeliers
                  </div>
                  <p className="text-xs text-[#B0B3B8]">Exclusive Reserve Tasting room aging select spirit flights.</p>
                </div>
              </div>

              <div className="pt-2">
                <button 
                  id="home_about_read_more"
                  onClick={() => setActiveView('about')}
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#D4AF37] hover:text-[#C89B3C]"
                >
                  Read Our Full Legacy &rarr;
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src={homepageContent.aboutImage1} 
                  alt="The Barrel House Lobby Entrance" 
                  className="rounded border border-[#D4AF37]/10 w-full object-cover h-60 hover:scale-[1.02] transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="bg-[#1A1D24] p-4 rounded border-l-2 border-[#D4AF37] font-serif text-center">
                  <h4 className="text-2xl font-bold text-[#D4AF37] tracking-wider leading-none">Varanasi</h4>
                  <p className="text-[10px] text-[#B0B3B8] uppercase tracking-widest mt-1">Prime Exclusive District</p>
                </div>
              </div>
              <div className="pt-8">
                <img 
                  src={homepageContent.aboutImage2} 
                  alt="Elite Guest Room Setup" 
                  className="rounded border border-[#D4AF37]/10 w-full object-cover h-72 hover:scale-[1.02] transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </section>

          {/* Section: Featured Chambers */}
          <section id="section_featured_rooms" className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
            <div className="text-center space-y-2">
              <span className="text-[#D4AF37] text-xs font-mono tracking-[0.2em] uppercase block">CHAMBERS OF ESCAPE</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white tracking-widest">LUXURY ACCOMMODATIONS</h2>
              <div className="w-16 h-[1px] bg-[#D4AF37] mx-auto mt-2"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {rooms.map((room) => (
                <div 
                  id={`featured_room_card_${room.id}`}
                  key={room.id}
                  className="bg-[#1A1D24] rounded-sm group overflow-hidden border border-white/5 hover:border-[#D4AF37]/35 transition-all duration-300 flex flex-col h-full"
                >
                  <div className="relative overflow-hidden h-64 shrink-0">
                    <img 
                      src={room.images[0]} 
                      alt={room.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 bg-black/70 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] uppercase tracking-widest px-2.5 py-1 font-mono">
                      {room.category}
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-serif text-xl font-bold text-white leading-tight group-hover:text-[#D4AF37] transition-colors">
                        {room.name}
                      </h3>
                      <p className="text-xs text-[#B0B3B8] leading-relaxed line-clamp-3">
                        {room.description}
                      </p>
                    </div>

                    <div className="border-t border-white/5 pt-4">
                      <div className="grid grid-cols-2 gap-3 text-[11px] text-[#B0B3B8] font-mono mb-4">
                        <div>📐 {room.size}</div>
                        <div>🛏 {room.bedType}</div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2">
                        <span className="text-xs font-semibold text-[#D4AF37] tracking-wider uppercase font-mono">
                          Request Availability
                        </span>
                        <button
                          id={`btn_home_enquire_room_${room.id}`}
                          onClick={() => {
                            setBookingFormPreloadItem(room.name);
                            setActiveView('booking');
                            window.scrollTo({ top: 0, behavior: 'instant' });
                          }}
                          className="bg-transparent hover:bg-[#D4AF37] text-[#D4AF37] hover:text-black border border-[#D4AF37]/40 hover:border-[#D4AF37] px-4 py-2 font-semibold text-xs uppercase tracking-wider rounded-sm transition-all duration-200 cursor-pointer"
                        >
                          Enquire Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center pt-4">
              <button 
                id="home_rooms_see_all"
                onClick={() => setActiveView('rooms')}
                className="bg-[#1A1D24] text-[#D4AF37] border border-[#D4AF37]/40 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 text-xs uppercase tracking-widest font-semibold px-6 py-3 rounded-sm transition-all duration-200 cursor-pointer"
              >
                View Selected Chambers
              </button>
            </div>
          </section>

          {/* Section: Premium Dining Grid (Two-Column) */}
          <section id="section_featured_dining" className="bg-[#1A1D24] border-y border-[#D4AF37]/10 py-20 px-4 md:px-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 relative space-y-6">
                <span className="text-[#D4AF37] text-xs font-mono tracking-[0.2em] uppercase block">EXPERIENCE GOURMET</span>
                <h2 className="text-3xl md:text-4.5xl font-serif font-bold text-white tracking-wide">
                  Fine Dining &amp; Reserve Lounge
                </h2>
                <p className="text-sm text-[#B0B3B8] leading-relaxed">
                  Every plate inside our culinary chambers tells a tale of rigorous experimentation. Smoked in live oak barrels, crafted with local hand-pressed bitters, and matched to premium vintage spirits portfolio under beautiful copper lighting grids.
                </p>

                <div className="space-y-3 pt-3">
                  {restaurant.slice(0, 2).map((rest, index) => (
                    <div key={index} className="flex gap-4 items-center bg-[#0F1115]/80 p-3.5 rounded border border-white/5">
                      <div className="bg-[#D4AF37]/10 p-2.5 rounded-sm">
                        <Utensils className="w-5 h-5 text-[#D4AF37]" />
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-[#F8F8F8] text-sm md:text-base leading-none mb-1">
                          {rest.name}
                        </h4>
                        <p className="text-xs text-[#B0B3B8] lines-clamp-1">{rest.diningType} • {rest.timing}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <button 
                    id="home_dining_explore"
                    onClick={() => setActiveView('dining')}
                    className="bg-transparent text-[#D4AF37] hover:text-white inline-flex items-center gap-1.5 font-bold uppercase tracking-widest text-xs"
                  >
                    View Gourmet Menu Lists &rarr;
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img 
                    src={restaurant[0]?.image || "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80"} 
                    alt="Reserve Tasting Space" 
                    className="rounded border border-white/10 w-full object-cover h-80 h-clamp"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="pt-6 sm:pt-12 space-y-4">
                  <img 
                    src={restaurant[1]?.image || "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"} 
                    alt="Family Bistro Seating" 
                    className="rounded border border-white/10 w-full object-cover h-80 h-clamp"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Section: Celebratory Event spaces */}
          <section id="section_featured_events" className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
            <div className="text-center space-y-2">
              <span className="text-[#D4AF37] text-xs font-mono tracking-[0.2em] uppercase block">PRESTIGIOUS OCCASIONS</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white tracking-widest">PARTY &amp; EVENT CELEBRATIONS</h2>
              <div className="w-16 h-[1px] bg-[#D4AF37] mx-auto mt-2"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {events.slice(0, 2).map((ev) => (
                <div 
                  id={`home_event_card_${ev.id}`}
                  key={ev.id} 
                  className="bg-[#1A1D24] rounded-sm flex flex-col sm:flex-row border border-white/5 hover:border-[#D4AF37]/30 transition-all duration-300 overflow-hidden"
                >
                  <div className="sm:w-2/5 h-48 sm:h-auto relative overflow-hidden shrink-0">
                    <img 
                      src={ev.image} 
                      alt={ev.title} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-serif text-lg md:text-xl font-bold text-white leading-tight">
                        {ev.title}
                      </h4>
                      <p className="text-xs text-[#B0B3B8] leading-relaxed line-clamp-3">
                        {ev.description}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[10px] text-[#D4AF37] tracking-wider uppercase font-mono">
                        👤 {ev.capacity}
                      </span>
                      <button
                        id={`btn_home_enquire_event_${ev.id}`}
                        onClick={() => {
                          setBookingFormPreloadItem(ev.title);
                          setActiveView('booking');
                          window.scrollTo({ top: 0, behavior: 'instant' });
                        }}
                        className="text-xs font-semibold text-white hover:text-[#D4AF37] uppercase tracking-wider"
                      >
                        Enquire Event &rarr;
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <button 
                id="home_events_see_all"
                onClick={() => setActiveView('events')}
                className="bg-transparent hover:bg-white/5 text-white border border-white/20 hover:border-white px-6 py-2.5 rounded-sm text-xs uppercase tracking-widest transition-colors duration-200 cursor-pointer"
              >
                Plan An Event Banquet
              </button>
            </div>
          </section>

          {/* Section: Amenities bento list */}
          <section id="section_featured_amenities" className="bg-[#1A1D24]/40 border-y border-white/5 py-16 px-4 md:px-8">
            <div className="max-w-7xl mx-auto space-y-12">
              <div className="text-center space-y-2">
                <span className="text-[#D4AF37] text-xs font-mono tracking-[0.2em] uppercase block">ESTATE FACILITIES</span>
                <h2 className="text-2xl md:text-4.5xl font-serif font-medium text-white">WORLD-CLASS AMENITIES</h2>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {amenities.map((am) => (
                  <div 
                    id={`amenities_card_${am.id}`}
                    key={am.id}
                    className="bg-[#1A1D24] p-5 rounded border border-white/5 flex flex-col justify-between hover:scale-[1.02] transition-all duration-300 group hover:border-[#D4AF37]/20"
                  >
                    <div className="bg-[#0f1115] p-3 rounded-sm inline-block self-start mb-4 group-hover:bg-[#D4AF37]/10 transition-colors duration-300">
                      {renderIconComponent(am.iconName)}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-serif font-bold text-white text-base leading-tight group-hover:text-[#D4AF37] transition-colors">{am.name}</h4>
                      <p className="text-[11px] text-[#B0B3B8] leading-tight line-clamp-2">{am.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section: Elegant Gallery Carousel Summary */}
          <section id="section_gallery_summary" className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
            <div className="text-center space-y-2">
              <span className="text-[#D4AF37] text-xs font-mono tracking-[0.2em] uppercase block">STYLISH INSIGHTS</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white tracking-widest">ESTATE SCENERY</h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {gallery.slice(0, 4).map((item) => (
                <div 
                  key={item.id}
                  onClick={() => setSelectedGalleryImg(item.url)}
                  className="group relative h-48 md:h-64 rounded-sm overflow-hidden cursor-pointer border border-white/5 hover:border-[#D4AF37]/30 transition-all duration-300"
                >
                  <img 
                    src={item.url} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 text-center">
                    <div className="space-y-1.5 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-[10px] text-[#D4AF37] font-mono tracking-widest uppercase mb-0.5">{activeCategoryLabel(item.category)}</p>
                      <h4 className="font-serif text-white font-semibold text-sm md:text-base leading-tight">{item.title}</h4>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <button 
                id="home_gallery_see_all"
                onClick={() => setActiveView('gallery')}
                className="bg-transparent hover:bg-white/5 border border-white/10 hover:border-white text-white px-6 py-2.5 rounded-sm text-xs font-medium uppercase tracking-widest cursor-pointer"
              >
                Enter the Visual Gallery
              </button>
            </div>
          </section>

          {/* Section: Testimonials */}
          <section id="section_testimonials" className="bg-[#1A1D24] border-y border-[#D4AF37]/20 py-20 px-4 md:px-8">
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="text-center space-y-2">
                <span className="text-[#D4AF37] text-xs font-mono tracking-[0.2em] uppercase block">DIGNIFIED REVIEWS</span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-white tracking-widest">GUEST STORIES</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map((t) => (
                  <div key={t.id} className="bg-[#0F1115] p-6 rounded-sm border border-white/5 space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      {renderStars(t.rating)}
                      <p className="text-xs text-[#B0B3B8] leading-relaxed italic">
                        &ldquo;{t.content}&rdquo;
                      </p>
                    </div>
                    <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                      <img 
                        src={t.avatar} 
                        alt={t.author} 
                        className="w-10 h-10 rounded-full object-cover border border-[#D4AF37]/45"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="font-serif font-bold text-white text-sm leading-none mb-1">{t.author}</h4>
                        <p className="text-[10px] text-[#B0B3B8] leading-none">{t.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section: Accordion FAQs */}
          <section id="section_faq_home" className="max-w-4xl mx-auto px-4 md:px-8 space-y-12">
            <div className="text-center space-y-2">
              <span className="text-[#D4AF37] text-xs font-mono tracking-[0.2em] uppercase block">COMMON ANSWERS</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white tracking-widest">ESSENTIAL FAQS</h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <div 
                  id={`faq_accordion_item_${faq.id}`}
                  key={faq.id} 
                  className="bg-[#1A1D24] rounded-sm border border-white/5 overflow-hidden"
                >
                  <button 
                    onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                    className="w-full text-left p-5 focus:outline-none flex justify-between items-center transition-colors hover:bg-[#1A1D24]/80 cursor-pointer"
                  >
                    <span className="font-serif font-bold text-white text-base md:text-lg pr-4">{faq.question}</span>
                    <span className="text-[#D4AF37] text-xl font-bold font-mono">
                      {expandedFaq === faq.id ? '−' : '+'}
                    </span>
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {expandedFaq === faq.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="border-t border-white/5"
                      >
                        <p className="p-5 text-sm text-[#B0B3B8] leading-relaxed bg-[#0F1115]/50">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>

          {/* Section: Direct Contact inquiry */}
          <section id="section_quick_contact_home" className="bg-[#1C2028] border-t border-[#D4AF37]/15 py-16 px-4 md:px-8">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div>
                  <span className="text-[#D4AF37] text-xs font-mono tracking-[0.2em] uppercase block">DEDICATED CONCIERGE</span>
                  <h2 className="text-3xl font-serif font-bold text-white tracking-normal mt-1">Initiative A Conversation</h2>
                </div>
                <p className="text-sm text-[#B0B3B8] leading-relaxed">
                  Have unique parameters, planning requests, specific dining requests, or want to audit security clearances? Fill in your questions. Our direct estate desk responds within the hour.
                </p>

                <div className="space-y-4 pt-2">
                  <div className="flex gap-4 items-center">
                    <div className="bg-[#0f1115] p-3 rounded-full border border-white/5">
                      <Phone className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                    <div>
                      <h4 className="text-[10px] text-[#B0B3B8] uppercase tracking-widest">Call Concierge</h4>
                      <p className="text-base font-serif font-semibold text-white">{homepageContent.phone}</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-center">
                    <div className="bg-[#0f1115] p-3 rounded-full border border-white/5">
                      <Mail className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                    <div>
                      <h4 className="text-[10px] text-[#B0B3B8] uppercase tracking-widest">Official Mail</h4>
                      <p className="text-base font-serif font-semibold text-white break-all">{homepageContent.email}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div id="quick_contact_form_panel" className="bg-[#0F1115] p-8 rounded-sm border border-white/10 space-y-6">
                <h3 className="font-serif text-xl font-bold text-white">Post Inquiry</h3>
                
                {contactSuccess ? (
                  <div className="bg-emerald-950/40 border border-emerald-500/50 rounded-sm p-4 text-emerald-300 text-sm flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-serif font-bold text-white">Thank you for connecting with us</h4>
                      <p className="text-xs text-[#B0B3B8] mt-1">Our elite concierge desk has captured your parameters. We will contact you shortly.</p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4 text-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact_name" className="block text-xs font-mono uppercase text-[#B0B3B8] mb-1.5">Your Full Name *</label>
                        <input 
                          type="text" 
                          id="contact_name"
                          className="w-full bg-[#1A1D24] text-white border border-white/10 p-3 rounded-sm focus:outline-none focus:border-[#D4AF37]"
                          placeholder="Lord Goenka" 
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="contact_email" className="block text-xs font-mono uppercase text-[#B0B3B8] mb-1.5">Email Address *</label>
                        <input 
                          type="email" 
                          id="contact_email"
                          className="w-full bg-[#1A1D24] text-white border border-white/10 p-3 rounded-sm focus:outline-none focus:border-[#D4AF37]"
                          placeholder="username@firm.com" 
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact_phone" className="block text-xs font-mono uppercase text-[#B0B3B8] mb-1.5">Contact Number</label>
                        <input 
                          type="text" 
                          id="contact_phone"
                          className="w-full bg-[#1A1D24] text-white border border-white/10 p-3 rounded-sm focus:outline-none focus:border-[#D4AF37]"
                          placeholder="+91 91919 12345" 
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                        />
                      </div>
                      <div>
                        <label htmlFor="contact_subject" className="block text-xs font-mono uppercase text-[#B0B3B8] mb-1.5">Subject Matrix</label>
                        <select 
                          id="contact_subject"
                          className="w-full bg-[#1A1D24] text-white border border-white/10 p-3 rounded-sm focus:outline-none focus:border-[#D4AF37] cursor-pointer"
                          value={contactSubject}
                          onChange={(e) => setContactSubject(e.target.value)}
                        >
                          <option value="Room Inquiry">Luxury Stay Chambers</option>
                          <option value="Restaurant Table Reservation">Reserve Tasting Table</option>
                          <option value="Banquets & Celeb Events">Elite Event spaces</option>
                          <option value="Security Detail Alignment">Security detail consultation</option>
                          <option value="General Conversation">Other Queries</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact_msg" className="block text-xs font-mono uppercase text-[#B0B3B8] mb-1.5">Describe Parameters *</label>
                      <textarea 
                        id="contact_msg"
                        rows={4} 
                        className="w-full bg-[#1A1D24] text-white border border-white/10 p-3 rounded-sm focus:outline-none focus:border-[#D4AF37] resize-none"
                        placeholder="Detail any specifics or requests here..."
                        value={contactMsg}
                        onChange={(e) => setContactMsg(e.target.value)}
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      id="quick_contact_submit_btn"
                      className="w-full bg-gradient-to-r from-[#C89B3C] to-[#D4AF37] text-black font-semibold uppercase tracking-widest py-3.5 rounded-sm hover:shadow-[0_0_15px_rgba(212,175,55,0.45)] transition-all duration-300 cursor-pointer"
                    >
                      Enquire Now
                    </button>
                  </form>
                )}

              </div>
            </div>
          </section>

        </div>
      )}

      {/* VIEW: ROOMS PAGE */}
      {id === 'rooms' && (
        <section id="rooms_listings_container" className="max-w-7xl mx-auto px-4 md:px-8 mt-16 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-[#D4AF37] text-xs font-mono tracking-[0.2em] uppercase block">ACCOMMODATIONS MATRIX</span>
            <h2 className="text-3xl md:text-4.5xl font-serif font-bold text-white">THE EXQUISITE RETREAT</h2>
            <p className="text-sm text-[#B0B3B8] leading-relaxed">
              We present our collection of masterfully styled suites. Each chamber acts as an acoustic fortress and hosts integrated automation, custom bed configs, and an active concierge portal.
            </p>
          </div>

          <div className="space-y-16">
            {rooms.map((room, index) => (
              <div 
                id={`room_detail_row_${room.id}`}
                key={room.id}
                className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} bg-[#1A1D24] border border-white/5 hover:border-[#D4AF37]/20 rounded-sm overflow-hidden gap-8 lg:gap-0 transition-colors duration-300`}
              >
                {/* Images column (with two images layout or sliding placeholder description) */}
                <div className="lg:w-1/2 relative h-[380px] md:h-[480px]">
                  <img 
                    src={room.images[0]} 
                    alt={room.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  {room.images[1] && (
                    <div className="absolute bottom-4 right-4 w-32 h-24 rounded border border-white/20 overflow-hidden shadow-lg hidden sm:block">
                      <img 
                        src={room.images[1]} 
                        alt={`${room.name} secondary view`} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                  <div className="absolute top-4 left-4 bg-[#D4AF37] text-black text-[10px] font-semibold tracking-widest uppercase px-3 py-1 font-mono">
                    {room.category}
                  </div>
                </div>

                {/* Information column */}
                <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-between">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h3 className="font-serif text-2xl md:text-3xl font-bold text-white tracking-wide group-hover:text-[#D4AF37]">
                        {room.name}
                      </h3>
                      <div className="flex gap-4 text-xs font-mono text-[#D4AF37]">
                        <span>📐 Size: {room.size}</span>
                        <span>•</span>
                        <span>👥 Capacity: {room.capacity}</span>
                      </div>
                    </div>

                    <p className="text-sm text-[#B0B3B8] leading-relaxed">
                      {room.description}
                    </p>

                    <div>
                      <h4 className="text-xs font-mono uppercase text-white tracking-widest mb-3">Chamber Specific Features:</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#B0B3B8]">
                        {room.amenities.map((am, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <span className="text-[#D4AF37] text-xs">◆</span>
                            <span>{am}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-white/5 pt-8 mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-[11px] text-[#B0B3B8] uppercase tracking-widest mb-1">Pricing Tier</div>
                      <div className="text-lg font-serif text-[#D4AF37] font-bold tracking-wider">Book Now • contact For Details</div>
                    </div>
                    
                    <div className="flex gap-3">
                      <button
                        id={`btn_room_booking_page_${room.id}`}
                        onClick={() => {
                          setBookingFormPreloadItem(room.name);
                          setActiveView('booking');
                          window.scrollTo({ top: 0, behavior: 'instant' });
                        }}
                        className="bg-gradient-to-r from-[#C89B3C] to-[#D4AF37] hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] text-black font-semibold text-xs uppercase tracking-widest px-6 py-3.5 rounded-sm transition-all duration-200 cursor-pointer"
                      >
                        Enquire Availability
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>
      )}

      {/* VIEW: RESTAURANT & DINING PAGE */}
      {id === 'dining' && (
        <section id="dining_listings_container" className="max-w-7xl mx-auto px-4 md:px-8 mt-16 space-y-20">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-[#D4AF37] text-xs font-mono tracking-[0.2em] uppercase block">CULINARY EXPERIMENTS</span>
            <h2 className="text-3xl md:text-4.5xl font-serif font-bold text-white">THE RESERVE TASTING CHRONICLE</h2>
            <p className="text-sm text-[#B0B3B8] leading-relaxed">
              We invite you to experience Varanasi’s premier dine-in sanctuary. Featuring live smoked oak infusions, personalized black-tie butler reservations, and menus conceptualized in synergy with luxury spirits.
            </p>
          </div>

          <div className="space-y-20">
            {restaurant.map((rest) => (
              <div 
                id={`dining_detail_block_${rest.id}`}
                key={rest.id} 
                className="bg-[#1A1D24] border border-white/5 rounded p-6 md:p-10 space-y-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 space-y-5">
                    <span className="text-[#D4AF37] text-xs font-mono tracking-[0.2em] uppercase block">{rest.diningType}</span>
                    <h3 className="font-serif text-2xl md:text-3.5xl font-bold text-white leading-tight">
                      {rest.name}
                    </h3>
                    <p className="text-sm text-[#B0B3B8] leading-relaxed">
                      {rest.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4 text-xs font-mono text-[#B0B3B8] border-y border-white/5 py-4">
                      <div>
                        <div className="text-[10px] text-white uppercase tracking-widest mb-1">⏱ Timings</div>
                        <div className="text-[#D4AF37]">{rest.timing}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-white uppercase tracking-widest mb-1">👔 Dress Code</div>
                        <div className="text-[#D4AF37]">{rest.dressCode}</div>
                      </div>
                    </div>

                    <div>
                      <div className="text-xs font-mono uppercase text-white tracking-widest mb-1 bg-black/45 p-3.5 border-l border-[#D4AF37]">
                        Signature Specialty: <span className="text-[#D4AF37] block font-serif text-sm font-bold mt-1.5">{rest.signatureDish}</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        id={`btn_dining_reserve_${rest.id}`}
                        onClick={() => {
                          setBookingFormPreloadItem(rest.name);
                          setActiveView('booking');
                          window.scrollTo({ top: 0, behavior: 'instant' });
                        }}
                        className="bg-transparent hover:bg-[#D4AF37] text-[#D4AF37] hover:text-black border border-[#D4AF37]/50 hover:border-[#D4AF37] font-semibold text-xs uppercase tracking-widest px-6 py-3 rounded-sm transition-all duration-200 cursor-pointer"
                      >
                        Reserve A Table
                      </button>
                    </div>
                  </div>

                  {/* Menu Listing Details column */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="relative h-64 sm:h-[350px] overflow-hidden rounded border border-white/10 mb-6">
                      <img 
                        src={rest.image} 
                        alt={rest.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <h4 className="font-serif text-lg font-bold text-[#D4AF37] tracking-wider border-b border-[#D4AF37]/20 pb-2">RECOMMENDED SPECIALTIES</h4>
                    <div className="space-y-4">
                      {rest.menuItems && rest.menuItems.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-start gap-4 hover:bg-white/5 p-2 rounded transition-colors duration-200">
                          <div className="space-y-1">
                            <h5 className="font-serif font-bold text-white text-base flex items-center gap-2">
                              {item.name}
                              <span className="text-[9px] font-mono uppercase tracking-widest bg-[#D4AF37]/10 text-[#D4AF37] px-1.5 py-0.5 rounded-sm">
                                {item.tag}
                              </span>
                            </h5>
                            <p className="text-xs text-[#B0B3B8] leading-tight">{item.description}</p>
                          </div>
                          <span className="font-mono text-xs text-[#D4AF37] uppercase italic py-1 shrink-0">Included Selection</span>
                        </div>
                      ))}
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* VIEW: PARTY & EVENTS PAGE */}
      {id === 'events' && (
        <section id="events_listings_container" className="max-w-7xl mx-auto px-4 md:px-8 mt-16 space-y-20">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-[#D4AF37] text-xs font-mono tracking-[0.2em] uppercase block">PRESTIGIOUS MILESTONES</span>
            <h2 className="text-3xl md:text-4.5xl font-serif font-bold text-white">THE GRAND BANQUETS</h2>
            <p className="text-sm text-[#B0B3B8] leading-relaxed">
              Plan corporate gatherings, board retreats, high-profile birthday parties, or fine anniversary banquets inside our acoustic fortress, tailored carefully for maximum client discretion and security.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {events.map((ev) => (
              <div 
                id={`event_detailed_card_${ev.id}`}
                key={ev.id} 
                className="bg-[#1A1D24] border border-white/5 hover:border-[#D4AF37]/30 transition-all duration-300 rounded overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-64 md:h-[350px] overflow-hidden shrink-0">
                    <img 
                      src={ev.image} 
                      alt={ev.title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-4 left-4 bg-black/80 border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] font-mono uppercase tracking-widest px-3 py-1">
                      👤 Capacity: {ev.capacity}
                    </div>
                  </div>

                  <div className="p-8 space-y-6">
                    <h3 className="font-serif text-2xl font-bold text-white">
                      {ev.title}
                    </h3>
                    <p className="text-sm text-[#B0B3B8] leading-relaxed">
                      {ev.description}
                    </p>

                    <div>
                      <h4 className="text-xs font-mono uppercase text-white tracking-widest mb-3 border-b border-white/5 pb-2">CONCIERGE SERVICES INCLUDED:</h4>
                      <ul className="space-y-2 text-xs text-[#B0B3B8]">
                        {ev.services.map((srv, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <span className="text-[#D4AF37]">✦</span>
                            <span>{srv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="p-8 pt-0 mt-auto border-t border-white/5 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-[#B0B3B8] uppercase tracking-widest">Rate Structure</div>
                    <div className="text-xs text-[#D4AF37] font-bold font-mono tracking-wider">Book Now • Request details</div>
                  </div>
                  <button
                    id={`btn_event_detailed_enquiry_${ev.id}`}
                    onClick={() => {
                      setBookingFormPreloadItem(ev.title);
                      setActiveView('booking');
                      window.scrollTo({ top: 0, behavior: 'instant' });
                    }}
                    className="bg-transparent hover:bg-white/5 border border-[#D4AF37]/45 text-white hover:text-[#D4AF37] text-xs font-semibold uppercase tracking-widest px-5 py-3 rounded-sm transition-all duration-200 cursor-pointer"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* VIEW: GALLERY PAGE */}
      {id === 'gallery' && (
        <section id="gallery_listings_container" className="max-w-7xl mx-auto px-4 md:px-8 mt-16 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-[#D4AF37] text-xs font-mono tracking-[0.2em] uppercase block">PREVIEW OF COMFORT</span>
            <h2 className="text-3xl md:text-4.5xl font-serif font-semibold text-white">THE VISUAL OASIS</h2>
            <p className="text-sm text-[#B0B3B8] leading-relaxed">
              Explore our physical spaces. Choose filters below to explore structural exteriors, luxury chambers, fine restaurant areas, banquets, and reception lounge setups.
            </p>
          </div>

          {/* Filtration Controls */}
          <div className="flex flex-wrap justify-center gap-2 border-b border-white/5 pb-6">
            {getSubcategories().map((cat) => (
              <button
                id={`gallery_filter_tab_${cat}`}
                key={cat}
                onClick={() => setGalleryFilter(cat)}
                className={`px-4.5 py-2 text-xs uppercase tracking-widest rounded-sm font-semibold cursor-pointer transition-all duration-200 ${
                  galleryFilter === cat 
                    ? 'bg-[#D4AF37] text-black shadow-md' 
                    : 'bg-[#1A1D24] text-[#B0B3B8] hover:text-white border border-white/10'
                }`}
              >
                {cat === 'all' ? 'All Spaces' : activeCategoryLabel(cat)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredGallery.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedGalleryImg(item.url)}
                  className="group relative h-64 rounded bg-[#1A1D24] border border-white/5 overflow-hidden cursor-pointer hover:border-[#D4AF37]/50 transition-colors"
                >
                  <img 
                    src={item.url} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 text-center">
                    <div className="space-y-1">
                      <p className="text-[10px] text-[#D4AF37] font-mono uppercase tracking-widest">{activeCategoryLabel(item.category)}</p>
                      <h4 className="font-serif text-white font-bold text-base leading-tight">{item.title}</h4>
                      {item.description && <p className="text-[11px] text-[#B0B3B8] leading-tight pt-1">{item.description}</p>}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Full Screen Image Zoom Overlay */}
          <AnimatePresence>
            {selectedGalleryImg && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 cursor-zoom-out"
                onClick={() => setSelectedGalleryImg(null)}
              >
                <button 
                  className="absolute top-6 right-6 text-white hover:text-[#D4AF37] bg-black/40 p-2 rounded-full cursor-pointer"
                  onClick={() => setSelectedGalleryImg(null)}
                >
                  <X className="w-6 h-6" />
                </button>
                <img 
                  src={selectedGalleryImg} 
                  alt="Enlarged Luxury Preview" 
                  className="max-w-full max-h-[85vh] rounded object-contain border border-white/10"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      )}

      {/* VIEW: ABOUT US PAGE */}
      {id === 'about' && (
        <section id="about_legacy_container" className="max-w-7xl mx-auto px-4 md:px-8 mt-16 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="text-[#D4AF37] text-xs font-mono tracking-[0.2em] uppercase block">OUR CHRONICLE STORY</span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-wide">
                THE BARREL HOUSE Legacy
              </h2>
              <div className="w-16 h-[1.5px] bg-[#D4AF37]"></div>
              
              <p className="text-sm md:text-base text-[#B0B3B8] leading-relaxed">
                {homepageContent.detailedAbout}
              </p>

              <div className="space-y-3 font-serif">
                <div className="flex gap-3.5 items-start">
                  <span className="bg-[#D4AF37]/10 text-[#D4AF37] p-2.5 rounded font-bold font-mono text-sm leading-none shrink-0 border border-[#D4AF37]/30">◆</span>
                  <div>
                    <h4 className="text-[#F8F8F8] font-bold text-lg mb-1">Our Core Mandate</h4>
                    <p className="text-xs text-[#B0B3B8] leading-relaxed font-sans">To configure quiet spaces for individuals seeking respite. To remove unnecessary status flashing, replacing it with actual five-star warmth.</p>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <span className="bg-[#D4AF37]/10 text-[#D4AF37] p-2.5 rounded font-bold font-mono text-sm leading-none shrink-0 border border-[#D4AF37]/30">◆</span>
                  <div>
                    <h4 className="text-[#F8F8F8] font-bold text-lg mb-1">The Gastronomy Promise</h4>
                    <p className="text-xs text-[#B0B3B8] leading-relaxed font-sans">All menu elements are curated seasonally inside our wood-smoked barrel rooms, ensuring your palette experiences unforgettable harmony.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="relative overflow-hidden rounded border border-[#D4AF37]/15">
                <img 
                  src={homepageContent.bannerImages[1] || "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80"} 
                  alt="Luxury Grand Lobby Entrance" 
                  className="w-full object-cover h-[450px]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-8">
                  <div className="space-y-1">
                    <span className="text-[10px] text-[#D4AF37] tracking-[0.25em] uppercase font-mono block">ESTATE GROUND VISTA</span>
                    <h4 className="font-serif text-white font-bold text-xl">The Gold Standard Lobby Foyer</h4>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>
      )}

      {/* VIEW: CONTACT US PAGE */}
      {id === 'contact' && (
        <section id="contact_panel_container" className="max-w-7xl mx-auto px-4 md:px-8 mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2">
              <span className="text-[#D4AF37] text-xs font-mono tracking-[0.2em] uppercase block">ESTATE DIRECT LINK</span>
              <h2 className="text-3xl md:text-4.5xl font-serif font-semibold text-white tracking-normal">CONNECT WITH US</h2>
              <p className="text-sm text-[#B0B3B8] leading-relaxed">
                Connect directly with our 24/7 client desk. All coordinate queries undergo immediate analysis, notifying key directors directly.
              </p>
            </div>

            <div className="space-y-6">
              
              <div className="flex gap-4 items-start bg-[#1A1D24] p-5 rounded border border-white/5 hover:border-[#D4AF37]/20 transition-all duration-300">
                <div className="bg-[#0f1115] p-3.5 rounded-sm border border-white/5 text-[#D4AF37] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-white text-base">Physical Estate Coordinates</h4>
                  <div className="text-xs text-[#B0B3B8] mt-1 space-y-0.5">
                    {homepageContent.addressLines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-[#1A1D24] p-5 rounded border border-white/5 hover:border-[#D4AF37]/20 transition-all duration-300">
                <div className="bg-[#0f1115] p-3.5 rounded-sm border border-white/5 text-[#D4AF37] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-white text-base">Direct Conversation Lines</h4>
                  <p className="text-xs text-[#B0B3B8] mt-1">Primary Desk: {homepageContent.phone}</p>
                  <p className="text-xs text-[#D4AF37] tracking-wider mt-1 cursor-pointer">
                    <a href={`https://wa.me/${homepageContent.whatsapp}?text=Hello%20The%20Barrel%20House%20Team%2C%20I%20would%20like%20to%20know%20more%20about%20room%20booking%2C%20dining%2C%20and%20event%20services.`} target="_blank" rel="noreferrer" id="whatsapp_direct_anchor">
                      📱 Click to WhatsApp Chat Link
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-[#1A1D24] p-5 rounded border border-white/5 hover:border-[#D4AF37]/20 transition-all duration-300">
                <div className="bg-[#0f1115] p-3.5 rounded-sm border border-white/5 text-[#D4AF37] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-white text-base">Corporate Digital Mailbox</h4>
                  <p className="text-xs text-[#B0B3B8] mt-1 break-all">Inquiries: {homepageContent.email}</p>
                </div>
              </div>

            </div>
          </div>

          <div id="contact_page_form_panel" className="lg:col-span-7 bg-[#1A1D24] p-8 rounded border border-white/5 space-y-6">
            <h3 className="font-serif text-2xl font-bold text-white tracking-wide">REQUEST A CONTACT CALL</h3>
            <p className="text-xs text-[#B0B3B8]">Fields marked with an asterisk (*) are mandatory to catalog.</p>
            
            {contactSuccess ? (
              <div className="bg-emerald-950/40 border border-emerald-500/50 rounded-sm p-5 text-emerald-300 text-sm flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-white">Your Contact Request Has Been Logged!</h4>
                  <p className="text-xs text-[#B0B3B8] mt-1">An executive sommelier or stay directors will contact your phone or email shortly.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="p_contact_name" className="block text-xs font-mono uppercase text-[#B0B3B8] mb-1.5">First &amp; Last Name *</label>
                    <input 
                      type="text" 
                      id="p_contact_name"
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-3.5 rounded-sm focus:outline-none focus:border-[#D4AF37]"
                      placeholder="Lord Samrath Goenka" 
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="p_contact_email" className="block text-xs font-mono uppercase text-[#B0B3B8] mb-1.5">Active Email Address *</label>
                    <input 
                      type="email" 
                      id="p_contact_email"
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-3.5 rounded-sm focus:outline-none focus:border-[#D4AF37]"
                      placeholder="username@corporate.com" 
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="p_contact_phone" className="block text-xs font-mono uppercase text-[#B0B3B8] mb-1.5">Contact Call Number</label>
                    <input 
                      type="text" 
                      id="p_contact_phone"
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-3.5 rounded-sm focus:outline-none focus:border-[#D4AF37]"
                      placeholder="+91 90000 12345" 
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="p_contact_subject" className="block text-xs font-mono uppercase text-[#B0B3B8] mb-1.5">Subject Category *</label>
                    <select 
                      id="p_contact_subject"
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-3.5 rounded-sm focus:outline-none focus:border-[#D4AF37] cursor-pointer"
                      value={contactSubject}
                      onChange={(e) => setContactSubject(e.target.value)}
                    >
                      <option value="Executive Suites Room Booking">Chambers stay Inquiry</option>
                      <option value="Restaurant Table Reserve">Michelin Tasting Table reservation</option>
                      <option value="Party Venues and Events">Party Banquet Space reservation</option>
                      <option value="Security Consultation">Discretion &amp; Security Clearance consultation</option>
                      <option value="Other">General Proposal Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="p_contact_msg" className="block text-xs font-mono uppercase text-[#B0B3B8] mb-1.5 font-semibold">Inquiry Parameters / Details *</label>
                  <textarea 
                    id="p_contact_msg"
                    rows={6} 
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-3.5 rounded-sm focus:outline-none focus:border-[#D4AF37] resize-none"
                    placeholder="Provide explicit specifics about your stay schedule, guest counts, security requests, etc..."
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    required
                  />
                </div>

                <button
                  type="submit"
                  id="p_contact_submit_btn"
                  className="bg-gradient-to-r from-[#C89B3C] to-[#D4AF37] text-black font-semibold uppercase tracking-widest px-8 py-3.5 hover:shadow-[0_0_15px_rgba(212,175,55,0.45)] transition-all duration-350 rounded-sm cursor-pointer"
                >
                  Post Inquiry Sheet
                </button>
              </form>
            )}
          </div>
        </section>
      )}

      {/* VIEW: ONLINE BOOKING PAGE */}
      {id === 'booking' && (
        <section id="dedicated_booking_flow_container" className="max-w-4xl mx-auto px-4 md:px-8 mt-16">
          <div className="bg-[#1A1D24] p-8 md:p-12 rounded border border-white/5 space-y-8">
            <div className="text-center space-y-2 pb-6 border-b border-white/5">
              <span className="text-[#D4AF37] text-xs font-mono tracking-[0.2em] uppercase block">THE PRIVATE INQUIRY SYSTEM</span>
              <h2 className="text-3xl font-serif font-bold text-white tracking-wide">REQUEST RESERVATION VISTA</h2>
              <p className="text-xs text-[#B0B3B8] max-w-lg mx-auto">
                No automatic debit cards required. Submission logs check real-time suite and dining schedules, returning reservation catalogs to your digital address.
              </p>
            </div>

            {bookSuccess ? (
              <div className="bg-emerald-950/40 border border-emerald-500/50 rounded p-6 text-emerald-300 text-sm space-y-4 flex flex-col items-center text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 shrink-0" />
                <div className="space-y-1.5">
                  <h3 className="font-serif text-xl font-bold text-white">Reservation Inquiry Staged</h3>
                  <p className="text-[#B0B3B8] text-xs">
                    Your inquiry has been stored secure inside Varanasi local servers. Stay directors will connect under 60 minutes.
                  </p>
                </div>
                <button
                  id="booking_success_return_home"
                  onClick={() => handleServiceTypeChange('room')}
                  className="text-xs font-semibold text-[#D4AF37] hover:underline"
                >
                  Initiate Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-6 text-sm">
                
                {/* 1. Service Type Selector Tabs */}
                <div>
                  <span className="block text-xs font-mono uppercase text-[#B0B3B8] mb-3">1. Select Reservation Category *</span>
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      type="button"
                      id="book_tab_service_room"
                      onClick={() => handleServiceTypeChange('room')}
                      className={`py-3 text-xs uppercase tracking-widest rounded-sm font-semibold cursor-pointer transition-all ${
                        bookServiceType === 'room' 
                          ? 'bg-[#D4AF37] text-black shadow-md' 
                          : 'bg-[#0F1115] text-[#B0B3B8] border border-white/10 hover:text-white'
                      }`}
                    >
                      🏨 STAY ROOMS
                    </button>
                    <button
                      type="button"
                      id="book_tab_service_restaurant"
                      onClick={() => handleServiceTypeChange('restaurant')}
                      className={`py-3 text-xs uppercase tracking-widest rounded-sm font-semibold cursor-pointer transition-all ${
                        bookServiceType === 'restaurant' 
                          ? 'bg-[#D4AF37] text-black shadow-md' 
                          : 'bg-[#0F1115] text-[#B0B3B8] border border-white/10 hover:text-white'
                      }`}
                    >
                      🍷 RESERVE DINING
                    </button>
                    <button
                      type="button"
                      id="book_tab_service_event"
                      onClick={() => handleServiceTypeChange('event')}
                      className={`py-3 text-xs uppercase tracking-widest rounded-sm font-semibold cursor-pointer transition-all ${
                        bookServiceType === 'event' 
                          ? 'bg-[#D4AF37] text-black shadow-md' 
                          : 'bg-[#0F1115] text-[#B0B3B8] border border-white/10 hover:text-white'
                      }`}
                    >
                      🎉 BANQUET EVENTS
                    </button>
                  </div>
                </div>

                {/* 2. Choose Item Select menu */}
                <div>
                  <label htmlFor="book_selector_item" className="block text-xs font-mono uppercase text-[#B0B3B8] mb-1.5">
                    2. Choose specific Chamber/Space Option *
                  </label>
                  <select
                    id="book_selector_item"
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-3.5 rounded-sm focus:outline-none focus:border-[#D4AF37] cursor-pointer"
                    value={bookSelectedItem}
                    onChange={(e) => setBookSelectedItem(e.target.value)}
                    required
                  >
                    {bookServiceType === 'room' && rooms.map((r) => (
                      <option key={r.id} value={r.name}>{r.name} ({r.bedType})</option>
                    ))}
                    {bookServiceType === 'restaurant' && restaurant.map((rest) => (
                      <option key={rest.id} value={rest.name}>{rest.name} ({rest.diningType})</option>
                    ))}
                    {bookServiceType === 'event' && events.map((ev) => (
                      <option key={ev.id} value={ev.title}>{ev.title} (Capacity {ev.capacity})</option>
                    ))}
                  </select>
                </div>

                {/* 3. Dates & Guest density details */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="book_check_in_date" className="block text-xs font-mono uppercase text-[#B0B3B8] mb-1.5">
                      {bookServiceType === 'room' ? 'Check-In Date *' : 'Target Date *'}
                    </label>
                    <input
                      type="date"
                      id="book_check_in_date"
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-3 rounded-sm focus:outline-none focus:border-[#D4AF37]"
                      value={bookCheckIn}
                      onChange={(e) => setBookCheckIn(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="book_check_out_date" className="block text-xs font-mono uppercase text-[#B0B3B8] mb-1.5">
                      {bookServiceType === 'room' ? 'Check-Out Date *' : 'Preferred Hour (Timing)'}
                    </label>
                    {bookServiceType === 'room' ? (
                      <input
                        type="date"
                        id="book_check_out_date"
                        className="w-full bg-[#0F1115] text-white border border-white/10 p-3 rounded-sm focus:outline-none focus:border-[#D4AF37]"
                        value={bookCheckOut}
                        disabled={bookServiceType !== 'room'}
                        onChange={(e) => setBookCheckOut(e.target.value)}
                        required={bookServiceType === 'room'}
                      />
                    ) : (
                      <input
                        type="text"
                        id="book_time_str"
                        className="w-full bg-[#0F1115]/50 text-[#B0B3B8] border border-white/10 p-3 rounded-sm focus:outline-none"
                        placeholder="e.g. 07:30 PM"
                        value={bookCheckOut}
                        onChange={(e) => setBookCheckOut(e.target.value)}
                      />
                    )}
                  </div>
                  <div>
                    <label htmlFor="book_guest_count" className="block text-xs font-mono uppercase text-[#B0B3B8] mb-1.5">
                      Total Guests count *
                    </label>
                    <input
                      type="number"
                      id="book_guest_count"
                      min={1}
                      max={450}
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-3 rounded-sm focus:outline-none focus:border-[#D4AF37]"
                      value={bookGuests}
                      onChange={(e) => setBookGuests(Number(e.target.value))}
                      required
                    />
                  </div>
                </div>

                {/* 4. Guest Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="book_guest_name" className="block text-xs font-mono uppercase text-[#B0B3B8] mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      id="book_guest_name"
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-3.5 rounded-sm focus:outline-none focus:border-[#D4AF37]"
                      placeholder="Sir Samrath Goenka"
                      value={bookName}
                      onChange={(e) => setBookName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="book_guest_phone" className="block text-xs font-mono uppercase text-[#B0B3B8] mb-1.5">Direct Call Phone *</label>
                    <input
                      type="text"
                      id="book_guest_phone"
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-3.5 rounded-sm focus:outline-none focus:border-[#D4AF37]"
                      placeholder="+91 99001 22334"
                      value={bookPhone}
                      onChange={(e) => setBookPhone(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="book_guest_email" className="block text-xs font-mono uppercase text-[#B0B3B8] mb-1.5">Digital Mail Address *</label>
                  <input
                    type="email"
                    id="book_guest_email"
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-3.5 rounded-sm focus:outline-none focus:border-[#D4AF37]"
                    placeholder="user@corporate-firm.com"
                    value={bookEmail}
                    onChange={(e) => setBookEmail(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="book_guest_notes" className="block text-xs font-mono uppercase text-[#B0B3B8] mb-1.5">Concealed requests / Private notes</label>
                  <textarea
                    id="book_guest_notes"
                    rows={4}
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-3.5 rounded-sm focus:outline-none focus:border-[#D4AF37] resize-none"
                    placeholder="Specify physical mobility parameters, private butler schedules, security escorts, or champagne brands upon greeting..."
                    value={bookNotes}
                    onChange={(e) => setBookNotes(e.target.value)}
                  />
                </div>

                <div className="bg-[#0F1115] p-4 rounded border-l-2 border-[#D4AF37] text-xs text-[#B0B3B8] leading-normal flex gap-3">
                  <AlertCircle className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <div>
                    <span className="font-bold text-white uppercase block mb-1">STRICT NO-TARIFF POLICY ADVOCACY</span>
                    Your booking undergoes individual confirmation. All pricing details and tariff calculations are structured on-demand after validating private parameters. We ensure your absolute financial privacy.
                  </div>
                </div>

                <button
                  type="submit"
                  id="booking_form_submit_btn"
                  className="w-full bg-gradient-to-r from-[#C89B3C] to-[#D4AF37] text-black font-semibold uppercase tracking-widest py-3.5 rounded-sm hover:shadow-[0_0_15px_rgba(212,175,55,0.45)] transition-all duration-300 cursor-pointer"
                >
                  Stage Reservation Request
                </button>

              </form>
            )}
          </div>
        </section>
      )}

      {/* VIEW: BLOG PAGE */}
      {id === 'blog' && (
        <section id="blogs_panel_container" className="max-w-7xl mx-auto px-4 md:px-8 mt-16 space-y-12">
          
          <AnimatePresence mode="wait">
            {!selectedBlog ? (
              <motion.div 
                key="blog_list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-12"
              >
                <div className="text-center max-w-2xl mx-auto space-y-4">
                  <span className="text-[#D4AF37] text-xs font-mono tracking-[0.2em] uppercase block">THE CHRONICLES OF EXCELLENCE</span>
                  <h2 className="text-3xl md:text-4.5xl font-serif font-bold text-white">THE BARREL STORIES</h2>
                  <p className="text-sm text-[#B0B3B8] leading-relaxed">
                    Explore deeper perspectives on predicting hospitality, the science behind chemical barrel wood flavor-infusion, and high-end room acoustics design.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {blogs.map((post) => (
                    <article 
                      id={`blog_preview_article_${post.id}`}
                      key={post.id} 
                      className="bg-[#1A1D24] border border-white/5 rounded overflow-hidden flex flex-col justify-between group hover:border-[#D4AF37]/30 transition-colors duration-300"
                    >
                      <div className="relative h-56 overflow-hidden bg-zinc-800">
                        <img 
                          src={post.featuredImage} 
                          alt={post.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-4 left-4 bg-[#0F1115] border border-white/10 text-[#D4AF37] text-[10px] uppercase tracking-widest px-2.5 py-1 font-mono">
                          {post.readTime} Read
                        </div>
                      </div>

                      <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                        <div className="space-y-2">
                          <span className="text-[10px] text-[#D4AF37] font-mono uppercase tracking-widest block">{post.date} • {post.author}</span>
                          <h3 className="font-serif text-lg md:text-xl font-bold text-white leading-snug group-hover:text-[#D4AF37] transition-all">
                            {post.title}
                          </h3>
                          <p className="text-xs text-[#B0B3B8] leading-relaxed line-clamp-3">
                            {post.excerpt}
                          </p>
                        </div>
                        
                        <div className="pt-2 border-t border-white/5">
                          <button
                            id={`btn_read_blog_${post.id}`}
                            onClick={() => {
                              setSelectedBlog(post);
                              window.scrollTo({ top: 180, behavior: 'smooth' });
                            }}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#D4AF37] hover:text-[#C89B3C] uppercase tracking-wider cursor-pointer"
                          >
                            Read Article &rarr;
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="blog_detail"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="max-w-3xl mx-auto bg-[#1A1D24] border border-white/5 p-6 md:p-10 rounded space-y-6"
              >
                <button
                  id="btn_blog_back_to_list"
                  onClick={() => setSelectedBlog(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#D4AF37] hover:text-[#C89B3C] uppercase pb-2"
                >
                  &larr; Back to Chronicles List
                </button>

                <div className="space-y-3">
                  <div className="flex gap-4 items-center text-xs text-[#B0B3B8] font-mono">
                    <span>📅 {selectedBlog.date}</span>
                    <span>•</span>
                    <span>👤 Author: {selectedBlog.author}</span>
                    <span>•</span>
                    <span className="bg-[#D4AF37]/10 text-[#D4AF37] px-2 py-0.5 rounded text-[10px]">{selectedBlog.tags[0]}</span>
                  </div>
                  <h1 className="font-serif text-3xl md:text-4.5xl leading-tight font-bold text-white">
                    {selectedBlog.title}
                  </h1>
                </div>

                <div className="h-80 md:h-[400px] overflow-hidden rounded border border-white/10">
                  <img 
                    src={selectedBlog.featuredImage} 
                    alt={selectedBlog.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="space-y-4 text-sm md:text-base text-[#B0B3B8] leading-relaxed font-sans pt-2">
                  <div className="p-4 bg-black/30 border-l border-[#D4AF37] italic font-serif text-sm text-[#F8F8F8]">
                    &ldquo;{selectedBlog.excerpt}&rdquo;
                  </div>
                  {/* Since content may contain newlines, we map paragraphs cleanly */}
                  {selectedBlog.content.split('\n\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="border-t border-white/5 pt-6 flex flex-wrap gap-2">
                  {selectedBlog.tags.map((tag, idx) => (
                    <span key={idx} className="bg-[#0F1115] text-xs text-white border border-white/5 px-3 py-1 rounded font-mono">
                      #{tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </section>
      )}

      {/* VIEW: PRIVACY POLICY */}
      {id === 'privacy' && (
        <section id="privacy_policy_doc" className="max-w-3xl mx-auto bg-[#1A1D24] border border-white/5 p-8 md:p-12 rounded mt-16 space-y-6">
          <h2 className="font-serif text-2xl md:text-3.5xl font-bold text-[#D4AF37]">Privacy Policy</h2>
          <p className="text-xs text-[#B0B3B8] font-mono">Last updated: June 17, 2026</p>
          
          <div className="space-y-4 text-xs md:text-sm text-[#B0B3B8] leading-relaxed">
            <p>
              At The Barrel House, we value the extreme discretion of our visitors. This Privacy Policy outlines the private parameters we record and how we coordinate booking logs without exposing financial transactions to client scripts.
            </p>
            <h4 className="font-serif text-white font-bold text-base pt-2">1. Information We Collect</h4>
            <p>
              We prioritize zero-price catalogs. We only collect the coordinate parameters you voluntarily supply: full names, corporate digital mailboxes, phone dial lines, reservation timestamps, and custom butler request notes. We do not integrate public browser scripts that read financial states.
            </p>
            <h4 className="font-serif text-white font-bold text-base pt-2">2. Processing &amp; Concierge Verification</h4>
            <p>
              Your catalog request files are stored purely on secured local system servers inside Varanasi. They are shared specifically with designated hotel stay directors and sommelier executives. We do not sell or trade private logs.
            </p>
            <h4 className="font-serif text-white font-bold text-base pt-2">3. Digital Tracking &amp; Cookies</h4>
            <p>
              We operate fundamental session cookies to cache structural admin settings or preserve active view preferences. No aggressive ad tracking is deployed.
            </p>
          </div>
        </section>
      )}

      {/* VIEW: TERMS & CONDITIONS */}
      {id === 'terms' && (
        <section id="terms_conditions_doc" className="max-w-3xl mx-auto bg-[#1A1D24] border border-white/5 p-8 md:p-12 rounded mt-16 space-y-6">
          <h2 className="font-serif text-2xl md:text-3.5xl font-bold text-[#D4AF37]">Terms &amp; Conditions</h2>
          <p className="text-xs text-[#B0B3B8] font-mono">Last updated: June 17, 2026</p>

          <div className="space-y-4 text-xs md:text-sm text-[#B0B3B8] leading-relaxed">
            <p>
              Welcome to the digital platform of THE BARREL HOUSE. Your entry into our reservation portal binds complete compliance with our terms of service.
            </p>
            <h4 className="font-serif text-white font-bold text-base pt-2">1. Booking Standard &amp; Zero Tariff Displays</h4>
            <p>
              Our property complies with strict elite modesty standards. No tariff tables, room codes, package prices, or currency transactions represent binding active bids. All reservations operate on exclusive manual concierge consultation, subject to direct director confirmation.
            </p>
            <h4 className="font-serif text-white font-bold text-base pt-2">2. Guest Dress Code &amp; Security Compliance</h4>
            <p>
              Admittance onto physical hotel premises requires adherence to evening formal standards in fine dining spaces. The hotel reserves private authority to audit digital backgrounds of guests and requests biometric validations at high security gates.
            </p>
            <h4 className="font-serif text-white font-bold text-base pt-2">3. Simulated CMS Content Authorization</h4>
            <p>
              Administrators hold direct authorization to alter, replace, upload, and purge room listings, categories, gallery files, and blog headers at discretion.
            </p>
          </div>
        </section>
      )}

    </div>
  );
}
