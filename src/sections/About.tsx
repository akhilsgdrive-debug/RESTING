import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, ShieldCheck } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Vertical Integration', value: '100%' },
    { label: 'Experience', value: '30+ Years' },
    { label: 'Phase 1 Capacity', value: '500 MW' },
    { label: 'Location', value: 'India' },
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-indosol-orange font-bold tracking-widest text-sm mb-4 uppercase">About Indosol Solar</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-indosol-green mb-8 leading-tight">
              Transforming the Solar Landscape in India
            </h3>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              We are building a cutting-edge, fully vertically integrated giga-scale solar PV manufacturing facility
              in Ramayapatnam, Andhra Pradesh. This facility will cover every step of the value chain, from
              sourcing high-purity quartz to producing advanced photovoltaic modules.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="flex gap-4">
                <div className="bg-indosol-green/5 p-3 rounded-lg h-fit">
                  <Target className="text-indosol-orange" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-indosol-green mb-2">Our Mission</h4>
                  <p className="text-sm text-gray-500">To catalyse the clean energy revolution by delivering high-efficiency PV solutions.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-indosol-green/5 p-3 rounded-lg h-fit">
                  <Eye className="text-indosol-orange" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-indosol-green mb-2">Our Vision</h4>
                  <p className="text-sm text-gray-500">To be a global leader in sustainable energy through manufacturing excellence.</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center md:text-left">
                  <p className="text-3xl font-bold text-indosol-green">{stat.value}</p>
                  <p className="text-xs text-indosol-orange font-bold uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1975&auto=format&fit=crop"
                alt="Solar Facility"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-2xl shadow-xl hidden md:block border border-gray-100">
              <div className="flex items-center gap-4 mb-4">
                <ShieldCheck className="text-indosol-orange" size={32} />
                <div>
                  <p className="text-2xl font-bold text-indosol-green">ISO Certified</p>
                  <p className="text-sm text-gray-500">Manufacturing Standards</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
