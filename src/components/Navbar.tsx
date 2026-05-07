import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Instagram, Facebook } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass py-4 shadow-sm' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="font-display text-2xl md:text-3xl font-bold tracking-widest text-brand-charcoal">
          MAKE UP WITH ME
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium tracking-wide hover:text-brand-accent transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#booking"
            className="bg-brand-charcoal text-brand-nude px-6 py-3 rounded-sm text-sm tracking-widest uppercase hover:bg-brand-accent transition-colors"
          >
            Book Now
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-brand-charcoal"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-50 bg-brand-nude flex flex-col pt-24 px-8"
          >
            <button
              className="absolute top-6 right-6 text-brand-charcoal"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>
            <nav className="flex flex-col space-y-8 text-center mt-12">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-display text-3xl text-brand-charcoal hover:text-brand-accent transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#booking"
                className="bg-brand-charcoal text-brand-nude px-8 py-4 rounded-sm text-lg tracking-widest uppercase mt-8 hover:bg-brand-accent transition-colors inline-block"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Book Appointment
              </a>
            </nav>
            <div className="mt-auto pb-12 flex justify-center space-x-6">
              <a href="#" className="text-brand-charcoal hover:text-brand-accent"><Instagram size={24} /></a>
              <a href="#" className="text-brand-charcoal hover:text-brand-accent"><Facebook size={24} /></a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
