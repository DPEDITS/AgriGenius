import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { VerifiedIcon, RiceIcon, WheatIcon, PulsesIcon, OilIcon, MapPinIcon } from '../constants';
import type { StateStockData, CommodityStock } from '../types';

const getIconForCommodity = (name: string) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('rice') || lowerName.includes('चावल') || lowerName.includes('ଚାଉଳ')) return <RiceIcon className="w-10 h-10 text-blue-300" />;
    if (lowerName.includes('wheat') || lowerName.includes('गेहूं') || lowerName.includes('ଗହମ')) return <WheatIcon className="w-10 h-10 text-yellow-300" />;
    if (lowerName.includes('pulses') || lowerName.includes('दालें') || lowerName.includes('ଡାଲି')) return <PulsesIcon className="w-10 h-10 text-orange-300" />;
    if (lowerName.includes('oil') || lowerName.includes('तेल') || lowerName.includes('ତେଲ')) return <OilIcon className="w-10 h-10 text-amber-300" />;
    return null;
};

const getStatusColor = (status: string) => {
    const lowerStatus = status.toLowerCase();
    if (lowerStatus.includes('stable') || lowerStatus.includes('स्थिर') || lowerStatus.includes('ସ୍ଥିର')) return 'text-green-400';
    if (lowerStatus.includes('sufficient') || lowerStatus.includes('पर्याप्त') || lowerStatus.includes('ପର୍ଯ୍ୟାପ୍ତ')) return 'text-yellow-400';
    return 'text-red-400';
};

const CommodityCard: React.FC<{ item: CommodityStock }> = ({ item }) => {
    const { t } = useLanguage();
    const statusColor = getStatusColor(item.status);

    return (
        <div className="bg-gray-800/50 p-6 rounded-xl shadow-lg border border-gray-700/50 transition-all duration-300 hover:border-brand-yellow/30 hover:-translate-y-1">
            <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                    {getIconForCommodity(item.name)}
                    <h3 className="text-2xl font-bold text-white">{item.name}</h3>
                </div>
                <div className="flex items-center gap-2 text-xs text-green-400 font-semibold bg-green-900/50 px-2 py-1 rounded-full">
                    <VerifiedIcon className="w-4 h-4" />
                    <span>{t.publicStockTracker.verified}</span>
                </div>
            </div>
            <div className="mt-4 text-center bg-gray-900/50 p-4 rounded-lg">
                <p className="text-5xl font-extrabold text-brand-yellow">{item.stock}</p>
                <p className="text-gray-400">{item.unit}</p>
            </div>
            <div className="mt-4 flex justify-between items-center">
                 <div>
                    <p className="text-sm text-gray-400">{t.publicStockTracker.status}</p>
                    <p className={`text-lg font-bold ${statusColor}`}>{item.status}</p>
                </div>
                 <div className="text-right">
                    <p className="text-sm text-gray-400">{t.publicStockTracker.lastUpdated}</p>
                    <p className="text-sm font-semibold text-white">{item.lastUpdated}</p>
                </div>
            </div>
        </div>
    );
}

const PublicStockTracker: React.FC = () => {
  const { t } = useLanguage();
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [selectedState, setSelectedState] = useState<string>('');
  
  const stateWiseData: StateStockData[] = t.publicStockTracker.stateWiseStockData;

  useEffect(() => {
    if (stateWiseData && stateWiseData.length > 0) {
      setSelectedState(stateWiseData[0].stateName);
    }
  }, [stateWiseData]);

  const currentStateData = stateWiseData.find(s => s.stateName === selectedState);
  
  const commoditiesWithDate = currentStateData?.commodities.map(item => ({
      ...item,
      lastUpdated: new Date().toLocaleDateString(undefined, { month: 'long', day: 'numeric' })
  })) || [];


  return (
    <section ref={ref} className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'animate-fadeInUp opacity-100' : 'opacity-0'}`}>
          <h2 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <MapPinIcon className="w-10 h-10 text-brand-yellow" />
            {t.publicStockTracker.title}
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">{t.publicStockTracker.subtitle}</p>
        </div>

        <div className={`max-w-md mx-auto mb-10 transition-all duration-500 ${isVisible ? 'animate-popIn opacity-100' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
            <label htmlFor="state-select" className="sr-only">{t.publicStockTracker.selectStatePrompt}</label>
            <div className="relative">
                <select 
                    id="state-select"
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="w-full bg-gray-800 border-2 border-gray-700 text-white text-lg font-semibold px-4 py-3 rounded-lg appearance-none focus:outline-none focus:border-brand-yellow cursor-pointer"
                >
                    {stateWiseData.map(state => (
                        <option key={state.stateName} value={state.stateName}>{state.stateName}</option>
                    ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" key={selectedState}>
            {commoditiesWithDate.map((item, index) => (
                // FIX: Removed invalid comments from JSX which were causing parsing issues.
                <div key={`${selectedState}-${(item as CommodityStock).name}`} className={`transition-all duration-500 ${isVisible ? 'animate-popIn opacity-100' : 'opacity-0'}`} style={{ animationDelay: `${400 + index * 100}ms`}}>
                    <CommodityCard item={item as CommodityStock} />
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default PublicStockTracker;