import React from 'react';
import { OFFERS } from '../constants';
import { Tag, Sparkles } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const Offers: React.FC = () => {
  return (
    <section id="offers" className="py-20 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-900 via-stone-900 to-stone-950"></div>
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col items-center text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-yellow-500 text-stone-950 font-bold px-4 py-1 rounded-full text-sm uppercase tracking-wider mb-4 animate-pulse">
              <Sparkles size={16} />
              <span>Exclusivité</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
              Offres Spéciales <span className="text-yellow-400 italic">BinYdik</span>
            </h2>
            <p className="text-stone-300 max-w-2xl text-lg">
              Profitez de réductions exceptionnelles sur vos commandes. Plus vous mangez, plus vous économisez !
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {OFFERS.map((offer, idx) => (
            <ScrollReveal key={offer.id} delay={idx * 0.2} direction={idx % 2 === 0 ? "right" : "left"}>
              <div className="relative group overflow-hidden bg-stone-950/40 backdrop-blur-sm border border-yellow-500/30 rounded-3xl p-8 hover:border-yellow-500 transition-all duration-300">
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-yellow-500/10 rounded-full blur-3xl group-hover:bg-yellow-500/20 transition-all"></div>
                
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-5xl md:text-7xl font-bold text-yellow-500 mb-2 font-serif">
                      -{offer.discount}
                    </div>
                    <div className="text-stone-400 font-medium uppercase tracking-wide text-sm mb-4">
                      {offer.codeName}
                    </div>
                  </div>
                  <div className="bg-yellow-500/20 p-3 rounded-full text-yellow-500">
                    <Tag size={32} />
                  </div>
                </div>
                
                <div className="border-t border-stone-800 my-4"></div>
                
                <p className="text-xl text-white font-medium">
                  {offer.condition}
                </p>
                <p className="text-sm text-stone-500 mt-2">
                  *Valable sur place et à emporter
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Offers;