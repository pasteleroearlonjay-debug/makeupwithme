import { motion } from 'motion/react';
import { Star, Award, Heart } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-brand-pink/20">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1512496015851-a908233f00e9?q=80&w=2938&auto=format&fit=crop"
          alt="Luxury Makeup Background"
          className="w-full h-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-nude via-brand-nude/80 to-transparent mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-nude via-transparent to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center space-x-2 text-brand-accent font-medium tracking-widest uppercase text-sm mb-6"
          >
            <span className="h-[1px] w-12 bg-brand-accent"></span>
            <span>Premium Artistry</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl leading-[1.1] mb-6 text-brand-charcoal">
            Luxury Makeup That Enhances Your <span className="text-brand-accent italic font-light">Natural Beauty</span>
          </h1>
          
          <p className="text-lg md:text-xl text-brand-charcoal/80 mb-10 font-light max-w-lg leading-relaxed">
            Professional makeup artistry for weddings, events, photoshoots, and special occasions. Feel confident, radiant, and unmistakably you.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <a
              href="#booking"
              className="bg-brand-charcoal text-brand-nude px-8 py-4 text-center rounded-sm text-sm tracking-widest uppercase hover:bg-brand-accent transition-colors shadow-lg"
            >
              Book Appointment
            </a>
            <a
              href="#portfolio"
              className="border border-brand-charcoal text-brand-charcoal px-8 py-4 text-center rounded-sm text-sm tracking-widest uppercase hover:bg-brand-charcoal hover:text-brand-nude transition-colors"
            >
              View Portfolio
            </a>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-16 flex flex-col sm:flex-row gap-6 sm:gap-12"
          >
            <div className="flex items-center space-x-3">
              <Award className="text-brand-accent" size={24} />
              <span className="text-sm font-medium">Certified Artist</span>
            </div>
            <div className="flex items-center space-x-3">
              <Star className="text-brand-accent" size={24} />
              <span className="text-sm font-medium">Top Tier Products</span>
            </div>
            <div className="flex items-center space-x-3">
              <Heart className="text-brand-accent" size={24} />
              <span className="text-sm font-medium">500+ Happy Clients</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, delay: 0.2 }}
           className="hidden lg:block relative"
        >
          <div className="absolute inset-0 border-2 border-brand-accent/30 rounded-t-full translate-x-4 translate-y-4"></div>
          <img
            src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=2071&auto=format&fit=crop"
            alt="Beautiful makeup look"
            className="w-full h-[800px] object-cover rounded-t-full relative z-10 shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
