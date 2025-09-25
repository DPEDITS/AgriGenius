import React, { useState, useCallback } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult } from '../types';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useLanguage } from '../contexts/LanguageContext';
import { UploadIcon, WarningIcon } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const base64String = (reader.result as string).split(',')[1];
            resolve(base64String);
        };
        reader.onerror = (error) => reject(error);
    });
};

const PestDetection: React.FC = () => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const { t, language } = useLanguage();

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const handleReset = () => {
    setImageFile(null);
    setImagePreviewUrl('');
    setIsLoading(false);
    setError(null);
    setAnalysisResult(null);
  };

  const handleImageSelect = (file: File) => {
    handleReset();
    if (!file) return;

    if (file.size > 4 * 1024 * 1024) {
      setError(t.pestDetection.errorFileSize);
      return;
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      setError(t.pestDetection.errorFileType);
      return;
    }

    setImageFile(file);
    setImagePreviewUrl(URL.createObjectURL(file));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleImageSelect(e.target.files[0]);
    }
  };
  
  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageSelect(e.dataTransfer.files[0]);
    }
  }, []);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleAnalyze = async () => {
    if (!imageFile) return;

    setIsLoading(true);
    setError(null);

    try {
        const base64Image = await fileToBase64(imageFile);
        
        const languageMap: { [key: string]: string } = {
            en: 'English',
            hi: 'Hindi (using Devanagari script)',
            or: 'Odia (using Odia script)',
        };
        const responseLanguage = languageMap[language] || 'English';

        const prompt = `You are an expert agronomist AI specializing in plant disease identification. Analyze the provided image of a plant leaf.
        Your task is to:
        1. Identify the plant and any disease present with a confidence level.
        2. Provide a clear, actionable solution to treat the disease, including both organic and chemical options if applicable.
        3. Suggest a crop rotation strategy to prevent future occurrences of this disease.
        
        IMPORTANT: You MUST respond ONLY in JSON format. All string values in the JSON response (diseaseName, cropType, confidence, solution, rotationSuggestion) MUST be written in the ${responseLanguage} language.
        
        If the image is not a plant, is unclear, or the plant appears healthy, use the phrase for "Not Detected or Healthy" in the 'diseaseName' field, translated to ${responseLanguage}.`;


        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: {
                parts: [
                    { inlineData: { mimeType: imageFile.type, data: base64Image } },
                    { text: prompt },
                ],
            },
            config: {
                temperature: 0,
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        diseaseName: { type: Type.STRING, description: `The identified disease name in ${responseLanguage}.` },
                        cropType: { type: Type.STRING, description: `The identified crop type in ${responseLanguage}.` },
                        confidence: { type: Type.STRING, description: `The confidence level of the detection (e.g., High, Medium, Low) in ${responseLanguage}.` },
                        solution: { type: Type.STRING, description: `A detailed treatment plan in ${responseLanguage}.` },
                        rotationSuggestion: { type: Type.STRING, description: `Detailed crop rotation advice in ${responseLanguage}.` }
                    },
                    required: ["diseaseName", "cropType", "confidence", "solution", "rotationSuggestion"]
                },
            },
        });
        
        const result: AnalysisResult = JSON.parse(response.text);
        setAnalysisResult(result);

    } catch (err) {
        console.error("Gemini AI Error:", err);
        setError(t.pestDetection.errorGeneric);
    } finally {
        setIsLoading(false);
    }
  };
  
  const renderResult = () => (
    <div className="bg-gray-900/50 p-6 rounded-xl animate-fadeInUp w-full">
      <h3 className="text-2xl font-bold mb-4 text-center text-white">{t.pestDetection.analysisResultTitle}</h3>
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="bg-gray-800 p-3 rounded-lg">
                <p className="text-sm text-gray-400">{t.pestDetection.cropLabel}</p>
                <p className="text-lg font-semibold text-white">{analysisResult?.cropType}</p>
            </div>
             <div className="bg-gray-800 p-3 rounded-lg">
                <p className="text-sm text-gray-400">{t.pestDetection.diseaseLabel}</p>
                <p className="text-lg font-semibold text-brand-yellow">{analysisResult?.diseaseName}</p>
            </div>
             <div className="bg-gray-800 p-3 rounded-lg">
                <p className="text-sm text-gray-400">{t.pestDetection.confidenceLabel}</p>
                <p className="text-lg font-semibold text-white">{analysisResult?.confidence}</p>
            </div>
        </div>
        <div>
            <h4 className="text-xl font-semibold text-brand-yellow mb-2">{t.pestDetection.solutionLabel}</h4>
            <p className="text-gray-300 bg-gray-800 p-4 rounded-lg whitespace-pre-wrap">{analysisResult?.solution}</p>
        </div>
        <div>
            <h4 className="text-xl font-semibold text-brand-yellow mb-2">{t.pestDetection.rotationLabel}</h4>
            <p className="text-gray-300 bg-gray-800 p-4 rounded-lg whitespace-pre-wrap">{analysisResult?.rotationSuggestion}</p>
        </div>
      </div>
      <button onClick={handleReset} className="w-full mt-6 bg-brand-green hover:bg-brand-green-light text-white font-bold py-3 px-4 rounded-lg transition-colors">
        {t.pestDetection.newAnalysisButton}
      </button>
    </div>
  );

  const renderUpload = () => (
    <div 
        className="w-full max-w-2xl mx-auto"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
    >
        <label htmlFor="file-upload" className="relative block w-full p-8 text-center border-2 border-dashed border-gray-600 rounded-lg cursor-pointer hover:border-brand-yellow transition-colors">
            <div className="flex flex-col items-center text-gray-400">
                <div className="text-brand-yellow">{UploadIcon}</div>
                <h3 className="mt-2 text-xl font-semibold text-white">{t.pestDetection.uploadTitle}</h3>
                <p className="mt-1 text-sm">{t.pestDetection.uploadPrompt}</p>
            </div>
            <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
        </label>
    </div>
  );

  const renderPreview = () => (
    <div className="w-full max-w-2xl mx-auto text-center animate-popIn">
        <img src={imagePreviewUrl} alt="Crop preview" className="rounded-lg shadow-lg w-full h-auto max-h-[400px] object-contain mb-4" />
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={handleAnalyze} disabled={isLoading} className="flex-1 bg-brand-green hover:bg-brand-green-light text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                {isLoading ? t.pestDetection.analyzingButton : t.pestDetection.analyzeButton}
            </button>
            <button onClick={handleReset} disabled={isLoading} className="flex-1 bg-gray-600 hover:bg-gray-500 text-white font-bold py-3 px-6 rounded-lg transition-colors disabled:opacity-50">
                {t.pestDetection.clearButton}
            </button>
        </div>
    </div>
  );

  return (
    <section ref={ref} className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'animate-fadeInUp opacity-100' : 'opacity-0'}`}>
          <h2 className="text-4xl font-bold mb-4">{t.pestDetection.title}</h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">{t.pestDetection.subtitle}</p>
        </div>
        
        <div className="flex flex-col items-center justify-center min-h-[400px]">
            {error && (
                 <div className={`text-center text-red-300 col-span-full bg-red-900/50 border border-red-500 p-4 rounded-lg transition-all duration-500 max-w-md ${isVisible ? 'animate-popIn opacity-100' : 'opacity-0'}`}>
                    <h3 className="font-bold text-lg mb-2 flex items-center justify-center"><WarningIcon className="h-5 w-5 mr-2" />{t.pestDetection.errorTitle}</h3>
                    <p>{error}</p>
                </div>
            )}

            {!error && analysisResult && renderResult()}
            {!error && !analysisResult && imagePreviewUrl && renderPreview()}
            {!error && !analysisResult && !imagePreviewUrl && renderUpload()}
        </div>
      </div>
    </section>
  );
};

export default PestDetection;