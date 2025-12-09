import React from 'react';
import { PROJECTS } from '../constants';
import { ArrowUpRight } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-brand-400 font-semibold tracking-wide uppercase text-sm mb-2">Selected Work</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-white">Crafted with Precision</h3>
            </div>
            <a href="#contact" className="hidden md:flex items-center gap-2 text-slate-400 font-medium hover:text-brand-400 transition-colors">
              View all projects <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <RevealOnScroll key={project.id} delay={index * 100}>
              <a
                href={project.url ?? '#'}
                target={project.url ? '_blank' : undefined}
                rel={project.url ? 'noopener noreferrer' : undefined}
                className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-sm hover:shadow-xl hover:shadow-brand-900/10 transition-all duration-500 hover:-translate-y-1 block"
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/60 transition-all duration-300 z-10"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Overlay Action */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                    <div className="w-12 h-12 rounded-full bg-white text-slate-950 flex items-center justify-center transform scale-50 group-hover:scale-100 transition-transform duration-300 delay-75">
                        <ArrowUpRight className="w-6 h-6" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h4 className="text-xl font-bold text-white mb-1 group-hover:text-brand-400 transition-colors">{project.title}</h4>
                  <p className="text-sm text-slate-400">{project.category}</p>
                </div>
              </a>
            </RevealOnScroll>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
             <a href="#contact" className="inline-flex items-center gap-2 text-slate-400 font-medium hover:text-brand-400 transition-colors">
              View all projects <ArrowUpRight className="w-4 h-4" />
            </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;