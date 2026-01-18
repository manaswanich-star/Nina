
import React from 'react';
import { THEME } from '../constants';

export const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-[#F1F7F1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center pt-12 pb-16 lg:pt-24 lg:pb-32 gap-12">
          <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
            <h1 className={`text-4xl lg:text-6xl font-extrabold ${THEME.primaryText} leading-tight`}>
              Premium Care for Your <br />
              <span className="text-green-600 italic">Best Friend.</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-lg mx-auto lg:mx-0">
              Discover vet-formulated supplements and functional dog food designed to help your pup live their zestiest life yet. Healthy dog, happy home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className={`${THEME.accent} ${THEME.accentHover} text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg transform transition active:scale-95`}>
                Shop Best Sellers
              </button>
              <button className="border-2 border-green-600 text-green-600 hover:bg-green-50 px-8 py-4 rounded-full font-bold text-lg transition">
                Take the Health Quiz
              </button>
            </div>
          </div>
          <div className="lg:w-1/2 relative">
             <div className="absolute -top-10 -right-10 w-64 h-64 bg-green-200/50 rounded-full blur-3xl animate-pulse"></div>
             <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-green-100/50 rounded-full blur-3xl animate-pulse delay-700"></div>
             <img 
               src="https://picsum.photos/seed/happy-dog/800/600" 
               alt="Happy Dog" 
               className="relative z-10 rounded-3xl shadow-2xl object-cover w-full h-[400px] lg:h-[500px]"
             />
          </div>
        </div>
      </div>
    </div>
  );
};
