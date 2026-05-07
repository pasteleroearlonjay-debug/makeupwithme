import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';

const filters = ['All', 'Bridal', 'Soft Glam', 'Editorial'];

const images = [
  { id: 1, category: 'Bridal', url: 'https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?q=80&w=2671&auto=format&fit=crop' },
  { id: 2, category: 'Soft Glam', url: 'https://images.unsplash.com/photo-1516082496736-231bdc0a1eec?q=80&w=2574&auto=format&fit=crop' },
  { id: 3, category: 'Editorial', url: 'https://images.unsplash.com/photo-1620803578761-e1765c9e2b17?q=80&w=2574&auto=format&fit=crop' },
  { id: 4, category: 'Bridal', url: 'https://images.unsplash.com/photo-1606135898867-0c7f26d36e8b?q=80&w=2574&auto=format&fit=crop' },
  { id: 5, category: 'Soft Glam', url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2669&auto=format&fit=crop' },
  { id: 6, category: 'Editorial', url: 'https://images.unsplash.com/photo-1600122851458-724d142bdcd6?q=80&w=2574&auto=format&fit=crop' },
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredImages = activeFilter === 'All' 
    ? images 
    : images.filter(img => img.category === activeFilter);

  return (
    <section id="portfolio" className="py-24 bg-brand-nude">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-xl mb-8 md:mb-0"
          >
            <h2 className="text-4xl md:text-5xl mb-4">Portfolio & <span className="text-brand-accent italic">Inspiration</span></h2>
            <p className="text-brand-charcoal/70 font-light text-lg">A glimpse into the diverse looks, from natural radiance to striking editorial statements.</p>
          </motion.div>
          
          <motion.div 
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="flex flex-wrap gap-4"
          >
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`text-sm tracking-widest uppercase pb-1 transition-all ${
                  activeFilter === filter 
                  ? 'border-b-2 border-brand-accent text-brand-charcoal font-medium' 
                  : 'border-b-2 border-transparent text-brand-charcoal/50 hover:text-brand-charcoal hover:border-brand-charcoal/20'
                }`}
              >
                {filter}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredImages.map((img) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={img.id}
                className="group relative h-96 overflow-hidden rounded-sm cursor-pointer"
              >
                <img 
                  src={img.url} 
                  alt={`Portfolio ${img.category}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-brand-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full border border-brand-light/50 flex items-center justify-center text-brand-light backdrop-blur-sm">
                    <Plus size={20} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
