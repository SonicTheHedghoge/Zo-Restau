import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { NAV_LINKS, PHONE_NUMBER } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-stone-950/80 backdrop-blur-md border-b border-stone-800 py-3 shadow-xl' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <span className="text-3xl font-serif font-bold bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">
              Zo Resto
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-stone-300 hover:text-orange-500 transition-colors text-sm font-medium tracking-wide uppercase"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`}
              className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-transform hover:scale-105 shadow-lg shadow-orange-900/20 flex items-center gap-2"
            >
              <Phone size={16} />
              <span>{PHONE_NUMBER}</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-stone-300 hover:text-white p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`md:hidden absolute w-full bg-stone-900 border-b border-stone-800 transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-base font-medium text-stone-300 hover:text-white hover:bg-stone-800 rounded-md"
            >
              {link.name}
            </a>
          ))}
          <div className="mt-4 flex flex-col gap-3">
            <a 
              href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`}
              className="flex items-center justify-center gap-2 bg-stone-800 text-orange-500 py-3 rounded-lg font-bold"
            >
              <Phone size={18} /> {PHONE_NUMBER}
            </a>
            <a 
               href="#contact"
               onClick={() => setIsOpen(false)}
               className="flex items-center justify-center gap-2 border border-stone-700 text-stone-400 py-3 rounded-lg"
            >
               <MapPin size={18} /> Djerba, Tunisie
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;