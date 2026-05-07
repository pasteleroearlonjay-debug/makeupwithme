import { motion } from 'motion/react';

export default function About() {
  const stats = [
    { number: '10+', label: 'Years Experience' },
    { number: '500+', label: 'Happy Clients' },
    { number: '300+', label: 'Events Completed' },
  ];

  return (
    <section id="about" className="py-24 bg-brand-nude selection:bg-brand-champagne relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-brand-champagne/30 rounded-t-full -z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2669&auto=format&fit=crop" 
            alt="Makeup Artist at work" 
            className="w-full h-[600px] object-cover rounded-t-full shadow-lg"
          />
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-5xl mb-6">The Art of <span className="text-brand-accent italic font-light">Subtle Glamour</span></h2>
          <p className="text-lg text-brand-charcoal/70 font-light mb-6 leading-relaxed">
            I believe that makeup shouldn't serve to mask your features, but rather to illuminate the beauty that already exists. My approach combines classical techniques with modern trends to create timeless, breathtaking looks.
          </p>
          <p className="text-lg text-brand-charcoal/70 font-light mb-12 leading-relaxed">
            With a meticulous eye for detail and a passion for perfection, I ensure every client feels relaxed, confident, and utterly radiant on their most important days.
          </p>
          
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-brand-charcoal/10">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center sm:text-left">
                <div className="font-display text-4xl text-brand-accent mb-2">{stat.number}</div>
                <div className="text-xs uppercase tracking-widest text-brand-charcoal/60 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
