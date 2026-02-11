import React from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { Button } from './ui/Button';

export const About: React.FC = () => {
  return (
    <SectionWrapper id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Text Content */}
        <div className="space-y-8 order-2 lg:order-1">
          <div className="space-y-2">
            <h3 className="text-gold uppercase tracking-[0.2em] text-sm">The Philosophy</h3>
            <h2 className="font-serif text-4xl md:text-6xl text-cream">Symphony of <br/> Shadow & Light</h2>
          </div>
          
          <p className="font-sans text-stone-400 font-light leading-relaxed text-lg">
            At Obsidian & Ivory, we believe that dining is an immersive art form. 
            Executive Chef Antoine Devereaux curates a menu that balances the raw, 
            primal essence of nature with the refined precision of modern gastronomy.
          </p>
          
          <p className="font-sans text-stone-400 font-light leading-relaxed text-lg">
            Our ingredients are sourced from exclusive micro-producers, ensuring that every 
            plate tells a story of origin, season, and meticulous craftsmanship.
          </p>

          <div className="pt-4">
            <img 
              src="https://picsum.photos/100/50?grayscale" 
              alt="Chef Signature" 
              className="opacity-60 invert" 
              style={{ filter: "brightness(0) invert(1) sepia(1) hue-rotate(5deg) saturate(3)" }}
            />
            <p className="mt-2 text-sm text-gold tracking-widest uppercase">Executive Chef Antoine Devereaux</p>
          </div>
        </div>

        {/* Image Content */}
        <div className="relative order-1 lg:order-2 group">
           <div className="absolute -inset-4 border border-gold/20 z-0 translate-x-4 translate-y-4 transition-transform duration-700 group-hover:translate-x-2 group-hover:translate-y-2"></div>
           <div className="relative z-10 overflow-hidden h-[600px] w-full bg-stone-900">
             <img 
              src="https://picsum.photos/800/1000?random=10" 
              alt="Chef Plating" 
              className="w-full h-full object-cover opacity-90 transition-transform duration-1000 group-hover:scale-105"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent"></div>
           </div>
        </div>
      </div>
    </SectionWrapper>
  );
};