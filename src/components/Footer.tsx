import React from 'react';
import { Linkedin, Facebook, Twitter, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-50 pt-24 pb-12">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-indosol-orange rounded flex items-center justify-center font-bold text-white">I</div>
              <span className="font-bold text-xl tracking-tighter text-indosol-green">
                INDOSOL <span className="text-indosol-orange">SOLAR</span>
              </span>
            </div>
            <p className="text-gray-500 mb-8 leading-relaxed">
              India's premier vertically integrated solar PV manufacturing company,
              dedicated to a sustainable, carbon-neutral future.
            </p>
            <div className="flex gap-4">
              {[Linkedin, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="p-3 bg-white border border-gray-100 rounded-xl text-indosol-green hover:bg-indosol-orange hover:text-white transition-all shadow-sm">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-indosol-green mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-4">
              {['About Us', 'Manufacturing', 'Products', 'Technology', 'Sustainability'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-gray-500 hover:text-indosol-orange transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-indosol-green mb-6 text-lg">Our Products</h4>
            <ul className="space-y-4">
              {['Solar Ingots', 'Solar Wafers', 'TOPCon Cells', 'DCR Modules', 'Non-DCR Modules'].map((link) => (
                <li key={link}>
                  <a href="#products" className="text-gray-500 hover:text-indosol-orange transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-indosol-green mb-6 text-lg">Newsletter</h4>
            <p className="text-gray-500 mb-6 text-sm">Subscribe to receive the latest updates on solar innovation.</p>
            <form className="relative">
              <input
                type="email"
                placeholder="email@example.com"
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-indosol-orange transition-colors"
              />
              <button className="absolute right-2 top-2 p-1.5 bg-indosol-green text-white rounded-lg hover:bg-indosol-green-light transition-colors">
                <ArrowUpRight size={18} />
              </button>
            </form>
            <div className="mt-8 flex gap-4 grayscale opacity-50">
               <div className="w-10 h-10 border border-gray-300 rounded flex items-center justify-center text-[8px] font-bold">ISO 9001</div>
               <div className="w-10 h-10 border border-gray-300 rounded flex items-center justify-center text-[8px] font-bold">ISO 14001</div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">© 2026 Indosol Solar. All rights reserved.</p>
          <div className="flex gap-8 text-sm text-gray-500">
            <a href="#" className="hover:text-indosol-orange">Privacy Policy</a>
            <a href="#" className="hover:text-indosol-orange">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
