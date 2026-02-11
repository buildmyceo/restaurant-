import React from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <SectionWrapper id="testimonials" className="bg-charcoal">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {TESTIMONIALS.map((review) => (
          <div key={review.id} className="text-center px-4 flex flex-col items-center">
            <Quote size={24} className="text-gold mb-6 opacity-50" />
            <p className="font-serif text-xl md:text-2xl text-cream/90 italic mb-8 leading-relaxed">
              "{review.quote}"
            </p>
            <div className="mt-auto">
              <p className="text-xs uppercase tracking-[0.2em] text-gold">{review.author}</p>
              <p className="text-xs text-stone-500 mt-2 font-light">{review.role}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};