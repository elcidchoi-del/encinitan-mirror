import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';
import NewsletterForm from './NewsletterForm';

const Newsletter: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-encinitan-rust text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-32 h-32 md:w-48 md:h-48 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-xl"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 md:w-56 md:h-56 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2 blur-xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Decorative line above heading */}
          <div className="w-16 h-0.5 bg-white/50 mx-auto mb-6"></div>
          
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-maison-extended mb-4 text-center uppercase tracking-wider">
            Subscribe to our Newsletter
          </h2>
          
          <p className="text-center mb-10 max-w-2xl mx-auto text-white/90 leading-relaxed md:text-lg">
            Catch your wave with our latest deals, experiences, and exclusives delivered directly to your inbox.
          </p>

          <div className="max-w-lg mx-auto md:p-6 rounded-md backdrop-blur-sm bg-white/5 border border-white/10">
            <NewsletterForm darkMode={true} />
          </div>
          
          {/* Decorative line below form */}
          <div className="w-16 h-0.5 bg-white/50 mx-auto mt-12"></div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
