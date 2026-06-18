import React, { useState, useEffect } from 'react';
import { 
  X, MessageSquare, CheckCircle2, ShieldCheck, Mail, Phone, Calendar, 
  MapPin, Sparkles, AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import ActiveView from './components/ActiveView';
import CMSDashboard from './components/CMSDashboard';

// Type references
import { 
  Room, RoomCategory, GalleryItem, BlogPost, Amenity, LuxuryOffer, 
  EventService, Testimonial, FAQ, BookingInquiry, ContactRequest, 
  RestaurantItem, HomepageContent, SEOMetadata, SMTPSettings 
} from './types';

// Default mock values package
import {
  INITIAL_ROOMS,
  INITIAL_ROOM_CATEGORIES,
  INITIAL_GALLERY,
  INITIAL_RESTAURANT_CONTENT,
  INITIAL_EVENTS,
  INITIAL_BLOGS,
  INITIAL_AMENITIES,
  INITIAL_OFFERS,
  INITIAL_TESTIMONIALS,
  INITIAL_FAQS,
  INITIAL_BOOKINGS,
  INITIAL_CONTACTS,
  DEFAULT_HOMEPAGE_CONTENT,
  DEFAULT_SEO_METADATA,
  DEFAULT_SMTP_SETTINGS
} from './initialData';

export default function App() {
  // 1. Centralized State Storage Sync System
  const [activeView, setActiveView] = useState<string>(() => {
    return localStorage.getItem('barrel_active_view') || 'home';
  });

  const [rooms, setRooms] = useState<Room[]>(() => {
    const saved = localStorage.getItem('barrel_rooms');
    return saved ? JSON.parse(saved) : INITIAL_ROOMS;
  });

  const [categories, setCategories] = useState<RoomCategory[]>(() => {
    const saved = localStorage.getItem('barrel_categories');
    return saved ? JSON.parse(saved) : INITIAL_ROOM_CATEGORIES;
  });

  const [gallery, setGallery] = useState<GalleryItem[]>(() => {
    const saved = localStorage.getItem('barrel_gallery');
    return saved ? JSON.parse(saved) : INITIAL_GALLERY;
  });

  const [restaurant, setRestaurant] = useState<RestaurantItem[]>(() => {
    const saved = localStorage.getItem('barrel_restaurant');
    return saved ? JSON.parse(saved) : INITIAL_RESTAURANT_CONTENT;
  });

  const [events, setEvents] = useState<EventService[]>(() => {
    const saved = localStorage.getItem('barrel_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [blogs, setBlogs] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('barrel_blogs');
    return saved ? JSON.parse(saved) : INITIAL_BLOGS;
  });

  const [amenities, setAmenities] = useState<Amenity[]>(() => {
    const saved = localStorage.getItem('barrel_amenities');
    return saved ? JSON.parse(saved) : INITIAL_AMENITIES;
  });

  const [offers, setOffers] = useState<LuxuryOffer[]>(() => {
    const saved = localStorage.getItem('barrel_offers');
    return saved ? JSON.parse(saved) : INITIAL_OFFERS;
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    const saved = localStorage.getItem('barrel_testimonials');
    return saved ? JSON.parse(saved) : INITIAL_TESTIMONIALS;
  });

  const [faqs, setFaqs] = useState<FAQ[]>(() => {
    const saved = localStorage.getItem('barrel_faqs');
    return saved ? JSON.parse(saved) : INITIAL_FAQS;
  });

  const [bookings, setBookings] = useState<BookingInquiry[]>(() => {
    const saved = localStorage.getItem('barrel_bookings');
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });

  const [contacts, setContacts] = useState<ContactRequest[]>(() => {
    const saved = localStorage.getItem('barrel_contacts');
    return saved ? JSON.parse(saved) : INITIAL_CONTACTS;
  });

  const [homepageContent, setHomepageContent] = useState<HomepageContent>(() => {
    const saved = localStorage.getItem('barrel_homepage_content');
    return saved ? JSON.parse(saved) : DEFAULT_HOMEPAGE_CONTENT;
  });

  const [seoMetadata, setSeoMetadata] = useState<SEOMetadata>(() => {
    const saved = localStorage.getItem('barrel_seo_metadata');
    return saved ? JSON.parse(saved) : DEFAULT_SEO_METADATA;
  });

  const [smtpSettings, setSmtpSettings] = useState<SMTPSettings>(() => {
    const saved = localStorage.getItem('barrel_smtp_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SMTP_SETTINGS;
  });

  // 2. Automated Persistence Observers
  useEffect(() => {
    localStorage.setItem('barrel_active_view', activeView);
  }, [activeView]);

  useEffect(() => {
    localStorage.setItem('barrel_rooms', JSON.stringify(rooms));
  }, [rooms]);

  useEffect(() => {
    localStorage.setItem('barrel_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('barrel_gallery', JSON.stringify(gallery));
  }, [gallery]);

  useEffect(() => {
    localStorage.setItem('barrel_restaurant', JSON.stringify(restaurant));
  }, [restaurant]);

  useEffect(() => {
    localStorage.setItem('barrel_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('barrel_blogs', JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    localStorage.setItem('barrel_amenities', JSON.stringify(amenities));
  }, [amenities]);

  useEffect(() => {
    localStorage.setItem('barrel_offers', JSON.stringify(offers));
  }, [offers]);

  useEffect(() => {
    localStorage.setItem('barrel_testimonials', JSON.stringify(testimonials));
  }, [testimonials]);

  useEffect(() => {
    localStorage.setItem('barrel_faqs', JSON.stringify(faqs));
  }, [faqs]);

  useEffect(() => {
    localStorage.setItem('barrel_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('barrel_contacts', JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem('barrel_homepage_content', JSON.stringify(homepageContent));
  }, [homepageContent]);

  useEffect(() => {
    localStorage.setItem('barrel_seo_metadata', JSON.stringify(seoMetadata));
  }, [seoMetadata]);

  useEffect(() => {
    localStorage.setItem('barrel_smtp_settings', JSON.stringify(smtpSettings));
  }, [smtpSettings]);

  // Document Title SEO dynamic updates observer & Open Graph & Schema Markup
  useEffect(() => {
    document.title = seoMetadata.metaTitle;

    // 1. Dynamic Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', seoMetadata.metaDescription);

    // 2. Dynamic Meta Keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', 'The Barrel House Hotel, luxury hotel Varanasi, homestay Chitaipur, fine dining restaurant DLW, wedding party venue, corporate stays, banquets, event spaces Varanasi, Stay Dine Celebrate');

    // 3. Dynamic Open Graph Tags
    const ogTags = {
      'og:title': seoMetadata.metaTitle,
      'og:description': seoMetadata.metaDescription,
      'og:type': 'website',
      'og:image': 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      'og:url': window.location.href,
      'og:site_name': 'THE BARREL HOUSE'
    };

    Object.entries(ogTags).forEach(([property, content]) => {
      let element = document.querySelector(`meta[property="${property}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('property', property);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    });

    // 4. Schema Markup JSON-LD (Hotel, Restaurant, Local Business)
    const existingSchema = document.getElementById('barrel-house-jsonld');
    if (existingSchema) {
      existingSchema.remove();
    }

    const script = document.createElement('script');
    script.id = 'barrel-house-jsonld';
    script.type = 'application/ld+json';
    
    const hotelSchema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Hotel",
          "@id": "https://thebarrelhousehotel.com/#hotel",
          "name": "The Barrel House",
          "description": seoMetadata.metaDescription,
          "image": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
          "telephone": homepageContent.phone,
          "email": homepageContent.email,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": homepageContent.addressLines.join(', '),
            "addressLocality": "Varanasi",
            "addressRegion": "Uttar Pradesh",
            "postalCode": "221004",
            "addressCountry": "IN"
          },
          "starRating": {
            "@type": "Rating",
            "ratingValue": "5"
          },
          "amenityFeature": amenities.map(am => ({
            "@type": "LocationFeatureSpecification",
            "name": am.name,
            "value": "true"
          }))
        },
        {
          "@type": "Restaurant",
          "@id": "https://thebarrelhousehotel.com/#restaurant",
          "name": "The Barrel House Fine Dining",
          "description": "Exquisite culinary journeys, premium tastings, and custom seating in a grand layout.",
          "telephone": homepageContent.phone,
          "menu": "https://thebarrelhousehotel.com/dining",
          "servesCuisine": "Modern Indian, Continental, Tandoor & Oriental",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": homepageContent.addressLines.join(', '),
            "addressLocality": "Varanasi",
            "addressRegion": "Uttar Pradesh",
            "addressCountry": "IN"
          }
        },
        {
          "@type": "LocalBusiness",
          "@id": "https://thebarrelhousehotel.com/#business",
          "name": "The Barrel House Estate",
          "description": "Stay • Dine • Celebrate",
          "telephone": homepageContent.phone,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": homepageContent.addressLines.join(', '),
            "addressLocality": "Varanasi",
            "addressRegion": "Uttar Pradesh",
            "addressCountry": "IN"
          }
        }
      ]
    };

    script.text = JSON.stringify(hotelSchema, null, 2);
    document.head.appendChild(script);

  }, [seoMetadata.metaTitle, seoMetadata.metaDescription, homepageContent, amenities]);

  // 3. Quick Global Booking Overlay modal states
  const [isGlobalBookingOpen, setIsGlobalBookingOpen] = useState(false);
  const [preloadBookingItemName, setPreloadBookingItemName] = useState('');

  // Form states specifically inside the quick booking popup modal
  const [popupServiceType, setPopupServiceType] = useState<'room' | 'restaurant' | 'event'>('room');
  const [popupSelectedItem, setPopupSelectedItem] = useState('');
  const [popupName, setPopupName] = useState('');
  const [popupEmail, setPopupEmail] = useState('');
  const [popupPhone, setPopupPhone] = useState('');
  const [popupCheckIn, setPopupCheckIn] = useState('');
  const [popupCheckOut, setPopupCheckOut] = useState('');
  const [popupGuests, setPopupGuests] = useState(1);
  const [popupNotes, setPopupNotes] = useState('');
  const [popupSuccess, setPopupSuccess] = useState(false);

  // Sync selectors options on popup opens
  const openQuickBooking = (itemTypeName?: 'room' | 'restaurant' | 'event' | string) => {
    if (typeof itemTypeName === 'string') {
      const isRoom = rooms.some(r => r.name === itemTypeName);
      if (isRoom) {
        setPopupServiceType('room');
        setPopupSelectedItem(itemTypeName);
      } else {
        const isRest = restaurant.some(r => r.name === itemTypeName);
        if (isRest) {
          setPopupServiceType('restaurant');
          setPopupSelectedItem(itemTypeName);
        } else {
          setPopupServiceType('event');
          setPopupSelectedItem(itemTypeName || (events[0] ? events[0].title : ''));
        }
      }
    } else {
      setPopupServiceType('room');
      setPopupSelectedItem(rooms[0] ? rooms[0].name : '');
    }
    setPopupSuccess(false);
    setIsGlobalBookingOpen(true);
  };

  // Append new requests to live state array
  const handleRegisterBookingInquiry = (inquiry: Omit<BookingInquiry, 'id' | 'status' | 'timestamp'>) => {
    const record: BookingInquiry = {
      ...inquiry,
      id: `bk-${Date.now()}`,
      status: 'pending',
      timestamp: new Date().toISOString()
    };
    setBookings([record, ...bookings]);
  };

  const handleRegisterContactRequest = (contact: Omit<ContactRequest, 'id' | 'status' | 'timestamp'>) => {
    const record: ContactRequest = {
      ...contact,
      id: `ct-${Date.now()}`,
      status: 'unread',
      timestamp: new Date().toISOString()
    };
    setContacts([record, ...contacts]);
  };

  const handlePopupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!popupName || !popupEmail || !popupPhone || !popupSelectedItem) return;

    handleRegisterBookingInquiry({
      customerName: popupName,
      customerEmail: popupEmail,
      customerPhone: popupPhone,
      serviceType: popupServiceType,
      checkIn: popupServiceType === 'room' ? popupCheckIn : undefined,
      checkOut: popupServiceType === 'room' ? popupCheckOut : undefined,
      bookingDate: popupServiceType !== 'room' ? popupCheckIn : undefined,
      guests: Number(popupGuests),
      selectedItemName: popupSelectedItem,
      notes: popupNotes
    });

    setPopupSuccess(true);
    // Clear out
    setPopupName('');
    setPopupEmail('');
    setPopupPhone('');
    setPopupCheckIn('');
    setPopupCheckOut('');
    setPopupNotes('');
    setPopupGuests(1);
    setTimeout(() => {
      setIsGlobalBookingOpen(false);
      setPopupSuccess(false);
    }, 4000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0F1115] relative">
      
      {/* 🚀 Luxury Gold Accent Lines Header */}
      <Navbar 
        activeView={activeView} 
        setActiveView={setActiveView} 
        onOpenBookingModal={() => openQuickBooking()}
        brandName={homepageContent.logoName}
      />

      {/* 🛏 Hero Dynamic Slider (Loaded exclusively on Homepage view) */}
      {activeView === 'home' && (
        <Hero 
          homepageContent={homepageContent}
          onOpenBookingModal={(type) => {
            if (type === 'room') openQuickBooking(rooms[0]?.name);
            else if (type === 'restaurant') openQuickBooking(restaurant[0]?.name);
            else if (type === 'event') openQuickBooking(events[0]?.title);
            else openQuickBooking();
          }}
          setActiveView={setActiveView}
        />
      )}

      {/* 🔮 Active Page Content Segment Router */}
      <main className="flex-grow">
        {activeView === 'cms' ? (
          <div className="py-12 bg-[#0F1115] min-h-screen">
            <div className="max-w-7xl mx-auto px-4 md:px-8 mb-4 flex justify-between items-center font-mono text-xs">
              <div className="flex items-center gap-1.5 text-[#D4AF37]">
                <ShieldCheck className="w-5 h-5" />
                <span className="font-bold uppercase tracking-wider">Owner CMS Dashboard Connected</span>
              </div>
              <button 
                id="cms_btn_exit_to_home"
                onClick={() => { setActiveView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="bg-transparent hover:bg-white/5 border border-white/20 text-white px-3.5 py-1.5 rounded cursor-pointer"
              >
                &larr; Exit to Live Website
              </button>
            </div>
            <CMSDashboard
              rooms={rooms} setRooms={setRooms}
              categories={categories} setCategories={setCategories}
              gallery={gallery} setGallery={setGallery}
              restaurant={restaurant} setRestaurant={setRestaurant}
              events={events} setEvents={setEvents}
              blogs={blogs} setBlogs={setBlogs}
              amenities={amenities} setAmenities={setAmenities}
              offers={offers} setOffers={setOffers}
              testimonials={testimonials} setTestimonials={setTestimonials}
              faqs={faqs} setFaqs={setFaqs}
              bookings={bookings} setBookings={setBookings}
              contacts={contacts} setContacts={setContacts}
              homepageContent={homepageContent} setHomepageContent={setHomepageContent}
              seoMetadata={seoMetadata} setSeoMetadata={setSeoMetadata}
              smtpSettings={smtpSettings} setSmtpSettings={setSmtpSettings}
            />
          </div>
        ) : (
          <ActiveView 
            id={activeView}
            rooms={rooms}
            restaurant={restaurant}
            events={events}
            gallery={gallery}
            blogs={blogs}
            amenities={amenities}
            testimonials={testimonials}
            faqs={faqs}
            homepageContent={homepageContent}
            seoMetadata={seoMetadata}
            onSubmitBooking={handleRegisterBookingInquiry}
            onSubmitContact={handleRegisterContactRequest}
            setActiveView={setActiveView}
            onOpenBookingModal={(name) => openQuickBooking(name)}
            bookingFormPreloadItem={preloadBookingItemName}
            setBookingFormPreloadItem={setPreloadBookingItemName}
          />
        )}
      </main>

      {/* 🛎 Complete Premium Footer */}
      <Footer 
        homepageContent={homepageContent} 
        setActiveView={setActiveView}
        onOpenBookingModal={() => openQuickBooking()}
      />

      {/* ========================================================================================= */}
      {/* 💬 FLOATING WHATSAPP BUTTON (Message and structure strictly matched to specifications) */}
      {/* ========================================================================================= */}
      <a 
        id="floating_whatsapp_btn"
        href={`https://wa.me/${homepageContent.whatsapp}?text=Hello%20The%20Barrel%20House%20Team%2C%20I%20would%20like%20to%20know%20more%20about%20room%20booking%2C%20dining%2C%20and%20event%20services.`}
        target="_blank" 
        rel="noreferrer"
        title="Connect via WhatsApp"
        className="fixed bottom-6 right-6 z-40 bg-[#128C7E] text-white p-4 rounded-full shadow-[0_4px_20px_rgba(18,140,126,0.45)] hover:scale-110 transition-transform duration-300 flex items-center justify-center border border-white/10 group cursor-pointer"
      >
        <MessageSquare className="w-6 h-6 shrink-0" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-350 ease-out font-sans text-xs font-semibold uppercase tracking-wider pl-0 group-hover:pl-2.5 whitespace-nowrap">
          Concierge Chat Desk
        </span>
      </a>

      {/* ========================================================================================= */}
      {/* 🔔 GLOBAL BOOKING POPUP DIALOG DIALOG OVERLAY */}
      {/* ========================================================================================= */}
      <AnimatePresence>
        {isGlobalBookingOpen && (
          <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#1A1D24] border border-[#D4AF37]/35 rounded p-6 md:p-8 max-w-xl w-full text-xs space-y-4 max-h-[92vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <div className="space-y-0.5">
                  <h4 className="font-serif text-lg font-bold text-white uppercase tracking-wider">
                    REQUEST AVAILABILITY FOR THE BARREL
                  </h4>
                  <p className="text-[10px] text-[#D4AF37] tracking-widest font-mono uppercase leading-none">STAY • DINE • CELEBRATE</p>
                </div>
                <button 
                  onClick={() => setIsGlobalBookingOpen(false)}
                  className="text-white hover:text-[#D4AF37] p-1 font-bold text-base cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {popupSuccess ? (
                <div className="bg-emerald-950/40 border border-emerald-500/50 rounded p-6 text-emerald-300 text-sm space-y-4 flex flex-col items-center text-center">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400" />
                  <div>
                    <h4 className="font-serif font-bold text-white text-base">Inquiry Staged Successfully!</h4>
                    <p className="text-xs text-[#B0B3B8] mt-1">Our concierge directors will inspect requested catalogs and connect immediately.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handlePopupSubmit} className="space-y-4">
                  {/* Category Selection Tabs */}
                  <div>
                    <span className="block text-xs font-mono uppercase text-[#B0B3B8] mb-2">Category *</span>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setPopupServiceType('room');
                          setPopupSelectedItem(rooms[0]?.name || '');
                        }}
                        className={`py-2 text-[10px] uppercase font-semibold rounded-sm transition-all ${
                          popupServiceType === 'room' ? 'bg-[#D4AF37] text-black font-extrabold' : 'bg-[#0F1115] text-[#B0B3B8] hover:text-white'
                        }`}
                      >
                        Chamber Stay
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPopupServiceType('restaurant');
                          setPopupSelectedItem(restaurant[0]?.name || '');
                        }}
                        className={`py-2 text-[10px] uppercase font-semibold rounded-sm transition-all ${
                          popupServiceType === 'restaurant' ? 'bg-[#D4AF37] text-black font-extrabold' : 'bg-[#0F1115] text-[#B0B3B8] hover:text-white'
                        }`}
                      >
                        Fine Bistro Table
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPopupServiceType('event');
                          setPopupSelectedItem(events[0]?.title || '');
                        }}
                        className={`py-2 text-[10px] uppercase font-semibold rounded-sm transition-all ${
                          popupServiceType === 'event' ? 'bg-[#D4AF37] text-black font-extrabold' : 'bg-[#0F1115] text-[#B0B3B8] hover:text-white'
                        }`}
                      >
                        Banquets
                      </button>
                    </div>
                  </div>

                  {/* Dropdown space */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-[#B0B3B8] mb-1">Target Chamber/Seat option *</label>
                    <select
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none cursor-pointer text-xs"
                      value={popupSelectedItem}
                      onChange={(e) => setPopupSelectedItem(e.target.value)}
                      required
                    >
                      {popupServiceType === 'room' && rooms.map((r) => (
                        <option key={r.id} value={r.name}>{r.name} ({r.bedType})</option>
                      ))}
                      {popupServiceType === 'restaurant' && restaurant.map((rest) => (
                        <option key={rest.id} value={rest.name}>{rest.name} ({rest.diningType})</option>
                      ))}
                      {popupServiceType === 'event' && events.map((ev) => (
                        <option key={ev.id} value={ev.title}>{ev.title} (Capacity {ev.capacity})</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-[#B0B3B8] mb-1">Target Date *</label>
                      <input 
                        type="date"
                        className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none"
                        value={popupCheckIn}
                        onChange={(e) => setPopupCheckIn(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-[#B0B3B8] mb-1">
                        {popupServiceType === 'room' ? 'Check-Out Date *' : 'Target Hour'}
                      </label>
                      {popupServiceType === 'room' ? (
                        <input 
                          type="date"
                          className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none"
                          value={popupCheckOut}
                          onChange={(e) => setPopupCheckOut(e.target.value)}
                          required={popupServiceType === 'room'}
                        />
                      ) : (
                        <input 
                          type="text"
                          className="w-full bg-[#0F1115] text-[#B0B3B8] border border-white/10 p-2.5 rounded focus:outline-none"
                          placeholder="e.g. 08:00 PM"
                          value={popupCheckOut}
                          onChange={(e) => setPopupCheckOut(e.target.value)}
                        />
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-[#B0B3B8] mb-1">Your Full Name *</label>
                      <input 
                        type="text"
                        className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none text-xs"
                        placeholder="Sir Samrath Goenka"
                        value={popupName}
                        onChange={(e) => setPopupName(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-[#B0B3B8] mb-1">Direct Call Phone *</label>
                      <input 
                        type="text"
                        className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none text-xs"
                        placeholder="+91 99001 22334"
                        value={popupPhone}
                        onChange={(e) => setPopupPhone(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-[#B0B3B8] mb-1">Digital Address *</label>
                    <input 
                      type="email"
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none text-xs"
                      placeholder="user@corporate-firm.com"
                      value={popupEmail}
                      onChange={(e) => setPopupEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="bg-[#0F1115] p-3 rounded.sm border-l border-[#D4AF37] text-[10px] text-[#B0B3B8] flex gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>No tariffs will be requested as per strict digital display privacy protocols.</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#C89B3C] to-[#D4AF37] text-black font-semibold uppercase tracking-wider py-3 rounded-sm hover:shadow-[0_0_10px_rgba(212,175,55,0.45)] transition-all cursor-pointer text-xs"
                  >
                    Submit Secure Request &rarr;
                  </button>
                </form>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
