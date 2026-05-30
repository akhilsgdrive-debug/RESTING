import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Wind, Sun, Activity } from 'lucide-react';

const Technology = () => {
  const techs = [
    {
      title: 'TOPCon Technology',
      description: 'Tunnel Oxide Passivated Contact - the latest high-efficiency solar cell architecture replacing conventional PERC.',
      icon: <Cpu className="w-12 h-12" />,
    },
    {
      title: 'Bifacial Technology',
      description: 'Generate electricity from both front and rear sides, significantly increasing total energy yield and project ROI.',
      icon: <Sun className="w-12 h-12" />,
    },
    {
      title: 'CZ Crystal Growth',
      description: 'Advanced Czochralski method for high-purity monocrystalline silicon with optimized energy efficiency.',
      icon: <Activity className="w-12 h-12" />,
    },
    {
      title: 'Edge Passivation',
      description: 'State-of-the-art edge passivation ensuring high reliability and stability in diverse field conditions.',
      icon: <Wind className="w-12 h-12" />,
    }
  ];

  return (
    <section id="technology" className="py-24 bg-indosol-green text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indosol-orange/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-indosol-orange font-bold tracking-widest text-sm mb-4 uppercase">Cutting-Edge Innovation</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Our Technological Edge</h3>
          <p className="text-gray-400 text-lg">
            Leveraging industry-leading N-Type TOPCon and Czochralski growth technologies to redefine efficiency in solar energy.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {techs.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row gap-8 bg-white/5 border border-white/10 p-10 rounded-3xl hover:border-indosol-orange/50 transition-colors group"
            >
              <div className="text-indosol-orange shrink-0 group-hover:scale-110 transition-transform duration-500">
                {tech.icon}
              </div>
              <div>
                <h4 className="text-2xl font-bold mb-4">{tech.title}</h4>
                <p className="text-gray-400 leading-relaxed">
                  {tech.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 bg-white/5 border border-white/10 rounded-3xl p-8 md:p-16 text-center">
          <div className="max-w-4xl mx-auto">
            <h4 className="text-3xl font-bold mb-10">Optimized Cell Architecture</h4>
            <div className="relative aspect-video bg-indosol-green-dark rounded-2xl overflow-hidden flex items-center justify-center border border-white/5 shadow-inner">
               <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
               <div className="flex flex-col items-center">
                  <div className="w-64 h-8 bg-indosol-orange rounded-full blur-md opacity-20 absolute top-1/2 -translate-y-1/2"></div>
                  <Cpu size={120} className="text-indosol-orange/80 animate-pulse relative z-10" />
                  <p className="mt-8 text-gray-400 font-mono text-sm tracking-widest uppercase">G12R N-Type TOPCon Architecture</p>
               </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
                {['Silver Grid', 'Silicon Nitride', 'Tunnel Oxide', 'Poly-Si Layer'].map((layer) => (
                    <div key={layer} className="px-4 py-2 bg-white/10 rounded-lg text-xs font-bold text-gray-300 uppercase tracking-tighter">
                        {layer}
                    </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technology;
