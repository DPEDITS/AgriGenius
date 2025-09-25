import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { PredictionIcon, ThumbUpIcon, ThumbDownIcon } from '../../constants';
import { useLanguage } from '../../contexts/LanguageContext';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Normalize AI prediction to kg/acre
const normalizePrediction = (prediction: any) => {
    if (!prediction) return null;

    let { predictedYield, yieldRange, unit } = prediction;

    // Convert to kg
    if (unit) {
        const u = unit.toLowerCase();
        if (u.includes("ton") || u.includes("t")) {
            predictedYield = Math.round(predictedYield * 1000);
        } else if (u.includes("quintal")) {
            predictedYield = Math.round(predictedYield * 100);
        }
        unit = "kg/acre";
    }

    // Normalize yieldRange
    if (yieldRange) {
        const numbers = yieldRange.match(/\d+\.?\d*/g)?.map(Number);
        if (numbers && numbers.length === 2) {
            // Convert small numbers assuming they are tons or quintals
            const factor = Math.max(...numbers) < 1000 ? 1000 : 1; // heuristic
            yieldRange = `${Math.round(numbers[0]*factor)} - ${Math.round(numbers[1]*factor)} kg/acre`;
        } else if (numbers && numbers.length === 1) {
            yieldRange = `${Math.round(numbers[0])} kg/acre`;
        }
    }

    return { ...prediction, predictedYield, yieldRange, unit };
};



