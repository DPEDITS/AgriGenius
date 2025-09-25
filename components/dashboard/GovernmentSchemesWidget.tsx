import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import type { GovernmentScheme } from '../../types';
import { 
    GovernmentSchemeIcon, SubsidyIcon, InsuranceIcon, LoanIcon, ExternalLinkIcon,
    InfoIcon, ChecklistIcon, DocumentsIcon, ChevronRightIcon
} from '../../constants';

const getIconForCategory = (category: string) => {
    const lowerCategory = category.toLowerCase();
    if (lowerCategory.includes('subsidy') || lowerCategory.includes('aid')) return <SubsidyIcon className="w-8 h-8 text-green-400" />;
    if (lowerCategory.includes('insurance')) return <InsuranceIcon className="w-8 h-8 text-blue-400" />;
    if (lowerCategory.includes('loan') || lowerCategory.includes('credit')) return <LoanIcon className="w-8 h-8 text-yellow-400" />;
    return <GovernmentSchemeIcon className="w-8 h-8 text-gray-400" />;
};

const Modal: React.FC<{ children: React.ReactNode, onClose: () => void, title: React.ReactNode }> = ({ children, onClose, title }) => {
    const { t } = useLanguage();
    const modalRoot = document.getElementById('modal-root');

    useEffect(() => {
        // Prevent body from scrolling when modal is open
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    if (!modalRoot) return null;

    return ReactDOM.createPortal(
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 animate-fadeIn" onClick={onClose}>
            <div className="bg-gray-800 rounded-xl shadow-2xl max-w-3xl w-full overflow-hidden transform transition-all animate-popIn" onClick={(e) => e.stopPropagation()}>
                <div className="p-6 sm:p-8">
                    <div className="flex justify-between items-start mb-4">
                         <div className="pr-4">{title}</div>
                         <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl flex-shrink-0" aria-label={t.inventoryWidget.close}>&times;</button>
                    </div>
                    <div className="max-h-[70vh] overflow-y-auto pr-4 -mr-4">
                        {children}
                    </div>
                </div>
            </div>
        </div>,
        modalRoot
    );
};

const SchemeDetailModal: React.FC<{ scheme: GovernmentScheme; onClose: () => void; t: any }> = ({ scheme, onClose, t }) => {
    const ModalHeader = (
        <div className="flex items-start gap-4">
            <div className="flex-shrink-0 bg-gray-700 p-3 rounded-lg">{getIconForCategory(scheme.category)}</div>
            <div>
                <p className="text-sm font-semibold text-brand-yellow">{scheme.category}</p>
                <h3 className="text-2xl font-bold text-white">{scheme.name}</h3>
            </div>
        </div>
    );

    const DetailSection: React.FC<{ icon: React.ReactNode, title: string, children: React.ReactNode }> = ({ icon, title, children }) => (
        <div>
            <h4 className="text-xl font-semibold text-brand-yellow mb-3 flex items-center gap-2">
                {icon} {title}
            </h4>
            {children}
        </div>
    );

    return (
        <Modal onClose={onClose} title={ModalHeader}>
            <div className="space-y-6">
                <DetailSection icon={<InfoIcon className="w-6 h-6" />} title={t.governmentSchemesWidget.modal.aboutScheme}>
                     <p className="text-gray-300 bg-gray-900/50 p-4 rounded-md">{scheme.fullDescription}</p>
                </DetailSection>

                <DetailSection icon={<ChecklistIcon className="w-6 h-6" />} title={t.governmentSchemesWidget.modal.eligibilityTitle}>
                    <ul className="space-y-2 text-gray-300 bg-gray-900/50 p-4 rounded-md">
                        {scheme.eligibility.map((item, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <span className="text-green-400 mt-1">✓</span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </DetailSection>

                 <DetailSection icon={<DocumentsIcon className="w-6 h-6" />} title={t.governmentSchemesWidget.modal.documentsTitle}>
                    <ul className="space-y-2 text-gray-300 bg-gray-900/50 p-4 rounded-md">
                        {scheme.documents.map((item, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <span className="text-blue-400 mt-1.5 flex-shrink-0">▪</span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </DetailSection>

                 <a 
                    href={scheme.applyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full mt-6 flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-light text-white font-bold py-3 px-4 rounded-lg transition-transform duration-300 hover:scale-105 shadow-lg"
                >
                    {t.governmentSchemesWidget.applyNow}
                    <ExternalLinkIcon className="w-5 h-5" />
                </a>
            </div>
        </Modal>
    );
};

const SchemeCard: React.FC<{ scheme: GovernmentScheme; onViewDetails: () => void; t: any }> = ({ scheme, onViewDetails, t }) => {
    return (
        <div 
            onClick={onViewDetails}
            className="group bg-gray-900/50 p-4 rounded-lg flex items-center gap-4 border border-gray-700/50 transition-all duration-300 hover:border-brand-yellow/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-yellow/10 cursor-pointer"
            role="button"
            tabIndex={0}
            onKeyPress={(e) => (e.key === 'Enter' || e.key === ' ') && onViewDetails()}
        >
            <div className="flex-shrink-0 bg-gray-800 p-3 rounded-full">
                {getIconForCategory(scheme.category)}
            </div>
            <div className="flex-grow min-w-0">
                <p className="text-sm text-brand-yellow font-semibold">{scheme.category}</p>
                <h4 className="text-md font-bold text-white leading-tight truncate">{scheme.name}</h4>
                <p className="text-gray-400 text-xs mt-1 truncate">{scheme.description}</p>
            </div>
            <div className="flex-shrink-0 text-gray-500 group-hover:text-brand-yellow transition-colors transform group-hover:translate-x-1 duration-300">
                <ChevronRightIcon className="w-6 h-6"/>
            </div>
        </div>
    );
};


const GovernmentSchemesWidget: React.FC = () => {
    const { t } = useLanguage();
    const [selectedScheme, setSelectedScheme] = useState<GovernmentScheme | null>(null);

    const schemes: GovernmentScheme[] = t.governmentSchemesWidget.schemes;

    return (
        <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg h-full flex flex-col border border-gray-800 hover:border-gray-700 transition-all duration-300">
             <h2 className="text-2xl font-bold text-white mb-1 flex items-center">
                <div className="text-brand-yellow mr-3"><GovernmentSchemeIcon className="w-6 h-6" /></div>
                {t.governmentSchemesWidget.title}
            </h2>
            <p className="text-gray-400 mb-4">{t.governmentSchemesWidget.subtitle}</p>

            <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto max-h-[350px] pr-2 -mr-2">
                {schemes.map(scheme => (
                    <SchemeCard 
                        key={scheme.id} 
                        scheme={scheme}
                        onViewDetails={() => setSelectedScheme(scheme)}
                        t={t} 
                    />
                ))}
            </div>

            {selectedScheme && (
                <SchemeDetailModal 
                    scheme={selectedScheme}
                    onClose={() => setSelectedScheme(null)}
                    t={t}
                />
            )}
        </div>
    );
};

export default GovernmentSchemesWidget;