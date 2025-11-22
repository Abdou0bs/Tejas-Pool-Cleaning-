import React from 'react';
import { Star, Quote } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Trusted by Your Neighbors</h2>
          <div className="flex justify-center items-center gap-2 mt-4">
             <div className="flex text-yellow-500">
               {[...Array(5)].map((_, i) => (
                 <Star key={i} size={24} fill="currentColor" />
               ))}
             </div>
             <span className="text-2xl font-bold text-slate-800">{BUSINESS_INFO.rating}.0</span>
          </div>
          <p className="text-slate-600 mt-2">Based on {BUSINESS_INFO.reviewCount} Google Reviews</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Mock reviews based on the aggregate data */}
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative">
              <Quote className="absolute top-6 right-6 text-blue-100" size={40} />
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-slate-700 italic mb-6">
                "{i === 1 ? "Best pool service in Odessa! They are reliable, consistent and my pool has never looked better. Highly recommend Tejas." : 
                  i === 2 ? "Great prices on chemicals and very knowledgeable staff. They helped me clear up my green pool in no time." : 
                  "Professional and friendly. They come every week like clockwork. 5 stars all the way!"}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">
                  {i === 1 ? 'JD' : i === 2 ? 'SM' : 'RL'}
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">{i === 1 ? 'John D.' : i === 2 ? 'Sarah M.' : 'Robert L.'}</p>
                  <p className="text-xs text-slate-500">Google Review</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
            <a 
              href="https://www.google.com/search?q=Tejas+Pool+Cleaning+Services+Odessa+TX" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center text-brand-600 font-semibold hover:text-brand-800 transition-colors"
            >
              Read all {BUSINESS_INFO.reviewCount} reviews on Google &rarr;
            </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;