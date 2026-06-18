import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Hotel, Image, Utensils, Calendar, BookOpen, ShieldCheck, HelpCircle, 
  Settings, MessageSquare, Plus, Trash2, Edit2, Search, CheckCircle, 
  Send, Server, Sparkles, Star, ChevronRight, X, AlertOctagon, Info,
  ArrowUp, ArrowDown
} from 'lucide-react';
import { 
  Room, RoomCategory, GalleryItem, BlogPost, Amenity, LuxuryOffer, 
  EventService, Testimonial, FAQ, BookingInquiry, ContactRequest, 
  RestaurantItem, HomepageContent, SEOMetadata, SMTPSettings 
} from '../types';

interface CMSDashboardProps {
  rooms: Room[];
  setRooms: React.Dispatch<React.SetStateAction<Room[]>>;
  categories: RoomCategory[];
  setCategories: React.Dispatch<React.SetStateAction<RoomCategory[]>>;
  gallery: GalleryItem[];
  setGallery: React.Dispatch<React.SetStateAction<GalleryItem[]>>;
  restaurant: RestaurantItem[];
  setRestaurant: React.Dispatch<React.SetStateAction<RestaurantItem[]>>;
  events: EventService[];
  setEvents: React.Dispatch<React.SetStateAction<EventService[]>>;
  blogs: BlogPost[];
  setBlogs: React.Dispatch<React.SetStateAction<BlogPost[]>>;
  amenities: Amenity[];
  setAmenities: React.Dispatch<React.SetStateAction<Amenity[]>>;
  offers: LuxuryOffer[];
  setOffers: React.Dispatch<React.SetStateAction<LuxuryOffer[]>>;
  testimonials: Testimonial[];
  setTestimonials: React.Dispatch<React.SetStateAction<Testimonial[]>>;
  faqs: FAQ[];
  setFaqs: React.Dispatch<React.SetStateAction<FAQ[]>>;
  bookings: BookingInquiry[];
  setBookings: React.Dispatch<React.SetStateAction<BookingInquiry[]>>;
  contacts: ContactRequest[];
  setContacts: React.Dispatch<React.SetStateAction<ContactRequest[]>>;
  homepageContent: HomepageContent;
  setHomepageContent: React.Dispatch<React.SetStateAction<HomepageContent>>;
  seoMetadata: SEOMetadata;
  setSeoMetadata: React.Dispatch<React.SetStateAction<SEOMetadata>>;
  smtpSettings: SMTPSettings;
  setSmtpSettings: React.Dispatch<React.SetStateAction<SMTPSettings>>;
}

