import React from 'react';
import { Instagram, Twitter, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-950 pt-24 pb-12 border-t border-stone-900">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <h4 className="font-serif text-2xl text-cream tracking-widest mb-6">
              OBSIDIAN <span className="text-gold">&</span> IVORY
            </h4>
            <p className="text-stone-500 font-light text-sm leading-loose">
              An experience beyond taste. <br/>
              © 2024 All Rights Reserved.
            </p>
          </div>

          {/* Contact */}
          <div className="col-span-1">
            <h5 className="text-gold text-xs uppercase tracking-widest mb-6">Contact</h5>
            <p className="text-stone-400 font-light text-sm leading-loose">
              1280 Fifth Avenue<br/>
              New York, NY 10029<br/>
              <br/>
              +1 (212) 555-0199<br/>
              concierge@obsidianivory.com
            </p>
          </div>

          {/* Hours */}
          <div className="col-span-1">
            <h5 className="text-gold text-xs uppercase tracking-widest mb-6">Hours</h5>
            <p className="text-stone-400 font-light text-sm leading-loose">
              <span className="block text-cream mb-1">Dinner</span>
              Tue - Sun: 17:30 - 23:00
              <br/><br/>
              <span className="block text-cream mb-1">Private Events</span>
              Mon: By Appointment
            </p>
          </div>

          {/* Social */}
          <div className="col-span-1">
             <h5 className="text-gold text-xs uppercase tracking-widest mb-6">Follow Us</h5>
             <div className="flex gap-6 text-stone-400">
                <a href="#" className="hover:text-gold transition-colors"><Instagram size={20}/></a>
                <a href="#" className="hover:text-gold transition-colors"><Twitter size={20}/></a>
                <a href="#" className="hover:text-gold transition-colors"><Facebook size={20}/></a>
             </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="w-full h-48 bg-stone-900 grayscale opacity-50 hover:opacity-100 transition-opacity duration-500 overflow-hidden relative">
           <img src="https://picsum.photos/1200/400?grayscale" className="w-full h-full object-cover" alt="Map Location" />
           <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
             <span className="bg-obsidian px-4 py-2 border border-gold text-gold text-xs uppercase tracking-widest">View on Google Maps</span>
           </div>
        </div>
      </div>
    </footer>
  );
};