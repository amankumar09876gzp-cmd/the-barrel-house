import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Calendar, Utensils, Sparkles, Navigation } from 'lucide-react';
import { HomepageContent } from '../types';

interface HeroProps {
  homepageContent: HomepageContent;
  onOpenBookingModal: (type?: 'room' | 'restaurant' | 'event') => void;
  setActiveView: (view: string) => void;
}

export default function Hero({ homepageContent, onOpenBookingModal, setActiveView }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    {
      image: homepageContent.bannerImages[0] || 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
      title: 'THE BARREL HOUSE',
      subtitle: 'Where Classical Majesty Meets Modern Elegance',
      actionType: 'room' as const,
      btnText: 'Book Your Suite Stay',
      icon: Calendar
    },
    {
      image: homepageContent.bannerImages[1] || 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
      title: 'THE RESERVE BAR & DINING',
      subtitle: 'Michelin-Inspired Staged Menus & Oak Cast Bitters',
      actionType: 'restaurant' as const,
      btnText: 'Reserve An Elite Table',
      icon: Utensils
    },
    {
      image: homepageContent.bannerImages[2] || 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      title: 'MAJESTIC CELEBRATION SALONS',
      subtitle: 'Acoustically Perfected Socials & Elegant Banquets',
      actionType: 'event' as const,
      btnText: 'Formulate An Event Plan',
      icon: Sparkles
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="relative h-[85vh] md:h-[90vh] flex items-center justify-center overflow-hidden bg-[#090A0D]">
      
      {/* Background slider with custom overlay dark filters */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[currentIndex].image})` }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/65 via-black/40 to-black/80" />
        
        {/* Subtle Luxury metallic glow grid */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.06),transparent_65%)]" />
      </div>

      {/* Content overlays */}
      <div className="relative z-10 max-w-5xl mx-auto text-center px-4 md:px-8 space-y-6">
        
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] md:text-xs font-mono uppercase tracking-[0.3em] rounded-full mx-auto"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>The Barrel House • Legacy Unleashed</span>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <h1 className="text-4xl sm:text-5xl md:text-7.5xl font-serif font-black tracking-widest text-[#F8F8F8] leading-tight">
              {slides[currentIndex].title}
            </h1>
            
            <p className="text-sm md:text-xl text-[#D4AF37] tracking-[0.15em] font-light font-serif">
              {slides[currentIndex].subtitle}
            </p>
          </motion.div>
        </AnimatePresence>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xs md:text-base text-[#B0B3B8] max-w-2xl mx-auto font-light leading-relaxed font-sans"
        >
          Experience modern five-star accommodation, exquisite wood-smoked gastronomy, and absolute structural acoustics, crafted to soothe your desire for silence and luxury.
        </motion.p>

        {/* Call to Actions bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4"
        >
          <button
            id={`hero_cta_direct_booking`}
            onClick={() => onOpenBookingModal(slides[currentIndex].actionType)}
            className="w-full sm:w-auto bg-[#D4AF37] text-[#0F1115] font-bold text-xs md:text-sm px-8 py-4 uppercase tracking-[2px] hover:bg-white hover:text-black transition-colors duration-300 rounded-none cursor-pointer"
          >
            {slides[currentIndex].btnText}
          </button>

          <button
            id="hero_cta_explore"
            onClick={() => {
              setActiveView('rooms');
              window.scrollTo({ top: window.innerHeight * 0.75, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto bg-transparent text-[#F8F8F8] border border-white/30 hover:border-white text-xs md:text-sm px-8 py-4 uppercase tracking-[2px] transition-colors duration-300 rounded-none cursor-pointer"
          >
            Explore Chambers
          </button>
        </motion.div>
      </div>

      {/* Slider Left and Right Navigation Buttons */}
      <button
        id="hero_slider_prev"
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-[#B0B3B8] hover:text-[#D4AF37] bg-black/40 hover:bg-black/70 p-2 rounded-full cursor-pointer transition-colors border border-white/5"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        id="hero_slider_next"
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-[#B0B3B8] hover:text-[#D4AF37] bg-black/40 hover:bg-black/70 p-2 rounded-full cursor-pointer transition-colors border border-white/5"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slider Indicators indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2.5">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
              currentIndex === index ? 'w-8 bg-[#D4AF37]' : 'w-2 bg-white/30 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
