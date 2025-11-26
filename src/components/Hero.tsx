import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center">
      {/* Background Image - High Fashion Style */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=2000&auto=format&fit=crop")',
          filter: 'brightness(0.7)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
      </div>

      <div className="relative container mx-auto px-6 pt-20 text-white z-10">
        <div className="max-w-3xl animate-slide-up">
          <div className="flex items-center gap-4 mb-6">
            <span className="h-[1px] w-12 bg-white/60"></span>
            <span className="text-sm font-body tracking-[0.3em] uppercase text-gray-200">Nueva Temporada 2024</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-heading font-extrabold leading-[0.95] mb-8 tracking-tight">
            ESTILO <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">ABSOLUTO.</span>
          </h1>
          
          <p className="max-w-lg text-lg text-gray-300 mb-10 font-body font-light leading-relaxed">
            Diseño contemporáneo fusionado con sastrería tradicional. Descubre la colección que define el nuevo estándar de etiqueta.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#collection" 
              className="group bg-white text-brand-black px-8 py-4 rounded-full font-heading font-bold tracking-wide transition-all hover:bg-brand-gray flex items-center justify-center gap-2"
            >
              EXPLORAR
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <button className="px-8 py-4 rounded-full font-heading font-bold tracking-wide border border-white/30 hover:bg-white/10 backdrop-blur-sm transition-all text-white">
              VER LOOKBOOK
            </button>
          </div>
        </div>
      </div>

      {/* Floating Elements decoration */}
      <div className="absolute bottom-10 right-10 hidden md:block">
         <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 max-w-xs animate-float">
            <p className="text-xs text-gray-300 uppercase tracking-widest mb-2">Destacado</p>
            <p className="font-heading font-bold text-lg mb-1">Esmoquin Black Tie</p>
            <p className="text-sm text-gray-400">Disponible ahora</p>
         </div>
      </div>
    </div>
  );
};