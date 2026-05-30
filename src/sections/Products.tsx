import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Download, ArrowUpRight, ShieldCheck, Sun, ZapOff, Cpu, Layers, Box } from 'lucide-react';

const Products = () => {
  const products = [
    {
      name: 'Monocrystalline Silicon Ingots',
      category: 'Upstream',
      features: ['CZ Crystal Growth', 'High Purity Silicon', 'Low Defect Density'],
      specs: 'Foundation for high-efficiency wafers',
      icon: <Sun className="text-indosol-orange" />,
    },
    {
      name: 'Solar Wafers',
      category: 'Upstream',
      features: ['Diamond Wire Slicing', 'Ultra-thin Format', 'High Mechanical Strength'],
      specs: 'M10 / G12 / G12R Formats',
      icon: <Layers className="text-indosol-orange" />,
    },
    {
      name: 'G12R N-Type TOPCon Cells',
      category: 'Midstream',
      features: ['Bifacial Technology', '25%+ Efficiency', 'Rectangular Format'],
      specs: '210mm Wafer Platform',
      icon: <Cpu className="text-indosol-orange" />,
    },
    {
      name: 'DCR Solar Modules',
      category: 'Downstream',
      features: ['132 Cut Cells', '600Wp - 630Wp', 'Glass-Glass Bifacial'],
      specs: 'Domestic Content Requirement compliant',
      icon: <Zap className="text-indosol-orange" />,
    },
    {
      name: 'Non-DCR Solar Modules',
      category: 'Downstream',
      features: ['144 Cut Cells', '570Wp - 590Wp', 'High PID Resistance'],
      specs: 'Optimized for global utility projects',
      icon: <ZapOff className="text-indosol-orange" />,
    },
  ];

  return (
    <section id="products" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-indosol-orange font-bold tracking-widest text-sm mb-4 uppercase">Product Showcase</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-indosol-green">High-Efficiency PV Solutions</h3>
          </div>
          <button className="flex items-center gap-2 text-indosol-green font-bold hover:text-indosol-orange transition-colors">
            View All Products <ArrowUpRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-gray-50 rounded-2xl group-hover:bg-indosol-orange/10 transition-colors">
                  {product.icon || <Box className="text-indosol-orange" />}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest bg-indosol-green/5 text-indosol-green px-3 py-1 rounded-full">
                  {product.category}
                </span>
              </div>

              <h4 className="text-2xl font-bold text-indosol-green mb-2">{product.name}</h4>
              <p className="text-sm text-gray-500 mb-6 font-medium">{product.specs}</p>

              <div className="space-y-3 mb-8">
                {product.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-600 text-sm">
                    <ShieldCheck size={16} className="text-indosol-orange shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>

              <div className="flex gap-4 pt-6 border-t border-gray-50">
                <button className="flex-1 bg-indosol-green text-white py-3 rounded-xl font-bold text-sm hover:bg-indosol-green-light transition-colors">
                  Inquiry
                </button>
                <button className="p-3 border border-gray-200 rounded-xl hover:border-indosol-orange hover:text-indosol-orange transition-all">
                  <Download size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
