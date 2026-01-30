import React from 'react';
import { ChevronDown, Flame } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/restaurant_dark/1920/1080" 
          alt="Ambiance Zo Resto" 
          className="w-full h-full object-cover scale-110 animate-float"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 via-stone-950/50 to-stone-950"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal direction="down">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 font-medium mb-6 backdrop-blur-sm">
            <Flame size={16} className="text-orange-500 animate-pulse" />
            <span>Le meilleur fast food à Djerba</span>
          </div>
        </ScrollReveal>
        
        <ScrollReveal delay={0.2}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 text-outline">
            Zo <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">Resto</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <p className="text-xl md:text-2xl text-stone-300 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Plongez dans un univers de saveurs. Du <span className="text-orange-400 font-medium">Makloub</span> authentique aux <span className="text-orange-400 font-medium">Fruits de mer</span> les plus frais.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.6}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="#menu" 
              className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-bold text-lg transition-all hover:scale-105 shadow-xl shadow-orange-900/30 w-full sm:w-auto"
            >
              Voir le Menu
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 bg-transparent border border-white/20 hover:bg-white/10 text-white rounded-full font-medium text-lg transition-all backdrop-blur-sm w-full sm:w-auto"
            >
              Nous Trouver
            </a>
          </div>
        </ScrollReveal>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce text-stone-500">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;