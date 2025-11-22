import React from 'react';
import { ShoppingBag, CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '../constants';

const Products: React.FC = () => {
  return (
    <section id="products" className="py-20 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="mb-12 lg:mb-0">
             <h2 className="text-base text-brand-600 font-semibold tracking-wide uppercase">Pool Supplies</h2>
            <h3 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Quality Chemicals & Equipment
            </h3>
            <p className="mt-4 text-lg text-slate-600 mb-8">
              We stock everything you need to maintain your own pool between visits. Visit our shop in Odessa for professional-grade supplies.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PRODUCTS.map((product) => (
                <div key={product} className="flex items-center space-x-3">
                  <CheckCircle2 className="text-green-500 flex-shrink-0" size={20} />
                  <span className="text-slate-700 font-medium">{product}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-white rounded-xl shadow-sm border border-slate-100">
               <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                    <ShoppingBag size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Visit Our Store</h4>
                    <p className="text-slate-600 mt-1">
                      Come see us at 4315 Esmond Dr to pick up your supplies. Expert advice included with every purchase!
                    </p>
                  </div>
               </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute top-0 left-0 -translate-x-12 -translate-y-12 w-64 h-64 bg-brand-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute bottom-0 right-0 translate-x-12 translate-y-12 w-64 h-64 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://cdn.prod.website-files.com/644935e077257b8129a025e8/645292112743015d41d10ada_swimming-pool-chemicals.jpg"
                alt="Pool Chemicals and Supplies" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;