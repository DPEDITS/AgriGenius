
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { YieldIcon, SoilIcon, CropIcon } from '../constants';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useLanguage } from '../contexts/LanguageContext';

const InfoCard: React.FC<{ icon: React.ReactNode; title: string; value: string; description: string }> = ({ icon, title, value, description }) => (
  <div className="bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-brand-yellow/20 hover:-translate-y-2 transition-all duration-300 hover:ring-2 hover:ring-brand-yellow">
    <div className="flex items-center space-x-4 mb-4">
      <div className="text-brand-yellow text-3xl">{icon}</div>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
    </div>
    <p className="text-4xl font-bold text-brand-yellow mb-2">{value}</p>
    <p className="text-gray-400">{description}</p>
  </div>
);

const AnimatedBarChart: React.FC<{ isVisible: boolean; data: any[], barLabel: string }> = ({ isVisible, data, barLabel }) => (
    <div style={{ width: '100%', height: 400 }}>
        <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
            <XAxis dataKey="name" stroke="#A0AEC0" />
            <YAxis stroke="#A0AEC0" />
            <Tooltip 
            contentStyle={{ backgroundColor: '#2D3748', border: '1px solid #4A5568', color: '#E2E8F0' }}
            cursor={{fill: 'rgba(255, 231, 122, 0.1)'}}
            />
            <Legend wrapperStyle={{ color: '#E2E8F0' }} />
            <Bar dataKey="suitability" fill="#FFE77A" name={barLabel} isAnimationActive={isVisible} animationDuration={1500} />
        </BarChart>
        </ResponsiveContainer>
    </div>
);


const YieldPrediction: React.FC = () => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const { t } = useLanguage();

  return (
    <section id="features" ref={ref} className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'animate-fadeInUp opacity-100' : 'opacity-0'}`}>
          <h2 className="text-4xl font-bold mb-4">{t.yieldPrediction.title}</h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">{t.yieldPrediction.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {t.yieldPrediction.cards.map((card, index) => (
             <div key={card.title} className={`transition-all duration-500 ${isVisible ? 'animate-popIn opacity-100' : 'opacity-0'}`} style={{ animationDelay: `${200 + index * 150}ms` }}>
                <InfoCard 
                    icon={index === 0 ? YieldIcon : index === 1 ? SoilIcon : CropIcon} 
                    title={card.title} 
                    value={card.value} 
                    description={card.description} 
                />
            </div>
          ))}
        </div>

        <div className={`bg-gray-800 p-8 rounded-xl shadow-lg transition-all duration-1000 ${isVisible ? 'animate-fadeInUp opacity-100' : 'opacity-0'}`} style={{ animationDelay: '600ms' }}>
          <h3 className="text-2xl font-bold mb-6 text-center">{t.yieldPrediction.chartTitle}</h3>
          <AnimatedBarChart isVisible={isVisible} data={t.yieldPrediction.yieldData} barLabel={t.yieldPrediction.chartBarLabel} />
        </div>
      </div>
    </section>
  );
};

export default YieldPrediction;