import { Mail, Phone, MapPin, Youtube, MessageSquare, ShieldAlert, FileText } from 'lucide-react';
import { HomepageContent } from '../types';

interface FooterProps {
  homepageContent: HomepageContent;
  setActiveView: (view: string) => void;
  onOpenBookingModal: () => void;
}

export default function Footer({ homepageContent, setActiveView, onOpenBookingModal }: FooterProps) {
  const handleLinkClick = (id: string) => {
    setActiveView(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#090A0D] text-[#B0B3B8] pt-16 pb-8 border-t border-[#D4AF37]/10 relative z-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="space-y-1">
            <span className="font-serif text-2xl font-bold tracking-widest text-[#F8F8F8]">
              THE BARREL HOUSE
            </span>
            <div className="text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase font-light">
              STAY • DINE • CELEBRATE
            </div>
          </div>
          <p className="text-sm leading-relaxed text-[#B0B3B8]">
            {homepageContent.shortDescription}
          </p>
          <div className="pt-3 flex items-center gap-3">
            <a 
              href={`https://wa.me/${homepageContent.whatsapp}?text=Hello%20The%20Barrel%20House%20Team%2C%20I%20would%20like%20to%20know%20more%20about%20room%20booking%2C%20dining%2C%20and%20event%20services.`}
              target="_blank" 
              rel="noreferrer"
              className="bg-[#128C7E] text-white p-2.5 rounded-full hover:scale-105 transition-transform duration-200"
              title="Connect via WhatsApp"
              id="footer_whatsapp_icon"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <a 
              href={`mailto:${homepageContent.email}`}
              className="bg-[#24292F] text-white p-2.5 rounded-full hover:scale-105 transition-transform duration-200"
              title="Mail Concierge Team"
              id="footer_email_icon"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Navigation Quick Links */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-semibold text-white tracking-wider border-b border-[#D4AF37]/20 pb-2">
            The Chambers &amp; Spaces
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <button 
                id="footer_link_rooms"
                onClick={() => handleLinkClick('rooms')} 
                className="hover:text-[#D4AF37] transition-colors duration-200 cursor-pointer"
              >
                Luxury Rooms &amp; Suites
              </button>
            </li>
            <li>
              <button 
                id="footer_link_dining"
                onClick={() => handleLinkClick('dining')} 
                className="hover:text-[#D4AF37] transition-colors duration-200 cursor-pointer"
              >
                Dining Rooms &amp; Reserve Bar
              </button>
            </li>
            <li>
              <button 
                id="footer_link_events"
                onClick={() => handleLinkClick('events')} 
                className="hover:text-[#D4AF37] transition-colors duration-200 cursor-pointer"
              >
                Banquets &amp; Elegant Venues
              </button>
            </li>
            <li>
              <button 
                id="footer_link_gallery"
                onClick={() => handleLinkClick('gallery')} 
                className="hover:text-[#D4AF37] transition-colors duration-200 cursor-pointer"
              >
                The Estate Gallery
              </button>
            </li>
            <li>
              <button 
                id="footer_link_about"
                onClick={() => handleLinkClick('about')} 
                className="hover:text-[#D4AF37] transition-colors duration-200 cursor-pointer"
              >
                Our Legacy &amp; Heritage
              </button>
            </li>
          </ul>
        </div>

        {/* Contact info */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-semibold text-white tracking-wider border-b border-[#D4AF37]/20 pb-2">
            Estate Concierge
          </h4>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
              <div className="text-xs space-y-0.5">
                {homepageContent.addressLines.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            </div>
            
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>{homepageContent.phone}</span>
            </div>

            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-xs break-all">{homepageContent.email}</span>
            </div>

            <button
              id="footer_btn_reserve_stay"
              onClick={onOpenBookingModal}
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#D4AF37] hover:text-[#C89B3C] tracking-widest uppercase transition-colors"
            >
              Request Availability &rarr;
            </button>
          </div>
        </div>

        {/* Google Maps Embed */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-semibold text-white tracking-wider border-b border-[#D4AF37]/20 pb-2">
            The Location Oasis
          </h4>
          <div className="overflow-hidden rounded border border-white/10 h-36 relative">
            <iframe 
              src={homepageContent.googleMapsEmbedUrl} 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map Location of The Barrel House Hotel"
            />
          </div>
          <p className="text-[10px] text-[#808388] italic">
            Conveniently situated near DLW, Chitaipur and BHU, Varanasi.
          </p>
        </div>

      </div>

      {/* ⚜️ PROFESSIONAL POLISH: CONTACT STRIP ⚜️ */}
      <div className="border-t border-[#D4AF37]/15 bg-[#0F1115] py-4.5 mb-6 flex flex-wrap items-center justify-center gap-6 md:gap-16 text-center text-[11px] text-[#B0B3B8] tracking-[1px] uppercase font-mono">
        <div>{homepageContent.phone}</div>
        <div className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#D4AF37]"></div>
        <div>{homepageContent.email}</div>
        <div className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#D4AF37]"></div>
        <div>Varanasi, Uttar Pradesh, India</div>
      </div>

      <div className="h-[1px] bg-white/5 max-w-7xl mx-auto mb-6"></div>

      {/* Under footer details */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center text-xs gap-4 font-mono">
        <div>
          &copy; {currentYear} THE BARREL HOUSE. Crafted with Excellence. All Luxury Hospitality Rights Reserved.
        </div>
        <div className="flex gap-4">
          <button 
            id="footer_link_privacy"
            onClick={() => handleLinkClick('privacy')} 
            className="hover:text-[#D4AF37] transition-colors duration-200 cursor-pointer flex items-center gap-1"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-[#D4AF37]" /> Privacy Policy
          </button>
          <button 
            id="footer_link_terms"
            onClick={() => handleLinkClick('terms')} 
            className="hover:text-[#D4AF37] transition-colors duration-200 cursor-pointer flex items-center gap-1"
          >
            <FileText className="w-3.5 h-3.5 text-[#D4AF37]" /> Terms &amp; Conditions
          </button>
        </div>
      </div>
    </footer>
  );
}
