import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-indosol-green text-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-indosol-orange font-bold tracking-widest text-sm mb-4 uppercase">Contact Us</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8">Ready to Start Your Journey?</h3>
            <p className="text-gray-400 text-lg mb-12">
              Whether you're interested in our products, partnerships, or joining our team, we'd love to hear from you.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="bg-white/10 p-4 rounded-2xl text-indosol-orange">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Corporate Office</h4>
                  <p className="text-gray-400">Aurobindo Galaxy Towers, 16th Floor, Rayadurgam, Hyderabad, Telangana - 500081</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="bg-white/10 p-4 rounded-2xl text-indosol-orange">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Phone</h4>
                  <p className="text-gray-400">+91 91547 13338</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="bg-white/10 p-4 rounded-2xl text-indosol-orange">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Email</h4>
                  <p className="text-gray-400">contact@indosolsolar.com</p>
                  <p className="text-gray-400 text-sm">Sales: sales@indosolsolar.com</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 p-10 rounded-3xl"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-300">First Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indosol-orange transition-colors" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-300">Last Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indosol-orange transition-colors" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-300">Email Address</label>
                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indosol-orange transition-colors" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-300">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indosol-orange transition-colors appearance-none">
                  <option className="bg-indosol-green">Product Inquiry</option>
                  <option className="bg-indosol-green">Partnership</option>
                  <option className="bg-indosol-green">Careers</option>
                  <option className="bg-indosol-green">Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-300">Message</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indosol-orange transition-colors" placeholder="Tell us more about your inquiry..."></textarea>
              </div>
              <button className="w-full bg-indosol-orange hover:bg-indosol-orange-dark text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all">
                Send Message <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
