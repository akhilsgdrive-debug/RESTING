import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Globe, Wind, Droplets } from 'lucide-react';

const Sustainability = () => {
  const goals = [
    {
      title: 'Carbon Neutrality',
      value: '2040',
      icon: <Wind size={32} />
    },
    {
      title: 'Green Energy Use',
      value: '100%',
      icon: <Leaf size={32} />
    },
    {
      title: 'Water Recycled',
      value: '80%',
      icon: <Droplets size={32} />
    },
    {
      title: 'Global Impact',
      value: 'Positive',
      icon: <Globe size={32} />
    }
  ];

  return (
    <section id="sustainability" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 100 C 20 0 50 0 100 100" stroke="currentColor" fill="transparent" className="text-indosol-green" />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-indosol-orange font-bold tracking-widest text-sm mb-4 uppercase">ESG & Sustainability</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-indosol-green mb-8">Building a Greener Future, Today</h3>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
              At Indosol Solar, sustainability is not just a goal; it's our core mission.
              We are dedicated to reducing our carbon footprint through innovative
              manufacturing processes and a commitment to 100% renewable energy sourcing.
            </p>

            <div className="grid grid-cols-2 gap-8">
              {goals.map((goal, index) => (
                <div key={index} className="flex flex-col gap-4">
                  <div className="text-indosol-orange">
                    {goal.icon}
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-indosol-green">{goal.value}</h4>
                    <p className="text-sm text-gray-500 font-medium">{goal.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden aspect-square shadow-2xl relative">
              <img
                src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2070&auto=format&fit=crop"
                className="w-full h-full object-cover"
                alt="Renewable Future"
              />
              <div className="absolute inset-0 bg-indosol-green/20"></div>
              <div className="absolute bottom-10 left-10 right-10 glass p-8 rounded-2xl text-white">
                <p className="text-xl font-bold mb-2 italic">"The future is bright, clean, and sustainable."</p>
                <p className="text-sm opacity-80">— Indosol Leadership</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Sustainability;
