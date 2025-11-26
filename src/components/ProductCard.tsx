import React from 'react';
import { Product } from '../types';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group relative cursor-pointer">
      {/* Image Container - Taller Aspect Ratio */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-gray-100 mb-4">
        <img 
          src={product.image} 
          alt={product.name} 
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Quick Add Button (appears on hover) */}
        <button className="absolute bottom-4 right-4 bg-white/90 backdrop-blur text-brand-black p-3 rounded-full shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-brand-black hover:text-white">
          <Plus size={20} />
        </button>

        {/* Tag Overlay */}
        <div className="absolute top-4 left-4">
          <span className="bg-brand-black/5 backdrop-blur-md text-brand-black text-[10px] font-bold px-3 py-1 rounded-full border border-white/20 uppercase tracking-wider">
            {product.category}
          </span>
        </div>
      </div>

      {/* Minimal Content */}
      <div className="space-y-1">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-heading font-bold text-brand-black group-hover:text-brand-accent transition-colors leading-tight max-w-[80%]">
            {product.name}
          </h3>
          <p className="text-lg font-body font-semibold text-brand-black">
            S/ {product.price.toFixed(0)}
          </p>
        </div>
        <p className="text-sm text-gray-500 font-body line-clamp-1">
          {product.tags.join(' • ')}
        </p>
      </div>
    </div>
  );
};