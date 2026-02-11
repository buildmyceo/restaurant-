import React, { useState } from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { MENU_DATA } from '../constants';
import { AnimatePresence, motion } from 'framer-motion';

export const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <SectionWrapper id="menu">
      <div className="flex flex-col items-center">
        <h3 className="text-gold uppercase tracking-[0.2em] text-sm mb-4">The Carte</h3>
        <h2 className="font-serif text-4xl md:text-5xl text-cream mb-12">Seasonal Tasting</h2>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-8 mb-16 border-b border-stone-800 pb-4">
          {MENU_DATA.map((category, index) => (
            <button
              key={category.title}
              onClick={() => setActiveCategory(index)}
              className={`text-sm uppercase tracking-[0.2em] pb-4 transition-all duration-300 relative ${
                activeCategory === index ? 'text-gold' : 'text-stone-500 hover:text-stone-300'
              }`}
            >
              {category.title}
              {activeCategory === index && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 w-full h-[1px] bg-gold"
                />
              )}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="w-full max-w-3xl min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-12"
            >
              {MENU_DATA[activeCategory].items.map((item) => (
                <div key={item.id} className="group flex justify-between items-baseline w-full cursor-default">
                  <div className="flex-1 pr-8">
                    <h4 className="font-serif text-2xl text-cream transition-all duration-500 ease-out group-hover:text-gold group-hover:scale-[1.02] origin-left w-fit relative">
                      {item.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-500 ease-out group-hover:w-full"></span>
                    </h4>
                    <p className="font-sans text-stone-400 font-light text-sm mt-1 transition-colors duration-300 group-hover:text-stone-300">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-baseline gap-4 min-w-[80px] justify-end">
                     {/* Dotted line leader */}
                    <div className="hidden md:block h-[1px] flex-grow bg-stone-800 w-24 transition-colors duration-500 group-hover:bg-stone-700"></div>
                    <span className="font-serif text-xl text-gold">{item.price}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="mt-16 text-center">
           <a href="#" className="text-xs uppercase tracking-widest text-stone-500 hover:text-gold transition-colors border-b border-stone-800 pb-1">Download Full Wine List</a>
        </div>
      </div>
    </SectionWrapper>
  );
};