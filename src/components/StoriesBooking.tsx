import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeftRight } from 'lucide-react';

export function StoriesBooking() {
  const [sliderPosition, setSliderPosition] = useState(50);

  const testimonials = [
    {
      text: "Lumina doesn't just do dentistry; they perform high art. The level of care, the aesthetic eye of Dr. Bennett, and the absolute sheer perfection of my veneers are unparalleled.",
      author: "E. S.",
      role: "Entrepreneur"
    },
    {
      text: "Entering the clinic feels like walking into an exclusive hotel. The entire process of my smile makeover was painless, entirely predictable, and life-changing.",
      author: "M. Rothschild",
      role: "Executive Director"
    }
  ];

  return (
    <>
      {/* Section 6: Smile Transformations */}
      <section id="transformations" className="py-24 md:py-48 px-6 md:px-12 bg-ivory">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <h4 className="text-gold font-sans text-xs tracking-[0.2em] uppercase mb-6">Smile Transformations</h4>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal">The Art of the Reveal</h2>
          </div>

          <div className="relative max-w-5xl mx-auto aspect-square md:aspect-[16/9] overflow-hidden rounded-sm select-none">
            {/* After Image */}
            <img 
              src="https://images.unsplash.com/photo-1542596594-649edbc13630?auto=format&fit=crop&q=80&w=1600" 
              alt="After Smile Transformation" 
              className="absolute inset-0 w-full h-full object-cover pointer-events-none" 
            />
            
            {/* Before Image with Clip Path */}
            <div 
              className="absolute inset-0 bg-stone"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              {/* To simulate a realistic 'before' feel without explicit clinical photos, we use a slightly muted/different portrait of the same structural composition */}
              <img 
                src="https://images.unsplash.com/photo-1542596594-649edbc13630?auto=format&fit=crop&q=80&w=1600" 
                alt="Before Smile Transformation" 
                className="absolute inset-0 w-full h-full object-cover pointer-events-none grayscale opacity-80" 
                style={{ filter: "brightness(0.8) contrast(1.2) grayscale(60%)" }}
              />
            </div>

            {/* Slider Handle overlay mechanism */}
            <input 
               type="range" 
               min="0" max="100" 
               value={sliderPosition} 
               onChange={(e) => setSliderPosition(Number(e.target.value))}
               className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
            />
            
            {/* Draggable Line & Icon */}
            <div 
               className="absolute top-0 bottom-0 w-px bg-white/80 pointer-events-none z-10" 
               style={{ left: `${sliderPosition}%` }}
            >
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-md border border-white/50 rounded-full flex flex-col items-center justify-center shadow-lg">
                  <ArrowLeftRight className="w-4 h-4 text-white" />
               </div>
            </div>
            
            {/* Labels */}
            <div className="absolute top-6 left-6 text-white font-sans text-xs tracking-[0.2em] uppercase z-10 mix-blend-difference pointer-events-none">Before</div>
            <div className="absolute top-6 right-6 text-white font-sans text-xs tracking-[0.2em] uppercase z-10 mix-blend-difference pointer-events-none">After</div>
          </div>
        </div>
      </section>

      {/* Section 7: Patient Stories */}
      <section className="py-24 md:py-48 px-6 md:px-12 bg-obsidian text-ivory">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 md:gap-8">
          <div className="w-full md:w-1/3 space-y-6">
            <h4 className="text-gold font-sans text-xs tracking-[0.2em] uppercase">Patient Stories</h4>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">Beyond <br/>Expectations</h2>
          </div>
          
          <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {testimonials.map((test, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                className="p-10 border border-white/10 bg-white/5 flex flex-col justify-between"
              >
                 <p className="font-serif text-xl italic text-platinum leading-relaxed mb-12">"{test.text}"</p>
                 <div>
                    <h5 className="font-sans text-sm tracking-widest uppercase text-ivory mb-1">{test.author}</h5>
                    <p className="font-sans text-xs text-ash">{test.role}</p>
                 </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: The Studio Environment */}
      <section id="studio" className="py-24 md:py-48 bg-stone overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 text-center">
            <h4 className="text-gold font-sans text-xs tracking-[0.2em] uppercase mb-6">The Studio Environment</h4>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal">Distinctly Lumina</h2>
        </div>
        
        {/* Gallery masonry/row implementation */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 px-4 md:px-6 w-full max-w-[120rem] mx-auto">
           <motion.div 
             initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
             className="w-full md:w-5/12 aspect-square md:aspect-[4/5] relative overflow-hidden hidden md:block"
           >
              <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200" alt="Lumina Hallway" className="w-full h-full object-cover hover:scale-105 transition-luxury duration-1000" />
           </motion.div>
           <motion.div 
             initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}
             className="w-full md:w-3/12 flex flex-col gap-4 md:gap-6"
           >
              <div className="relative aspect-square md:aspect-auto md:h-1/2 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1600607688969-a5bfcd64bd19?auto=format&fit=crop&q=80&w=800" alt="Consultation Space" className="w-full h-full object-cover hover:scale-105 transition-luxury duration-1000" />
              </div>
              <div className="relative aspect-square md:aspect-auto md:h-1/2 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800" alt="Lounge Area" className="w-full h-full object-cover hover:scale-105 transition-luxury duration-1000" />
              </div>
           </motion.div>
           <motion.div 
             initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4 }}
             className="w-full md:w-4/12 aspect-[4/5] md:aspect-auto relative overflow-hidden"
           >
              <img src="https://images.unsplash.com/photo-1504198458649-3128b932f49e?auto=format&fit=crop&q=80&w=1200" alt="Treatment Room" className="w-full h-full object-cover hover:scale-105 transition-luxury duration-1000 grayscale opacity-80" />
           </motion.div>
        </div>
      </section>

      {/* Section 9: Book Consultation */}
      <section id="booking" className="py-24 md:py-48 px-6 md:px-12 bg-ivory border-t border-stone">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
            <h4 className="text-gold font-sans text-xs tracking-[0.2em] uppercase mb-6">Begin Your Journey</h4>
            <h2 className="font-serif text-5xl md:text-7xl text-charcoal mb-8">Reserve a Consultation</h2>
            <p className="font-sans text-ash max-w-lg mx-auto mb-16 leading-relaxed">
               Experience the pinnacle of cosmetic dentistry. Fill out the form below, and our concierges will contact you to arrange your private studio tour and consultation.
            </p>
            
            <form onSubmit={(e) => e.preventDefault()} className="w-full max-w-2xl bg-white p-8 md:p-12 border border-black/5 rounded-sm shadow-sm text-left">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="flex flex-col gap-2">
                     <label className="font-sans text-xs tracking-widest uppercase text-ash">First Name</label>
                     <input type="text" className="border-b border-stone py-3 focus:outline-none focus:border-charcoal bg-transparent text-charcoal font-serif placeholder:font-sans placeholder:tracking-wider placeholder:text-sm" placeholder="Jane" required />
                  </div>
                  <div className="flex flex-col gap-2">
                     <label className="font-sans text-xs tracking-widest uppercase text-ash">Last Name</label>
                     <input type="text" className="border-b border-stone py-3 focus:outline-none focus:border-charcoal bg-transparent text-charcoal font-serif placeholder:font-sans placeholder:tracking-wider placeholder:text-sm" placeholder="Doe" required />
                  </div>
               </div>
               
               <div className="flex flex-col gap-2 mb-8">
                  <label className="font-sans text-xs tracking-widest uppercase text-ash">Email Address</label>
                  <input type="email" className="border-b border-stone py-3 focus:outline-none focus:border-charcoal bg-transparent text-charcoal font-serif placeholder:font-sans placeholder:tracking-wider placeholder:text-sm" placeholder="jane@example.com" required />
               </div>

               <div className="flex flex-col gap-2 mb-12">
                  <label className="font-sans text-xs tracking-widest uppercase text-ash">Treatment Interest</label>
                  <select className="border-b border-stone py-3 focus:outline-none focus:border-charcoal bg-transparent text-charcoal font-sans text-sm tracking-wide appearance-none cursor-pointer">
                     <option>Porcelain Veneers</option>
                     <option>Smile Makeover</option>
                     <option>Invisalign</option>
                     <option>Other Cosmetic Treatment</option>
                  </select>
               </div>
               
               <button type="submit" className="w-full py-5 bg-charcoal text-ivory font-sans text-sm tracking-[0.2em] uppercase hover:bg-gold transition-colors duration-500">
                  Request Appointment
               </button>
            </form>
        </div>
      </section>
    </>
  );
}
