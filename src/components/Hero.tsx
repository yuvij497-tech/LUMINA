import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center bg-ivory overflow-hidden">
      
      {/* Background Image scaling slowly to simulate cinematic video movement */}
      <motion.div 
        className="absolute inset-0 z-0 origin-center"
        animate={{ scale: 1.08 }}
        transition={{ duration: 25, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
      >
        <div className="absolute inset-0 bg-ivory/80 z-10 backdrop-blur-[2px]" />
        <img 
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2500" 
          alt="Luxury Architecture" 
          className="w-full h-full object-cover object-center mix-blend-luminosity opacity-40"
        />
      </motion.div>

      {/* Hero Content */}
      <motion.div 
        className="relative z-10 flex flex-col w-full px-6 md:px-16"
        style={{ y, opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 2.2 }}
        >
          <div className="w-12 h-[1px] bg-gold mb-8 shadow-sm"></div>
          <h1 className="font-serif text-6xl md:text-[88px] text-charcoal leading-[0.9] font-medium tracking-tighter mb-8 text-balance drop-shadow-sm">
            Crafting <br className="hidden md:block" />Extraordinary<br className="hidden md:block" /> <span className="italic font-light">Smiles.</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 2.4 }}
        >
          <p className="font-sans text-lg text-ash font-light leading-relaxed max-w-[380px] mb-12">
            Luxury cosmetic dentistry and personalized smile design in the heart of Beverly Hills.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.8 }}
          className="flex flex-col sm:flex-row items-center gap-10"
        >
          <a href="#reception" className="group cursor-pointer flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] text-charcoal transition-colors">
            Explore The Studio <span className="w-8 h-[1px] bg-charcoal group-hover:bg-gold transition-colors" />
          </a>
          
          <div className="flex flex-col gap-1 text-left hidden sm:flex">
             <span className="text-[10px] uppercase tracking-[0.1em] text-gold font-bold">EST. 2012</span>
             <span className="text-[10px] uppercase tracking-[0.1em] text-platinum">Beverly Hills, CA</span>
          </div>
        </motion.div>
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 3.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 text-ash"
      >
        <span className="font-sans text-[9px] tracking-[0.2em] uppercase opacity-50">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }} 
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-charcoal/30 to-transparent"
        />
      </motion.div>

    </section>
  );
}
