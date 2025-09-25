import React, { useState, useEffect } from 'react';
import { WarningIcon } from '../../constants';
import type { PestAlert } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';

const AlertItem: React.FC<{ alert: PestAlert, t: any }> = ({ alert, t }) => {
    const severityStyles = {
        High: {
            bg: 'bg-red-900/50',
            border: 'border-red-500',
            text: 'text-red-400',
            iconRing: 'ring-red-500/50'
        },
        Medium: {
            bg: 'bg-yellow-900/50',
            border: 'border-yellow-500',
            text: 'text-yellow-400',
            iconRing: 'ring-yellow-500/50'
        },
        Low: {
            bg: 'bg-blue-900/50',
            border: 'border-blue-500',
            text: 'text-blue-400',
            iconRing: 'ring-blue-500/50'
        }
    };
    const styles = severityStyles[alert.severity] || severityStyles.Medium;

    return (
        <div className={`p-4 rounded-xl ${styles.bg} flex items-center gap-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg`}>
            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${styles.text} bg-gray-900/50 ring-2 ${styles.iconRing}`}>
                <WarningIcon className="w-6 h-6" />
            </div>
            <div className="flex-grow">
                <p className="font-bold text-white leading-tight">{alert.pest} <span className="text-gray-400 font-normal">{t.pestAlert.in} {alert.crop}</span></p>
                <p className={`text-sm font-semibold ${styles.text}`}>{t.pestAlert.severity}: {alert.severity}</p>
            </div>
             <p className="text-xs text-gray-500 flex-shrink-0 self-start">{alert.timestamp}</p>
        </div>
    );
};

// Mock API call to simulate fetching data
const fetchPestAlerts = (t: any): Promise<PestAlert[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { id: '1', crop: t.pestAlert.mock.crop1, pest: "Early Blight", severity: "High", timestamp: t.pestAlert.mock.time1 },
                { id: '2', crop: t.pestAlert.mock.crop2, pest: "Corn Earworm", severity: "High", timestamp: t.pestAlert.mock.time2 },
                { id: '3', crop: t.pestAlert.mock.crop3, pest: "Aphids", severity: "Medium", timestamp: t.pestAlert.mock.time3 },
                { id: '4', crop: t.pestAlert.mock.crop4, pest: "Soybean Cyst Nematode", severity: "Medium", timestamp: t.pestAlert.mock.time4 },
                 { id: '5', crop: t.pestAlert.mock.crop5, pest: "Colorado Potato Beetle", severity: "Low", timestamp: t.pestAlert.mock.time5 },
            ]);
        }, 1500); // Simulate network delay
    });
};


const PestAlertWidget: React.FC = () => {
    const [alerts, setAlerts] = useState<PestAlert[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { t } = useLanguage();

    useEffect(() => {
        const loadAlerts = async () => {
            try {
                setLoading(true);
                const data = await fetchPestAlerts(t);
                setAlerts(data);
            } catch (err) {
                setError(t.pestAlert.error);
            } finally {
                setLoading(false);
            }
        };
        loadAlerts();
    }, [t]);

    const renderContent = () => {
        if (loading) return <p className="text-gray-400 text-center flex-grow flex items-center justify-center">{t.pestAlert.loading}</p>;
        if (error) return <p className="text-red-400 text-center flex-grow flex items-center justify-center">{error}</p>;
        if (alerts.length === 0) return <p className="text-gray-400 text-center flex-grow flex items-center justify-center">{t.pestAlert.noAlerts}</p>;

        return (
             <div className="space-y-3 overflow-y-auto max-h-[280px] pr-2 -mr-4">
                {alerts.map(alert => <AlertItem key={alert.id} alert={alert} t={t} />)}
            </div>
        );
    }

    return (
        <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg h-full flex flex-col border border-gray-800 hover:border-gray-700 transition-all duration-300">
            <h2 className="text-2xl font-bold mb-4 text-white flex items-center">
                <div className="text-red-500 mr-3"><WarningIcon /></div>
                {t.pestAlert.title}
            </h2>
            <div className="flex-grow flex flex-col justify-center">
                {renderContent()}
            </div>
        </div>
    );
};

export default PestAlertWidget;