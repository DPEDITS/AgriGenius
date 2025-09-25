
import React, { useState } from 'react';
import { LeafIcon } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

interface HeaderProps {
    isLoggedIn: boolean;
    onToggleLogin: () => void;
}

const Header: React.FC<HeaderProps> = ({ isLoggedIn, onToggleLogin }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const handleLoginClick = () => {
    onToggleLogin();
    if (isMenuOpen) {
        setIsMenuOpen(false);
    }
  }
  
  const handleLanguageToggle = () => {
    if (language === 'en') {
        setLanguage('hi');
    } else if (language === 'hi') {
        setLanguage('or');
    } else {
        setLanguage('en');
    }
  }

  const getNextLanguageLabel = () => {
      if (language === 'en') return 'हिन्दी';
      if (language === 'hi') return 'ଓଡ଼ିଆ';
      return 'English';
  }

  return (
    <header className="bg-gray-900 bg-opacity-80 backdrop-blur-md sticky top-0 z-50 w-full transition-all duration-300">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" className="flex items-center space-x-2">
          <div className="text-brand-yellow">{LeafIcon}</div>
          <span className="text-2xl font-bold text-white">{t.header.brand}</span>
        </a>
        
        {!isLoggedIn && (
            <div className="hidden md:flex items-center space-x-8">
            {t.header.navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-gray-300 hover:text-brand-yellow transition-colors duration-300">{link.name}</a>
            ))}
            </div>
        )}
        
        <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={handleLanguageToggle}
              className="text-gray-300 hover:text-brand-yellow font-semibold py-2 px-3 rounded-lg transition-colors duration-300"
              aria-label="Toggle language"
            >
              {getNextLanguageLabel()}
            </button>
            <button onClick={handleLoginClick} className="bg-brand-green hover:bg-brand-green-light text-white font-semibold py-2 px-4 rounded-lg transition-transform duration-300 hover:scale-105">
                {isLoggedIn ? t.header.logout : t.header.login}
            </button>
        </div>

        <div className="md:hidden flex items-center">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="md:hidden bg-gray-800 animate-menuSlideDown">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {!isLoggedIn && t.header.navLinks.map((link) => (
              <a key={link.name} href={link.href} className="block text-gray-300 hover:text-brand-yellow px-3 py-2 rounded-md text-base font-medium transition-colors duration-300">{link.name}</a>
            ))}
            <button
              onClick={handleLanguageToggle}
              className="w-full text-left text-gray-300 hover:text-brand-yellow font-semibold py-2 px-3 mt-2 rounded-lg transition-colors duration-300"
              aria-label="Toggle language"
            >
              {getNextLanguageLabel()}
            </button>
            <button onClick={handleLoginClick} className="w-full text-left bg-brand-green hover:bg-brand-green-light text-white font-semibold py-2 px-3 mt-1 rounded-lg transition-colors duration-300">
                {isLoggedIn ? t.header.logout : t.header.login}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
