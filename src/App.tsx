import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar, Footer } from './components/HeaderFooter';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { TechnologyTreatments } from './components/TechnologyTreatments';
import { StoriesBooking } from './components/StoriesBooking';

export default function App() {
  const [loading, setLoading] = useState(true);

  // Simulate a heavy asset loading and reveal sequence
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      // Clean up body overflow scroll lock from index.html if we added it,
      // but here we can just rely on the component mount state.
      window.scrollTo(0, 0);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            key="preloader"
            exit={{ y: "-100%" }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ivory"
          >
            <div className="flex flex-col items-center gap-6">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="flex items-center gap-2 text-charcoal"
              >
                <h1 className="font-serif text-3xl md:text-5xl font-light tracking-[0.2em] uppercase">Lumina</h1>
                <div className="w-2 h-2 rounded-full bg-gold hidden md:block" />
              </motion.div>
              <div className="w-32 h-px bg-stone overflow-hidden">
                <motion.div 
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                  className="w-full h-full bg-gold"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`min-h-screen font-sans bg-ivory selection:bg-gold selection:text-white ${loading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-1000`}>
        <Navbar />
        <main>
          <Hero />
          <Experience />
          <TechnologyTreatments />
          <StoriesBooking />
        </main>
        <Footer />
      </div>
    </>
  );
}
