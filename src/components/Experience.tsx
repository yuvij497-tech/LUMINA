import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronRight } from 'lucide-react';

export function Experience() {
  const receptionRef = useRef<HTMLDivElement>(null);
  const consultationRef = useRef<HTMLDivElement>(null);

  // Reception Parallax
  const { scrollYProgress: receptionScroll } = useScroll({
    target: receptionRef,
    offset: ["start end", "end start"]
  });
  const receptionImageY = useTransform(receptionScroll, [0, 1], ["-10%", "10%"]);

  return (
    <>
      {/* Section 2: Building Arrival & Reception */}
      <section id="reception" ref={receptionRef} className="py-24 md:py-48 px-6 md:px-12 bg-ivory">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">
          <div className="w-full md:w-5/12 flex flex-col justify-center overflow-hidden">
            <motion.h4 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-gold font-sans text-xs tracking-[0.2em] uppercase mb-6"
            >
              The Reception Experience
            </motion.h4>
            <motion.h2 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
               className="font-serif text-4xl md:text-6xl text-charcoal text-balance mb-8 leading-tight"
            >
              Enter a sanctuary of <span className="italic">refined</span> precision.
            </motion.h2>
            <motion.p 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
               className="font-sans text-ash leading-relaxed text-lg"
            >
              Designed to reflect the precision of our dentistry, the Lumina Studio blends warm sunlight, natural stone, and seamless hospitality to create an atmosphere entirely removed from traditional clinical environments.
            </motion.p>
          </div>

          <div className="w-full md:w-7/12 aspect-[4/5] md:aspect-[3/4] relative overflow-hidden hidden md:block">
            <motion.img 
              style={{ y: receptionImageY }}
              src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=2000" 
              alt="Lumina Dental Reception"
              className="absolute inset-0 w-full h-[120%] object-cover -top-[10%]"
            />
          </div>
          {/* Mobile Fallback Image */}
          <div className="w-full aspect-[4/5] relative overflow-hidden md:hidden">
            <img 
              src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1000" 
              alt="Lumina Dental Reception"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Section 3: Personalized Consultation */}
      <section ref={consultationRef} className="py-24 md:py-48 px-6 md:px-12 bg-stone">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center mb-20 md:mb-32 max-w-3xl mx-auto"
          >
            <h4 className="text-gold font-sans text-xs tracking-[0.2em] uppercase mb-6">Personalized Consultation</h4>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal text-balance leading-tight">
              An intimate dialogue concerning your vision, curated to perfection.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
            {[
              {
                title: "Personal Smile Analysis",
                desc: "Comprehensive facial aesthetic evaluation tailored to your unique bone structure and symmetry.",
                img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: "Digital Treatment Planning",
                desc: "Preview your exact results before we begin, architected with state-of-the-art predictive software.",
                img: "https://images.unsplash.com/photo-1534608176107-b67f671733b3?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: "Luxury Patient Experience",
                desc: "Private consultation suites, tailored amenities, and an unhurried focus on your absolute comfort.",
                img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="group cursor-pointer flex flex-col h-full bg-ivory rounded-sm overflow-hidden border border-black/5 hover:border-gold/30 transition-luxury"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-luxury z-10" />
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-luxury duration-1000" />
                </div>
                <div className="p-8 md:p-10 flex-grow flex flex-col">
                  <h3 className="font-serif text-2xl text-charcoal mb-4">{item.title}</h3>
                  <p className="font-sans text-sm text-ash leading-relaxed mb-8 flex-grow">{item.desc}</p>
                  <div className="flex items-center text-charcoal font-sans text-xs tracking-wider uppercase group-hover:text-gold transition-colors duration-300">
                    <span className="mr-2">Explore</span> <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
