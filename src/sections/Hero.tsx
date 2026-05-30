import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="relative h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2070&auto=format&fit=crop"
          alt="Solar manufacturing"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-indosol-green/90 to-indosol-green/40"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-4 rounded-full bg-indosol-orange/20 text-indosol-orange text-sm font-bold tracking-wider mb-6 border border-indosol-orange/30">
              LEADERS IN RENEWABLE ENERGY
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Powering the Future with <span className="text-indosol-orange">Next-Gen</span> Solar Tech
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl leading-relaxed">
              Indosol Solar is building India's most advanced vertically integrated solar manufacturing facility,
              delivering giga-scale innovation from quartz to modules.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-indosol-orange hover:bg-indosol-orange-dark text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all group">
                Explore Products
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="glass text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
                Contact Us
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center"
      >
        <p className="text-sm uppercase tracking-widest mb-2">Scroll to discover</p>
        <ChevronDown size={24} />
      </motion.div>

      <div className="absolute top-1/4 right-10 w-64 h-64 bg-indosol-orange/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-indosol-green/20 rounded-full blur-3xl animate-pulse delay-700"></div>
    </section>
  );
};

export default Hero;
