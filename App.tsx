import React, { useState, useEffect } from 'react';
import { Hero, Concept, KeyBlocks, Audience, FooterPricing } from './components/ContentSections';
import { Calendar } from 'lucide-react';

// Sticky Header Component
const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePricingScroll = () => {
    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 border-b transition-all duration-300 ${
      scrolled 
        ? 'bg-neutral-950/80 backdrop-blur-md border-neutral-800 py-3' 
        : 'bg-transparent border-transparent py-6'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex justify-between items-center gap-3">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="w-3 h-3 bg-white" />
          <span className="font-sans font-bold text-white tracking-tight hidden sm:inline">
            УПРАВЛІННЯ.РЕАЛЬНІСТЮ.2
          </span>
          <span className="font-sans font-bold text-white tracking-tight sm:hidden">УР.2</span>
        </div>
        
        <div className="hidden md:flex items-center gap-2 text-sm font-mono text-neutral-400">
           <Calendar className="w-4 h-4" />
           <span>17-18 СІЧНЯ</span>
        </div>
        
        <button
          className="bg-white text-black px-3 sm:px-4 py-2 text-[10px] sm:text-xs font-mono font-bold uppercase whitespace-nowrap hover:bg-neutral-200 transition-colors"
          onClick={handlePricingScroll}
        >
          Приєднатись
        </button>
      </div>
    </header>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-neutral-200 selection:bg-white selection:text-black">
      <Header />
      <main className="flex flex-col">
        <Hero />
        <Concept />
        <KeyBlocks />
        <Audience />
        <FooterPricing />
      </main>
      
      {/* Simple Text Footer */}
      <footer className="py-8 border-t border-neutral-900 text-center">
        <p className="text-neutral-600 text-xs font-mono">
          © 2024 SYSTEM ARCHITECTURE. ALL RIGHTS RESERVED.
        </p>
      </footer>
    </div>
  );
}

export default App;
