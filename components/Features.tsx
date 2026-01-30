import React from 'react';
import { FEATURES } from '../constants';
import ScrollReveal from './ScrollReveal';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-stone-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">
              Pourquoi choisir <span className="text-orange-500">Zo Resto</span> ?
            </h2>
            <div className="h-1 w-24 bg-orange-500 mx-auto rounded-full"></div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, index) => (
            <ScrollReveal key={feature.id} delay={index * 0.1} direction="up">
              <div className="group p-8 rounded-2xl bg-stone-800/50 border border-stone-700 hover:border-orange-500/50 hover:bg-stone-800 transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 bg-stone-900 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-stone-700 group-hover:border-orange-500/30">
                  <feature.icon className="text-orange-500" size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-stone-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;