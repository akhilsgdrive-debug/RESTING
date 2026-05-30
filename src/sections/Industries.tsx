import React from 'react';
import { motion } from 'framer-motion';

const Industries = () => {
  const sectors = [
    {
      title: 'Utility Scale Solar',
      image: 'https://images.unsplash.com/photo-1466611653911-954ffea1127b?q=80&w=2070&auto=format&fit=crop',
      description: 'Giga-scale projects delivering clean energy to the national grid.'
    },
    {
      title: 'Industrial Applications',
      image: 'https://images.unsplash.com/photo-1558444454-574517600392?q=80&w=2070&auto=format&fit=crop',
      description: 'Powering heavy industry with reliable, high-output solar arrays.'
    },
    {
      title: 'Commercial Projects',
      image: 'https://images.unsplash.com/photo-1566094758224-acc0cfca202d?q=80&w=2069&auto=format&fit=crop',
      description: 'Reducing operational costs for businesses through solar optimization.'
    },
    {
      title: 'Rooftop Solar',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2070&auto=format&fit=crop',
      description: 'Maximizing space efficiency for residential and commercial rooftops.'
    }
  ];

  return (
    <section id="industries" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-indosol-orange font-bold tracking-widest text-sm mb-4 uppercase">Industries & Applications</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-indosol-green">Powering Every Sector</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sectors.map((sector, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative h-[400px] rounded-3xl overflow-hidden group cursor-pointer"
            >
              <img
                src={sector.image}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                alt={sector.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-indosol-green/90 via-indosol-green/20 to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10">
                <h4 className="text-2xl font-bold text-white mb-2">{sector.title}</h4>
                <p className="text-gray-300 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {sector.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
