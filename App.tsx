
import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { PRODUCTS, THEME } from './constants';
import { Product, CartItem } from './types';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

  const handleAddToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col font-lexend">
      <Navbar cartCount={cart.reduce((s, i) => s + i.quantity, 0)} onOpenCart={() => setIsCartOpen(true)} />
      
      <main className="flex-grow">
        <Hero />

        {/* Categories Section */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex overflow-x-auto pb-4 gap-4 no-scrollbar scroll-smooth">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full font-semibold transition-all whitespace-nowrap ${
                    activeCategory === cat 
                    ? 'bg-green-600 text-white shadow-md' 
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <h2 className={`text-3xl font-bold ${THEME.primaryText}`}>
                {activeCategory === 'All' ? 'Shop Our Favorites' : `${activeCategory} Solutions`}
              </h2>
              <p className="text-gray-500 font-medium">Showing {filteredProducts.length} items</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={handleAddToCart} 
                />
              ))}
            </div>
          </div>
        </section>

        {/* Why Us Section */}
        <section className={`${THEME.lightGreen} py-20`}>
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className={`text-4xl font-bold ${THEME.primaryText} mb-12`}>Why Pet Parents Love Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { icon: 'fa-user-md', title: 'Vet Formulated', desc: 'Expertly crafted recipes using premium ingredients your vet would approve.' },
                { icon: 'fa-leaf', title: 'Clean Ingredients', desc: 'No corn, wheat, soy, or artificial flavors. Just pure nutrition.' },
                { icon: 'fa-truck-fast', title: 'Autoship & Save', desc: 'Get 20% off your first subscription order. Never run out of food again.' }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center group">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-green-600 text-2xl mb-6 group-hover:scale-110 transition-transform">
                    <i className={`fas ${item.icon}`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed max-w-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-24 bg-white overflow-hidden relative">
          <div className="max-w-5xl mx-auto px-4 bg-[#1D4D4F] rounded-3xl p-8 md:p-16 text-center text-white relative z-10">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <i className="fas fa-paw text-9xl"></i>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 italic">Join the Pack</h2>
            <p className="text-green-100 text-lg mb-8 max-w-xl mx-auto">
              Get 15% off your first order plus expert tips for a healthy dog delivered to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-grow px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <button className={`${THEME.accent} ${THEME.accentHover} px-8 py-4 rounded-full font-bold transition-all shadow-lg`}>
                Sign Up
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-gray-50 pt-20 pb-10 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <i className="fas fa-paw text-2xl text-green-600"></i>
                <span className={`text-xl font-bold ${THEME.primaryText} tracking-tight`}>PAWSOME</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Dedicated to improving the health and happiness of every dog through superior nutrition and functional ingredients.
              </p>
              <div className="flex gap-4">
                {['facebook', 'instagram', 'tiktok', 'youtube'].map(social => (
                  <a key={social} href="#" className="w-9 h-9 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:text-green-600 transition-colors">
                    <i className={`fab fa-${social}`}></i>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-6">Shop</h4>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li><a href="#" className="hover:text-green-600">All Products</a></li>
                <li><a href="#" className="hover:text-green-600">Best Sellers</a></li>
                <li><a href="#" className="hover:text-green-600">Bundles</a></li>
                <li><a href="#" className="hover:text-green-600">New Arrivals</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-6">Support</h4>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li><a href="#" className="hover:text-green-600">Contact Us</a></li>
                <li><a href="#" className="hover:text-green-600">Shipping Policy</a></li>
                <li><a href="#" className="hover:text-green-600">Returns & Refunds</a></li>
                <li><a href="#" className="hover:text-green-600">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-6">Learn</h4>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li><a href="#" className="hover:text-green-600">Health Quiz</a></li>
                <li><a href="#" className="hover:text-green-600">Our Ingredients</a></li>
                <li><a href="#" className="hover:text-green-600">Vet Advisory Board</a></li>
                <li><a href="#" className="hover:text-green-600">Blog</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
            <p>© 2024 Pawsome Bites Inc. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-green-600">Privacy Policy</a>
              <a href="#" className="hover:text-green-600">Terms of Service</a>
              <a href="#" className="hover:text-green-600">Accessibility</a>
            </div>
          </div>
        </div>
      </footer>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onRemove={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
      />
    </div>
  );
};

export default App;
