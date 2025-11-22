import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Facebook } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Services', id: 'services' },
    { name: 'Products', id: 'products' },
    { name: 'Reviews', id: 'reviews' },
    { name: 'Contact', id: 'contact' },
  ];

  // Dynamic styles based on scroll position
  const navBgClass = scrolled ? 'bg-white/95 backdrop-blur-sm shadow-md py-2' : 'bg-transparent py-4';
  const textColorClass = scrolled ? 'text-slate-700' : 'text-white';
  const hoverColorClass = scrolled ? 'hover:text-brand-600' : 'hover:text-brand-200';
  const logoTextClass = scrolled ? 'text-brand-700' : 'text-white';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${navBgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <a 
              href="#" 
              onClick={scrollToTop}
              className={`font-bold text-2xl tracking-tight transition-colors ${logoTextClass}`}
            >
              Tejas<span className="text-brand-500">Pools</span>
            </a>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className={`${textColorClass} ${hoverColorClass} font-medium transition-colors`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href={BUSINESS_INFO.facebookUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`${scrolled ? 'text-blue-600' : 'text-white'} hover:opacity-80 transition-opacity`}
            >
              <Facebook size={24} />
            </a>
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="bg-brand-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/30 flex items-center gap-2"
            >
              <Phone size={18} />
              Call Now
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${textColorClass} hover:text-brand-500 focus:outline-none transition-colors`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-slate-100 h-screen sm:h-auto">
          <div className="px-4 pt-2 pb-6 space-y-2 bg-white">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className="block px-3 py-4 text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-slate-50 rounded-md border-b border-slate-50"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-4">
               <a 
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer" 
                className="flex items-center gap-2 text-blue-600 font-medium px-3 py-2 hover:bg-blue-50 rounded-md"
              >
                <Facebook size={20} /> Visit us on Facebook
              </a>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="block text-center w-full bg-brand-600 text-white px-3 py-4 rounded-lg font-bold text-lg shadow-md"
              >
                Call {BUSINESS_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;