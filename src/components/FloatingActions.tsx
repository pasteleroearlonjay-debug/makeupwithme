import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function FloatingActions() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-4"
    >
      <a 
        href="#contact"
        className="bg-brand-accent text-white p-4 rounded-full shadow-xl hover:bg-brand-charcoal transition-colors flex items-center justify-center group"
      >
        <MessageCircle size={28} className="group-hover:scale-110 transition-transform"/>
      </a>
    </motion.div>
  );
}
