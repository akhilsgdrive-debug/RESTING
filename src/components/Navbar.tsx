import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Manufacturing', href: '#manufacturing' },
    { name: 'Products', href: '#products' },
    { name: 'Technology', href: '#technology' },
    { name: 'Sustainability', href: '#sustainability' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white shadow-xl py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indosol-orange rounded-lg flex items-center justify-center font-bold text-white text-xl">I</div>
            <span className={`font-bold text-2xl tracking-tighter ${isScrolled ? 'text-indosol-green' : 'text-white'}`}>
              INDOSOL <span className="text-indosol-orange">SOLAR</span>
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-semibold text-sm uppercase tracking-widest hover:text-indosol-orange transition-colors ${
                  isScrolled ? 'text-indosol-green' : 'text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
            <button className="bg-indosol-orange hover:bg-indosol-orange-dark text-white px-6 py-2 rounded-full font-bold transition-all shadow-lg hover:shadow-indosol-orange/20">
              Contact Us
            </button>
          </div>

          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={isScrolled ? 'text-indosol-green' : 'text-white'}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-indosol-green font-bold text-lg border-b border-gray-50 pb-2"
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-indosol-green text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2">
                Get in Touch <ArrowRight size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
