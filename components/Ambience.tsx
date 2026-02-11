import React from 'react';
import { SectionWrapper } from './ui/SectionWrapper';

export const Ambience: React.FC = () => {
  return (
    <SectionWrapper id="ambience" noPadding>
      <div className="grid grid-cols-1 md:grid-cols-2 h-auto md:h-[800px]">
        <div className="relative h-[500px] md:h-full bg-stone-900 overflow-hidden">
          <img 
            src="https://picsum.photos/1000/1000?random=20" 
            alt="Interior" 
            className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-[2s]"
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        
        <div className="flex flex-col justify-center px-8 md:px-24 py-24 bg-charcoal">
          <h3 className="text-gold uppercase tracking-[0.2em] text-sm mb-6">The Space</h3>
          <h2 className="font-serif text-4xl md:text-5xl text-cream mb-8">Intimate. <br/> Dramatic. <br/> Timeless.</h2>
          <p className="font-sans text-stone-400 font-light text-lg leading-relaxed mb-8">
            Designed by award-winning architects, our dining room is a study in contrast. 
            Velvet booths, brutalist concrete, and warm ambient lighting create a sanctuary 
            isolated from the city's noise.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-4">
             <div className="h-40 bg-stone-800 overflow-hidden">
                <img src="https://picsum.photos/400/400?random=21" className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity" alt="Detail 1"/>
             </div>
             <div className="h-40 bg-stone-800 overflow-hidden">
                <img src="https://picsum.photos/400/400?random=22" className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity" alt="Detail 2"/>
             </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};