import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const heroImg = new URL('../sitepictures/astronaut.png', import.meta.url).href;

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-slate-950">
      {/* Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-[30%] -right-[10%] w-[70%] h-[70%] rounded-full bg-brand-500/10 blur-[120px]"></div>
        <div className="absolute top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Content */}
        <div className="flex-1 text-center lg:text-left">
          <RevealOnScroll>
            {/* <div className="inline-flex items-center px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-brand-400 text-sm font-medium mb-6">
              <span className="flex h-2 w-2 rounded-full bg-brand-500 mr-2 animate-pulse"></span>
              Accepting New Projects for 2025
            </div> */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
              Launch Your Vision into the <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-blue-500">Digital Stratosphere</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              We build high-performance websites and digital experiences that captivate audiences and drive real business growth.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#portfolio"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-600 text-white font-semibold hover:bg-brand-500 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-brand-900/20"
              >
                View Portfolio
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-transparent text-white border border-slate-700 font-semibold hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
              >
                Get a Quote
              </a>
            </div>
            
            <div className="mt-10 flex items-center justify-center lg:justify-start space-x-8 text-slate-500 text-sm font-medium">
              <span>TRUSTED BY</span>
              <div className="flex -space-x-2">
                 {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-950 flex items-center justify-center text-[10px] text-slate-400 font-bold overflow-hidden grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all">
                       <img src={`https://picsum.photos/seed/logo${i}/100/100`} alt="logo" className="w-full h-full object-cover" />
                    </div>
                 ))}
                 <div className="w-8 h-8 rounded-full bg-slate-900 border-2 border-slate-950 flex items-center justify-center text-xs text-slate-400 font-bold">
                    +50
                 </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>

        {/* Visual/Image */}
        <div className="flex-1 relative w-full max-w-lg lg:max-w-none">
          <RevealOnScroll delay={200}>
            <div className="relative">
                {/* Decoration */}
                <div className="absolute -inset-1 bg-gradient-to-r from-brand-500 to-blue-600 rounded-2xl blur opacity-20"></div>
                
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900">
                    <div className="h-8 bg-slate-900 border-b border-slate-800 flex items-center px-4 space-x-2">
                        <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                        <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                        <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                    </div>
                    <img 
                        src={heroImg} 
                        alt="Astronaut viewing Earth from space" 
                        className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity"
                    />
                    
                    {/* Floating Card 1 */}
                    <div className="absolute bottom-6 -left-6 bg-slate-900 p-4 rounded-xl shadow-xl border border-slate-800 hidden sm:block animate-[bounce_3s_infinite]">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                                <ChevronRight className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-xs text-slate-400 font-medium">Conversion Rate</p>
                                <p className="text-lg font-bold text-white">+145%</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};

export default Hero;