import React from 'react';
import { Star } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://leisurepoolscanada.ca/wp-content/uploads/2023/09/060923-DesignTrends-Hero.webp" 
          alt="Crystal clear pool water" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-slate-900/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <div className="max-w-2xl text-white space-y-6">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md w-fit px-4 py-1.5 rounded-full border border-white/20">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <span className="text-sm font-medium">{BUSINESS_INFO.reviewCount} Happy Customers</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
            Odessa's Premier <br/>
            <span className="text-brand-400">Pool Care Experts</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-200 max-w-lg">
            Reliable cleaning, chemical balancing, and maintenance services. We keep your pool sparkling clean so you can just dive in.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a 
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="px-8 py-4 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-lg transition-all shadow-lg shadow-brand-500/25 text-center cursor-pointer"
            >
              Get a Free Quote
            </a>
            <a 
              href="#services"
              onClick={(e) => scrollToSection(e, 'services')}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg backdrop-blur-sm border border-white/30 transition-all text-center cursor-pointer"
            >
              Our Services
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;