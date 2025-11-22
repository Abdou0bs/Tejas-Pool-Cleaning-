import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-brand-600 font-semibold tracking-wide uppercase">What We Do</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Complete Pool Maintenance
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            From routine cleaning to chemical balancing, we handle the hard work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div key={service.title} className="bg-slate-50 rounded-2xl p-8 hover:shadow-xl transition-shadow border border-slate-100 group">
              <div className="bg-brand-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-600 transition-colors">
                <service.icon className="text-brand-600 group-hover:text-white transition-colors" size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;