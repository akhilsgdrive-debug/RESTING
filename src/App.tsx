import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Manufacturing from './sections/Manufacturing';
import Products from './sections/Products';
import Technology from './sections/Technology';
import WhyChooseUs from './sections/WhyChooseUs';
import Industries from './sections/Industries';
import Sustainability from './sections/Sustainability';
import Contact from './sections/Contact';

function App() {
  return (
    <div className="min-h-screen bg-white text-indosol-green font-sans overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Manufacturing />
        <Products />
        <Technology />
        <WhyChooseUs />
        <Industries />
        <Sustainability />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
