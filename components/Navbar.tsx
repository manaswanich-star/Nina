
import React from 'react';
import { THEME } from '../constants';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-8">
            <a href="/" className="flex items-center gap-2">
              <i className={`fas fa-paw text-3xl text-green-600`}></i>
              <span className={`text-2xl font-bold ${THEME.primaryText} tracking-tight`}>PAWSOME</span>
            </a>
            <div className="hidden md:flex items-center gap-6">
              <a href="#" className="text-gray-600 hover:text-green-600 font-medium transition-colors">Shop All</a>
              <a href="#" className="text-gray-600 hover:text-green-600 font-medium transition-colors">Best Sellers</a>
              <a href="#" className="text-gray-600 hover:text-green-600 font-medium transition-colors">Quiz</a>
              <a href="#" className="text-gray-600 hover:text-green-600 font-medium transition-colors">About Us</a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-gray-500 hover:text-gray-700 p-2">
              <i className="fas fa-search text-xl"></i>
            </button>
            <button className="text-gray-500 hover:text-gray-700 p-2">
              <i className="fas fa-user text-xl"></i>
            </button>
            <button 
              onClick={onOpenCart}
              className="relative p-2 text-gray-700 hover:text-green-600 transition-colors"
            >
              <i className="fas fa-shopping-basket text-xl"></i>
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-green-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
