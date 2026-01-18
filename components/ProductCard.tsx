
import React from 'react';
import { Product } from '../types';
import { THEME } from '../constants';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col">
      <div className="relative overflow-hidden aspect-square">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-white/90 backdrop-blur-sm text-xs font-bold px-2 py-1 rounded-full text-green-700 shadow-sm border border-green-100">
            {product.category}
          </span>
        </div>
      </div>
      
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <i key={i} className={`fas fa-star text-[10px] ${i < Math.floor(product.rating) ? 'text-orange-400' : 'text-gray-200'}`}></i>
          ))}
          <span className="text-xs text-gray-400 ml-1">({product.reviews})</span>
        </div>
        
        <h3 className={`text-lg font-bold ${THEME.primaryText} mb-2 leading-snug group-hover:text-green-700 transition-colors`}>
          {product.name}
        </h3>
        
        <p className="text-sm text-gray-500 line-clamp-2 mb-4">
          {product.description}
        </p>
        
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-black text-gray-900">${product.price.toFixed(2)}</span>
          <button 
            onClick={() => onAddToCart(product)}
            className={`${THEME.accent} ${THEME.accentHover} text-white w-10 h-10 rounded-full flex items-center justify-center shadow-md transform transition hover:scale-110 active:scale-95`}
            title="Add to cart"
          >
            <i className="fas fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  );
};
