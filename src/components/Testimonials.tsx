import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Emily Chen',
    role: 'Bride',
    text: 'I have never felt more beautiful than on my wedding day. The makeup was exactly the soft glam look I dreamed of, and it lasted flawlessly through tears, dancing, and humidity. Truly an artist who listens!',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    role: 'Event Client',
    text: 'Every time I need to attend a gala, I book immediately. She knows exactly how to extenuate my features without making me feel "cakey." Always a luxurious, calming experience from start to finish.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Jessica Williams',
    role: 'Model',
    text: 'Working with her on set is always a dream. Her understanding of lighting and how makeup translates on camera is unmatched. Plus, she brings such a warm, positive energy to the room.',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1000&auto=format&fit=crop'
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 bg-brand-charcoal text-brand-nude">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4">Love from <span className="text-brand-accent italic">Clients</span></h2>
          <p className="text-brand-nude/70 font-light text-lg">Trusted by hundreds of women for their most special moments.</p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <Quote className="absolute -top-10 -left-6 md:-left-12 text-brand-accent/20 w-24 h-24 -z-10" />
          
          <div className="overflow-hidden relative min-h-[300px]">
             <AnimatePresence mode="wait">
               <motion.div
                 key={currentIndex}
                 initial={{ opacity: 0, x: 50 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -50 }}
                 transition={{ duration: 0.4 }}
                 className="flex flex-col md:flex-row items-center gap-8 md:gap-16 pt-8"
               >
                 <img 
                   src={testimonials[currentIndex].image} 
                   alt={testimonials[currentIndex].name}
                   className="w-32 h-32 md:w-48 md:h-48 rounded-full object-cover border-4 border-brand-accent/30"
                 />
                 <div className="flex-1 text-center md:text-left">
                   <p className="text-xl md:text-2xl font-light italic leading-relaxed mb-6">
                     "{testimonials[currentIndex].text}"
                   </p>
                   <div>
                     <h4 className="font-display text-xl text-brand-accent tracking-widest">{testimonials[currentIndex].name}</h4>
                     <p className="text-brand-nude/50 uppercase tracking-widest text-xs mt-1">{testimonials[currentIndex].role}</p>
                   </div>
                 </div>
               </motion.div>
             </AnimatePresence>
          </div>

          <div className="flex justify-center md:justify-end gap-4 mt-12">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-full border border-brand-nude/30 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={next}
              className="w-12 h-12 rounded-full border border-brand-nude/30 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
