import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Do you offer makeup trials before the wedding?",
    answer: "Yes! A bridal trial is highly recommended (and included in most full bridal packages). It allows us to discuss your vision, test longevity, and make sure everything is absolutely perfect for the big day."
  },
  {
    question: "What brands of makeup do you use?",
    answer: "I use exclusively high-end, professional, and luxury brands known for their performance and longevity. My kit includes Charlotte Tilbury, Dior, NARS, Armani Beauty, Tom Ford, and professional waterproof formulas tailored for HD photography."
  },
  {
    question: "Do you travel to venues for events?",
    answer: "Absolutely. I provide on-location services for weddings and major events. Travel within a 20-mile radius is included. Further distances require a custom travel fee based on mileage."
  },
  {
    question: "How long does an application typically take?",
    answer: "For standard glam sessions, please allow 60-75 minutes. Bridal applications require 90 minutes to ensure a relaxed pace and perfection in every detail. Hairstyling add-ons require additional time."
  },
  {
    question: "How should I prepare my skin before my appointment?",
    answer: "Please arrive with a clean, makeup-free face. Exfoliating the night before and keeping your skin hydrated is highly recommended. We will prep your skin with luxury skincare suited to your skin type before applying makeup."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-brand-nude">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4">Frequently Asked <span className="text-brand-accent italic">Questions</span></h2>
          <p className="text-brand-charcoal/70 font-light text-lg">Everything you need to know before we begin.</p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              key={index} 
              className="border border-brand-charcoal/10 rounded-sm overflow-hidden bg-brand-light/50"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="font-display text-lg px-2">{faq.question}</span>
                <ChevronDown 
                  className={`text-brand-accent transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                  size={20} 
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-6 pt-0 text-brand-charcoal/70 font-light leading-relaxed border-t border-brand-charcoal/5 mx-2 mt-2">
                       {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
