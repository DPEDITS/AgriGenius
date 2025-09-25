import React, { useState, useEffect } from 'react';
// FIX: Imported SoilIcon to resolve missing component error.
import { YieldIcon, NutrientIcon, IrrigationIcon, SoilIcon } from '../../constants';
import type { FarmSummary } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';

const SummaryItem: React.FC<{ icon: React.ReactNode; label: string; value: string; color: string }> = ({ icon, label, value, color }) => (
    <div className="bg-gray-900/50 p-4 rounded-xl text-center transition-all duration-300 hover:bg-gray-700/50 hover:scale-105">
        <div className={`text-4xl ${color} mx-auto mb-2`}>
            {icon}
        </div>
        <div>
            <p className="text-2xl font-bold text-white">{value}</p>
            <p className="text-gray-400 text-sm">{label}</p>
        </div>
    </div>
);

const HealthGauge: React.FC<{ score: number }> = ({ score }) => {
    const percentage = score * 10;
    const circumference = 2 * Math.PI * 52; // 2 * pi * radius
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    const getColor = () => {
        if (score > 8) return 'stroke-green-400';
        if (score > 6) return 'stroke-yellow-400';
        return 'stroke-red-400';
    }

    return (
        <div className="relative w-48 h-48">
            <svg className="w-full h-full" viewBox="0 0 120 120">
                <circle
                    className="stroke-gray-700"
                    strokeWidth="10"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                />
                <circle
                    className={`transform -rotate-90 origin-center transition-all duration-1000 ${getColor()}`}
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-bold text-white">{score}</span>
                <span className="text-sm text-gray-400">/ 10</span>
            </div>
        </div>
    );
};


// Mock API call to simulate fetching data
const fetchFarmSummary = (): Promise<FarmSummary> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                healthScore: 9.1,
                projectedYield: 135,
                soilMoisture: 62,
                nutrientLevels: 'Optimal',
                irrigationStatus: 'Scheduled'
            });
        }, 1200); // Simulate network delay
    });
};

const FarmSummaryWidget: React.FC = () => {
    const [summary, setSummary] = useState<FarmSummary | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { t } = useLanguage();

    useEffect(() => {
        const loadSummary = async () => {
            try {
                setLoading(true);
                const data = await fetchFarmSummary();
                setSummary(data);
            } catch (err) {
                setError(t.farmSummary.error);
            } finally {
                setLoading(false);
            }
        };
        loadSummary();
    }, [t.farmSummary.error]);

    const renderContent = () => {
        if (loading) {
            return <div className="text-gray-400 text-center py-8">{t.farmSummary.loading}</div>;
        }
    
        if (error) {
            return <div className="text-red-400 text-center py-8">{error}</div>;
        }

        if (!summary) return null;

        return (
            <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                    <HealthGauge score={summary.healthScore} />
                </div>
                <div className="grid grid-cols-2 gap-4 w-full">
                    <SummaryItem icon={YieldIcon} label={t.farmSummary.yield} value={`~${summary.projectedYield} ${t.farmSummary.yieldUnit}`} color="text-brand-yellow" />
                    <SummaryItem icon={NutrientIcon} label={t.farmSummary.nutrients} value={summary.nutrientLevels} color="text-green-400" />
                    <SummaryItem icon={SoilIcon} label={t.farmSummary.moisture} value={`${summary.soilMoisture}%`} color="text-blue-400" />
                    <SummaryItem icon={IrrigationIcon} label={t.farmSummary.irrigation} value={summary.irrigationStatus} color="text-cyan-400" />
                </div>
            </div>
        );
    }
    
    return (
        <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg h-full flex flex-col border border-gray-800 hover:border-gray-700 transition-all duration-300">
            <h2 className="text-2xl font-bold mb-4 text-white">{t.farmSummary.title}</h2>
            <div className="flex-grow flex items-center justify-center">
                {renderContent()}
            </div>
        </div>
    );
};

export default FarmSummaryWidget;