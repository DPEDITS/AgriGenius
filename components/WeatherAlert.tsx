
import React, { useState, useEffect } from 'react';
import { TempIcon, RainIcon, HumidityIcon, SunIcon, WarningIcon } from '../constants';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useLanguage } from '../contexts/LanguageContext';
import { SimpleWeatherData } from '../types';

const WeatherMetric: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
  <div className="flex items-center space-x-3">
    <div className="text-brand-yellow text-2xl">{icon}</div>
    <div>
      <p className="text-gray-400 text-sm">{label}</p>
      <p className="font-bold text-lg">{value}</p>
    </div>
  </div>
);

const WeatherAlert: React.FC = () => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.2, triggerOnce: true });
  const { t } = useLanguage();

  const [weather, setWeather] = useState<SimpleWeatherData | null>(null);
  const [locationName, setLocationName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getWeatherInfoFromCode = (code: number): { description: string; icon: React.ReactNode } => {
      if (code === 0) return { description: t.weatherAlert.conditions.clear, icon: SunIcon };
      if (code >= 1 && code <= 3) return { description: t.weatherAlert.conditions.mainlyClear, icon: SunIcon };
      if (code >= 51 && code <= 67) return { description: t.weatherAlert.conditions.rain, icon: RainIcon };
      if (code >= 80 && code <= 82) return { description: t.weatherAlert.conditions.rainShowers, icon: RainIcon };
      return { description: t.weatherAlert.conditions.cloudy, icon: SunIcon };
  };
  
  const generateAlert = (dailyData: SimpleWeatherData['daily']): { title: string; description: string } | null => {
      if (!dailyData?.time || dailyData.time.length < 2) return null;
      
      const tomorrowPrecipProb = dailyData.precipitation_probability_max[1];
      const tomorrowTempMax = dailyData.temperature_2m_max[1];

      if (tomorrowPrecipProb > 50) {
          return { title: t.weatherAlert.alerts.rainTitle, description: t.weatherAlert.alerts.rainDescription };
      }
      if (tomorrowTempMax > 35) {
          return { title: t.weatherAlert.alerts.heatTitle, description: t.weatherAlert.alerts.heatDescription };
      }
      return null;
  }

  useEffect(() => {
    if (!isVisible) return;

    const fetchWeather = async (lat: number, lon: number) => {
      setLoading(true);
      setError(null);

      try {
        const locResponse = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
        const locData = await locResponse.json();
        setLocationName(`${locData.city}, ${locData.principalSubdivisionCode.split('-')[1] || locData.countryCode}`);
      } catch (e) {
        setLocationName(t.weatherAlert.yourLocation);
      }

      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code&daily=precipitation_probability_max,temperature_2m_max&timezone=auto`;
        const response = await fetch(url);
        if (!response.ok) throw new Error('Service unavailable');
        const data: SimpleWeatherData = await response.json();
        setWeather(data);
      } catch (err) {
        setError(t.weatherAlert.error);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    const defaultLocation = { lat: 20.2961, lon: 85.8245 };
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => fetchWeather(position.coords.latitude, position.coords.longitude),
        () => {
          setLocationName(t.weatherAlert.defaultLocation);
          fetchWeather(defaultLocation.lat, defaultLocation.lon);
        }
      );
    } else {
      setLocationName(t.weatherAlert.defaultLocation);
      fetchWeather(defaultLocation.lat, defaultLocation.lon);
    }
  }, [isVisible, t]);
  
  const renderContent = () => {
    if (loading) {
        return <div className="text-center text-gray-400 p-8">{t.weatherAlert.loading}</div>;
    }
    if (error || !weather) {
        return <div className="text-center text-red-400 p-8">{error || t.weatherAlert.error}</div>;
    }
    
    const currentWeather = getWeatherInfoFromCode(weather.current.weather_code);
    const activeAlert = generateAlert(weather.daily);
    
    return (
        <div className="p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                <div className="flex-1">
                    <p className="text-gray-400">{t.weatherAlert.currentWeatherFor}</p>
                    <h3 className="text-2xl font-bold mb-4">{locationName || '...'}</h3>
                    <div className="flex items-center space-x-4">
                        <div className="text-7xl text-brand-yellow">{currentWeather.icon}</div>
                        <div>
                            <p className="text-5xl font-extrabold">{Math.round(weather.current.temperature_2m)}°C</p>
                            <p className="text-xl text-gray-300">{currentWeather.description}</p>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 w-full md:w-auto">
                    <WeatherMetric icon={TempIcon} label={t.weatherAlert.feelsLike} value={`${Math.round(weather.current.apparent_temperature)}°C`} />
                    <WeatherMetric icon={RainIcon} label={t.weatherAlert.precipitation} value={`${weather.current.precipitation}mm`} />
                    <WeatherMetric icon={HumidityIcon} label={t.weatherAlert.humidity} value={`${weather.current.relative_humidity_2m}%`} />
                </div>
            </div>
            <div className="mt-8 border-t border-gray-700 pt-6">
                <h4 className="text-xl font-semibold mb-4 flex items-center">
                    <div className="text-yellow-400 mr-3"><WarningIcon /></div>
                    {t.weatherAlert.activeAlerts}
                </h4>
                {activeAlert ? (
                    <div className="bg-yellow-900/50 border border-yellow-400 text-yellow-300 px-4 py-3 rounded-lg">
                        <p><span className="font-bold">{activeAlert.title}</span> {activeAlert.description}</p>
                    </div>
                ) : (
                    <div className="bg-green-900/50 border border-green-400 text-green-300 px-4 py-3 rounded-lg">
                        <p>{t.weatherAlert.alerts.noAlerts}</p>
                    </div>
                )}
            </div>
        </div>
    );
  };

  return (
    <section ref={ref} className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'animate-fadeInUp opacity-100' : 'opacity-0'}`}>
          <h2 className="text-4xl font-bold mb-4">{t.weatherAlert.title}</h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">{t.weatherAlert.subtitle}</p>
        </div>
        <div className={`bg-gray-800 rounded-xl shadow-lg max-w-4xl mx-auto transition-all duration-500 ${isVisible ? 'animate-popIn opacity-100' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
          {renderContent()}
        </div>
      </div>
    </section>
  );
};

export default WeatherAlert;
