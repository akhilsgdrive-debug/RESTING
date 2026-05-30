import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layers, Disc, Box } from 'lucide-react';

const Manufacturing = () => {
  const steps = [
    {
      title: 'Solar Ingots',
      icon: <Disc size={32} />,
      description: 'High-purity monocrystalline silicon grown using advanced Czochralski (CZ) technology.',
      highlights: ['CZ Growth Tech', 'Low Defect Density', 'High Purity'],
      image: 'https://images.unsplash.com/photo-1558444454-574517600392?q=80&w=2070&auto=format&fit=crop'
    },
    {
      title: 'Solar Wafers',
      icon: <Layers size={32} />,
      description: 'Ultra-thin slices of purified silicon produced with diamond wire saw technology.',
      highlights: ['Diamond Wire Slicing', 'Ultra-thin Format', 'High Strength'],
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop'
    },
    {
      title: 'Solar Cells',
      icon: <Cpu size={32} />,
      description: 'G12R N-Type TOPCon bifacial cells designed for maximum energy conversion.',
      highlights: ['TOPCon Technology', 'Bifacial Design', '25%+ Efficiency'],
      image: 'https://images.unsplash.com/photo-1566094758224-acc0cfca202d?q=80&w=2069&auto=format&fit=crop'
    },
    {
      title: 'Solar Modules',
      icon: <Box size={32} />,
      description: 'High-performance glass-glass modules for utility and commercial applications.',
      highlights: ['Bifacial Power', 'Low Degradation', 'PID Resistant'],
      image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=2072&auto=format&fit=crop'
    }
  ];

  return (
    <section id="manufacturing" className="py-24 bg-indosol-green text-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-indosol-orange font-bold tracking-widest text-sm mb-4 uppercase"
          >
            Manufacturing Excellence
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            100% Vertically Integrated
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg"
          >
            Our production process covers every step of the value chain from raw quartz to
            finished high-efficiency photovoltaic modules.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all cursor-default"
            >
              <div className="text-indosol-orange mb-6 group-hover:scale-110 transition-transform duration-300">
                {step.icon}
              </div>
              <h4 className="text-2xl font-bold mb-4">{step.title}</h4>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                {step.description}
              </p>
              <ul className="space-y-2">
                {step.highlights.map((h, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs font-semibold text-indosol-orange">
                    <div className="w-1 h-1 rounded-full bg-indosol-orange"></div>
                    {h}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 relative h-[500px] rounded-3xl overflow-hidden group">
          <img
            src="https://images.unsplash.com/photo-1548331286-90518778f670?q=80&w=2072&auto=format&fit=crop"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            alt="Factory Floor"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-indosol-green via-transparent to-transparent opacity-80"></div>
          <div className="absolute bottom-10 left-10 max-w-lg">
            <h5 className="text-3xl font-bold mb-4">Giga-Scale Facility</h5>
            <p className="text-gray-300">
              State-of-the-art automation and advanced Czochralski (CZ) crystal growth technologies
              ensure superior quality at every stage.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Manufacturing;
