import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, RefreshCw, Leaf, Search, TrendingUp } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      title: 'High Efficiency',
      description: 'N-Type TOPCon technology delivering superior conversion rates.',
      icon: <Zap className="text-indosol-orange" />
    },
    {
      title: 'Advanced Manufacturing',
      description: 'Fully automated giga-scale facility with 100% vertical integration.',
      icon: <TrendingUp className="text-indosol-orange" />
    },
    {
      title: 'Reliability',
      description: 'Excellent PID resistance and superior weak-light performance.',
      icon: <Shield className="text-indosol-orange" />
    },
    {
      title: 'Sustainability',
      description: 'Committed to green energy manufacturing and carbon reduction.',
      icon: <Leaf className="text-indosol-orange" />
    },
    {
      title: 'Low Defect Density',
      description: 'CZ crystal growth technology ensuring industry-leading purity.',
      icon: <Search className="text-indosol-orange" />
    },
    {
      title: 'Energy Optimization',
      description: 'Bifacial modules maximizing yield and lowering LCOE.',
      icon: <RefreshCw className="text-indosol-orange" />
    }
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-indosol-orange font-bold tracking-widest text-sm mb-4 uppercase">Why Choose Us</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-indosol-green">Setting New Standards in Solar Excellence</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-10 rounded-3xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-xl hover:border-indosol-orange/20 transition-all group"
            >
              <div className="bg-white p-4 rounded-2xl w-fit mb-6 shadow-sm group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h4 className="text-2xl font-bold text-indosol-green mb-4">{feature.title}</h4>
              <p className="text-gray-500 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
