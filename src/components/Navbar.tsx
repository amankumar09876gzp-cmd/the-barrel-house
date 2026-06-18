import { useState, useEffect } from 'react';
import { Menu, X, Hotel, ShieldCheck, Mail, Phone, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  onOpenBookingModal: () => void;
  brandName: string;
}

export default function Navbar({ activeView, setActiveView, onOpenBookingModal, brandName }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'rooms', label: 'Rooms' },
    { id: 'dining', label: 'Dining & Dining' },
    { id: 'events', label: 'Events & Parties' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'about', label: 'About Us' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleLinkClick = (id: string) => {
    setActiveView(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top micro bar for visual authority */}
      <div className="bg-[#090A0D] text-[#B0B3B8] text-[11px] border-b border-[#D4AF37]/10 py-1.5 px-4 md:px-8 flex justify-between items-center z-50 relative font-mono">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 hover:text-white transition-colors duration-200">
            <Phone className="w-3.5 h-3.5 text-[#D4AF37]" /> +91 98765 43210
          </span>
          <span className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors duration-200">
            <Mail className="w-3.5 h-3.5 text-[#D4AF37]" /> concierge@thebarrelhousehotel.com
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[#D4AF37] tracking-wider font-semibold">● STAY • DINE • CELEBRATE</span>
          <button 
            id="btn_navbar_cms_portal"
            onClick={() => handleLinkClick('cms')}
            className={`flex items-center gap-1 px-2.5 py-0.5 rounded cursor-pointer transition-all duration-200 ${
              activeView === 'cms' 
                ? 'bg-[#D4AF37] text-black font-semibold shadow-[0px_0px_10px_rgba(212,175,55,0.4)]' 
                : 'bg-[#1A1D24] text-[#D4AF37] hover:bg-[#D4AF37]/10 border border-[#D4AF37]/30'
            }`}
          >
            <ShieldCheck className="w-3 h-3" />
            <span>CMS Portal</span>
          </button>
        </div>
      </div>

      <header 
        className={`sticky top-0 z-40 transition-all duration-300 w-full ${
          scrolled || activeView !== 'home'
            ? 'bg-[#1A1D24]/95 backdrop-blur-md shadow-lg border-b border-[#D4AF37]/20 py-4'
            : 'bg-[#1A1D24] border-b border-[#D4AF37]/20 py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
          {/* Brand Logo with luxurious serif flair resembling the design */}
          <button 
            id="nav_brand_title_btn"
            onClick={() => handleLinkClick('home')} 
            className="flex flex-col items-start focus:outline-none cursor-pointer group text-left"
          >
            <span className="font-serif text-xl md:text-2xl font-bold text-[#D4AF37] tracking-widest leading-none group-hover:text-white transition-colors duration-300">
              {brandName.toUpperCase()}
            </span>
            <span className="text-[9px] tracking-[0.25em] text-[#B0B3B8] uppercase font-light mt-1 md:mt-1.5 group-hover:text-[#D4AF37] transition-colors duration-300">
              Luxury Hotel &amp; Restaurant
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                id={`nav_link_${link.id}`}
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`relative py-1 text-xs uppercase tracking-wider font-semibold cursor-pointer transition-colors duration-300 ${
                  activeView === link.id 
                    ? 'text-[#D4AF37]' 
                    : 'text-[#B0B3B8] hover:text-[#D4AF37]'
                }`}
              >
                {link.label}
                {activeView === link.id && (
                  <motion.div 
                    layoutId="activeUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#D4AF37]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Booking CTA Button (Desktop) with exact theme layout */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              id="nav_btn_book_now_desktop"
              onClick={onOpenBookingModal}
              className="border border-[#D4AF37] text-[#D4AF37] bg-transparent hover:bg-[#D4AF37] hover:text-[#0F1115] font-semibold px-6 py-2.5 transition-all duration-300 text-xs uppercase tracking-widest cursor-pointer"
            >
              Enquire Now
            </button>
          </div>

          {/* Mobile Hamburguer Toggle */}
          <div className="lg:hidden flex items-center gap-3">
            <button
              id="nav_btn_book_now_mobile"
              onClick={onOpenBookingModal}
              className="border border-[#D4AF37] text-[#D4AF37] bg-transparent font-semibold px-3.5 py-1.5 text-[10px] uppercase tracking-widest cursor-pointer"
            >
              Enquire
            </button>
            <button
              id="nav_mobile_toggle_btn"
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#B0B3B8] hover:text-[#D4AF37] p-1.5 cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden bg-[#1A1D24] border-b border-[#D4AF37]/15 mt-3 overflow-hidden"
            >
              <div className="px-5 py-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <button
                    id={`nav_mobile_link_${link.id}`}
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className={`text-left py-2 text-base font-medium transition-colors ${
                      activeView === link.id ? 'text-[#D4AF37] pl-2 border-l-2 border-[#D4AF37]' : 'text-[#B0B3B8] hover:text-white'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
                
                <div className="h-[1px] bg-white/5 my-2"></div>
                
                <button
                  id="nav_mobile_cta_booking"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenBookingModal();
                  }}
                  className="bg-gradient-to-r from-[#C89B3C] to-[#D4AF37] text-black font-semibold text-center w-full py-3 rounded-sm uppercase tracking-widest text-sm"
                >
                  Book Your Stay
                </button>

                <button 
                  id="nav_mobile_admin_portal"
                  onClick={() => handleLinkClick('cms')}
                  className="bg-[#0F1115] text-[#D4AF37] border border-[#D4AF37]/30 text-center w-full py-2.5 rounded-sm flex justify-center items-center gap-2 font-mono text-sm"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Admin CMS Settings</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
