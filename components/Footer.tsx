import React from 'react';
import { Rocket, Twitter, Instagram, Linkedin, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 rounded-lg bg-brand-600 text-white">
                <Rocket className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white">
                WebLaunch
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Crafting premium digital experiences for forward-thinking brands. We help you scale through design and technology.
            </p>
            <div className="flex gap-4">
                {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                    <a key={i} href="#" className="text-slate-500 hover:text-brand-400 transition-colors">
                        <Icon className="w-5 h-5" />
                    </a>
                ))}
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="font-bold text-white mb-6">Company</h4>
            <ul className="space-y-3">
              {['About Us', 'Careers', 'Blog', 'Contact'].map(link => (
                <li key={link}>
                  <a href="#" className="text-slate-400 hover:text-brand-400 text-sm transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="font-bold text-white mb-6">Services</h4>
            <ul className="space-y-3">
              {['Web Design', 'Development', 'E-commerce', 'SEO Audit'].map(link => (
                <li key={link}>
                  <a href="#" className="text-slate-400 hover:text-brand-400 text-sm transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-white mb-6">Stay Updated</h4>
            <p className="text-slate-400 text-sm mb-4">Subscribe to our newsletter for the latest design trends.</p>
            <form className="flex gap-2">
                <input 
                    type="email" 
                    placeholder="Enter email" 
                    className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-sm w-full text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                />
                <button className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-500 transition-colors">
                    Join
                </button>
            </form>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">© 2025 WebLaunch Agency. All rights reserved.</p>
            <div className="flex gap-6">
                <a href="#" className="text-slate-500 hover:text-slate-300 text-sm">Privacy Policy</a>
                <a href="#" className="text-slate-500 hover:text-slate-300 text-sm">Terms of Service</a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;