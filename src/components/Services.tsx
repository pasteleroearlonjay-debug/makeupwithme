import { motion } from 'motion/react';
import { Clock } from 'lucide-react';

const services = [
  {
    title: 'Bridal Makeup',
    description: 'Long-lasting, flawless application designed to look perfect in person and on camera.',
    price: 'From $250',
    duration: '90 mins',
    image: 'https://images.unsplash.com/photo-15124139134-4061a9f9d784?q=80&w=2574&auto=format&fit=crop',
  },
  {
    title: 'Soft Glam',
    description: 'A polished, natural-yet-elevated look perfect for bridesmaids or special evening events.',
    price: 'From $120',
    duration: '60 mins',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=2000&auto=format&fit=crop',
  },
  {
    title: 'Full Glam',
    description: 'Dramatic, editorial-style makeup with full contour, highlight, and intricate eye designs.',
    price: 'From $150',
    duration: '75 mins',
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=1974&auto=format&fit=crop',
  },
  {
    title: 'Editorial / Photoshoot',
    description: 'Specialized application techniques tailored for studio lighting and high-definition photography.',
    price: 'From $180',
    duration: '120 mins',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop',
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-brand-pink/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4">Curated <span className="text-brand-accent italic">Services</span></h2>
          <p className="text-brand-charcoal/70 font-light text-lg">Tailored artistry for every occasion, ensuring you look and feel your absolute best.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-brand-light rounded-[4px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-brand-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6 flex flex-col h-[calc(100%-16rem)]">
                <h3 className="text-xl mb-2 font-display">{service.title}</h3>
                <p className="text-brand-charcoal/60 text-sm font-light mb-6 flex-grow">{service.description}</p>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-semibold text-brand-accent">{service.price}</span>
                  <div className="flex items-center text-xs text-brand-charcoal/50">
                    <Clock size={14} className="mr-1" />
                    {service.duration}
                  </div>
                </div>
                <a href="#booking" className="block text-center border border-brand-charcoal/20 text-brand-charcoal py-3 text-xs tracking-widest uppercase hover:bg-brand-charcoal hover:text-brand-light transition-colors rounded-sm">
                  Book Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
