
import React, { useState, lazy, Suspense } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import { LanguageProvider } from './contexts/LanguageContext';

// Lazy-loaded components
const PublicStockTracker = lazy(() => import('./components/PublicStockTracker'));
const YieldPrediction = lazy(() => import('./components/YieldPrediction'));
const PestDetection = lazy(() => import('./components/PestDetection'));
const WeatherAlert = lazy(() => import('./components/WeatherAlert'));
const LandLeasingMarketplace = lazy(() => import('./components/LandLeasingMarketplace'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const Chatbot = lazy(() => import('./components/Chatbot'));
const Dashboard = lazy(() => import('./components/dashboard/Dashboard'));

const LoadingSpinner: React.FC = () => (
  <div className="flex justify-center items-center h-64">
    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-brand-yellow"></div>
  </div>
);

const MainContent: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleToggleLogin = () => {
    setIsLoggedIn(!isLoggedIn);
    // Scroll to top on login/logout
    window.scrollTo(0, 0);
  };

  return (
    <div className="bg-gray-900 text-white font-sans">
      <Header isLoggedIn={isLoggedIn} onToggleLogin={handleToggleLogin} />
      <main>
        <Suspense fallback={<LoadingSpinner />}>
          {isLoggedIn ? (
            <Dashboard />
          ) : (
            <>
              <Hero />
              <PublicStockTracker />
              <YieldPrediction />
              <PestDetection />
              <WeatherAlert />
              <LandLeasingMarketplace />
              <Testimonials />
            </>
          )}
        </Suspense>
      </main>
      <Footer />
      <Suspense fallback={null}>
        <Chatbot />
      </Suspense>
    </div>
  );
}


const App: React.FC = () => {
  return (
    <LanguageProvider>
      <MainContent />
    </LanguageProvider>
  )
};

export default App;
