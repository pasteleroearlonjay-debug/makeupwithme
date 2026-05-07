import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, Sparkles } from 'lucide-react';

export default function Booking() {
  const [selectedService, setSelectedService] = useState('');

  return (
    <section id="booking" className="py-24 bg-brand-pink/20 relative">
       {/* Decorative bg */}
       <div className="absolute top-0 right-0 w-64 h-64 bg-brand-champagne/20 rounded-full blur-3xl -z-10"></div>
       <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-nude/40 rounded-full blur-3xl -z-10"></div>

       <div className="max-w-4xl mx-auto px-6 md:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl mb-4">Book Your <span className="text-brand-accent italic">Glam Session</span></h2>
            <p className="text-brand-charcoal/70 font-light text-lg">Reserve your date and secure your perfect look.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-brand-light p-8 md:p-12 rounded-[4px] shadow-sm border border-brand-charcoal/5 relative z-10"
          >
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-8">
                {/* Personal Info */}
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-brand-charcoal/60 font-medium mb-2">Full Name</label>
                    <input type="text" className="w-full bg-brand-nude/50 border border-brand-charcoal/10 px-4 py-3 rounded-sm focus:outline-none focus:border-brand-accent transition-colors" placeholder="Emma Watson" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-brand-charcoal/60 font-medium mb-2">Email Address</label>
                    <input type="email" className="w-full bg-brand-nude/50 border border-brand-charcoal/10 px-4 py-3 rounded-sm focus:outline-none focus:border-brand-accent transition-colors" placeholder="emma@example.com" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-brand-charcoal/60 font-medium mb-2">Phone Number</label>
                    <input type="tel" className="w-full bg-brand-nude/50 border border-brand-charcoal/10 px-4 py-3 rounded-sm focus:outline-none focus:border-brand-accent transition-colors" placeholder="+1 (555) 000-0000" />
                  </div>
                </div>

                {/* Service Selection */}
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-brand-charcoal/60 font-medium mb-2 flex items-center"><Sparkles size={14} className="mr-2"/> Service Type</label>
                    <select 
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full bg-brand-nude/50 border border-brand-charcoal/10 px-4 py-3 rounded-sm focus:outline-none focus:border-brand-accent transition-colors appearance-none"
                    >
                      <option value="" disabled>Select a service...</option>
                      <option value="bridal">Bridal Makeup</option>
                      <option value="soft">Soft Glam</option>
                      <option value="full">Full Glam</option>
                      <option value="editorial">Editorial / Photoshoot</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-brand-charcoal/60 font-medium mb-2 flex items-center"><Calendar size={14} className="mr-2"/> Date</label>
                    <input type="date" className="w-full bg-brand-nude/50 border border-brand-charcoal/10 px-4 py-3 rounded-sm focus:outline-none focus:border-brand-accent transition-colors text-brand-charcoal" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-brand-charcoal/60 font-medium mb-2 flex items-center"><Clock size={14} className="mr-2"/> Preferred Time</label>
                    <input type="time" className="w-full bg-brand-nude/50 border border-brand-charcoal/10 px-4 py-3 rounded-sm focus:outline-none focus:border-brand-accent transition-colors text-brand-charcoal" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-brand-charcoal/60 font-medium mb-2">Additional Notes / Venue Location</label>
                <textarea rows={4} className="w-full bg-brand-nude/50 border border-brand-charcoal/10 px-4 py-3 rounded-sm focus:outline-none focus:border-brand-accent transition-colors" placeholder="Tell me more about your event..."></textarea>
              </div>

              <div className="pt-6">
                 <button type="submit" className="w-full bg-brand-charcoal text-brand-nude py-4 rounded-sm tracking-widest text-sm uppercase hover:bg-brand-accent transition-colors shadow-lg">
                   Request Booking (No deposit required yet)
                 </button>
              </div>
            </form>
          </motion.div>
       </div>
    </section>
  );
}
