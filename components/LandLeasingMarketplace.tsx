import React, { useState, useEffect, useMemo } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import type { LandListing } from '../types';
import { AreaIcon, MapPinIcon, VerifiedIcon, SoilIcon } from '../constants';

// Mock Data - in a real app, this would come from an API
const allListings: Omit<LandListing, 'distanceKm'>[] = [
    { id: '1', title: 'Sunny 10 Acre Plot', location: 'Fresno, CA', lat: 36.74, lon: -119.78, sizeAcres: 10, pricePerAcrePerYear: 700, soilType: 'Loamy', imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1932&auto=format&fit=crop', isVerified: true },
    { id: '2', title: 'Vast 50 Acre Farmland', location: 'Ames, IA', lat: 42.03, lon: -93.62, sizeAcres: 50, pricePerAcrePerYear: 950, soilType: 'Silt', imageUrl: 'https://images.unsplash.com/photo-1444927714506-8492d94b4e3d?q=80&w=2070&auto=format&fit=crop', isVerified: true },
    { id: '3', title: 'Small Organic Farm Plot', location: 'Ocala, FL', lat: 29.18, lon: -82.14, sizeAcres: 4.5, pricePerAcrePerYear: 450, soilType: 'Sandy', imageUrl: 'https://images.unsplash.com/photo-1586771107445-d3ca888e2c0b?q=80&w=2070&auto=format&fit=crop', isVerified: false },
    { id: '4', title: 'Riverside 15 Acres', location: 'Cuttack, Odisha', lat: 20.46, lon: 85.88, sizeAcres: 15, pricePerAcrePerYear: 800, soilType: 'Clay', imageUrl: 'https://images.unsplash.com/photo-1558819424-0c5113708e36?q=80&w=1974&auto=format&fit=crop', isVerified: true },
    { id: '5', title: 'Fertile Land near City', location: 'Hoshiarpur, Punjab', lat: 31.53, lon: 75.92, sizeAcres: 8, pricePerAcrePerYear: 1200, soilType: 'Loamy', imageUrl: 'https://images.unsplash.com/photo-1533014942233-318104f984a9?q=80&w=2070&auto=format&fit=crop', isVerified: true },
    { id: '6', title: 'Large Sugarcane Plot', location: 'Kolhapur, Maharashtra', lat: 16.70, lon: 74.24, sizeAcres: 30, pricePerAcrePerYear: 1100, soilType: 'Clay', imageUrl: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070&auto=format&fit=crop', isVerified: false },
    { id: '7', title: 'Coastal Sandy Plot', location: 'Puri, Odisha', lat: 19.81, lon: 85.83, sizeAcres: 3, pricePerAcrePerYear: 350, soilType: 'Sandy', imageUrl: 'https://images.unsplash.com/photo-1516643247314-9842194b3090?q=80&w=1969&auto=format&fit=crop', isVerified: true },
    { id: '8', title: 'Hilly Terrain for Spices', location: 'Idukki, Kerala', lat: 9.85, lon: 76.96, sizeAcres: 12, pricePerAcrePerYear: 900, soilType: 'Loamy', imageUrl: 'https://images.unsplash.com/photo-1625301811402-27ac325240a2?q=80&w=1964&auto=format&fit=crop', isVerified: true },
];

const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km
};

const FilterSelect: React.FC<{ label: string; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; options: { [key: string]: string } }> = ({ label, value, onChange, options }) => (
    <div>
        <label className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
        <select value={value} onChange={onChange} className="w-full bg-gray-700 border border-gray-600 text-white px-3 py-2 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-yellow">
            {Object.entries(options).map(([key, text]) => (
                <option key={key} value={key}>{text}</option>
            ))}
        </select>
    </div>
);

const LandListingCard: React.FC<{ listing: LandListing; t: any }> = ({ listing, t }) => (
    <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg flex flex-col h-full transition-all duration-300 hover:shadow-brand-yellow/20 hover:-translate-y-2 border border-gray-800 hover:border-brand-yellow/50">
        <div className="relative">
            <img src={listing.imageUrl} alt={listing.title} className="w-full aspect-video object-cover" />
            
            {listing.isVerified && (
                <div className="absolute top-3 left-3 flex items-center gap-1 text-xs text-green-300 font-semibold bg-green-900/70 backdrop-blur-sm px-2 py-1 rounded-full">
                    <VerifiedIcon className="w-4 h-4"/>
                    <span>{t.landLeasing.card.verified}</span>
                </div>
            )}
            
            {listing.distanceKm != null && (
                <div className="absolute bottom-3 right-3 bg-gray-900/70 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded-full">
                    {`${Math.round(listing.distanceKm)}km ${t.landLeasing.card.away}`}
                </div>
            )}
        </div>
        <div className="p-5 flex flex-col flex-grow">
            <div className="flex-grow">
                <p className="text-sm text-gray-400 mb-2 flex items-center gap-1.5">
                    <MapPinIcon className="w-4 h-4 flex-shrink-0" /> {listing.location}
                </p>
                <h3 className="text-xl font-bold text-white mb-3 leading-tight">{listing.title}</h3>
                
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-300 mb-4">
                    <span className="flex items-center gap-2">
                        <AreaIcon className="w-4 h-4 text-brand-yellow"/>
                        <span>{listing.sizeAcres} {t.landLeasing.card.acres}</span>
                    </span>
                    <span className="flex items-center gap-2">
                        <div className="w-4 h-4 text-brand-yellow">{SoilIcon}</div>
                        <span>{listing.soilType}</span>
                    </span>
                </div>
                 <div className="border-t border-gray-700 pt-3 mb-4">
                    <p className="text-2xl font-bold text-brand-yellow">
                        ₹{listing.pricePerAcrePerYear.toLocaleString()}
                        <span className="text-sm font-normal text-gray-400"> {t.landLeasing.card.priceUnit}</span>
                    </p>
                </div>
            </div>
            <button className="w-full bg-brand-green hover:bg-brand-green-light text-white font-bold py-2.5 px-4 rounded-lg transition-colors">
                {t.landLeasing.card.viewDetails}
            </button>
        </div>
    </div>
);


const LandLeasingMarketplace: React.FC = () => {
    const { t } = useLanguage();
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });

    const [listings, setListings] = useState<LandListing[]>([]);
    const [userLocation, setUserLocation] = useState<{ lat: number; lon: number } | null>(null);
    const [locationError, setLocationError] = useState<string | null>(null);
    const [isLoadingLocation, setIsLoadingLocation] = useState(false);
    const [locationSuccess, setLocationSuccess] = useState(false);

    const [sizeFilter, setSizeFilter] = useState('any');
    const [priceFilter, setPriceFilter] = useState('any');
    const [soilFilter, setSoilFilter] = useState('any');

    const handleGetLocation = () => {
        setIsLoadingLocation(true);
        setLocationError(null);
        setLocationSuccess(false);

        if (!navigator.geolocation) {
            setLocationError(t.landLeasing.geolocationNotSupported);
            setIsLoadingLocation(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setUserLocation({ lat: position.coords.latitude, lon: position.coords.longitude });
                setIsLoadingLocation(false);
                setLocationSuccess(true);
                setTimeout(() => setLocationSuccess(false), 3000);
            },
            (error) => {
                console.error("Geolocation error:", error);
                setLocationError(t.landLeasing.error);
                setIsLoadingLocation(false);
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
        );
    };

    useEffect(() => {
        handleGetLocation();
    }, []);
    
    useEffect(() => {
        let processedListings: LandListing[] = allListings.map(l => ({ ...l }));
        if (userLocation) {
            processedListings = processedListings.map(listing => ({
                ...listing,
                distanceKm: getDistance(userLocation.lat, userLocation.lon, listing.lat, listing.lon)
            })).sort((a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity));
        }
        setListings(processedListings);
    }, [userLocation]);


    const filteredListings = useMemo(() => {
        return listings.filter(listing => {
            const sizePass = sizeFilter === 'any' ||
                (sizeFilter === '<5' && listing.sizeAcres < 5) ||
                (sizeFilter === '5-20' && listing.sizeAcres >= 5 && listing.sizeAcres <= 20) ||
                (sizeFilter === '>20' && listing.sizeAcres > 20);

            const pricePass = priceFilter === 'any' ||
                (priceFilter === '<500' && listing.pricePerAcrePerYear < 500) ||
                (priceFilter === '500-1000' && listing.pricePerAcrePerYear >= 500 && listing.pricePerAcrePerYear <= 1000) ||
                (priceFilter === '>1000' && listing.pricePerAcrePerYear > 1000);

            const soilPass = soilFilter === 'any' || listing.soilType === soilFilter;
            
            const distancePass = !userLocation || (listing.distanceKm != null && listing.distanceKm <= 600);

            return sizePass && pricePass && soilPass && distancePass;
        });
    }, [listings, sizeFilter, priceFilter, soilFilter, userLocation]);

    return (
        <section id="leasing" ref={ref} className="py-20 bg-gray-800">
            <div className="container mx-auto px-6">
                <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'animate-fadeInUp opacity-100' : 'opacity-0'}`}>
                    <h2 className="text-4xl font-bold mb-4">{t.landLeasing.title}</h2>
                    <p className="text-lg text-gray-400 max-w-3xl mx-auto">{t.landLeasing.subtitle}</p>
                </div>

                <div className={`bg-gray-900/50 p-6 rounded-xl shadow-lg mb-12 transition-all duration-500 ${isVisible ? 'animate-popIn opacity-100' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                        <div className="md:col-span-4">
                             <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4">
                                <button onClick={handleGetLocation} disabled={isLoadingLocation} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-light text-white font-semibold py-2 px-4 rounded-lg transition-colors disabled:opacity-50">
                                    <MapPinIcon className="w-5 h-5"/>
                                    {isLoadingLocation ? t.landLeasing.findingLocation : t.landLeasing.useMyLocation}
                                </button>
                                <div className="h-5 mt-1 sm:mt-0">
                                    {locationError && <p className="text-red-400 text-xs text-center sm:text-left">{locationError}</p>}
                                    {locationSuccess && <p className="text-green-400 text-xs text-center sm:text-left animate-fadeIn">{t.landLeasing.locationUpdated}</p>}
                                </div>
                            </div>
                        </div>
                        <FilterSelect label={t.landLeasing.filters.size} value={sizeFilter} onChange={e => setSizeFilter(e.target.value)} options={t.landLeasing.sizeOptions} />
                        <FilterSelect label={t.landLeasing.filters.price} value={priceFilter} onChange={e => setPriceFilter(e.target.value)} options={t.landLeasing.priceOptions} />
                        <FilterSelect label={t.landLeasing.filters.soil} value={soilFilter} onChange={e => setSoilFilter(e.target.value)} options={t.landLeasing.soilOptions} />
                    </div>
                </div>

                {filteredListings.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredListings.map((listing, index) => (
                             <div key={listing.id} className={`transition-all duration-500 ${isVisible ? 'animate-popIn opacity-100' : 'opacity-0'}`} style={{ animationDelay: `${400 + index * 100}ms`}}>
                                <LandListingCard listing={listing} t={t} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 text-gray-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>
                        <h3 className="mt-4 text-xl font-semibold text-gray-300">{t.landLeasing.noResults}</h3>
                        <p className="mt-1 text-gray-400">{userLocation ? t.landLeasing.noResultsHintWithLocation : t.landLeasing.noResultsHint}</p>
                    </div>
                )}

            </div>
        </section>
    );
};

export default LandLeasingMarketplace;