import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { Category, MenuItem } from '../types';
import ScrollReveal from './ScrollReveal';

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category | 'Tout'>('Tout');

  const categories = ['Tout', ...Object.values(Category)];

  const filteredItems = activeCategory === 'Tout' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Notre Carte <span className="text-orange-500">Gourmande</span>
            </h2>
            <p className="text-stone-400">Découvrez nos spécialités préparées avec passion</p>
          </div>
        </ScrollReveal>

        {/* Category Tabs */}
        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as Category | 'Tout')}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25 scale-105'
                    : 'bg-stone-900 text-stone-400 hover:bg-stone-800 hover:text-white border border-stone-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredItems.map((item: MenuItem, index) => (
            <ScrollReveal key={item.id} delay={index % 4 * 0.1} width="100%">
              <div className="group bg-stone-900 rounded-2xl overflow-hidden shadow-lg border border-stone-800 hover:border-orange-500/50 transition-all duration-300 hover:shadow-orange-900/10 h-full flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {item.popular && (
                    <div className="absolute top-3 left-3 bg-yellow-500 text-stone-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                      Populaire
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900 to-transparent opacity-60"></div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-medium text-orange-400 uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-stone-400 text-sm mb-4 line-clamp-2 flex-grow">
                    {item.description}
                  </p>
                  <button className="w-full mt-auto py-2 rounded-lg bg-stone-800 hover:bg-orange-600 text-white font-medium transition-colors duration-300 text-sm">
                    Commander
                  </button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;