const YieldPredictionWidget = () => {
    const { t } = useLanguage();
    const chatContainerRef = useRef<HTMLDivElement>(null);

    const [messages, setMessages] = useState<any[]>([]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isPredictionDone, setIsPredictionDone] = useState(false);
    
    // Feedback states
    const [feedbackRating, setFeedbackRating] = useState<'good' | 'bad' | null>(null);
    const [feedbackComment, setFeedbackComment] = useState('');
    const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

    const [locationInfo, setLocationInfo] = useState<string | null>(null);
    const [annualRainfall, setAnnualRainfall] = useState<number | null>(null);
    const [envDataLoading, setEnvDataLoading] = useState(true);

    const fallbackLat = 20.2961;
    const fallbackLon = 85.8245;

    useEffect(() => {
        setMessages([{ id: Date.now(), sender: 'bot', text: t.yieldPredictionWidget.initialMessage }]);

        const fetchEnvironmentalData = async (lat: number, lon: number) => {
            try {
                const locRes = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
                const locData = await locRes.json();
                const state = locData.principalSubdivision || locData.countryName || "Bhubaneswar";

                const rainRes = await fetch(`https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=${new Date(new Date().setFullYear(new Date().getFullYear() - 1)).toISOString().split('T')[0]}&end_date=${new Date().toISOString().split('T')[0]}&daily=precipitation_sum&timezone=auto`);
                const rainData = await rainRes.json();
                const totalRainfall = rainData.daily?.precipitation_sum.reduce((acc: number, val: number | null) => acc + (val || 0), 0) || 0;

                setAnnualRainfall(Math.round(totalRainfall));
                setLocationInfo(t.yieldPredictionWidget.predictionContext
                    .replace('{location}', state)
                    .replace('{rainfall}', Math.round(totalRainfall).toString()));
            } catch (err) {
                console.error(err);
                setAnnualRainfall(1884);
                setLocationInfo(t.yieldPredictionWidget.errorEnvData || "Using default rainfall: 1884mm");
            } finally {
                setEnvDataLoading(false);
            }
        };

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => fetchEnvironmentalData(pos.coords.latitude, pos.coords.longitude),
                () => fetchEnvironmentalData(fallbackLat, fallbackLon)
            );
        } else {
            fetchEnvironmentalData(fallbackLat, fallbackLon);
        }
    }, [t]);

    useEffect(() => {
        if (chatContainerRef.current) chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }, [messages]);

    const startNewPrediction = () => {
        setIsPredictionDone(false);
        setError(null);
        setFeedbackRating(null);
        setFeedbackComment('');
        setFeedbackSubmitted(false);
        setMessages([{ id: Date.now(), sender: 'bot', text: t.yieldPredictionWidget.initialMessage }]);
    };

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!userInput.trim() || isLoading) return;

        const userMessage = { id: Date.now(), text: userInput, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setUserInput('');
        setIsLoading(true);
        setError(null);

        const conversationHistory = messages.map(msg => `${msg.sender}: ${msg.text}`).join('\n');

        const prompt = `
You are an agricultural AI. Predict crop yield based on user input and environment.

CONTEXT:
- Conversation History:
${conversationHistory}
user: ${userInput}
- Environmental Data: ${locationInfo || 'Not available'} (Annual Rainfall: ${annualRainfall} mm)

INSTRUCTIONS:
1. If info is missing (crop type, land area, soil, irrigation, variety), ask ONE clarifying question.
2. If info is sufficient, provide final yield prediction.
3. Respond ONLY in JSON with schema:
{
  "isFinalPrediction": true/false,
  "botResponseText": "...",
  "prediction": {
    "predictedYield": number,
    "yieldRange": "...",
    "unit": "...",
    "confidence": "...",
    "analysis": "..."
  } | null
}
        `;

        try {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            isFinalPrediction: { type: Type.BOOLEAN },
                            botResponseText: { type: Type.STRING },
                            prediction: {
                                type: Type.OBJECT,
                                nullable: true,
                                properties: {
                                    predictedYield: { type: Type.NUMBER },
                                    yieldRange: { type: Type.STRING },
                                    unit: { type: Type.STRING },
                                    confidence: { type: Type.STRING },
                                    analysis: { type: Type.STRING }
                                }
                            }
                        },
                        required: ["isFinalPrediction", "botResponseText"]
                    }
                }
            });

            let result = JSON.parse(response.text);
            if (result.prediction) result.prediction = normalizePrediction(result.prediction);

            const botMessage = {
                id: Date.now() + 1,
                sender: 'bot',
                text: result.botResponseText,
                prediction: result.prediction || undefined,
            };
            setMessages(prev => [...prev, botMessage]);
            if (result.isFinalPrediction) setIsPredictionDone(true);

        } catch (err) {
            console.error("Gemini AI Error:", err);
            setError(t.yieldPredictionWidget.error);
            setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'bot', text: t.yieldPredictionWidget.error }]);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleFeedbackSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, this data would be sent to a server for analysis.
        console.log('Feedback Submitted:', { 
            rating: feedbackRating, 
            comment: feedbackComment,
            conversation: messages
        });
        setFeedbackSubmitted(true);
    };

    const renderPrediction = (prediction: any) => (
        <div className="bg-gray-900/50 p-4 rounded-lg mt-2 animate-fadeInUp">
            <p className="text-center text-lg font-bold text-brand-yellow mb-2">
                {t.yieldPredictionWidget.predictedYield}: {prediction.predictedYield} {prediction.unit}
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-center">
                <div>
                    <p className="text-gray-400">{t.yieldPredictionWidget.yieldRange}</p>
                    <p className="font-semibold">{prediction.yieldRange}</p>
                </div>
                <div>
                    <p className="text-gray-400">{t.yieldPredictionWidget.confidence}</p>
                    <p className="font-semibold">{prediction.confidence}</p>
                </div>
            </div>
            <div className="mt-3 border-t border-gray-700 pt-3">
                <h4 className="font-semibold text-white mb-1 text-sm">{t.yieldPredictionWidget.analysis}</h4>
                <p className="text-gray-300 text-sm">{prediction.analysis}</p>
            </div>
        </div>
    );

    const renderInputArea = () => {
        if (isPredictionDone) {
            if (feedbackSubmitted) {
                return (
                    <div className="text-center animate-fadeInUp">
                        <p className="text-brand-green font-semibold mb-3">{t.yieldPredictionWidget.feedback.thanks}</p>
                        <button onClick={startNewPrediction} className="w-full bg-brand-green hover:bg-brand-green-light text-white font-bold py-2 px-4 rounded-lg transition-colors">
                            {t.yieldPredictionWidget.startNewPrediction}
                        </button>
                    </div>
                );
            }
            return (
                <form onSubmit={handleFeedbackSubmit} className="space-y-3 animate-fadeInUp">
                    <p className="text-center font-semibold text-white">{t.yieldPredictionWidget.feedback.prompt}</p>
                    <div className="flex justify-center gap-4">
                        <button type="button" onClick={() => setFeedbackRating('good')} className={`p-2 rounded-full transition-colors ${feedbackRating === 'good' ? 'bg-brand-green text-white ring-2 ring-white' : 'bg-gray-700 hover:bg-gray-600'}`} aria-label="Good prediction">
                            <ThumbUpIcon />
                        </button>
                        <button type="button" onClick={() => setFeedbackRating('bad')} className={`p-2 rounded-full transition-colors ${feedbackRating === 'bad' ? 'bg-red-600 text-white ring-2 ring-white' : 'bg-gray-700 hover:bg-gray-600'}`} aria-label="Bad prediction">
                            <ThumbDownIcon />
                        </button>
                    </div>
                    {feedbackRating && (
                    <textarea
                        value={feedbackComment}
                        onChange={(e) => setFeedbackComment(e.target.value)}
                        placeholder={t.yieldPredictionWidget.feedback.placeholder}
                        className="w-full px-3 py-2 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-yellow transition-shadow"
                        rows={2}
                    />
                    )}
                    <button
                        type="submit"
                        disabled={!feedbackRating}
                        className="w-full bg-brand-yellow text-gray-900 font-bold py-2 px-4 rounded-lg transition-colors hover:bg-yellow-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {t.yieldPredictionWidget.feedback.submit}
                    </button>
                </form>
            );
        }

        if (error) {
            return (
                <button onClick={startNewPrediction} className="w-full bg-brand-green hover:bg-brand-green-light text-white font-bold py-2 px-4 rounded-lg transition-colors">
                    {t.yieldPredictionWidget.startNewPrediction}
                </button>
            );
        }

        return (
             <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder={t.yieldPredictionWidget.inputPlaceholder}
                    disabled={isLoading}
                    className="flex-1 px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-yellow transition-shadow disabled:opacity-50"
                />
                <button type="submit" disabled={isLoading || !userInput.trim()} className="bg-brand-yellow p-2 rounded-lg text-gray-900 hover:bg-yellow-300 disabled:opacity-50 disabled:cursor-not-allowed">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
                </button>
            </form>
        );
    }


    return (
        <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg flex flex-col h-full border border-gray-800 hover:border-gray-700 transition-all duration-300">
            <h2 className="text-2xl font-bold mb-1 text-white flex items-center">
                <div className="text-brand-yellow mr-3">{PredictionIcon}</div>
                {t.yieldPredictionWidget.title}
            </h2>
            <p className="text-gray-400 mb-4">{t.yieldPredictionWidget.subtitle}</p>

            <div className="bg-gray-900/50 rounded-lg p-1 flex-grow flex flex-col min-h-[300px]">
                {envDataLoading ? (
                    <div className="text-center text-xs text-gray-400 p-2 border-b border-gray-700">{t.yieldPredictionWidget.loadingEnvData}</div>
                ) : (
                    locationInfo && <div className="text-center text-xs text-gray-400 p-2 border-b border-gray-700">{locationInfo}</div>
                )}

                <div ref={chatContainerRef} className="flex-1 p-4 overflow-y-auto space-y-4">
                    {messages.map(msg => (
                        <div key={msg.id} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {msg.sender === 'bot' && <div className="w-8 h-8 rounded-full bg-brand-green flex-shrink-0 text-white flex items-center justify-center font-bold text-xs">AI</div>}
                            <div className={`max-w-md px-4 py-2.5 rounded-2xl ${msg.sender === 'user' ? 'bg-brand-yellow text-gray-900 rounded-br-lg' : 'bg-gray-700 text-white rounded-bl-lg'}`}>
                                <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                                {msg.prediction && renderPrediction(msg.prediction)}
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex items-start gap-3 justify-start">
                            <div className="w-8 h-8 rounded-full bg-brand-green flex-shrink-0 text-white flex items-center justify-center font-bold text-xs">AI</div>
                            <div className="max-w-md px-4 py-2.5 rounded-2xl bg-gray-700 text-white rounded-bl-lg">
                                <p className="text-sm italic text-gray-400">{t.yieldPredictionWidget.typing}</p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="p-4 border-t border-gray-700">
                    {renderInputArea()}
                </div>
            </div>
        </div>
    );
};

export default YieldPredictionWidget;