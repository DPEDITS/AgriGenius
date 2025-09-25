
import React from 'react';
import type { Pest } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface PestSolutionModalProps {
  pest: Pest | null;
  onClose: () => void;
}

const PestSolutionModal: React.FC<PestSolutionModalProps> = ({ pest, onClose }) => {
  const { t } = useLanguage();
  if (!pest) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 transition-opacity duration-300"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pest-modal-title"
    >
      <div 
        className="bg-gray-800 rounded-xl shadow-2xl max-w-lg w-full overflow-hidden transform transition-all duration-300 scale-95 opacity-0 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img src={pest.image} alt={pest.crop} className="w-full h-64 object-cover" />
          <button 
            onClick={onClose} 
            className="absolute top-2 right-2 text-white bg-gray-900/50 rounded-full h-8 w-8 flex items-center justify-center hover:bg-gray-900/80 transition-colors"
            aria-label={t.pestDetection.closeModal}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        <div className="p-6">
          <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-2 self-start">{pest.name} {t.pestDetection.detected}</span>
          <h3 id="pest-modal-title" className="text-3xl font-bold text-white mt-2 mb-4">{t.pestDetection.in} {pest.crop}</h3>
          <h4 className="text-xl font-semibold text-brand-yellow mb-2">{t.pestDetection.solutionTitle}</h4>
          <p className="text-gray-300 mb-6">{pest.solution}</p>
          
          {pest.rotationSuggestion && (
            <>
              <h4 className="text-xl font-semibold text-brand-yellow mb-2">{t.pestDetection.rotationTitle}</h4>
              <p className="text-gray-300">{pest.rotationSuggestion}</p>
            </>
          )}
        </div>
      </div>
      <style>{`
        @keyframes scale-in {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default PestSolutionModal;