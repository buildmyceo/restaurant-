import React from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { HIGHLIGHTS } from '../constants';
import { motion } from 'framer-motion';

export const SignatureDishes: React.FC = () => {
  return (
    <SectionWrapper id="signature" className="bg-charcoal/30">
      <div className="text-center mb-16 space-y-4">
        <h3 className="text-gold uppercase tracking-[0.2em] text-sm">Culinary Masterpieces</h3>
        <h2 className="font-serif text-4xl md:text-5xl text-cream">Signature Selections</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {HIGHLIGHTS.map((dish, idx) => (
          <motion.div 
            key={dish.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2, duration: 0.8 }}
            className="group relative cursor-pointer"
          >
            <div className="aspect-[3/4] overflow-hidden bg-stone-900 relative">
              <img 
                src={dish.image} 
                alt={dish.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500"></div>
              
              {/* Overlay Content */}
              <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-obsidian to-transparent">
                <h3 className="font-serif text-2xl text-cream mb-2 italic border-b border-gold/0 group-hover:border-gold/50 inline-block pb-1 transition-all">
                  {dish.title}
                </h3>
                <p className="text-stone-300 font-light text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 transform translate-y-2 group-hover:translate-y-0">
                  {dish.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};