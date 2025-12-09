import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-brand-400 font-semibold tracking-wide uppercase text-sm mb-2">Client Success</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white">Don't Just Take Our Word For It</h3>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, index) => (
            <RevealOnScroll key={t.id} delay={index * 150}>
              <div className="bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-800 flex flex-col h-full relative">
                <Quote className="absolute top-6 right-6 text-slate-800 w-10 h-10 fill-current" />
                
                <div className="flex gap-1 mb-6 text-amber-400">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                
                <p className="text-slate-300 mb-8 italic flex-grow leading-relaxed">"{t.content}"</p>
                
                <div className="flex items-center gap-4 mt-auto">
                  <img 
                    src={t.avatar} 
                    alt={t.name} 
                    className="w-12 h-12 rounded-full object-cover border-2 border-slate-800"
                  />
                  <div>
                    <h5 className="text-white font-bold text-sm">{t.name}</h5>
                    <p className="text-slate-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;