
import React from 'react';
import { LeafIcon, FacebookIcon, TwitterIcon, LinkedInIcon } from '../constants';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const { t } = useLanguage();

  return (
    <footer ref={ref} className="bg-gray-800 text-gray-300">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className={`md:col-span-1 transition-all duration-500 ${isVisible ? 'animate-fadeInUp opacity-100' : 'opacity-0'}`} style={{ animationDelay: '100ms' }}>
            <a href="#home" className="flex items-center space-x-2 mb-4">
              <div className="text-brand-yellow">{LeafIcon}</div>
              <span className="text-2xl font-bold text-white">{t.footer.brand}</span>
            </a>
            <p className="text-gray-400 text-sm">{t.footer.tagline}</p>
          </div>

          <div className={`transition-all duration-500 ${isVisible ? 'animate-fadeInUp opacity-100' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
            <h4 className="font-semibold text-white mb-4">{t.footer.quickLinks.title}</h4>
            <ul className="space-y-2">
              {t.footer.quickLinks.links.map((link: {name: string, href: string}) => (
                <li key={link.name}><a href={link.href} className="hover:text-brand-yellow transition-colors">{link.name}</a></li>
              ))}
            </ul>
          </div>
          
          <div className={`transition-all duration-500 ${isVisible ? 'animate-fadeInUp opacity-100' : 'opacity-0'}`} style={{ animationDelay: '300ms' }}>
            <h4 className="font-semibold text-white mb-4">{t.footer.followUs.title}</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-brand-yellow transition-colors">{FacebookIcon}</a>
              <a href="#" className="hover:text-brand-yellow transition-colors">{TwitterIcon}</a>
              <a href="#" className="hover:text-brand-yellow transition-colors">{LinkedInIcon}</a>
            </div>
          </div>

          <div className={`transition-all duration-500 ${isVisible ? 'animate-fadeInUp opacity-100' : 'opacity-0'}`} style={{ animationDelay: '400ms' }}>
            <h4 className="font-semibold text-white mb-4">{t.footer.newsletter.title}</h4>
            <p className="text-gray-400 text-sm mb-4">{t.footer.newsletter.description}</p>
            <form>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder={t.footer.newsletter.placeholder}
                  className="w-full px-4 py-2 text-gray-900 bg-gray-200 rounded-l-lg focus:outline-none" 
                />
                <button 
                  type="submit" 
                  className="bg-brand-green hover:bg-brand-green-light text-white font-semibold px-4 py-2 rounded-r-lg"
                >
                  {t.footer.newsletter.button}
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
          <p>{t.footer.copyright.replace('{year}', new Date().getFullYear().toString())}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;