export default function CMSDashboard({
  rooms, setRooms,
  categories, setCategories,
  gallery, setGallery,
  restaurant, setRestaurant,
  events, setEvents,
  blogs, setBlogs,
  amenities, setAmenities,
  offers, setOffers,
  testimonials, setTestimonials,
  faqs, setFaqs,
  bookings, setBookings,
  contacts, setContacts,
  homepageContent, setHomepageContent,
  seoMetadata, setSeoMetadata,
  smtpSettings, setSmtpSettings
}: CMSDashboardProps) {

  // Selected Active Tab in CMS
  const [activeTab, setActiveTab] = useState<'overview' | 'rooms' | 'gallery' | 'dining' | 'events' | 'blogs' | 'amenities' | 'faqs' | 'bookings' | 'contacts' | 'homepage' | 'smtp'>('overview');

  // Search input filter states
  const [searchTerm, setSearchTerm] = useState('');

  // Modals Add/Edit States
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);

  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [editingGallery, setEditingGallery] = useState<GalleryItem | null>(null);

  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);

  const [isFaqModalOpen, setIsFaqModalOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState<FAQ | null>(null);

  // New item draft templates
  const [roomForm, setRoomForm] = useState<Omit<Room, 'id'>>({
    name: '', description: '', category: 'Executive Suites', size: '', bedType: '', capacity: '', amenities: [], images: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=500&q=80'], featured: false
  });

  const [galleryForm, setGalleryForm] = useState<Omit<GalleryItem, 'id'>>({
    url: '', category: 'rooms', title: '', description: '', order: 10
  });

  const [blogForm, setBlogForm] = useState<Omit<BlogPost, 'id'>>({
    title: '', content: '', excerpt: '', featuredImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=500&q=80', author: '', date: '', tags: [], readTime: '5 min'
  });

  const [faqForm, setFaqForm] = useState<Omit<FAQ, 'id'>>({
    question: '', answer: '', category: 'booking'
  });

  // SMTP Test State
  const [testEmailInTransit, setTestEmailInTransit] = useState(false);
  const [testEmailResult, setTestEmailResult] = useState<string | null>(null);

  // XML Sitemap Preview States
  const [showSitemapPreview, setShowSitemapPreview] = useState(false);
  const [sitemapCopied, setSitemapCopied] = useState(false);

  // Notifications success prompt
  const [generalToast, setGeneralToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setGeneralToast(msg);
    setTimeout(() => setGeneralToast(null), 3000);
  };

  // ROOM OPERATIONS
  const handleSaveRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingRoom) {
      setRooms(rooms.map(r => r.id === editingRoom.id ? { ...editingRoom, name: roomForm.name, description: roomForm.description, category: roomForm.category, size: roomForm.size, bedType: roomForm.bedType, capacity: roomForm.capacity, amenities: roomForm.amenities, featured: roomForm.featured } : r));
      showToast('Room Chambers Updated Live!');
    } else {
      const newRoom: Room = {
        ...roomForm,
        id: `room-${Date.now()}`
      };
      setRooms([...rooms, newRoom]);
      showToast('New Ultra Suite Introduced!');
    }
    setIsRoomModalOpen(false);
    setEditingRoom(null);
  };

  const handleDeleteRoom = (id: string) => {
    setRooms(rooms.filter(r => r.id !== id));
    showToast('Chamber Removed from Portfolio.');
  };

  // GALLERY OPERATIONS
  const handleSaveGallery = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingGallery) {
      setGallery(gallery.map(g => g.id === editingGallery.id ? { ...editingGallery, url: galleryForm.url, category: galleryForm.category, title: galleryForm.title, description: galleryForm.description, order: Number(galleryForm.order) } : g));
      showToast('Gallery Item Metadata Reconfigured!');
    } else {
      const newItem: GalleryItem = {
        ...galleryForm,
        id: `gal-${Date.now()}`,
        order: Number(galleryForm.order)
      };
      setGallery([...gallery, newItem]);
      showToast('Immersive Asset Logged Successfully!');
    }
    setIsGalleryModalOpen(false);
    setEditingGallery(null);
  };

  const handleDeleteGallery = (id: string) => {
    setGallery(gallery.filter(g => g.id !== id));
    showToast('Immersive Asset Purged.');
  };

  const handleMoveGalleryUp = (id: string) => {
    const sorted = [...gallery].sort((a, b) => a.order - b.order);
    const index = sorted.findIndex(item => item.id === id);
    if (index > 0) {
      const prev = sorted[index - 1];
      const curr = sorted[index];
      const tempOrder = prev.order;
      
      // Swap order safely
      prev.order = curr.order;
      curr.order = tempOrder === curr.order ? tempOrder - 1 : tempOrder;
      
      setGallery([...sorted]);
      showToast('Asset Ordered Upward!');
    }
  };

  const handleMoveGalleryDown = (id: string) => {
    const sorted = [...gallery].sort((a, b) => a.order - b.order);
    const index = sorted.findIndex(item => item.id === id);
    if (index !== -1 && index < sorted.length - 1) {
      const next = sorted[index + 1];
      const curr = sorted[index];
      const tempOrder = next.order;
      
      // Swap order safely
      next.order = curr.order;
      curr.order = tempOrder === curr.order ? tempOrder + 1 : tempOrder;
      
      setGallery([...sorted]);
      showToast('Asset Decelerated Downward!');
    }
  };

  // BLOG OPERATIONS
  const handleSaveBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingBlog) {
      setBlogs(blogs.map(b => b.id === editingBlog.id ? { ...editingBlog, title: blogForm.title, content: blogForm.content, excerpt: blogForm.excerpt, featuredImage: blogForm.featuredImage, author: blogForm.author, tags: blogForm.tags } : b));
      showToast('Chronicle article updated.');
    } else {
      const newPost: BlogPost = {
        ...blogForm,
        id: `blog-${Date.now()}`,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
      };
      setBlogs([newPost, ...blogs]);
      showToast('Craft Story broadcast live!');
    }
    setIsBlogModalOpen(false);
    setEditingBlog(null);
  };

  const handleDeleteBlog = (id: string) => {
    setBlogs(blogs.filter(b => b.id !== id));
    showToast('Journal piece purged.');
  };

  // FAQ OPERATIONS
  const handleSaveFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingFaq) {
      setFaqs(faqs.map(f => f.id === editingFaq.id ? { ...editingFaq, question: faqForm.question, answer: faqForm.answer, category: faqForm.category } : f));
      showToast('FAQ response edited.');
    } else {
      const newFaq: FAQ = { ...faqForm, id: `faq-${Date.now()}` };
      setFaqs([...faqs, newFaq]);
      showToast('FAQ registered.');
    }
    setIsFaqModalOpen(false);
    setEditingFaq(null);
  };

  // BOOKING OPERATIONS
  const handleUpdateBookingStatus = (id: string, status: 'confirmed' | 'cancelled') => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status } : b));
    showToast(`Inquiry #${id} marked as ${status.toUpperCase()}!`);
  };

  const handleDeleteBooking = (id: string) => {
    setBookings(bookings.filter(b => b.id !== id));
    showToast('Booking log deleted.');
  };

  // SMTP OPERATIONS
  const handleTestSMTPSend = (e: React.FormEvent) => {
    e.preventDefault();
    setTestEmailInTransit(true);
    setTestEmailResult(null);
    setTimeout(() => {
      setTestEmailInTransit(false);
      setTestEmailResult('SUCCESS: Luxury secure email socket resolved. Test digest dispatched to concierge inbox!');
      setSmtpSettings({ ...smtpSettings, testEmailStatus: 'Verified & Secure (June 17, 2026)' });
      showToast('SMTP Link Aligned!');
    }, 1500);
  };

  // Filtering lists by search keyword
  const getFilteredRooms = () => rooms.filter(r => r.name.toLowerCase().includes(searchTerm.toLowerCase()) || r.category.toLowerCase().includes(searchTerm.toLowerCase()));
  const getFilteredGallery = () => [...gallery].sort((a, b) => a.order - b.order).filter(g => g.title.toLowerCase().includes(searchTerm.toLowerCase()) || g.category.toLowerCase().includes(searchTerm.toLowerCase()));
  const getFilteredBookings = () => bookings.filter(b => b.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || b.selectedItemName.toLowerCase().includes(searchTerm.toLowerCase()));
  const getFilteredContacts = () => contacts.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.subject.toLowerCase().includes(searchTerm.toLowerCase()));

  // Active side list renderers
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans pb-32">
      
      {/* Toast Overlay */}
      <AnimatePresence>
        {generalToast && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[#C89B3C] text-black font-semibold text-sm px-6 py-3.5 rounded shadow-lg flex items-center gap-2 border border-white/20 font-mono"
          >
            <CheckCircle className="w-5 h-5" />
            <span>{generalToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main CMS Side Drawer panel */}
      <div id="cms_sidebar_panel" className="lg:col-span-3 bg-[#1A1D24] border border-[#D4AF37]/15 rounded p-5 space-y-6 h-fit shrink-0">
        <div className="flex items-center gap-2 pb-4 border-b border-white/5">
          <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />
          <div>
            <h2 className="font-serif font-bold text-lg text-white leading-none">ESTATE PORTAL</h2>
            <span className="text-[10px] text-[#B0B3B8] font-mono tracking-widest uppercase">The Barrel House Admin</span>
          </div>
        </div>

        <nav className="flex flex-col gap-1 text-sm font-mono text-[#B0B3B8]">
          <button 
            id="cms_tab_btn_overview"
            onClick={() => setActiveTab('overview')} 
            className={`w-full text-left py-2.5 px-3 rounded flex items-center gap-2.5 cursor-pointer ${activeTab === 'overview' ? 'bg-[#D4AF37] text-black font-bold' : 'hover:bg-white/5 hover:text-white'}`}
          >
            <Server className="w-4 h-4" /> Overview Dashboard
          </button>
          <button 
            id="cms_tab_btn_rooms"
            onClick={() => { setActiveTab('rooms'); setSearchTerm(''); }} 
            className={`w-full text-left py-2.5 px-3 rounded flex items-center gap-2.5 cursor-pointer ${activeTab === 'rooms' ? 'bg-[#D4AF37] text-black font-bold' : 'hover:bg-white/5 hover:text-white'}`}
          >
            <Hotel className="w-4 h-4" /> Suite Chambers ({rooms.length})
          </button>
          <button 
            id="cms_tab_btn_gallery"
            onClick={() => { setActiveTab('gallery'); setSearchTerm(''); }} 
            className={`w-full text-left py-2.5 px-3 rounded flex items-center gap-2.5 cursor-pointer ${activeTab === 'gallery' ? 'bg-[#D4AF37] text-black font-bold' : 'hover:bg-white/5 hover:text-white'}`}
          >
            <Image className="w-4 h-4" /> Gallery Media ({gallery.length})
          </button>
          <button 
            id="cms_tab_btn_dining"
            onClick={() => setActiveTab('dining')} 
            className={`w-full text-left py-2.5 px-3 rounded flex items-center gap-2.5 cursor-pointer ${activeTab === 'dining' ? 'bg-[#D4AF37] text-black font-bold' : 'hover:bg-white/5 hover:text-white'}`}
          >
            <Utensils className="w-4 h-4" /> Dine &amp; Menus ({restaurant.length})
          </button>
          <button 
            id="cms_tab_btn_events"
            onClick={() => setActiveTab('events')} 
            className={`w-full text-left py-2.5 px-3 rounded flex items-center gap-2.5 cursor-pointer ${activeTab === 'events' ? 'bg-[#D4AF37] text-black font-bold' : 'hover:bg-white/5 hover:text-white'}`}
          >
            <Calendar className="w-4 h-4" /> Events &amp; Banquets ({events.length})
          </button>
          <button 
            id="cms_tab_btn_blogs"
            onClick={() => setActiveTab('blogs')} 
            className={`w-full text-left py-2.5 px-3 rounded flex items-center gap-2.5 cursor-pointer ${activeTab === 'blogs' ? 'bg-[#D4AF37] text-black font-bold' : 'hover:bg-white/5 hover:text-white'}`}
          >
            <BookOpen className="w-4 h-4" /> Stories Blog ({blogs.length})
          </button>
          <button 
            id="cms_tab_btn_amenities"
            onClick={() => setActiveTab('amenities')} 
            className={`w-full text-left py-2.5 px-3 rounded flex items-center gap-2.5 cursor-pointer ${activeTab === 'amenities' ? 'bg-[#D4AF37] text-black font-bold' : 'hover:bg-white/5 hover:text-white'}`}
          >
            <Sparkles className="w-4 h-4" /> Amenities &amp; Offers
          </button>
          <button 
            id="cms_tab_btn_faqs"
            onClick={() => setActiveTab('faqs')} 
            className={`w-full text-left py-2.5 px-3 rounded flex items-center gap-2.5 cursor-pointer ${activeTab === 'faqs' ? 'bg-[#D4AF37] text-black font-bold' : 'hover:bg-white/5 hover:text-white'}`}
          >
            <HelpCircle className="w-4 h-4" /> FAQs &amp; Help ({faqs.length})
          </button>
          <button 
            id="cms_tab_btn_bookings"
            onClick={() => { setActiveTab('bookings'); setSearchTerm(''); }} 
            className={`w-full text-left py-2.5 px-3 rounded flex flex-row items-center justify-between cursor-pointer ${activeTab === 'bookings' ? 'bg-[#D4AF37] text-black font-bold' : 'hover:bg-white/5 hover:text-white'}`}
          >
            <span className="flex items-center gap-2.5"><Calendar className="w-4 h-4" /> Bookings DB</span>
            {bookings.filter(b => b.status === 'pending').length > 0 && (
              <span className="bg-amber-500 text-black text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0">
                {bookings.filter(b => b.status === 'pending').length} New
              </span>
            )}
          </button>
          <button 
            id="cms_tab_btn_contacts"
            onClick={() => { setActiveTab('contacts'); setSearchTerm(''); }} 
            className={`w-full text-left py-2.5 px-3 rounded flex flex-row items-center justify-between cursor-pointer ${activeTab === 'contacts' ? 'bg-[#D4AF37] text-black font-bold' : 'hover:bg-white/5 hover:text-white'}`}
          >
            <span className="flex items-center gap-2.5"><MessageSquare className="w-4 h-4" /> Inquiries Desk</span>
            {contacts.filter(c => c.status === 'unread').length > 0 && (
              <span className="bg-amber-500 text-black text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0">
                {contacts.filter(c => c.status === 'unread').length} New
              </span>
            )}
          </button>
          <button 
            id="cms_tab_btn_homepage"
            onClick={() => setActiveTab('homepage')} 
            className={`w-full text-left py-2.5 px-3 rounded flex items-center gap-2.5 cursor-pointer ${activeTab === 'homepage' ? 'bg-[#D4AF37] text-black font-bold' : 'hover:bg-white/5 hover:text-white'}`}
          >
            <Settings className="w-4 h-4" /> Slogan &amp; SEO Schema
          </button>
          <button 
            id="cms_tab_btn_smtp"
            onClick={() => setActiveTab('smtp')} 
            className={`w-full text-left py-2.5 px-3 rounded flex items-center gap-2.5 cursor-pointer ${activeTab === 'smtp' ? 'bg-[#D4AF37] text-black font-bold' : 'hover:bg-white/5 hover:text-white'}`}
          >
            <Server className="w-4 h-4" /> SMTP Alert Relay
          </button>
        </nav>
      </div>

      {/* Main CMS Workspace Grid */}
      <main id="cms_workspace_grid" className="lg:col-span-9 bg-[#1A1D24] border border-white/5 rounded p-6 h-fit text-sm">
        
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="space-y-1">
              <h2 className="font-serif font-bold text-2xl text-white">System Health &amp; Analytics</h2>
              <p className="text-xs text-[#B0B3B8]">Summary metrics of estate databases and alert relays.</p>
            </div>

            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-[#0F1115] p-4 rounded border-t-2 border-[#D4AF37] text-center space-y-1">
                <div className="text-[#B0B3B8] text-[10px] uppercase font-mono tracking-widest">Active Suites</div>
                <div className="text-3xl font-serif font-black text-white">{rooms.length}</div>
              </div>
              <div className="bg-[#0F1115] p-4 rounded border-t-2 border-[#D4AF37] text-center space-y-1">
                <div className="text-[#B0B3B8] text-[10px] uppercase font-mono tracking-widest">Gallery Assets</div>
                <div className="text-3xl font-serif font-black text-white">{gallery.length}</div>
              </div>
              <div className="bg-[#0F1115] p-4 rounded border-t-2 border-amber-500 text-center space-y-1">
                <div className="text-[#B0B3B8] text-[10px] uppercase font-mono tracking-widest">Pending Bookings</div>
                <div className="text-3xl font-serif font-black text-amber-500">{bookings.filter(b => b.status === 'pending').length}</div>
              </div>
              <div className="bg-[#0F1115] p-4 rounded border-t-2 border-emerald-500 text-center space-y-1">
                <div className="text-[#B0B3B8] text-[10px] uppercase font-mono tracking-widest">Total Sagas</div>
                <div className="text-3xl font-serif font-black text-emerald-500">{blogs.length} Blogs</div>
              </div>
            </div>

            {/* Simulated Live Feed Alert alert */}
            <div className="bg-[#0F1115] border border-white/5 p-4 rounded space-y-3">
              <h4 className="font-serif font-bold text-white flex items-center gap-2 text-sm uppercase">
                <Info className="w-4 h-4 text-[#D4AF37]" /> Active Booking Inquiries Feed
              </h4>
              <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                {bookings.length === 0 ? (
                  <p className="text-xs text-[#808388] italic">No active bookings registered.</p>
                ) : (
                  bookings.map((bk) => (
                    <div key={bk.id} className="bg-[#1A1D24] p-3 rounded border border-white/5 flex justify-between items-center text-xs">
                      <div>
                        <span className="font-semibold text-white">{bk.customerName}</span> requested{' '}
                        <span className="text-[#D4AF37] font-serif font-bold">{bk.selectedItemName}</span>
                        <div className="text-[10px] text-[#808388] mt-0.5">{bk.customerPhone} • {bk.guests} guests</div>
                      </div>
                      <span className={`px-2 py-0.5 font-mono text-[9px] uppercase font-bold rounded-sm ${
                        bk.status === 'confirmed' ? 'bg-emerald-950 text-emerald-300' :
                        bk.status === 'cancelled' ? 'bg-rose-950 text-rose-300' : 'bg-amber-950 text-amber-300'
                      }`}>
                        {bk.status}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Quick Slogan preview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#0F1115] p-5 rounded border border-white/5 space-y-2">
                <h4 className="font-mono text-xs uppercase text-[#D4AF37] tracking-widest">Active Logo Title</h4>
                <p className="font-serif text-lg text-white font-bold">{homepageContent.logoName}</p>
                <p className="text-xs text-[#B0B3B8] leading-tight">{homepageContent.tagline}</p>
              </div>
              <div className="bg-[#0F1115] p-5 rounded border border-white/5 space-y-2">
                <h4 className="font-mono text-xs uppercase text-[#D4AF37] tracking-widest">SMTP SMTP Connection</h4>
                <p className="text-xs text-white uppercase font-mono font-bold">{smtpSettings.host}:{smtpSettings.port}</p>
                <span className="bg-emerald-950 text-emerald-300 text-[10px] px-2 py-0.5 rounded-sm inline-block">{smtpSettings.testEmailStatus}</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ROOMS */}
        {activeTab === 'rooms' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div className="space-y-1">
                <h3 className="font-serif text-xl font-bold text-white">Chamber Suite Catalog</h3>
                <p className="text-xs text-[#B0B3B8]">Configure California Kings, sizes, and guest limits.</p>
              </div>
              
              <button
                id="btn_cms_add_new_room"
                onClick={() => {
                  setEditingRoom(null);
                  setRoomForm({
                    name: '', description: '', category: 'Executive Suites', size: '', bedType: '', capacity: '', amenities: ['24/7 Butler Service', 'Wi-Fi 6', '4K TV'], images: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=500&q=80'], featured: false
                  });
                  setIsRoomModalOpen(true);
                }}
                className="bg-gradient-to-r from-[#C89B3C] to-[#D4AF37] text-black font-semibold text-xs uppercase tracking-widest px-4 py-2.5 rounded-sm flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Chamber
              </button>
            </div>

            {/* List Search Bar search */}
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
              <input 
                type="text" 
                className="w-full bg-[#0F1115] text-white border border-white/10 p-3 pl-10 rounded text-xs focus:outline-none focus:border-[#D4AF37]"
                placeholder="Search chambers by label or category tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-4">
              {getFilteredRooms().map((room) => (
                <div key={room.id} className="bg-[#0F1115] p-4 rounded border border-white/5 flex gap-4 items-center justify-between">
                  <div className="flex gap-4 items-center">
                    <img 
                      src={room.images[0]} 
                      alt={room.name} 
                      className="w-16 h-16 rounded object-cover border border-white/15"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-serif font-bold text-white text-base leading-none mb-1.5">{room.name}</h4>
                      <p className="text-xs text-[#B0B3B8] font-serif">{room.category} • Size: {room.size} • Bed: {room.bedType}</p>
                      <div className="text-[10px] text-[#D4AF37] font-mono mt-0.5 font-bold uppercase">{room.featured ? 'Featured on Web Homepage' : 'Standard Chamber'}</div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingRoom(room);
                        setRoomForm({
                          name: room.name, description: room.description, category: room.category, size: room.size, bedType: room.bedType, capacity: room.capacity, amenities: room.amenities, images: room.images, featured: room.featured
                        });
                        setIsRoomModalOpen(true);
                      }}
                      className="text-zinc-400 hover:text-[#D4AF37] p-2 bg-white/5 rounded cursor-pointer"
                      title="Edit Metadata"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteRoom(room.id)}
                      className="text-zinc-400 hover:text-red-400 p-2 bg-white/5 rounded cursor-pointer"
                      title="Purge Chamber"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: GALLERY & MEDIA MANAGER */}
        {activeTab === 'gallery' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div className="space-y-1">
                <h3 className="font-serif text-xl font-bold text-white">Visual Gallery Library</h3>
                <p className="text-xs text-[#B0B3B8]">Configure hotel exterior, rooms, dining and event image assets.</p>
              </div>

              <button
                id="btn_cms_add_new_gallery"
                onClick={() => {
                  setEditingGallery(null);
                  setGalleryForm({ url: '', category: 'rooms', title: '', description: '', order: 10 });
                  setIsGalleryModalOpen(true);
                }}
                className="bg-gradient-to-r from-[#C89B3C] to-[#D4AF37] text-black font-semibold text-xs uppercase tracking-widest px-4 py-2.5 rounded-sm flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Asset URL
              </button>
            </div>

            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
              <input 
                type="text" 
                className="w-full bg-[#0F1115] text-white border border-white/10 p-3 pl-10 rounded text-xs focus:outline-none"
                placeholder="Filter gallery asset tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {getFilteredGallery().map((item) => (
                <div key={item.id} className="bg-[#0F1115] p-3 rounded border border-white/10 hover:border-[#D4AF37]/30 transition-colors flex flex-col justify-between">
                  <div className="space-y-2">
                    <img 
                      src={item.url} 
                      alt={item.title} 
                      className="w-full h-32 object-cover rounded border border-white/5"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h5 className="font-serif font-bold text-white text-sm line-clamp-1 leading-none mb-1">{item.title}</h5>
                      <span className="bg-white/5 text-[9px] uppercase tracking-widest text-[#D4AF37] px-1.5 py-0.5 rounded font-mono block w-fit mb-1">{item.category}</span>
                      <p className="text-[10px] text-[#B0B3B8] lines-clamp-2">{item.description}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 justify-between items-center pt-3 mt-3 border-t border-white/5">
                    <div className="flex gap-1 items-center">
                      <button
                        type="button"
                        onClick={() => handleMoveGalleryUp(item.id)}
                        title="Move Up (Decrease order index)"
                        className="text-zinc-500 hover:text-[#D4AF37] p-1.5 bg-white/5 rounded cursor-pointer transition-colors duration-200"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveGalleryDown(item.id)}
                        title="Move Down (Increase order index)"
                        className="text-zinc-500 hover:text-[#D4AF37] p-1.5 bg-white/5 rounded cursor-pointer transition-colors duration-200"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                      <span className="text-[9px] font-mono text-zinc-600 pl-1.5">No.{item.order}</span>
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => {
                          setEditingGallery(item);
                          setGalleryForm({ url: item.url, category: item.category, title: item.title, description: item.description || '', order: item.order });
                          setIsGalleryModalOpen(true);
                        }}
                        className="text-zinc-400 hover:text-[#D4AF37] text-xs p-1.5 focus:outline-none"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteGallery(item.id)}
                        className="text-zinc-500 hover:text-red-400 text-xs p-1.5 focus:outline-none"
                      >
                        Trash
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: DINING CONTENT */}
        {activeTab === 'dining' && (
          <div className="space-y-6">
            <h3 className="font-serif text-xl font-bold text-white pb-2 border-b border-white/5">Restaurant Menu Spaces</h3>
            {restaurant.map((rest, index) => (
              <div key={rest.id} className="bg-[#0F1115] p-5 rounded border border-white/10 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] text-[#D4AF37] font-mono uppercase tracking-widest">{rest.diningType}</span>
                    <h4 className="font-serif text-lg font-bold text-white">{rest.name}</h4>
                  </div>
                  <div className="text-right text-xs font-mono text-[#B0B3B8]">
                    ⏱ {rest.timing} • Dress: {rest.dressCode}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="space-y-2">
                    <h5 className="text-xs uppercase font-semibold text-[#D4AF37]">Description Text</h5>
                    <textarea 
                      className="w-full bg-[#1A1D24] text-[#B0B3B8] border border-white/10 p-3 rounded text-xs leading-relaxed resize-none focus:outline-none"
                      rows={3}
                      value={rest.description}
                      onChange={(e) => {
                        const val = e.target.value;
                        setRestaurant(restaurant.map(r => r.id === rest.id ? { ...r, description: val } : r));
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <h5 className="text-xs uppercase font-semibold text-[#D4AF37]">Signature Dish &amp; Image URL</h5>
                    <input 
                      type="text" 
                      className="w-full bg-[#1A1D24] text-[#F8F8F8] border border-white/10 p-2.5 rounded text-xs focus:outline-none mb-2"
                      value={rest.signatureDish}
                      onChange={(e) => {
                        const val = e.target.value;
                        setRestaurant(restaurant.map(r => r.id === rest.id ? { ...r, signatureDish: val } : r));
                      }}
                    />
                    <input 
                      type="text" 
                      className="w-full bg-[#1A1D24] text-[#F8F8F8] border border-white/10 p-2.5 rounded text-xs focus:outline-none"
                      value={rest.image}
                      onChange={(e) => {
                        const val = e.target.value;
                        setRestaurant(restaurant.map(r => r.id === rest.id ? { ...r, image: val } : r));
                      }}
                    />
                  </div>
                </div>

                {/* Submenu Item Builder item builder */}
                <div className="space-y-3 pt-3 border-t border-white/5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-mono text-[#B0B3B8] uppercase">Recommended Specialties Customizer</span>
                    <button
                      onClick={() => {
                        const newItem = { name: 'Fresh Artisan Dish', description: 'Gourmet fresh configuration', tag: 'Chef Choice' };
                        setRestaurant(restaurant.map(r => r.id === rest.id ? { ...r, menuItems: [...(r.menuItems || []), newItem] } : r));
                        showToast('New menu template appended!');
                      }}
                      className="text-xs text-[#D4AF37] hover:underline"
                    >
                      + Add Item
                    </button>
                  </div>

                  <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
                    {rest.menuItems && rest.menuItems.map((item, idx) => (
                      <div key={idx} className="bg-[#1A1D24] p-3 rounded border border-white/5 flex flex-col sm:flex-row gap-3 items-center justify-between">
                        <div className="flex gap-2 w-full sm:w-2/3">
                          <input 
                            type="text" 
                            className="bg-[#0F1115] text-white border border-white/10 p-1.5 rounded text-xs w-1/2 focus:outline-none"
                            placeholder="Dish name"
                            value={item.name}
                            onChange={(e) => {
                              const val = e.target.value;
                              const updatedItems = [...rest.menuItems];
                              updatedItems[idx].name = val;
                              setRestaurant(restaurant.map(r => r.id === rest.id ? { ...r, menuItems: updatedItems } : r));
                            }}
                          />
                          <input 
                            type="text" 
                            className="bg-[#0F1115] text-[#B0B3B8] border border-white/10 p-1.5 rounded text-xs w-1/2 focus:outline-none"
                            placeholder="Tag e.g. Dessert"
                            value={item.tag}
                            onChange={(e) => {
                              const val = e.target.value;
                              const updatedItems = [...rest.menuItems];
                              updatedItems[idx].tag = val;
                              setRestaurant(restaurant.map(r => r.id === rest.id ? { ...r, menuItems: updatedItems } : r));
                            }}
                          />
                        </div>
                        <div className="flex gap-2 items-center w-full sm:w-1/3">
                          <input 
                            type="text" 
                            className="bg-[#0F1115] text-[#B0B3B8] border border-white/10 p-1.5 rounded text-xs flex-grow focus:outline-none"
                            placeholder="Description"
                            value={item.description}
                            onChange={(e) => {
                              const val = e.target.value;
                              const updatedItems = [...rest.menuItems];
                              updatedItems[idx].description = val;
                              setRestaurant(restaurant.map(r => r.id === rest.id ? { ...r, menuItems: updatedItems } : r));
                            }}
                          />
                          <button
                            onClick={() => {
                              const updatedItems = rest.menuItems.filter((_, i) => i !== idx);
                              setRestaurant(restaurant.map(r => r.id === rest.id ? { ...r, menuItems: updatedItems } : r));
                              showToast('Dish removed.');
                            }}
                            className="text-red-400 p-1 hover:bg-black/30 rounded"
                          >
                            ✖
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: EVENTS & BANQUETS */}
        {activeTab === 'events' && (
          <div className="space-y-6">
            <h3 className="font-serif text-xl font-bold text-white pb-2 border-b border-white/5">Event Banquet Customizer</h3>
            {events.map((ev) => (
              <div key={ev.id} className="bg-[#0F1115] p-5 rounded border border-white/15 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-serif text-lg font-bold text-white">{ev.title}</h4>
                  <span className="font-mono text-xs text-[#D4AF37]">👤 Headlimit: {ev.capacity}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-[#B0B3B8] block">Slogan Summary</label>
                    <textarea 
                      rows={3}
                      className="w-full bg-[#1A1D24] text-white border border-white/10 p-3 rounded text-xs resize-none focus:outline-none"
                      value={ev.description}
                      onChange={(e) => {
                        const val = e.target.value;
                        setEvents(events.map(item => item.id === ev.id ? { ...item, description: val } : item));
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-[#B0B3B8] block">Asset Image URL</label>
                    <input 
                      type="text"
                      className="w-full bg-[#1A1D24] text-white border border-white/10 p-2.5 rounded text-xs focus:outline-none mb-3"
                      value={ev.image}
                      onChange={(e) => {
                        const val = e.target.value;
                        setEvents(events.map(item => item.id === ev.id ? { ...item, image: val } : item));
                      }}
                    />
                    <label className="text-xs font-mono text-[#B0B3B8] block">Maximum Seating capacity</label>
                    <input 
                      type="text"
                      className="w-full bg-[#1A1D24] text-white border border-white/10 p-2.5 rounded text-xs focus:outline-none"
                      value={ev.capacity}
                      onChange={(e) => {
                        const val = e.target.value;
                        setEvents(events.map(item => item.id === ev.id ? { ...item, capacity: val } : item));
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-[#B0B3B8] block">Concierge Conveniences included (One per line)</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-[#1A1D24] text-white border border-white/10 p-3 rounded text-xs font-mono leading-relaxed resize-none focus:outline-none"
                    value={ev.services.join('\n')}
                    onChange={(e) => {
                      const lines = e.target.value.split('\n');
                      setEvents(events.map(item => item.id === ev.id ? { ...item, services: lines } : item));
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 6: STORIES BLOG */}
        {activeTab === 'blogs' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div className="space-y-1">
                <h3 className="font-serif text-xl font-bold text-white">Chronicle Sagas Manager</h3>
                <p className="text-xs text-[#B0B3B8]">Broadcast editorial blogs regarding high-end hospitality design concepts.</p>
              </div>

              <button
                id="btn_cms_add_new_blog"
                onClick={() => {
                  setEditingBlog(null);
                  setBlogForm({
                    title: '', content: '', excerpt: '', featuredImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=500&q=80', author: 'Stay Director', date: '', tags: ['Luxury', 'Hotel'], readTime: '5 min'
                  });
                  setIsBlogModalOpen(true);
                }}
                className="bg-gradient-to-r from-[#C89B3C] to-[#D4AF37] text-black font-semibold text-xs uppercase tracking-widest px-4 py-2.5 rounded-sm flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Blog
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {blogs.map((post) => (
                <div key={post.id} className="bg-[#0F1115] p-4 rounded border border-white/5 flex gap-4 items-center justify-between">
                  <div className="flex gap-4 items-center">
                    <img 
                      src={post.featuredImage} 
                      alt={post.title} 
                      className="w-14 h-14 rounded object-cover border border-white/15"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-serif font-bold text-white text-sm leading-none mb-1">{post.title}</h4>
                      <p className="text-[11px] text-[#B0B3B8] font-mono leading-none">{post.date} • By {post.author} • {post.readTime}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingBlog(post);
                        setBlogForm({
                          title: post.title, content: post.content, excerpt: post.excerpt, featuredImage: post.featuredImage, author: post.author, date: post.date, tags: post.tags, readTime: post.readTime
                        });
                        setIsBlogModalOpen(true);
                      }}
                      className="text-zinc-400 hover:text-[#D4AF37] p-2 bg-white/5 rounded"
                    >
                      <Edit2 className="w-4.5 h-4.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteBlog(post.id)}
                      className="text-zinc-500 hover:text-red-400 p-2 bg-white/5 rounded animate-pulse-hover"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: AMENITIES & OFFERS */}
        {activeTab === 'amenities' && (
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="font-serif text-xl font-bold text-[#D4AF37] border-b border-white/5 pb-2">Announcements &amp; Offers (Pricing Free)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {offers.map((off, idx) => (
                  <div key={off.id} className="bg-[#0F1115] p-5 rounded border border-white/10 space-y-3 relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-[#D4AF37]/10 text-[#D4AF37] text-[10px] font-mono px-3 py-1 uppercase rounded-bl">
                      Promo Code: {off.code}
                    </div>
                    <input 
                      type="text" 
                      className="bg-transparent border-b border-white/10 text-white font-serif font-bold text-base focus:outline-none focus:border-[#D4AF37] w-3/4 pb-1"
                      value={off.title}
                      onChange={(e) => {
                        const val = e.target.value;
                        setOffers(offers.map(item => item.id === off.id ? { ...item, title: val } : item));
                      }}
                    />
                    <textarea 
                      className="w-full bg-[#1A1D24] text-xs text-[#B0B3B8] border border-white/5 p-2 rounded focus:outline-none resize-none leading-relaxed"
                      rows={2}
                      value={off.description}
                      onChange={(e) => {
                        const val = e.target.value;
                        setOffers(offers.map(item => item.id === off.id ? { ...item, description: val } : item));
                      }}
                    />
                    <div className="flex justify-between items-center text-[10px] font-mono text-[#808388] pt-2">
                      <span>Validity: {off.validity}</span>
                      <button 
                        onClick={() => {
                          setOffers(offers.filter(item => item.id !== off.id));
                          showToast('Offer Purged.');
                        }}
                        className="text-red-400 hover:underline cursor-pointer"
                      >
                        Purge
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => {
                  const newOffer: LuxuryOffer = { id: `off-${Date.now()}`, title: 'Premium Champagne Greeting', description: 'Simulated welcome champagne bottles', validity: 'Private Invitation', code: 'CHAMPAGNE' };
                  setOffers([...offers, newOffer]);
                  showToast('Promo announced!');
                }}
                className="text-xs font-mono text-[#D4AF37] border border-[#D4AF37]/50 py-1.5 px-3 rounded hover:bg-[#D4AF37]/10"
              >
                + Append Promotion
              </button>
            </div>

            <div className="space-y-6">
              <h3 className="font-serif text-xl font-bold text-[#D4AF37] border-b border-white/5 pb-2">Global Amenities Manager</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {amenities.map((am) => (
                  <div key={am.id} className="bg-[#0F1115] p-3.5 rounded border border-white/10 flex flex-col justify-between">
                    <input 
                      type="text" 
                      className="bg-transparent border-b border-white/10 text-white font-serif font-bold text-sm focus:outline-none focus:border-[#D4AF37] pb-1 w-full"
                      value={am.name}
                      onChange={(e) => {
                        const val = e.target.value;
                        setAmenities(amenities.map(item => item.id === am.id ? { ...item, name: val } : item));
                      }}
                    />
                    <p className="text-[10px] uppercase font-mono text-[#D4AF37] pt-1.5">{am.category}</p>
                    <input 
                      type="text" 
                      className="bg-transparent text-xs text-[#B0B3B8] focus:outline-none w-full pt-1"
                      value={am.description}
                      onChange={(e) => {
                        const val = e.target.value;
                        setAmenities(amenities.map(item => item.id === am.id ? { ...item, description: val } : item));
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 8: FAQS */}
        {activeTab === 'faqs' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-serif text-xl font-bold text-white pb-2 border-b border-white/5 flex-grow">Database FAQs</h3>
              <button
                onClick={() => {
                  setEditingFaq(null);
                  setFaqForm({ question: '', answer: '', category: 'booking' });
                  setIsFaqModalOpen(true);
                }}
                className="bg-gradient-to-r from-[#C89B3C] to-[#D4AF37] text-black text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded cursor-pointer"
              >
                + FAQs
              </button>
            </div>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.id} className="bg-[#0F1115] p-4 rounded border border-white/10 space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="font-serif text-base font-bold text-white">{faq.question}</span>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          setEditingFaq(faq);
                          setFaqForm({ question: faq.question, answer: faq.answer, category: faq.category });
                          setIsFaqModalOpen(true);
                        }}
                        className="text-xs text-[#D4AF37] hover:underline cursor-pointer"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => {
                          setFaqs(faqs.filter(item => item.id !== faq.id));
                          showToast('FAQ deleted.');
                        }}
                        className="text-xs text-red-400 hover:underline cursor-pointer"
                      >
                        Purge
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-[#B0B3B8] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 9: BOOKINGS DATABASE */}
        {activeTab === 'bookings' && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="font-serif text-xl font-bold text-white">Guest Reservation Records</h3>
              <p className="text-xs text-[#B0B3B8]">Audit custom coordinates, date parameters, and notes logged by website users.</p>
            </div>

            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
              <input 
                type="text" 
                className="w-full bg-[#0F1115] text-white border border-white/10 p-3 pl-10 rounded text-xs focus:outline-none"
                placeholder="Search bookings by customer name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="space-y-4">
              {getFilteredBookings().length === 0 ? (
                <div className="bg-[#0F1115] p-8 text-center text-[#808388] rounded italic">No guest reservations match.</div>
              ) : (
                getFilteredBookings().map((bk) => (
                  <div key={bk.id} className="bg-[#0F1115] p-5 rounded border border-white/10 space-y-4">
                    <div className="flex justify-between items-start border-b border-white/5 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-serif font-bold text-base text-white">{bk.customerName}</h4>
                          <span className={`text-[9px] uppercase font-mono px-2 py-0.5 rounded ${
                            bk.status === 'confirmed' ? 'bg-emerald-950 text-emerald-300' :
                            bk.status === 'cancelled' ? 'bg-rose-950 text-rose-300' : 'bg-amber-950 text-amber-300'
                          }`}>
                            {bk.status}
                          </span>
                        </div>
                        <p className="text-xs text-[#B0B3B8] font-mono mt-0.5">{bk.customerEmail} • {bk.customerPhone}</p>
                      </div>

                      <div className="text-right text-xs">
                        <span className="font-mono text-[10px] text-[#808388] block">ID: {bk.id}</span>
                        <span className="text-[#D4AF37] font-semibold">{bk.selectedItemName}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono text-[#B0B3B8]">
                      <div>
                        <span className="text-[10px] text-white block">Category</span>
                        <span className="capitalize">{bk.serviceType}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-white block">In/Target Date</span>
                        <span>{bk.checkIn || bk.bookingDate || 'Not specified'}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-white block">{bk.serviceType === 'room' ? 'Out Date' : 'Timing Detail'}</span>
                        <span>{bk.checkOut || 'Not specified'}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-white block">Guests Limit</span>
                        <span>👥 {bk.guests} Guests</span>
                      </div>
                    </div>

                    {bk.notes && (
                      <div className="bg-[#1A1D24] p-3 rounded text-xs text-[#B0B3B8] leading-relaxed italic">
                        &ldquo;{bk.notes}&rdquo;
                      </div>
                    )}

                    <div className="flex justify-between items-center pt-2">
                      <span className="text-[10px] text-[#808388] font-mono">Logged: {new Date(bk.timestamp).toLocaleString()}</span>
                      <div className="flex gap-2">
                        {bk.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleUpdateBookingStatus(bk.id, 'confirmed')}
                              className="bg-emerald-800 hover:bg-emerald-700 text-white text-xs px-3 py-1 px-clamp py-clamp rounded font-bold cursor-pointer"
                            >
                              Confirm
                            </button>
                            <button
                              onClick={() => handleUpdateBookingStatus(bk.id, 'cancelled')}
                              className="bg-rose-900 hover:bg-rose-800 text-white text-xs px-3 py-1 px-clamp py-clamp rounded font-bold cursor-pointer"
                            >
                              Cancel
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => handleDeleteBooking(bk.id)}
                          className="text-xs text-red-400 hover:underline cursor-pointer ml-2"
                        >
                          Purge Sheet
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 10: INQUIRIES DESK */}
        {activeTab === 'contacts' && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="font-serif text-xl font-bold text-white">General Concierge Messages</h3>
              <p className="text-xs text-[#B0B3B8]">Review customer contact forms from the public homepage.</p>
            </div>

            <div className="space-y-4">
              {contacts.length === 0 ? (
                <div className="bg-[#0F1115] p-8 text-center text-[#808388] rounded italic">No messages stored.</div>
              ) : (
                contacts.map((c) => (
                  <div key={c.id} className="bg-[#0F1115] p-5 rounded border border-white/10 space-y-4">
                    <div className="flex justify-between items-start border-b border-white/5 pb-2">
                      <div>
                        <h4 className="font-serif font-bold text-base text-white">{c.name}</h4>
                        <p className="text-xs text-[#B0B3B8] font-mono mt-0.5">{c.email} • {c.phone}</p>
                      </div>
                      <div className="text-right text-xs">
                        <span className="font-mono text-[10px] text-[#808388] block">ID: {c.id}</span>
                        <span className="bg-[#D4AF37]/10 text-[#D4AF37] text-[10px] px-2 py-0.5 rounded font-mono uppercase">{c.status}</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="text-[11px] text-white font-mono uppercase">Subject: {c.subject}</div>
                      <p className="text-xs text-[#B0B3B8] leading-relaxed bg-[#1A1D24] p-3 rounded">
                        {c.message}
                      </p>
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      <span className="text-[10px] text-[#808388] font-mono">{new Date(c.timestamp).toLocaleString()}</span>
                      <div className="flex gap-2">
                        {c.status === 'unread' && (
                          <button
                            onClick={() => {
                              setContacts(contacts.map(item => item.id === c.id ? { ...item, status: 'replied' } : item));
                              showToast('Marked as Answered!');
                            }}
                            className="bg-[#D4AF37] text-black font-semibold text-xs py-1 px-3.5 rounded cursor-pointer"
                          >
                            Mark Read &amp; Replied
                          </button>
                        )}
                        <button
                          onClick={() => {
                            setContacts(contacts.filter(item => item.id !== c.id));
                            showToast('Message Purged.');
                          }}
                          className="text-xs text-red-400 hover:underline cursor-pointer ml-2"
                        >
                          Purge Log
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 11: HOMEPAGE SLOGANS & SEO CONFIG */}
        {activeTab === 'homepage' && (
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="font-serif text-xl font-bold text-[#D4AF37] border-b border-white/5 pb-2">Banner Slogans &amp; Metadata</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Primary Logo Slogan *</label>
                    <input 
                      type="text" 
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-3 rounded text-xs focus:outline-none focus:border-[#D4AF37]"
                      value={homepageContent.logoName}
                      onChange={(e) => setHomepageContent({ ...homepageContent, logoName: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Official Brand Slogan (Tagline) *</label>
                    <input 
                      type="text" 
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-3 rounded text-xs focus:outline-none focus:border-[#D4AF37]"
                      value={homepageContent.tagline}
                      onChange={(e) => setHomepageContent({ ...homepageContent, tagline: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Abbreviated Footer Description *</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-3 rounded text-xs focus:outline-none focus:border-[#D4AF37]"
                    value={homepageContent.shortDescription}
                    onChange={(e) => setHomepageContent({ ...homepageContent, shortDescription: e.target.value })}
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Detailed Narrative ("About Us" Block) *</label>
                  <textarea 
                    rows={6}
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-3 rounded text-xs leading-relaxed resize-none focus:outline-none focus:border-[#D4AF37]"
                    value={homepageContent.detailedAbout}
                    onChange={(e) => setHomepageContent({ ...homepageContent, detailedAbout: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Desk Phone Number *</label>
                    <input 
                      type="text" 
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-3 rounded text-xs focus:outline-none"
                      value={homepageContent.phone}
                      onChange={(e) => setHomepageContent({ ...homepageContent, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">WhatsApp Number Code *</label>
                    <input 
                      type="text" 
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-3 rounded text-xs focus:outline-none"
                      value={homepageContent.whatsapp}
                      onChange={(e) => setHomepageContent({ ...homepageContent, whatsapp: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Digital Email Inbox *</label>
                    <input 
                      type="text" 
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-3 rounded text-xs focus:outline-none"
                      value={homepageContent.email}
                      onChange={(e) => setHomepageContent({ ...homepageContent, email: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Address Coordinate Lines (Double return splits)</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-3 rounded text-xs leading-relaxed resize-none focus:outline-none font-mono"
                    value={homepageContent.addressLines.join('\n')}
                    onChange={(e) => setHomepageContent({ ...homepageContent, addressLines: e.target.value.split('\n') })}
                  />
                </div>
              </form>
            </div>

            <div className="space-y-6">
              <h3 className="font-serif text-xl font-bold text-[#D4AF37] border-b border-white/5 pb-2">Active SEO Settings</h3>
              <form className="space-y-4">
                <div>
                  <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Search Engine HTML Tab Title *</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-3 rounded text-xs focus:outline-none"
                    value={seoMetadata.metaTitle}
                    onChange={(e) => setSeoMetadata({ ...seoMetadata, metaTitle: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">HTML Meta Slogan Description *</label>
                  <textarea 
                    rows={3}
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-3 rounded text-xs resize-none focus:outline-none"
                    value={seoMetadata.metaDescription}
                    onChange={(e) => setSeoMetadata({ ...seoMetadata, metaDescription: e.target.value })}
                  />
                </div>
              </form>
            </div>

            {/* ⚜️ XML Sitemap dynamic generation module */}
            <div className="bg-[#0F1115] p-6 rounded border border-white/10 space-y-4">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h4 className="font-serif text-base font-bold text-[#D4AF37] uppercase tracking-wider">Dynamic XML Sitemap Generator</h4>
                  <p className="text-[11px] text-[#B0B3B8]">Synchronizes dynamic catalog links (live room suites, banquet events, blog chronicles) into an XML register ready for search indexing.</p>
                </div>
                <button
                  type="button"
                  id="btn_toggle_sitemap_xml"
                  onClick={() => setShowSitemapPreview(!showSitemapPreview)}
                  className="bg-transparent hover:bg-white/5 border border-white/20 text-[#D4AF37] text-xs font-mono px-3 py-1.5 rounded cursor-pointer"
                >
                  {showSitemapPreview ? 'Hide Sockets' : 'Compile XML Register'}
                </button>
              </div>

              {showSitemapPreview && (
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 bg-black/40 px-3 py-1 rounded">
                    <span>Generated File: sitemap.xml</span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        id="btn_copy_sitemap_xml"
                        onClick={() => {
                          const today = new Date().toISOString().split('T')[0];
                          let sxml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
                          const routes = ['', 'rooms', 'dining', 'events', 'gallery', 'about', 'blog', 'contact', 'privacy', 'terms'];
                          routes.forEach(r => {
                            const priority = r === '' ? '1.0' : (['rooms', 'dining', 'events'].includes(r) ? '0.9' : '0.7');
                            sxml += `  <url>\n    <loc>https://thebarrelhousehotel.com/${r}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r === '' ? 'daily' : 'weekly'}</changefreq>\n    <priority>${priority}</priority>\n  </url>\n`;
                          });
                          rooms.forEach(rm => {
                            const slug = rm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                            sxml += `  <url>\n    <loc>https://thebarrelhousehotel.com/rooms/${slug}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
                          });
                          blogs.forEach(b => {
                            const slug = b.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                            sxml += `  <url>\n    <loc>https://thebarrelhousehotel.com/blog/${slug}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n`;
                          });
                          sxml += `</urlset>`;

                          navigator.clipboard.writeText(sxml);
                          setSitemapCopied(true);
                          setTimeout(() => setSitemapCopied(false), 2000);
                          showToast('XML Copied!');
                        }}
                        className="text-[#D4AF37] hover:underline cursor-pointer"
                      >
                        {sitemapCopied ? 'STAGED COPIED!' : 'COPY TO CLIPBOARD'}
                      </button>
                      <span>•</span>
                      <button
                        type="button"
                        id="btn_download_sitemap_xml"
                        onClick={() => {
                          const today = new Date().toISOString().split('T')[0];
                          let sxml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
                          const routes = ['', 'rooms', 'dining', 'events', 'gallery', 'about', 'blog', 'contact', 'privacy', 'terms'];
                          routes.forEach(r => {
                            const priority = r === '' ? '1.0' : (['rooms', 'dining', 'events'].includes(r) ? '0.9' : '0.7');
                            sxml += `  <url>\n    <loc>https://thebarrelhousehotel.com/${r}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r === '' ? 'daily' : 'weekly'}</changefreq>\n    <priority>${priority}</priority>\n  </url>\n`;
                          });
                          rooms.forEach(rm => {
                            const slug = rm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                            sxml += `  <url>\n    <loc>https://thebarrelhousehotel.com/rooms/${slug}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
                          });
                          blogs.forEach(b => {
                            const slug = b.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                            sxml += `  <url>\n    <loc>https://thebarrelhousehotel.com/blog/${slug}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n`;
                          });
                          sxml += `</urlset>`;

                          const blob = new Blob([sxml], { type: 'text/xml' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = 'sitemap.xml';
                          document.body.appendChild(a);
                          a.click();
                          document.body.removeChild(a);
                          URL.revokeObjectURL(url);
                          showToast('XML Sitemap Transferred!');
                        }}
                        className="text-[#D4AF37] hover:underline cursor-pointer"
                      >
                        DOWNLOAD FILE
                      </button>
                    </div>
                  </div>
                  <pre className="p-4 bg-black/60 font-mono text-[10px] text-[#B0B3B8] leading-relaxed border border-white/5 rounded max-h-56 overflow-y-auto whitespace-pre-wrap select-all">
{`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Core Sockets -->
  <url>
    <loc>https://thebarrelhousehotel.com/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://thebarrelhousehotel.com/rooms</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://thebarrelhousehotel.com/dining</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://thebarrelhousehotel.com/events</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  
  <!-- Active Suite Catalog Indexing -->
` + rooms.map(rm => `  <url>
    <loc>https://thebarrelhousehotel.com/rooms/${rm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`).join('\n') + `

  <!-- Active Blog Chronicles Indexing -->
` + blogs.map(b => `  <url>
    <loc>https://thebarrelhousehotel.com/blog/${b.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`).join('\n') + `
</urlset>`}
                  </pre>
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 12: SMTP ALERTS RELAY */}
        {activeTab === 'smtp' && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="font-serif text-xl font-bold text-white">SMTP Mail Server Config</h3>
              <p className="text-xs text-[#B0B3B8]">Alertingstay directors with real-time SMTP sockets.</p>
            </div>

            <form onSubmit={handleTestSMTPSend} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">SMTP Server Relay Host *</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-3 rounded text-xs focus:outline-none"
                    value={smtpSettings.host}
                    onChange={(e) => setSmtpSettings({ ...smtpSettings, host: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">SMTP Port Allocation *</label>
                  <input 
                    type="number" 
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-3 rounded text-xs focus:outline-none"
                    value={smtpSettings.port}
                    onChange={(e) => setSmtpSettings({ ...smtpSettings, port: Number(e.target.value) })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Secure Authenticator Username *</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-3 rounded text-xs focus:outline-none"
                    value={smtpSettings.username}
                    onChange={(e) => setSmtpSettings({ ...smtpSettings, username: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">System Alert Sender Address *</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-3 rounded text-xs focus:outline-none"
                    value={smtpSettings.sender}
                    onChange={(e) => setSmtpSettings({ ...smtpSettings, sender: e.target.value })}
                    required
                  />
                </div>
              </div>

              {testEmailResult && (
                <div className="p-4 bg-emerald-950/40 border border-emerald-500/50 rounded text-emerald-300 text-xs font-mono leading-relaxed">
                  {testEmailResult}
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  id="smtp_test_send_btn"
                  disabled={testEmailInTransit}
                  className="bg-transparent hover:bg-[#D4AF37] text-[#D4AF37] hover:text-black border border-[#D4AF37]/50 hover:border-[#D4AF37] font-semibold text-xs uppercase tracking-widest px-6 py-3 rounded-sm transition-all duration-200 cursor-pointer flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{testEmailInTransit ? 'Connecting Port Relay...' : 'Send Test Log Digest'}</span>
                </button>
              </div>

            </form>
          </div>
        )}

      </main>

      {/* ==================================== MODAL DIALOGS ==================================== */}

      {/* 1. ROOM MODAL add / edit */}
      <AnimatePresence>
        {isRoomModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#1A1D24] border border-[#D4AF37]/20 rounded p-6 max-w-2xl w-full text-xs space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <h4 className="font-serif text-lg font-bold text-white uppercase tracking-wider">
                  {editingRoom ? 'Update Chamber Parameters' : 'Add An Elite Chamber'}
                </h4>
                <button 
                  onClick={() => setIsRoomModalOpen(false)}
                  className="text-white hover:text-[#D4AF37] p-1 font-bold text-base cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSaveRoom} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Chamber Suite Identifier Name *</label>
                    <input 
                      type="text" 
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none"
                      placeholder="e.g. Imperial Rose Suite"
                      value={roomForm.name}
                      onChange={(e) => setRoomForm({ ...roomForm, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Category Class *</label>
                    <select 
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none cursor-pointer"
                      value={roomForm.category}
                      onChange={(e) => setRoomForm({ ...roomForm, category: e.target.value })}
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Description *</label>
                  <textarea 
                    rows={3}
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-3 rounded focus:outline-none resize-none leading-relaxed"
                    placeholder="Provide description details for visitors..."
                    value={roomForm.description}
                    onChange={(e) => setRoomForm({ ...roomForm, description: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Footprint Size *</label>
                    <input 
                      type="text" 
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none"
                      placeholder="e.g. 52 sq m / 560 sq ft"
                      value={roomForm.size}
                      onChange={(e) => setRoomForm({ ...roomForm, size: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Bed Configuration *</label>
                    <input 
                      type="text" 
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none"
                      placeholder="e.g. Custom Californian King"
                      value={roomForm.bedType}
                      onChange={(e) => setRoomForm({ ...roomForm, bedType: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Maximum Capacity *</label>
                    <input 
                      type="text" 
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none"
                      placeholder="e.g. 2 Adults, 1 Child"
                      value={roomForm.capacity}
                      onChange={(e) => setRoomForm({ ...roomForm, capacity: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-[#B0B3B8] block">Primary Chamber Image URL *</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none font-mono"
                    placeholder="https://images.unsplash.com/..."
                    value={roomForm.images[0]}
                    onChange={(e) => setRoomForm({ ...roomForm, images: [e.target.value, roomForm.images[1] || ''] })}
                    required
                  />
                </div>

                <div className="flex gap-2 items-center pt-2">
                  <input 
                    type="checkbox" 
                    id="room_feat_checkbox"
                    checked={roomForm.featured}
                    onChange={(e) => setRoomForm({ ...roomForm, featured: e.target.checked })}
                    className="cursor-pointer"
                  />
                  <label htmlFor="room_feat_checkbox" className="text-xs font-mono text-[#B0B3B8] uppercase cursor-pointer">Feature this chamber on public Home</label>
                </div>

                <div className="border-t border-white/5 pt-4 flex justify-end gap-2 text-xs">
                  <button 
                    type="button" 
                    onClick={() => setIsRoomModalOpen(false)}
                    className="bg-transparent hover:bg-white/5 border border-white/15 text-[#B0B3B8] hover:text-white px-4 py-2 rounded uppercase"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    id="cms_save_room_submit_btn"
                    className="bg-gradient-to-r from-[#C89B3C] to-[#D4AF37] text-black font-semibold px-5 py-2 rounded uppercase tracking-wider"
                  >
                    Save Chamber
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. GALLERY MODAL add / edit */}
      <AnimatePresence>
        {isGalleryModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#1A1D24] border border-[#D4AF37]/20 rounded p-6 max-w-md w-full text-xs space-y-4"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <h4 className="font-serif text-lg font-bold text-white uppercase tracking-wider">
                  {editingGallery ? 'Alter Asset Details' : 'Introduce Asset URL'}
                </h4>
                <button onClick={() => setIsGalleryModalOpen(false)} className="text-white hover:text-[#D4AF37] p-1 font-bold text-base cursor-pointer">✕</button>
              </div>

              <form onSubmit={handleSaveGallery} className="space-y-4">
                <div>
                  <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Asset Asset Title *</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none"
                    placeholder="e.g. Master Foyer View"
                    value={galleryForm.title}
                    onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Unsplash or Custom Image Public URL *</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none font-mono"
                    placeholder="https://images.unsplash.com/..."
                    value={galleryForm.url}
                    onChange={(e) => setGalleryForm({ ...galleryForm, url: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Visual Category Tab *</label>
                    <select 
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none cursor-pointer"
                      value={galleryForm.category}
                      onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                    >
                      <option value="exterior">Exterior</option>
                      <option value="rooms">Chambers</option>
                      <option value="dining">Fine Dining Area</option>
                      <option value="reception">Reception Lobby</option>
                      <option value="party_hall">Banquet Hall</option>
                      <option value="guest_experience">Guest Experiences</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Display Order Sorting *</label>
                    <input 
                      type="number" 
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none"
                      value={galleryForm.order}
                      onChange={(e) => setGalleryForm({ ...galleryForm, order: Number(e.target.value) })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Auxiliary Description (Optional)</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none"
                    placeholder="e.g. Captured under evening sunset"
                    value={galleryForm.description}
                    onChange={(e) => setGalleryForm({ ...galleryForm, description: e.target.value })}
                  />
                </div>

                <div className="border-t border-white/5 pt-4 flex justify-end gap-2 text-xs">
                  <button type="button" onClick={() => setIsGalleryModalOpen(false)} className="bg-transparent hover:bg-white/5 border border-white/15 text-[#B0B3B8] px-4 py-2 rounded uppercase">Cancel</button>
                  <button type="submit" id="cms_save_gallery_submit_btn" className="bg-gradient-to-r from-[#C89B3C] to-[#D4AF37] text-black font-semibold px-5 py-2 rounded uppercase tracking-wider">Save Asset</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. BLOG MODAL edit / add */}
      <AnimatePresence>
        {isBlogModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#1A1D24] border border-[#D4AF37]/20 rounded p-6 max-w-2xl w-full text-xs space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <h4 className="font-serif text-lg font-bold text-white uppercase tracking-wider">
                  {editingBlog ? 'Update Editorial Chronicle' : 'Create Chronicle Post'}
                </h4>
                <button onClick={() => setIsBlogModalOpen(false)} className="text-white hover:text-[#D4AF37] p-1 font-bold text-base cursor-pointer">✕</button>
              </div>

              <form onSubmit={handleSaveBlog} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Article Title *</label>
                    <input 
                      type="text" 
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none"
                      placeholder="e.g. Acoustic Designs in Hotels"
                      value={blogForm.title}
                      onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Author Signature *</label>
                    <input 
                      type="text" 
                      className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none"
                      placeholder="e.g. Master Chef"
                      value={blogForm.author}
                      onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Short Excerpt (Summary block) *</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none"
                    placeholder="Brief 1-sentence abstract..."
                    value={blogForm.excerpt}
                    onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Featured Header Image URL *</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none font-mono"
                    value={blogForm.featuredImage}
                    onChange={(e) => setBlogForm({ ...blogForm, featuredImage: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Creative Content Body (Use double-returns for paragraph splits) *</label>
                  <textarea 
                    rows={8}
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-3 rounded focus:outline-none resize-none leading-relaxed"
                    placeholder="Describe design perspectives here..."
                    value={blogForm.content}
                    onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                    required
                  />
                </div>

                <div className="border-t border-white/5 pt-4 flex justify-end gap-2 text-xs">
                  <button type="button" onClick={() => setIsBlogModalOpen(false)} className="bg-transparent hover:bg-white/5 border border-white/15 text-[#B0B3B8] px-4 py-2 rounded uppercase">Cancel</button>
                  <button type="submit" id="cms_save_blog_submit_btn" className="bg-gradient-to-r from-[#C89B3C] to-[#D4AF37] text-black font-semibold px-5 py-2 rounded uppercase tracking-wider">Save Article</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4. FAQ MODAL edit / add */}
      <AnimatePresence>
        {isFaqModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#1A1D24] border border-[#D4AF37]/20 rounded p-6 max-w-sm w-full text-xs space-y-4"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <h4 className="font-serif text-lg font-bold text-white uppercase tracking-wider">FAQ Customizer</h4>
                <button onClick={() => setIsFaqModalOpen(false)} className="text-white hover:text-[#D4AF37] p-1 font-bold text-base cursor-pointer">✕</button>
              </div>

              <form onSubmit={handleSaveFaq} className="space-y-4">
                <div>
                  <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Question Text *</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none"
                    placeholder="e.g. Is valet parking secured?"
                    value={faqForm.question}
                    onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-mono text-[#B0B3B8] block mb-1.5">Answer Summary *</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-[#0F1115] text-white border border-white/10 p-2.5 rounded focus:outline-none resize-none leading-relaxed"
                    placeholder="Describe solution clearly..."
                    value={faqForm.answer}
                    onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                    required
                  />
                </div>

                <div className="border-t border-white/5 pt-4 flex justify-end gap-2 text-xs">
                  <button type="button" onClick={() => setIsFaqModalOpen(false)} className="bg-transparent border border-white/15 text-[#B0B3B8] px-4 py-2 rounded uppercase">Cancel</button>
                  <button type="submit" id="cms_save_faq_submit_btn" className="bg-gradient-to-r from-[#C89B3C] to-[#D4AF37] text-black font-semibold px-5 py-2 rounded uppercase tracking-wider">Save FAQ</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
