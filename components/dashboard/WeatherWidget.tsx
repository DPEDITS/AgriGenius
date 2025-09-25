import React, { useState, useEffect } from 'react';
import { SunIcon, RainIcon, WindIcon, HumidityIcon, TempIcon } from '../../constants'; 
import type { WeatherData } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';

const ForecastItem: React.FC<{ day: string; high: string; low: string; icon: React.ReactNode }> = ({ day, high, low, icon }) => (
    <div className="text-center flex flex-col items-center">
        <p className="font-semibold text-gray-300">{day}</p>
        <div className="text-3xl text-yellow-400 my-1 w-10 h-10">{icon}</div>
        <p className="text-lg font-bold">{high}</p>
        <p className="text-sm text-gray-400">{low}</p>
    </div>
);

const CurrentMetric: React.FC<{ icon: React.ReactNode; label: string; value: string; }> = ({ icon, label, value }) => (
    <div className="flex items-center space-x-2">
        <div className="text-brand-yellow">{icon}</div>
        <div>
            <p className="text-sm text-gray-400">{label}</p>
            <p className="font-bold text-white">{value}</p>
        </div>
    </div>
);


// Helper to interpret WMO weather codes
const getWeatherInfoFromCode = (code: number, t: any): { description: string; icon: React.ReactNode } => {
    if (code === 0) return { description: t.weatherWidget.conditions.clear, icon: SunIcon };
    if (code >= 1 && code <= 3) return { description: t.weatherWidget.conditions.mainlyClear, icon: SunIcon };
    if (code >= 51 && code <= 67) return { description: t.weatherWidget.conditions.rain, icon: RainIcon };
    if (code >= 80 && code <= 82) return { description: t.weatherWidget.conditions.rainShowers, icon: RainIcon };
    return { description: t.weatherWidget.conditions.cloudy, icon: SunIcon }; // Fallback icon
};

const WeatherWidget: React.FC = () => {
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [locationName, setLocationName] = useState<string | null>(null);
    const { t, language } = useLanguage();

    useEffect(() => {
        const fetchWeatherForCoords = async (lat: number, lon: number) => {
            const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&temperature_unit=celsius&wind_speed_unit=mph`;
            
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(t.weatherWidget.errors.serviceUnavailable);
                }
                const data: WeatherData = await response.json();
                setWeather(data);
            } catch (err) {
                 if (err instanceof Error) {
                    setError(`${t.weatherWidget.errors.fetchFailed} ${err.message}`);
                } else {
                    setError(t.weatherWidget.errors.unknown);
                }
            } finally {
                setLoading(false);
            }
        };

        const fetchLocationName = async (lat: number, lon: number) => {
            try {
                const response = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
                if (!response.ok) throw new Error();
                const data = await response.json();
                setLocationName(`${data.city}, ${data.principalSubdivisionCode.split('-')[1] || data.countryCode}`);
            } catch (error) {
                console.error("Failed to fetch location name", error);
                setLocationName(t.weatherWidget.yourLocation); // Fallback name
            }
        };

        const getWeatherData = () => {
            setLoading(true);
            setError(null);
            setLocationName(null);

            const defaultLocationName = t.weatherWidget.defaultLocation;
            if (!navigator.geolocation) {
                setError(t.weatherWidget.errors.geolocationNotSupported);
                setLocationName(defaultLocationName);
                fetchWeatherForCoords(36.78, -119.42);
                return;
            }

            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const { latitude, longitude } = position.coords;
                    await fetchLocationName(latitude, longitude);
                    await fetchWeatherForCoords(latitude, longitude);
                },
                (geoError) => {
                    console.error("Geolocation error:", geoError.message);
                    setError(t.weatherWidget.errors.locationDenied);
                    setLocationName(defaultLocationName);
                    fetchWeatherForCoords(36.78, -119.42);
                }
            );
        };

        getWeatherData();
    }, [t]);

    const renderContent = () => {
        if (loading && !error) {
            const loadingText = locationName ? `${t.weatherWidget.loadingFor} ${locationName}...` : t.weatherWidget.loadingLocation;
            return <p className="text-center text-gray-400">{loadingText}</p>;
        }

        if (!weather) {
            return <p className="text-center text-red-400">{error || t.weatherWidget.errors.noData}</p>;
        }

        const currentWeatherInfo = getWeatherInfoFromCode(weather.current.weather_code, t);
        const locale = language === 'hi' ? 'hi-IN' : 'en-US';

        return (
            <div className="flex flex-col h-full">
                 {error && <p className="text-center text-yellow-400 text-sm mb-2 p-2 bg-yellow-900/50 rounded-md">{error}</p>}
                <div className="flex-grow">
                    <p className="text-lg font-semibold text-gray-300">{locationName}</p>
                    <div className="flex items-center gap-4 my-2">
                        <div className="text-7xl text-brand-yellow w-20 h-20">{currentWeatherInfo.icon}</div>
                        <div>
                             <p className="text-6xl font-extrabold">{Math.round(weather.current.temperature_2m)}°C</p>
                             <p className="text-xl text-gray-300">{currentWeatherInfo.description}</p>
                        </div>
                    </div>
                     <div className="grid grid-cols-3 gap-4 text-sm mt-4">
                        <CurrentMetric icon={TempIcon} label={t.weatherWidget.feelsLike} value={`${Math.round(weather.current.apparent_temperature)}°C`} />
                        <CurrentMetric icon={WindIcon} label={t.weatherWidget.wind} value={`${Math.round(weather.current.wind_speed_10m)} mph`} />
                        <CurrentMetric icon={HumidityIcon} label={t.weatherWidget.humidity} value={`${weather.current.relative_humidity_2m}%`} />
                    </div>
                </div>

                <div className="mt-6 border-t border-gray-700 pt-4">
                    <h3 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wider">{t.weatherWidget.forecast}</h3>
                    <div className="flex justify-between">
                        {weather.daily.time.slice(1, 5).map((date, index) => { // slice(1, 5) for next 4 days
                            const dayIndex = index + 1;
                            const dayWeatherInfo = getWeatherInfoFromCode(weather.daily.weather_code[dayIndex], t);
                            const dayName = new Date(date).toLocaleString(locale, { weekday: 'short' });
                            return (
                                <ForecastItem 
                                    key={date}
                                    day={dayName}
                                    high={`${Math.round(weather.daily.temperature_2m_max[dayIndex])}°`}
                                    low={`${Math.round(weather.daily.temperature_2m_min[dayIndex])}°`}
                                    icon={dayWeatherInfo.icon} 
                                />
                            )
                        })}
                    </div>
                </div>
            </div>
        )
    };

    return (
        <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg h-full flex flex-col border border-gray-800 hover:border-gray-700 transition-all duration-300">
             <h2 className="text-2xl font-bold mb-4 text-white">{t.weatherWidget.title}</h2>
            <div className="flex-grow flex flex-col justify-center">
                {renderContent()}
            </div>
        </div>
    );
};

export default WeatherWidget;