import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { ColdStorageIcon, TruckIcon, TrendingUpIcon, TrendingDownIcon, MapPinIcon, PhoneIcon, DirectionsIcon } from '../../constants';
import type { ColdStorageFacility, LogisticsPartner, MarketPrice } from '../../types';

const Modal: React.FC<{ children: React.ReactNode, onClose: () => void, title: string }> = ({ children, onClose, title }) => {
    const { t } = useLanguage();
    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden transform transition-all animate-popIn" onClick={(e) => e.stopPropagation()}>
                <div className="p-6">
                    <div className="flex justify-between items-center mb-6">
                         <h3 className="text-2xl font-bold text-white">{title}</h3>
                         <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl" aria-label={t.inventoryWidget.close}>&times;</button>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
};

const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km
};


const ColdStorageWidget: React.FC = () => {
    const { t } = useLanguage();
    const [isModalOpen, setModalOpen] = useState(false);
    const [sortedFacilities, setSortedFacilities] = useState<ColdStorageFacility[]>([]);
    const [isLoadingLocation, setIsLoadingLocation] = useState(false);
    const [locationError, setLocationError] = useState<string | null>(null);
    
    const allFacilities: Omit<ColdStorageFacility, 'distanceKm'>[] = t.coldStorageWidget.facilities;
    const partners: LogisticsPartner[] = t.coldStorageWidget.partners;
    const prices: MarketPrice[] = t.coldStorageWidget.marketPrices;

    const handleFindNearby = () => {
        setIsLoadingLocation(true);
        setLocationError(null);
        setModalOpen(true);
        
        if (!navigator.geolocation) {
            setLocationError(t.coldStorageWidget.modal.error);
            setSortedFacilities(allFacilities.map(f => ({ ...f, distanceKm: undefined })));
            setIsLoadingLocation(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;

                const facilitiesWithDistance = allFacilities.map(facility => ({
                    ...facility,
                    distanceKm: getDistance(latitude, longitude, facility.lat, facility.lon)
                }));
                
                const nearbyFacilities = facilitiesWithDistance.filter(facility => 
                    facility.distanceKm != null && facility.distanceKm <= 800
                );

                nearbyFacilities.sort((a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity));
                
                setSortedFacilities(nearbyFacilities);
                setIsLoadingLocation(false);
            },
            (error) => {
                console.error("Geolocation error:", error);
                setLocationError(t.coldStorageWidget.modal.error);
                setSortedFacilities(allFacilities.map(f => ({ ...f, distanceKm: undefined })));
                setIsLoadingLocation(false);
            },
            { enableHighAccuracy: true, timeout: 8000 }
        );
    };

    const renderModalContent = () => {
        if (isLoadingLocation) {
            return (
                <div className="text-center text-gray-400 p-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-yellow mx-auto mb-4"></div>
                    {t.coldStorageWidget.modal.findingLocation}
                </div>
            );
        }

        if (sortedFacilities.length === 0) {
            return (
                <div className="text-center text-gray-400 p-8">
                    <p>{t.coldStorageWidget.modal.noFacilitiesWithinRange}</p>
                </div>
            );
        }

        return (
            <>
                {locationError && <p className="text-center text-yellow-400 text-sm mb-4 p-2 bg-yellow-900/50 rounded-md">{locationError}</p>}
                <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 -mr-4">
                    {sortedFacilities.map(facility => (
                        <div key={facility.id} className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
                             <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="text-lg font-bold text-white">{facility.name}</h4>
                                    <p className="text-sm text-gray-400 flex items-center gap-1"><MapPinIcon className="w-4 h-4" /> {facility.location}</p>
                                </div>
                                {facility.distanceKm !== undefined && (
                                     <p className="text-sm font-semibold bg-gray-700 text-white px-2 py-1 rounded-md flex-shrink-0">
                                        {Math.round(facility.distanceKm)} {t.coldStorageWidget.modal.distanceUnit}
                                    </p>
                                )}
                            </div>
                            <div className="mt-3 grid grid-cols-2 gap-3 bg-gray-800/60 p-3 rounded-md">
                                <div>
                                    <p className="text-xs text-gray-400 uppercase">{t.coldStorageWidget.modal.capacityLabel}</p>
                                    <p className="text-xl font-bold text-brand-yellow">{facility.capacityTons} tons</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-gray-400 uppercase">{t.coldStorageWidget.modal.priceLabel}</p>
                                    <p className="text-xl font-bold text-white">₹{facility.pricePerTonPerMonth}<span className="text-sm font-normal text-gray-400">{t.coldStorageWidget.modal.priceUnit}</span></p>
                                </div>
                            </div>
                            <a href={`https://www.google.com/maps/dir/?api=1&destination=${facility.lat},${facility.lon}`} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2 rounded-lg text-sm transition-colors">
                                <DirectionsIcon className="w-4 h-4" />
                                {t.coldStorageWidget.getDirections}
                            </a>
                        </div>
                    ))}
                </div>
            </>
        );
    }

    return (
        <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg h-full flex flex-col border border-gray-800 hover:border-gray-700 transition-all duration-300">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4">
                <div>
                    <h2 className="text-2xl font-bold text-white flex items-center">
                        <div className="text-brand-yellow mr-3"><ColdStorageIcon className="w-6 h-6" /></div>
                        {t.coldStorageWidget.title}
                    </h2>
                    <p className="text-gray-400 mt-1">{t.coldStorageWidget.subtitle}</p>
                </div>
                <button 
                    onClick={handleFindNearby} 
                    disabled={isLoadingLocation}
                    className="mt-4 sm:mt-0 flex-shrink-0 bg-brand-green hover:bg-brand-green-light text-white font-semibold py-2 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-wait"
                >
                    {isLoadingLocation ? t.coldStorageWidget.modal.findingLocation : t.coldStorageWidget.findStorageButton}
                </button>
            </div>
            
            <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                {/* Logistics Section */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                        <TruckIcon className="w-5 h-5 text-gray-400" />
                        {t.coldStorageWidget.logisticsTitle}
                    </h3>
                    <div className="space-y-3">
                        {partners.map(partner => (
                             <div key={partner.id} className="bg-gray-900/50 p-3 rounded-lg border border-gray-700/50">
                                <p className="font-bold text-white">{partner.name}</p>
                                <p className="text-sm text-gray-400 mb-2">{partner.vehicleType}</p>
                                <a href={`tel:${partner.contact}`} className="flex items-center justify-center gap-2 w-full bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 rounded-lg text-sm transition-colors">
                                    <PhoneIcon className="w-4 h-4" />
                                    {t.coldStorageWidget.callNow}
                                </a>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Market Prices Section */}
                <div className="flex flex-col">
                    <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                        <TrendingUpIcon className="w-5 h-5 text-gray-400" />
                        {t.coldStorageWidget.marketPricesTitle}
                    </h3>
                    <div className="relative w-full flex-grow flex overflow-hidden bg-gray-900/50 rounded-lg border border-gray-700/50">
                        <div className="flex animate-marquee py-2">
                            {[...prices, ...prices].map((price, index) => (
                                <div key={`${price.id}-${index}`} className="flex items-center mx-4 flex-shrink-0">
                                    <span className="font-semibold text-white mr-2">{price.commodity}:</span>
                                    <div className="flex items-center gap-2">
                                        <span className="font-mono text-white">₹{price.price}/qtl</span>
                                        {price.change === 'up' ? <TrendingUpIcon className="w-4 h-4 text-green-400" /> : <TrendingDownIcon className="w-4 h-4 text-red-400" />}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {isModalOpen && (
                <Modal onClose={() => setModalOpen(false)} title={t.coldStorageWidget.modal.title}>
                    {renderModalContent()}
                </Modal>
            )}

        </div>
    );
};

export default ColdStorageWidget;