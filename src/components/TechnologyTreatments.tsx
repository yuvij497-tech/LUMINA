import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const treatmentsList = [
  {
    tag: "Signature",
    title: "Porcelain Veneers",
    desc: "Masterfully hand-layered ceramics designed to seamlessly enhance shape, shade, and symmetry.",
    img: "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?auto=format&fit=crop&q=80&w=1200"
  },
  {
    tag: "Transformative",
    title: "Smile Makeovers",
    desc: "A multidisciplinary approach harmonizing multiple treatments into one breathtaking result.",
    img: "https://images.unsplash.com/photo-1598256989800-fea5ce5146c1?auto=format&fit=crop&q=80&w=1200"
  },
  {
    tag: "Invisible Aligners",
    title: "Invisalign Protocol",
    desc: "Discreet and precise orthodontic correction utilizing advanced 3D predictive mapping.",
    img: "https://images.unsplash.com/photo-1534608176107-b67f671733b3?auto=format&fit=crop&q=80&w=1200"
  },
  {
    tag: "Restorative",
    title: "Dental Implants",
    desc: "Architectural foundation replacements providing permanent, natural-feeling structural integrity.",
    img: "https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?auto=format&fit=crop&q=80&w=1200"
  },
  {
    tag: "Aesthetic",
    title: "Laser Teeth Whitening",
    desc: "Immediate, brilliant illumination of your natural enamel using proprietary optical technology.",
    img: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80&w=1200"
  }
];

export function TechnologyTreatments() {
  const horizontalScrollRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: horizontalScrollRef,
  });
  
  // Smoothly transform horizontal position based on the native scroll position
  // The 'end' value depends on the number of items. 
  // We have 5 items in a layout.
  const xTransform = useTransform(scrollYProgress, [0, 1], ["0%", "-65%"]);

  return (
    <>
      {/* Section 4: Advanced Technology (Dark Mode Cinematic) */}
      <section className="bg-obsidian text-ivory py-32 md:py-48 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-charcoal/40 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24 relative z-10">
          <div className="w-full md:w-1/2 space-y-8">
            <motion.h4 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
              className="text-gold font-sans text-xs tracking-[0.2em] uppercase"
            >
              Advanced Technology
            </motion.h4>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-4xl md:text-6xl text-balance leading-tight"
            >
              Architected with <br/><span className="text-platinum italic">micron-level</span> precision.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans text-ash leading-relaxed text-lg max-w-md"
            >
              Our studio features proprietary 3D digital scanners, AI-driven smile simulation rendering matrices, and intraoral cameras that ensure zero guesswork and absolute predictability in your results.
            </motion.p>
          </div>
          
          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.5, ease: "easeOut" }}
             className="w-full md:w-1/2"
          >
             <div className="aspect-square rounded-sm overflow-hidden relative">
               {/* Simulating a dark, high-tech abstract/medical environment */}
               <img 
                 src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1600" 
                 alt="Advanced Digital Tech" 
                 className="w-full h-full object-cover mix-blend-luminosity opacity-80"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
             </div>
          </motion.div>
        </div>
      </section>

      {/* Section 5: Signature Treatments (Horizontal Scrolling Storytelling) */}
      <section id="treatments" ref={horizontalScrollRef} className="relative h-[400vh] bg-stone hidden lg:block">
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
          
          <div className="absolute top-24 left-16 z-20">
             <h4 className="text-gold font-sans text-xs tracking-[0.2em] uppercase mb-4">Signature Treatments</h4>
             <h2 className="font-serif text-5xl text-charcoal">The Collection</h2>
          </div>

          <motion.div style={{ x: xTransform }} className="flex gap-[10vw] px-[10vw] items-center h-full mt-10">
            {treatmentsList.map((treatment, idx) => (
              <div key={idx} className="w-[60vw] flex-shrink-0 flex items-center gap-16">
                 <div className="w-1/2 aspect-[3/4] overflow-hidden relative">
                    <img 
                      src={treatment.img} 
                      alt={treatment.title} 
                      className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-luxury duration-1000" 
                    />
                 </div>
                 <div className="w-1/2 flex flex-col gap-6">
                    <span className="font-sans tracking-[0.2em] uppercase text-xs text-ash">{treatment.tag}</span>
                    <h3 className="font-serif text-5xl text-charcoal">{treatment.title}</h3>
                    <p className="font-sans text-lg text-ash leading-relaxed max-w-md">{treatment.desc}</p>
                    <div className="w-12 h-px bg-charcoal/20 mt-4" />
                 </div>
              </div>
            ))}
          </motion.div>
          
        </div>
      </section>

      {/* Mobile Fallback for Treatments - Vertical Stack */}
      <section id="treatments-mobile" className="py-24 px-6 bg-stone lg:hidden">
         <div className="mb-16">
            <h4 className="text-gold font-sans text-xs tracking-[0.2em] uppercase mb-4">Signature Treatments</h4>
            <h2 className="font-serif text-4xl text-charcoal">The Collection</h2>
         </div>
         <div className="space-y-24">
            {treatmentsList.map((treatment, idx) => (
               <motion.div 
                 key={idx} 
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, margin: "-50px" }}
                 className="flex flex-col gap-8"
               >
                 <div className="w-full aspect-[4/5] overflow-hidden relative">
                    <img src={treatment.img} alt={treatment.title} className="w-full h-full object-cover" />
                 </div>
                 <div className="flex flex-col gap-4">
                    <span className="font-sans tracking-[0.2em] uppercase text-xs text-ash">{treatment.tag}</span>
                    <h3 className="font-serif text-3xl text-charcoal">{treatment.title}</h3>
                    <p className="font-sans text-base text-ash leading-relaxed">{treatment.desc}</p>
                 </div>
               </motion.div>
            ))}
         </div>
      </section>
    </>
  );
}
