import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled || isMenuOpen ? 'bg-white/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo Moderno */}
        <div className="flex items-center gap-2 z-50">
          <a href="#" className={`text-2xl font-heading font-extrabold tracking-tighter ${scrolled || isMenuOpen ? 'text-brand-black' : 'text-brand-black md:text-white'}`}>
            ELEGANCIA<span className="text-brand-accent">.</span>
          </a>
        </div>

        {/* Desktop Nav - Minimalista */}
        <nav className={`hidden md:flex gap-10 text-sm font-heading font-medium tracking-wide ${scrolled ? 'text-brand-dark' : 'text-white'}`}>
          <a href="#" className="hover:text-brand-accent transition-colors relative group">
            INICIO
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-accent transition-all group-hover:w-full"></span>
          </a>
          <a href="#collection" className="hover:text-brand-accent transition-colors relative group">
            COLECCIÓN
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-accent transition-all group-hover:w-full"></span>
          </a>
          <a href="#about" className="hover:text-brand-accent transition-colors relative group">
            STUDIO
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-accent transition-all group-hover:w-full"></span>
          </a>
        </nav>

        {/* Actions */}
        <div className={`flex items-center gap-5 ${scrolled || isMenuOpen ? 'text-brand-black' : 'text-brand-black md:text-white'}`}>
          <button className="hover:opacity-70 transition-opacity hidden md:block">
            <Search size={22} strokeWidth={1.5} />
          </button>
          <button className="relative hover:opacity-70 transition-opacity">
            <ShoppingBag size={22} strokeWidth={1.5} />
            <span className="absolute -top-1 -right-1 bg-brand-accent text-white text-[9px] font-bold px-1 py-0.5 rounded-full">0</span>
          </button>
          
          <button 
            className="md:hidden z-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Full Screen Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-white z-40 flex flex-col justify-center items-center animate-slide-up">
          <div className="flex flex-col gap-8 text-center font-heading text-3xl font-bold text-brand-black">
            <a href="#" onClick={() => setIsMenuOpen(false)}>INICIO</a>
            <a href="#collection" onClick={() => setIsMenuOpen(false)}>COLECCIÓN</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>STUDIO</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>CONTACTO</a>
          </div>
        </div>
      )}
    </header>
  );
};