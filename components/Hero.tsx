import React from 'react';
import { ChevronDown, Flame, ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Enhanced Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2574&auto=format&fit=crop" 
          alt="Ambiance Zo Resto" 
          className="w-full h-full object-cover scale-105 animate-float opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/80 to-stone-950/30"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-transparent to-stone-950/90"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal direction="down">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 font-medium mb-8 backdrop-blur-md hover:bg-orange-500/20 transition-colors cursor-default">
            <Flame size={18} className="text-orange-500 animate-pulse" />
            <span className="tracking-wide text-sm uppercase">Le meilleur fast food à Djerba</span>
          </div>
        </ScrollReveal>
        
        <ScrollReveal delay={0.2}>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-white mb-8 tracking-tight leading-none">
            Zo <span className="text-transparent bg-clip-text bg-gradient-to-br from-orange-400 via-orange-500 to-amber-600">Resto</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <p className="text-xl md:text-2xl text-stone-300 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
            Une fusion audacieuse entre le <span className="text-white font-medium border-b border-orange-500/50">Makloub</span> authentique et la cuisine moderne. 
            <br className="hidden md:block" />
            Vivez l'expérience culinaire ultime à Djerba.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.6}>
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <a 
              href="#menu" 
              className="group px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-500 text-white rounded-full font-bold text-lg transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(249,115,22,0.5)] w-full sm:w-auto flex items-center justify-center gap-2"
            >
              Voir le Menu
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-white rounded-full font-medium text-lg transition-all w-full sm:w-auto backdrop-blur-md"
            >
              Nous Trouver
            </a>
          </div>
        </ScrollReveal>
      </div>

      <a 
        href="#features"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-stone-500 hover:text-orange-500 transition-colors duration-300 animate-bounce cursor-pointer p-2"
      >
        <ChevronDown size={40} strokeWidth={1.5} />
      </a>
    </section>
  );
};

export default Hero;