import React from 'react';
import { Facebook } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-white mb-2">Tejas<span className="text-brand-500">Pools</span></h3>
            <p className="text-sm">Keeping Odessa swimming since 2024.</p>
          </div>
          
          <div className="flex gap-6">
            <a href={BUSINESS_INFO.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <Facebook size={24} />
              <span className="sr-only">Facebook</span>
            </a>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Tejas Pool Cleaning Services. All rights reserved.</p>
          <p className="mt-2 text-slate-600">4315 Esmond Dr, Odessa, TX 79762</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;