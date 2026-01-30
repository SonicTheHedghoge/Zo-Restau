import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import MenuSection from './components/Menu';
import Offers from './components/Offers';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-stone-950 font-sans selection:bg-orange-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Offers />
        <MenuSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;