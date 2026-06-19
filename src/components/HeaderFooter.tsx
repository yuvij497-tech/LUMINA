import React, { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.5 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-500 max-w-[100vw] overflow-hidden ${
          isScrolled ? 'bg-ivory/95 backdrop-blur-md border-b border-stone' : 'bg-transparent text-charcoal'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex items-center justify-between pt-10 pb-6 md:h-auto">
          <div className="flex flex-col">
            <span className={`font-serif text-2xl font-light tracking-[0.3em] uppercase leading-none ${isScrolled ? 'text-charcoal' : 'text-charcoal'}`}>
              Lumina
            </span>
            <span className={`text-[10px] uppercase tracking-[0.4em] mt-1 hidden md:block ${isScrolled ? 'text-ash' : 'text-ash'}`}>
              Dental Studio
            </span>
          </div>

          {/* Desktop Links */}
          <div className={`hidden md:flex items-center gap-10 text-[11px] uppercase tracking-[0.2em] font-medium ${isScrolled ? 'text-ash' : 'text-ash'}`}>
            <a href="#treatments" className="hover:text-charcoal transition-colors">Treatments</a>
            <a href="#transformations" className="hover:text-charcoal transition-colors">Transformations</a>
            <a href="#studio" className="hover:text-charcoal transition-colors">Studio</a>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <span className={`text-[11px] tracking-[0.1em] ${isScrolled ? 'text-ash' : 'text-ash'}`}>310.555.8742</span>
            <button className={`px-8 py-3 border text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
               isScrolled 
                ? 'border-gold bg-charcoal text-white hover:bg-white hover:text-charcoal' 
                : 'border-gold bg-charcoal text-white hover:bg-white hover:text-charcoal'
            }`}>
              Book Consultation
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 relative z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-charcoal" />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? 'text-charcoal' : 'text-charcoal'}`} />
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial={false}
        animate={{ opacity: mobileMenuOpen ? 1 : 0, pointerEvents: mobileMenuOpen ? 'auto' : 'none' }}
        className="fixed inset-0 z-30 bg-ivory flex flex-col items-center justify-center pt-20"
      >
        <div className="flex flex-col items-center gap-8 text-charcoal font-serif text-2xl tracking-wide">
            <a href="#treatments" onClick={() => setMobileMenuOpen(false)}>Treatments</a>
            <a href="#transformations" onClick={() => setMobileMenuOpen(false)}>Transformations</a>
            <a href="#studio" onClick={() => setMobileMenuOpen(false)}>The Studio</a>
            <button className="mt-8 px-8 py-4 bg-charcoal text-ivory rounded-full text-base font-sans font-medium tracking-widest uppercase" onClick={() => setMobileMenuOpen(false)}>
              Book Consultation
            </button>
        </div>
      </motion.div>
    </>
  );
}

export function Footer() {
  return (
    <footer className="bg-ivory text-charcoal py-20 px-6 md:px-12 border-t border-platinum/20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        
        <div className="md:col-span-1">
          <div className="flex flex-col mb-6">
            <span className="font-serif text-3xl font-light tracking-[0.3em] uppercase leading-none">Lumina</span>
            <span className="text-[10px] uppercase tracking-[0.4em] mt-2 text-ash">Dental Studio</span>
          </div>
          <p className="text-ash font-sans text-sm leading-relaxed max-w-xs">
            Crafting Extraordinary Smiles in the heart of Beverly Hills. Luxury cosmetic dentistry tailored to you.
          </p>
        </div>

        <div>
          <h4 className="font-sans text-[9px] tracking-[0.2em] uppercase text-platinum mb-4">Contact</h4>
          <div className="space-y-4 font-sans text-[11px] font-medium tracking-wide text-charcoal">
            <p>(310) 555-8742</p>
            <p>hello@luminadentalstudio.com</p>
          </div>
        </div>

        <div>
          <h4 className="font-sans text-[9px] tracking-[0.2em] uppercase text-platinum mb-4">Location</h4>
          <div className="space-y-4 font-sans text-[11px] font-medium tracking-wide text-charcoal leading-relaxed">
            <p>9600 Wilshire Blvd, Suite 400<br/>Beverly Hills, CA 90210</p>
          </div>
        </div>

        <div>
          <h4 className="font-sans text-[9px] tracking-[0.2em] uppercase text-platinum mb-4">Hours</h4>
          <div className="space-y-2 font-sans text-[11px] font-medium tracking-wide text-charcoal">
            <p className="flex justify-between"><span>Mon - Fri</span> <span>08:00 - 18:00</span></p>
            <p className="flex justify-between"><span>Saturday</span> <span>09:00 - 14:00</span></p>
            <p className="flex justify-between text-platinum"><span>Sunday</span> <span>Closed</span></p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-platinum/20 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-sans text-[9px] text-platinum tracking-[0.2em] uppercase">
          &copy; {new Date().getFullYear()} Lumina Dental Studio. All Rights Reserved.
        </p>
        <div className="flex gap-6 font-sans text-[9px] text-platinum tracking-[0.2em] uppercase">
          <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
