
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center items-center text-center text-white overflow-hidden p-4">
      <div className="absolute top-0 left-0 w-full h-full bg-cover bg-center animate-kenBurns" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?q=80&w=1974&auto=format&fit=crop')" }}></div>
      <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-60"></div>
      <div className="relative z-10 max-w-4xl mx-auto w-full pb-36">
        <div className="animate-fadeInUp opacity-0" style={{ animationFillMode: 'forwards', animationDelay: '100ms' }}>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight tracking-tight">
            {t.hero.title}
          </h1>
        </div>
        <div className="animate-fadeInUp opacity-0" style={{ animationFillMode: 'forwards', animationDelay: '300ms' }}>
          <p className="text-lg md:text-2xl text-gray-200 mb-8">
            {t.hero.subtitle}
          </p>
        </div>
        <div className="flex justify-center animate-fadeInUp opacity-0" style={{ animationFillMode: 'forwards', animationDelay: '500ms' }}>
          <button className="bg-brand-yellow text-gray-900 font-bold py-3 px-8 rounded-full text-lg hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105 shadow-lg animate-subtleFloat">
            {t.hero.ctaGetStarted}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;