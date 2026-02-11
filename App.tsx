import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { SignatureDishes } from './components/SignatureDishes';
import { Menu } from './components/Menu';
import { Ambience } from './components/Ambience';
import { Reservation } from './components/Reservation';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';

function App() {
  return (
    <main className="bg-obsidian min-h-screen w-full overflow-x-hidden selection:bg-gold selection:text-obsidian">
      {/* Texture Overlay for Grainy Film Look */}
      <div className="fixed inset-0 pointer-events-none bg-noise z-0 mix-blend-overlay"></div>
      
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <SignatureDishes />
        <Menu />
        <Ambience />
        <Reservation />
        <Testimonials />
        <Footer />
      </div>
    </main>
  );
}

export default App;