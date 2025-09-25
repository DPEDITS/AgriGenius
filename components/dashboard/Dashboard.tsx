import React, { lazy, Suspense } from 'react';
import WeatherWidget from './WeatherWidget';
import PestAlertWidget from './PestAlertWidget';
import FarmSummaryWidget from './FarmSummaryWidget';
import TaskRemindersWidget from './TaskRemindersWidget';
import YieldPredictionWidget from './YieldPredictionWidget';
import InventoryWidget from './InventoryWidget';
import ColdStorageWidget from './ColdStorageWidget';
import { useLanguage } from '../../contexts/LanguageContext';

const GovernmentSchemesWidget = lazy(() => import('./GovernmentSchemesWidget'));
const MarketPriceWidget = lazy(() => import('./MarketPriceWidget'));

const LoadingSpinner: React.FC = () => (
  <div className="flex justify-center items-center h-64 bg-gray-800/50 rounded-xl">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-yellow"></div>
  </div>
);

const Dashboard: React.FC = () => {
    const { t } = useLanguage();
    return (
        <div className="container mx-auto px-4 sm:px-6 py-12 animate-fadeIn">
            <div className="mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 animate-fadeInUp" style={{ animationDelay: '100ms' }}>{t.dashboard.farmerWelcome}</h1>
                <p className="text-xl text-gray-400 animate-fadeInUp" style={{ animationDelay: '200ms' }}>{t.dashboard.farmerSubtitle}</p>
            </div>

            <div className="grid grid-cols-12 gap-6 lg:gap-8">
                {/* Row 1: Main Overview */}
                <div className="col-span-12 lg:col-span-7 animate-fadeInUp" style={{ animationDelay: '300ms' }}>
                    <FarmSummaryWidget />
                </div>
                <div className="col-span-12 lg:col-span-5 animate-fadeInUp" style={{ animationDelay: '400ms' }}>
                    <WeatherWidget />
                </div>

                {/* Row 2: Actionable Intelligence */}
                <div className="col-span-12 md:col-span-6 lg:col-span-4 animate-fadeInUp" style={{ animationDelay: '500ms' }}>
                    <PestAlertWidget />
                </div>
                <div className="col-span-12 md:col-span-6 lg:col-span-4 animate-fadeInUp" style={{ animationDelay: '600ms' }}>
                    <TaskRemindersWidget />
                </div>
                <div className="col-span-12 lg:col-span-4 animate-fadeInUp" style={{ animationDelay: '700ms' }}>
                    <YieldPredictionWidget />
                </div>
                
                {/* Row 3: Inventory Management */}
                <div className="col-span-12 animate-fadeInUp" style={{ animationDelay: '800ms' }}>
                    <InventoryWidget />
                </div>

                {/* Row 4: Post-Harvest & Market */}
                <div className="col-span-12 lg:col-span-6 animate-fadeInUp" style={{ animationDelay: '900ms' }}>
                     <ColdStorageWidget />
                </div>
                <div className="col-span-12 lg:col-span-6 animate-fadeInUp" style={{ animationDelay: '1000ms' }}>
                    <Suspense fallback={<LoadingSpinner />}>
                        <GovernmentSchemesWidget />
                    </Suspense>
                </div>
                
                {/* Row 5: Market Forecasting */}
                <div className="col-span-12 animate-fadeInUp" style={{ animationDelay: '1100ms' }}>
                    <Suspense fallback={<LoadingSpinner />}>
                        <MarketPriceWidget />
                    </Suspense>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;