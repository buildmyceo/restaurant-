import React, { useState } from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { Button } from './ui/Button';
import { Calendar, Clock, User, MessageSquare } from 'lucide-react';

export const Reservation: React.FC = () => {
  const [guestCount, setGuestCount] = useState(2);

  return (
    <SectionWrapper id="reserve" className="bg-obsidian">
      <div className="border border-gold/30 p-8 md:p-16 max-w-5xl mx-auto relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-32 h-32 border-l border-t border-gold/20"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 border-r border-b border-gold/20"></div>

        <div className="text-center mb-12">
          <h3 className="text-gold uppercase tracking-[0.2em] text-sm mb-4">Reservations</h3>
          <h2 className="font-serif text-4xl md:text-5xl text-cream">Secure Your Table</h2>
          <p className="mt-4 text-stone-500 font-light">Reservations open 30 days in advance.</p>
        </div>

        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Date */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-gold flex items-center gap-2">
                <Calendar size={14} /> Date
              </label>
              <input 
                type="date" 
                className="w-full bg-transparent border-b border-stone-700 text-cream py-3 focus:outline-none focus:border-gold transition-colors font-sans"
              />
            </div>

            {/* Time */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-gold flex items-center gap-2">
                <Clock size={14} /> Time
              </label>
              <select className="w-full bg-transparent border-b border-stone-700 text-cream py-3 focus:outline-none focus:border-gold transition-colors font-sans appearance-none rounded-none">
                <option className="bg-charcoal">18:00</option>
                <option className="bg-charcoal">19:00</option>
                <option className="bg-charcoal">20:00</option>
                <option className="bg-charcoal">21:00</option>
              </select>
            </div>

            {/* Guests */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-gold flex items-center gap-2">
                <User size={14} /> Guests
              </label>
              <div className="flex items-center gap-4 py-2 border-b border-stone-700">
                <button 
                  onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
                  className="text-stone-500 hover:text-gold"
                >-</button>
                <span className="text-cream flex-1 text-center font-serif text-xl">{guestCount}</span>
                <button 
                   onClick={() => setGuestCount(Math.min(10, guestCount + 1))}
                   className="text-stone-500 hover:text-gold"
                >+</button>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-4">
             <label className="text-xs uppercase tracking-widest text-gold flex items-center gap-2">
                <MessageSquare size={14} /> Special Requests / Dietary Restrictions
              </label>
             <textarea 
                rows={2}
                placeholder="Allergies, celebrations..."
                className="w-full bg-transparent border-b border-stone-700 text-cream py-3 focus:outline-none focus:border-gold transition-colors font-sans resize-none placeholder-stone-700"
             ></textarea>
          </div>

          <div className="flex justify-center pt-8">
            <Button variant="outline" className="w-full md:w-auto min-w-[200px]">
              Confirm Booking
            </Button>
          </div>
        </form>
      </div>
    </SectionWrapper>
  );
};