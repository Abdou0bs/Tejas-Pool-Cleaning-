import React from 'react';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-900 rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Contact Info */}
            <div className="p-10 md:p-14 text-white">
              <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <MapPin className="text-brand-400 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-lg">Visit Us</h3>
                    <p className="text-brand-100 leading-relaxed mt-1">
                      {BUSINESS_INFO.address}<br />
                      Odessa, TX 79762
                    </p>
                    <a 
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_INFO.fullAddress)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-brand-300 hover:text-white mt-2 text-sm font-medium transition-colors"
                    >
                      <Navigation size={14} className="mr-1" /> Get Directions
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className="text-brand-400 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-lg">Call Us</h3>
                    <p className="text-brand-100 mt-1 mb-2">
                      Ready to schedule? Give us a ring.
                    </p>
                    <a href={`tel:${BUSINESS_INFO.phone}`} className="text-2xl font-bold hover:text-brand-300 transition-colors">
                      {BUSINESS_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Clock className="text-brand-400 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-lg">Business Hours</h3>
                    <div className="mt-2 space-y-1 text-brand-100">
                      {Object.entries(BUSINESS_INFO.hours).map(([day, hours]) => (
                        <div key={day} className="flex justify-between w-48">
                          <span className={day === 'Saturday' || day === 'Sunday' ? 'text-brand-400' : ''}>{day}</span>
                          <span>{hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="relative bg-slate-200 min-h-[400px] lg:min-h-full">
              {/* Note: In a real app, embed Google Maps iframe here */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3348.694600204683!2d-102.345678!3d31.890123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDA5JzAwLjAiTiAxMDLCsDIwJzQ0LjQiVw!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: '400px' }} 
                allowFullScreen={true} 
                loading="lazy" 
                className="absolute inset-0 grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                title="Map"
              ></iframe>
               <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-lg">
                  <p className="text-xs font-bold text-slate-800">Servicing Odessa & Surrounding Areas</p>
               </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;