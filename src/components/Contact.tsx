import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Instagram, CircleDot } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-brand-charcoal text-brand-nude">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16">
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl mb-6">Let's Bring Your Vision <span className="text-brand-accent italic">to Life</span></h2>
          <p className="text-brand-nude/70 font-light text-lg mb-12 max-w-md">
            Whether you have a clear picture in mind or need guidance finding your ideal look, I'd love to hear from you.
          </p>

          <div className="space-y-8">
            <div className="flex items-start">
              <Mail className="text-brand-accent mt-1 mr-6" size={24} />
              <div>
                <h4 className="text-sm tracking-widest uppercase text-brand-nude/50 mb-1 font-medium">Email</h4>
                <a href="mailto:hello@makeupwithme.com" className="text-xl font-light hover:text-brand-accent transition-colors">hello@makeupwithme.com</a>
              </div>
            </div>
            <div className="flex items-start">
              <Phone className="text-brand-accent mt-1 mr-6" size={24} />
              <div>
                <h4 className="text-sm tracking-widest uppercase text-brand-nude/50 mb-1 font-medium">Phone</h4>
                <a href="tel:+15551234567" className="text-xl font-light hover:text-brand-accent transition-colors">+1 (555) 123-4567</a>
              </div>
            </div>
            <div className="flex items-start">
              <MapPin className="text-brand-accent mt-1 mr-6" size={24} />
              <div>
                <h4 className="text-sm tracking-widest uppercase text-brand-nude/50 mb-1 font-medium">Studio</h4>
                <p className="text-xl font-light">123 Beauty Blvd, Suite 400<br/>Los Angeles, CA 90014</p>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-brand-nude/10">
            <h4 className="text-sm tracking-widest uppercase text-brand-nude/50 mb-6 font-medium">Follow on Instagram</h4>
            <a href="#" className="inline-flex items-center space-x-3 text-brand-nude hover:text-brand-accent transition-colors">
              <Instagram size={24} />
              <span className="text-lg font-light tracking-wide">@makeupwithme_studio</span>
            </a>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="relative h-full min-h-[400px]"
        >
           {/* Map Placeholder Graphic */}
           <div className="absolute inset-0 bg-brand-nude/5 rounded-[4px] flex items-center justify-center border border-brand-nude/10 overflow-hidden">
               <img 
                 src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" 
                 alt="Location map" 
                 className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale brightness-75 mix-blend-overlay"
               />
              <div className="text-center group relative z-10">
                 <div className="w-16 h-16 bg-brand-accent/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-4 border border-brand-accent/30 shadow-2xl">
                   <div className="absolute inset-0 bg-brand-accent rounded-full animate-ping opacity-20"></div>
                   <CircleDot className="text-brand-accent" size={24} />
                 </div>
                 <p className="text-brand-nude/70 font-medium tracking-widest uppercase text-sm drop-shadow-md">Interactive Map Location</p>
              </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
}
