import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="relative rounded-3xl bg-slate-950 border border-slate-800 overflow-hidden px-6 py-16 md:px-16 md:py-20 text-center shadow-2xl">
            {/* Abstract Shapes */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-brand-500 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-blob"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Launch Your Website?</h2>
              <p className="text-slate-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
                Let's turn your ideas into a digital reality. Schedule a free consultation call to discuss your project.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/447483365531"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-full bg-brand-600 text-white font-semibold hover:bg-brand-500 transition-all flex items-center justify-center gap-2 transform hover:scale-105 shadow-lg shadow-brand-900/50"
                >
                   Book a Free Strategy Call <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="mailto:ecommohsin@gmail.com"
                  className="px-8 py-4 rounded-full bg-slate-800 text-white border border-slate-700 font-semibold hover:bg-slate-700 transition-all flex items-center justify-center gap-2"
                >
                   <Mail className="w-5 h-5" /> Email Us
                </a>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default Contact;