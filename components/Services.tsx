import React from 'react';
import { SERVICES } from '../constants';
import RevealOnScroll from './RevealOnScroll';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-brand-400 font-semibold tracking-wide uppercase text-sm mb-2">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Everything You Need to Scale</h3>
            <p className="text-slate-400 text-lg">
              We don't just build websites; we build comprehensive digital solutions designed to grow your business.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <RevealOnScroll key={service.id} delay={index * 100}>
              <div className="group p-8 rounded-2xl bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-brand-500/30 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-brand-400 mb-6 group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white group-hover:border-brand-600 transition-all duration-300 shadow-sm">
                  <service.icon className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{service.title}</h4>
                <p className="text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;