import React from 'react';
import RevealOnScroll from './RevealOnScroll';
import { CheckCircle2 } from 'lucide-react';

const aboutImg = new URL('../sitepictures/builders.jpg', import.meta.url).href;

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="flex-1 order-2 lg:order-1">
            <RevealOnScroll>
              <div className="relative">
                 <div className="absolute -top-4 -left-4 w-24 h-24 bg-brand-500/20 rounded-full blur-2xl opacity-60"></div>
                 <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-600/20 rounded-full blur-2xl opacity-60"></div>
                <img 
                   src={aboutImg} 
                   alt="WebLaunch team on-site" 
                   className="relative rounded-2xl shadow-2xl shadow-slate-950/50 border border-slate-800 z-10 w-full object-cover"
                />
                 
                 {/* Stat Card */}
                 <div className="absolute -bottom-6 -right-6 lg:right-[-20px] bg-slate-800 border border-slate-700 text-white p-6 rounded-xl shadow-xl z-20 max-w-[200px]">
                    <p className="text-4xl font-bold text-brand-400 mb-1">1+</p>
                    <p className="text-sm text-slate-300 font-medium">Years of Delivering Excellence</p>
                 </div>
              </div>
            </RevealOnScroll>
          </div>

          <div className="flex-1 order-1 lg:order-2">
            <RevealOnScroll delay={200}>
              <h2 className="text-brand-400 font-semibold tracking-wide uppercase text-sm mb-2">About WebLaunch</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">More Than Just Code. We Build Legacies.</h3>
              <p className="text-slate-400 text-lg mb-6 leading-relaxed">
                Founded in 2024, WebLaunch was born from a simple idea: websites should be beautiful, functional, and profitable. We bridge the gap between creative design and technical engineering.
              </p>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                Our team of digital artisans cares deeply about pixels, code quality, and your bottom line. We don't just hand over a website; we partner with you to ensure your digital success.
              </p>

              <div className="space-y-4">
                {[
                  "Mobile-First Responsive Design",
                  "SEO-Optimized Architecture",
                  "Blazing Fast Page Load Speeds",
                  "Conversion-Focused Layouts"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-500 flex-shrink-0" />
                    <span className="text-slate-200 font-medium">{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-10">
                 <a href="#contact" className="text-brand-400 font-bold hover:text-brand-300 underline decoration-2 underline-offset-4">
                    Meet the Team
                 </a>
              </div>
            </RevealOnScroll>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;