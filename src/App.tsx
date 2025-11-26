import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { Chatbot } from './components/Chatbot';
import { PRODUCTS } from './constants';
import { ProductCategory } from './types';
import { ArrowUpRight } from 'lucide-react';

function App() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'ALL'>('ALL');

  const filteredProducts = activeCategory === 'ALL' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-white font-body text-brand-black selection:bg-brand-black selection:text-white">
      <Header />
      
      <main>
        <Hero />
        
        {/* Modern Ticker / Values Strip */}
        <div className="bg-brand-black text-white py-6 overflow-hidden border-b border-gray-800">
          <div className="container mx-auto px-6 flex justify-between items-center text-xs md:text-sm font-heading font-bold tracking-widest uppercase">
            <span>Envío Global</span>
            <span className="hidden md:inline text-gray-600">•</span>
            <span>Sastrería Italiana</span>
            <span className="hidden md:inline text-gray-600">•</span>
            <span>Diseño Exclusivo</span>
          </div>
        </div>

        {/* Collection Section */}
        <section id="collection" className="container mx-auto px-6 py-24">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <span className="text-brand-accent font-bold tracking-widest text-xs uppercase mb-2 block">Catálogo 2024</span>
              <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-brand-black">
                Nuestra Colección
              </h2>
            </div>
            
            {/* Minimalist Filters */}
            <div className="flex flex-wrap gap-3">
              <button 
                onClick={() => setActiveCategory('ALL')}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all border ${activeCategory === 'ALL' ? 'bg-brand-black text-white border-brand-black' : 'bg-white text-gray-500 border-gray-200 hover:border-brand-black hover:text-brand-black'}`}
              >
                Todo
              </button>
              <button 
                onClick={() => setActiveCategory(ProductCategory.SUIT)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all border ${activeCategory === ProductCategory.SUIT ? 'bg-brand-black text-white border-brand-black' : 'bg-white text-gray-500 border-gray-200 hover:border-brand-black hover:text-brand-black'}`}
              >
                Ternos
              </button>
              <button 
                onClick={() => setActiveCategory(ProductCategory.DRESS)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all border ${activeCategory === ProductCategory.DRESS ? 'bg-brand-black text-white border-brand-black' : 'bg-white text-gray-500 border-gray-200 hover:border-brand-black hover:text-brand-black'}`}
              >
                Vestidos
              </button>
            </div>
          </div>

          {/* Grid Moderno */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Editorial Section - Modern Layout */}
        <section id="about" className="py-24 bg-brand-gray">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div className="relative order-2 md:order-1">
                 <div className="absolute -top-4 -left-4 w-full h-full border-2 border-brand-black rounded-3xl hidden md:block"></div>
                 <img 
                  src="https://images.unsplash.com/photo-1593030761757-71bd90dbe3a4?q=80&w=1500&auto=format&fit=crop" 
                  alt="Atelier" 
                  className="rounded-2xl shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              
              <div className="order-1 md:order-2">
                <h2 className="text-4xl font-heading font-extrabold mb-6 leading-tight">
                  El Arte de la <br/> <span className="text-brand-accent">Sastrería Moderna.</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed font-light">
                  No vendemos ropa; diseñamos confianza. En <span className="font-bold text-brand-black">Elegancia</span>, fusionamos la precisión técnica italiana con siluetas contemporáneas para crear piezas que trascienden el tiempo.
                </p>
                <div className="flex gap-8 border-t border-gray-300 pt-8 mt-8">
                  <div>
                    <h4 className="text-3xl font-heading font-bold text-brand-black">25+</h4>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Años de experiencia</p>
                  </div>
                  <div>
                    <h4 className="text-3xl font-heading font-bold text-brand-black">100%</h4>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Materiales Premium</p>
                  </div>
                </div>
                
                <button className="mt-10 group flex items-center gap-2 font-heading font-bold border-b-2 border-brand-black pb-1 hover:text-brand-accent hover:border-brand-accent transition-colors">
                  LEER MANIFIESTO
                  <ArrowUpRight size={18} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-brand-black text-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <h2 className="text-2xl font-heading font-extrabold mb-6 tracking-tighter">ELEGANCIA.</h2>
              <p className="text-gray-400 max-w-sm font-light">
                Redefiniendo el estándar de lujo accesible en Lima. Moda ética, materiales sostenibles y diseño sin atemporal.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-wider">Explorar</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Colección Nueva</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Ternos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Vestidos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Gift Cards</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-wider">Social</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors">TikTok</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pinterest</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
            <p>© 2024 Elegancia Eterna. Lima, Perú.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#">Privacidad</a>
              <a href="#">Términos</a>
            </div>
          </div>
        </div>
      </footer>

      <Chatbot />
    </div>
  );
}

export default App;