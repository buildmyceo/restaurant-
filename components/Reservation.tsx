import React, { useState } from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { Button } from './ui/Button';
import { Calendar, Clock, User, MessageSquare, Mail, Phone, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Reservation: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dining' | 'events'>('dining');
  const [guestCount, setGuestCount] = useState(2);

  return (
    <SectionWrapper id="reserve" className="bg-obsidian">
      <div className="border border-gold/30 p-8 md:p-16 max-w-5xl mx-auto relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-32 h-32 border-l border-t border-gold/20"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 border-r border-b border-gold/20"></div>

        <div className="text-center mb-12">
          <h3 className="text-gold uppercase tracking-[0.2em] text-sm mb-4">
            {activeTab === 'dining' ? 'Reservations' : 'Private Events'}
          </h3>
          <h2 className="font-serif text-4xl md:text-5xl text-cream transition-all duration-500">
            {activeTab === 'dining' ? 'Secure Your Table' : 'Curate Your Experience'}
          </h2>
          
          {/* Tabs */}
          <div className="flex justify-center gap-8 mt-10 border-b border-stone-800 pb-1 w-fit mx-auto">
             <button 
                onClick={() => setActiveTab('dining')}
                className={`pb-2 text-xs uppercase tracking-widest transition-all duration-300 relative ${activeTab === 'dining' ? 'text-gold' : 'text-stone-500 hover:text-stone-300'}`}
             >
                Dining Room
                {activeTab === 'dining' && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-[1px] bg-gold" />}
             </button>
             <button 
                onClick={() => setActiveTab('events')}
                className={`pb-2 text-xs uppercase tracking-widest transition-all duration-300 relative ${activeTab === 'events' ? 'text-gold' : 'text-stone-500 hover:text-stone-300'}`}
             >
                Private & Corporate
                {activeTab === 'events' && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-[1px] bg-gold" />}
             </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
            {activeTab === 'dining' ? (
                <motion.form 
                    key="dining"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-8" 
                    onSubmit={(e) => e.preventDefault()}
                >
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
                            type="button"
                            >-</button>
                            <span className="text-cream flex-1 text-center font-serif text-xl">{guestCount}</span>
                            <button 
                            onClick={() => setGuestCount(Math.min(10, guestCount + 1))}
                            className="text-stone-500 hover:text-gold"
                            type="button"
                            >+</button>
                        </div>
                        </div>
                    </div>

                    <div className="space-y-2 pt-4">
                        <label className="text-xs uppercase tracking-widest text-gold flex items-center gap-2">
                            <MessageSquare size={14} /> Special Requests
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
                </motion.form>
            ) : (
                <motion.form 
                    key="events"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-8"
                    onSubmit={(e) => e.preventDefault()}
                >
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Name */}
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-gold flex items-center gap-2">
                                <User size={14} /> Name / Organization
                            </label>
                            <input type="text" className="w-full bg-transparent border-b border-stone-700 text-cream py-3 focus:outline-none focus:border-gold transition-colors font-sans" />
                        </div>
                        {/* Email */}
                         <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-gold flex items-center gap-2">
                                <Mail size={14} /> Email
                            </label>
                            <input type="email" className="w-full bg-transparent border-b border-stone-700 text-cream py-3 focus:outline-none focus:border-gold transition-colors font-sans" />
                        </div>
                        {/* Phone */}
                         <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-gold flex items-center gap-2">
                                <Phone size={14} /> Phone
                            </label>
                            <input type="tel" className="w-full bg-transparent border-b border-stone-700 text-cream py-3 focus:outline-none focus:border-gold transition-colors font-sans" />
                        </div>
                        {/* Event Type */}
                         <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-gold flex items-center gap-2">
                                <Users size={14} /> Event Type
                            </label>
                            <select className="w-full bg-transparent border-b border-stone-700 text-cream py-3 focus:outline-none focus:border-gold transition-colors font-sans appearance-none rounded-none">
                                <option className="bg-charcoal">Corporate Dinner</option>
                                <option className="bg-charcoal">Wedding Reception</option>
                                <option className="bg-charcoal">Birthday Celebration</option>
                                <option className="bg-charcoal">Full Buyout</option>
                                <option className="bg-charcoal">Other</option>
                            </select>
                        </div>
                     </div>
                      <div className="space-y-2 pt-4">
                        <label className="text-xs uppercase tracking-widest text-gold flex items-center gap-2">
                            <MessageSquare size={14} /> Event Details
                        </label>
                        <textarea 
                            rows={3}
                            placeholder="Tell us about your event (approx. guests, preferred dates, requirements)..."
                            className="w-full bg-transparent border-b border-stone-700 text-cream py-3 focus:outline-none focus:border-gold transition-colors font-sans resize-none placeholder-stone-700"
                        ></textarea>
                    </div>
                     <div className="flex justify-center pt-8">
                        <Button variant="outline" className="w-full md:w-auto min-w-[200px]">
                        Inquire Now
                        </Button>
                    </div>
                </motion.form>
            )}
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
};